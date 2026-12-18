import type {
  InterviewFeedback,
  JobAnalysis,
  LearningRoadmap,
  MissingSkillItem,
  MockInterviewQuestion,
  StudentProfile,
} from '../types/career';

export class ApiClientError extends Error {
  code: string;
  status: number;

  constructor(message: string, code = 'API_ERROR', status = 500) {
    super(message);
    this.name = 'ApiClientError';
    this.code = code;
    this.status = status;
  }
}

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiClientError(
      data?.error || `Request failed with status ${res.status}`,
      data?.code || 'API_ERROR',
      res.status
    );
  }
  return data as T;
}

export async function fetchHealthStatus(): Promise<{
  ok: boolean;
  geminiConfigured: boolean;
  firebaseConfigured: boolean;
  model: string;
}> {
  const res = await fetch('/api/health');
  if (!res.ok) {
    throw new ApiClientError('Could not reach backend server.', 'HEALTH_CHECK_FAILED', res.status);
  }
  return res.json();
}

export async function analyzeJobDescriptionApi(
  jobDescription: string
): Promise<JobAnalysis> {
  const data = await postJson<{ analysis: JobAnalysis }>('/api/analyze-job', {
    jobDescription,
  });
  return data.analysis;
}

export async function generateRoadmapApi(params: {
  jobTitle: string;
  profile: StudentProfile;
  missingSkills: MissingSkillItem[];
}): Promise<LearningRoadmap> {
  const data = await postJson<{ roadmap: LearningRoadmap }>('/api/generate-roadmap', {
    jobTitle: params.jobTitle,
    studentName: params.profile.name,
    degree: params.profile.degree,
    yearOfStudy: params.profile.yearOfStudy,
    existingSkills: params.profile.technicalSkills,
    missingSkills: params.missingSkills.map((m) => ({
      skill: m.skill,
      importance: m.importance,
    })),
  });
  return data.roadmap;
}

export async function generateInterviewQuestionsApi(params: {
  jobAnalysis: JobAnalysis;
  profile: StudentProfile;
}): Promise<MockInterviewQuestion[]> {
  const data = await postJson<{ questions: MockInterviewQuestion[] }>(
    '/api/generate-interview',
    {
      jobTitle: params.jobAnalysis.jobTitle,
      roleExplanation: params.jobAnalysis.roleExplanation,
      requiredSkills: params.jobAnalysis.requiredTechnicalSkills.map((s) => s.name),
      studentSkills: params.profile.technicalSkills,
    }
  );
  return data.questions;
}

export async function evaluateInterviewAnswerApi(params: {
  jobTitle: string;
  question: string;
  focusSkill: string;
  userAnswer: string;
}): Promise<InterviewFeedback> {
  const data = await postJson<{ feedback: InterviewFeedback }>(
    '/api/evaluate-answer',
    params
  );
  return data.feedback;
}
