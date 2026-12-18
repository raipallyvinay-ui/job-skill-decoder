import { useEffect, useState, type FormEvent } from 'react';
import { Check, Plus, RotateCcw, Sparkles, X } from 'lucide-react';
import type { StudentProfile } from '../types/career';
import { parseSkillTags, validateStudentProfile } from '../utils/validation';

interface ProfileViewProps {
  profile: StudentProfile;
  onSaveProfile: (updated: StudentProfile) => void;
  onLoadSampleAlex: () => void;
}

const SUGGESTED_TECH_SKILLS = [
  'HTML',
  'CSS',
  'JavaScript',
  'TypeScript',
  'React',
  'Node.js',
  'Express',
  'Python',
  'Java',
  'SQL',
  'PostgreSQL',
  'Git & GitHub',
  'Docker',
];

const YEAR_OPTIONS = [
  'First Year',
  'Second Year',
  'Third Year',
  'Fourth Year',
  'Final Year / Graduating',
  'Recent Graduate',
];

export default function ProfileView({
  profile,
  onSaveProfile,
  onLoadSampleAlex,
}: ProfileViewProps) {
  const [draft, setDraft] = useState<StudentProfile>(profile);
  const [techInput, setTechInput] = useState('');
  const [softInput, setSoftInput] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [savedMessage, setSavedMessage] = useState('');

  useEffect(() => {
    setDraft(profile);
    setErrors({});
  }, [profile]);

  const handleAddTechSkills = () => {
    if (!techInput.trim()) return;
    const next = parseSkillTags(techInput, draft.technicalSkills);
    setDraft((prev) => ({ ...prev, technicalSkills: next, isSampleDemo: false }));
    setTechInput('');
    setErrors((prev) => ({ ...prev, technicalSkills: '' }));
  };

  const handleAddSuggestedSkill = (skill: string) => {
    const next = parseSkillTags(skill, draft.technicalSkills);
    setDraft((prev) => ({ ...prev, technicalSkills: next, isSampleDemo: false }));
    setErrors((prev) => ({ ...prev, technicalSkills: '' }));
  };

  const handleRemoveTechSkill = (skill: string) => {
    setDraft((prev) => ({
      ...prev,
      technicalSkills: prev.technicalSkills.filter((s) => s !== skill),
      isSampleDemo: false,
    }));
  };

  const handleAddSoftSkills = () => {
    if (!softInput.trim()) return;
    const next = parseSkillTags(softInput, draft.softSkills);
    setDraft((prev) => ({ ...prev, softSkills: next, isSampleDemo: false }));
    setSoftInput('');
  };

  const handleRemoveSoftSkill = (skill: string) => {
    setDraft((prev) => ({
      ...prev,
      softSkills: prev.softSkills.filter((s) => s !== skill),
      isSampleDemo: false,
    }));
  };

  const handleResetBlank = () => {
    setDraft({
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
    });
    setErrors({});
    setSavedMessage('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateStudentProfile(draft);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSavedMessage('');
      return;
    }

    const finalProfile: StudentProfile = {
      ...draft,
      name: draft.name.trim(),
      college: draft.college.trim(),
      degree: draft.degree.trim(),
      branch: draft.branch.trim(),
      preferredRole: draft.preferredRole.trim(),
      isSampleDemo: false,
      updatedAt: new Date().toISOString(),
    };
    onSaveProfile(finalProfile);
    setErrors({});
    setSavedMessage('Student profile saved. Skill gaps and readiness scores have been refreshed.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-white">
            Academic & Skill Profile
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Used as the baseline for skill gap detection, readiness scoring, and learning roadmaps.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              onLoadSampleAlex();
              setSavedMessage('Loaded Sample Demonstration Profile for Alex.');
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-violet-500/40 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-200 hover:bg-violet-500/20 transition-colors cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Load Sample Profile (Alex)
          </button>
          <button
            type="button"
            onClick={handleResetBlank}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0F1629] px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Clear Form
          </button>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-xl border border-slate-800 bg-[#0F1629] p-6 sm:p-8 space-y-6"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="student-name"
              className="block text-sm font-medium text-slate-200 mb-1.5"
            >
              Full Name *
            </label>
            <input
              id="student-name"
              type="text"
              value={draft.name}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, name: e.target.value, isSampleDemo: false }))
              }
              placeholder="e.g., Alex"
              className="w-full rounded-lg border border-slate-700 bg-[#080C17] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
            />
            {errors.name && (
              <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="student-college"
              className="block text-sm font-medium text-slate-200 mb-1.5"
            >
              College / University
            </label>
            <input
              id="student-college"
              type="text"
              value={draft.college}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, college: e.target.value, isSampleDemo: false }))
              }
              placeholder="e.g., State Institute of Technology"
              className="w-full rounded-lg border border-slate-700 bg-[#080C17] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="student-degree"
              className="block text-sm font-medium text-slate-200 mb-1.5"
            >
              Degree *
            </label>
            <input
              id="student-degree"
              type="text"
              value={draft.degree}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, degree: e.target.value, isSampleDemo: false }))
              }
              placeholder="e.g., B.Tech Computer Science"
              className="w-full rounded-lg border border-slate-700 bg-[#080C17] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
            />
            {errors.degree && (
              <p className="mt-1.5 text-xs text-rose-400">{errors.degree}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="student-branch"
              className="block text-sm font-medium text-slate-200 mb-1.5"
            >
              Branch / Specialization *
            </label>
            <input
              id="student-branch"
              type="text"
              value={draft.branch}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, branch: e.target.value, isSampleDemo: false }))
              }
              placeholder="e.g., Computer Science & Engineering"
              className="w-full rounded-lg border border-slate-700 bg-[#080C17] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
            />
            {errors.branch && (
              <p className="mt-1.5 text-xs text-rose-400">{errors.branch}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="student-year"
              className="block text-sm font-medium text-slate-200 mb-1.5"
            >
              Year of Study *
            </label>
            <select
              id="student-year"
              value={draft.yearOfStudy}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  yearOfStudy: e.target.value,
                  isSampleDemo: false,
                }))
              }
              className="w-full rounded-lg border border-slate-700 bg-[#080C17] px-3.5 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none"
            >
              {YEAR_OPTIONS.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
            {errors.yearOfStudy && (
              <p className="mt-1.5 text-xs text-rose-400">{errors.yearOfStudy}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="student-role"
              className="block text-sm font-medium text-slate-200 mb-1.5"
            >
              Preferred Career Role *
            </label>
            <input
              id="student-role"
              type="text"
              value={draft.preferredRole}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  preferredRole: e.target.value,
                  isSampleDemo: false,
                }))
              }
              placeholder="e.g., Software Engineering Intern"
              className="w-full rounded-lg border border-slate-700 bg-[#080C17] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
            />
            {errors.preferredRole && (
              <p className="mt-1.5 text-xs text-rose-400">{errors.preferredRole}</p>
            )}
          </div>
        </div>

        {/* Technical Skills */}
        <div className="border-t border-slate-800 pt-6 space-y-3">
          <label
            htmlFor="tech-skill-input"
            className="block text-sm font-medium text-slate-200"
          >
            Existing Technical Skills * (comma-separated or one at a time)
          </label>
          <div className="flex gap-2">
            <input
              id="tech-skill-input"
              type="text"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddTechSkills();
                }
              }}
              placeholder="e.g., TypeScript, Python, SQL"
              className="flex-1 rounded-lg border border-slate-700 bg-[#080C17] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={handleAddTechSkills}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-700 transition-colors cursor-pointer shrink-0"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Skill
            </button>
          </div>
          {errors.technicalSkills && (
            <p className="text-xs text-rose-400">{errors.technicalSkills}</p>
          )}

          {draft.technicalSkills.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {draft.technicalSkills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 rounded-md border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-xs font-medium text-violet-100"
                >
                  {skill}
                  <button
                    type="button"
                    aria-label={`Remove technical skill ${skill}`}
                    onClick={() => handleRemoveTechSkill(skill)}
                    className="text-violet-300 hover:text-white cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </span>
              ))}
            </div>
          )}

          <div className="pt-2">
            <p className="text-xs text-slate-400 mb-2">Quick add common skills:</p>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_TECH_SKILLS.filter(
                (s) =>
                  !draft.technicalSkills.some(
                    (existing) => existing.toLowerCase() === s.toLowerCase()
                  )
              ).map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => handleAddSuggestedSkill(skill)}
                  className="rounded-md border border-slate-700/80 bg-[#080C17] px-2.5 py-1 text-xs text-slate-300 hover:border-violet-500/40 hover:text-white transition-colors cursor-pointer"
                >
                  + {skill}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Soft Skills */}
        <div className="border-t border-slate-800 pt-6 space-y-3">
          <label
            htmlFor="soft-skill-input"
            className="block text-sm font-medium text-slate-200"
          >
            Soft Skills
          </label>
          <div className="flex gap-2">
            <input
              id="soft-skill-input"
              type="text"
              value={softInput}
              onChange={(e) => setSoftInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddSoftSkills();
                }
              }}
              placeholder="e.g., Teamwork, Technical Communication, Leadership"
              className="flex-1 rounded-lg border border-slate-700 bg-[#080C17] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={handleAddSoftSkills}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-700 transition-colors cursor-pointer shrink-0"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Soft Skill
            </button>
          </div>

          {draft.softSkills.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {draft.softSkills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#151E35] px-2.5 py-1 text-xs font-medium text-slate-200"
                >
                  {skill}
                  <button
                    type="button"
                    aria-label={`Remove soft skill ${skill}`}
                    onClick={() => handleRemoveSoftSkill(skill)}
                    className="text-slate-400 hover:text-white cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {savedMessage && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200"
          >
            <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{savedMessage}</span>
          </div>
        )}

        <div className="flex justify-end border-t border-slate-800 pt-5">
          <button
            type="submit"
            className="rounded-lg bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 transition-colors cursor-pointer"
          >
            Save Student Profile
          </button>
        </div>
      </form>
    </div>
  );
}
