import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  FileSearch,
  Plus,
  TrendingUp,
} from 'lucide-react';
import type {
  JobAnalysis,
  PageId,
  SkillGapReport,
  StudentProfile,
} from '../types/career';

interface SkillGapViewProps {
  profile: StudentProfile;
  jobAnalysis: JobAnalysis | null;
  skillGap: SkillGapReport | null;
  onAddSkillToProfile: (skillName: string) => void;
  onNavigate: (page: PageId) => void;
}

export default function SkillGapView({
  profile,
  jobAnalysis,
  skillGap,
  onAddSkillToProfile,
  onNavigate,
}: SkillGapViewProps) {
  if (!jobAnalysis || !skillGap) {
    return (
      <div className="rounded-xl border border-slate-800 bg-[#0F1629] p-10 text-center space-y-4">
        <FileSearch className="h-10 w-10 text-violet-400 mx-auto" aria-hidden="true" />
        <h2 className="font-display text-xl font-semibold text-white">
          No Job Description Analyzed Yet
        </h2>
        <p className="text-sm text-slate-400 max-w-md mx-auto">
          Analyze an internship or job description first to compare requirements against your
          profile skills.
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

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium text-violet-300">
            Comparing {profile.name || 'Student'} ({profile.technicalSkills.length} technical
            skills) vs. {jobAnalysis.jobTitle}
          </p>
          <h2 className="font-display text-xl font-bold text-white mt-1">
            Skill Gap Detection & Normalization
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Recognizes equivalent aliases (such as JS and JavaScript) while keeping distinct
            technologies (such as Java vs. JavaScript, React vs. React Native) strictly separate.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('readiness')}
          className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-violet-500 cursor-pointer shrink-0 self-start sm:self-auto"
        >
          View Readiness Score
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Summary Counts */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-[#0F1629] p-5">
          <p className="text-xs font-medium text-emerald-400">Matching Skills</p>
          <p className="font-mono-tabular text-3xl font-bold text-white mt-1.5">
            {skillGap.matchedSkills.length}
          </p>
          <p className="text-xs text-slate-400 mt-1">Verified from your profile</p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#0F1629] p-5">
          <p className="text-xs font-medium text-rose-400">Missing Technical Skills</p>
          <p className="font-mono-tabular text-3xl font-bold text-white mt-1.5">
            {skillGap.missingSkills.length}
          </p>
          <p className="text-xs text-slate-400 mt-1">Prioritized for your learning roadmap</p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#0F1629] p-5">
          <p className="text-xs font-medium text-amber-400">Needs Improvement / Soft Skills</p>
          <p className="font-mono-tabular text-3xl font-bold text-white mt-1.5">
            {skillGap.needsImprovementSkills.length}
          </p>
          <p className="text-xs text-slate-400 mt-1">Adjacent tech paths & soft expectations</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Matching Skills */}
        <section className="rounded-xl border border-slate-800 bg-[#0F1629] p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-display text-base font-semibold text-white flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              Matching Technical Skills
            </h3>
            <span className="font-mono-tabular text-xs text-slate-400">
              {skillGap.matchedSkills.length} matched
            </span>
          </div>

          {skillGap.matchedSkills.length === 0 ? (
            <p className="text-sm text-slate-400">
              No direct technical skill matches detected yet. Add your existing skills in Student
              Profile or below.
            </p>
          ) : (
            <ul className="divide-y divide-slate-800/70">
              {skillGap.matchedSkills.map((item) => (
                <li
                  key={item.requiredSkill}
                  className="py-3 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-medium text-white">{item.requiredSkill}</p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {item.matchType === 'alias'
                        ? `Matched via normalized alias "${item.matchedStudentSkill}"`
                        : `Exact match with "${item.matchedStudentSkill}"`}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-emerald-300 shrink-0">
                    {item.importance === 'critical'
                      ? 'Critical'
                      : item.importance === 'important'
                      ? 'Important'
                      : 'Nice-to-Have'}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Missing Skills */}
        <section className="rounded-xl border border-slate-800 bg-[#0F1629] p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-display text-base font-semibold text-white flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-rose-400" aria-hidden="true" />
              Missing Technical Skills
            </h3>
            <span className="font-mono-tabular text-xs text-slate-400">
              {skillGap.missingSkills.length} gaps
            </span>
          </div>

          {skillGap.missingSkills.length === 0 ? (
            <p className="text-sm text-emerald-300">
              All explicit technical requirements for this posting match your profile.
            </p>
          ) : (
            <ul className="divide-y divide-slate-800/70">
              {skillGap.missingSkills.map((item) => (
                <li key={item.skill} className="py-3.5 space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-white">{item.skill}</p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {item.category} ·{' '}
                        <span
                          className={
                            item.importance === 'critical'
                              ? 'text-rose-300 font-medium'
                              : item.importance === 'important'
                              ? 'text-amber-300 font-medium'
                              : 'text-slate-300'
                          }
                        >
                          {item.importance === 'critical'
                            ? 'Critical Priority'
                            : item.importance === 'important'
                            ? 'Important Priority'
                            : 'Nice-to-Have'}
                        </span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onAddSkillToProfile(item.skill)}
                      aria-label={`Add ${item.skill} to my profile`}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-[#151E35] px-2.5 py-1 text-xs font-medium text-slate-200 hover:border-violet-500/50 hover:text-white transition-colors cursor-pointer shrink-0"
                    >
                      <Plus className="h-3 w-3" aria-hidden="true" />
                      I know this
                    </button>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.reason}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Skills Needing Improvement */}
      <section className="rounded-xl border border-slate-800 bg-[#0F1629] p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="font-display text-base font-semibold text-white flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-amber-400" aria-hidden="true" />
            Skills Needing Improvement & Adjacent Pathways
          </h3>
          <span className="font-mono-tabular text-xs text-slate-400">
            {skillGap.needsImprovementSkills.length} items
          </span>
        </div>

        {skillGap.needsImprovementSkills.length === 0 ? (
          <p className="text-sm text-slate-400">
            No additional soft-skill or adjacent technology notes flagged for this posting.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {skillGap.needsImprovementSkills.map((item, idx) => (
              <div
                key={`${item.skill}-${idx}`}
                className="rounded-lg border border-slate-800 bg-[#131B30] p-4 space-y-1.5"
              >
                <p className="text-xs font-medium text-amber-300">
                  {item.type === 'adjacent-tech'
                    ? 'Adjacent Technology Upgrade'
                    : 'Soft Skill Expectation'}
                </p>
                <p className="text-sm font-semibold text-white">{item.skill}</p>
                <p className="text-xs text-slate-300 leading-relaxed">{item.note}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
