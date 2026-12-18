import type {
  ImprovementSkillItem,
  JobAnalysis,
  MatchedSkillItem,
  MissingSkillItem,
  ReadinessBreakdownItem,
  ReadinessScoreReport,
  SkillGapReport,
  SkillImportance,
  StudentProfile,
} from '../types/career';

/**
 * Canonical skill normalization dictionary.
 * Only true aliases/abbreviations map to the same canonical identifier.
 * Distinct or merely related technologies (e.g. Java vs JavaScript, React vs React Native,
 * C vs C++ vs C#, SQL vs NoSQL, HTML vs HTMX) intentionally keep separate canonical keys.
 */
const SKILL_ALIAS_MAP: Record<string, string> = {
  js: 'javascript',
  'javascript (es6+)': 'javascript',
  es6: 'javascript',
  ecmascript: 'javascript',
  ts: 'typescript',
  'react.js': 'react',
  reactjs: 'react',
  'react 18': 'react',
  'react 19': 'react',
  'react native': 'react native',
  'next.js': 'nextjs',
  nextjs: 'nextjs',
  'vue.js': 'vue',
  vuejs: 'vue',
  'angular.js': 'angularjs',
  'node.js': 'nodejs',
  nodejs: 'nodejs',
  node: 'nodejs',
  'express.js': 'express',
  expressjs: 'express',
  py: 'python',
  python3: 'python',
  'c++': 'cpp',
  cplusplus: 'cpp',
  'c#': 'csharp',
  dotnet: '.net',
  'asp.net': '.net',
  html5: 'html',
  css3: 'css',
  'tailwind css': 'tailwind',
  tailwindcss: 'tailwind',
  scss: 'sass',
  postgres: 'postgresql',
  psql: 'postgresql',
  mongo: 'mongodb',
  'mongo db': 'mongodb',
  mysql: 'mysql',
  sqlite3: 'sqlite',
  'rest api': 'rest apis',
  'restful apis': 'rest apis',
  'restful api': 'rest apis',
  rest: 'rest apis',
  graphql: 'graphql',
  git: 'git',
  github: 'git & github',
  'git/github': 'git & github',
  docker: 'docker',
  k8s: 'kubernetes',
  aws: 'amazon web services',
  'amazon web services': 'amazon web services',
  gcp: 'google cloud platform',
  'google cloud': 'google cloud platform',
  'google cloud platform': 'google cloud platform',
  'ci/cd': 'cicd',
  'ci cd': 'cicd',
  'unit testing': 'unit testing',
  jest: 'jest',
  vitest: 'vitest',
  'dsa': 'data structures & algorithms',
  'data structures and algorithms': 'data structures & algorithms',
  'data structures': 'data structures & algorithms',
  oop: 'object-oriented programming',
  'object oriented programming': 'object-oriented programming',
  ml: 'machine learning',
  ai: 'artificial intelligence',
  'responsive design': 'responsive web design',
  'responsive ui': 'responsive web design',
};

/**
 * Distinct skills that share substrings or root words and must NEVER be treated as equivalent.
 * Used as an additional safeguard when fuzzy/adjacent suggestions are generated.
 */
const ADJACENT_TECH_PAIRS: Array<[string, string, string]> = [
  ['javascript', 'typescript', 'TypeScript adds static typing on top of JavaScript.'],
  ['java', 'javascript', 'Java and JavaScript are separate languages despite similar names.'],
  ['react', 'react native', 'React Native targets mobile platforms and uses different primitives than web React.'],
  ['react', 'nextjs', 'Next.js builds SSR/routing conventions on top of React.'],
  ['sql', 'postgresql', 'PostgreSQL is a specific RDBMS dialect extending standard SQL.'],
  ['sql', 'mysql', 'MySQL is a specific relational database system using SQL.'],
  ['javascript', 'nodejs', 'Node.js is a server runtime for JavaScript with backend APIs (fs, http, streams).'],
  ['css', 'tailwind', 'Tailwind CSS uses utility classes and design tokens on top of CSS fundamentals.'],
  ['docker', 'kubernetes', 'Kubernetes orchestrates containers, building on Docker containerization basics.'],
];

