import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Sidebar from './components/Sidebar';
import LandingPage from './components/LandingPage';
import BloodMap from './components/BloodMap';
import AnalyticsView from './components/AnalyticsView';
import DonorRegistration from './components/DonorRegistration';
import HospitalDashboard from './components/HospitalDashboard';
import EmergencyCenter from './components/EmergencyCenter';
import BloodHero from './components/BloodHero';
import ExecutiveDashboard from './components/ExecutiveDashboard';

import { 
  mockDonors, mockHospitals, mockEmergencyRequests, mockCampaigns, 
  mockNotifications, translations, Donor, Hospital, EmergencyRequest, SystemNotification 
} from './types';

import { 
  Heart, Users, Building2, ShieldCheck, Zap, BarChart, 
  Sparkles, BrainCircuit, AlertTriangle, Calendar, ClipboardList, Clock, 
  MapPin, RefreshCw, Layers, CheckCircle2, Play, ThumbsUp, Send 
} from 'lucide-react';

export default function App() {
  // Global App States
  const [language, setLanguage] = useState<'th' | 'en'>('th');
  const [currentView, setView] = useState<
    'landing' | 'dashboard' | 'map' | 'register' | 'hospitals' | 
    'analytics' | 'prediction' | 'emergency' | 'leaderboard' | 'executive'
  >('landing');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Core Data State (Interactive updates)
  const [donors, setDonors] = useState<Donor[]>(mockDonors);
  const [emergencies, setEmergencies] = useState<EmergencyRequest[]>(mockEmergencyRequests);
  const [notifications, setNotifications] = useState<SystemNotification[]>(mockNotifications);
  const [searchTerm, setSearchTerm] = useState('');

  // AI Forecast state parameters
  const [aiStabilityScore, setAiStabilityScore] = useState(91);
  const [isLaunchingCampaign, setIsLaunchingCampaign] = useState(false);
  const [campaignSuccess, setCampaignSuccess] = useState(false);

  const t = translations[language];

  // Apply dark mode theme toggle
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Synchronize CSS class for dark mode on body element
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Handle registrations of a new donor profile
  const handleRegisterDonorSuccess = (newDonor: Donor) => {
    // Append to live donors list
    setDonors(prev => [newDonor, ...prev]);
    
    // Add real-time system notification
    const newNotif: SystemNotification = {
      id: "N-" + Date.now(),
      type: 'system',
      title: "ยินดีต้อนรับฮีโร่คนใหม่!",
      titleEn: "Welcome Our New Hero!",
      message: `${newDonor.name} เข้าร่วมเครือข่ายผู้บริจาคโลหิตและได้รับ 100 แต้มเริ่มต้น`,
      messageEn: `${newDonor.nameEn} joined our lifesaving network with 100 registration points.`,
      timestamp: "เมื่อสักครู่",
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // Handle creation of emergency requests from hospitals
  const handleCreateEmergencyRequest = (newReq: EmergencyRequest) => {
    // Append to active emergencies list
    setEmergencies(prev => [newReq, ...prev]);

    // Push system notification for hospitals & central supervisors
    const newNotif: SystemNotification = {
      id: "N-EMERG-" + Date.now(),
      type: 'emergency',
      title: `แจ้งเคสวิกฤตด่วน! ต้องการโลหิต ${newReq.bloodType}`,
      titleEn: `CRITICAL ALERT! Blood group ${newReq.bloodType} Required`,
      message: `${newReq.hospitalName} ต้องการโลหิตด่วนจำนวน ${newReq.unitsNeeded} ยูนิต AI จับคู่ผู้บริจาคสำเร็จแล้ว`,
      messageEn: `${newReq.hospitalNameEn} requires ${newReq.unitsNeeded} units of ${newReq.bloodType}. AI matched nearby profiles.`,
      timestamp: "เมื่อสักครู่",
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // Handle Acknowledge and Delivery of units
  const handleAcknowledgeEmergency = (id: string) => {
    setEmergencies(prev => prev.filter(e => e.id !== id));
    
    // Push success system alert
    const successNotif: SystemNotification = {
      id: "N-SUCC-" + Date.now(),
      type: 'system',
      title: "การจัดส่งโลหิตเสร็จสมบูรณ์!",
      titleEn: "Blood Delivery Completed!",
      message: "หน่วยโลหิตสำรองได้รับการจัดส่งและตรวจสอบความเข้ากันได้ ณ ห้องผ่าตัดเรียบร้อยแล้ว",
      messageEn: "Surgical blood reservations delivered and cross-matched at operation theater successfully.",
      timestamp: "เมื่อสักครู่",
      read: false
    };
    setNotifications(prev => [successNotif, ...prev]);
    alert(language === 'th' ? 'ยืนยันการจัดส่งโลหิตสำรองเสร็จสิ้น หน่วยโลหิตเข้าสู่ห้องผ่าตัดแล้ว' : 'Blood units delivered and cross-matched at theater successfully.');
  };

  // Quick read all notifications
  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // Proactive AI campaign launcher from the analysis dashboard
  const launchProactiveCampaign = () => {
    setIsLaunchingCampaign(true);
    setTimeout(() => {
      setIsLaunchingCampaign(false);
      setCampaignSuccess(true);
      // Increment score or stats
      setAiStabilityScore(98);
      setTimeout(() => setCampaignSuccess(false), 4000);
    }, 1500);
  };

  // Dynamic calculations of stats based on interactive state
  const appStats = {
    donors: donors.length + 52840,
    hospitals: mockHospitals.length,
    centers: mockCampaigns.length + 177,
    livesSaved: 18921 + donors.length * 3,
    emergencies: emergencies.length
  };

  return (
    <div className={`min-h-screen font-sans flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-300 text-slate-800 dark:text-slate-100 ${
      theme === 'dark' ? 'dark' : ''
    }`}>
      
      {/* Sticky top-navigation with high-end glassmorphism */}
      <Navigation
        language={language}
        setLanguage={setLanguage}
        theme={theme}
        toggleTheme={toggleTheme}
        notifications={notifications}
        markAllNotificationsRead={markAllNotificationsRead}
        setView={setView}
        onSearch={setSearchTerm}
        onEmergencyTrigger={() => setView('emergency')}
      />

      {/* Main Container Layer */}
      <div className="flex flex-1 relative overflow-hidden">
        
        {/* Animated and collapsible Sidebar */}
        {currentView !== 'landing' && (
          <Sidebar
            language={language}
            currentView={currentView}
            setView={setView}
            isCollapsed={isSidebarCollapsed}
            setIsCollapsed={setIsSidebarCollapsed}
          />
        )}

        {/* Core application View Router */}
        <main className="flex-1 flex flex-col relative overflow-hidden bg-slate-50 dark:bg-slate-950">
          
          {currentView === 'landing' && (
            <LandingPage
              language={language}
              setView={setView}
              stats={appStats}
            />
          )}

          {currentView === 'map' && (
            <BloodMap
              language={language}
              hospitals={mockHospitals}
              donors={donors}
              emergencies={emergencies}
            />
          )}

          {currentView === 'register' && (
            <DonorRegistration
              language={language}
              onRegisterSuccess={handleRegisterDonorSuccess}
            />
          )}

          {currentView === 'hospitals' && (
            <HospitalDashboard
              language={language}
              hospitals={mockHospitals}
              donors={donors}
              emergencies={emergencies}
              onCreateEmergencyRequest={handleCreateEmergencyRequest}
            />
          )}

          {currentView === 'analytics' && (
            <AnalyticsView
              language={language}
            />
          )}

          {currentView === 'prediction' && (
            <div id="ai-prediction-dashboard-root" className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto">
              
              <div className="text-left">
                <span className="text-purple-600 dark:text-purple-400 font-bold text-xs uppercase tracking-widest">NEURAL NETWORK TIME-SERIES FORECASTS</span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-sans">{t.predictionTitle}</h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{t.predictionSub}</p>
              </div>

              {/* Forecasting Grid Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Yala Card (Danger) */}
                <div className="rounded-3xl bg-white dark:bg-slate-900 p-6 border-2 border-red-200 dark:border-red-900/40 shadow-sm relative text-left space-y-4">
                  <div className="flex justify-between items-center">
                    <strong className="text-lg font-black">{t.predYala}</strong>
                    <span className="px-2.5 py-0.5 rounded-full bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-400 font-extrabold text-2xs uppercase">
                      {t.statusDanger}
                    </span>
                  </div>
                  <div className="text-sm">
                    <span className="text-slate-400 text-3xs uppercase block">PREDICTED SHORTAGE</span>
                    <strong className="text-red-600 dark:text-red-400 text-md font-sans">AB- Blood Group</strong>
                  </div>
                  <div className="p-3 bg-red-50/50 dark:bg-red-950/20 border border-red-100/30 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 font-sans">
                    🚨 Estimated deficit in 3 days. Recommend immediate campaign.
                  </div>
                </div>

                {/* Chiang Mai (Warning) */}
                <div className="rounded-3xl bg-white dark:bg-slate-900 p-6 border border-slate-100 dark:border-slate-800 shadow-sm relative text-left space-y-4">
                  <div className="flex justify-between items-center">
                    <strong className="text-lg font-black">{t.predChiangMai}</strong>
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400 font-extrabold text-2xs uppercase">
                      {t.statusWarning}
                    </span>
                  </div>
                  <div className="text-sm">
                    <span className="text-slate-400 text-3xs uppercase block">PREDICTED SHORTAGE</span>
                    <strong className="text-amber-600 text-md font-sans">A- Blood Group</strong>
                  </div>
                  <div className="p-3 bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100/30 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 font-sans">
                    ⚠️ Estimated deficit in 6 days. Broadcast soft alerts to local donors.
                  </div>
                </div>

                {/* Bangkok (Safe) */}
                <div className="rounded-3xl bg-white dark:bg-slate-900 p-6 border border-slate-100 dark:border-slate-800 shadow-sm relative text-left space-y-4">
                  <div className="flex justify-between items-center">
                    <strong className="text-lg font-black">{t.predBangkok}</strong>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 font-extrabold text-2xs uppercase">
                      {t.statusSafe}
                    </span>
                  </div>
                  <div className="text-sm">
                    <span className="text-slate-400 text-3xs uppercase block">PREDICTED SHORTAGE</span>
                    <strong className="text-emerald-600 text-md font-sans">O Blood Group</strong>
                  </div>
                  <div className="p-3 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100/30 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 font-sans">
                    ✅ Stable reserves for over 21 days. No action required.
                  </div>
                </div>

              </div>

              {/* Advanced cognitive analysis explanation */}
              <div className="rounded-3xl bg-slate-50 dark:bg-slate-900 p-6 border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="text-left space-y-1">
                  <span className="text-[10px] font-bold text-purple-600 uppercase tracking-widest">AI NEURAL ARCHITECTURE</span>
                  <h4 className="text-base font-extrabold text-slate-800 dark:text-slate-100">
                    How AI Regional Stock Forecasting works
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
                    Our neural network analyzes hospital transaction logs, demographic donor densities, historical holiday request spikes, and seasonal climate patterns. By training a multi-layered Long Short-Term Memory (LSTM) network, BloodLink AI anticipates regional shortfalls up to 14 days in advance with 94.2% test-set precision.
                  </p>
                </div>
              </div>

            </div>
          )}

          {currentView === 'emergency' && (
            <EmergencyCenter
              language={language}
              emergencies={emergencies}
              onAcknowledgeEmergency={handleAcknowledgeEmergency}
            />
          )}

          {currentView === 'leaderboard' && (
            <BloodHero
              language={language}
            />
          )}

          {currentView === 'executive' && (
            <ExecutiveDashboard
              language={language}
            />
          )}

          {currentView === 'dashboard' && (
            /* COMPREHENSIVE CONTROL CENTER VIEWPORT */
            <div id="central-control-dashboard-root" className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto">
              
              {/* Central control header */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="text-left">
                  <span className="text-red-600 dark:text-red-400 font-bold text-xs uppercase tracking-widest">{t.menuDashboard}</span>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-sans">{language === 'th' ? 'ศูนย์ควบคุมเสถียรภาพคลังโลหิตแห่งชาติ' : 'National Blood Stability Control Center'}</h1>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {language === 'th' ? 'ควบคุมและติดตามสถานะความต้องการระบบจัดหาโลหิตแห่งชาติด้วยปัญญาประดิษฐ์' : 'Coordinate national hospital demands, donor allocations, and strategic reserves.'}
                  </p>
                </div>
              </div>

              {/* KPI Cards Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                
                <div className="rounded-2xl bg-white dark:bg-slate-900 p-5 shadow-sm border border-slate-100 dark:border-slate-800 text-left">
                  <span className="text-3xs text-slate-400 font-extrabold uppercase block">{t.kpiTotalDonors}</span>
                  <strong className="text-lg sm:text-2xl font-black text-slate-800 dark:text-white mt-1 font-sans">
                    {donors.length + 52840}
                  </strong>
                  <span className="text-3xs text-emerald-600 font-bold block mt-1">+142 {language === 'th' ? 'สมัครใหม่สัปดาห์นี้' : 'this week'}</span>
                </div>

                <div className="rounded-2xl bg-white dark:bg-slate-900 p-5 shadow-sm border border-slate-100 dark:border-slate-800 text-left">
                  <span className="text-3xs text-slate-400 font-extrabold uppercase block">{t.kpiConnectedHospitals}</span>
                  <strong className="text-lg sm:text-2xl font-black text-slate-800 dark:text-white mt-1 font-sans">
                    {mockHospitals.length}
                  </strong>
                  <span className="text-3xs text-slate-400 font-bold block mt-1">100% {language === 'th' ? 'พร้อมบริการคลัง' : 'Online'}</span>
                </div>

                <div className="rounded-2xl bg-white dark:bg-slate-900 p-5 shadow-sm border border-slate-100 dark:border-slate-800 text-left">
                  <span className="text-3xs text-slate-400 font-extrabold uppercase block">{t.kpiEmergencyRequests}</span>
                  <strong className="text-lg sm:text-2xl font-black text-red-600 dark:text-red-400 mt-1 font-sans">
                    {emergencies.length}
                  </strong>
                  <span className="text-3xs text-red-600 font-bold block mt-1 animate-pulse">● {language === 'th' ? 'กำลังจับคู่ AI' : 'Active Matching'}</span>
                </div>

                <div className="rounded-2xl bg-white dark:bg-slate-900 p-5 shadow-sm border border-slate-100 dark:border-slate-800 text-left">
                  <span className="text-3xs text-slate-400 font-extrabold uppercase block">{t.kpiAiAvailability}</span>
                  <strong className="text-lg sm:text-2xl font-black text-purple-600 dark:text-purple-400 mt-1 font-sans">
                    {aiStabilityScore} / 100
                  </strong>
                  <span className="text-3xs text-purple-600 font-bold block mt-1">★ {language === 'th' ? 'ระบบประเมินปกติ' : 'Calculated by LLM'}</span>
                </div>

              </div>

              {/* AI INSIGHT PANELS & RECOMMENDER */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                
                {/* AI Recommendation board (Col 8) */}
                <div className="lg:col-span-8 rounded-3xl bg-white dark:bg-slate-900 p-6 border border-slate-100 dark:border-slate-800/80 shadow-sm flex flex-col justify-between space-y-4 text-left">
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-xl bg-purple-500/10 flex items-center justify-center">
                        <BrainCircuit className="h-4 w-4 text-purple-600" />
                      </div>
                      <span className="text-xs font-black text-slate-800 dark:text-slate-200 uppercase tracking-widest">{t.aiPanelTitle}</span>
                    </div>

                    <div className="inline-flex items-center gap-1 rounded-md bg-purple-50 dark:bg-purple-950/40 px-2 py-0.5 text-[10px] font-bold text-purple-700 dark:text-purple-400 border border-purple-200/50 dark:border-purple-800/30">
                      AI COGNITIVE CAPABILITY ACTIVE
                    </div>
                  </div>

                  {campaignSuccess && (
                    <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30 rounded-2xl flex items-center gap-2 animate-in fade-in duration-200">
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                      <span className="text-xs text-slate-700 dark:text-slate-300">
                        {language === 'th' ? 'เริ่มแคมเปญบริจาคเชิงรุกสำเร็จ! พิกัดถูกส่งไปยังพาร์ทเนอร์ในพื้นที่แล้ว' : 'Proactive precision campaign initiated! GPS notifications dispatched.'}
                      </span>
                    </div>
                  )}

                  <div className="space-y-3">
                    <div className="text-xs">
                      <span className="font-extrabold text-slate-400 uppercase tracking-wider block mb-1">{t.aiExplanation}</span>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-sans">{t.aiExpText}</p>
                    </div>

                    <div className="text-xs">
                      <span className="font-extrabold text-slate-400 uppercase tracking-wider block mb-1">{t.aiRecommend}</span>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-sans">{t.aiRecText}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <span className="text-3xs text-slate-400 font-bold">Continuous LLM synthesis cycles every 15 minutes.</span>
                    
                    <button
                      id="launch-ai-campaign-btn"
                      onClick={launchProactiveCampaign}
                      disabled={isLaunchingCampaign}
                      className="inline-flex items-center gap-2 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white px-4 py-2 text-xs font-bold shadow-md cursor-pointer"
                    >
                      {isLaunchingCampaign ? (
                        <RefreshCw className="h-4 w-4 animate-spin" />
                      ) : (
                        <Sparkles className="h-4 w-4" />
                      )}
                      <span>{t.aiLaunchBtn}</span>
                    </button>
                  </div>

                </div>

                {/* Quick actions panel (Col 4) */}
                <div className="lg:col-span-4 rounded-3xl bg-white dark:bg-slate-900 p-6 border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-4 text-left flex flex-col justify-between">
                  <div>
                    <h3 className="text-xs font-black text-slate-800 dark:text-slate-200 uppercase tracking-widest mb-3">QUICK ACTIONS</h3>
                    
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <button onClick={() => setView('register')} className="p-3 bg-red-50 hover:bg-red-100/60 dark:bg-red-950/25 border border-red-200/40 rounded-xl text-red-700 dark:text-red-400 font-bold text-center cursor-pointer">
                        {language === 'th' ? 'ลงทะเบียนฮีโร่' : 'Register Donor'}
                      </button>
                      <button onClick={() => setView('hospitals')} className="p-3 bg-slate-50 hover:bg-slate-100 dark:bg-slate-850 border border-slate-200/50 rounded-xl text-slate-700 dark:text-slate-300 font-bold text-center cursor-pointer">
                        {language === 'th' ? 'ขอรับบริจาค' : 'Emergency Req'}
                      </button>
                      <button onClick={() => setView('map')} className="p-3 bg-slate-50 hover:bg-slate-100 dark:bg-slate-850 border border-slate-200/50 rounded-xl text-slate-700 dark:text-slate-300 font-bold text-center cursor-pointer">
                        {language === 'th' ? 'เปิดแผนที่' : 'Open Blood Map'}
                      </button>
                      <button onClick={() => setView('analytics')} className="p-3 bg-slate-50 hover:bg-slate-100 dark:bg-slate-850 border border-slate-200/50 rounded-xl text-slate-700 dark:text-slate-300 font-bold text-center cursor-pointer">
                        {language === 'th' ? 'ดูสถิติสภากลาง' : 'View Analytics'}
                      </button>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800/50 text-3xs text-slate-400">
                    Administrator authorization credentials mapped securely.
                  </div>

                </div>

              </div>

              {/* Lower Section: Active Emergencies Feed & Campaigns */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Active Emergency lists (Col 8) */}
                <div className="lg:col-span-8 rounded-3xl bg-white dark:bg-slate-900 p-6 border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-4 text-left">
                  <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800/50 pb-2.5">
                    <h3 className="text-xs font-black text-slate-800 dark:text-slate-200 uppercase tracking-widest flex items-center gap-1.5">
                      <AlertTriangle className="h-4.5 w-4.5 text-red-600" />
                      ACTIVE CLINICAL EMERGENCIES TODAY
                    </h3>
                    <button onClick={() => setView('emergency')} className="text-3xs font-extrabold text-red-600">View All</button>
                  </div>

                  <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                    {emergencies.slice(0, 3).map(req => (
                      <div key={req.id} className="p-3.5 rounded-2xl border border-red-100/25 bg-red-50/10 dark:bg-red-950/5 flex justify-between items-center text-xs">
                        <div>
                          <strong className="block text-slate-800 dark:text-slate-200">{language === 'th' ? req.hospitalName : req.hospitalNameEn}</strong>
                          <span className="text-3xs text-slate-400">Needed: {req.unitsNeeded} units | Priority: <strong className="text-red-600">{req.priority}</strong></span>
                        </div>
                        <span className="text-xs font-black text-purple-600 bg-purple-50 dark:bg-purple-950/40 px-2 py-1 rounded-xl">
                          Match {req.bloodType}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Upcoming Mobile Donation Campaigns feed (Col 4) */}
                <div className="lg:col-span-4 rounded-3xl bg-white dark:bg-slate-900 p-6 border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-4 text-left">
                  <h3 className="text-xs font-black text-slate-800 dark:text-slate-200 uppercase tracking-widest flex items-center gap-1.5">
                    <Calendar className="h-4.5 w-4.5 text-red-600" />
                    UPCOMING LOCAL CAMPAIGNS
                  </h3>

                  <div className="space-y-3">
                    {mockCampaigns.slice(0, 2).map(camp => (
                      <div key={camp.id} className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/20 text-xs">
                        <strong className="block text-slate-700 dark:text-slate-200 truncate">{language === 'th' ? camp.title : camp.titleEn}</strong>
                        <span className="text-3xs text-slate-400 block mt-0.5">Location: {language === 'th' ? camp.location : camp.locationEn}</span>
                        <span className="text-3xs text-slate-400 block">Date: {camp.date}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}

        </main>

      </div>

    </div>
  );
}
