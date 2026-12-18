import type {
  InterviewFeedback,
  JobAnalysis,
  LearningRoadmap,
  MockInterviewQuestion,
  StudentProfile,
} from '../types/career';

export const SAMPLE_STUDENT_PROFILE: StudentProfile = {
  name: 'Alex',
  college: 'State Institute of Technology',
  degree: 'B.Tech Computer Science',
  branch: 'Computer Science & Engineering',
  yearOfStudy: 'Third Year',
  technicalSkills: ['HTML', 'CSS', 'JavaScript', 'React'],
  softSkills: ['Teamwork', 'Problem Solving', 'Written Communication'],
  preferredRole: 'Software Engineering Intern (Full-Stack / Frontend)',
  isSampleDemo: true,
  updatedAt: new Date().toISOString(),
};

export const SAMPLE_JOB_DESCRIPTION = `Software Engineering Intern — Web Platform Team (Summer 2027)

About the Role:
We are looking for a motivated Computer Science undergraduate to join our Web Platform engineering squad. You will collaborate with senior engineers and product designers to build customer-facing dashboard workflows, connect frontend components to REST APIs, and ship reliable automated tests.

Key Responsibilities:
- Build responsive, accessible React and TypeScript user interfaces for our developer analytics portal.
- Integrate frontend views with Node.js and Express REST APIs and PostgreSQL data models.
- Write unit and integration tests using Jest or Vitest and participate in code reviews via Git and GitHub.
- Containerize local development services with Docker and debug network/performance issues.

Required Technical Skills:
- Strong fundamentals in HTML, CSS, JavaScript (ES6+), and React.
- Proficiency with TypeScript for type-safe frontend components.
- Working knowledge of Git and GitHub pull-request workflows.
- Experience building or consuming REST APIs with Node.js and Express.
- Basic familiarity with SQL / PostgreSQL databases.
- Nice to have: Automated testing (Jest or Vitest), Docker container basics, and Tailwind CSS.

Required Soft Skills:
- Clear technical communication and collaboration in agile standups.
- Ownership mindset and willingness to learn from code review feedback.
- Structured debugging and analytical problem solving.

Qualifications:
- Currently pursuing a B.Tech / B.S. in Computer Science or related engineering field (3rd or final year).
- 0-1 years of industry experience; personal or academic full-stack projects strongly valued.`;

export const SAMPLE_JOB_ANALYSIS_DEMO: JobAnalysis = {
  jobTitle: 'Software Engineering Intern — Web Platform Team',
  companyOrContext: 'Sample Demonstration Role (Web Platform Squad)',
  roleExplanation:
    'You will work alongside full-stack engineers to build interactive web dashboards in React and TypeScript, hook them up to Node.js backend endpoints and a PostgreSQL database, and keep code reliable with Git workflows and automated tests.',
  responsibilities: [
    'Develop responsive, accessible React and TypeScript interfaces for analytics workflows.',
    'Connect UI views to Node.js / Express REST APIs and PostgreSQL queries.',
    'Write automated unit and integration tests (Jest/Vitest) and review peer code via Git.',
    'Use Docker for consistent local environments and diagnose performance bottlenecks.',
  ],
  requiredTechnicalSkills: [
    { name: 'HTML', importance: 'critical', category: 'Frontend Core' },
    { name: 'CSS', importance: 'critical', category: 'Frontend Core' },
    { name: 'JavaScript (ES6+)', importance: 'critical', category: 'Programming Language' },
    { name: 'React', importance: 'critical', category: 'Frontend Framework' },
    { name: 'TypeScript', importance: 'critical', category: 'Programming Language' },
    { name: 'Git & GitHub', importance: 'critical', category: 'Developer Workflow' },
    { name: 'REST APIs', importance: 'important', category: 'Backend Integration' },
    { name: 'Node.js', importance: 'important', category: 'Backend Runtime' },
    { name: 'Express', importance: 'important', category: 'Backend Framework' },
    { name: 'PostgreSQL', importance: 'important', category: 'Database' },
    { name: 'Jest / Vitest', importance: 'nice-to-have', category: 'Testing' },
    { name: 'Docker', importance: 'nice-to-have', category: 'DevOps' },
    { name: 'Tailwind CSS', importance: 'nice-to-have', category: 'Styling' },
  ],
  requiredSoftSkills: [
    'Technical Communication',
    'Agile Collaboration',
    'Code Review Receptiveness',
    'Analytical Problem Solving',
  ],
  educationalQualifications: [
    'Pursuing B.Tech or B.S. in Computer Science or related engineering discipline (3rd or final year).',
  ],
  experienceRequirements: '0-1 years industry experience; academic or personal full-stack projects valued.',
  importantKeywords: [
    'React',
    'TypeScript',
    'REST APIs',
    'Node.js',
    'PostgreSQL',
    'Git',
    'Unit Testing',
    'Docker',
    'Accessibility',
  ],
  analyzedAt: new Date().toISOString(),
  source: 'sample-demo',
};

