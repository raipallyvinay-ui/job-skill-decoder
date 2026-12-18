import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckSquare,
  Clock,
  Download,
  FileSearch,
  Hammer,
  Loader2,
  Printer,
  RefreshCw,
  Sparkles,
  Square,
} from 'lucide-react';
import type {
  JobAnalysis,
  LearningRoadmap,
  PageId,
  RoadmapPhase,
  SkillGapReport,
} from '../types/career';

interface RoadmapViewProps {
  jobAnalysis: JobAnalysis | null;
  skillGap: SkillGapReport | null;
  roadmap: LearningRoadmap | null;
  isLoading: boolean;
  errorMessage: string | null;
  onGenerateRoadmap: () => void;
  onUseSampleRoadmap: () => void;
  onToggleChecklist: (milestoneId: string, checklistId: string) => void;
  onDownloadPdf: () => void;
  onPrintReport: () => void;
  onNavigate: (page: PageId) => void;
}

const PHASE_META: Record<
  RoadmapPhase,
  { title: string; subtitle: string; accent: string }
> = {
  beginner: {
    title: 'Beginner Milestones',
    subtitle: 'Foundational skills and core workflows to lock down first',
    accent: 'text-emerald-300',
  },
  intermediate: {
    title: 'Intermediate Milestones',
    subtitle: 'Applied architecture, APIs, and database integration',
    accent: 'text-violet-300',
  },
  advanced: {
    title: 'Advanced Milestones',
    subtitle: 'Production quality, automated testing, and deployment readiness',
    accent: 'text-amber-300',
  },
};

