import React, { useState } from 'react';
import { translations, mockDonors, mockHospitals, mockEmergencyRequests } from '../types';
import { 
  Sparkles, CheckCircle2, ShieldAlert, FileSpreadsheet, Download, RefreshCw, 
  Layers, MapPin, Activity, HelpCircle, HardDrive, Cpu, ClipboardList 
} from 'lucide-react';

interface ExecutiveDashboardProps {
  language: 'th' | 'en';
}

export default function ExecutiveDashboard({ language }: ExecutiveDashboardProps) {
  const t = translations[language];

  const [generatingReport, setGeneratingReport] = useState(false);
  const [reportSuccess, setReportSuccess] = useState(false);

  // Simulated Report triggers
  const triggerReportGeneration = () => {
    setGeneratingReport(true);
    setTimeout(() => {
      setGeneratingReport(false);
      setReportSuccess(true);
      setTimeout(() => setReportSuccess(false), 4000);
    }, 1500);
  };

  const activityLogs = [
    { id: 'L1', time: '10:48 AM', msg: 'รพ.ยะลา - ส่งใบคำขอจัดหาหมู่โลหิต AB- ด่วนพิเศษ', msgEn: 'Yala Hospital published critical AB- reservation alert.' },
    { id: 'L2', time: '10:42 AM', msg: 'AI Matching - จับคู่ผู้รับและผู้กล้าบริจาคสำเร็จ 5 ท่าน', msgEn: 'AI Matching resolved 5 high-affinity donor pledges for Yala.' },
    { id: 'L3', time: '09:15 AM', msg: 'ศบภ.สภากาชาด - อัปเดตปริมาณสำรองคลังรวมกรุงเทพฯ', msgEn: 'HQ Red Cross synchronized central Bangkok blood levels.' },
    { id: 'L4', time: '08:30 AM', msg: 'ระบบ AI Forecast - เตือนแนวโน้มปริมาณเลือด O ขาดแคลนภาคใต้ใน 9 วัน', msgEn: 'AI Forecasting issued a Southern O Group deficit threat for Day 9.' },
  ];

  return (
    <div id="executive-dashboard-root" className="flex-1 p-4 sm:p-5 lg:p-6 space-y-4 overflow-y-auto">
      
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="text-left">
          <span className="text-red-600 dark:text-red-400 font-extrabold text-3xs uppercase tracking-widest">{t.menuExecutive}</span>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white font-sans">{t.execTitle}</h1>
          <p className="text-3xs text-slate-500 dark:text-slate-400 mt-0.5">{t.execSub}</p>
        </div>

        {/* Generate Strategic Report */}
        <button
          id="exec-generate-strategic-report-btn"
          onClick={triggerReportGeneration}
          disabled={generatingReport}
          className="inline-flex items-center gap-1 rounded-lg bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white px-3 py-1.5 text-2xs font-bold shadow-sm cursor-pointer transition-transform duration-200 active:scale-95"
        >
          {generatingReport ? (
            <RefreshCw className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Download className="h-3.5 w-3.5" />
          )}
          <span>{t.generateReportBtn}</span>
        </button>
      </div>

      {/* Success Notification Alert */}
      {reportSuccess && (
        <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30 rounded-lg flex items-center gap-2 animate-in fade-in duration-200 text-left">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <div className="text-3xs">
            <strong className="font-extrabold text-emerald-800 dark:text-emerald-400">{t.success}</strong>
            <span className="block text-slate-500 dark:text-slate-400 mt-0.5">{t.generateSuccess}</span>
          </div>
        </div>
      )}

      {/* Admin Central KPIs Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
        
        <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800/80 shadow-sm text-left">
          <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">{t.nationalStockIndex}</span>
          <strong className="block text-lg font-black text-slate-800 dark:text-white mt-1 font-sans">94.2 / 100</strong>
          <div className="mt-2 flex items-center gap-1 text-emerald-600 text-[8px] font-black tracking-wider bg-emerald-50 dark:bg-emerald-950/20 px-1.5 py-0.2 rounded w-fit">
            <span>● STABLE STATUS</span>
          </div>
        </div>

        <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800/80 shadow-sm text-left">
          <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">{t.systemHealth}</span>
          <strong className="block text-lg font-black text-slate-800 dark:text-white mt-1 font-sans">99.98%</strong>
          <div className="mt-2 flex items-center gap-1 text-emerald-600 text-[8px] font-black tracking-wider bg-emerald-50 dark:bg-emerald-950/20 px-1.5 py-0.2 rounded w-fit">
            <span>● 8 ACTIVE SERVERS</span>
          </div>
        </div>

        <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800/80 shadow-sm text-left">
          <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">{t.criticalProvinces}</span>
          <strong className="block text-sm font-black text-red-600 dark:text-red-400 mt-1 font-sans truncate">ยะลา, ปัตตานี</strong>
          <div className="mt-2 flex items-center gap-1 text-red-600 text-[8px] font-black tracking-wider bg-red-50 dark:bg-red-950/20 px-1.5 py-0.2 rounded w-fit">
            <span>● HIGH RISK DEFICIT</span>
          </div>
        </div>

        <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800/80 shadow-sm text-left">
          <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">ACTIVE CLINICAL SITES</span>
          <strong className="block text-lg font-black text-slate-800 dark:text-white mt-1 font-sans">245</strong>
          <div className="mt-2 flex items-center gap-1 text-slate-600 text-[8px] font-black tracking-wider bg-slate-100 px-1.5 py-0.2 rounded w-fit">
            <span>● FULL NETWORK SYNC</span>
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* Left Side: National Live Activities Logs (Col 7) */}
        <div className="lg:col-span-7 rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-3 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-black text-slate-800 dark:text-slate-200 border-b border-slate-100 dark:border-slate-800/50 pb-2 flex items-center gap-1">
              <ClipboardList className="h-4 w-4 text-red-600" />
              {language === 'th' ? 'บันทึกการจัดหากิจกรรมแบบเรียลไทม์' : 'Live Integrated System Activities Audit Log'}
            </h3>
            
            <div className="space-y-3 mt-3 text-left">
              {activityLogs.map((log) => (
                <div key={log.id} className="flex gap-3 items-start text-3xs border-b border-slate-100 dark:border-slate-800/40 pb-2 last:border-none">
                  <span className="text-[9px] text-slate-400 font-mono shrink-0 mt-0.5">{log.time}</span>
                  <div>
                    <strong className="block text-slate-800 dark:text-slate-200">
                      {language === 'th' ? log.msg : log.msgEn}
                    </strong>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800/50 text-left text-[9px] text-slate-400">
            System logs synced instantly with Central Red Cross databases.
          </div>
        </div>

        {/* Right Side: Proactive campaign status (Col 5) */}
        <div className="lg:col-span-5 rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800/80 shadow-sm flex flex-col justify-between space-y-4">
          
          <div className="text-left space-y-3">
            <h3 className="text-xs font-black text-slate-800 dark:text-slate-200 border-b border-slate-100 dark:border-slate-800/50 pb-2 flex items-center gap-1">
              <Cpu className="h-4 w-4 text-purple-600" />
              {language === 'th' ? 'สถานะจัดส่งคลังควบคุมเชิงโครงสร้าง' : 'Central Strategic Directives'}
            </h3>

            <div className="space-y-2.5 text-3xs leading-relaxed">
              <div className="p-2.5 bg-red-500/10 border border-red-500/15 rounded-lg">
                <strong className="text-red-700 block uppercase font-extrabold tracking-wider">⚠️ Southern Deficit:</strong>
                Launch proactive recruitment campaigns in Southern provinces within 72 hours.
              </div>

              <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/15 rounded-lg">
                <strong className="text-emerald-700 block uppercase font-extrabold tracking-wider">✅ Central Balance:</strong>
                Bangkok memorial stocks are secure. Hold off centralized shipments.
              </div>
            </div>
          </div>

          <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-lg text-left text-[9px] text-slate-500 space-y-0.5">
            <span className="font-extrabold text-slate-700 dark:text-slate-300 block">SECURITY NOTICE:</span>
            <span>All actions in this view represent administrative control states with end-to-end medical encryption standard protocols.</span>
          </div>

        </div>

      </div>

    </div>
  );
}
