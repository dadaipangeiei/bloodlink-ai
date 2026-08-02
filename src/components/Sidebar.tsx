import { translations } from '../types';
import { 
  LayoutDashboard, Map, Users, UserPlus, Building2, BarChart3, 
  Brain, AlertTriangle, Trophy, Settings, ChevronLeft, ChevronRight, Sparkles
} from 'lucide-react';

interface SidebarProps {
  language: 'th' | 'en';
  currentView: string;
  setView: (view: any) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}

export default function Sidebar({
  language,
  currentView,
  setView,
  isCollapsed,
  setIsCollapsed
}: SidebarProps) {
  const t = translations[language];

  // Config menu items
  const menuItems = [
    { id: 'dashboard', label: t.menuDashboard, icon: LayoutDashboard, category: 'main' },
    { id: 'map', label: t.menuMap, icon: Map, category: 'main' },
    { id: 'emergency', label: t.menuEmergency, icon: AlertTriangle, category: 'alert', badge: 'CRITICAL' },
    { id: 'analytics', label: t.menuAnalytics, icon: BarChart3, category: 'data' },
    { id: 'prediction', label: t.menuPrediction, icon: Brain, category: 'data', ai: true },
    { id: 'register', label: t.menuRegister, icon: UserPlus, category: 'action' },
    { id: 'hospitals', label: t.menuHospitals, icon: Building2, category: 'action' },
    { id: 'leaderboard', label: t.menuLeaderboard, icon: Trophy, category: 'social' },
    { id: 'executive', label: t.menuExecutive, icon: Sparkles, category: 'main', admin: true },
  ];

  return (
    <aside 
      id="main-sidebar"
      className={`relative flex flex-col h-[calc(100vh-4rem)] border-r border-rose-100/10 dark:border-slate-800/50 backdrop-blur-md bg-white/70 dark:bg-slate-950/70 transition-all duration-300 z-30 ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Sidebar toggle button */}
      <button
        id="sidebar-collapse-toggle-btn"
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute top-4 -right-3 flex h-6 w-6 items-center justify-center rounded-full bg-red-600 hover:bg-red-700 text-white shadow-md cursor-pointer transition-transform duration-200 active:scale-90"
      >
        {isCollapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
      </button>

      {/* Profile Section inside sidebar (Only shown when expanded) */}
      {!isCollapsed && (
        <div className="p-3 border-b border-rose-100/10 dark:border-slate-800/50">
          <div className="flex items-center gap-2.5 bg-red-50/40 dark:bg-rose-950/5 p-2 rounded-xl border border-red-100/20 dark:border-red-900/10">
            <div className="relative h-8 w-8 rounded-lg overflow-hidden shadow-inner shrink-0">
              <img
                referrerPolicy="no-referrer"
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80"
                alt="Profile"
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-emerald-500 border border-white dark:border-slate-900"></div>
            </div>
            <div className="min-w-0">
              <h4 className="text-3xs font-extrabold text-slate-800 dark:text-slate-100 truncate">
                {language === 'th' ? 'พญ. ณิชชา วีระเดช' : 'Dr. Nicha Weeradet'}
              </h4>
              <p className="text-[9px] text-slate-400 dark:text-slate-500 font-medium uppercase tracking-wider">
                {language === 'th' ? 'ผู้ดูแลคลังสภากาชาด' : 'Red Cross Director'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Menu items list */}
      <nav className="flex-1 overflow-y-auto py-2.5 px-2 space-y-1.5 scrollbar-thin">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;

          return (
            <button
              id={`sidebar-menu-item-${item.id}`}
              key={item.id}
              onClick={() => setView(item.id)}
              className={`flex items-center w-full rounded-lg px-2.5 py-2 text-xs font-semibold transition-all duration-150 group relative cursor-pointer ${
                isActive
                  ? 'active-sidebar-item font-bold shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/30 hover:text-red-600 dark:hover:text-red-400'
              }`}
            >
              <div className="flex items-center gap-2.5 w-full min-w-0">
                <Icon className={`h-4.5 w-4.5 shrink-0 transition-transform group-hover:scale-105 ${
                  isActive ? 'text-[var(--color-primary-red)]' : 'text-slate-400 dark:text-slate-500 group-hover:text-red-600 dark:group-hover:text-red-400'
                }`} />
                
                {!isCollapsed && (
                  <span className="truncate flex-1 text-left font-sans text-2xs">{item.label}</span>
                )}
              </div>

              {/* Status badges */}
              {!isCollapsed && item.badge && (
                <span className="ml-auto inline-flex items-center rounded bg-red-100 dark:bg-red-950 px-1 py-0.2 text-[8px] font-extrabold text-red-700 dark:text-red-400">
                  {item.badge}
                </span>
              )}

              {!isCollapsed && item.ai && (
                <span className="ml-auto inline-flex items-center rounded bg-purple-50 dark:bg-purple-950/40 px-1 py-0.2 text-[8px] font-extrabold text-purple-700 dark:text-purple-400 border border-purple-200/40 dark:border-purple-800/20">
                  AI
                </span>
              )}

              {/* Tooltip for collapsed sidebar */}
              {isCollapsed && (
                <div className="absolute left-full ml-3 px-2 py-1 bg-slate-900 dark:bg-slate-950 text-[10px] font-bold text-white rounded opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-150 z-50 whitespace-nowrap shadow-md">
                  {item.label}
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-rose-100/10 dark:border-slate-800/50">
        <button
          id="sidebar-settings-btn"
          onClick={() => setView('leaderboard')}
          className="flex items-center gap-3 w-full rounded-xl p-2 text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer"
        >
          <Settings className="h-4.5 w-4.5 shrink-0" />
          {!isCollapsed && <span>{language === 'th' ? 'โปรไฟล์ของฉัน' : 'My Account'}</span>}
        </button>
      </div>
    </aside>
  );
}