export const IMPORTANCE_WEIGHTS: Record<SkillImportance, number> = {
  critical: 3,
  important: 2,
  'nice-to-have': 1,
};

export function cleanSkillLabel(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ');
}

export function normalizeSkillKey(raw: string): string {
  const cleaned = cleanSkillLabel(raw)
    .toLowerCase()
    .replace(/[()]/g, (m) => m)
    .replace(/\s*\/\s*/g, '/');

  if (SKILL_ALIAS_MAP[cleaned]) {
    return SKILL_ALIAS_MAP[cleaned];
  }

  const stripped = cleaned.replace(/[._-]/g, ' ').replace(/\s+/g, ' ').trim();
  if (SKILL_ALIAS_MAP[stripped]) {
    return SKILL_ALIAS_MAP[stripped];
  }

  return cleaned;
}

function getMissingSkillReason(importance: SkillImportance, category: string): string {
  if (importance === 'critical') {
    return `Core ${category.toLowerCase()} requirement explicitly highlighted in the job description.`;
  }
  if (importance === 'important') {
    return `Frequently used ${category.toLowerCase()} capability that strengthens internship readiness.`;
  }
  return `Bonus ${category.toLowerCase()} skill that helps differentiate your application.`;
}

export function analyzeSkillGap(
  profile: StudentProfile,
  jobAnalysis: JobAnalysis
): SkillGapReport {
  const studentTechMap = new Map<string, string>();
  for (const skill of profile.technicalSkills) {
    const cleaned = cleanSkillLabel(skill);
    if (!cleaned) continue;
    const key = normalizeSkillKey(cleaned);
    if (!studentTechMap.has(key)) {
      studentTechMap.set(key, cleaned);
    }
  }

  const studentSoftSet = new Set(
    profile.softSkills.map((s) => normalizeSkillKey(s)).filter(Boolean)
  );

  const matchedSkills: MatchedSkillItem[] = [];
  const missingSkills: MissingSkillItem[] = [];
  const needsImprovementSkills: ImprovementSkillItem[] = [];
  const seenRequired = new Set<string>();

  for (const req of jobAnalysis.requiredTechnicalSkills) {
    const reqName = cleanSkillLabel(req.name);
    if (!reqName) continue;
    const reqKey = normalizeSkillKey(reqName);
    if (seenRequired.has(reqKey)) continue;
    seenRequired.add(reqKey);

    const matchedStudentSkill = studentTechMap.get(reqKey);
    if (matchedStudentSkill) {
      const exactRaw =
        matchedStudentSkill.toLowerCase() === reqName.toLowerCase();
      matchedSkills.push({
        requiredSkill: reqName,
        matchedStudentSkill,
        importance: req.importance,
        matchType: exactRaw ? 'exact' : 'alias',
      });
    } else {
      missingSkills.push({
        skill: reqName,
        importance: req.importance,
        category: req.category || 'Technical',
        reason: getMissingSkillReason(req.importance, req.category || 'Technical'),
      });

      // Check if student holds an adjacent (non-equivalent) skill to highlight as an upgrade path
      for (const [a, b, note] of ADJACENT_TECH_PAIRS) {
        if (reqKey === b && studentTechMap.has(a)) {
          needsImprovementSkills.push({
            skill: reqName,
            type: 'adjacent-tech',
            note: `You know ${studentTechMap.get(a)}, which helps, but ${reqName} requires separate practice: ${note}`,
          });
          break;
        }
        if (reqKey === a && studentTechMap.has(b)) {
          needsImprovementSkills.push({
            skill: reqName,
            type: 'adjacent-tech',
            note: `You listed ${studentTechMap.get(b)}, which is related but not equivalent to ${reqName}. ${note}`,
          });
          break;
        }
      }
    }
  }

  // Check required soft skills that the student hasn't explicitly listed
  const seenSoft = new Set<string>();
  for (const soft of jobAnalysis.requiredSoftSkills) {
    const cleaned = cleanSkillLabel(soft);
    if (!cleaned) continue;
    const key = normalizeSkillKey(cleaned);
    if (seenSoft.has(key)) continue;
    seenSoft.add(key);

    if (!studentSoftSet.has(key)) {
      needsImprovementSkills.push({
        skill: cleaned,
        type: 'soft-skill',
        note: `Listed as a soft skill expectation in the role; prepare concrete project examples demonstrating ${cleaned.toLowerCase()}.`,
      });
    }
  }

  // Sort missing skills by importance priority: critical -> important -> nice-to-have
  const order: Record<SkillImportance, number> = {
    critical: 0,
    important: 1,
    'nice-to-have': 2,
  };
  missingSkills.sort((a, b) => order[a.importance] - order[b.importance]);

  return {
    matchedSkills,
    missingSkills,
    needsImprovementSkills,
  };
}

