import React, { useState } from 'react';
import { EmailItem } from '../types';
import { Clock, Mail, Bell, CheckCircle, RotateCcw, Calendar, Sparkles } from 'lucide-react';

interface FollowUpCenterProps {
  emails: EmailItem[];
  onSelectEmail: (emailId: string) => void;
}

export const FollowUpCenter: React.FC<FollowUpCenterProps> = ({
  emails,
  onSelectEmail,
}) => {
  // Extract all follow-up recommendations
  const followUps = emails
    .filter((e) => e.analysis?.followUpReminder?.recommended)
    .map((e) => ({
      id: `fu-${e.id}`,
      emailId: e.id,
      emailSubject: e.subject,
      senderName: e.senderName,
      timeframe: e.analysis!.followUpReminder.timeframe,
      suggestedDate: e.analysis!.followUpReminder.suggestedDate,
      reason: e.analysis!.followUpReminder.reason,
    }));

  return (
    <div className="p-6 bg-[#0F0F0F] text-gray-300 min-h-full overflow-y-auto space-y-6">
      <div className="border-b border-white/5 pb-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Clock className="w-5 h-5 text-blue-400" />
          <span>AI-Powered Follow-up Reminders</span>
        </h2>
        <p className="text-xs text-gray-500 mt-1">
          Intelligent automated reminders suggesting when to re-engage on unanswered or pending threads.
        </p>
      </div>

      <div className="space-y-3">
        {followUps.length === 0 ? (
          <div className="p-12 text-center bg-white/5 border border-white/5 rounded-2xl space-y-2">
            <Sparkles className="w-8 h-8 text-gray-600 mx-auto" />
            <p className="text-sm font-semibold text-gray-300">No follow-ups recommended</p>
            <p className="text-xs text-gray-500">All email threads are actively completed or closed.</p>
          </div>
        ) : (
          followUps.map((fu) => (
            <div
              key={fu.id}
              className="bg-white/5 border border-white/5 hover:border-white/10 p-5 rounded-2xl transition space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center font-bold text-xs">
                    <Bell className="w-4 h-4" />
                  </span>
                  <div>
                    <h3 className="text-xs font-bold text-white">{fu.emailSubject}</h3>
                    <p className="text-[11px] text-gray-500">From {fu.senderName}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <span className="text-xs font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20 px-3 py-1 rounded-full">
                    ⏱️ {fu.timeframe}
                  </span>
                  <button
                    onClick={() => onSelectEmail(fu.emailId)}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium px-3 py-1 rounded-md transition flex items-center gap-1 shadow-sm cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>View Email</span>
                  </button>
                </div>
              </div>

              <div className="bg-[#151515] p-3.5 rounded-xl border border-white/5 text-xs text-gray-300 space-y-1">
                <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider block">
                  AI Recommendation Rationale
                </span>
                <p className="leading-relaxed">{fu.reason}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
