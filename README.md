# CareerDecode AI

> **Understand Opportunities. Discover Your Gaps. Build Your Future.**

CareerDecode AI is an AI-powered career readiness platform built for college students preparing for internships and entry-level engineering roles. It translates complex job descriptions into structured requirements, computes a transparent technical skill-match score, generates milestone-based learning roadmaps, runs targeted mock interviews, and exports a cleanly formatted PDF report.

## Core Capabilities

1. **Landing Page & 3-Minute Demo Mode**: One-click demonstration workflow using a sample student profile (**Alex**, B.Tech CS, Third Year) and a realistic Software Engineering Internship description.
2. **Student Profile**: Manage academic background, existing technical skills, soft skills, and preferred career role.
3. **Smart Job Description Analyzer**: Uses Google's `@google/genai` SDK (`gemini-4-hydrogen` via `ai.interactions.create`) with strict JSON schema output and untrusted-input fencing to extract role responsibilities, required technical/soft skills, qualifications, and keywords.
4. **AI Skill Gap Detector**: Normalizes aliases (e.g., `JS` → `JavaScript`, `React.js` → `React`) without conflating distinct technologies (`Java` ≠ `JavaScript`, `React` ≠ `React Native`), surfacing matched skills, missing skills by importance, and upgrade paths.
5. **Career Readiness Score**: Transparent weighted calculation (`Critical: 3 pts`, `Important: 2 pts`, `Nice-to-Have: 1 pt`) with step-by-step scoring breakdown and explicit disclaimer.
6. **Personalized Learning Roadmap**: Gemini-generated Beginner, Intermediate, and Advanced milestones with resources, mini-projects, estimated timelines, and interactive completion checklists.
7. **PDF & Print Report Export**: Download a multi-page formatted PDF document (`jsPDF`) or print directly via a dedicated print-friendly layout.
8. **AI Mock Interview**: Generates 5 role-specific questions and evaluates student answers with strengths, improvement areas, and model answers.
9. **Analysis History**: Stores analyzed opportunities, readiness scores, and checklist progress locally in the browser (`localStorage`), clearly distinguishing sample demo sessions from user sessions.

## Project Structure

```
├── server.ts                  # Express backend + Gemini Interactions API routes + Vite SSR/static middleware
├── src/
│   ├── App.tsx                # Workspace shell, navigation, and browser-persistent state
│   ├── types/career.ts        # Shared TypeScript interfaces
│   ├── data/sampleDemo.ts     # Sample student profile (Alex) & SWE internship demo workflow
│   ├── services/api.ts        # Frontend API client for /api/* routes
│   ├── utils/
│   │   ├── skillMatcher.ts    # Skill normalization, gap analysis, and readiness scoring
│   │   ├── validation.ts      # Input validation and tag parsing
│   │   ├── pdfReportData.ts   # Structured report payload builder
│   │   └── pdfExport.ts       # Client-side multi-page PDF generator (jsPDF)
│   └── components/            # Modular page views and shared UI components
├── .env.example               # Environment variable template (no secrets)
├── package.json
└── vite.config.ts
```

## Local Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env` and add your Gemini API key:
   ```bash
   cp .env.example .env
   ```
   Set `GEMINI_API_KEY` in `.env` (or in your hosting platform's Secrets manager). Never commit `.env` or expose `GEMINI_API_KEY` in client code.

3. **Run unit tests**
   ```bash
   npx tsx --test src/utils/skillMatcher.test.ts src/utils/validation.test.ts src/utils/pdfReportData.test.ts
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.

5. **Production build & start**
   ```bash
   npm run build
   NODE_ENV=production npm start
   ```
