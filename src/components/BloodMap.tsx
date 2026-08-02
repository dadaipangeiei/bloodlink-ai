import { useState } from 'react';
import { translations, Hospital, Donor, EmergencyRequest } from '../types';
import { 
  Layers, MapPin, Plus, Heart, ShieldAlert, Sparkles, 
  TrendingDown, TrendingUp, Info, Activity, Compass, AlertCircle
} from 'lucide-react';

interface BloodMapProps {
  language: 'th' | 'en';
  hospitals: Hospital[];
  donors: Donor[];
  emergencies: EmergencyRequest[];
}

interface ProvinceNode {
  id: string;
  name: string;
  nameEn: string;
  x: number; // SVG coordinates
  y: number;
  region: 'North' | 'Northeast' | 'Central' | 'East' | 'South' | 'SouthernBorder';
  stockStability: number; // 0 to 100
  donorsCount: number;
  hospitalsCount: number;
  centersCount: number;
  activeRequests: number;
  aiPrediction: string;
  aiPredictionEn: string;
  riskDays: number;
}

export default function BloodMap({ language, hospitals, donors, emergencies }: BloodMapProps) {
  const t = translations[language];

  // Map layer toggles
  const [showDonors, setShowDonors] = useState(true);
  const [showHospitals, setShowHospitals] = useState(true);
  const [showCenters, setShowCenters] = useState(true);
  const [showEmergency, setShowEmergency] = useState(true);
  const [heatmapMode, setHeatmapMode] = useState(true);

  // Geographic nodes for key provinces representing Thai health sectors
  const provinceNodes: ProvinceNode[] = [
    {
      id: "P-BKK",
      name: "กรุงเทพมหานคร",
      nameEn: "Bangkok",
      x: 180,
      y: 220,
      region: "Central",
      stockStability: 95,
      donorsCount: 15420,
      hospitalsCount: 42,
      centersCount: 8,
      activeRequests: 0,
      aiPrediction: "สต็อกเสถียรภาพสูง สำรองเพียงพอ 21 วัน",
      aiPredictionEn: "Highly stable inventory. Safe reserves for 21 days.",
      riskDays: 21
    },
    {
      id: "P-CM",
      name: "เชียงใหม่",
      nameEn: "Chiang Mai",
      x: 100,
      y: 80,
      region: "North",
      stockStability: 82,
      donorsCount: 4850,
      hospitalsCount: 12,
      centersCount: 3,
      activeRequests: 1,
      aiPrediction: "กลุ่มเลือด A- เริ่มตึงตัว คาดว่าต้องการเพิ่มใน 6 วัน",
      aiPredictionEn: "Group A- tightening. Action needed in 6 days.",
      riskDays: 6
    },
    {
      id: "P-KK",
      name: "ขอนแก่น",
      nameEn: "Khon Kaen",
      x: 280,
      y: 150,
      region: "Northeast",
      stockStability: 78,
      donorsCount: 5210,
      hospitalsCount: 15,
      centersCount: 4,
      activeRequests: 0,
      aiPrediction: "ภาพรวมมั่นคงดี อัตราจัดหาโลหิตเติบโต 3.4%",
      aiPredictionEn: "Overall stable. Supply intake growth of 3.4%.",
      riskDays: 18
    },
    {
      id: "P-CHB",
      name: "ชลบุรี",
      nameEn: "Chonburi",
      x: 220,
      y: 260,
      region: "East",
      stockStability: 88,
      donorsCount: 3940,
      hospitalsCount: 8,
      centersCount: 2,
      activeRequests: 0,
      aiPrediction: "สต็อกอยู่ในเกณฑ์ปกติ มีโลหิต O+ สำรองจำนวนมาก",
      aiPredictionEn: "Normal reserves. High volume of O+ in stock.",
      riskDays: 14
    },
    {
      id: "P-PKT",
      name: "ภูเก็ต",
      nameEn: "Phuket",
      x: 90,
      y: 380,
      region: "South",
      stockStability: 64,
      donorsCount: 1980,
      hospitalsCount: 6,
      centersCount: 2,
      activeRequests: 0,
      aiPrediction: "กลุ่มเลือดหายาก O- ขาดแคลนสะสม คาดวิกฤตใน 8 วัน",
      aiPredictionEn: "Rare group O- depleted. Deficit predicted in 8 days.",
      riskDays: 8
    },
    {
      id: "P-YLA",
      name: "ยะลา",
      nameEn: "Yala",
      x: 140,
      y: 440,
      region: "SouthernBorder",
      stockStability: 28, // Critical stock Stability
      donorsCount: 840,
      hospitalsCount: 4,
      centersCount: 1,
      activeRequests: 2,
      aiPrediction: "วิกฤตขั้นสูง! กลุ่ม AB- และ O- ขาดแคลนอย่างหนักใน 3 วัน",
      aiPredictionEn: "CRITICAL! AB- & O- shortfalls predicted in 3 days.",
      riskDays: 3
    }
  ];

  // Selected province state (default: Bangkok)
  const [selectedProvince, setSelectedProvince] = useState<ProvinceNode>(provinceNodes[0]);

  // Determine heatmap color based on stock stability
  const getHeatmapColor = (stability: number) => {
    if (stability > 90) return "text-emerald-500 fill-emerald-500 bg-emerald-500";
    if (stability > 70) return "text-yellow-500 fill-yellow-500 bg-yellow-500";
    if (stability > 40) return "text-orange-500 fill-orange-500 bg-orange-500";
    return "text-red-600 fill-red-600 bg-red-600";
  };

  const getHeatmapBorderColor = (stability: number) => {
    if (stability > 90) return "border-emerald-500/35 ring-emerald-500/20";
    if (stability > 70) return "border-yellow-500/35 ring-yellow-500/20";
    if (stability > 40) return "border-orange-500/35 ring-orange-500/20";
    return "border-red-500/35 ring-red-500/20";
  };

  return (
    <div id="smart-blood-map-container" className="flex-1 p-4 sm:p-5 lg:p-6 space-y-4 overflow-y-auto">
      
      {/* Title Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
        <div>
          <span className="text-red-600 dark:text-red-400 font-extrabold text-3xs uppercase tracking-widest">{t.menuMap}</span>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white font-sans">{t.mapTitle}</h1>
          <p className="text-3xs text-slate-500 dark:text-slate-400 mt-0.5">{t.mapSubtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* Left Grid: SVG Thailand Map & Layer Toggles (Col-span-7) */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800/80 shadow-sm relative">
          
          {/* Layer Control Header Widget */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800/50 pb-3">
            <span className="text-[10px] font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <Layers className="h-4 w-4 text-red-600" />
              LAYER CONTROL
            </span>
            <div className="flex flex-wrap gap-2">
              
              {/* Toggle Heatmap */}
              <button
                onClick={() => setHeatmapMode(!heatmapMode)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold border transition-all cursor-pointer ${
                  heatmapMode 
                    ? 'bg-rose-50 border-rose-200 text-rose-700 dark:bg-rose-950/40 dark:border-rose-900 dark:text-rose-400' 
                    : 'bg-slate-50 border-slate-200 text-slate-500 dark:bg-slate-850 dark:border-slate-800 dark:text-slate-400'
                }`}
              >
                {language === 'th' ? 'โหมดฮีทแมพ' : 'Heatmap Mode'}
              </button>

              <label className="flex items-center gap-1 px-2 py-1 bg-slate-50 dark:bg-slate-850 border border-slate-200/50 dark:border-slate-800 rounded-lg text-[10px] font-bold text-slate-600 dark:text-slate-400 cursor-pointer">
                <input type="checkbox" checked={showDonors} onChange={() => setShowDonors(!showDonors)} className="accent-red-600 h-3 w-3" />
                {t.layerDonors}
              </label>

              <label className="flex items-center gap-1 px-2 py-1 bg-slate-50 dark:bg-slate-850 border border-slate-200/50 dark:border-slate-800 rounded-lg text-[10px] font-bold text-slate-600 dark:text-slate-400 cursor-pointer">
                <input type="checkbox" checked={showHospitals} onChange={() => setShowHospitals(!showHospitals)} className="accent-red-600 h-3 w-3" />
                {t.layerHospitals}
              </label>

              <label className="flex items-center gap-1 px-2 py-1 bg-slate-50 dark:bg-slate-850 border border-slate-200/50 dark:border-slate-800 rounded-lg text-[10px] font-bold text-slate-600 dark:text-slate-400 cursor-pointer">
                <input type="checkbox" checked={showEmergency} onChange={() => setShowEmergency(!showEmergency)} className="accent-red-600 h-3 w-3" />
                {t.layerEmergency}
              </label>

            </div>
          </div>

          {/* Interactive SVG Canvas */}
          <div className="relative flex-1 min-h-[440px] flex items-center justify-center p-2">
            
            <svg 
              viewBox="0 0 380 520" 
              className="w-full max-w-[310px] h-auto drop-shadow-xl transition-all"
              style={{ maxHeight: '440px' }}
            >
              {/* Elegant Simplified Abstract Map of Thailand Path */}
              <g id="thailand-abstract-paths" className="opacity-80 dark:opacity-60">
                {/* Northern Zone */}
                <path 
                  d="M100,50 L160,60 L140,110 L80,120 L70,80 Z" 
                  fill={heatmapMode ? 'rgba(234, 179, 8, 0.15)' : 'rgba(226, 232, 240, 0.4)'} 
                  stroke="rgba(234, 179, 8, 0.4)" 
                  strokeWidth="1.5" 
                />
                {/* Isan Zone */}
                <path 
                  d="M160,60 L240,100 L320,130 L280,210 L190,190 L140,110 Z" 
                  fill={heatmapMode ? 'rgba(234, 179, 8, 0.15)' : 'rgba(226, 232, 240, 0.4)'} 
                  stroke="rgba(234, 179, 8, 0.4)" 
                  strokeWidth="1.5" 
                />
                {/* Central / Bangkok Zone */}
                <path 
                  d="M140,110 L190,190 L210,230 L160,240 L130,180 Z" 
                  fill={heatmapMode ? 'rgba(16, 185, 129, 0.15)' : 'rgba(226, 232, 240, 0.4)'} 
                  stroke="rgba(16, 185, 129, 0.4)" 
                  strokeWidth="1.5" 
                />
                {/* Eastern Zone */}
                <path 
                  d="M190,190 L280,210 L250,270 L210,230 Z" 
                  fill={heatmapMode ? 'rgba(16, 185, 129, 0.12)' : 'rgba(226, 232, 240, 0.4)'} 
                  stroke="rgba(16, 185, 129, 0.4)" 
                  strokeWidth="1.5" 
                />
                {/* Southern Zone */}
                <path 
                  d="M160,240 L140,300 L110,360 L80,410 L100,420 L130,360 L180,240 Z" 
                  fill={heatmapMode ? 'rgba(249, 115, 22, 0.15)' : 'rgba(226, 232, 240, 0.4)'} 
                  stroke="rgba(249, 115, 22, 0.4)" 
                  strokeWidth="1.5" 
                />
                {/* Deep South Border Zone */}
                <path 
                  d="M80,410 L120,430 L160,470 L140,510 L110,480 L100,420 Z" 
                  fill={heatmapMode ? 'rgba(220, 38, 38, 0.18)' : 'rgba(226, 232, 240, 0.4)'} 
                  stroke="rgba(220, 38, 38, 0.5)" 
                  strokeWidth="2" 
                />
              </g>

              {/* Geographic Connection Lines for Visual Depth */}
              <line x1="180" y1="220" x2="100" y2="80" stroke="rgba(220, 38, 38, 0.08)" strokeDasharray="4 4" />
              <line x1="180" y1="220" x2="280" y2="150" stroke="rgba(220, 38, 38, 0.08)" strokeDasharray="4 4" />
              <line x1="180" y1="220" x2="140" y2="440" stroke="rgba(220, 38, 38, 0.08)" strokeDasharray="4 4" />

              {/* Render Province Nodes (Circles with pulsating halos) */}
              {provinceNodes.map((p) => {
                const isSelected = selectedProvince.id === p.id;
                const statusColor = getHeatmapColor(p.stockStability);
                const isCritical = p.stockStability < 40;

                return (
                  <g 
                    key={p.id} 
                    className="cursor-pointer group/node"
                    onClick={() => setSelectedProvince(p)}
                  >
                    {/* Ring Halo */}
                    <circle 
                      cx={p.x} 
                      cy={p.y} 
                      r={isSelected ? 14 : 9} 
                      className={`fill-none stroke-2 transition-all duration-300 ${
                        isCritical ? 'animate-ping' : ''
                      } ${
                        statusColor
                      } opacity-40`}
                    />
                    {/* Solid Inner Circle */}
                    <circle 
                      cx={p.x} 
                      cy={p.y} 
                      r={isSelected ? 7 : 4} 
                      className={`${statusColor} transition-all duration-300 stroke-2 stroke-white dark:stroke-slate-950`}
                    />

                    {/* Secondary Icon Indicators on map layer */}
                    {showEmergency && p.activeRequests > 0 && (
                      <g transform={`translate(${p.x + 8}, ${p.y - 8})`}>
                        <circle r="5" className="fill-red-600 stroke-1 stroke-white" />
                        <text y="1.5" textAnchor="middle" className="text-[6px] font-extrabold fill-white font-sans">
                          {p.activeRequests}
                        </text>
                      </g>
                    )}

                    {/* Pop-up label on map hover */}
                    <text
                      x={p.x}
                      y={p.y - 12}
                      textAnchor="middle"
                      className={`text-[8px] font-bold fill-slate-700 dark:fill-slate-300 transition-all font-sans ${
                        isSelected ? 'text-[9px] font-black fill-red-600 dark:fill-red-400' : 'opacity-80'
                      }`}
                    >
                      {language === 'th' ? p.name : p.nameEn}
                    </text>
                  </g>
                );
              })}

            </svg>

            {/* Float Prompt instruction */}
            <div className="absolute bottom-2 left-2 bg-slate-900/95 text-white text-[8px] font-bold px-2 py-1 rounded-lg flex items-center gap-1 shadow-xl">
              <Compass className="h-2.5 w-2.5 text-red-400 animate-spin" />
              <span>{t.clickProvincePrompt}</span>
            </div>

          </div>

          {/* Map Legend Indicator */}
          <div className="border-t border-slate-100 dark:border-slate-800/50 pt-3 mt-1.5">
            <span className="text-[9px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest">{t.mapLegendTitle}</span>
            <div className="flex flex-wrap gap-3 mt-1.5">
              <div className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                <span className="text-[9px] font-semibold text-slate-600 dark:text-slate-400">{t.legendEnough}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-yellow-500"></span>
                <span className="text-[9px] font-semibold text-slate-600 dark:text-slate-400">{t.legendMedium}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-orange-500"></span>
                <span className="text-[9px] font-semibold text-slate-600 dark:text-slate-400">{t.legendLow}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-red-600 animate-pulse"></span>
                <span className="text-[9px] font-semibold text-slate-600 dark:text-slate-400">{t.legendCritical}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Grid: Selected Province Board (Col-span-5) */}
        <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
          
          {/* Provincial Board Card */}
          <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-4 flex-1">
            
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/50 pb-3">
              <div>
                <span className="text-[9px] font-bold text-red-600 dark:text-red-400 uppercase tracking-widest">{t.selectedProvinceData}</span>
                <h2 className="text-lg font-black text-slate-800 dark:text-slate-100 leading-tight">
                  {language === 'th' ? selectedProvince.name : selectedProvince.nameEn}
                </h2>
                <p className="text-3xs text-slate-400 dark:text-slate-500">เขตรับผิดชอบสาธารณสุขที่ {selectedProvince.region === 'North' ? '1' : selectedProvince.region === 'Northeast' ? '4' : '12'}</p>
              </div>

              {/* Stock Stability KPI badge */}
              <div className={`p-2 rounded-xl border text-center shrink-0 min-w-[70px] ${
                selectedProvince.stockStability > 70 
                  ? 'bg-emerald-50 border-emerald-100 dark:bg-emerald-950/20 dark:border-emerald-900/30' 
                  : selectedProvince.stockStability > 40
                  ? 'bg-yellow-50 border-yellow-100 dark:bg-yellow-950/20 dark:border-yellow-900/30'
                  : 'bg-red-50 border-red-100 dark:bg-red-950/20 dark:border-red-900/30'
              }`}>
                <span className="block text-3xs font-extrabold text-slate-400 uppercase">STABILITY</span>
                <span className={`text-base font-black font-sans ${
                  selectedProvince.stockStability > 70 ? 'text-emerald-600 dark:text-emerald-400' :
                  selectedProvince.stockStability > 40 ? 'text-yellow-600 dark:text-yellow-500' : 'text-red-600 dark:text-red-400'
                }`}>
                  {selectedProvince.stockStability}%
                </span>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-2.5 bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-200/10 text-left">
                <span className="text-3xs text-slate-400 dark:text-slate-500 block uppercase font-extrabold">Registered Donors</span>
                <strong className="text-xs text-slate-800 dark:text-slate-100 font-sans">{selectedProvince.donorsCount}</strong>
              </div>
              <div className="p-2.5 bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-200/10 text-left">
                <span className="text-3xs text-slate-400 dark:text-slate-500 block uppercase font-extrabold">Active Hospitals</span>
                <strong className="text-xs text-slate-800 dark:text-slate-100 font-sans">{selectedProvince.hospitalsCount}</strong>
              </div>
              <div className="p-2.5 bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-200/10 text-left">
                <span className="text-3xs text-slate-400 dark:text-slate-500 block uppercase font-extrabold">Donation Centers</span>
                <strong className="text-xs text-slate-800 dark:text-slate-100 font-sans">{selectedProvince.centersCount}</strong>
              </div>
              <div className="p-2.5 bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-200/10 text-left">
                <span className="text-3xs text-slate-400 dark:text-slate-500 block uppercase font-extrabold">Emergencies Today</span>
                <strong className={`text-xs font-sans font-black ${
                  selectedProvince.activeRequests > 0 ? 'text-red-600 animate-pulse' : 'text-slate-500'
                }`}>{selectedProvince.activeRequests}</strong>
              </div>
            </div>

            {/* AI Core Cognitive Forecast Panel */}
            <div className="p-3 rounded-xl bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-950/20 dark:to-slate-900/40 border border-purple-100 dark:border-purple-900/30 space-y-2">
              <div className="flex items-center gap-1.5 text-purple-700 dark:text-purple-400">
                <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-wider">AI COGNITIVE PREDICTION</span>
              </div>
              
              <p className="text-[10px] font-bold text-slate-700 dark:text-slate-300 leading-relaxed font-sans text-left">
                {language === 'th' ? selectedProvince.aiPrediction : selectedProvince.aiPredictionEn}
              </p>

              {/* Status and Risk Days indicators */}
              <div className="flex items-center justify-between pt-1 border-t border-purple-200/40 dark:border-purple-800/20 text-3xs">
                <span className="text-slate-400 flex items-center gap-1">
                  <Info className="h-3 w-3" />
                  {language === 'th' ? 'ระดับเสี่ยงคลังขาด' : 'Shortage Risk Cycle'}
                </span>
                <span className={`font-extrabold px-1 py-0.5 rounded ${
                  selectedProvince.riskDays <= 3 ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400' :
                  selectedProvince.riskDays <= 8 ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400' :
                  'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
                }`}>
                  {selectedProvince.riskDays <= 3 ? (language === 'th' ? 'เสี่ยงขั้นวิกฤต' : 'Critical') :
                   selectedProvince.riskDays <= 8 ? (language === 'th' ? 'เสี่ยงปานกลาง' : 'Warning') :
                   (language === 'th' ? 'เสถียรปกติ' : 'Stable')} ({selectedProvince.riskDays} Days)
                </span>
              </div>
            </div>

            {/* Nearby hospitals listed inside the province */}
            <div className="space-y-1.5 text-left">
              <h3 className="text-3xs font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest">LOCAL HOSPITALS LISTING</h3>
              <div className="space-y-1.5 max-h-[140px] overflow-y-auto pr-1">
                {hospitals
                  .filter(h => h.provinceEn.toLowerCase() === selectedProvince.nameEn.toLowerCase() || h.province === selectedProvince.name)
                  .map(h => (
                    <div key={h.id} className="p-2 rounded-lg border border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/20 flex items-center justify-between text-[10px]">
                      <div>
                        <strong className="block text-slate-700 dark:text-slate-300 font-extrabold">{language === 'th' ? h.name : h.nameEn}</strong>
                        <span className="text-3xs text-slate-400 font-medium">Phone: {h.phone}</span>
                      </div>
                      <span className="text-3xs bg-red-50 dark:bg-red-950/20 px-1.5 py-0.5 rounded font-extrabold text-red-600 dark:text-red-400">
                        O+ Stock: {h.stock["O+"] || 0} U
                      </span>
                    </div>
                  ))}
              </div>
            </div>

          </div>

          {/* Help Notice banner */}
          <div className="p-3 bg-red-50/50 dark:bg-red-950/15 border border-red-100/30 dark:border-red-900/20 rounded-xl flex items-start gap-2">
            <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
            <div className="text-left text-3xs leading-relaxed text-slate-600 dark:text-slate-400">
              <strong className="font-bold text-red-700 dark:text-red-400 block">{language === 'th' ? 'สัญญาณเตือนภัยพิกัด' : 'Geospatial Warning Info'}</strong>
              {language === 'th' 
                ? 'จังหวัดที่มีอัตราเสถียรภาพต่ำกว่า 40% จะเปลี่ยนเป็นสีแดงกะพริบโดยอัตโนมัติ เพื่อกระตุ้นระบบกระจายส่งด่วนจากสภากาชาดส่วนกลางทันที' 
                : 'Regions with stock stability index below 40% immediately trigger pulsating alerts to request direct centralized support from Bangkok HQ.'}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
