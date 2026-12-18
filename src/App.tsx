import { useEffect, useMemo, useState } from 'react';
import DashboardOverview from './components/DashboardOverview';
import HistoryView from './components/HistoryView';
import JobAnalyzerView from './components/JobAnalyzerView';
import LandingPage from './components/LandingPage';
import MockInterviewView from './components/MockInterviewView';
import PrintableReport from './components/PrintableReport';
import ProfileView from './components/ProfileView';
import ReadinessScoreView from './components/ReadinessScoreView';
import RoadmapView from './components/RoadmapView';
import SidebarLayout from './components/SidebarLayout';
import SkillGapView from './components/SkillGapView';
import {
  buildSampleFeedbackDemo,
  SAMPLE_INTERVIEW_QUESTIONS_DEMO,
  SAMPLE_JOB_ANALYSIS_DEMO,
  SAMPLE_JOB_DESCRIPTION,
  SAMPLE_ROADMAP_DEMO,
  SAMPLE_STUDENT_PROFILE,
} from './data/sampleDemo';
import {
  analyzeJobDescriptionApi,
  evaluateInterviewAnswerApi,
  generateInterviewQuestionsApi,
  generateRoadmapApi,
} from './services/api';
import type {
  AnalysisSession,
  JobAnalysis,
  LearningRoadmap,
  MockInterviewQuestion,
  PageId,
  StudentProfile,
} from './types/career';
import { exportCareerReportPdf } from './utils/pdfExport';
import { analyzeSkillGap, calculateReadinessScore } from './utils/skillMatcher';

const STORAGE_PROFILE_KEY = 'careerdecode_student_profile_v1';
const STORAGE_SESSIONS_KEY = 'careerdecode_analysis_sessions_v1';
const STORAGE_ACTIVE_ID_KEY = 'careerdecode_active_session_id_v1';

const EMPTY_PROFILE: StudentProfile = {
  name: '',
  college: '',
  degree: '',
  branch: '',
  yearOfStudy: 'Third Year',
  technicalSkills: [],
  softSkills: [],
  preferredRole: '',
  isSampleDemo: false,
  updatedAt: new Date().toISOString(),
};

function loadStoredProfile(): StudentProfile {
  try {
    const raw = localStorage.getItem(STORAGE_PROFILE_KEY);
    if (!raw) return EMPTY_PROFILE;
    return JSON.parse(raw) as StudentProfile;
  } catch {
    return EMPTY_PROFILE;
  }
}

function loadStoredSessions(): AnalysisSession[] {
  try {
    const raw = localStorage.getItem(STORAGE_SESSIONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as AnalysisSession[]) : [];
  } catch {
    return [];
  }
}

