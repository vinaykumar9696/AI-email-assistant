import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { EmailItem, EmailTask } from '../types';
import {
  Sparkles,
  AlertTriangle,
  ShieldAlert,
  ShieldCheck,
  CheckSquare,
  Calendar,
  Clock,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Copy,
  Check,
  Send,
  RefreshCw,
  Globe,
  FileText,
  Smile,
  Zap,
  User,
  Plus,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  Wand2,
  CheckCircle2,
  ArrowRight,
  CornerDownLeft
} from 'lucide-react';

interface EmailDetailViewProps {
  email: EmailItem;
  onAnalyzeEmail: (id: string) => void;
  isAnalyzing: boolean;
  onToggleTask: (emailId: string, taskId: string) => void;
  onAddTask: (emailId: string, task: Omit<EmailTask, 'id' | 'completed'>) => void;
  onUpdateAnalysis: (emailId: string, updatedAnalysis: any) => void;
}

export const EmailDetailView: React.FC<EmailDetailViewProps> = ({
  email,
  onAnalyzeEmail,
  isAnalyzing,
  onToggleTask,
  onAddTask,
  onUpdateAnalysis,
}) => {
  const [activeTab, setActiveTab] = useState<'summary' | 'replies' | 'tasks' | 'security' | 'original'>('summary');
  
  // Custom Reply State
  const [selectedReplyContent, setSelectedReplyContent] = useState<string>('');
  const [replyTone, setReplyTone] = useState<string>('Professional');
  const [replyLength, setReplyLength] = useState<string>('Concise');
  const [customInstructions, setCustomInstructions] = useState<string>('');
  const [isGeneratingCustomReply, setIsGeneratingCustomReply] = useState<boolean>(false);
  const [copiedReply, setCopiedReply] = useState<boolean>(false);

  // Send & Undo State
  const [isSendingReply, setIsSendingReply] = useState<boolean>(false);
  const [sentSuccess, setSentSuccess] = useState<boolean>(false);
  const [sentTimestamp, setSentTimestamp] = useState<string | null>(null);

  // Voice TTS State
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [speechRate, setSpeechRate] = useState<number>(1);

  // New Task Input
  const [newTaskTitle, setNewTaskTitle] = useState<string>('');
  const [newTaskDueDate, setNewTaskDueDate] = useState<string>('');

  // Translation Toggle
  const [showTranslation, setShowTranslation] = useState<boolean>(false);

  // Stop TTS when changing emails
  useEffect(() => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
    }
  }, [email.id]);

  const analysis = email.analysis;

  // Function to speak summary aloud using Web Speech API
  const handleToggleVoiceSummary = () => {
    if (!('speechSynthesis' in window)) {
      alert('Text-to-speech is not supported in this browser.');
      return;
    }

    if (isPlayingAudio) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
      return;
    }

    const textToSpeak = analysis?.summary
      ? `Email summary. ${analysis.summary.tldr}. Key points: ${analysis.summary.keyPoints.join('. ')}`
      : `Email from ${email.senderName}. Subject: ${email.subject}. ${email.snippet}`;

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.rate = speechRate;
    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    setIsPlayingAudio(true);
  };

  // Generate Custom Reply API Call
  const handleGenerateCustomReply = async () => {
    try {
      setIsGeneratingCustomReply(true);
      const res = await fetch('/api/generate-custom-reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: email.subject,
          body: email.body,
          senderName: email.senderName,
          tone: replyTone,
          length: replyLength,
          customInstructions,
          targetLanguage: analysis?.language?.isEnglish ? 'English' : analysis?.language?.detectedLanguage,
        }),
      });

      const data = await res.json();
      if (data.success && data.replyText) {
        setSelectedReplyContent(data.replyText);
      } else {
        alert(data.error || 'Failed to generate custom reply.');
      }
    } catch (err: any) {
      console.error(err);
      alert('Error connecting to AI reply generator.');
    } finally {
      setIsGeneratingCustomReply(false);
    }
  };

  const handleCopyReply = () => {
    if (!selectedReplyContent) return;
    navigator.clipboard.writeText(selectedReplyContent);
    setCopiedReply(true);
    setTimeout(() => setCopiedReply(false), 2000);
  };

  const handleSelectSmartReply = (content: string, tone: string) => {
    setSelectedReplyContent(content);
    setReplyTone(tone);
    setActiveTab('replies');
  };

  const handleSendReply = () => {
    if (!selectedReplyContent.trim()) return;
    setIsSendingReply(true);
    setTimeout(() => {
      setIsSendingReply(false);
      setSentSuccess(true);
      setSentTimestamp(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 1200);
  };

  const handleQuickTransform = (type: 'shorter' | 'formal' | 'thanks') => {
    if (!selectedReplyContent) return;
    if (type === 'shorter') {
      const sentences = selectedReplyContent.split('. ').filter(Boolean);
      setSelectedReplyContent(sentences.slice(0, 2).join('. ') + (sentences.length > 2 ? '.' : ''));
    } else if (type === 'formal') {
      setSelectedReplyContent(
        `Dear ${email.senderName},\n\nThank you for reaching out regarding "${email.subject}".\n\n${selectedReplyContent}\n\nSincerely,\n[Your Name]`
      );
    } else if (type === 'thanks') {
      setSelectedReplyContent(`${selectedReplyContent}\n\nThank you for your prompt attention and assistance!`);
    }
  };

  const handleAddNewTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    onAddTask(email.id, {
      title: newTaskTitle.trim(),
      assignee: 'Me',
      dueDate: newTaskDueDate || 'Today',
      urgency: 'Medium',
    });

    setNewTaskTitle('');
    setNewTaskDueDate('');
  };

  // Google Calendar Link Helper
  const createGoogleCalendarUrl = (eventTitle: string, dateStr?: string, timeStr?: string) => {
    const titleParam = encodeURIComponent(`[Email Follow-up] ${eventTitle}`);
    const detailsParam = encodeURIComponent(`From email: ${email.subject}\nSender: ${email.senderName}`);
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${titleParam}&details=${detailsParam}`;
  };

  return (
    <div className="flex flex-col h-full bg-[#0F0F0F] text-gray-300 overflow-y-auto">
      {/* Top Banner & Title */}
      <div className="p-5 bg-[#111111] border-b border-white/5 space-y-3 shrink-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="font-semibold text-gray-300">{email.senderName}</span>
            <span>&lt;{email.senderEmail}&gt;</span>
            <span>•</span>
            <span>{new Date(email.timestamp).toLocaleString()}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onAnalyzeEmail(email.id)}
              disabled={isAnalyzing}
              className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-1.5 rounded-md shadow-sm transition disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isAnalyzing ? 'animate-spin' : ''}`} />
              <span>{isAnalyzing ? 'Analyzing...' : 'Re-Analyze with AI'}</span>
            </button>
          </div>
        </div>

        <h2 className="text-lg font-bold text-white tracking-tight">{email.subject}</h2>

        {/* High-level Status Badges */}
        {analysis && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {/* Priority */}
            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5 ${
                analysis.priority.level === 'High'
                  ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                  : analysis.priority.level === 'Medium'
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  : 'bg-white/5 text-gray-400 border border-white/5'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>{analysis.priority.level} Priority ({analysis.priority.urgencyScore}/100)</span>
            </span>

            {/* Security */}
            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5 ${
                analysis.security.riskLevel === 'Dangerous'
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                  : analysis.security.riskLevel === 'Suspicious'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
              }`}
            >
              {analysis.security.isSpamOrPhishing ? (
                <ShieldAlert className="w-3.5 h-3.5" />
              ) : (
                <ShieldCheck className="w-3.5 h-3.5" />
              )}
              <span>
                {analysis.security.riskLevel === 'Safe' ? 'Security Audit Passed' : `Security Risk: ${analysis.security.riskLevel}`}
              </span>
            </span>

            {/* Sentiment */}
            <span className="text-xs font-medium bg-purple-500/10 text-purple-300 border border-purple-500/20 px-2.5 py-1 rounded-full flex items-center gap-1">
              <Smile className="w-3.5 h-3.5" />
              <span>Tone: {analysis.sentiment.emotionalTone}</span>
            </span>

            {/* Language */}
            {!analysis.language.isEnglish && (
              <button
                onClick={() => setShowTranslation(!showTranslation)}
                className="text-xs bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-2.5 py-1 rounded-full flex items-center gap-1 hover:bg-indigo-500/20 transition cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Lang: {analysis.language.detectedLanguage} ({showTranslation ? 'Hide English' : 'Show English'})</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Navigation Tabs */}
      <div className="bg-[#111111] border-b border-white/5 px-5 flex items-center gap-2 overflow-x-auto shrink-0">
        <button
          onClick={() => setActiveTab('summary')}
          className={`px-3 py-2.5 text-xs font-semibold border-b-2 transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
            activeTab === 'summary'
              ? 'border-indigo-500 text-indigo-400'
              : 'border-transparent text-gray-500 hover:text-gray-300'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI Executive Summary</span>
        </button>

        <button
          onClick={() => setActiveTab('replies')}
          className={`px-3 py-2.5 text-xs font-semibold border-b-2 transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
            activeTab === 'replies'
              ? 'border-indigo-500 text-indigo-400'
              : 'border-transparent text-gray-500 hover:text-gray-300'
          }`}
        >
          <Send className="w-3.5 h-3.5" />
          <span>Smart Replies ({analysis?.smartReplies?.length || 0})</span>
        </button>

        <button
          onClick={() => setActiveTab('tasks')}
          className={`px-3 py-2.5 text-xs font-semibold border-b-2 transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
            activeTab === 'tasks'
              ? 'border-indigo-500 text-indigo-400'
              : 'border-transparent text-gray-500 hover:text-gray-300'
          }`}
        >
          <CheckSquare className="w-3.5 h-3.5" />
          <span>Tasks & Meetings ({analysis?.tasksAndDeadlines?.length || 0})</span>
        </button>

        <button
          onClick={() => setActiveTab('security')}
          className={`px-3 py-2.5 text-xs font-semibold border-b-2 transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
            activeTab === 'security'
              ? 'border-indigo-500 text-indigo-400'
              : 'border-transparent text-gray-500 hover:text-gray-300'
          }`}
        >
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>Security & Phishing</span>
        </button>

        <button
          onClick={() => setActiveTab('original')}
          className={`px-3 py-2.5 text-xs font-semibold border-b-2 transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
            activeTab === 'original'
              ? 'border-indigo-500 text-indigo-400'
              : 'border-transparent text-gray-500 hover:text-gray-300'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Full Original Email</span>
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.15 }}
          className="p-6 flex-1 space-y-6"
        >
          {/* TAB 1: EXECUTIVE SUMMARY */}
        {activeTab === 'summary' && (
          <div className="space-y-6 max-w-4xl">
            {/* Voice Narration Player Bar */}
            <div className="bg-white/5 border border-white/5 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
              <div className="flex items-center gap-3">
                <button
                  onClick={handleToggleVoiceSummary}
                  className="w-10 h-10 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center transition shadow-sm cursor-pointer"
                  title="Listen to Voice Summary"
                >
                  {isPlayingAudio ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                </button>
                <div>
                  <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Volume2 className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Voice Summary Audio Reader</span>
                  </h4>
                  <p className="text-[11px] text-gray-400">
                    {isPlayingAudio ? 'Reading AI summary aloud...' : 'Click to generate spoken audio summary.'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11px] text-gray-500 font-medium">Speed:</span>
                {[0.8, 1, 1.25].map((rate) => (
                  <button
                    key={rate}
                    onClick={() => setSpeechRate(rate)}
                    className={`text-[10px] font-semibold px-2 py-1 rounded-md border transition cursor-pointer ${
                      speechRate === rate
                        ? 'bg-indigo-600 text-white border-indigo-500'
                        : 'bg-[#1A1A1A] text-gray-400 border-white/5 hover:text-gray-200'
                    }`}
                  >
                    {rate}x
                  </button>
                ))}
              </div>
            </div>

            {/* TL;DR Highlight Card */}
            {analysis?.summary && (
              <div className="bg-white/5 border border-white/5 rounded-2xl p-5 space-y-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                      AI TL;DR
                    </span>
                    <span className="text-xs text-gray-500">Crisp Overview</span>
                  </div>
                  <p className="text-sm font-semibold text-white leading-relaxed bg-[#151515] p-3.5 rounded-xl border border-white/5">
                    "{analysis.summary.tldr}"
                  </p>
                </div>

                {/* Key Takeaways */}
                <div>
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                    Key Actionable Takeaways
                  </h3>
                  <ul className="space-y-2">
                    {analysis.summary.keyPoints.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Full Executive Brief */}
                <div className="pt-3 border-t border-white/5">
                  <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    Executive Brief
                  </h3>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    {analysis.summary.executiveSummary}
                  </p>
                </div>
              </div>
            )}

            {/* Priority & Urgency Score Meter */}
            {analysis?.priority && (
              <div className="bg-white/5 border border-white/5 rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                    <span>Priority Detection & SLA Assessment</span>
                  </h3>
                  <span className="text-xs font-bold text-amber-400">
                    Urgency Score: {analysis.priority.urgencyScore} / 100
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-[#1A1A1A] h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      analysis.priority.urgencyScore > 80
                        ? 'bg-rose-500'
                        : analysis.priority.urgencyScore > 50
                        ? 'bg-amber-500'
                        : 'bg-emerald-500'
                    }`}
                    style={{ width: `${analysis.priority.urgencyScore}%` }}
                  />
                </div>

                <p className="text-xs text-gray-300 leading-relaxed bg-[#151515] p-3 rounded-xl border border-white/5">
                  <strong className="text-white mr-1">Rationale:</strong>
                  {analysis.priority.reasoning}
                </p>

                {analysis.priority.flags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {analysis.priority.flags.map((flag, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] bg-amber-500/10 text-amber-300 border border-amber-500/20 px-2 py-0.5 rounded-full font-medium"
                      >
                        ⚡ {flag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Sentiment & Advice */}
            {analysis?.sentiment && (
              <div className="bg-white/5 border border-white/5 rounded-2xl p-5 space-y-3">
                <h3 className="text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2">
                  <Smile className="w-4 h-4 text-purple-400" />
                  <span>Email Sentiment & Communication Tip</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="bg-[#151515] p-3 rounded-xl border border-white/5">
                    <span className="text-[10px] text-gray-500 block font-medium">Emotional Tone</span>
                    <span className="text-xs font-bold text-purple-300">
                      {analysis.sentiment.emotionalTone}
                    </span>
                  </div>

                  <div className="bg-[#151515] p-3 rounded-xl border border-white/5">
                    <span className="text-[10px] text-gray-500 block font-medium">Key Emotional Triggers</span>
                    <span className="text-xs text-gray-300 truncate block">
                      {analysis.sentiment.keyPhrases.join(', ') || 'Standard workplace tone'}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-indigo-300 bg-indigo-500/10 p-3 rounded-xl border border-indigo-500/20 leading-relaxed">
                  💡 <strong>Communication Advice:</strong> {analysis.sentiment.communicationAdvice}
                </p>
              </div>
            )}

            {/* Quick 1-Click Smart Reply Pills Section on Summary Tab */}
            {analysis?.smartReplies && analysis.smartReplies.length > 0 && (
              <div className="bg-gradient-to-r from-indigo-950/30 to-purple-950/20 border border-indigo-500/20 rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-2">
                    <Zap className="w-4 h-4 text-indigo-400" />
                    <span>Instant Smart Reply Suggestions</span>
                  </h3>
                  <span className="text-[10px] text-gray-400">1-Click AI Response</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                  {analysis.smartReplies.map((sr) => (
                    <button
                      key={sr.id}
                      onClick={() => handleSelectSmartReply(sr.content, sr.tone)}
                      className="text-left bg-[#151515]/90 hover:bg-indigo-600/20 border border-white/10 hover:border-indigo-500/40 p-3 rounded-xl transition group cursor-pointer space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white group-hover:text-indigo-300 flex items-center gap-1">
                          <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
                          {sr.label}
                        </span>
                        <span className="text-[9px] font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-1.5 py-0.5 rounded-full">
                          {sr.tone}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-400 line-clamp-2 leading-snug">
                        {sr.content}
                      </p>
                      <span className="text-[10px] text-indigo-400 font-medium group-hover:underline flex items-center gap-1 pt-1">
                        Draft & Send <ArrowRight className="w-3 h-3" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: SMART REPLIES & CUSTOM COMPOSER */}
        {activeTab === 'replies' && (
          <div className="space-y-6 max-w-4xl">
            {/* Sent Status Banner */}
            {sentSuccess && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-emerald-300 text-xs shadow-md"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <p className="font-bold">Email Response Sent Successfully!</p>
                    <p className="text-[11px] text-emerald-400/80">
                      Delivered to {email.senderName} ({email.senderEmail}) at {sentTimestamp}.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setSentSuccess(false)}
                  className="bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-200 text-xs font-semibold px-3 py-1.5 rounded-lg transition cursor-pointer shrink-0"
                >
                  Compose Another
                </button>
              </motion.div>
            )}

            {/* 1-Click Smart Reply Options */}
            <div>
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>AI Context-Aware Smart Reply Suggestions</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {analysis?.smartReplies?.map((sr) => (
                  <button
                    key={sr.id}
                    onClick={() => {
                      setSelectedReplyContent(sr.content);
                      setReplyTone(sr.tone);
                      setSentSuccess(false);
                    }}
                    className={`text-left border p-4 rounded-xl transition space-y-2 group shadow-sm cursor-pointer ${
                      selectedReplyContent === sr.content
                        ? 'bg-indigo-500/15 border-indigo-500/50 text-white'
                        : 'bg-white/5 hover:bg-white/10 border-white/5 hover:border-indigo-500/40 text-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white group-hover:text-indigo-300 flex items-center gap-1.5">
                        <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
                        {sr.label}
                      </span>
                      <span className="text-[10px] font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-full">
                        {sr.tone}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">
                      {sr.content}
                    </p>
                    <span className="text-[10px] text-indigo-400 font-semibold group-hover:underline block pt-1">
                      {selectedReplyContent === sr.content ? 'Active Draft ✓' : 'Use this draft →'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Live Custom Reply Generator / Refiner */}
            <div className="bg-white/5 border border-white/5 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Send className="w-4 h-4 text-indigo-400" />
                    <span>Interactive Reply Studio</span>
                  </h3>
                  <p className="text-[11px] text-gray-400">
                    To: <span className="text-gray-200 font-medium">{email.senderName}</span> ({email.senderEmail}) • Re: {email.subject}
                  </p>
                </div>

                <button
                  onClick={handleGenerateCustomReply}
                  disabled={isGeneratingCustomReply}
                  className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-1.5 rounded-md shadow-sm transition disabled:opacity-50 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingCustomReply ? 'animate-spin' : ''}`} />
                  <span>{isGeneratingCustomReply ? 'Drafting...' : 'Regenerate Reply'}</span>
                </button>
              </div>

              {/* Quick AI Modifier Buttons */}
              <div>
                <label className="text-[11px] font-semibold text-gray-400 block mb-1.5">
                  ⚡ AI 1-Click Tone & Style Refiners:
                </label>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => handleQuickTransform('shorter')}
                    disabled={!selectedReplyContent}
                    className="text-xs bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white px-2.5 py-1 rounded-md transition flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
                  >
                    <Wand2 className="w-3 h-3 text-indigo-400" />
                    <span>Make Shorter</span>
                  </button>
                  <button
                    onClick={() => handleQuickTransform('formal')}
                    disabled={!selectedReplyContent}
                    className="text-xs bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white px-2.5 py-1 rounded-md transition flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
                  >
                    <Wand2 className="w-3 h-3 text-indigo-400" />
                    <span>Add Formal Greeting & Sign-off</span>
                  </button>
                  <button
                    onClick={() => handleQuickTransform('thanks')}
                    disabled={!selectedReplyContent}
                    className="text-xs bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white px-2.5 py-1 rounded-md transition flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
                  >
                    <Wand2 className="w-3 h-3 text-indigo-400" />
                    <span>Add Thanks</span>
                  </button>
                </div>
              </div>

              {/* Tone & Length Controls */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-400 block mb-1.5">Desired Tone</label>
                  <div className="flex flex-wrap gap-1.5">
                    {['Professional', 'Direct', 'Polite Decline', 'Request Info', 'Enthusiastic'].map((t) => (
                      <button
                        key={t}
                        onClick={() => setReplyTone(t)}
                        className={`text-xs font-medium px-2.5 py-1 rounded-md border transition cursor-pointer ${
                          replyTone === t
                            ? 'bg-indigo-600 text-white border-indigo-500'
                            : 'bg-[#1A1A1A] text-gray-400 border-white/5 hover:text-gray-200'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-gray-400 block mb-1.5">Length</label>
                  <div className="flex gap-2">
                    {['Concise', 'Detailed', 'Bullet Points'].map((l) => (
                      <button
                        key={l}
                        onClick={() => setReplyLength(l)}
                        className={`text-xs font-medium px-3 py-1 rounded-md border transition cursor-pointer ${
                          replyLength === l
                            ? 'bg-indigo-600 text-white border-indigo-500'
                            : 'bg-[#1A1A1A] text-gray-400 border-white/5 hover:text-gray-200'
                        }`}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Custom Instructions */}
              <div>
                <label className="text-xs font-medium text-gray-400 block mb-1">
                  Custom Instructions (Optional)
                </label>
                <input
                  type="text"
                  value={customInstructions}
                  onChange={(e) => setCustomInstructions(e.target.value)}
                  placeholder="e.g. Confirm Tuesday 10 AM slot, ask for budget proposal, or add polite thank you..."
                  className="w-full bg-[#151515] border border-white/10 rounded-lg text-xs text-gray-200 px-3 py-2 focus:ring-1 focus:ring-indigo-500 focus:outline-none placeholder:text-gray-600"
                />
              </div>

              {/* Generated Reply Textarea */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-gray-300">Drafted Reply Content</label>
                  <button
                    onClick={handleCopyReply}
                    disabled={!selectedReplyContent}
                    className="flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300 font-medium transition disabled:opacity-50 cursor-pointer"
                  >
                    {copiedReply ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedReply ? 'Copied!' : 'Copy to Clipboard'}</span>
                  </button>
                </div>

                <textarea
                  value={selectedReplyContent}
                  onChange={(e) => setSelectedReplyContent(e.target.value)}
                  rows={6}
                  placeholder="Select a smart reply option above or click 'Regenerate Reply' to build a custom draft..."
                  className="w-full bg-[#151515] border border-white/10 rounded-lg text-xs text-gray-200 p-3.5 focus:ring-1 focus:ring-indigo-500 focus:outline-none leading-relaxed font-mono placeholder:text-gray-600"
                />

                {/* Bottom Action Bar for Sending */}
                <div className="flex items-center justify-between pt-2">
                  <span className="text-[11px] text-gray-500 font-mono">
                    {selectedReplyContent.trim().split(/\s+/).filter(Boolean).length} words
                  </span>

                  <button
                    onClick={handleSendReply}
                    disabled={!selectedReplyContent.trim() || isSendingReply}
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold text-xs px-4 py-2 rounded-xl transition shadow-md cursor-pointer"
                  >
                    <Send className={`w-3.5 h-3.5 ${isSendingReply ? 'animate-bounce' : ''}`} />
                    <span>{isSendingReply ? 'Sending Response...' : `Send Response to ${email.senderName.split(' ')[0]}`}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: TASKS & MEETINGS */}
        {activeTab === 'tasks' && (
          <div className="space-y-6 max-w-4xl">
            {/* Extracted Tasks Checklist */}
            <div className="bg-white/5 border border-white/5 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-indigo-400" />
                  <span>Extracted Action Items & Deadlines</span>
                </h3>
                <span className="text-xs text-gray-500 font-medium">
                  {analysis?.tasksAndDeadlines?.filter((t) => t.completed).length || 0} /{' '}
                  {analysis?.tasksAndDeadlines?.length || 0} Done
                </span>
              </div>

              {analysis?.tasksAndDeadlines && analysis.tasksAndDeadlines.length > 0 ? (
                <div className="space-y-2">
                  {analysis.tasksAndDeadlines.map((task) => (
                    <div
                      key={task.id}
                      onClick={() => onToggleTask(email.id, task.id)}
                      className={`p-3 rounded-xl border transition flex items-center justify-between gap-3 cursor-pointer ${
                        task.completed
                          ? 'bg-[#151515]/50 border-white/5 opacity-50 line-through'
                          : 'bg-[#151515] border-white/5 hover:border-indigo-500/40'
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <input
                          type="checkbox"
                          checked={task.completed}
                          onChange={() => onToggleTask(email.id, task.id)}
                          className="mt-0.5 rounded border-white/10 bg-[#1A1A1A] text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5 shrink-0"
                        />
                        <div>
                          <p className="text-xs font-semibold text-gray-200 leading-snug">
                            {task.title}
                          </p>
                          <div className="flex items-center gap-2 text-[10px] text-gray-500 mt-1">
                            {task.assignee && <span>Assignee: {task.assignee}</span>}
                            {task.dueDate && <span>• Due: {task.dueDate}</span>}
                          </div>
                        </div>
                      </div>

                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                          task.urgency === 'High'
                            ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                            : 'bg-white/5 text-gray-400 border border-white/5'
                        }`}
                      >
                        {task.urgency}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-gray-500 italic">No specific tasks extracted from this email.</p>
              )}

              {/* Add New Task Form */}
              <form onSubmit={handleAddNewTaskSubmit} className="pt-3 border-t border-white/5 flex items-center gap-2">
                <input
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="Add a new task manually..."
                  className="flex-1 bg-[#151515] border border-white/10 rounded-lg text-xs text-gray-200 px-3 py-2 focus:ring-1 focus:ring-indigo-500 focus:outline-none placeholder:text-gray-600"
                />
                <input
                  type="text"
                  value={newTaskDueDate}
                  onChange={(e) => setNewTaskDueDate(e.target.value)}
                  placeholder="Due date (e.g. Aug 15)"
                  className="w-32 bg-[#151515] border border-white/10 rounded-lg text-xs text-gray-200 px-3 py-2 focus:ring-1 focus:ring-indigo-500 focus:outline-none placeholder:text-gray-600"
                />
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-2 rounded-lg transition flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </form>
            </div>

            {/* Extracted Calendar Events */}
            <div className="bg-white/5 border border-white/5 rounded-2xl p-5 space-y-4">
              <h3 className="text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-400" />
                <span>Extracted Meetings & Calendar Invitations</span>
              </h3>

              {analysis?.meetingEvents && analysis.meetingEvents.length > 0 ? (
                <div className="space-y-3">
                  {analysis.meetingEvents.map((event, idx) => (
                    <div key={idx} className="bg-[#151515] border border-white/5 p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h4 className="text-xs font-bold text-white mb-1">{event.title}</h4>
                        <p className="text-[11px] text-gray-400 flex flex-wrap gap-2">
                          {event.date && <span>📅 {event.date}</span>}
                          {event.time && <span>⏰ {event.time}</span>}
                          {event.duration && <span>⏱️ {event.duration}</span>}
                        </p>
                        {event.locationOrLink && (
                          <p className="text-[10px] text-indigo-400 mt-1 truncate">
                            📍 {event.locationOrLink}
                          </p>
                        )}
                      </div>

                      <a
                        href={createGoogleCalendarUrl(event.title, event.date, event.time)}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-3 py-1.5 rounded-md transition inline-flex items-center gap-1.5 self-start sm:self-auto shadow-sm"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Add to Google Calendar</span>
                        <ExternalLink className="w-3 h-3 ml-0.5" />
                      </a>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-gray-500 italic">No calendar invites or meeting proposals found.</p>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: SECURITY & PHISHING */}
        {activeTab === 'security' && (
          <div className="space-y-6 max-w-4xl">
            {analysis?.security && (
              <div className="bg-white/5 border border-white/5 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <h3 className="text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-rose-400" />
                    <span>AI Security Audit & Phishing Detection</span>
                  </h3>

                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full ${
                      analysis.security.riskLevel === 'Dangerous'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        : analysis.security.riskLevel === 'Suspicious'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    }`}
                  >
                    Risk Level: {analysis.security.riskLevel} ({analysis.security.riskScore}/100)
                  </span>
                </div>

                {/* Risk Gauge */}
                <div>
                  <div className="flex justify-between text-[11px] text-gray-500 mb-1">
                    <span>Safe (0)</span>
                    <span>Suspicious (50)</span>
                    <span>High Threat (100)</span>
                  </div>
                  <div className="w-full bg-[#1A1A1A] h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        analysis.security.riskScore > 60
                          ? 'bg-rose-500'
                          : analysis.security.riskScore > 30
                          ? 'bg-amber-500'
                          : 'bg-emerald-500'
                      }`}
                      style={{ width: `${analysis.security.riskScore}%` }}
                    />
                  </div>
                </div>

                {/* Technical Audit Rationale */}
                <div className="bg-[#151515] p-4 rounded-xl border border-white/5 space-y-2">
                  <h4 className="text-xs font-bold text-gray-300">Security Rationale</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {analysis.security.analysisDetails}
                  </p>
                </div>

                {/* Warning Flags */}
                {analysis.security.warningFlags.length > 0 ? (
                  <div>
                    <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider mb-2">
                      Detected Threat Indicators ({analysis.security.warningFlags.length})
                    </h4>
                    <ul className="space-y-2">
                      {analysis.security.warningFlags.map((flag, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-rose-300 bg-rose-500/10 p-2.5 rounded-lg border border-rose-500/20">
                          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                          <span>{flag}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>No domain spoofing, fake credentials links, or malicious wire transfer patterns detected.</span>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: ORIGINAL EMAIL CONTENT */}
        {activeTab === 'original' && (
          <div className="space-y-4 max-w-4xl">
            {showTranslation && analysis?.language?.englishTranslation && (
              <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-2xl p-4 space-y-2">
                <h4 className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5" />
                  <span>English Translation (Original Language: {analysis.language.detectedLanguage})</span>
                </h4>
                <p className="text-xs text-gray-300 whitespace-pre-wrap leading-relaxed font-sans">
                  {analysis.language.englishTranslation}
                </p>
              </div>
            )}

            <div className="bg-white/5 border border-white/5 rounded-2xl p-6 space-y-4">
              <div className="border-b border-white/5 pb-3 flex items-center justify-between">
                <div>
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Raw Email Body</h3>
                  <span className="text-[10px] text-gray-500">From {email.senderEmail} to {email.recipient}</span>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(email.body);
                    alert('Original email copied to clipboard.');
                  }}
                  className="text-xs text-gray-400 hover:text-white flex items-center gap-1 transition cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Body</span>
                </button>
              </div>

              <div className="text-xs text-gray-300 whitespace-pre-wrap leading-relaxed font-mono bg-[#151515] p-4 rounded-xl border border-white/5">
                {email.body}
              </div>
            </div>
          </div>
        )}
        </motion.div>
      </AnimatePresence>

      {/* Sticky Bottom Quick Smart Reply Dock */}
      {analysis?.smartReplies && analysis.smartReplies.length > 0 && (
        <div className="sticky bottom-0 bg-[#111111]/95 backdrop-blur-md border-t border-white/10 px-5 py-3 flex items-center justify-between gap-3 shrink-0 z-10 shadow-2xl">
          <div className="flex items-center gap-2 overflow-x-auto min-w-0">
            <span className="text-[11px] font-bold text-indigo-400 flex items-center gap-1 shrink-0 uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5 text-indigo-400" />
              <span>Smart Reply:</span>
            </span>
            {analysis.smartReplies.map((sr) => (
              <button
                key={sr.id}
                onClick={() => handleSelectSmartReply(sr.content, sr.tone)}
                className="text-xs bg-indigo-500/10 hover:bg-indigo-600/30 border border-indigo-500/30 text-indigo-200 hover:text-white px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 shrink-0 cursor-pointer font-medium"
              >
                <span>{sr.label}</span>
                <span className="text-[9px] opacity-70">({sr.tone})</span>
              </button>
            ))}
          </div>

          <button
            onClick={() => setActiveTab('replies')}
            className="text-xs bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-3 py-1.5 rounded-xl transition shrink-0 flex items-center gap-1.5 shadow-sm cursor-pointer whitespace-nowrap"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Open Composer</span>
          </button>
        </div>
      )}
    </div>
  );
};
