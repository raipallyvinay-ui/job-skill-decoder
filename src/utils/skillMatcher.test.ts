import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeSkillGap,
  calculateReadinessScore,
  normalizeSkillKey,
} from './skillMatcher';
import {
  SAMPLE_JOB_ANALYSIS_DEMO,
  SAMPLE_STUDENT_PROFILE,
} from '../data/sampleDemo';

test('normalizes true skill aliases without conflating distinct technologies', () => {
  assert.equal(normalizeSkillKey('JS'), 'javascript');
  assert.equal(normalizeSkillKey('JavaScript (ES6+)'), 'javascript');
  assert.equal(normalizeSkillKey('React.js'), 'react');
  assert.equal(normalizeSkillKey('ReactJS'), 'react');
  assert.equal(normalizeSkillKey('TS'), 'typescript');
  assert.equal(normalizeSkillKey('Postgres'), 'postgresql');

  // Distinct technologies must NOT normalize to the same key
  assert.notEqual(normalizeSkillKey('Java'), normalizeSkillKey('JavaScript'));
  assert.notEqual(normalizeSkillKey('React'), normalizeSkillKey('React Native'));
  assert.notEqual(normalizeSkillKey('JavaScript'), normalizeSkillKey('TypeScript'));
  assert.notEqual(normalizeSkillKey('C'), normalizeSkillKey('C++'));
});

test('matches Alex skills against sample SWE internship via exact and alias matching', () => {
  const gap = analyzeSkillGap(SAMPLE_STUDENT_PROFILE, SAMPLE_JOB_ANALYSIS_DEMO);

  const matchedNames = gap.matchedSkills.map((m) => m.requiredSkill);
  assert.deepEqual(matchedNames, ['HTML', 'CSS', 'JavaScript (ES6+)', 'React']);

  const jsMatch = gap.matchedSkills.find((m) => m.requiredSkill === 'JavaScript (ES6+)');
  assert.equal(jsMatch?.matchType, 'alias');
  assert.equal(jsMatch?.matchedStudentSkill, 'JavaScript');

  const missingNames = gap.missingSkills.map((m) => m.skill);
  assert.ok(missingNames.includes('TypeScript'));
  assert.ok(missingNames.includes('Git & GitHub'));
  assert.ok(missingNames.includes('PostgreSQL'));
});

test('flags TypeScript as adjacent improvement path when student knows JavaScript', () => {
  const gap = analyzeSkillGap(SAMPLE_STUDENT_PROFILE, SAMPLE_JOB_ANALYSIS_DEMO);
  const tsNote = gap.needsImprovementSkills.find(
    (s) => s.skill === 'TypeScript' && s.type === 'adjacent-tech'
  );
  assert.ok(tsNote, 'Expected adjacent-tech note for TypeScript');
});

test('calculates transparent weighted readiness score accurately', () => {
  const gap = analyzeSkillGap(SAMPLE_STUDENT_PROFILE, SAMPLE_JOB_ANALYSIS_DEMO);
  const score = calculateReadinessScore(gap);

  // Sample JD has 6 critical (18 pts), 4 important (8 pts), 3 nice-to-have (3 pts) = 29 max pts
  // Alex matches 4 critical (HTML, CSS, JS, React) = 12 pts
  // 12 / 29 = 41.379% -> 41%
  assert.equal(score.earnedPoints, 12);
  assert.equal(score.maxPossiblePoints, 29);
  assert.equal(score.overallPercentage, 41);
  assert.equal(score.matchedCount, 4);
  assert.equal(score.totalRequiredCount, 13);
  assert.equal(score.readinessTier, 'Building Momentum');
  assert.ok(score.disclaimer.toLowerCase().includes('does not guarantee'));
});