export const SAMPLE_ROADMAP_DEMO: LearningRoadmap = {
  targetRole: 'Software Engineering Intern — Web Platform Team',
  summary:
    'Sample Demonstration Roadmap tailored to Alex (HTML, CSS, JavaScript, React) to close critical TypeScript & Git gaps first, then build Node.js + PostgreSQL API skills and testing confidence.',
  totalEstimatedDuration: '5–6 Weeks (10–12 hrs/week)',
  source: 'sample-demo',
  generatedAt: new Date().toISOString(),
  milestones: [
    {
      id: 'sample-ts',
      skill: 'TypeScript',
      phase: 'beginner',
      priority: 'high',
      whatToLearn:
        'Static types, interfaces vs type aliases, union types, generics, and typing React props, state, and async API responses.',
      suggestedResources: [
        'TypeScript Handbook (typescriptlang.org/docs)',
        'React TypeScript Cheatsheet (react-typescript-cheatsheet.netlify.app)',
      ],
      estimatedDuration: '1 Week',
      miniProject:
        'Convert an existing React JavaScript component into strict TypeScript with typed fetch hooks and zero any types.',
      checklist: [
        { id: 'ts-1', text: 'Define typed interfaces for API response payloads', completed: false },
        { id: 'ts-2', text: 'Type React component props, events, and useState hooks', completed: false },
        { id: 'ts-3', text: 'Enable strict mode in tsconfig.json and resolve all type errors', completed: false },
      ],
    },
    {
      id: 'sample-git',
      skill: 'Git & GitHub',
      phase: 'beginner',
      priority: 'high',
      whatToLearn:
        'Feature branching, clean commit messages, resolving merge conflicts, rebasing, and opening clear Pull Requests for code review.',
      suggestedResources: [
        'Learn Git Branching Interactive Tutorial',
        'GitHub Skills: First Pull Request & Code Review Guide',
      ],
      estimatedDuration: '3–4 Days',
      miniProject:
        'Create a feature branch, simulate a merge conflict across two branches, resolve it cleanly, and open a documented Pull Request.',
      checklist: [
        { id: 'git-1', text: 'Practice branch, stage, commit, and pull workflows via CLI', completed: false },
        { id: 'git-2', text: 'Resolve a deliberate merge conflict cleanly', completed: false },
        { id: 'git-3', text: 'Write a structured PR summary explaining changes and tests', completed: false },
      ],
    },
    {
      id: 'sample-node-api',
      skill: 'Node.js, Express & REST APIs',
      phase: 'intermediate',
      priority: 'high',
      whatToLearn:
        'HTTP status codes, Express routing & middleware, request validation, CORS, and connecting a React frontend cleanly to JSON endpoints.',
      suggestedResources: [
        'Express.js Official Routing & Middleware Guide',
        'MDN Web Docs: HTTP Request Methods & Status Codes',
      ],
      estimatedDuration: '1.5 Weeks',
      miniProject:
        'Build a Bookmark & Study Tracker REST API in Express with input validation and connect it to a React + TypeScript frontend.',
      checklist: [
        { id: 'node-1', text: 'Implement GET, POST, PATCH, and DELETE endpoints with proper status codes', completed: false },
        { id: 'node-2', text: 'Add centralized error-handling middleware and payload validation', completed: false },
        { id: 'node-3', text: 'Consume endpoints from React using typed fetch wrappers', completed: false },
      ],
    },
    {
      id: 'sample-postgres',
      skill: 'PostgreSQL',
      phase: 'intermediate',
      priority: 'medium',
      whatToLearn:
        'Relational schema design, primary/foreign keys, SELECT/JOIN/GROUP BY queries, parameterized queries, and basic indexing.',
      suggestedResources: [
        'PostgreSQL Tutorial (postgresqltutorial.com)',
        'SQLBolt Interactive SQL Lessons',
      ],
      estimatedDuration: '1 Week',
      miniProject:
        'Design a 2-table schema (students & applications) in PostgreSQL and write parameterized Express queries to filter and sort records.',
      checklist: [
        { id: 'pg-1', text: 'Write JOIN and aggregate queries on relational tables', completed: false },
        { id: 'pg-2', text: 'Use parameterized queries to prevent SQL injection', completed: false },
      ],
    },
    {
      id: 'sample-testing',
      skill: 'Jest / Vitest & Docker Basics',
      phase: 'advanced',
      priority: 'low',
      whatToLearn:
        'Unit testing pure functions and React components, mocking API calls, and writing a basic Dockerfile + docker-compose setup.',
      suggestedResources: [
        'Vitest Official Getting Started Guide',
        'Docker Official 101 Containerization Tutorial',
      ],
      estimatedDuration: '1 Week',
      miniProject:
        'Write 8 unit/component tests for your Study Tracker app and package the API in a multi-stage Dockerfile.',
      checklist: [
        { id: 'test-1', text: 'Write unit tests for validation and business logic', completed: false },
        { id: 'test-2', text: 'Create a working Dockerfile for the Node.js server', completed: false },
      ],
    },
  ],
};

