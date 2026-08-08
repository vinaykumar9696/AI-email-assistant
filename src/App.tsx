import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { EmailItem, EmailTask } from './types';
import { INITIAL_MOCK_EMAILS } from './data/mockEmails';
import { Header } from './components/Header';
import { Sidebar, MainNavTab } from './components/Sidebar';
import { EmailList } from './components/EmailList';
import { EmailDetailView } from './components/EmailDetailView';
import { TaskCenter } from './components/TaskCenter';
import { FollowUpCenter } from './components/FollowUpCenter';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { ComposeModal } from './components/ComposeModal';
import { Sparkles, Inbox, ArrowLeft, CheckCircle, X } from 'lucide-react';

export default function App() {
  const [emails, setEmails] = useState<EmailItem[]>(INITIAL_MOCK_EMAILS);
  const [selectedEmailId, setSelectedEmailId] = useState<string | null>(
    INITIAL_MOCK_EMAILS[0]?.id || null
  );

  // Navigation & Filter States
  const [activeNavTab, setActiveNavTab] = useState<MainNavTab>('inbox');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterStarredOnly, setFilterStarredOnly] = useState<boolean>(false);

  // Responsive & Mobile States
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);
  const [mobileShowDetail, setMobileShowDetail] = useState<boolean>(false);

  // Toast Notification State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3000);
  };

  // Multi-Selection for batch actions
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Loading States
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [isComposeOpen, setIsComposeOpen] = useState<boolean>(false);

  // Filtered emails based on search, category, star, and active tab
  const filteredEmails = useMemo(() => {
    return emails.filter((email) => {
      // 1. Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchSubject = email.subject.toLowerCase().includes(q);
        const matchSender = email.senderName.toLowerCase().includes(q) || email.senderEmail.toLowerCase().includes(q);
        const matchBody = email.body.toLowerCase().includes(q);
        const matchTldr = email.analysis?.summary?.tldr?.toLowerCase().includes(q);
        if (!matchSubject && !matchSender && !matchBody && !matchTldr) return false;
      }

      // 2. Starred Filter
      if (filterStarredOnly && !email.isStarred) return false;

      // 3. Category Filter
      if (selectedCategory !== 'All' && email.category !== selectedCategory) return false;

      // 4. Main View Tab Filter
      if (activeNavTab === 'high_priority') {
        return email.analysis?.priority?.level === 'High';
      }
      if (activeNavTab === 'spam') {
        return email.analysis?.security?.isSpamOrPhishing;
      }

      return true;
    });
  }, [emails, searchQuery, filterStarredOnly, selectedCategory, activeNavTab]);

  // Selected email reference
  const selectedEmail = useMemo(() => {
    return emails.find((e) => e.id === selectedEmailId) || filteredEmails[0] || null;
  }, [emails, selectedEmailId, filteredEmails]);

  // Stats calculation
  const counts = useMemo(() => {
    const total = emails.length;
    const unread = emails.filter((e) => !e.isRead).length;
    const highPriority = emails.filter((e) => e.analysis?.priority?.level === 'High').length;
    const spam = emails.filter((e) => e.analysis?.security?.isSpamOrPhishing).length;
    const tasks = emails.reduce((acc, e) => acc + (e.analysis?.tasksAndDeadlines?.length || 0), 0);
    const reminders = emails.filter((e) => e.analysis?.followUpReminder?.recommended).length;
    const starred = emails.filter((e) => e.isStarred).length;

    return { total, unread, highPriority, spam, tasks, reminders, starred };
  }, [emails]);

  // Handler: Select Email & mark read
  const handleSelectEmail = (id: string) => {
    setSelectedEmailId(id);
    setMobileShowDetail(true);
    setEmails((prev) =>
      prev.map((e) => (e.id === id ? { ...e, isRead: true } : e))
    );
  };

  // Handler: Toggle Star
  const handleToggleStar = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setEmails((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const nextState = !item.isStarred;
          showToast(nextState ? "Message starred" : "Star removed");
          return { ...item, isStarred: nextState };
        }
        return item;
      })
    );
  };

  // Handler: Toggle Select ID for Batch
  const handleToggleSelectId = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleSelectAll = (select: boolean) => {
    if (select) {
      setSelectedIds(filteredEmails.map((e) => e.id));
    } else {
      setSelectedIds([]);
    }
  };

  // Handler: AI Analyze Single Email
  const handleAnalyzeEmail = async (emailId: string) => {
    const emailToAnalyze = emails.find((e) => e.id === emailId);
    if (!emailToAnalyze) return;

    try {
      setIsAnalyzing(true);
      const res = await fetch('/api/analyze-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: emailToAnalyze.subject,
          body: emailToAnalyze.body,
          senderName: emailToAnalyze.senderName,
          senderEmail: emailToAnalyze.senderEmail,
          recipient: emailToAnalyze.recipient,
        }),
      });

      const data = await res.json();
      if (data.success && data.analysis) {
        setEmails((prev) =>
          prev.map((e) => (e.id === emailId ? { ...e, analysis: data.analysis } : e))
        );
        showToast("Gemini AI Deep Analysis completed");
      } else {
        alert(data.error || 'Failed to analyze email with Gemini AI.');
      }
    } catch (err: any) {
      console.error('Error analyzing email:', err);
      alert('Network error connecting to Gemini API server.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Handler: AI Analyze Batch / Selected
  const handleAnalyzeSelected = async () => {
    const idsToAnalyze = selectedIds.length > 0 ? selectedIds : emails.map((e) => e.id);
    if (idsToAnalyze.length === 0) return;

    setIsAnalyzing(true);
    for (const id of idsToAnalyze) {
      await handleAnalyzeEmail(id);
    }
    setIsAnalyzing(false);
    setSelectedIds([]);
    showToast(`Batch analysis completed for ${idsToAnalyze.length} messages`);
  };

  // Handler: Toggle Task Completion
  const handleToggleTask = (emailId: string, taskId: string) => {
    setEmails((prev) =>
      prev.map((email) => {
        if (email.id !== emailId || !email.analysis) return email;

        const updatedTasks = email.analysis.tasksAndDeadlines.map((task) => {
          if (task.id === taskId) {
            const nextDone = !task.completed;
            showToast(nextDone ? "Task marked complete" : "Task reopened");
            return { ...task, completed: nextDone };
          }
          return task;
        });

        return {
          ...email,
          analysis: {
            ...email.analysis,
            tasksAndDeadlines: updatedTasks,
          },
        };
      })
    );
  };

  // Handler: Add New Task
  const handleAddTask = (emailId: string, taskData: Omit<EmailTask, 'id' | 'completed'>) => {
    setEmails((prev) =>
      prev.map((email) => {
        if (email.id !== emailId) return email;

        const newTask: EmailTask = {
          id: `task-manual-${Date.now()}`,
          completed: false,
          ...taskData,
        };

        const existingTasks = email.analysis?.tasksAndDeadlines || [];

        return {
          ...email,
          analysis: email.analysis
            ? {
                ...email.analysis,
                tasksAndDeadlines: [...existingTasks, newTask],
              }
            : ({
                tasksAndDeadlines: [newTask],
              } as any),
        };
      })
    );
    showToast("New action item added to email");
  };

  // Handler: Ingest Custom Email from Modal
  const handleIngestEmail = async (newEmailData: {
    senderName: string;
    senderEmail: string;
    subject: string;
    body: string;
    category: 'Work' | 'Finance' | 'Education' | 'Personal' | 'Marketing' | 'Security';
  }) => {
    const newId = `email-${Date.now()}`;
    const newEmailItem: EmailItem = {
      id: newId,
      senderName: newEmailData.senderName,
      senderEmail: newEmailData.senderEmail,
      recipient: 'me@acme.org',
      subject: newEmailData.subject,
      snippet: newEmailData.body.slice(0, 120) + '...',
      body: newEmailData.body,
      timestamp: new Date().toISOString(),
      category: newEmailData.category,
      isRead: true,
      isStarred: false,
      isArchived: false,
    };

    setEmails((prev) => [newEmailItem, ...prev]);
    setSelectedEmailId(newId);
    setMobileShowDetail(true);
    setIsComposeOpen(false);
    showToast("Email ingested successfully! Analyzing with Gemini...");

    // Trigger immediate AI deep analysis for the newly ingested email
    await handleAnalyzeEmail(newId);
  };

  const handleResetEmails = () => {
    setEmails(INITIAL_MOCK_EMAILS);
    setSelectedEmailId(INITIAL_MOCK_EMAILS[0]?.id || null);
    setSelectedCategory('All');
    setSearchQuery('');
    setFilterStarredOnly(false);
    showToast("Inbox reset to default demo messages");
  };

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setFilterStarredOnly(false);
    showToast("All filters cleared");
  };

  return (
    <div className="flex flex-col h-screen bg-[#0A0A0A] font-sans text-gray-200 overflow-hidden relative">
      {/* Toast Notification Popup */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-16 right-4 z-50 bg-indigo-600 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-xl border border-indigo-400/30 flex items-center gap-2.5"
          >
            <CheckCircle className="w-4 h-4 text-emerald-300 shrink-0" />
            <span>{toastMessage}</span>
            <button onClick={() => setToastMessage(null)} className="text-white/70 hover:text-white p-0.5 ml-1">
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Header */}
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenCompose={() => setIsComposeOpen(true)}
        highPriorityCount={counts.highPriority}
        spamCount={counts.spam}
        pendingTasksCount={counts.tasks}
        isAnalyzingAll={isAnalyzing}
        onAnalyzeAll={handleAnalyzeSelected}
        totalEmailsCount={emails.length}
        isMobileSidebarOpen={isMobileSidebarOpen}
        setIsMobileSidebarOpen={setIsMobileSidebarOpen}
      />

      {/* Main App Body */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Mobile Navigation Sidebar Drawer Backdrop */}
        <AnimatePresence>
          {isMobileSidebarOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileSidebarOpen(false)}
              className="lg:hidden fixed inset-0 z-40 bg-black/70 backdrop-blur-xs"
            />
          )}
        </AnimatePresence>

        {/* Sidebar Navigation (Desktop Permanent + Mobile Slide Drawer) */}
        <div
          className={`lg:static fixed inset-y-0 left-0 z-40 transform transition-transform duration-300 lg:transform-none ${
            isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          <Sidebar
            activeTab={activeNavTab}
            setActiveTab={(tab) => {
              setActiveNavTab(tab);
              setMobileShowDetail(false);
            }}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            counts={counts}
            onResetEmails={handleResetEmails}
            filterStarredOnly={filterStarredOnly}
            setFilterStarredOnly={setFilterStarredOnly}
            onCloseMobileDrawer={() => setIsMobileSidebarOpen(false)}
          />
        </div>

        {/* Content Area Based on Active Main Navigation View */}
        <div className="flex-1 flex overflow-hidden">
          {activeNavTab === 'tasks' ? (
            <motion.div
              key="tasks"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="flex-1"
            >
              <TaskCenter
                emails={emails}
                onToggleTask={handleToggleTask}
                onSelectEmail={(id) => {
                  setActiveNavTab('inbox');
                  handleSelectEmail(id);
                }}
              />
            </motion.div>
          ) : activeNavTab === 'reminders' ? (
            <motion.div
              key="reminders"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="flex-1"
            >
              <FollowUpCenter
                emails={emails}
                onSelectEmail={(id) => {
                  setActiveNavTab('inbox');
                  handleSelectEmail(id);
                }}
              />
            </motion.div>
          ) : activeNavTab === 'analytics' ? (
            <motion.div
              key="analytics"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="flex-1"
            >
              <AnalyticsDashboard emails={emails} />
            </motion.div>
          ) : (
            /* Split View: Email List (Left) + Detailed AI View (Right) */
            <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
              {/* Left Column: List (Hidden on Mobile when reading Detail View) */}
              <div
                className={`w-full md:w-80 lg:w-96 shrink-0 h-full md:block ${
                  mobileShowDetail ? 'hidden md:block' : 'block'
                }`}
              >
                <EmailList
                  emails={filteredEmails}
                  selectedEmailId={selectedEmail?.id || null}
                  onSelectEmail={handleSelectEmail}
                  onToggleStar={handleToggleStar}
                  selectedIds={selectedIds}
                  onToggleSelectId={handleToggleSelectId}
                  onSelectAll={handleSelectAll}
                  onAnalyzeSelected={handleAnalyzeSelected}
                  isAnalyzing={isAnalyzing}
                  onResetFilters={handleResetFilters}
                />
              </div>

              {/* Right Column: Detail View */}
              <div
                className={`flex-1 h-full bg-[#0F0F0F] flex flex-col ${
                  !mobileShowDetail ? 'hidden md:flex' : 'flex'
                }`}
              >
                {/* Mobile Back Button Bar */}
                <div className="md:hidden bg-[#111111] px-4 py-2 border-b border-white/5 flex items-center justify-between shrink-0">
                  <button
                    onClick={() => setMobileShowDetail(false)}
                    className="flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 font-medium cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Messages</span>
                  </button>
                  <span className="text-[10px] text-gray-500 font-mono">Gemini AI Inspection</span>
                </div>

                <div className="flex-1 overflow-hidden">
                  {selectedEmail ? (
                    <EmailDetailView
                      email={selectedEmail}
                      onAnalyzeEmail={handleAnalyzeEmail}
                      isAnalyzing={isAnalyzing}
                      onToggleTask={handleToggleTask}
                      onAddTask={handleAddTask}
                      onUpdateAnalysis={(emailId, updatedAnalysis) => {
                        setEmails((prev) =>
                          prev.map((e) => (e.id === emailId ? { ...e, analysis: updatedAnalysis } : e))
                        );
                      }}
                    />
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center p-8 text-center text-gray-500 space-y-3">
                      <Inbox className="w-12 h-12 text-gray-700" />
                      <p className="text-sm font-semibold text-gray-400">Select an email to view AI analysis</p>
                      <p className="text-xs text-gray-600 max-w-sm">
                        Select any email from the list on the left to inspect summaries, smart replies, tasks, and security audits.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Ingest Email Modal */}
      <ComposeModal
        isOpen={isComposeOpen}
        onClose={() => setIsComposeOpen(false)}
        onIngestEmail={handleIngestEmail}
        isAnalyzing={isAnalyzing}
      />
    </div>
  );
}

