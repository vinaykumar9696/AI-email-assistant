import React from 'react';
import {
  Inbox,
  AlertTriangle,
  ShieldAlert,
  CheckSquare,
  Clock,
  BarChart3,
  Tag,
  RotateCcw,
  Star,
  Archive,
  MailCheck
} from 'lucide-react';

export type MainNavTab = 'inbox' | 'high_priority' | 'spam' | 'tasks' | 'reminders' | 'analytics';

interface SidebarProps {
  activeTab: MainNavTab;
  setActiveTab: (tab: MainNavTab) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  counts: {
    total: number;
    unread: number;
    highPriority: number;
    spam: number;
    tasks: number;
    reminders: number;
    starred: number;
  };
  onResetEmails: () => void;
  filterStarredOnly: boolean;
  setFilterStarredOnly: (val: boolean) => void;
  onCloseMobileDrawer?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  selectedCategory,
  setSelectedCategory,
  counts,
  onResetEmails,
  filterStarredOnly,
  setFilterStarredOnly,
  onCloseMobileDrawer,
}) => {
  const categories = ['All', 'Work', 'Finance', 'Education', 'Personal', 'Marketing', 'Security'];

  const navItems: Array<{
    id: MainNavTab;
    label: string;
    icon: React.ReactNode;
    count?: number;
    badgeColor?: string;
  }> = [
    {
      id: 'inbox',
      label: 'Inbox',
      icon: <Inbox className="w-4 h-4 opacity-70" />,
      count: counts.total,
    },
    {
      id: 'high_priority',
      label: 'High Priority',
      icon: <AlertTriangle className="w-4 h-4 text-red-400" />,
      count: counts.highPriority,
      badgeColor: 'bg-red-500/10 text-red-400 border border-red-500/20',
    },
    {
      id: 'spam',
      label: 'Phishing & Spam',
      icon: <ShieldAlert className="w-4 h-4 text-rose-500" />,
      count: counts.spam,
      badgeColor: counts.spam > 0 ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : '',
    },
    {
      id: 'tasks',
      label: 'Tasks & Deadlines',
      icon: <CheckSquare className="w-4 h-4 text-indigo-400" />,
      count: counts.tasks,
      badgeColor: 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20',
    },
    {
      id: 'reminders',
      label: 'AI Follow-up',
      icon: <Clock className="w-4 h-4 text-blue-400" />,
      count: counts.reminders,
      badgeColor: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
    },
    {
      id: 'analytics',
      label: 'Productivity',
      icon: <BarChart3 className="w-4 h-4 text-emerald-400" />,
    },
  ];

  const handleNavClick = (tab: MainNavTab) => {
    setActiveTab(tab);
    if (onCloseMobileDrawer) onCloseMobileDrawer();
  };

  return (
    <aside className="w-full lg:w-64 bg-[#0F0F0F] text-gray-300 border-r border-white/5 p-5 flex flex-col justify-between shrink-0 h-full overflow-y-auto">
      <div className="space-y-6">
        {/* Main Navigation Views */}
        <div>
          <h2 className="px-2 text-[10px] font-semibold text-gray-500 uppercase tracking-widest mb-3">
            Navigation
          </h2>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-xs font-medium transition cursor-pointer ${
                    isActive
                      ? 'bg-white/5 text-white shadow-sm font-semibold'
                      : 'text-gray-400 hover:text-gray-200 hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={isActive ? 'text-indigo-400' : ''}>{item.icon}</span>
                    <span>{item.label}</span>
                  </div>
                  {item.count !== undefined && item.count > 0 && (
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-indigo-600 text-white'
                          : item.badgeColor || 'bg-white/10 text-gray-400 border border-white/5'
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Quick Filter: Starred */}
        <div>
          <button
            onClick={() => {
              setFilterStarredOnly(!filterStarredOnly);
              if (onCloseMobileDrawer) onCloseMobileDrawer();
            }}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-xs font-medium border transition cursor-pointer ${
              filterStarredOnly
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-400 font-semibold'
                : 'border-white/5 hover:bg-white/5 text-gray-400 hover:text-gray-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <Star className={`w-4 h-4 ${filterStarredOnly ? 'text-amber-400 fill-amber-400' : 'text-gray-500'}`} />
              <span>Starred Messages</span>
            </div>
            {counts.starred > 0 && (
              <span className="text-[10px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full">
                {counts.starred}
              </span>
            )}
          </button>
        </div>

        {/* Categories */}
        <div>
          <h2 className="px-2 text-[10px] font-semibold text-gray-500 uppercase tracking-widest mb-2 flex items-center gap-1.5">
            <Tag className="w-3 h-3 text-gray-500" />
            <span>Categories</span>
          </h2>
          <div className="space-y-0.5">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    if (onCloseMobileDrawer) onCloseMobileDrawer();
                  }}
                  className={`w-full text-left px-3 py-1.5 rounded-md text-xs font-medium transition cursor-pointer ${
                    isSelected
                      ? 'bg-white/5 text-indigo-400 font-semibold border-l-2 border-indigo-500 pl-2.5'
                      : 'text-gray-400 hover:text-gray-200 hover:bg-white/[0.02]'
                  }`}
                >
                  {cat === 'All' ? 'All Categories' : cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer / Efficiency Card */}
      <div className="pt-4 border-t border-white/5 space-y-4">
        <div className="bg-white/5 rounded-xl p-3.5 border border-white/5">
          <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-2 font-semibold">AI Efficiency</p>
          <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
            <div className="bg-indigo-500 h-full w-[84%] transition-all duration-500" />
          </div>
          <p className="text-[10px] mt-2 text-gray-400">{counts.total} emails analyzed by Gemini</p>
        </div>

        <button
          onClick={() => {
            onResetEmails();
            if (onCloseMobileDrawer) onCloseMobileDrawer();
          }}
          className="w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white text-xs font-medium py-2 rounded-lg transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-indigo-400" />
          <span>Reset Sample Inbox</span>
        </button>
      </div>
    </aside>
  );
};
