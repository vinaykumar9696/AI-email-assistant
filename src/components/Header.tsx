import React from 'react';
import { Mail, Sparkles, Plus, Search, ShieldAlert, CheckSquare, Zap, RefreshCw, Menu, X } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onOpenCompose: () => void;
  highPriorityCount: number;
  spamCount: number;
  pendingTasksCount: number;
  isAnalyzingAll: boolean;
  onAnalyzeAll: () => void;
  totalEmailsCount: number;
  isMobileSidebarOpen?: boolean;
  setIsMobileSidebarOpen?: (open: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  setSearchQuery,
  onOpenCompose,
  highPriorityCount,
  spamCount,
  pendingTasksCount,
  isAnalyzingAll,
  onAnalyzeAll,
  totalEmailsCount,
  isMobileSidebarOpen = false,
  setIsMobileSidebarOpen,
}) => {
  return (
    <header className="bg-[#0F0F0F] border-b border-white/5 text-gray-300 sticky top-0 z-30 px-4 py-3 shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Brand Title + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between">
          <div className="flex items-center gap-2.5">
            {setIsMobileSidebarOpen && (
              <button
                onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
                className="lg:hidden text-gray-400 hover:text-white p-1.5 rounded-lg hover:bg-white/5 transition cursor-pointer"
                aria-label="Toggle Navigation"
              >
                {isMobileSidebarOpen ? <X className="w-5 h-5 text-indigo-400" /> : <Menu className="w-5 h-5" />}
              </button>
            )}

            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold shadow-sm shrink-0">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-semibold tracking-tight text-white">AI Email Assistant</h1>
                <span className="text-[10px] font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Gemini 2.5
                </span>
              </div>
              <p className="text-[11px] text-gray-500 hidden sm:block">Smart Summaries • Priority • Tasks • Phishing Audit</p>
            </div>
          </div>

          <button
            onClick={onOpenCompose}
            className="md:hidden flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Ingest</span>
          </button>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72 lg:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search smart inbox..."
            className="w-full bg-[#1A1A1A] border border-white/5 rounded-lg text-xs text-gray-200 pl-9 pr-7 py-2 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition placeholder:text-gray-600"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-white bg-white/10 hover:bg-white/20 rounded-full w-4 h-4 flex items-center justify-center transition cursor-pointer"
            >
              ×
            </button>
          )}
        </div>

        {/* Quick Stats & Action Buttons */}
        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          <div className="flex items-center gap-2 text-xs bg-white/5 border border-white/5 rounded-lg px-3 py-1.5 whitespace-nowrap">
            <span className="flex items-center gap-1 text-red-400 font-semibold">
              <Zap className="w-3.5 h-3.5" />
              {highPriorityCount} Urgent
            </span>
            <span className="text-gray-700">•</span>
            <span className="flex items-center gap-1 text-emerald-400 font-medium">
              <CheckSquare className="w-3.5 h-3.5" />
              {pendingTasksCount} Tasks
            </span>
            {spamCount > 0 && (
              <>
                <span className="text-gray-700">•</span>
                <span className="flex items-center gap-1 text-rose-400 font-medium">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  {spamCount} Threats
                </span>
              </>
            )}
          </div>

          <button
            onClick={onAnalyzeAll}
            disabled={isAnalyzingAll || totalEmailsCount === 0}
            className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white text-xs font-medium px-3 py-1.5 rounded-lg transition whitespace-nowrap disabled:opacity-50 cursor-pointer"
            title="Run Gemini AI Deep Analysis across all inbox messages"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-indigo-400 ${isAnalyzingAll ? 'animate-spin' : ''}`} />
            <span>{isAnalyzingAll ? 'Analyzing...' : 'Re-Analyze All'}</span>
          </button>

          <button
            onClick={onOpenCompose}
            className="hidden md:flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium px-3.5 py-1.5 rounded-lg transition shadow-sm whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Ingest Email</span>
          </button>
        </div>
      </div>
    </header>
  );
};

