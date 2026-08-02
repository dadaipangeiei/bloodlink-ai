import React, { useState } from 'react';
import { translations, SystemNotification } from '../types';
import { Bell, Search, AlertCircle, Sun, Moon, Globe, Check, Settings, ShieldAlert } from 'lucide-react';

interface NavigationProps {
  language: 'th' | 'en';
  setLanguage: (lang: 'th' | 'en') => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  notifications: SystemNotification[];
  markAllNotificationsRead: () => void;
  setView: (view: any) => void;
  onSearch: (term: string) => void;
  onEmergencyTrigger: () => void;
}

export default function Navigation({
  language,
  setLanguage,
  theme,
  toggleTheme,
  notifications,
  markAllNotificationsRead,
  setView,
  onSearch,
  onEmergencyTrigger
}: NavigationProps) {
  const t = translations[language];
  const [searchTerm, setSearchTerm] = useState('');
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchTerm(val);
    onSearch(val);
  };

  const selectLanguage = (lang: 'th' | 'en') => {
    setLanguage(lang);
  };

  return (
    <header id="top-navigation" className="sticky top-0 z-40 w-full transition-all duration-300 border-b border-rose-100/10 dark:border-slate-800/50 backdrop-blur-md bg-white/75 dark:bg-slate-950/75">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between gap-4">
          
          {/* Logo Section */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('landing')}>
            <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-rose-600 to-red-700 shadow-sm transition-transform hover:scale-105">
              <span className="text-white font-black text-base font-sans tracking-tighter">B</span>
              <div className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-white dark:bg-slate-900 border border-red-600 flex items-center justify-center">
                <div className="h-1 w-1 rounded-full bg-red-600 animate-ping"></div>
              </div>
            </div>
            <div className="hidden sm:block">
              <span className="font-extrabold text-sm tracking-tight text-slate-800 dark:text-slate-100 flex items-center gap-1">
                {t.appName}
                <span className="inline-flex items-center rounded bg-rose-50 dark:bg-rose-950/50 px-1 py-0.2 text-[8px] font-bold text-rose-700 dark:text-rose-400 border border-rose-200/50 dark:border-rose-800/30">AI</span>
              </span>
              <p className="text-[9px] font-medium text-slate-400 dark:text-slate-500 max-w-[180px] truncate leading-none mt-0.5">{t.tagline}</p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative flex-1 max-w-xs hidden md:block">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2.5">
              <Search className="h-4 w-4 text-slate-400 dark:text-slate-500" />
            </div>
            <input
              id="global-search-input"
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchTerm}
              onChange={handleSearchChange}
              className="block w-full rounded-lg border-0 bg-slate-100/70 dark:bg-slate-900/70 py-1.5 pl-8 pr-3 text-2xs text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:bg-white dark:focus:bg-slate-950 focus:ring-1 focus:ring-red-600 focus:outline-none transition-all duration-150 border border-slate-200/10 dark:border-slate-800/40"
            />
          </div>

          {/* Actions & controls */}
          <div className="flex items-center gap-2">
            
            {/* Quick Emergency Button */}
            <button
              id="quick-emergency-trigger-btn"
              onClick={onEmergencyTrigger}
              className="inline-flex items-center gap-1 rounded-lg bg-red-600 hover:bg-red-700 active:scale-95 text-white px-3 py-1.5 text-2xs font-bold tracking-wide shadow transition-all cursor-pointer"
            >
              <AlertCircle className="h-3.5 w-3.5 animate-bounce" />
              <span className="hidden sm:inline">{t.emergencyBtn}</span>
            </button>

            {/* Language Switcher */}
            <button
              id="language-switcher-btn"
              onClick={() => selectLanguage(language === 'th' ? 'en' : 'th')}
              className="flex h-8 w-12 items-center justify-center rounded-lg bg-slate-100/70 dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 hover:bg-slate-200/40 dark:hover:bg-slate-800/40 active:scale-95 transition-all border border-slate-200/10 dark:border-slate-800/40 cursor-pointer"
              title="Switch Language"
            >
              <Globe className="h-3.5 w-3.5 text-red-600 dark:text-red-400" />
              <span className="text-[9px] font-black ml-1 uppercase">{language === 'th' ? 'EN' : 'TH'}</span>
            </button>

            {/* Dark Mode Toggle */}
            <button
              id="theme-toggle-btn"
              onClick={toggleTheme}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100/70 dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 hover:bg-slate-200/40 dark:hover:bg-slate-800/40 active:scale-95 transition-all border border-slate-200/10 dark:border-slate-800/40 cursor-pointer"
            >
              {theme === 'light' ? (
                <Moon className="h-3.5 w-3.5 text-slate-600" />
              ) : (
                <Sun className="h-3.5 w-3.5 text-amber-400" />
              )}
            </button>

            {/* Notifications Bell */}
            <div className="relative">
              <button
                id="notification-bell-btn"
                onClick={() => setShowNotifDropdown(!showNotifDropdown)}
                className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100/70 dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 hover:bg-slate-200/40 dark:hover:bg-slate-800/40 active:scale-95 transition-all border border-slate-200/10 dark:border-slate-800/40 cursor-pointer"
              >
                <Bell className="h-3.5 w-3.5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-red-600 text-[9px] font-extrabold text-white animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifDropdown && (
                <div className="absolute right-0 mt-2.5 w-80 sm:w-96 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-lg p-3 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-1.5 mb-2">
                    <span className="font-extrabold text-xs text-slate-800 dark:text-slate-200 flex items-center gap-1">
                      <ShieldAlert className="h-3.5 w-3.5 text-red-500" />
                      {language === 'th' ? 'การแจ้งเตือนระบบ' : 'System Notifications'}
                    </span>
                    {unreadCount > 0 && (
                      <button
                        onClick={() => {
                          markAllNotificationsRead();
                          setShowNotifDropdown(false);
                        }}
                        className="text-3xs font-extrabold text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                      >
                        {language === 'th' ? 'อ่านทั้งหมด' : 'Mark all read'}
                      </button>
                    )}
                  </div>
                  <div className="max-h-64 overflow-y-auto space-y-2 pr-1">
                    {notifications.length === 0 ? (
                      <div className="py-6 text-center text-2xs text-slate-400 dark:text-slate-500">
                        {language === 'th' ? 'ไม่มีการแจ้งเตือนในขณะนี้' : 'No notifications yet'}
                      </div>
                    ) : (
                      notifications.map(notif => (
                        <div
                          key={notif.id}
                          onClick={() => setView(notif.type === 'emergency' ? 'emergency' : 'dashboard')}
                          className={`p-2 rounded-lg border transition-all hover:bg-slate-50 dark:hover:bg-slate-800/30 cursor-pointer text-left ${
                            notif.read
                              ? 'bg-transparent border-slate-100 dark:border-slate-800/20 opacity-70'
                              : 'bg-red-50/30 dark:bg-red-950/5 border-red-100 dark:border-red-900/20'
                          }`}
                        >
                          <div className="flex items-start gap-2">
                            <div className={`mt-1 h-1.5 w-1.5 rounded-full shrink-0 ${
                              notif.type === 'emergency' ? 'bg-red-600' :
                              notif.type === 'reminder' ? 'bg-amber-500' : 'bg-blue-500'
                            }`} />
                            <div className="flex-1 min-w-0">
                              <h4 className="text-[11px] font-bold text-slate-800 dark:text-slate-200 truncate leading-tight">
                                {language === 'th' ? notif.title : notif.titleEn}
                              </h4>
                              <p className="text-3xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5 leading-normal">
                                {language === 'th' ? notif.message : notif.messageEn}
                              </p>
                              <span className="text-[8px] text-slate-400 dark:text-slate-500 mt-1 block">
                                {notif.timestamp}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* User Profile Avatar with settings click shortcut */}
            <div
              id="user-profile-shortcut"
              onClick={() => setView('leaderboard')}
              className="flex items-center gap-1.5 pl-1.5 border-l border-slate-200/10 dark:border-slate-800/50 cursor-pointer group"
            >
              <div className="relative h-7 w-7 overflow-hidden rounded-lg border border-red-200/50 dark:border-slate-800 group-hover:scale-105 transition-transform">
                <img
                  referrerPolicy="no-referrer"
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80"
                  alt="Blood Hero Avatar"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="hidden lg:block text-left leading-none">
                <span className="block text-[10px] font-black text-slate-700 dark:text-slate-300 group-hover:text-red-600 transition-colors">
                  {language === 'th' ? 'เกียรติยศสูงสุด' : 'Honor Member'}
                </span>
                <span className="block text-[9px] font-bold text-amber-500 mt-0.5">
                  ★ {language === 'th' ? 'ระดับไดมอนด์' : 'Diamond'}
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </header>
  );
}
