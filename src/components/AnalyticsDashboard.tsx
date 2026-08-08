import React from 'react';
import { EmailItem } from '../types';
import {
  BarChart3,
  TrendingUp,
  Clock,
  ShieldAlert,
  Zap,
  CheckSquare,
  Sparkles,
  PieChart
} from 'lucide-react';

interface AnalyticsDashboardProps {
  emails: EmailItem[];
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ emails }) => {
  const totalCount = emails.length;
  const analyzedCount = emails.filter((e) => e.analysis).length;
  const highPriorityCount = emails.filter((e) => e.analysis?.priority?.level === 'High').length;
  const mediumPriorityCount = emails.filter((e) => e.analysis?.priority?.level === 'Medium').length;
  const lowPriorityCount = emails.filter((e) => e.analysis?.priority?.level === 'Low').length;

  const spamCount = emails.filter((e) => e.analysis?.security?.isSpamOrPhishing).length;

  const totalTasks = emails.reduce((acc, e) => acc + (e.analysis?.tasksAndDeadlines?.length || 0), 0);
  const completedTasks = emails.reduce(
    (acc, e) => acc + (e.analysis?.tasksAndDeadlines?.filter((t) => t.completed).length || 0),
    0
  );

  // Time saved estimate: ~12 minutes reading and summarizing per email
  const timeSavedMinutes = analyzedCount * 12;
  const timeSavedHours = (timeSavedMinutes / 60).toFixed(1);

  return (
    <div className="p-6 bg-[#0F0F0F] text-gray-300 min-h-full overflow-y-auto space-y-6">
      <div className="border-b border-white/5 pb-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-emerald-400" />
          <span>AI Email Productivity & Inbox Intelligence</span>
        </h2>
        <p className="text-xs text-gray-500 mt-1">
          Real-time metrics on time saved, risk protection, priority distribution, and task completion.
        </p>
      </div>

      {/* Top Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white/5 border border-white/5 p-5 rounded-2xl space-y-2 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400">Time Saved</span>
            <span className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
              <Clock className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-black text-white">{timeSavedHours} Hours</p>
          <p className="text-[11px] text-emerald-400 font-medium">
            ~12 mins saved per AI email analysis
          </p>
        </div>

        <div className="bg-white/5 border border-white/5 p-5 rounded-2xl space-y-2 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400">High Priority Ratio</span>
            <span className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold">
              <Zap className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-black text-white">
            {totalCount ? Math.round((highPriorityCount / totalCount) * 100) : 0}%
          </p>
          <p className="text-[11px] text-amber-400 font-medium">
            {highPriorityCount} urgent items flagged
          </p>
        </div>

        <div className="bg-white/5 border border-white/5 p-5 rounded-2xl space-y-2 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400">Phishing Threats Blocked</span>
            <span className="w-8 h-8 rounded-lg bg-rose-500/10 text-rose-400 flex items-center justify-center font-bold">
              <ShieldAlert className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-black text-white">{spamCount}</p>
          <p className="text-[11px] text-rose-400 font-medium">
            Automated credential & wire risk audit
          </p>
        </div>

        <div className="bg-white/5 border border-white/5 p-5 rounded-2xl space-y-2 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400">Action Items Resolved</span>
            <span className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold">
              <CheckSquare className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-black text-white">
            {completedTasks} / {totalTasks}
          </p>
          <p className="text-[11px] text-indigo-400 font-medium">
            {totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0}% task completion rate
          </p>
        </div>
      </div>

      {/* Breakdown Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Priority Breakdown */}
        <div className="bg-white/5 border border-white/5 p-5 rounded-2xl space-y-4">
          <h3 className="text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2">
            <PieChart className="w-4 h-4 text-amber-400" />
            <span>Priority Level Distribution</span>
          </h3>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs text-gray-300 mb-1 font-medium">
                <span>High Priority (Urgent)</span>
                <span className="text-amber-400 font-bold">{highPriorityCount}</span>
              </div>
              <div className="w-full bg-[#1A1A1A] h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-amber-500 h-full transition-all duration-500"
                  style={{ width: `${totalCount ? (highPriorityCount / totalCount) * 100 : 0}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs text-gray-300 mb-1 font-medium">
                <span>Medium Priority</span>
                <span className="text-blue-400 font-bold">{mediumPriorityCount}</span>
              </div>
              <div className="w-full bg-[#1A1A1A] h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-blue-500 h-full transition-all duration-500"
                  style={{ width: `${totalCount ? (mediumPriorityCount / totalCount) * 100 : 0}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs text-gray-300 mb-1 font-medium">
                <span>Low Priority</span>
                <span className="text-gray-400 font-bold">{lowPriorityCount}</span>
              </div>
              <div className="w-full bg-[#1A1A1A] h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-gray-500 h-full transition-all duration-500"
                  style={{ width: `${totalCount ? (lowPriorityCount / totalCount) * 100 : 0}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* AI Processing Coverage */}
        <div className="bg-white/5 border border-white/5 p-5 rounded-2xl space-y-4">
          <h3 className="text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>AI Deep Analysis Coverage</span>
          </h3>

          <div className="flex items-center gap-4 bg-[#151515] p-4 rounded-xl border border-white/5">
            <div className="w-16 h-16 rounded-full border-4 border-indigo-500 flex items-center justify-center font-extrabold text-lg text-white">
              {totalCount ? Math.round((analyzedCount / totalCount) * 100) : 0}%
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Analyzed by Gemini 2.5 Flash</h4>
              <p className="text-[11px] text-gray-400 mt-0.5">
                {analyzedCount} of {totalCount} total messages in your inbox have passed through full AI natural language reasoning.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