export function calculateReadinessScore(
  skillGap: SkillGapReport
): ReadinessScoreReport {
  const tiers: SkillImportance[] = ['critical', 'important', 'nice-to-have'];

  const breakdown: ReadinessBreakdownItem[] = tiers.map((importance) => {
    const weight = IMPORTANCE_WEIGHTS[importance];
    const matchedCount = skillGap.matchedSkills.filter(
      (s) => s.importance === importance
    ).length;
    const missingCount = skillGap.missingSkills.filter(
      (s) => s.importance === importance
    ).length;
    const totalCount = matchedCount + missingCount;
    return {
      importance,
      weightPerSkill: weight,
      matchedCount,
      totalCount,
      earnedPoints: matchedCount * weight,
      maxPoints: totalCount * weight,
    };
  });

  const earnedPoints = breakdown.reduce((sum, b) => sum + b.earnedPoints, 0);
  const maxPossiblePoints = breakdown.reduce((sum, b) => sum + b.maxPoints, 0);
  const matchedCount = skillGap.matchedSkills.length;
  const totalRequiredCount = matchedCount + skillGap.missingSkills.length;

  const overallPercentage =
    maxPossiblePoints > 0
      ? Math.round((earnedPoints / maxPossiblePoints) * 100)
      : 0;

  let readinessTier: ReadinessScoreReport['readinessTier'] = 'Early Preparation';
  if (overallPercentage >= 80) {
    readinessTier = 'Ready to Apply';
  } else if (overallPercentage >= 60) {
    readinessTier = 'Strong Foundation';
  } else if (overallPercentage >= 35) {
    readinessTier = 'Building Momentum';
  }

  const criticalRow = breakdown[0];
  const importantRow = breakdown[1];
  const niceRow = breakdown[2];

  const explanationSteps = [
    `Each explicitly required technical skill is weighted by importance: Critical (3 pts), Important (2 pts), and Nice-to-Have (1 pt).`,
    `Critical requirements matched: ${criticalRow.matchedCount} of ${criticalRow.totalCount} (${criticalRow.earnedPoints}/${criticalRow.maxPoints} pts).`,
    `Important requirements matched: ${importantRow.matchedCount} of ${importantRow.totalCount} (${importantRow.earnedPoints}/${importantRow.maxPoints} pts).`,
    `Nice-to-Have requirements matched: ${niceRow.matchedCount} of ${niceRow.totalCount} (${niceRow.earnedPoints}/${niceRow.maxPoints} pts).`,
    `Total score = (${earnedPoints} earned points / ${maxPossiblePoints} maximum points) × 100 = ${overallPercentage}%.`,
  ];

  return {
    overallPercentage,
    matchedCount,
    totalRequiredCount,
    earnedPoints,
    maxPossiblePoints,
    readinessTier,
    breakdown,
    explanationSteps,
    disclaimer:
      'Indicative skill-match score only: calculated strictly from explicit technical skill matches between your profile and the job description. It does not guarantee interviews or employment.',
  };
}
