import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { EmailItem } from '../types';
import {
  Star,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  Clock,
  Tag,
  CheckSquare,
  RefreshCw,
  SearchX,
  RotateCcw
} from 'lucide-react';

interface EmailListProps {
  emails: EmailItem[];
  selectedEmailId: string | null;
  onSelectEmail: (id: string) => void;
  onToggleStar: (id: string, e: React.MouseEvent) => void;
  selectedIds: string[];
  onToggleSelectId: (id: string, e: React.MouseEvent) => void;
  onSelectAll: (select: boolean) => void;
  onAnalyzeSelected: () => void;
  isAnalyzing: boolean;
  onResetFilters?: () => void;
}

export const EmailList: React.FC<EmailListProps> = ({
  emails,
  selectedEmailId,
  onSelectEmail,
  onToggleStar,
  selectedIds,
  onToggleSelectId,
  onSelectAll,
  onAnalyzeSelected,
  isAnalyzing,
  onResetFilters,
}) => {
  const allSelected = emails.length > 0 && selectedIds.length === emails.length;

  const formatDate = (isoStr: string) => {
    try {
      const date = new Date(isoStr);
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    } catch {
      return isoStr;
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#111111] border-r border-white/5">
      {/* Batch Control Header */}
      <div className="px-4 py-2.5 bg-[#111111] border-b border-white/5 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <input
            type="checkbox"
            checked={allSelected}
            onChange={(e) => onSelectAll(e.target.checked)}
            className="rounded border-white/10 bg-[#1A1A1A] text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5 cursor-pointer"
          />
          <span className="font-medium text-gray-300">{emails.length} Messages</span>
        </div>

        {selectedIds.length > 0 ? (
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-gray-400 font-medium">{selectedIds.length} selected</span>
            <button
              onClick={onAnalyzeSelected}
              disabled={isAnalyzing}
              className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium px-2.5 py-1 rounded-md transition shadow-sm disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`w-3 h-3 ${isAnalyzing ? 'animate-spin' : ''}`} />
              <span>AI Analyze</span>
            </button>
          </div>
        ) : (
          <span className="text-[10px] text-gray-500 hidden sm:inline">Click message to inspect AI breakdown</span>
        )}
      </div>

      {/* List Container */}
      <div className="flex-1 overflow-y-auto divide-y divide-white/5">
        {emails.length === 0 ? (
          <div className="p-8 text-center text-gray-500 text-sm space-y-3">
            <SearchX className="w-8 h-8 text-gray-600 mx-auto" />
            <p className="font-medium text-gray-300">No emails match your filter</p>
            <p className="text-xs text-gray-500 max-w-xs mx-auto">
              Try adjusting your category selection, search terms, or starred filter.
            </p>
            {onResetFilters && (
              <button
                onClick={onResetFilters}
                className="inline-flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1.5 rounded-lg transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset All Filters</span>
              </button>
            )}
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            {emails.map((email) => {
              const isSelected = selectedEmailId === email.id;
              const isChecked = selectedIds.includes(email.id);
              const priority = email.analysis?.priority?.level || 'Medium';
              const isSpam = email.analysis?.security?.isSpamOrPhishing;

              return (
                <motion.div
                  key={email.id}
                  layout
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  onClick={() => onSelectEmail(email.id)}
                  className={`p-3.5 cursor-pointer transition relative group border-b border-white/5 ${
                    isSelected
                      ? 'bg-indigo-500/10 border-l-2 border-indigo-500'
                      : 'hover:bg-white/[0.03] opacity-85 hover:opacity-100'
                  }`}
                >
                  {/* Priority Indicator + Time + Star */}
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2 min-w-0">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => onToggleSelectId(email.id, e as any)}
                        className="rounded border-white/10 bg-[#1A1A1A] text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5 shrink-0 cursor-pointer"
                      />

                      {!email.isRead && (
                        <span className="w-2 h-2 rounded-full bg-indigo-500 shrink-0 shadow-sm shadow-indigo-500/50" title="Unread message" />
                      )}

                      {priority === 'High' ? (
                        <span className="text-[10px] text-red-400 font-bold uppercase tracking-tight flex items-center gap-1 shrink-0">
                          ● High Priority
                        </span>
                      ) : priority === 'Medium' ? (
                        <span className="text-[10px] text-amber-400 font-bold uppercase tracking-tight flex items-center gap-1 shrink-0">
                          ● Medium
                        </span>
                      ) : (
                        <span className="text-[10px] text-gray-500 font-bold uppercase tracking-tight flex items-center gap-1 shrink-0">
                          ● Low
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[10px] text-gray-500">
                        {formatDate(email.timestamp)}
                      </span>
                      <button
                        onClick={(e) => onToggleStar(email.id, e)}
                        className="text-gray-600 hover:text-amber-400 transition p-0.5 rounded cursor-pointer"
                        title={email.isStarred ? "Starred" : "Star message"}
                      >
                        <Star
                          className={`w-3.5 h-3.5 ${
                            email.isStarred ? 'text-amber-400 fill-amber-400' : ''
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Subject & Sender */}
                  <h3 className={`text-xs font-semibold truncate mb-0.5 ${isSelected ? 'text-white' : 'text-gray-200'}`}>
                    {email.subject}
                  </h3>
                  <p className="text-[11px] text-gray-400 truncate mb-1.5">
                    {email.senderName} <span className="text-gray-600">({email.senderEmail})</span>
                  </p>

                  {/* AI Summary TL;DR or Body Snippet */}
                  <p className="text-[11px] text-gray-400 line-clamp-2 leading-relaxed mb-2">
                    {email.analysis?.summary?.tldr ? (
                      <span>
                        <span className="text-indigo-400 font-semibold mr-1">AI TL;DR:</span>
                        {email.analysis.summary.tldr}
                      </span>
                    ) : (
                      email.snippet
                    )}
                  </p>

                  {/* Badges & Categories */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] bg-white/5 text-gray-400 px-1.5 py-0.5 rounded font-mono border border-white/5">
                      #{email.category.toLowerCase()}
                    </span>

                    {isSpam && (
                      <span className="text-[10px] font-semibold bg-red-500/10 text-red-400 border border-red-500/20 px-1.5 py-0.5 rounded flex items-center gap-1">
                        <ShieldAlert className="w-2.5 h-2.5" />
                        Threat
                      </span>
                    )}

                    {email.analysis?.tasksAndDeadlines && email.analysis.tasksAndDeadlines.length > 0 && (
                      <span className="text-[10px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-1.5 py-0.5 rounded flex items-center gap-1">
                        <CheckSquare className="w-2.5 h-2.5" />
                        {email.analysis.tasksAndDeadlines.length} tasks
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};