export default function RoadmapView({
  jobAnalysis,
  skillGap,
  roadmap,
  isLoading,
  errorMessage,
  onGenerateRoadmap,
  onUseSampleRoadmap,
  onToggleChecklist,
  onDownloadPdf,
  onPrintReport,
  onNavigate,
}: RoadmapViewProps) {
  const [phaseFilter, setPhaseFilter] = useState<'all' | RoadmapPhase>('all');

  if (!jobAnalysis || !skillGap) {
    return (
      <div className="rounded-xl border border-slate-800 bg-[#0F1629] p-10 text-center space-y-4">
        <FileSearch className="h-10 w-10 text-violet-400 mx-auto" aria-hidden="true" />
        <h2 className="font-display text-xl font-semibold text-white">
          Analyze a Job Role First
        </h2>
        <p className="text-sm text-slate-400 max-w-md mx-auto">
          Once we know which skills are missing for your target role, Gemini can build a
          milestone-by-milestone learning roadmap.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('analyzer')}
          className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 cursor-pointer"
        >
          Go to Job Analyzer
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    );
  }

  const totalTasks =
    roadmap?.milestones.reduce((sum, m) => sum + m.checklist.length, 0) ?? 0;
  const completedTasks =
    roadmap?.milestones.reduce(
      (sum, m) => sum + m.checklist.filter((c) => c.completed).length,
      0
    ) ?? 0;
  const completionPct =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const phasesToRender: RoadmapPhase[] =
    phaseFilter === 'all'
      ? ['beginner', 'intermediate', 'advanced']
      : [phaseFilter];

  return (
    <div className="space-y-8">
      {/* Header & Actions */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-medium text-violet-300">
            Target Role · {jobAnalysis.jobTitle}
          </p>
          <h2 className="font-display text-xl font-bold text-white mt-1">
            Personalized Learning Roadmap
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            {skillGap.missingSkills.length} missing technical skills organized into actionable
            milestones, mini-projects, and checklists.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          {roadmap && (
            <>
              <button
                type="button"
                onClick={onDownloadPdf}
                className="inline-flex items-center gap-2 rounded-lg border border-violet-500/40 bg-violet-500/15 px-4 py-2 text-xs font-semibold text-violet-100 hover:bg-violet-500/25 transition-colors cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download PDF Report
              </button>
              <button
                type="button"
                onClick={onPrintReport}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0F1629] px-4 py-2 text-xs font-semibold text-slate-100 hover:border-slate-500 transition-colors cursor-pointer"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                Print Report
              </button>
            </>
          )}
          <button
            type="button"
            onClick={onGenerateRoadmap}
            disabled={isLoading || skillGap.missingSkills.length === 0}
            className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 transition-colors disabled:opacity-60 cursor-pointer"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Generating Roadmap...
              </>
            ) : (
              <>
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                {roadmap ? 'Regenerate Roadmap' : 'Generate Roadmap with Gemini'}
              </>
            )}
          </button>
        </div>
      </div>

      {/* Error Alert */}
      {errorMessage && (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 space-y-3"
        >
          <div className="flex items-start gap-2.5 text-sm text-rose-200">
            <AlertTriangle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-rose-100">Roadmap Generation Unavailable</p>
              <p className="mt-0.5 text-rose-200/90">{errorMessage}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onGenerateRoadmap}
              disabled={isLoading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/40 bg-rose-500/20 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-500/30 cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Retry
            </button>
            <button
              type="button"
              onClick={onUseSampleRoadmap}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-500/15 px-3.5 py-1.5 text-xs font-semibold text-amber-100 hover:bg-amber-500/25 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Load Sample Demo Roadmap
            </button>
          </div>
        </div>
      )}

      {/* Empty State when no roadmap generated yet */}
      {!roadmap && !isLoading && (
        <div className="rounded-xl border border-slate-800 bg-[#0F1629] p-8 text-center space-y-4">
          <BookOpen className="h-10 w-10 text-violet-400 mx-auto" aria-hidden="true" />
          <h3 className="font-display text-lg font-semibold text-white">
            {skillGap.missingSkills.length === 0
              ? 'You Match All Technical Requirements!'
              : `Ready to Plan ${skillGap.missingSkills.length} Missing Skills`}
          </h3>
          <p className="text-sm text-slate-400 max-w-lg mx-auto">
            {skillGap.missingSkills.length === 0
              ? 'No technical gaps were found. Jump directly to the AI Mock Interview or export your Readiness Report PDF.'
              : 'Generate a personalized Beginner, Intermediate, and Advanced roadmap with study resources, mini-projects, and checklists.'}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {skillGap.missingSkills.length > 0 && (
              <>
                <button
                  type="button"
                  onClick={onGenerateRoadmap}
                  className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 cursor-pointer"
                >
                  Generate Roadmap with Gemini
                </button>
                <button
                  type="button"
                  onClick={onUseSampleRoadmap}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#151E35] px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-slate-500 cursor-pointer"
                >
                  Use Sample Demo Roadmap
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onDownloadPdf}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#151E35] px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-violet-500/50 cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Export Readiness PDF
            </button>
          </div>
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div
          aria-live="polite"
          className="rounded-xl border border-slate-800 bg-[#0F1629] p-6 space-y-4 animate-pulse"
        >
          <div className="h-5 w-1/3 rounded bg-slate-800" />
          <div className="h-24 rounded-lg bg-slate-800/80" />
          <div className="h-24 rounded-lg bg-slate-800/80" />
        </div>
      )}

      {/* Generated Roadmap Content */}
      {!isLoading && roadmap && (
        <div className="space-y-6">
          {/* Progress & Filter Header */}
          <section className="rounded-xl border border-slate-800 bg-[#0F1629] p-6 space-y-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-medium text-violet-300">
                  {roadmap.source === 'sample-demo'
                    ? 'Sample Demonstration Roadmap · Sample Data'
                    : 'Gemini Personalized Roadmap'}
                </p>
                <p className="text-sm text-slate-200 mt-1 max-w-2xl">{roadmap.summary}</p>
              </div>
              <div className="text-left sm:text-right shrink-0">
                <p className="font-mono-tabular text-2xl font-bold text-white">
                  {completionPct}%
                </p>
                <p className="font-mono-tabular text-xs text-slate-400">
                  {completedTasks} / {totalTasks} tasks · {roadmap.totalEstimatedDuration}
                </p>
              </div>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${completionPct}%` }}
              />
            </div>

            {/* Interactive Phase Filter */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div
                role="tablist"
                aria-label="Filter roadmap by milestone phase"
                className="inline-flex items-center gap-1 rounded-lg bg-[#080C17] p-1 border border-slate-800"
              >
                {([
                  { id: 'all', label: 'All Phases' },
                  { id: 'beginner', label: 'Beginner' },
                  { id: 'intermediate', label: 'Intermediate' },
                  { id: 'advanced', label: 'Advanced' },
                ] as const).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={phaseFilter === tab.id}
                    onClick={() => setPhaseFilter(tab.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      phaseFilter === tab.id
                        ? 'bg-violet-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onNavigate('interview')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300 hover:text-violet-200 cursor-pointer"
              >
                Next: Practice Mock Interview
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </section>

          {/* Milestones Grouped by Phase */}
          {phasesToRender.map((phase) => {
            const items = roadmap.milestones.filter((m) => m.phase === phase);
            if (items.length === 0) return null;
            const meta = PHASE_META[phase];

            return (
              <section key={phase} className="space-y-4">
                <div>
                  <h3 className={`font-display text-lg font-bold ${meta.accent}`}>
                    {meta.title}
                  </h3>
                  <p className="text-xs text-slate-400">{meta.subtitle}</p>
                </div>

                <div className="space-y-4">
                  {items.map((item) => {
                    const itemDone = item.checklist.filter((c) => c.completed).length;
                    return (
                      <article
                        key={item.id}
                        className="rounded-xl border border-slate-800 bg-[#0F1629] p-6 space-y-4"
                      >
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-slate-800 pb-3">
                          <div>
                            <h4 className="font-display text-lg font-semibold text-white">
                              {item.skill}
                            </h4>
                            <p className="text-xs text-slate-400 mt-0.5 flex flex-wrap items-center gap-2">
                              <span
                                className={
                                  item.priority === 'high'
                                    ? 'text-rose-300 font-medium'
                                    : item.priority === 'medium'
                                    ? 'text-amber-300 font-medium'
                                    : 'text-slate-300'
                                }
                              >
                                {item.priority.toUpperCase()} Priority
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                                {item.estimatedDuration}
                              </span>
                            </p>
                          </div>

                          <span className="font-mono-tabular text-xs font-medium text-slate-300">
                            {itemDone} / {item.checklist.length} completed
                          </span>
                        </div>

                        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                          <div className="space-y-3">
                            <div>
                              <p className="text-xs font-semibold text-slate-400 mb-1">
                                What to Learn
                              </p>
                              <p className="text-sm text-slate-200 leading-relaxed">
                                {item.whatToLearn}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs font-semibold text-slate-400 mb-1 flex items-center gap-1.5">
                                <Hammer className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                                Practical Mini-Project
                              </p>
                              <p className="text-sm text-slate-200 leading-relaxed">
                                {item.miniProject}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs font-semibold text-slate-400 mb-1">
                                Suggested Learning Resources
                              </p>
                              <ul className="space-y-1 text-xs text-violet-200 list-disc pl-4">
                                {item.suggestedResources.map((res, rIdx) => (
                                  <li key={rIdx}>{res}</li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div>
                            <p className="text-xs font-semibold text-slate-400 mb-2">
                              Completion Checklist
                            </p>
                            <div className="space-y-2">
                              {item.checklist.map((task) => (
                                <button
                                  key={task.id}
                                  type="button"
                                  onClick={() => onToggleChecklist(item.id, task.id)}
                                  className="w-full flex items-start gap-2.5 rounded-lg border border-slate-800 bg-[#131B30] px-3.5 py-2.5 text-left hover:border-violet-500/40 transition-colors cursor-pointer"
                                >
                                  {task.completed ? (
                                    <CheckSquare
                                      className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                                      aria-hidden="true"
                                    />
                                  ) : (
                                    <Square
                                      className="h-4 w-4 text-slate-500 shrink-0 mt-0.5"
                                      aria-hidden="true"
                                    />
                                  )}
                                  <span
                                    className={`text-xs leading-relaxed ${
                                      task.completed
                                        ? 'text-slate-400 line-through'
                                        : 'text-slate-200'
                                    }`}
                                  >
                                    {task.text}
                                  </span>
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