export const SAMPLE_INTERVIEW_QUESTIONS_DEMO: MockInterviewQuestion[] = [
  {
    id: 'demo-q1',
    question:
      'In a React dashboard that fetches analytics data from a REST API, how do you handle loading, empty, and error states cleanly without causing race conditions when filters change quickly?',
    focusSkill: 'React & REST APIs',
    difficulty: 'applied',
    userAnswer: '',
  },
  {
    id: 'demo-q2',
    question:
      'Why does this team use TypeScript on top of JavaScript, and how would you type an API response that could return either a data payload or a validation error?',
    focusSkill: 'TypeScript',
    difficulty: 'foundational',
    userAnswer: '',
  },
  {
    id: 'demo-q3',
    question:
      'Suppose you need to design a REST endpoint in Node.js/Express to save a student’s internship application to PostgreSQL. What HTTP method, status codes, and validation checks would you include?',
    focusSkill: 'Node.js, Express & PostgreSQL',
    difficulty: 'system-design',
    userAnswer: '',
  },
  {
    id: 'demo-q4',
    question:
      'Walk through what you do when a teammate leaves critical feedback on your Pull Request or you hit a merge conflict right before a sprint demo.',
    focusSkill: 'Git & Agile Collaboration',
    difficulty: 'behavioral',
    userAnswer: '',
  },
  {
    id: 'demo-q5',
    question:
      'How do you decide what to unit test first in a full-stack web feature when time is limited before an internship milestone?',
    focusSkill: 'Testing & Engineering Judgment',
    difficulty: 'applied',
    userAnswer: '',
  },
];

export function buildSampleFeedbackDemo(
  question: MockInterviewQuestion,
  userAnswer: string
): InterviewFeedback {
  const wordCount = userAnswer.trim().split(/\s+/).length;
  return {
    overallFeedback: `Sample Demonstration Feedback (Gemini API fallback): Your answer (${wordCount} words) addresses ${question.focusSkill} directly. To stand out in a real internship interview, pair your explanation with a concrete example, edge-case handling, and trade-offs.`,
    strengths: [
      `Clear engagement with the core topic (${question.focusSkill}).`,
      wordCount >= 35
        ? 'Provided enough context to show structured thinking.'
        : 'Concise response that gets straight to the point.',
    ],
    areasToImprove: [
      'Mention specific failure or edge cases (e.g., network timeouts, invalid inputs, or conflict resolution steps).',
      'Include a concrete example from a personal or academic project using STAR or Input -> Action -> Result framing.',
    ],
    suggestedBetterAnswer: `In a project focusing on ${question.focusSkill}, I would first clarify the constraints and data contract, implement defensive checks for edge cases (such as AbortController for stale requests or parameterized validation on the server), and verify the behavior with automated tests before opening a focused Pull Request.`,
    evaluatedAt: new Date().toISOString(),
    source: 'sample-demo',
  };
}
