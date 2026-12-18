import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseSkillTags,
  validateInterviewAnswer,
  validateJobDescription,
  validateStudentProfile,
} from './validation';
import { SAMPLE_JOB_DESCRIPTION, SAMPLE_STUDENT_PROFILE } from '../data/sampleDemo';

test('validates student profile required fields', () => {
  const validResult = validateStudentProfile(SAMPLE_STUDENT_PROFILE);
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});

  const invalidResult = validateStudentProfile({
    ...SAMPLE_STUDENT_PROFILE,
    name: '',
    technicalSkills: [],
  });
  assert.equal(invalidResult.valid, false);
  assert.ok(invalidResult.errors.name);
  assert.ok(invalidResult.errors.technicalSkills);
});

test('validates job description minimum length and sanitizes null bytes', () => {
  const tooShort = validateJobDescription('Software intern');
  assert.equal(tooShort.valid, false);
  assert.ok(tooShort.error);

  const ok = validateJobDescription(SAMPLE_JOB_DESCRIPTION + '\u0000');
  assert.equal(ok.valid, true);
  assert.equal(ok.sanitized.includes('\u0000'), false);
});

test('validates interview answer minimum length', () => {
  assert.equal(validateInterviewAnswer('Too short').valid, false);
  assert.equal(
    validateInterviewAnswer(
      'I use AbortController inside useEffect cleanup to cancel stale fetches when filter dependencies change.'
    ).valid,
    true
  );
});

test('parses comma-separated skills without case-insensitive duplicates', () => {
  const parsed = parseSkillTags('TypeScript, react, Docker,  Git ', ['React', 'JavaScript']);
  assert.deepEqual(parsed, ['React', 'JavaScript', 'TypeScript', 'Docker', 'Git']);
});
