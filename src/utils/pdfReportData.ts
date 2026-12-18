import type {
  JobAnalysis,
  LearningRoadmap,
  ReadinessScoreReport,
  RoadmapPhase,
  SkillGapReport,
  StudentProfile,
} from '../types/career';

export interface PdfReportPayload {
  documentTitle: string;
  generatedDateLabel: string;
  modeLabel: string;
  studentSummary: {
    name: string;
    academicInfo: string;
    preferredRole: string;
    listedSkills: string;
  };
  roleSummary: {
    jobTitle: string;
    companyOrContext: string;
    roleExplanation: string;
    experienceRequirements: string;
  };
  readinessSummary: {
    overallPercentage: number;
    readinessTier: string;
    matchedRatioLabel: string;
    pointsLabel: string;
    explanationSteps: string[];
    disclaimer: string;
  };
  skillGapSummary: {
    matched: string[];
    missingCritical: string[];
    missingImportant: string[];
    missingNiceToHave: string[];
    needsImprovement: string[];
  };
  roadmapSummary: {
    available: boolean;
    totalEstimatedDuration: string;
    completionPercentage: number;
    completedTasks: number;
    totalTasks: number;
    phases: Array<{
      phase: RoadmapPhase;
      phaseLabel: string;
      items: Array<{
        skill: string;
        priority: string;
        estimatedDuration: string;
        whatToLearn: string;
        resources: string[];
        miniProject: string;
        checklist: Array<{ text: string; completed: boolean }>;
      }>;
    }>;
  };
}

export function buildPdfReportPayload(params: {
  profile: StudentProfile;
  jobAnalysis: JobAnalysis;
  skillGap: SkillGapReport;
  readinessScore: ReadinessScoreReport;
  roadmap: LearningRoadmap | null;
  isSampleDemo: boolean;
  generatedAt?: Date;
}): PdfReportPayload {
  const {
    profile,
    jobAnalysis,
    skillGap,
    readinessScore,
    roadmap,
    isSampleDemo,
    generatedAt = new Date(),
  } = params;

  const phaseLabels: Record<RoadmapPhase, string> = {
    beginner: 'Phase 1: Beginner Foundations',
    intermediate: 'Phase 2: Intermediate Core Skills',
    advanced: 'Phase 3: Advanced & Production Readiness',
  };

  let completedTasks = 0;
  let totalTasks = 0;
  const phaseOrder: RoadmapPhase[] = ['beginner', 'intermediate', 'advanced'];

  const phases = phaseOrder.map((phase) => {
    const items = (roadmap?.milestones ?? [])
      .filter((m) => m.phase === phase)
      .map((m) => {
        for (const c of m.checklist) {
          totalTasks += 1;
          if (c.completed) completedTasks += 1;
        }
        return {
          skill: m.skill,
          priority: m.priority.toUpperCase(),
          estimatedDuration: m.estimatedDuration,
          whatToLearn: m.whatToLearn,
          resources: m.suggestedResources,
          miniProject: m.miniProject,
          checklist: m.checklist.map((c) => ({
            text: c.text,
            completed: c.completed,
          })),
        };
      });

    return {
      phase,
      phaseLabel: phaseLabels[phase],
      items,
    };
  });

  const completionPercentage =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return {
    documentTitle: 'CareerDecode AI — Career Readiness & Learning Roadmap Report',
    generatedDateLabel: generatedAt.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }),
    modeLabel: isSampleDemo
      ? 'Sample Demonstration Mode (Sample Data)'
      : 'Student Profile Report',
    studentSummary: {
      name: profile.name,
      academicInfo: [profile.degree, profile.branch, profile.yearOfStudy, profile.college]
        .filter(Boolean)
        .join(' · '),
      preferredRole: profile.preferredRole,
      listedSkills: profile.technicalSkills.join(', ') || 'None listed',
    },
    roleSummary: {
      jobTitle: jobAnalysis.jobTitle,
      companyOrContext: jobAnalysis.companyOrContext || 'Target Opportunity',
      roleExplanation: jobAnalysis.roleExplanation,
      experienceRequirements: jobAnalysis.experienceRequirements,
    },
    readinessSummary: {
      overallPercentage: readinessScore.overallPercentage,
      readinessTier: readinessScore.readinessTier,
      matchedRatioLabel: `${readinessScore.matchedCount} of ${readinessScore.totalRequiredCount} technical skills matched`,
      pointsLabel: `${readinessScore.earnedPoints} / ${readinessScore.maxPossiblePoints} weighted points`,
      explanationSteps: readinessScore.explanationSteps,
      disclaimer: readinessScore.disclaimer,
    },
    skillGapSummary: {
      matched: skillGap.matchedSkills.map(
        (m) => `${m.requiredSkill} (via ${m.matchedStudentSkill})`
      ),
      missingCritical: skillGap.missingSkills
        .filter((s) => s.importance === 'critical')
        .map((s) => s.skill),
      missingImportant: skillGap.missingSkills
        .filter((s) => s.importance === 'important')
        .map((s) => s.skill),
      missingNiceToHave: skillGap.missingSkills
        .filter((s) => s.importance === 'nice-to-have')
        .map((s) => s.skill),
      needsImprovement: skillGap.needsImprovementSkills.map((s) => s.skill),
    },
    roadmapSummary: {
      available: Boolean(roadmap && roadmap.milestones.length > 0),
      totalEstimatedDuration: roadmap?.totalEstimatedDuration || 'Not yet generated',
      completionPercentage,
      completedTasks,
      totalTasks,
      phases: phases.filter((p) => p.items.length > 0),
    },
  };
}
