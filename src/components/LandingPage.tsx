import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  FileSearch,
  FileText,
  Layers,
  MessageSquare,
  Target,
} from 'lucide-react';

interface LandingPageProps {
  onLaunchDemo: () => void;
  onOpenWorkspace: () => void;
}

const CAPABILITIES = [
  {
    num: '01',
    title: 'Student Profile Baseline',
    description:
      'Capture your degree, branch, year of study, technical stack, soft skills, and preferred role in one reusable workspace.',
    icon: Compass,
  },
  {
    num: '02',
    title: 'Smart Job Description Analyzer',
    description:
      'Paste any internship or entry-level posting. Gemini extracts plain-English role duties, required skills, and hidden keywords.',
    icon: FileSearch,
  },
  {
    num: '03',
    title: 'Normalized Skill Gap Detector',
    description:
      'Matches aliases like JS to JavaScript without conflating distinct tools like Java and JavaScript or React and React Native.',
    icon: Layers,
  },
  {
    num: '04',
    title: 'Transparent Career Readiness Score',
    description:
      'Computes a weighted match percentage across critical, important, and nice-to-have skills with an open formula breakdown.',
    icon: Target,
  },
  {
    num: '05',
    title: 'Milestone Roadmap & PDF Export',
    description:
      'Generates Beginner, Intermediate, and Advanced milestones with mini-projects, checklists, and downloadable PDF reports.',
    icon: BookOpen,
  },
  {
    num: '06',
    title: 'AI Mock Interview Coach',
    description:
      'Practices five tailored interview questions for your target role and provides structured strengths and suggested answers.',
    icon: MessageSquare,
  },
];

