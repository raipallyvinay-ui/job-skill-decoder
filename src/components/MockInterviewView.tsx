import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileSearch,
  Loader2,
  MessageSquare,
  RefreshCw,
  Send,
  Sparkles,
} from 'lucide-react';
import type {
  JobAnalysis,
  MockInterviewQuestion,
  PageId,
} from '../types/career';
import { validateInterviewAnswer } from '../utils/validation';

interface MockInterviewViewProps {
  jobAnalysis: JobAnalysis | null;
  questions: MockInterviewQuestion[];
  isGeneratingQuestions: boolean;
  isEvaluatingAnswer: boolean;
  errorMessage: string | null;
  onGenerateQuestions: () => void;
  onUseSampleQuestions: () => void;
  onUpdateAnswer: (questionId: string, answer: string) => void;
  onEvaluateAnswer: (questionId: string) => void;
  onUseSampleFeedback: (questionId: string) => void;
  onNavigate: (page: PageId) => void;
}

export default function MockInterviewView({
  jobAnalysis,
  questions,
  isGeneratingQuestions,
  isEvaluatingAnswer,
  errorMessage,
  onGenerateQuestions,
  onUseSampleQuestions,
  onUpdateAnswer,
  onEvaluateAnswer,
  onUseSampleFeedback,
  onNavigate,
}: MockInterviewViewProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [answerError, setAnswerError] = useState<string | null>(null);

  if (!jobAnalysis) {
    return (
      <div className="rounded-xl border border-slate-800 bg-[#0F1629] p-10 text-center space-y-4">
        <FileSearch className="h-10 w-10 text-violet-400 mx-auto" aria-hidden="true" />
        <h2 className="font-display text-xl font-semibold text-white">
          Analyze a Target Role First
        </h2>
        <p className="text-sm text-slate-400 max-w-md mx-auto">
          Analyze a job description so Gemini can generate five tailored interview questions for
          that specific role.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('analyzer')}
          className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 cursor-pointer"
        >
          Go to Job Analyzer
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    );
  }

  const safeIndex = Math.min(activeIndex, Math.max(0, questions.length - 1));
  const currentQuestion = questions[safeIndex];

  const handleSubmitAnswer = () => {
    if (!currentQuestion) return;
    const check = validateInterviewAnswer(currentQuestion.userAnswer);
    if (!check.valid) {
      setAnswerError(check.error || 'Please write a longer answer.');
      return;
    }
    setAnswerError(null);
    onEvaluateAnswer(currentQuestion.id);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium text-violet-300">
            Target Role · {jobAnalysis.jobTitle}
          </p>
          <h2 className="font-display text-xl font-bold text-white mt-1">
            AI Mock Interview Practice
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Practice 5 role-relevant questions and receive structured AI-generated coaching.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setActiveIndex(0);
            setAnswerError(null);
            onGenerateQuestions();
          }}
          disabled={isGeneratingQuestions}
          className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-violet-500 transition-colors disabled:opacity-60 cursor-pointer shrink-0 self-start sm:self-auto"
        >
          {isGeneratingQuestions ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Generating 5 Questions...
            </>
          ) : (
            <>
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              {questions.length > 0 ? 'Regenerate 5 Questions' : 'Generate 5 Interview Questions'}
            </>
          )}
        </button>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 space-y-3"
        >
          <div className="flex items-start gap-2.5 text-sm text-rose-200">
            <AlertTriangle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-rose-100">Gemini Interview Service Unavailable</p>
              <p className="mt-0.5 text-rose-200/90">{errorMessage}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={questions.length === 0 ? onGenerateQuestions : handleSubmitAnswer}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/40 bg-rose-500/20 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-500/30 cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Retry
            </button>
            {questions.length === 0 ? (
              <button
                type="button"
                onClick={onUseSampleQuestions}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-500/15 px-3.5 py-1.5 text-xs font-semibold text-amber-100 hover:bg-amber-500/25 cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Load Sample Demo Questions
              </button>
            ) : (
              currentQuestion && (
                <button
                  type="button"
                  onClick={() => onUseSampleFeedback(currentQuestion.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-500/15 px-3.5 py-1.5 text-xs font-semibold text-amber-100 hover:bg-amber-500/25 cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Run Sample Demo Feedback
                </button>
              )
            )}
          </div>
        </div>
      )}

      {questions.length === 0 && !isGeneratingQuestions && (
        <div className="rounded-xl border border-slate-800 bg-[#0F1629] p-8 text-center space-y-4">
          <MessageSquare className="h-10 w-10 text-violet-400 mx-auto" aria-hidden="true" />
          <h3 className="font-display text-lg font-semibold text-white">
            Start a 5-Question Mock Interview
          </h3>
          <p className="text-sm text-slate-400 max-w-lg mx-auto">
            Questions are tailored to {jobAnalysis.jobTitle} and test foundational concepts,
            applied coding, system thinking, and behavioral communication.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onGenerateQuestions}
              className="rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 cursor-pointer"
            >
              Generate 5 Questions with Gemini
            </button>
            <button
              type="button"
              onClick={onUseSampleQuestions}
              className="rounded-lg border border-slate-700 bg-[#151E35] px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-slate-500 cursor-pointer"
            >
              Load Sample Demo Questions
            </button>
          </div>
        </div>
      )}

      {questions.length > 0 && currentQuestion && (
        <div className="space-y-6">
          {/* Question Selector Tabs */}
          <div
            role="tablist"
            aria-label="Mock interview questions"
            className="flex flex-wrap gap-2"
          >
            {questions.map((q, idx) => {
              const active = idx === safeIndex;
              const answered = Boolean(q.feedback);
              return (
                <button
                  key={q.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveIndex(idx);
                    setAnswerError(null);
                  }}
                  className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'border-violet-500 bg-violet-600/20 text-white'
                      : 'border-slate-800 bg-[#0F1629] text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <span className="font-mono-tabular">Question {idx + 1}</span>
                  {answered && (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Question Card */}
          <section className="rounded-xl border border-slate-800 bg-[#0F1629] p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 border-b border-slate-800 pb-3">
              <span>
                Focus Skill: <strong className="text-violet-300">{currentQuestion.focusSkill}</strong>
              </span>
              <span className="capitalize">Difficulty: {currentQuestion.difficulty}</span>
            </div>

            <h3 className="font-display text-lg sm:text-xl font-semibold text-white leading-snug">
              {currentQuestion.question}
            </h3>

            <div>
              <label
                htmlFor="mock-interview-answer"
                className="block text-xs font-medium text-slate-300 mb-2"
              >
                Your Answer
              </label>
              <textarea
                id="mock-interview-answer"
                rows={5}
                value={currentQuestion.userAnswer}
                onChange={(e) => {
                  onUpdateAnswer(currentQuestion.id, e.target.value);
                  if (answerError) setAnswerError(null);
                }}
                placeholder="Write how you would explain your approach in a real internship interview..."
                className="w-full rounded-lg border border-slate-700 bg-[#080C17] p-4 text-sm leading-relaxed text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
              />
              {answerError && (
                <p role="alert" className="mt-2 text-xs text-rose-400">
                  {answerError}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-400">
                Feedback is clearly labeled as AI-generated coaching guidance.
              </p>
              <button
                type="button"
                onClick={handleSubmitAnswer}
                disabled={isEvaluatingAnswer}
                className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 transition-colors disabled:opacity-60 cursor-pointer"
              >
                {isEvaluatingAnswer ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Evaluating Answer...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Submit for AI Feedback
                  </>
                )}
              </button>
            </div>
          </section>

          {/* Structured Feedback Card */}
          {currentQuestion.feedback && (
            <section className="rounded-xl border border-slate-800 bg-[#0F1629] p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <h4 className="font-display text-base font-semibold text-white">
                  AI-Generated Guidance & Coaching Feedback
                </h4>
                <span className="text-xs text-violet-300">
                  {currentQuestion.feedback.source === 'sample-demo'
                    ? 'Sample Demonstration Guidance'
                    : 'Generated by Gemini'}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-slate-200">
                {currentQuestion.feedback.overallFeedback}
              </p>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <h5 className="text-xs font-semibold text-emerald-300 mb-2">Strengths</h5>
                  <ul className="space-y-1.5 text-sm text-slate-300 list-disc pl-5">
                    {currentQuestion.feedback.strengths.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="text-xs font-semibold text-amber-300 mb-2">
                    Areas to Improve
                  </h5>
                  <ul className="space-y-1.5 text-sm text-slate-300 list-disc pl-5">
                    {currentQuestion.feedback.areasToImprove.map((a, i) => (
                      <li key={i}>{a}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-lg border border-slate-800 bg-[#131B30] p-4 space-y-1.5">
                <h5 className="text-xs font-semibold text-violet-300">
                  Suggested Stronger Answer
                </h5>
                <p className="text-sm leading-relaxed text-slate-200">
                  {currentQuestion.feedback.suggestedBetterAnswer}
                </p>
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
