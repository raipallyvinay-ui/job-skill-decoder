export type PageId =
  | 'landing'
  | 'dashboard'
  | 'profile'
  | 'analyzer'
  | 'skill-gap'
  | 'readiness'
  | 'roadmap'
  | 'interview'
  | 'history';

export type SkillImportance = 'critical' | 'important' | 'nice-to-have';

export interface StudentProfile {
  name: string;
  college: string;
  degree: string;
  branch: string;
  yearOfStudy: string;
  technicalSkills: string[];
  softSkills: string[];
  preferredRole: string;
  isSampleDemo: boolean;
  updatedAt: string;
}

export interface RequiredSkill {
  name: string;
  importance: SkillImportance;
  category: string;
}

export interface JobAnalysis {
  jobTitle: string;
  companyOrContext: string;
  roleExplanation: string;
  responsibilities: string[];
  requiredTechnicalSkills: RequiredSkill[];
  requiredSoftSkills: string[];
  educationalQualifications: string[];
  experienceRequirements: string;
  importantKeywords: string[];
  analyzedAt: string;
  source: 'gemini' | 'sample-demo';
}

export interface MatchedSkillItem {
  requiredSkill: string;
  matchedStudentSkill: string;
  importance: SkillImportance;
  matchType: 'exact' | 'alias';
}

export interface MissingSkillItem {
  skill: string;
  importance: SkillImportance;
  category: string;
  reason: string;
}

export interface ImprovementSkillItem {
  skill: string;
  type: 'soft-skill' | 'adjacent-tech';
  note: string;
}

export interface SkillGapReport {
  matchedSkills: MatchedSkillItem[];
  missingSkills: MissingSkillItem[];
  needsImprovementSkills: ImprovementSkillItem[];
}

export interface ReadinessBreakdownItem {
  importance: SkillImportance;
  weightPerSkill: number;
  matchedCount: number;
  totalCount: number;
  earnedPoints: number;
  maxPoints: number;
}

export interface ReadinessScoreReport {
  overallPercentage: number;
  matchedCount: number;
  totalRequiredCount: number;
  earnedPoints: number;
  maxPossiblePoints: number;
  readinessTier: 'Ready to Apply' | 'Strong Foundation' | 'Building Momentum' | 'Early Preparation';
  breakdown: ReadinessBreakdownItem[];
  explanationSteps: string[];
  disclaimer: string;
}

export type RoadmapPhase = 'beginner' | 'intermediate' | 'advanced';
export type RoadmapPriority = 'high' | 'medium' | 'low';

export interface RoadmapChecklistItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface RoadmapItem {
  id: string;
  skill: string;
  phase: RoadmapPhase;
  priority: RoadmapPriority;
  whatToLearn: string;
  suggestedResources: string[];
  estimatedDuration: string;
  miniProject: string;
  checklist: RoadmapChecklistItem[];
}

export interface LearningRoadmap {
  targetRole: string;
  summary: string;
  totalEstimatedDuration: string;
  milestones: RoadmapItem[];
  source: 'gemini' | 'sample-demo';
  generatedAt: string;
}

export interface InterviewFeedback {
  overallFeedback: string;
  strengths: string[];
  areasToImprove: string[];
  suggestedBetterAnswer: string;
  evaluatedAt: string;
  source: 'gemini' | 'sample-demo';
}

export interface MockInterviewQuestion {
  id: string;
  question: string;
  focusSkill: string;
  difficulty: 'foundational' | 'applied' | 'system-design' | 'behavioral';
  userAnswer: string;
  feedback?: InterviewFeedback;
}

export interface AnalysisSession {
  id: string;
  title: string;
  isSampleDemo: boolean;
  createdAt: string;
  updatedAt: string;
  jobDescriptionRaw: string;
  profileSnapshot: StudentProfile;
  jobAnalysis: JobAnalysis;
  skillGap: SkillGapReport;
  readinessScore: ReadinessScoreReport;
  roadmap: LearningRoadmap | null;
  interviewQuestions: MockInterviewQuestion[];
}