export default function LandingPage({
  onLaunchDemo,
  onOpenWorkspace,
}: LandingPageProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="min-h-screen bg-[#080C17] text-slate-100">
      {/* Top Bar Contract: 3 zones — Wordmark | 4 single-line links | 1 primary CTA */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#080C17]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            CareerDecode AI
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
          >
            <a
              href="#problem-solution"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Problem
            </a>
            <a
              href="#capabilities"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Capabilities
            </a>
            <a
              href="#google-tech"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Technology
            </a>
            <a
              href="#demo-walkthrough"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Demo Flow
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={onOpenWorkspace}
              className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-500 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Open Workspace
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero Split */}
        <section className="mx-auto max-w-7xl px-6 pt-14 pb-20 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium text-violet-300 mb-4">
                Built for College Students · Internship Readiness Platform
              </p>
              <h1
                className="font-display font-bold tracking-tight text-white mb-6"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.6rem)',
                  lineHeight: 1.1,
                  textWrap: 'balance',
                }}
              >
                Understand Opportunities. Discover Your Gaps. Build Your Future.
              </h1>
              <p className="text-base leading-relaxed text-slate-300 max-w-xl mb-8">
                Stop guessing whether you are ready for an internship. CareerDecode AI turns dense
                job descriptions into plain-English requirements, measures your exact skill match,
                builds a step-by-step roadmap, and coaches you through mock interviews.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onLaunchDemo}
                  className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-6 py-3 text-sm font-semibold text-white hover:bg-violet-500 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Launch 3-Minute Demo (Alex)
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onOpenWorkspace}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0F1629] px-6 py-3 text-sm font-semibold text-slate-100 hover:border-slate-500 hover:bg-slate-800/80 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Start With My Profile
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="relative w-full overflow-hidden rounded-xl border border-slate-800 bg-[#0F1629]">
                {!imgFailed ? (
                  <img
                    src="/src/assets/images/hero_career_architecture_1797581682788.jpg"
                    alt="Architectural visualization of connected skill nodes and structured career pathways"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover min-h-[280px] lg:min-h-[380px]"
                  />
                ) : (
                  <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-[#0F1629] via-[#171C3B] to-[#080C17] p-8 text-center">
                    <Layers className="h-12 w-12 text-violet-400 mb-4" aria-hidden="true" />
                    <p className="font-display text-lg font-semibold text-white">
                      Structured Skill & Readiness Graph
                    </p>
                    <p className="text-sm text-slate-400 mt-1 max-w-sm">
                      Profile Baseline · Job Decoding · Gap Analysis · Personalized Roadmap
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Workflow Metric Strip below Hero */}
          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-slate-800/80 pt-10 md:grid-cols-4">
            <div>
              <p className="font-mono-tabular text-2xl font-semibold text-white">9</p>
              <p className="mt-1 text-sm text-slate-400">Integrated career readiness views</p>
            </div>
            <div>
              <p className="font-mono-tabular text-2xl font-semibold text-white">3-Tier</p>
              <p className="mt-1 text-sm text-slate-400">Weighted skill-match scoring model</p>
            </div>
            <div>
              <p className="font-mono-tabular text-2xl font-semibold text-white">5</p>
              <p className="mt-1 text-sm text-slate-400">Role-specific mock interview prompts</p>
            </div>
            <div>
              <p className="font-mono-tabular text-2xl font-semibold text-white">PDF</p>
              <p className="mt-1 text-sm text-slate-400">Downloadable & printable study report</p>
            </div>
          </div>
        </section>

        {/* Problem & Solution */}
        <section
          id="problem-solution"
          className="border-t border-slate-800/80 bg-[#0B1020] py-20"
        >
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-sm font-medium text-violet-300 mb-3">
                  Why Students Struggle
                </p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-white mb-4">
                  Job descriptions are written for recruiters, not learners.
                </h2>
                <p className="text-base leading-relaxed text-slate-300">
                  A typical internship post mixes essential skills with wish-list tools, vague
                  buzzwords, and overlapping acronyms. Students either underestimate their
                  readiness or waste weeks studying low-priority topics.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-800 bg-[#0F1629] p-6">
                  <p className="text-xs font-medium text-rose-400 mb-2">The Problem</p>
                  <h3 className="font-display text-lg font-semibold text-white mb-3">
                    Opaque Requirements & Blind Preparation
                  </h3>
                  <ul className="space-y-2.5 text-sm text-slate-300">
                    <li>Hard to separate critical skills from nice-to-have extras.</li>
                    <li>Generic advice fails to account for what you already know.</li>
                    <li>No structured feedback loop before real technical interviews.</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-800 bg-[#0F1629] p-6">
                  <p className="text-xs font-medium text-emerald-400 mb-2">Our Solution</p>
                  <h3 className="font-display text-lg font-semibold text-white mb-3">
                    Transparent Decoding & Actionable Roadmaps
                  </h3>
                  <ul className="space-y-2.5 text-sm text-slate-300">
                    <li>Gemini extracts structured requirements and plain-English duties.</li>
                    <li>Deterministic skill matcher scores exact matches and alias equivalents.</li>
                    <li>Actionable milestones, checklists, mock interviews, and PDF reports.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Capabilities */}
        <section id="capabilities" className="border-t border-slate-800/80 py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-2xl mb-12">
              <p className="text-sm font-medium text-violet-300 mb-3">Core Workflow</p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white mb-3">
                From raw job post to interview-ready execution
              </h2>
              <p className="text-base text-slate-300">
                Every stage builds directly on your student profile and the target role, with
                transparent math and zero hidden black-box scores.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.num}
                    className="rounded-xl border border-slate-800 bg-[#0F1629] p-6 transition-colors hover:border-slate-700"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono-tabular text-sm font-medium text-violet-300">
                        {cap.num}
                      </span>
                      <Icon className="h-5 w-5 text-slate-400" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white mb-2">
                      {cap.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-300">
                      {cap.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Google Technologies & Architecture */}
        <section
          id="google-tech"
          className="border-t border-slate-800/80 bg-[#0B1020] py-20"
        >
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
              <div className="lg:col-span-5">
                <p className="text-sm font-medium text-violet-300 mb-3">
                  Architecture & Google Stack
                </p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-white mb-4">
                  Built with server-side Gemini intelligence and structured validation.
                </h2>
                <p className="text-base leading-relaxed text-slate-300">
                  All Gemini AI calls execute securely through a Node.js and Express backend using
                  the official <code className="font-mono text-violet-300">@google/genai</code>{' '}
                  SDK with schema validation and untrusted-input isolation.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-800 bg-[#0F1629] p-6">
                  <h3 className="font-display text-base font-semibold text-white mb-2">
                    Gemini API (@google/genai)
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Uses the Interactions API with structured JSON schemas for job parsing,
                    milestone roadmaps, interview question generation, and answer evaluation.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-[#0F1629] p-6">
                  <h3 className="font-display text-base font-semibold text-white mb-2">
                    Express + Node.js API Gateway
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Keeps API credentials strictly on the server side, enforces input limits, and
                    shields prompts against untrusted job description injections.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-[#0F1629] p-6">
                  <h3 className="font-display text-base font-semibold text-white mb-2">
                    Deterministic Readiness Engine
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Computes match scores client-side with alias normalization and transparent
                    weighting so students understand every point earned or missed.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-[#0F1629] p-6">
                  <h3 className="font-display text-base font-semibold text-white mb-2">
                    PDF Export & Browser Persistence
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Generates formatted multi-page PDF reports with jsPDF and stores profiles,
                    roadmaps, and history locally in the browser.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3-Minute Demo Walkthrough */}
        <section id="demo-walkthrough" className="border-t border-slate-800/80 py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="rounded-2xl border border-slate-800 bg-[#0F1629] p-8 lg:p-12">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
                <div className="lg:col-span-8">
                  <p className="text-sm font-medium text-violet-300 mb-2">
                    3-Minute Hackathon Demonstration
                  </p>
                  <h2 className="font-display text-2xl lg:text-3xl font-bold text-white mb-4">
                    Walk through the full student journey as Alex
                  </h2>
                  <p className="text-sm lg:text-base text-slate-300 mb-6 max-w-2xl">
                    Preload Alex’s B.Tech Computer Science profile (HTML, CSS, JavaScript, React)
                    and a realistic Software Engineering Internship posting to test job decoding,
                    skill gap matching, readiness scoring, roadmap checklists, PDF export, and mock
                    interviews right away.
                  </p>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
                    <span className="inline-flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                      Sample Profile Loaded
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                      Live Gemini or Demo Fallback
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <FileText className="h-4 w-4 text-violet-400" aria-hidden="true" />
                      Instant PDF Report
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-4 flex lg:justify-end">
                  <button
                    type="button"
                    onClick={onLaunchDemo}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-violet-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-violet-500 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 whitespace-nowrap shrink-0 cursor-pointer w-full lg:w-auto"
                  >
                    Launch Demo as Alex
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 sm:flex-row sm:items-center sm:justify-between text-sm text-slate-400">
          <p>
            CareerDecode AI · Understand Opportunities. Discover Your Gaps. Build Your Future.
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onLaunchDemo}
              className="hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              Launch Demo
            </button>
            <button
              type="button"
              onClick={onOpenWorkspace}
              className="hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              Workspace
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
