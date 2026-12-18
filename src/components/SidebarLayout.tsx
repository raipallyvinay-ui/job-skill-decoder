import { useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Download,
  FileSearch,
  Gauge,
  History,
  LayoutDashboard,
  Layers,
  Menu,
  MessageSquare,
  UserCheck,
  X,
} from 'lucide-react';
import type { PageId, StudentProfile } from '../types/career';

interface SidebarLayoutProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  profile: StudentProfile;
  isSampleDemo: boolean;
  hasActiveAnalysis: boolean;
  onDownloadPdf: () => void;
  onSwitchToOwnProfile: () => void;
  children: ReactNode;
}

const NAV_ITEMS: Array<{
  id: PageId;
  label: string;
  icon: typeof LayoutDashboard;
}> = [
  { id: 'dashboard', label: 'Student Dashboard', icon: LayoutDashboard },
  { id: 'profile', label: 'Student Profile', icon: UserCheck },
  { id: 'analyzer', label: 'Job Analyzer', icon: FileSearch },
  { id: 'skill-gap', label: 'Skill Gap Analysis', icon: Layers },
  { id: 'readiness', label: 'Career Readiness', icon: Gauge },
  { id: 'roadmap', label: 'Learning Roadmap', icon: BookOpen },
  { id: 'interview', label: 'AI Mock Interview', icon: MessageSquare },
  { id: 'history', label: 'Analysis History', icon: History },
];

export default function SidebarLayout({
  activePage,
  onNavigate,
  profile,
  isSampleDemo,
  hasActiveAnalysis,
  onDownloadPdf,
  onSwitchToOwnProfile,
  children,
}: SidebarLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeItem = NAV_ITEMS.find((n) => n.id === activePage);

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#080C17] text-slate-100 flex">
      {/* Desktop Sidebar */}
      <aside className="no-print hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-slate-800/80 bg-[#0B1020]">
        <div className="flex items-center justify-between px-5 py-5 border-b border-slate-800/80">
          <button
            type="button"
            onClick={() => onNavigate('landing')}
            className="font-display text-lg font-bold tracking-tight text-white hover:text-violet-300 transition-colors text-left cursor-pointer whitespace-nowrap"
          >
            CareerDecode AI
          </button>
        </div>

        <nav aria-label="Workspace navigation" className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer text-left ${
                  isActive
                    ? 'bg-violet-600/20 text-violet-200 border border-violet-500/30'
                    : 'text-slate-300 hover:bg-slate-800/60 hover:text-white border border-transparent'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-violet-300' : 'text-slate-400'
                  }`}
                  aria-hidden="true"
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-800/80 p-4 space-y-3">
          <div className="text-xs text-slate-400">
            <p className="font-medium text-slate-200 truncate">
              {profile.name || 'New Student'}
            </p>
            <p className="truncate mt-0.5">
              {isSampleDemo ? 'Sample Demo Mode' : profile.degree || 'Personal Workspace'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('landing')}
            className="w-full inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0F1629] px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:border-slate-600 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Landing Page
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="no-print fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex w-72 max-w-[85vw] flex-col bg-[#0B1020] border-r border-slate-800">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
              <span className="font-display text-lg font-bold text-white">
                CareerDecode AI
              </span>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-2 text-slate-300 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile workspace navigation" className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors cursor-pointer text-left ${
                      isActive
                        ? 'bg-violet-600/20 text-violet-200 border border-violet-500/30'
                        : 'text-slate-300 hover:bg-slate-800/60 hover:text-white border border-transparent'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
            <div className="border-t border-slate-800 p-4">
              <button
                type="button"
                onClick={() => handleNavClick('landing')}
                className="w-full inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0F1629] px-3 py-2.5 text-sm font-medium text-slate-200 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Landing Page
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <header className="no-print sticky top-0 z-20 border-b border-slate-800/80 bg-[#080C17]/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-8 py-3.5">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                aria-label="Open navigation menu"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden rounded-lg p-2 text-slate-300 hover:bg-slate-800 hover:text-white cursor-pointer shrink-0"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
              <div className="min-w-0">
                <p className="text-xs text-slate-400 truncate">
                  Workspace / {activeItem?.label || 'Dashboard'}
                </p>
                <h1 className="font-display text-base sm:text-lg font-semibold text-white truncate">
                  {activeItem?.label || 'Student Dashboard'}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {hasActiveAnalysis ? (
                <button
                  type="button"
                  onClick={onDownloadPdf}
                  className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-violet-500 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Export PDF</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate('analyzer')}
                  className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-violet-500 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <FileSearch className="h-4 w-4" aria-hidden="true" />
                  <span>Analyze Job</span>
                </button>
              )}
            </div>
          </div>
        </header>

        {isSampleDemo && (
          <div className="no-print border-b border-amber-500/20 bg-amber-500/10">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 sm:px-8 py-2.5 text-xs sm:text-sm text-amber-200">
              <p>
                <strong>Sample Demonstration Mode:</strong> Viewing sample student data for{' '}
                <span className="font-semibold">Alex</span> (B.Tech CS, Third Year). Distinct
                from personal user records.
              </p>
              <button
                type="button"
                onClick={onSwitchToOwnProfile}
                className="font-semibold text-amber-100 underline underline-offset-4 hover:text-white cursor-pointer whitespace-nowrap"
              >
                Create My Own Profile
              </button>
            </div>
          </div>
        )}

        <main className="no-print flex-1 mx-auto w-full max-w-6xl px-4 sm:px-8 py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
