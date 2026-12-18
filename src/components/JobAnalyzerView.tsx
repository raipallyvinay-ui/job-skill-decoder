import { useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  FileSearch,
  Loader2,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { SAMPLE_JOB_DESCRIPTION } from '../data/sampleDemo';
import type { JobAnalysis, PageId } from '../types/career';
import { validateJobDescription } from '../utils/validation';

interface JobAnalyzerViewProps {
  jobDescriptionText: string;
  onChangeJobDescriptionText: (text: string) => void;
  activeAnalysis: JobAnalysis | null;
  isLoading: boolean;
  errorMessage: string | null;
  onAnalyzeWithGemini: (text: string) => void;
  onUseSampleDemoAnalysis: () => void;
  onNavigate: (page: PageId) => void;
}

export default function JobAnalyzerView({
  jobDescriptionText,
  onChangeJobDescriptionText,
  activeAnalysis,
  isLoading,
  errorMessage,
  onAnalyzeWithGemini,
  onUseSampleDemoAnalysis,
  onNavigate,
}: JobAnalyzerViewProps) {
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const check = validateJobDescription(jobDescriptionText);
    if (!check.valid) {
      setValidationError(check.error || 'Invalid job description.');
      return;
    }
    setValidationError(null);
    onAnalyzeWithGemini(check.sanitized);
  };

  const handleLoadSample = () => {
    setValidationError(null);
    onChangeJobDescriptionText(SAMPLE_JOB_DESCRIPTION);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-white">
            Smart Job Description Analyzer
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Paste any internship or entry-level job description. Gemini extracts structured skills,
            responsibilities, and plain-English context.
          </p>
        </div>

        <button
          type="button"
          onClick={handleLoadSample}
          className="inline-flex items-center gap-2 rounded-lg border border-violet-500/40 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-200 hover:bg-violet-500/20 transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Load Sample SWE Internship
        </button>
      </div>

      {/* Input Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-slate-800 bg-[#0F1629] p-6 space-y-4"
      >
        <div>
          <label
            htmlFor="job-description-input"
            className="block text-sm font-medium text-slate-200 mb-2"
          >
            Job or Internship Description *
          </label>
          <textarea
            id="job-description-input"
            rows={9}
            value={jobDescriptionText}
            onChange={(e) => {
              onChangeJobDescriptionText(e.target.value);
              if (validationError) setValidationError(null);
            }}
            placeholder="Paste the full job title, responsibilities, required skills, and qualifications here..."
            className="w-full rounded-lg border border-slate-700 bg-[#080C17] p-4 text-sm leading-relaxed text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
          />
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            <span>
              Untrusted posting text is isolated inside structured boundaries before AI analysis.
            </span>
            <span className="font-mono-tabular">
              {jobDescriptionText.trim().length} / 18,000 chars
            </span>
          </div>
          {validationError && (
            <p role="alert" className="mt-2 text-xs font-medium text-rose-400">
              {validationError}
            </p>
          )}
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-4 space-y-3"
          >
            <div className="flex items-start gap-2.5 text-sm text-rose-200">
              <AlertTriangle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-rose-100">Gemini Analysis Unavailable</p>
                <p className="mt-0.5 text-rose-200/90">{errorMessage}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => {
                  const check = validateJobDescription(jobDescriptionText);
                  if (check.valid) onAnalyzeWithGemini(check.sanitized);
                }}
                disabled={isLoading}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/40 bg-rose-500/20 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-500/30 cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Retry with Gemini
              </button>
              <button
                type="button"
                onClick={onUseSampleDemoAnalysis}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-500/15 px-3.5 py-1.5 text-xs font-semibold text-amber-100 hover:bg-amber-500/25 cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Run Sample Demonstration Mode
              </button>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={onUseSampleDemoAnalysis}
            className="text-xs font-medium text-slate-400 hover:text-violet-300 transition-colors cursor-pointer"
          >
            Or inspect preloaded Sample Demo output
          </button>

          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 transition-colors disabled:opacity-60 cursor-pointer"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Analyzing Posting with Gemini...
              </>
            ) : (
              <>
                <FileSearch className="h-4 w-4" aria-hidden="true" />
                Analyze Job Description
              </>
            )}
          </button>
        </div>
      </form>

      {/* Loading Skeleton */}
      {isLoading && (
        <div
          aria-live="polite"
          className="rounded-xl border border-slate-800 bg-[#0F1629] p-6 space-y-4 animate-pulse"
        >
          <div className="h-6 w-1/3 rounded bg-slate-800" />
          <div className="h-4 w-5/6 rounded bg-slate-800" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2">
            <div className="h-28 rounded-lg bg-slate-800/80" />
            <div className="h-28 rounded-lg bg-slate-800/80" />
          </div>
        </div>
      )}

      {/* Structured Analysis Output */}
      {!isLoading && activeAnalysis && (
        <section className="space-y-6">
          <div className="rounded-xl border border-slate-800 bg-[#0F1629] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between border-b border-slate-800 pb-5">
              <div>
                <p className="text-xs font-medium text-violet-300 mb-1">
                  {activeAnalysis.source === 'sample-demo'
                    ? 'Sample Demonstration Analysis · Sample Data'
                    : 'Gemini Structured Analysis'}
                </p>
                <h3 className="font-display text-2xl font-bold text-white">
                  {activeAnalysis.jobTitle}
                </h3>
                <p className="text-sm text-slate-400 mt-1">
                  {activeAnalysis.companyOrContext}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('skill-gap')}
                className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 transition-colors cursor-pointer shrink-0"
              >
                Inspect Skill Gaps
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div>
              <h4 className="font-display text-sm font-semibold text-slate-200 mb-2">
                Role Explanation in Plain English
              </h4>
              <p className="text-sm leading-relaxed text-slate-300">
                {activeAnalysis.roleExplanation}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 border-t border-slate-800 pt-6">
              <div>
                <h4 className="font-display text-sm font-semibold text-slate-200 mb-3">
                  Key Responsibilities
                </h4>
                <ul className="space-y-2 text-sm text-slate-300 list-disc pl-5">
                  {activeAnalysis.responsibilities.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-5">
                <div>
                  <h4 className="font-display text-sm font-semibold text-slate-200 mb-2">
                    Educational Qualifications
                  </h4>
                  <ul className="space-y-1.5 text-sm text-slate-300 list-disc pl-5">
                    {activeAnalysis.educationalQualifications.map((q, idx) => (
                      <li key={idx}>{q}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display text-sm font-semibold text-slate-200 mb-1.5">
                    Experience Requirements
                  </h4>
                  <p className="text-sm text-slate-300">
                    {activeAnalysis.experienceRequirements}
                  </p>
                </div>
              </div>
            </div>

            {/* Required Technical Skills Table */}
            <div className="border-t border-slate-800 pt-6">
              <h4 className="font-display text-sm font-semibold text-slate-200 mb-3">
                Extracted Technical Skills ({activeAnalysis.requiredTechnicalSkills.length})
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-800 text-xs text-slate-400">
                      <th className="py-2.5 pr-4 font-medium">Skill</th>
                      <th className="py-2.5 pr-4 font-medium">Category</th>
                      <th className="py-2.5 font-medium">Importance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {activeAnalysis.requiredTechnicalSkills.map((skill, idx) => (
                      <tr key={`${skill.name}-${idx}`}>
                        <td className="py-2.5 pr-4 font-medium text-white">
                          {skill.name}
                        </td>
                        <td className="py-2.5 pr-4 text-slate-400">{skill.category}</td>
                        <td className="py-2.5">
                          <span
                            className={`text-xs font-medium ${
                              skill.importance === 'critical'
                                ? 'text-rose-300'
                                : skill.importance === 'important'
                                ? 'text-amber-300'
                                : 'text-slate-300'
                            }`}
                          >
                            {skill.importance === 'critical'
                              ? 'Critical Requirement'
                              : skill.importance === 'important'
                              ? 'Important'
                              : 'Nice-to-Have'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Soft Skills & Keywords */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 border-t border-slate-800 pt-6">
              <div>
                <h4 className="font-display text-sm font-semibold text-slate-200 mb-2">
                  Required Soft Skills
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {activeAnalysis.requiredSoftSkills.join(' · ') || 'None specified'}
                </p>
              </div>
              <div>
                <h4 className="font-display text-sm font-semibold text-slate-200 mb-2">
                  Important Resume Keywords
                </h4>
                <p className="text-sm text-violet-200 leading-relaxed">
                  {activeAnalysis.importantKeywords.join(' · ') || 'None extracted'}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
