import React from 'react';
import { AppView, ChatSession, StudentLevel, StudentProfile } from '../types';
import {
  GraduationCap,
  FileText,
  Briefcase,
  BookOpen,
  Video,
  Trash2,
  HelpCircle,
  Sun,
  Moon,
  Clock,
  Brain,
  TrendingUp,
  AlertTriangle,
  RotateCcw,
} from 'lucide-react';

interface SidebarProps {
  currentView: AppView;
  onChangeView: (view: AppView) => void;
  isOpen: boolean;
  onClose: () => void;
  sessions: ChatSession[];
  currentSessionId: string | null;
  onSelectSession: (session: ChatSession) => void;
  onNewChat: () => void;
  onDeleteSession: (id: string, e: React.MouseEvent) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  studentLevel: StudentLevel;
  onSetStudentLevel: (level: StudentLevel) => void;
  studentMemory?: StudentProfile | null;
  onResetMemory?: () => void;
}

const VIEW_CONFIG: Record<string, {
  gradient: string;
  shadow: string;
  iconBgDark: string;
  iconBgLight: string;
  iconColorDark: string;
  iconColorLight: string;
  historyActiveDark: string;
  historyActiveLight: string;
}> = {
  [AppView.LECTURE_HALL]: {
    gradient: 'from-violet-500 to-indigo-600',
    shadow: 'shadow-violet-500/25',
    iconBgDark: 'bg-violet-500/15',
    iconBgLight: 'bg-violet-100',
    iconColorDark: 'text-violet-400',
    iconColorLight: 'text-violet-600',
    historyActiveDark: 'bg-violet-900/25 text-violet-300 ring-1 ring-violet-700/40',
    historyActiveLight: 'bg-violet-100 text-violet-700 ring-1 ring-violet-200 shadow-sm',
  },
  [AppView.EXAM_CENTER]: {
    gradient: 'from-amber-500 to-orange-500',
    shadow: 'shadow-amber-500/25',
    iconBgDark: 'bg-amber-500/15',
    iconBgLight: 'bg-amber-100',
    iconColorDark: 'text-amber-400',
    iconColorLight: 'text-amber-600',
    historyActiveDark: 'bg-amber-900/25 text-amber-300 ring-1 ring-amber-700/40',
    historyActiveLight: 'bg-amber-100 text-amber-700 ring-1 ring-amber-200 shadow-sm',
  },
  [AppView.VISUALIZER]: {
    gradient: 'from-cyan-500 to-teal-500',
    shadow: 'shadow-cyan-500/25',
    iconBgDark: 'bg-cyan-500/15',
    iconBgLight: 'bg-cyan-100',
    iconColorDark: 'text-cyan-400',
    iconColorLight: 'text-cyan-600',
    historyActiveDark: 'bg-cyan-900/25 text-cyan-300 ring-1 ring-cyan-700/40',
    historyActiveLight: 'bg-cyan-100 text-cyan-700 ring-1 ring-cyan-200 shadow-sm',
  },
  [AppView.ADMIN_HUB]: {
    gradient: 'from-emerald-500 to-green-600',
    shadow: 'shadow-emerald-500/25',
    iconBgDark: 'bg-emerald-500/15',
    iconBgLight: 'bg-emerald-100',
    iconColorDark: 'text-emerald-400',
    iconColorLight: 'text-emerald-600',
    historyActiveDark: 'bg-emerald-900/25 text-emerald-300 ring-1 ring-emerald-700/40',
    historyActiveLight: 'bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200 shadow-sm',
  },
  [AppView.RESOURCE]: {
    gradient: 'from-sky-500 to-blue-500',
    shadow: 'shadow-sky-500/25',
    iconBgDark: 'bg-sky-500/15',
    iconBgLight: 'bg-sky-100',
    iconColorDark: 'text-sky-400',
    iconColorLight: 'text-sky-600',
    historyActiveDark: 'bg-sky-900/25 text-sky-300 ring-1 ring-sky-700/40',
    historyActiveLight: 'bg-sky-100 text-sky-700 ring-1 ring-sky-200 shadow-sm',
  },
  [AppView.LIVE_SEMINAR]: {
    gradient: 'from-rose-500 to-pink-500',
    shadow: 'shadow-rose-500/25',
    iconBgDark: 'bg-rose-500/15',
    iconBgLight: 'bg-rose-100',
    iconColorDark: 'text-rose-400',
    iconColorLight: 'text-rose-600',
    historyActiveDark: 'bg-rose-900/25 text-rose-300 ring-1 ring-rose-700/40',
    historyActiveLight: 'bg-rose-100 text-rose-700 ring-1 ring-rose-200 shadow-sm',
  },
};

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onChangeView,
  isOpen,
  onClose,
  sessions,
  currentSessionId,
  onSelectSession,
  onNewChat,
  onDeleteSession,
  theme,
  toggleTheme,
  studentLevel,
  onSetStudentLevel,
  studentMemory,
  onResetMemory,
}) => {
  const menuItems = [
    { id: AppView.LECTURE_HALL, label: 'Lecture Hall', icon: GraduationCap },
    { id: AppView.EXAM_CENTER, label: 'Exam Center', icon: FileText },
    { id: AppView.VISUALIZER, label: 'Visualizer', icon: Video },
    { id: AppView.ADMIN_HUB, label: 'Admin Hub', icon: Briefcase },
    { id: AppView.RESOURCE, label: 'Resources', icon: BookOpen },
    { id: AppView.LIVE_SEMINAR, label: 'Short Quiz', icon: HelpCircle },
  ];

  const isDark = theme === 'dark';

  const levelConfig = {
    beginner: {
      label: '🌱 Beg',
      idle: isDark ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25 hover:bg-emerald-500/20' : 'bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100',
      active: 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-transparent shadow-lg shadow-emerald-500/30',
    },
    intermediate: {
      label: '⚡ Mid',
      idle: isDark ? 'bg-amber-500/10 text-amber-400 border-amber-500/25 hover:bg-amber-500/20' : 'bg-amber-50 text-amber-600 border-amber-200 hover:bg-amber-100',
      active: 'bg-gradient-to-r from-amber-500 to-orange-500 text-white border-transparent shadow-lg shadow-amber-500/30',
    },
    advanced: {
      label: '🔥 Adv',
      idle: isDark ? 'bg-rose-500/10 text-rose-400 border-rose-500/25 hover:bg-rose-500/20' : 'bg-rose-50 text-rose-600 border-rose-200 hover:bg-rose-100',
      active: 'bg-gradient-to-r from-rose-500 to-pink-600 text-white border-transparent shadow-lg shadow-rose-500/30',
    },
  };

  const activeCfg = VIEW_CONFIG[currentView] || VIEW_CONFIG[AppView.LECTURE_HALL];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed top-0 left-0 bottom-0 w-64 transform transition-transform duration-300 ease-in-out z-40 md:relative md:translate-x-0 flex flex-col ${isOpen ? 'translate-x-0' : '-translate-x-full'} ${isDark ? 'bg-[#07090f] border-r border-white/5' : 'bg-slate-50 border-r border-slate-200 shadow-[2px_0_12px_rgba(0,0,0,0.06)]'}`}>

        {/* Branding */}
        <div className={`h-20 flex items-center px-5 ${isDark ? 'border-b border-white/5' : 'border-b border-slate-200 bg-white'}`}>
          <div className={`w-10 h-10 rounded-xl mr-3 flex-shrink-0 flex items-center justify-center shadow-lg bg-gradient-to-br ${activeCfg.gradient} ${activeCfg.shadow} transition-all duration-500`}>
            <span className="text-white font-black text-sm">AI</span>
          </div>
          <div>
            <h1 className={`font-extrabold text-base leading-tight bg-gradient-to-r ${activeCfg.gradient} bg-clip-text text-transparent transition-all duration-500`}>
              AI Professor
            </h1>
            <p className="text-[10px] text-slate-500 font-semibold tracking-widest uppercase mt-0.5">Academic Suite</p>
          </div>
        </div>

        {/* Nav Menu */}
        <nav className="px-3 pt-3 space-y-0.5 flex-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            const cfg = VIEW_CONFIG[item.id] || VIEW_CONFIG[AppView.LECTURE_HALL];
            return (
              <button
                key={item.id}
                onClick={() => { onChangeView(item.id); onClose(); }}
                className={`w-full flex items-center px-3 py-2.5 rounded-xl transition-all duration-200 group ${isActive
                  ? `bg-gradient-to-r ${cfg.gradient} text-white shadow-lg ${cfg.shadow}`
                  : (isDark ? 'text-slate-400 hover:bg-white/5 hover:text-slate-200' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900')
                  }`}
              >
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center mr-3 flex-shrink-0 transition-all duration-200 ${isActive
                  ? 'bg-white/20 text-white'
                  : (isDark ? `${cfg.iconBgDark} ${cfg.iconColorDark} group-hover:bg-white/8` : `${cfg.iconBgLight} ${cfg.iconColorLight}`)
                  }`}>
                  <Icon size={15} />
                </div>
                <span className="text-sm font-semibold flex-1 text-left">{item.label}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-white/70 animate-pulse" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className={`p-4 mt-auto border-t ${isDark ? 'border-white/5 bg-[#03050a]' : 'border-slate-200 bg-white shadow-[0_-1px_6px_rgba(0,0,0,0.04)]'}`}>

          {/* Student Level */}
          <div className="mb-4">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Student Level</p>
            <div className="flex gap-1.5">
              {(Object.entries(levelConfig) as [StudentLevel, typeof levelConfig.beginner][]).map(([lvl, cfg]) => (
                <button
                  key={lvl}
                  onClick={() => onSetStudentLevel(lvl)}
                  className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold tracking-wide transition-all border ${studentLevel === lvl ? cfg.active : cfg.idle
                    }`}
                >
                  {cfg.label}
                </button>
              ))}
            </div>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className={`w-full flex items-center justify-center gap-2 mb-4 px-3 py-2 rounded-xl text-xs font-semibold transition-all border ${isDark
              ? 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white'
              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100 hover:border-slate-300'
              }`}
          >
            {isDark
              ? <Sun size={13} className="text-amber-400" />
              : <Moon size={13} className="text-indigo-500" />}
            <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
          </button>

          {/* Student Memory Panel */}
          {studentMemory && studentMemory.totalInteractions > 0 && (
            <div className={`mb-4 p-3 rounded-xl border ${isDark ? 'bg-violet-500/5 border-violet-500/15' : 'bg-violet-50 border-violet-200'}`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <Brain size={11} className={isDark ? 'text-violet-400' : 'text-violet-600'} />
                  <span className={`text-[10px] font-bold uppercase tracking-widest ${isDark ? 'text-violet-400' : 'text-violet-600'}`}>Memory</span>
                </div>
                {onResetMemory && (
                  <button onClick={onResetMemory} className="text-slate-500 hover:text-red-400 transition-colors" title="Reset Memory">
                    <RotateCcw size={10} />
                  </button>
                )}
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <TrendingUp size={10} className="text-emerald-400" />
                  <span className={`text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {studentMemory.totalInteractions} interactions
                  </span>
                </div>

                {studentMemory.strengths.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {studentMemory.strengths.slice(0, 3).map((s, i) => (
                      <span key={i} className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-medium">{s}</span>
                    ))}
                  </div>
                )}

                {studentMemory.weaknesses.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {studentMemory.weaknesses.slice(0, 3).map((w, i) => (
                      <span key={i} className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-400 font-medium flex items-center gap-0.5">
                        <AlertTriangle size={8} />{w}
                      </span>
                    ))}
                  </div>
                )}

                {studentMemory.mistakesMade.filter(m => !m.corrected).length > 0 && (
                  <div className={`text-[10px] ${isDark ? 'text-rose-400' : 'text-rose-600'}`}>
                    {studentMemory.mistakesMade.filter(m => !m.corrected).length} uncorrected mistake(s)
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Chat History */}
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">History</h3>
            <Clock size={10} className="text-slate-500" />
          </div>

          <div className="space-y-0.5 max-h-40 overflow-y-auto pr-0.5">
            {sessions.map(session => {
              const cfg = VIEW_CONFIG[session.view] || VIEW_CONFIG[AppView.LECTURE_HALL];
              return (
                <div key={session.id} className="group relative flex items-center">
                  <button
                    onClick={() => { onSelectSession(session); onClose(); }}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-all pr-7 ${currentSessionId === session.id
                      ? (isDark ? cfg.historyActiveDark : cfg.historyActiveLight)
                      : (isDark ? 'text-slate-500 hover:bg-white/5 hover:text-slate-300' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700')
                      }`}
                  >
                    <span className="truncate block">{session.title}</span>
                  </button>
                  <button
                    onClick={(e) => onDeleteSession(session.id, e)}
                    className="absolute right-1 p-1 text-slate-500 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <Trash2 size={10} />
                  </button>
                </div>
              );
            })}
            {sessions.length === 0 && (
              <p className="text-xs text-slate-500 text-center py-3 italic">No saved chats yet</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
