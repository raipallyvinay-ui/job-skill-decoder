import {
  ArrowRight,
  Download,
  FileSearch,
  Info,
  Printer,
} from 'lucide-react';
import type {
  JobAnalysis,
  PageId,
  ReadinessScoreReport,
  SkillGapReport,
} from '../types/career';

interface ReadinessScoreViewProps {
  jobAnalysis: JobAnalysis | null;
  skillGap: SkillGapReport | null;
  readinessScore: ReadinessScoreReport | null;
  onNavigate: (page: PageId) => void;
  onDownloadPdf: () => void;
  onPrintReport: () => void;
}

export default function ReadinessScoreView({
  jobAnalysis,
  skillGap,
  readinessScore,
  onNavigate,
  onDownloadPdf,
  onPrintReport,
}: ReadinessScoreViewProps) {
  if (!jobAnalysis || !skillGap || !readinessScore) {
    return (
      <div className="rounded-xl border border-slate-800 bg-[#0F1629] p-10 text-center space-y-4">
        <FileSearch className="h-10 w-10 text-violet-400 mx-auto" aria-hidden="true" />
        <h2 className="font-display text-xl font-semibold text-white">
          No Readiness Score Computed Yet
        </h2>
        <p className="text-sm text-slate-400 max-w-md mx-auto">
          Analyze a job description first so we can calculate your transparent skill-match score.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('analyzer')}
          className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 cursor-pointer"
        >
          Analyze a Job Posting
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    );
  }

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const dashOffset =
    circumference - (readinessScore.overallPercentage / 100) * circumference;

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium text-violet-300">
            Target Role · {jobAnalysis.jobTitle}
          </p>
          <h2 className="font-display text-xl font-bold text-white mt-1">
            Career Readiness Score
          </h2>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onDownloadPdf}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0F1629] px-4 py-2 text-xs font-semibold text-white hover:border-violet-500/50 transition-colors cursor-pointer"
          >
            <Download className="h-4 w-4 text-violet-300" aria-hidden="true" />
            Download PDF Report
          </button>
          <button
            type="button"
            onClick={onPrintReport}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0F1629] px-4 py-2 text-xs font-semibold text-white hover:border-slate-500 transition-colors cursor-pointer"
          >
            <Printer className="h-4 w-4 text-slate-300" aria-hidden="true" />
            Print Report
          </button>
          <button
            type="button"
            onClick={() => onNavigate('roadmap')}
            className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 transition-colors cursor-pointer"
          >
            Build Learning Roadmap
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Score Overview Card */}
      <section className="rounded-xl border border-slate-800 bg-[#0F1629] p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
          {/* Circular Gauge */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center text-center">
            <div className="relative h-40 w-40 flex items-center justify-center">
              <svg
                className="h-full w-full -rotate-90"
                viewBox="0 0 140 140"
                aria-label={`Career readiness score ${readinessScore.overallPercentage} percent`}
              >
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke="#1E293B"
                  strokeWidth="12"
                />
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke="#8B5CF6"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  className="transition-all duration-500"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono-tabular text-3xl font-bold text-white">
                  {readinessScore.overallPercentage}%
                </span>
                <span className="text-xs text-slate-400 mt-0.5">Skill Match</span>
              </div>
            </div>
            <p className="font-display text-base font-semibold text-violet-200 mt-3">
              {readinessScore.readinessTier}
            </p>
            <p className="font-mono-tabular text-xs text-slate-400 mt-1">
              {readinessScore.earnedPoints} / {readinessScore.maxPossiblePoints} weighted points
            </p>
          </div>

          {/* Breakdown Bars */}
          <div className="lg:col-span-8 space-y-5">
            <div>
              <h3 className="font-display text-base font-semibold text-white">
                Weighted Requirement Breakdown
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {readinessScore.matchedCount} of {readinessScore.totalRequiredCount} explicit
                technical requirements matched
              </p>
            </div>

            <div className="space-y-4">
              {readinessScore.breakdown.map((row) => {
                const pct =
                  row.totalCount > 0
                    ? Math.round((row.matchedCount / row.totalCount) * 100)
                    : 100;
                const label =
                  row.importance === 'critical'
                    ? 'Critical Skills (Weight 3x)'
                    : row.importance === 'important'
                    ? 'Important Skills (Weight 2x)'
                    : 'Nice-to-Have Skills (Weight 1x)';

                return (
                  <div key={row.importance} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-200">{label}</span>
                      <span className="font-mono-tabular text-slate-300">
                        {row.matchedCount}/{row.totalCount} matched · {row.earnedPoints}/
                        {row.maxPoints} pts ({pct}%)
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          row.importance === 'critical'
                            ? 'bg-violet-500'
                            : row.importance === 'important'
                            ? 'bg-indigo-400'
                            : 'bg-emerald-400'
                        }`}
                        style={{ width: `${row.totalCount > 0 ? pct : 0}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Matched vs Missing Lists */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="rounded-xl border border-slate-800 bg-[#0F1629] p-6 space-y-3">
          <h3 className="font-display text-base font-semibold text-white">
            Matched Technical Skills ({skillGap.matchedSkills.length})
          </h3>
          <p className="text-sm text-emerald-300 leading-relaxed">
            {skillGap.matchedSkills.map((m) => m.requiredSkill).join(' · ') ||
              'None matched yet'}
          </p>
        </section>

        <section className="rounded-xl border border-slate-800 bg-[#0F1629] p-6 space-y-3">
          <h3 className="font-display text-base font-semibold text-white">
            Missing Technical Skills ({skillGap.missingSkills.length})
          </h3>
          <p className="text-sm text-rose-300 leading-relaxed">
            {skillGap.missingSkills.map((m) => m.skill).join(' · ') ||
              'No missing technical skills'}
          </p>
        </section>
      </div>

      {/* Transparent Calculation Explanation + Disclaimer */}
      <section className="rounded-xl border border-slate-800 bg-[#0F1629] p-6 space-y-4">
        <h3 className="font-display text-base font-semibold text-white">
          How This Score Was Calculated
        </h3>
        <ol className="space-y-2 text-sm text-slate-300 list-decimal pl-5">
          {readinessScore.explanationSteps.map((step, idx) => (
            <li key={idx}>{step}</li>
          ))}
        </ol>

        <div className="flex items-start gap-2.5 rounded-lg border border-slate-700 bg-[#131B30] p-4 text-xs text-slate-300 leading-relaxed">
          <Info className="h-4 w-4 text-violet-300 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{readinessScore.disclaimer}</p>
        </div>
      </section>
    </div>
  );
}
