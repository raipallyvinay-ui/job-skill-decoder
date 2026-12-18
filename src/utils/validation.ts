import type { StudentProfile } from '../types/career';

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function validateStudentProfile(profile: StudentProfile): ValidationResult {
  const errors: Record<string, string> = {};

  if (!profile.name.trim() || profile.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  } else if (profile.name.trim().length > 80) {
    errors.name = 'Name must be 80 characters or fewer.';
  }

  if (!profile.degree.trim()) {
    errors.degree = 'Please specify your degree (e.g., B.Tech Computer Science).';
  }

  if (!profile.branch.trim()) {
    errors.branch = 'Please specify your branch or specialization.';
  }

  if (!profile.yearOfStudy.trim()) {
    errors.yearOfStudy = 'Please select your year of study.';
  }

  if (!profile.preferredRole.trim()) {
    errors.preferredRole = 'Please enter your preferred target role.';
  }

  if (profile.technicalSkills.length === 0) {
    errors.technicalSkills = 'Add at least one technical skill so we can match job requirements.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateJobDescription(text: string): {
  valid: boolean;
  error?: string;
  sanitized: string;
} {
  const sanitized = text.replace(/\u0000/g, '').trim();
  if (sanitized.length < 60) {
    return {
      valid: false,
      error: 'Please paste a complete job or internship description (at least 60 characters).',
      sanitized,
    };
  }
  if (sanitized.length > 18000) {
    return {
      valid: false,
      error: 'Job description is too long (maximum 18,000 characters). Please trim boilerplate sections.',
      sanitized: sanitized.slice(0, 18000),
    };
  }
  return { valid: true, sanitized };
}

export function validateInterviewAnswer(answer: string): {
  valid: boolean;
  error?: string;
  cleaned: string;
} {
  const cleaned = answer.trim();
  if (cleaned.length < 20) {
    return {
      valid: false,
      error: 'Please write a fuller answer (at least 20 characters) before requesting AI evaluation.',
      cleaned,
    };
  }
  if (cleaned.length > 5000) {
    return {
      valid: false,
      error: 'Answer must be under 5,000 characters.',
      cleaned: cleaned.slice(0, 5000),
    };
  }
  return { valid: true, cleaned };
}

/**
 * Parses a comma-separated or newline-separated skill string into deduplicated clean tags.
 */
export function parseSkillTags(input: string, existing: string[] = []): string[] {
  const seen = new Set(existing.map((s) => s.trim().toLowerCase()));
  const result = [...existing];
  const parts = input
    .split(/[,\n]+/)
    .map((p) => p.trim())
    .filter(Boolean);

  for (const part of parts) {
    if (part.length > 50) continue;
    const lower = part.toLowerCase();
    if (!seen.has(lower)) {
      seen.add(lower);
      result.push(part);
    }
  }
  return result;
}
