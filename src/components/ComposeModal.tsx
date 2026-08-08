import React, { useState } from 'react';
import { X, Sparkles, Send, FileText, AlertTriangle } from 'lucide-react';

interface ComposeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onIngestEmail: (newEmail: {
    senderName: string;
    senderEmail: string;
    subject: string;
    body: string;
    category: 'Work' | 'Finance' | 'Education' | 'Personal' | 'Marketing' | 'Security';
  }) => void;
  isAnalyzing: boolean;
}

export const ComposeModal: React.FC<ComposeModalProps> = ({
  isOpen,
  onClose,
  onIngestEmail,
  isAnalyzing,
}) => {
  const [senderName, setSenderName] = useState<string>('Alex Mercer');
  const [senderEmail, setSenderEmail] = useState<string>('alex.mercer@innovate-tech.io');
  const [subject, setSubject] = useState<string>('URGENT: Q3 Client Presentation Feedback & Contract Sign-off Needed');
  const [category, setCategory] = useState<'Work' | 'Finance' | 'Education' | 'Personal' | 'Marketing' | 'Security'>('Work');
  const [body, setBody] = useState<string>(
    `Hi Team,\n\nI reviewed the Q3 client deck for the Acme pitch. We need to revise slides 12-15 to highlight our new compliance features before tomorrow's 10:00 AM EST executive presentation.\n\nAlso, please ensure the NDA contract is signed by 5:00 PM today so we can share the beta API documentation.\n\nThanks,\nAlex`
  );

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !body.trim()) return;

    onIngestEmail({
      senderName: senderName.trim() || 'Unknown Sender',
      senderEmail: senderEmail.trim() || 'unknown@domain.com',
      subject: subject.trim(),
      body: body.trim(),
      category,
    });
  };

  const handleLoadPreset = (type: 'outage' | 'phishing' | 'internship') => {
    if (type === 'outage') {
      setSenderName('DevOps Lead');
      setSenderEmail('devops-alerts@cloudscale.net');
      setSubject('CRITICAL SLA INCIDENT: Primary Database Connection Pool Exhausted');
      setCategory('Work');
      setBody(
        `HIGH URGENCY ALERT:\n\nAt 04:15 UTC, DB node db-primary-01 reached 100% connection capacity. Customer API requests are timing out with 500 errors.\n\nImmediate Action required:\n1. Restart pool proxies on US-East-1 by 05:00 UTC.\n2. Dispatch status update to status.cloudscale.net by 05:30 UTC.\n\nEmergency war room link: https://meet.cloudscale.net/warroom`
      );
    } else if (type === 'phishing') {
      setSenderName('Payroll Verification Desk');
      setSenderEmail('direct-deposit@payroll-auth-portal-acme.net');
      setSubject('ACTION REQUIRED: Mandatory Direct Deposit Banking Info Update');
      setCategory('Security');
      setBody(
        `Dear Employee,\n\nDue to annual tax compliance updates, your direct deposit salary payment for this Friday is currently HELD.\n\nTo avoid delay in receiving your paycheck, you MUST verify your online banking credentials immediately via our secure link:\nhttp://payroll-auth-portal-acme.net/verify?id=99283\n\nIf not updated within 3 hours, your salary will be deferred for 30 days.\n\nPayroll Services`
      );
    } else if (type === 'internship') {
      setSenderName('Dr. Alan Grant');
      setSenderEmail('a.grant@palaeo-lab.edu');
      setSubject('Research Assistantship Offer & Lab Equipment Training Schedule');
      setCategory('Education');
      setBody(
        `Dear Student,\n\nWe are excited to offer you the Summer Research Assistantship in Paleontology Computing!\n\nPlease complete the following by Monday, Aug 17th:\n1. Sign and return the attached lab code of conduct.\n2. Confirm attendance for the Safety Orientation on Tuesday at 2:00 PM in Room 204.\n\nBest regards,\nDr. Alan Grant`
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#0F0F0F] border border-white/10 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden text-gray-200 flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between bg-[#111111]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Ingest Custom Email for AI Analysis</h3>
              <p className="text-[11px] text-gray-500">Paste any message or select a test scenario to test Gemini AI reasoning</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition p-1 rounded-lg hover:bg-white/5 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 overflow-y-auto flex-1">
          {/* Preset Buttons */}
          <div>
            <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block mb-1.5">
              Quick Test Scenarios
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleLoadPreset('outage')}
                className="text-xs font-medium bg-amber-500/10 text-amber-300 border border-amber-500/20 px-2.5 py-1 rounded-md hover:bg-amber-500/20 transition cursor-pointer"
              >
                ⚡ Critical SLA Outage
              </button>
              <button
                type="button"
                onClick={() => handleLoadPreset('phishing')}
                className="text-xs font-medium bg-rose-500/10 text-rose-300 border border-rose-500/20 px-2.5 py-1 rounded-md hover:bg-rose-500/20 transition cursor-pointer"
              >
                🚨 Phishing Scam Attempt
              </button>
              <button
                type="button"
                onClick={() => handleLoadPreset('internship')}
                className="text-xs font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-2.5 py-1 rounded-md hover:bg-indigo-500/20 transition cursor-pointer"
              >
                🎓 Academic Research Offer
              </button>
            </div>
          </div>

          {/* Sender Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-400 block mb-1">Sender Name</label>
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="e.g. Sarah Jenkins"
                className="w-full bg-[#151515] border border-white/5 rounded-xl text-xs text-white px-3 py-2 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-gray-400 block mb-1">Sender Email</label>
              <input
                type="text"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="e.g. s.jenkins@apextech.io"
                className="w-full bg-[#151515] border border-white/5 rounded-xl text-xs text-white px-3 py-2 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Subject & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="text-xs font-medium text-gray-400 block mb-1">Subject</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
                placeholder="e.g. URGENT: Production Server Failure"
                className="w-full bg-[#151515] border border-white/5 rounded-xl text-xs text-white px-3 py-2 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-gray-400 block mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full bg-[#151515] border border-white/5 rounded-xl text-xs text-white px-3 py-2 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
              >
                <option value="Work">Work</option>
                <option value="Finance">Finance</option>
                <option value="Education">Education</option>
                <option value="Personal">Personal</option>
                <option value="Marketing">Marketing</option>
                <option value="Security">Security</option>
              </select>
            </div>
          </div>

          {/* Email Body */}
          <div>
            <label className="text-xs font-medium text-gray-400 block mb-1">Email Body Content</label>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              required
              rows={6}
              placeholder="Paste the full email text here..."
              className="w-full bg-[#151515] border border-white/5 rounded-xl text-xs text-white p-3 focus:ring-1 focus:ring-indigo-500 focus:outline-none leading-relaxed font-mono"
            />
          </div>

          {/* Footer Submit */}
          <div className="pt-2 flex items-center justify-end gap-2 border-t border-white/5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-gray-400 hover:text-white transition cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isAnalyzing}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2 rounded-lg transition shadow-md shadow-indigo-600/20 flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isAnalyzing ? 'Analyzing with Gemini...' : 'Analyze & Ingest Email'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
