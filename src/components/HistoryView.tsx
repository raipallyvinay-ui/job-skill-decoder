import { useState } from 'react';
import {
  ArrowRight,
  Download,
  FolderOpen,
  History,
  Search,
  Trash2,
} from 'lucide-react';
import type { AnalysisSession, PageId } from '../types/career';

interface HistoryViewProps {
  sessions: AnalysisSession[];
  activeSessionId: string | null;
  onSelectSession: (sessionId: string) => void;
  onDeleteSession: (sessionId: string) => void;
  onDownloadSessionPdf: (session: AnalysisSession) => void;
  onNavigate: (page: PageId) => void;
}

export default function HistoryView({
  sessions,
  activeSessionId,
  onSelectSession,
  onDeleteSession,
  onDownloadSessionPdf,
  onNavigate,
}: HistoryViewProps) {
  const [filter, setFilter] = useState<'all' | 'user' | 'demo'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = sessions.filter((s) => {
    if (filter === 'user' && s.isSampleDemo) return false;
    if (filter === 'demo' && !s.isSampleDemo) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        s.title.toLowerCase().includes(q) ||
        s.profileSnapshot.name.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-white">Analysis History</h2>
          <p className="text-sm text-slate-400 mt-1">
            Reopen previously analyzed job descriptions, readiness scores, and learning roadmaps.
            Stored locally in your browser.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('analyzer')}
          className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 cursor-pointer shrink-0 self-start sm:self-auto"
        >
          New Job Analysis
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter history sessions"
          className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-[#0F1629] p-1 self-start"
        >
          {([
            { id: 'all', label: 'All Sessions' },
            { id: 'user', label: 'My Analyses' },
            { id: 'demo', label: 'Sample Demo' },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => setFilter(tab.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                filter === tab.id
                  ? 'bg-violet-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search analysis history"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by job title or student..."
            className="w-full rounded-lg border border-slate-800 bg-[#0F1629] pl-9 pr-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Sessions List */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-800 bg-[#0F1629] p-10 text-center space-y-3">
          <History className="h-9 w-9 text-slate-500 mx-auto" aria-hidden="true" />
          <h3 className="font-display text-lg font-semibold text-white">
            No Saved Analyses Found
          </h3>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            Analyze a job description or launch the Sample Demo to store your first readiness
            report here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((session) => {
            const isActive = session.id === activeSessionId;
            const totalTasks =
              session.roadmap?.milestones.reduce((acc, m) => acc + m.checklist.length, 0) ?? 0;
            const doneTasks =
              session.roadmap?.milestones.reduce(
                (acc, m) => acc + m.checklist.filter((c) => c.completed).length,
                0
              ) ?? 0;

            return (
              <article
                key={session.id}
                className={`rounded-xl border p-5 transition-colors ${
                  isActive
                    ? 'border-violet-500/50 bg-[#141C34]'
                    : 'border-slate-800 bg-[#0F1629]'
                }`}
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <span className={session.isSampleDemo ? 'text-amber-300' : 'text-violet-300'}>
                        {session.isSampleDemo ? 'Sample Demo' : 'User Analysis'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{session.profileSnapshot.name}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">
                        {new Date(session.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                      {isActive && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-emerald-300 font-medium">Currently Active</span>
                        </>
                      )}
                    </div>

                    <h3 className="font-display text-base font-semibold text-white truncate">
                      {session.title}
                    </h3>

                    <p className="text-xs text-slate-400 font-mono-tabular">
                      Readiness: {session.readinessScore.overallPercentage}% ({session.readinessScore.matchedCount}/{session.readinessScore.totalRequiredCount} skills) · Roadmap:{' '}
                      {session.roadmap
                        ? `${doneTasks}/${totalTasks} tasks done`
                        : 'Not generated yet'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onSelectSession(session.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500 cursor-pointer"
                    >
                      <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      Open Report
                    </button>
                    <button
                      type="button"
                      onClick={() => onDownloadSessionPdf(session)}
                      aria-label={`Download PDF report for ${session.title}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#151E35] px-3 py-2 text-xs font-medium text-slate-200 hover:border-violet-500/50 cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      PDF
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteSession(session.id)}
                      aria-label={`Delete analysis ${session.title}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#151E35] px-3 py-2 text-xs font-medium text-rose-300 hover:border-rose-500/50 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
