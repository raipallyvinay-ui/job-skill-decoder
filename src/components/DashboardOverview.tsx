import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Download,
  FileSearch,
  Gauge,
  Layers,
  MessageSquare,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import type { AnalysisSession, PageId, StudentProfile } from '../types/career';

interface DashboardOverviewProps {
  profile: StudentProfile;
  activeSession: AnalysisSession | null;
  historyCount: number;
  onNavigate: (page: PageId) => void;
  onLaunchDemo: () => void;
  onDownloadPdf: () => void;
}

export default function DashboardOverview({
  profile,
  activeSession,
  historyCount,
  onNavigate,
  onLaunchDemo,
  onDownloadPdf,
}: DashboardOverviewProps) {
  const hasProfile = Boolean(profile.name.trim() && profile.technicalSkills.length > 0);
  const hasAnalysis = Boolean(activeSession?.jobAnalysis);
  const hasRoadmap = Boolean(activeSession?.roadmap && activeSession.roadmap.milestones.length > 0);
  const hasInterview = Boolean(
    activeSession?.interviewQuestions && activeSession.interviewQuestions.length > 0
  );

  const totalChecklist =
    activeSession?.roadmap?.milestones.reduce((acc, m) => acc + m.checklist.length, 0) ?? 0;
  const doneChecklist =
    activeSession?.roadmap?.milestones.reduce(
      (acc, m) => acc + m.checklist.filter((c) => c.completed).length,
      0
    ) ?? 0;
  const roadmapPct =
    totalChecklist > 0 ? Math.round((doneChecklist / totalChecklist) * 100) : 0;

  const workflowSteps: Array<{
    step: string;
    label: string;
    done: boolean;
    page: PageId;
  }> = [
    { step: '01', label: 'Student Profile', done: hasProfile, page: 'profile' },
    { step: '02', label: 'Job Description Analysis', done: hasAnalysis, page: 'analyzer' },
    { step: '03', label: 'Skill Gap Detection', done: hasAnalysis, page: 'skill-gap' },
    { step: '04', label: 'Readiness Score', done: hasAnalysis, page: 'readiness' },
    { step: '05', label: 'Learning Roadmap', done: hasRoadmap, page: 'roadmap' },
    { step: '06', label: 'Mock Interview', done: hasInterview, page: 'interview' },
  ];

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <section className="rounded-xl border border-slate-800 bg-[#0F1629] p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-medium text-violet-300 mb-1">
              {profile.isSampleDemo
                ? 'Demonstration Workspace · Sample Student Profile'
                : 'Personal Career Readiness Workspace'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {hasProfile ? `Welcome back, ${profile.name}` : 'Set up your student profile'}
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              {hasProfile
                ? `${profile.degree} · ${profile.yearOfStudy} · ${profile.technicalSkills.length} listed technical skills`
                : 'Enter your academic background and technical skills, or launch the sample demonstration as Alex.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            {!hasAnalysis && (
              <button
                type="button"
                onClick={onLaunchDemo}
                className="inline-flex items-center gap-2 rounded-lg border border-violet-500/40 bg-violet-500/10 px-4 py-2.5 text-sm font-semibold text-violet-200 hover:bg-violet-500/20 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Load Sample Demo (Alex)
              </button>
            )}
            <button
              type="button"
              onClick={() => onNavigate(hasAnalysis ? 'readiness' : 'analyzer')}
              className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 transition-colors cursor-pointer whitespace-nowrap"
            >
              {hasAnalysis ? 'View Readiness Report' : 'Analyze a Job Description'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* KPI Metrics Row */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-800 bg-[#0F1629] p-5">
          <p className="text-xs font-medium text-slate-400">Readiness Match Score</p>
          <p className="font-mono-tabular mt-2 text-3xl font-bold text-white">
            {activeSession ? `${activeSession.readinessScore.overallPercentage}%` : '—'}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {activeSession
              ? activeSession.readinessScore.readinessTier
              : 'Analyze a role to calculate'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#0F1629] p-5">
          <p className="text-xs font-medium text-slate-400">Matched vs. Missing Skills</p>
          <p className="font-mono-tabular mt-2 text-3xl font-bold text-white">
            {activeSession
              ? `${activeSession.skillGap.matchedSkills.length} / ${activeSession.readinessScore.totalRequiredCount}`
              : '—'}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {activeSession
              ? `${activeSession.skillGap.missingSkills.length} skill gaps identified`
              : 'No active job analysis'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#0F1629] p-5">
          <p className="text-xs font-medium text-slate-400">Roadmap Progress</p>
          <p className="font-mono-tabular mt-2 text-3xl font-bold text-white">
            {hasRoadmap ? `${roadmapPct}%` : '—'}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {hasRoadmap
              ? `${doneChecklist} of ${totalChecklist} tasks checked`
              : 'Generate a learning roadmap'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#0F1629] p-5">
          <p className="text-xs font-medium text-slate-400">Saved Analyses</p>
          <p className="font-mono-tabular mt-2 text-3xl font-bold text-white">
            {historyCount}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Stored locally in this browser
          </p>
        </div>
      </section>

      {/* End-to-End Student Journey Stepper */}
      <section className="rounded-xl border border-slate-800 bg-[#0F1629] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h3 className="font-display text-lg font-semibold text-white">
              Readiness Workflow
            </h3>
            <p className="text-sm text-slate-400">
              Complete each stage in sequence or jump directly to any module.
            </p>
          </div>
          {activeSession && (
            <button
              type="button"
              onClick={onDownloadPdf}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#151E35] px-4 py-2 text-xs font-semibold text-slate-100 hover:border-violet-500/50 transition-colors cursor-pointer"
            >
              <Download className="h-4 w-4 text-violet-300" aria-hidden="true" />
              Download Readiness PDF
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {workflowSteps.map((s) => (
            <button
              key={s.step}
              type="button"
              onClick={() => onNavigate(s.page)}
              className="flex items-center justify-between rounded-lg border border-slate-800 bg-[#131B30] px-4 py-3.5 text-left hover:border-violet-500/40 hover:bg-[#17213A] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                {s.done ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" aria-hidden="true" />
                ) : (
                  <Circle className="h-5 w-5 text-slate-500 shrink-0" aria-hidden="true" />
                )}
                <div className="min-w-0">
                  <p className="font-mono-tabular text-xs text-slate-400">Step {s.step}</p>
                  <p className="text-sm font-medium text-white truncate">{s.label}</p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
            </button>
          ))}
        </div>
      </section>

      {/* Quick Module Shortcuts */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <button
          type="button"
          onClick={() => onNavigate('profile')}
          className="rounded-xl border border-slate-800 bg-[#0F1629] p-5 text-left hover:border-slate-700 transition-colors cursor-pointer"
        >
          <UserCheck className="h-5 w-5 text-violet-300 mb-3" aria-hidden="true" />
          <h4 className="font-display text-base font-semibold text-white">Student Profile</h4>
          <p className="mt-1 text-xs text-slate-400">
            Update skills, degree, and target role.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('analyzer')}
          className="rounded-xl border border-slate-800 bg-[#0F1629] p-5 text-left hover:border-slate-700 transition-colors cursor-pointer"
        >
          <FileSearch className="h-5 w-5 text-violet-300 mb-3" aria-hidden="true" />
          <h4 className="font-display text-base font-semibold text-white">Job Analyzer</h4>
          <p className="mt-1 text-xs text-slate-400">
            Decode an internship posting with Gemini.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('skill-gap')}
          className="rounded-xl border border-slate-800 bg-[#0F1629] p-5 text-left hover:border-slate-700 transition-colors cursor-pointer"
        >
          <Layers className="h-5 w-5 text-violet-300 mb-3" aria-hidden="true" />
          <h4 className="font-display text-base font-semibold text-white">Skill Gap & Score</h4>
          <p className="mt-1 text-xs text-slate-400">
            Inspect matched vs. missing requirements.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('roadmap')}
          className="rounded-xl border border-slate-800 bg-[#0F1629] p-5 text-left hover:border-slate-700 transition-colors cursor-pointer"
        >
          <BookOpen className="h-5 w-5 text-violet-300 mb-3" aria-hidden="true" />
          <h4 className="font-display text-base font-semibold text-white">Learning Roadmap</h4>
          <p className="mt-1 text-xs text-slate-400">
            Track milestones and export PDF reports.
          </p>
        </button>
      </section>

      {activeSession && (
        <section className="rounded-xl border border-slate-800 bg-[#0F1629] p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-medium text-slate-400">Active Target Opportunity</p>
              <h3 className="font-display text-lg font-semibold text-white mt-0.5">
                {activeSession.jobAnalysis.jobTitle}
              </h3>
              <p className="text-sm text-slate-300 mt-1 max-w-2xl">
                {activeSession.jobAnalysis.roleExplanation}
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('readiness')}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#151E35] px-4 py-2 text-xs font-semibold text-white hover:border-slate-500 cursor-pointer"
              >
                <Gauge className="h-4 w-4 text-violet-300" aria-hidden="true" />
                Readiness
              </button>
              <button
                type="button"
                onClick={() => onNavigate('interview')}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#151E35] px-4 py-2 text-xs font-semibold text-white hover:border-slate-500 cursor-pointer"
              >
                <MessageSquare className="h-4 w-4 text-violet-300" aria-hidden="true" />
                Mock Interview
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
