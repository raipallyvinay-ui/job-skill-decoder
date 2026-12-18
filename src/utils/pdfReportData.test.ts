import test from 'node:test';
import assert from 'node:assert/strict';
import { buildPdfReportPayload } from './pdfReportData';
import { analyzeSkillGap, calculateReadinessScore } from './skillMatcher';
import {
  SAMPLE_JOB_ANALYSIS_DEMO,
  SAMPLE_ROADMAP_DEMO,
  SAMPLE_STUDENT_PROFILE,
} from '../data/sampleDemo';

test('builds complete structured PDF report payload with roadmap progress', () => {
  const gap = analyzeSkillGap(SAMPLE_STUDENT_PROFILE, SAMPLE_JOB_ANALYSIS_DEMO);
  const readiness = calculateReadinessScore(gap);
  const roadmapWithProgress = {
    ...SAMPLE_ROADMAP_DEMO,
    milestones: SAMPLE_ROADMAP_DEMO.milestones.map((m, idx) =>
      idx === 0
        ? {
            ...m,
            checklist: m.checklist.map((c, cIdx) =>
              cIdx === 0 ? { ...c, completed: true } : c
            ),
          }
        : m
    ),
  };

  const payload = buildPdfReportPayload({
    profile: SAMPLE_STUDENT_PROFILE,
    jobAnalysis: SAMPLE_JOB_ANALYSIS_DEMO,
    skillGap: gap,
    readinessScore: readiness,
    roadmap: roadmapWithProgress,
    isSampleDemo: true,
    generatedAt: new Date('2026-12-18T12:00:00Z'),
  });

  assert.equal(payload.studentSummary.name, 'Alex');
  assert.equal(payload.readinessSummary.overallPercentage, 41);
  assert.equal(payload.roadmapSummary.available, true);
  assert.equal(payload.roadmapSummary.completedTasks, 1);
  assert.ok(payload.roadmapSummary.totalTasks >= 10);
  assert.equal(payload.roadmapSummary.phases.length, 3);
  assert.ok(payload.modeLabel.includes('Sample Demonstration Mode'));
});
