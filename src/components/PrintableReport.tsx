import type {
  JobAnalysis,
  LearningRoadmap,
  ReadinessScoreReport,
  SkillGapReport,
  StudentProfile,
} from '../types/career';
import { buildPdfReportPayload } from '../utils/pdfReportData';

interface PrintableReportProps {
  profile: StudentProfile;
  jobAnalysis: JobAnalysis | null;
  skillGap: SkillGapReport | null;
  readinessScore: ReadinessScoreReport | null;
  roadmap: LearningRoadmap | null;
  isSampleDemo: boolean;
}

/**
 * Clean white-paper print view rendered only during window.print() via @media print.
 */
export default function PrintableReport({
  profile,
  jobAnalysis,
  skillGap,
  readinessScore,
  roadmap,
  isSampleDemo,
}: PrintableReportProps) {
  if (!jobAnalysis || !skillGap || !readinessScore) {
    return null;
  }

  const payload = buildPdfReportPayload({
    profile,
    jobAnalysis,
    skillGap,
    readinessScore,
    roadmap,
    isSampleDemo,
  });

  return (
    <div className="hidden print-only-report bg-white text-slate-900 p-6 space-y-6">
      <header className="border-b-2 border-violet-700 pb-4">
        <h1 className="text-2xl font-bold text-slate-900">
          {payload.documentTitle}
        </h1>
        <p className="text-xs text-slate-600 mt-1">
          Generated {payload.generatedDateLabel} · {payload.modeLabel}
        </p>
      </header>

      <section className="space-y-1.5 text-sm">
        <h2 className="text-base font-bold text-slate-900 border-b border-slate-300 pb-1">
          1. Student & Target Opportunity
        </h2>
        <p>
          <strong>Student:</strong> {payload.studentSummary.name} ({payload.studentSummary.academicInfo})
        </p>
        <p>
          <strong>Preferred Role:</strong> {payload.studentSummary.preferredRole}
        </p>
        <p>
          <strong>Listed Technical Skills:</strong> {payload.studentSummary.listedSkills}
        </p>
        <p className="pt-1">
          <strong>Target Posting:</strong> {payload.roleSummary.jobTitle} —{' '}
          {payload.roleSummary.companyOrContext}
        </p>
        <p>{payload.roleSummary.roleExplanation}</p>
      </section>

      <section className="space-y-2 text-sm">
        <h2 className="text-base font-bold text-slate-900 border-b border-slate-300 pb-1">
          2. Career Readiness Score
        </h2>
        <p className="text-lg font-bold text-violet-800">
          {payload.readinessSummary.overallPercentage}% — {payload.readinessSummary.readinessTier}
        </p>
        <p className="text-xs text-slate-700">
          {payload.readinessSummary.matchedRatioLabel} ({payload.readinessSummary.pointsLabel})
        </p>
        <ul className="list-disc pl-5 text-xs space-y-1">
          {payload.readinessSummary.explanationSteps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ul>
        <p className="text-xs text-slate-600 italic">
          {payload.readinessSummary.disclaimer}
        </p>
      </section>

      <section className="space-y-1.5 text-xs">
        <h2 className="text-base font-bold text-slate-900 border-b border-slate-300 pb-1">
          3. Skill Gap Breakdown
        </h2>
        <p>
          <strong>Matched Skills:</strong> {payload.skillGapSummary.matched.join(', ') || 'None'}
        </p>
        <p>
          <strong>Missing Critical:</strong>{' '}
          {payload.skillGapSummary.missingCritical.join(', ') || 'None'}
        </p>
        <p>
          <strong>Missing Important:</strong>{' '}
          {payload.skillGapSummary.missingImportant.join(', ') || 'None'}
        </p>
        <p>
          <strong>Missing Nice-to-Have:</strong>{' '}
          {payload.skillGapSummary.missingNiceToHave.join(', ') || 'None'}
        </p>
      </section>

      <section className="space-y-3 text-xs">
        <h2 className="text-base font-bold text-slate-900 border-b border-slate-300 pb-1">
          4. Personalized Learning Roadmap
        </h2>
        {!payload.roadmapSummary.available ? (
          <p>No roadmap generated yet.</p>
        ) : (
          <>
            <p className="font-semibold">
              Estimated Duration: {payload.roadmapSummary.totalEstimatedDuration} · Progress:{' '}
              {payload.roadmapSummary.completedTasks}/{payload.roadmapSummary.totalTasks} tasks (
              {payload.roadmapSummary.completionPercentage}%)
            </p>
            {payload.roadmapSummary.phases.map((phase) => (
              <div key={phase.phase} className="space-y-2 pt-2">
                <h3 className="text-sm font-bold text-slate-800">{phase.phaseLabel}</h3>
                {phase.items.map((item, idx) => (
                  <div key={idx} className="border border-slate-300 rounded p-2.5 space-y-1">
                    <p className="font-bold text-slate-900">
                      {item.skill} ({item.priority} Priority · {item.estimatedDuration})
                    </p>
                    <p>
                      <strong>Learn:</strong> {item.whatToLearn}
                    </p>
                    <p>
                      <strong>Mini-Project:</strong> {item.miniProject}
                    </p>
                    <p>
                      <strong>Resources:</strong> {item.resources.join(' | ')}
                    </p>
                    <ul className="pl-4 space-y-0.5 pt-1">
                      {item.checklist.map((task, tIdx) => (
                        <li key={tIdx}>
                          {task.completed ? '[x]' : '[ ]'} {task.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </>
        )}
      </section>
    </div>
  );
}
