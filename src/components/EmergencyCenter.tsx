import React, { useState, useEffect } from 'react';
import { translations, EmergencyRequest } from '../types';
import { 
  AlertTriangle, Clock, Users, Send, CheckCircle, MapPin, 
  ChevronRight, Sparkles, Activity, ShieldAlert, HeartHandshake, RefreshCw 
} from 'lucide-react';

interface EmergencyCenterProps {
  language: 'th' | 'en';
  emergencies: EmergencyRequest[];
  onAcknowledgeEmergency: (id: string) => void;
}

export default function EmergencyCenter({ language, emergencies, onAcknowledgeEmergency }: EmergencyCenterProps) {
  const t = translations[language];

  // Simulation timer ticking down inside emergency lists
  const [ticks, setTicks] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTicks(t => t + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const getPriorityColor = (priority: string) => {
    if (priority === 'CRITICAL') return 'bg-red-600 shadow-red-600/20 text-white';
    if (priority === 'HIGH') return 'bg-amber-500 shadow-amber-500/10 text-white';
    return 'bg-blue-500 shadow-blue-500/10 text-white';
  };

  const getPriorityBorder = (priority: string) => {
    if (priority === 'CRITICAL') return 'border-red-200 dark:border-red-900/40 bg-red-50/10 dark:bg-red-950/5';
    if (priority === 'HIGH') return 'border-amber-200 dark:border-amber-900/40 bg-amber-50/10 dark:bg-amber-950/5';
    return 'border-blue-200 dark:border-blue-900/40 bg-blue-50/10 dark:bg-blue-950/5';
  };

  return (
    <div id="emergency-center-root" className="flex-1 p-4 sm:p-5 lg:p-6 space-y-4 overflow-y-auto">
      
      {/* Title Header */}
      <div className="text-left">
        <span className="text-red-600 dark:text-red-400 font-extrabold text-3xs uppercase tracking-widest">{t.menuEmergency}</span>
        <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white font-sans">{t.emergencyCenterTitle}</h1>
        <p className="text-3xs text-slate-500 dark:text-slate-400 mt-0.5">{t.emergencyCenterSub}</p>
      </div>

      {/* Grid of high-priority KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
        
        <div className="rounded-xl bg-white dark:bg-slate-900 p-3.5 shadow-sm border border-slate-100 dark:border-slate-800 flex items-center gap-3">
          <div className="h-9 w-9 bg-red-100 dark:bg-red-950/40 text-red-600 rounded-lg flex items-center justify-center shrink-0 animate-pulse">
            <AlertTriangle className="h-4.5 w-4.5" />
          </div>
          <div className="text-left">
            <span className="text-[9px] text-slate-400 font-extrabold uppercase">ACTIVE CRITICAL CASES</span>
            <strong className="block text-md text-slate-800 dark:text-slate-100 font-sans">
              {emergencies.filter(e => e.priority === 'CRITICAL').length} {t.kpiActive}
            </strong>
          </div>
        </div>

        <div className="rounded-xl bg-white dark:bg-slate-900 p-3.5 shadow-sm border border-slate-100 dark:border-slate-800 flex items-center gap-3">
          <div className="h-9 w-9 bg-amber-100 dark:bg-amber-950/40 text-amber-600 rounded-lg flex items-center justify-center shrink-0">
            <Users className="h-4.5 w-4.5" />
          </div>
          <div className="text-left">
            <span className="text-[9px] text-slate-400 font-extrabold uppercase">PLEDGED HEROES</span>
            <strong className="block text-md text-slate-800 dark:text-slate-100 font-sans">
              {emergencies.reduce((acc, e) => acc + e.matchedCount, 0)} Donors
            </strong>
          </div>
        </div>

        <div className="rounded-xl bg-white dark:bg-slate-900 p-3.5 shadow-sm border border-slate-100 dark:border-slate-800 flex items-center gap-3">
          <div className="h-9 w-9 bg-purple-100 dark:bg-purple-950/40 text-purple-600 rounded-lg flex items-center justify-center shrink-0">
            <Send className="h-4.5 w-4.5" />
          </div>
          <div className="text-left">
            <span className="text-[9px] text-slate-400 font-extrabold uppercase">ALERTS DISPATCHED</span>
            <strong className="block text-md text-slate-800 dark:text-slate-100 font-sans">
              {emergencies.reduce((acc, e) => acc + e.notifiedCount, 0)} Sent
            </strong>
          </div>
        </div>

        <div className="rounded-xl bg-white dark:bg-slate-900 p-3.5 shadow-sm border border-slate-100 dark:border-slate-800 flex items-center gap-3">
          <div className="h-9 w-9 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 rounded-lg flex items-center justify-center shrink-0">
            <Activity className="h-4.5 w-4.5" />
          </div>
          <div className="text-left">
            <span className="text-[9px] text-slate-400 font-extrabold uppercase">{t.avgResponse}</span>
            <strong className="block text-md text-slate-800 dark:text-slate-100 font-sans">
              14.2 Mins
            </strong>
          </div>
        </div>

      </div>

      {/* Main command center board */}
      <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-4">
        <h3 className="text-xs font-black text-slate-800 dark:text-slate-200 border-b border-slate-100 dark:border-slate-800/50 pb-2">
          {language === 'th' ? 'รายการขอกลุ่มโลหิตฉุกเฉินความถี่สูง' : 'Live High-Frequency Crisis Manifest'}
        </h3>

        <div className="space-y-4">
          {emergencies.length === 0 ? (
            <div className="py-12 text-center text-slate-400">
              {language === 'th' ? 'ไม่มีรายการฉุกเฉินในขณะนี้' : 'No active emergencies.'}
            </div>
          ) : (
            emergencies.map(req => {
              // Simulate remaining seconds decreasing
              const rawRemSec = Math.max(120, req.timeRemainingSec - ticks);
              const remMins = Math.floor(rawRemSec / 60);
              const remSecs = rawRemSec % 60;
              const formattedTime = `${remMins}:${remSecs.toString().padStart(2, '0')}`;

              return (
                <div 
                  key={req.id} 
                  className={`p-3.5 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all ${getPriorityBorder(req.priority)}`}
                >
                  
                  {/* Left: Priority Badge & Hospital details */}
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg font-bold font-sans text-3xs tracking-wider shrink-0 shadow-sm ${getPriorityColor(req.priority)}`}>
                      {req.priority}
                    </div>
                    <div className="text-left space-y-0.5">
                      <h4 className="text-xs font-black text-slate-800 dark:text-slate-100">
                        {language === 'th' ? req.hospitalName : req.hospitalNameEn}
                      </h4>
                      <p className="text-3xs text-slate-500 flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-red-500" />
                        {language === 'th' ? req.province : req.provinceEn} | Request ID: {req.id}
                      </p>
                    </div>
                  </div>

                  {/* Center: Blood type desired units and countdown */}
                  <div className="flex flex-wrap items-center gap-4 md:gap-8 text-left text-2xs">
                    
                    <div>
                      <span className="block text-3xs text-slate-400 uppercase">BLOOD TYPE NEEDED</span>
                      <strong className="text-xs font-sans font-extrabold text-purple-600 dark:text-purple-400">
                        {req.bloodType} ({req.unitsNeeded} Units)
                      </strong>
                    </div>

                    <div>
                      <span className="block text-3xs text-slate-400 uppercase">{t.countdown}</span>
                      <strong className="text-xs font-sans text-red-600 dark:text-red-400 flex items-center gap-0.5">
                        <Clock className="h-3 w-3 animate-spin" /> {formattedTime} Min
                      </strong>
                    </div>

                    <div>
                      <span className="block text-3xs text-slate-400 uppercase">{t.matchedDonors}</span>
                      <strong className="text-xs font-sans text-slate-700 dark:text-slate-300">
                        {req.matchedCount} / {req.notifiedCount} Pledged
                      </strong>
                    </div>

                  </div>

                  {/* Right: Actions shortcut */}
                  <div className="flex items-center gap-2">
                    <button
                      id={`acknowledge-emergency-${req.id}-btn`}
                      onClick={() => onAcknowledgeEmergency(req.id)}
                      className="inline-flex items-center justify-center gap-1 rounded-lg bg-slate-900 dark:bg-slate-950 hover:bg-slate-800 text-white px-3 py-1.5 text-2xs font-bold transition-all cursor-pointer"
                    >
                      <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
                      <span>{language === 'th' ? 'ยืนยันจัดส่งยูนิต' : 'Acknowledge Delivery'}</span>
                    </button>
                  </div>

                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Advanced AI Routing simulation card */}
      <div className="rounded-xl bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-950/20 dark:to-slate-900/40 p-4 border border-purple-100 dark:border-purple-900/30 text-left space-y-2">
        <div className="flex items-center gap-1 text-purple-700 dark:text-purple-400">
          <Sparkles className="h-4 w-4 animate-pulse" />
          <strong className="text-3xs uppercase tracking-widest font-extrabold">AI ROUTING LOGISTICS INSIGHTS</strong>
        </div>
        <p className="text-3xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-4xl">
          {language === 'th' ? 'โมเดลคำนวณการเดินรถฉุกเฉินประสานงานร่วมกับพิกัด Google Maps แบบเรียลไทม์ หลีกเลี่ยงอุปสรรคการจราจรหนาแน่นและพยากรณ์ปริมาณน้ำฝนเพื่อประเมินเวลาการจัดส่งคลังเลือดแบบแม่นยำสูง มั่นใจได้ว่าทุกหน่วยโลหิตด่วนจะจัดส่งถึงแพทย์เจ้าของเคสอย่างปลอดภัย' : 'Our automated routing coordinates directly with spatial nodes, factoring in live traffic delays and precipitation forecasts to estimate critical blood transport durations with 98.4% precision.'}
        </p>
      </div>

    </div>
  );
}