function loadActiveSessionId(): string | null {
  try {
    return localStorage.getItem(STORAGE_ACTIVE_ID_KEY);
  } catch {
    return null;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => {
    if (typeof window !== 'undefined' && window.location.search.includes('autostart=1')) {
      return 'dashboard';
    }
    return 'landing';
  });

  const [profile, setProfile] = useState<StudentProfile>(() => loadStoredProfile());
  const [sessions, setSessions] = useState<AnalysisSession[]>(() => loadStoredSessions());
  const [activeSessionId, setActiveSessionId] = useState<string | null>(() =>
    loadActiveSessionId()
  );

  const [jobDescriptionText, setJobDescriptionText] = useState<string>('');
  const [analyzerLoading, setAnalyzerLoading] = useState(false);
  const [analyzerError, setAnalyzerError] = useState<string | null>(null);

  const [roadmapLoading, setRoadmapLoading] = useState(false);
  const [roadmapError, setRoadmapError] = useState<string | null>(null);

  const [interviewGenLoading, setInterviewGenLoading] = useState(false);
  const [interviewEvalLoading, setInterviewEvalLoading] = useState(false);
  const [interviewError, setInterviewError] = useState<string | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROFILE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SESSIONS_KEY, JSON.stringify(sessions));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [sessions]);

  useEffect(() => {
    try {
      if (activeSessionId) {
        localStorage.setItem(STORAGE_ACTIVE_ID_KEY, activeSessionId);
      } else {
        localStorage.removeItem(STORAGE_ACTIVE_ID_KEY);
      }
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [activeSessionId]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const activeSession = useMemo(() => {
    return sessions.find((s) => s.id === activeSessionId) ?? null;
  }, [sessions, activeSessionId]);

  // Recompute skill gap & readiness dynamically against current profile whenever profile or active session changes
  const computedSkillGap = useMemo(() => {
    if (!activeSession) return null;
    return analyzeSkillGap(profile, activeSession.jobAnalysis);
  }, [profile, activeSession]);

  const computedReadiness = useMemo(() => {
    if (!computedSkillGap) return null;
    return calculateReadinessScore(computedSkillGap);
  }, [computedSkillGap]);

  const upsertActiveSession = (
    updater: (prev: AnalysisSession) => AnalysisSession
  ) => {
    if (!activeSessionId) return;
    setSessions((prev) =>
      prev.map((s) => (s.id === activeSessionId ? updater(s) : s))
    );
  };

  const createAndActivateSession = (params: {
    jobDescriptionRaw: string;
    jobAnalysis: JobAnalysis;
    isSampleDemo: boolean;
    roadmap?: LearningRoadmap | null;
    interviewQuestions?: MockInterviewQuestion[];
    targetProfile?: StudentProfile;
  }) => {
    const usedProfile = params.targetProfile ?? profile;
    const gap = analyzeSkillGap(usedProfile, params.jobAnalysis);
    const readiness = calculateReadinessScore(gap);
    const now = new Date().toISOString();

    const newSession: AnalysisSession = {
      id: `sess-${Date.now()}`,
      title: params.jobAnalysis.jobTitle,
      isSampleDemo: params.isSampleDemo,
      createdAt: now,
      updatedAt: now,
      jobDescriptionRaw: params.jobDescriptionRaw,
      profileSnapshot: usedProfile,
      jobAnalysis: params.jobAnalysis,
      skillGap: gap,
      readinessScore: readiness,
      roadmap: params.roadmap ?? null,
      interviewQuestions: params.interviewQuestions ?? [],
    };

    setSessions((prev) => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
    return newSession;
  };

  const handleLaunchFullDemo = () => {
    const demoProfile = { ...SAMPLE_STUDENT_PROFILE, updatedAt: new Date().toISOString() };
    setProfile(demoProfile);
    setJobDescriptionText(SAMPLE_JOB_DESCRIPTION);
    setAnalyzerError(null);
    setRoadmapError(null);
    setInterviewError(null);

    createAndActivateSession({
      jobDescriptionRaw: SAMPLE_JOB_DESCRIPTION,
      jobAnalysis: { ...SAMPLE_JOB_ANALYSIS_DEMO, analyzedAt: new Date().toISOString() },
      isSampleDemo: true,
      roadmap: { ...SAMPLE_ROADMAP_DEMO, generatedAt: new Date().toISOString() },
      interviewQuestions: SAMPLE_INTERVIEW_QUESTIONS_DEMO.map((q) => ({ ...q })),
      targetProfile: demoProfile,
    });

    setActivePage('dashboard');
    setToastMessage('Sample Demonstration Mode loaded for Alex.');
  };

  const handleLoadSampleProfileOnly = () => {
    const demoProfile = { ...SAMPLE_STUDENT_PROFILE, updatedAt: new Date().toISOString() };
    setProfile(demoProfile);
    setToastMessage('Loaded Sample Profile for Alex.');
  };

  const handleSaveProfile = (updated: StudentProfile) => {
    setProfile(updated);
    if (activeSession) {
      const gap = analyzeSkillGap(updated, activeSession.jobAnalysis);
      const readiness = calculateReadinessScore(gap);
      upsertActiveSession((prev) => ({
        ...prev,
        profileSnapshot: updated,
        skillGap: gap,
        readinessScore: readiness,
        updatedAt: new Date().toISOString(),
      }));
    }
    setToastMessage('Profile updated.');
  };

  const handleAddSkillFromGap = (skillName: string) => {
    const alreadyExists = profile.technicalSkills.some(
      (s) => s.toLowerCase() === skillName.toLowerCase()
    );
    if (alreadyExists) return;
    const updated: StudentProfile = {
      ...profile,
      technicalSkills: [...profile.technicalSkills, skillName],
      updatedAt: new Date().toISOString(),
    };
    handleSaveProfile(updated);
    setToastMessage(`Added "${skillName}" to your profile and recalculated readiness.`);
  };

  const handleAnalyzeWithGemini = async (text: string) => {
    if (!profile.name.trim() || profile.technicalSkills.length === 0) {
      // Ensure user has a profile baseline or guide them clearly
      setToastMessage('Tip: Fill out your Student Profile skills for tailored gap detection.');
    }

    setAnalyzerLoading(true);
    setAnalyzerError(null);
    try {
      const analysis = await analyzeJobDescriptionApi(text);
      createAndActivateSession({
        jobDescriptionRaw: text,
        jobAnalysis: analysis,
        isSampleDemo: profile.isSampleDemo,
      });
      setToastMessage('Job description analyzed with Gemini.');
    } catch (err) {
      setAnalyzerError(
        err instanceof Error ? err.message : 'Could not analyze job description.'
      );
    } finally {
      setAnalyzerLoading(false);
    }
  };

  const handleUseSampleDemoAnalysis = () => {
    setAnalyzerError(null);
    setJobDescriptionText(SAMPLE_JOB_DESCRIPTION);
    const activeProf =
      profile.name.trim() && profile.technicalSkills.length > 0
        ? profile
        : { ...SAMPLE_STUDENT_PROFILE, updatedAt: new Date().toISOString() };
    if (!profile.name.trim() || profile.technicalSkills.length === 0) {
      setProfile(activeProf);
    }
    createAndActivateSession({
      jobDescriptionRaw: SAMPLE_JOB_DESCRIPTION,
      jobAnalysis: { ...SAMPLE_JOB_ANALYSIS_DEMO, analyzedAt: new Date().toISOString() },
      isSampleDemo: true,
      targetProfile: activeProf,
    });
    setToastMessage('Loaded Sample Demonstration job analysis.');
  };

  const handleGenerateRoadmap = async () => {
    if (!activeSession || !computedSkillGap) return;
    setRoadmapLoading(true);
    setRoadmapError(null);
    try {
      const roadmap = await generateRoadmapApi({
        jobTitle: activeSession.jobAnalysis.jobTitle,
        profile,
        missingSkills: computedSkillGap.missingSkills,
      });
      upsertActiveSession((prev) => ({
        ...prev,
        roadmap,
        updatedAt: new Date().toISOString(),
      }));
      setToastMessage('Personalized learning roadmap generated by Gemini.');
    } catch (err) {
      setRoadmapError(
        err instanceof Error ? err.message : 'Could not generate learning roadmap.'
      );
    } finally {
      setRoadmapLoading(false);
    }
  };

  const handleUseSampleRoadmap = () => {
    if (!activeSession) return;
    setRoadmapError(null);
    upsertActiveSession((prev) => ({
      ...prev,
      roadmap: {
        ...SAMPLE_ROADMAP_DEMO,
        targetRole: prev.jobAnalysis.jobTitle,
        generatedAt: new Date().toISOString(),
      },
      updatedAt: new Date().toISOString(),
    }));
    setToastMessage('Loaded Sample Demonstration roadmap.');
  };

  const handleToggleChecklist = (milestoneId: string, checklistId: string) => {
    if (!activeSession?.roadmap) return;
    upsertActiveSession((prev) => {
      if (!prev.roadmap) return prev;
      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        roadmap: {
          ...prev.roadmap,
          milestones: prev.roadmap.milestones.map((m) => {
            if (m.id !== milestoneId) return m;
            return {
              ...m,
              checklist: m.checklist.map((c) =>
                c.id === checklistId ? { ...c, completed: !c.completed } : c
              ),
            };
          }),
        },
      };
    });
  };

  const handleGenerateInterview = async () => {
    if (!activeSession) return;
    setInterviewGenLoading(true);
    setInterviewError(null);
    try {
      const questions = await generateInterviewQuestionsApi({
        jobAnalysis: activeSession.jobAnalysis,
        profile,
      });
      upsertActiveSession((prev) => ({
        ...prev,
        interviewQuestions: questions,
        updatedAt: new Date().toISOString(),
      }));
      setToastMessage('Generated 5 interview questions with Gemini.');
    } catch (err) {
      setInterviewError(
        err instanceof Error ? err.message : 'Could not generate interview questions.'
      );
    } finally {
      setInterviewGenLoading(false);
    }
  };

  const handleUseSampleQuestions = () => {
    if (!activeSession) return;
    setInterviewError(null);
    upsertActiveSession((prev) => ({
      ...prev,
      interviewQuestions: SAMPLE_INTERVIEW_QUESTIONS_DEMO.map((q) => ({ ...q })),
      updatedAt: new Date().toISOString(),
    }));
    setToastMessage('Loaded Sample Demonstration interview questions.');
  };

  const handleUpdateInterviewAnswer = (questionId: string, answer: string) => {
    upsertActiveSession((prev) => ({
      ...prev,
      interviewQuestions: prev.interviewQuestions.map((q) =>
        q.id === questionId ? { ...q, userAnswer: answer } : q
      ),
    }));
  };

  const handleEvaluateInterviewAnswer = async (questionId: string) => {
    if (!activeSession) return;
    const targetQ = activeSession.interviewQuestions.find((q) => q.id === questionId);
    if (!targetQ) return;

    setInterviewEvalLoading(true);
    setInterviewError(null);
    try {
      const feedback = await evaluateInterviewAnswerApi({
        jobTitle: activeSession.jobAnalysis.jobTitle,
        question: targetQ.question,
        focusSkill: targetQ.focusSkill,
        userAnswer: targetQ.userAnswer,
      });
      upsertActiveSession((prev) => ({
        ...prev,
        updatedAt: new Date().toISOString(),
        interviewQuestions: prev.interviewQuestions.map((q) =>
          q.id === questionId ? { ...q, feedback } : q
        ),
      }));
      setToastMessage('AI interview coaching feedback ready.');
    } catch (err) {
      setInterviewError(
        err instanceof Error ? err.message : 'Could not evaluate interview answer.'
      );
    } finally {
      setInterviewEvalLoading(false);
    }
  };

  const handleUseSampleFeedback = (questionId: string) => {
    if (!activeSession) return;
    const targetQ = activeSession.interviewQuestions.find((q) => q.id === questionId);
    if (!targetQ) return;
    setInterviewError(null);
    const feedback = buildSampleFeedbackDemo(targetQ, targetQ.userAnswer);
    upsertActiveSession((prev) => ({
      ...prev,
      interviewQuestions: prev.interviewQuestions.map((q) =>
        q.id === questionId ? { ...q, feedback } : q
      ),
    }));
    setToastMessage('Loaded Sample Demonstration coaching feedback.');
  };

  const handleDownloadActivePdf = () => {
    if (!activeSession || !computedSkillGap || !computedReadiness) return;
    const filename = exportCareerReportPdf({
      profile,
      jobAnalysis: activeSession.jobAnalysis,
      skillGap: computedSkillGap,
      readinessScore: computedReadiness,
      roadmap: activeSession.roadmap,
      isSampleDemo: activeSession.isSampleDemo || profile.isSampleDemo,
    });
    setToastMessage(`Exported PDF: ${filename}`);
  };

  const handleDownloadSessionPdf = (session: AnalysisSession) => {
    const gap = analyzeSkillGap(session.profileSnapshot, session.jobAnalysis);
    const score = calculateReadinessScore(gap);
    const filename = exportCareerReportPdf({
      profile: session.profileSnapshot,
      jobAnalysis: session.jobAnalysis,
      skillGap: gap,
      readinessScore: score,
      roadmap: session.roadmap,
      isSampleDemo: session.isSampleDemo,
    });
    setToastMessage(`Exported PDF: ${filename}`);
  };

  const handlePrintReport = () => {
    window.print();
  };

  const handleSelectSession = (sessionId: string) => {
    const found = sessions.find((s) => s.id === sessionId);
    if (!found) return;
    setActiveSessionId(found.id);
    setJobDescriptionText(found.jobDescriptionRaw);
    setActivePage('readiness');
    setToastMessage(`Opened analysis: ${found.title}`);
  };

  const handleDeleteSession = (sessionId: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== sessionId));
    if (activeSessionId === sessionId) {
      setActiveSessionId(null);
    }
    setToastMessage('Analysis removed from history.');
  };

  const handleSwitchToOwnProfile = () => {
    setProfile({
      ...EMPTY_PROFILE,
      updatedAt: new Date().toISOString(),
    });
    setActivePage('profile');
  };

  if (activePage === 'landing') {
    return (
      <LandingPage
        onLaunchDemo={handleLaunchFullDemo}
        onOpenWorkspace={() => setActivePage('dashboard')}
      />
    );
  }

  return (
    <>
      <SidebarLayout
        activePage={activePage}
        onNavigate={setActivePage}
        profile={profile}
        isSampleDemo={profile.isSampleDemo || Boolean(activeSession?.isSampleDemo)}
        hasActiveAnalysis={Boolean(activeSession)}
        onDownloadPdf={handleDownloadActivePdf}
        onSwitchToOwnProfile={handleSwitchToOwnProfile}
      >
        {activePage === 'dashboard' && (
          <DashboardOverview
            profile={profile}
            activeSession={
              activeSession && computedSkillGap && computedReadiness
                ? {
                    ...activeSession,
                    skillGap: computedSkillGap,
                    readinessScore: computedReadiness,
                  }
                : null
            }
            historyCount={sessions.length}
            onNavigate={setActivePage}
            onLaunchDemo={handleLaunchFullDemo}
            onDownloadPdf={handleDownloadActivePdf}
          />
        )}

        {activePage === 'profile' && (
          <ProfileView
            profile={profile}
            onSaveProfile={handleSaveProfile}
            onLoadSampleAlex={handleLoadSampleProfileOnly}
          />
        )}

        {activePage === 'analyzer' && (
          <JobAnalyzerView
            jobDescriptionText={jobDescriptionText}
            onChangeJobDescriptionText={setJobDescriptionText}
            activeAnalysis={activeSession?.jobAnalysis ?? null}
            isLoading={analyzerLoading}
            errorMessage={analyzerError}
            onAnalyzeWithGemini={handleAnalyzeWithGemini}
            onUseSampleDemoAnalysis={handleUseSampleDemoAnalysis}
            onNavigate={setActivePage}
          />
        )}

        {activePage === 'skill-gap' && (
          <SkillGapView
            profile={profile}
            jobAnalysis={activeSession?.jobAnalysis ?? null}
            skillGap={computedSkillGap}
            onAddSkillToProfile={handleAddSkillFromGap}
            onNavigate={setActivePage}
          />
        )}

        {activePage === 'readiness' && (
          <ReadinessScoreView
            jobAnalysis={activeSession?.jobAnalysis ?? null}
            skillGap={computedSkillGap}
            readinessScore={computedReadiness}
            onNavigate={setActivePage}
            onDownloadPdf={handleDownloadActivePdf}
            onPrintReport={handlePrintReport}
          />
        )}

        {activePage === 'roadmap' && (
          <RoadmapView
            jobAnalysis={activeSession?.jobAnalysis ?? null}
            skillGap={computedSkillGap}
            roadmap={activeSession?.roadmap ?? null}
            isLoading={roadmapLoading}
            errorMessage={roadmapError}
            onGenerateRoadmap={handleGenerateRoadmap}
            onUseSampleRoadmap={handleUseSampleRoadmap}
            onToggleChecklist={handleToggleChecklist}
            onDownloadPdf={handleDownloadActivePdf}
            onPrintReport={handlePrintReport}
            onNavigate={setActivePage}
          />
        )}

        {activePage === 'interview' && (
          <MockInterviewView
            jobAnalysis={activeSession?.jobAnalysis ?? null}
            questions={activeSession?.interviewQuestions ?? []}
            isGeneratingQuestions={interviewGenLoading}
            isEvaluatingAnswer={interviewEvalLoading}
            errorMessage={interviewError}
            onGenerateQuestions={handleGenerateInterview}
            onUseSampleQuestions={handleUseSampleQuestions}
            onUpdateAnswer={handleUpdateInterviewAnswer}
            onEvaluateAnswer={handleEvaluateInterviewAnswer}
            onUseSampleFeedback={handleUseSampleFeedback}
            onNavigate={setActivePage}
          />
        )}

        {activePage === 'history' && (
          <HistoryView
            sessions={sessions}
            activeSessionId={activeSessionId}
            onSelectSession={handleSelectSession}
            onDeleteSession={handleDeleteSession}
            onDownloadSessionPdf={handleDownloadSessionPdf}
            onNavigate={setActivePage}
          />
        )}

        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="no-print fixed bottom-5 right-5 z-50 rounded-lg border border-violet-500/40 bg-[#141C34] px-4 py-3 text-xs font-medium text-white shadow-lg"
          >
            {toastMessage}
          </div>
        )}
      </SidebarLayout>

      {/* Dedicated clean white-paper print view */}
      <PrintableReport
        profile={profile}
        jobAnalysis={activeSession?.jobAnalysis ?? null}
        skillGap={computedSkillGap}
        readinessScore={computedReadiness}
        roadmap={activeSession?.roadmap ?? null}
        isSampleDemo={profile.isSampleDemo || Boolean(activeSession?.isSampleDemo)}
      />
    </>
  );
}
