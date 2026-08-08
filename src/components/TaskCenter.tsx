import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { EmailItem } from '../types';
import { CheckSquare, AlertTriangle, Clock, Mail, CheckCircle2, Sparkles } from 'lucide-react';

interface TaskCenterProps {
  emails: EmailItem[];
  onToggleTask: (emailId: string, taskId: string) => void;
  onSelectEmail: (emailId: string) => void;
}

export const TaskCenter: React.FC<TaskCenterProps> = ({
  emails,
  onToggleTask,
  onSelectEmail,
}) => {
  const [filterUrgency, setFilterUrgency] = useState<string>('All');
  const [showCompleted, setShowCompleted] = useState<boolean>(true);

  // Flatten tasks from all emails
  const allTasks = emails.flatMap((email) => {
    const tasks = email.analysis?.tasksAndDeadlines || [];
    return tasks.map((task) => ({
      ...task,
      emailId: email.id,
      emailSubject: email.subject,
      senderName: email.senderName,
    }));
  });

  const filteredTasks = allTasks.filter((t) => {
    if (!showCompleted && t.completed) return false;
    if (filterUrgency !== 'All' && t.urgency !== filterUrgency) return false;
    return true;
  });

  const completedCount = allTasks.filter((t) => t.completed).length;

  return (
    <div className="p-6 bg-[#0F0F0F] text-gray-300 min-h-full overflow-y-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-4">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-indigo-400" />
            <span>AI Task & Deadline Command Center</span>
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Action items automatically extracted from incoming emails using Gemini AI.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white/5 border border-white/5 px-3 py-1.5 rounded-lg text-xs font-semibold text-gray-300">
          <span className="text-indigo-400">{completedCount}</span> / <span>{allTasks.length} Completed</span>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white/5 border border-white/5 p-3.5 rounded-2xl">
        <div className="flex items-center gap-2 text-xs font-medium text-gray-400">
          <span>Filter Urgency:</span>
          {['All', 'High', 'Medium', 'Low'].map((u) => (
            <button
              key={u}
              onClick={() => setFilterUrgency(u)}
              className={`px-2.5 py-1 rounded-md border text-xs transition cursor-pointer ${
                filterUrgency === u
                  ? 'bg-indigo-600 text-white border-indigo-500 shadow-xs'
                  : 'bg-[#1A1A1A] text-gray-400 border-white/5 hover:text-gray-200'
              }`}
            >
              {u}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 text-xs text-gray-400 cursor-pointer">
          <input
            type="checkbox"
            checked={showCompleted}
            onChange={(e) => setShowCompleted(e.target.checked)}
            className="rounded border-white/10 bg-[#1A1A1A] text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5"
          />
          <span>Show Completed Tasks</span>
        </label>
      </div>

      {/* Task List */}
      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
          <div className="p-12 text-center bg-white/5 border border-white/5 rounded-2xl space-y-2">
            <Sparkles className="w-8 h-8 text-indigo-400/50 mx-auto" />
            <p className="text-sm font-semibold text-gray-300">No matching tasks found</p>
            <p className="text-xs text-gray-500">All action items are clear or hidden by filters.</p>
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            {filteredTasks.map((task) => (
              <motion.div
                key={task.id}
                layout
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className={`p-4 rounded-2xl border transition flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  task.completed
                    ? 'bg-[#151515]/50 border-white/5 opacity-50'
                    : 'bg-white/5 border border-white/5 hover:border-indigo-500/30'
                }`}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggleTask(task.emailId, task.id)}
                    className="mt-0.5 rounded border-white/10 bg-[#1A1A1A] text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5 shrink-0 cursor-pointer"
                  />
                  <div className="space-y-1">
                    <h3 className={`text-xs font-bold ${task.completed ? 'line-through text-gray-500' : 'text-white'}`}>{task.title}</h3>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-gray-400">
                      {task.dueDate && <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-indigo-400" /> Due: {task.dueDate}</span>}
                      {task.assignee && <span>• Assignee: {task.assignee}</span>}
                    </div>
                  </div>
                </div>

                {/* Email Source Badge & Action */}
                <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                  <button
                    onClick={() => onSelectEmail(task.emailId)}
                    className="flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-md transition cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span className="truncate max-w-[150px]">{task.emailSubject}</span>
                  </button>

                  <span
                    className={`text-[10px] font-semibold px-2.5 py-1 rounded-full ${
                      task.urgency === 'High'
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        : 'bg-[#1A1A1A] text-gray-400 border border-white/5'
                    }`}
                  >
                    {task.urgency}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};

