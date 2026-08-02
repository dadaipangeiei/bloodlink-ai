import { useState } from 'react';
import { translations } from '../types';
import { 
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { 
  FileSpreadsheet, Download, RefreshCw, BarChart3, 
  TrendingUp, Calendar, AlertCircle, HeartHandshake, CheckCircle 
} from 'lucide-react';

interface AnalyticsViewProps {
  language: 'th' | 'en';
}

export default function AnalyticsView({ language }: AnalyticsViewProps) {
  const t = translations[language];

  const [generatingReport, setGeneratingReport] = useState(false);
  const [reportSuccess, setReportSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'regional' | 'campaigns'>('overview');

  // Chart 1: Blood Type Distribution in National Reserves
  const bloodTypeData = [
    { name: 'O+', units: 4820, fill: '#D90429' },
    { name: 'A+', units: 3650, fill: '#E63946' },
    { name: 'B+', units: 4120, fill: '#F15B6C' },
    { name: 'AB+', units: 2180, fill: '#FF8A96' },
    { name: 'O-', units: 580, fill: '#9B0016' },
    { name: 'A-', units: 420, fill: '#B8001F' },
    { name: 'B-', units: 490, fill: '#C90022' },
    { name: 'AB-', units: 140, fill: '#5E000A' },
  ];

  // Chart 2: Monthly Donation Trends (1st Half of 2026)
  const monthlyTrends = [
    { month: language === 'th' ? 'ม.ค.' : 'Jan', donors: 3820, target: 4000, shortageRisk: 10 },
    { month: language === 'th' ? 'ก.พ.' : 'Feb', donors: 4100, target: 4000, shortageRisk: 5 },
    { month: language === 'th' ? 'มี.ค.' : 'Mar', donors: 4500, target: 4500, shortageRisk: 3 },
    { month: language === 'th' ? 'เม.ย.' : 'Apr', donors: 5200, target: 4500, shortageRisk: 0 },
    { month: language === 'th' ? 'พ.ค.' : 'May', donors: 3900, target: 5000, shortageRisk: 12 },
    { month: language === 'th' ? 'มิ.ย.' : 'Jun', donors: 4850, target: 5000, shortageRisk: 4 },
  ];

  // Chart 3: Province Comparison (Active Donors vs Needed Units)
  const provinceComparison = [
    { province: language === 'th' ? 'กรุงเทพฯ' : 'Bangkok', active: 15420, needed: 12000 },
    { province: language === 'th' ? 'เชียงใหม่' : 'Chiang Mai', active: 4850, needed: 5200 },
    { province: language === 'th' ? 'ขอนแก่น' : 'Khon Kaen', active: 5210, needed: 4100 },
    { province: language === 'th' ? 'ชลบุรี' : 'Chonburi', active: 3940, needed: 3500 },
    { province: language === 'th' ? 'ภูเก็ต' : 'Phuket', active: 1980, needed: 2400 },
    { province: language === 'th' ? 'ยะลา' : 'Yala', active: 840, needed: 2200 },
  ];

  // Chart 4: Rare Blood Deficit Statistics (Negative Rh- Factor)
  const rareBloodData = [
    { name: 'O- Rh Negative', current: 15, optimal: 50 },
    { name: 'A- Rh Negative', current: 12, optimal: 30 },
    { name: 'B- Rh Negative', current: 8, optimal: 30 },
    { name: 'AB- Rh Negative', current: 3, optimal: 20 },
  ];

  // Colors for charts
  const COLORS = ['#D90429', '#E63946', '#F15B6C', '#FF8A96', '#9B0016', '#B8001F', '#C90022', '#5E000A'];

  // Trigger report simulation
  const handleGenerateReport = () => {
    setGeneratingReport(true);
    setTimeout(() => {
      setGeneratingReport(false);
      setReportSuccess(true);
      setTimeout(() => setReportSuccess(false), 4000);
    }, 1500);
  };

  return (
    <div id="analytics-view-root" className="flex-1 p-4 sm:p-5 lg:p-6 space-y-4 overflow-y-auto">
      
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <span className="text-red-600 dark:text-red-400 font-extrabold text-3xs uppercase tracking-widest">{t.menuAnalytics}</span>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white font-sans">{language === 'th' ? 'ระบบสถิติเชิงปริมาณโลหิต' : 'Clinical Blood Analytics & Trends'}</h1>
          <p className="text-3xs text-slate-500 dark:text-slate-400 mt-0.5">
            {language === 'th' ? 'รายงานข้อมูลสรุปคลังสำรอง อัตราการจัดส่ง และแนวโน้มพฤติกรรมการบริจาค' : 'Real-time and historic trends outlining donor retention, deficits, and national performance metrics.'}
          </p>
        </div>

        {/* Generate Report Buttons */}
        <div className="flex gap-2">
          <button
            id="export-statistics-btn"
            onClick={handleGenerateReport}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 px-3 py-1.5 text-2xs font-bold shadow-sm hover:bg-slate-50 dark:hover:bg-slate-850 cursor-pointer"
          >
            <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-600" />
            <span>CSV Excel</span>
          </button>
          <button
            id="generate-national-report-btn"
            onClick={handleGenerateReport}
            disabled={generatingReport}
            className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white px-3 py-1.5 text-2xs font-bold shadow-sm cursor-pointer"
          >
            {generatingReport ? (
              <RefreshCw className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Download className="h-3.5 w-3.5" />
            )}
            <span>{t.generateReportBtn}</span>
          </button>
        </div>
      </div>

      {/* Success Modal Notification */}
      {reportSuccess && (
        <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30 rounded-lg flex items-center gap-2 animate-in fade-in duration-200 text-left">
          <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <div className="text-3xs">
            <strong className="font-extrabold text-emerald-800 dark:text-emerald-400">{t.success}</strong>
            <span className="block text-slate-500 dark:text-slate-400 mt-0.5">{t.generateSuccess}</span>
          </div>
        </div>
      )}

      {/* Categories Switch tabs */}
      <div className="flex border-b border-slate-200/50 dark:border-slate-800/60 pb-px">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-3.5 py-1.5 text-2xs font-extrabold border-b-2 transition-all cursor-pointer ${
            activeTab === 'overview'
              ? 'border-red-600 text-red-600 dark:border-red-400 dark:text-red-400'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          {language === 'th' ? 'ภาพรวมสต็อกประเทศ' : 'National Stock Overview'}
        </button>
        <button
          onClick={() => setActiveTab('regional')}
          className={`px-3.5 py-1.5 text-2xs font-extrabold border-b-2 transition-all cursor-pointer ${
            activeTab === 'regional'
              ? 'border-red-600 text-red-600 dark:border-red-400 dark:text-red-400'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          {language === 'th' ? 'เปรียบเทียบระดับภูมิภาค' : 'Regional Demographics'}
        </button>
        <button
          onClick={() => setActiveTab('campaigns')}
          className={`px-3.5 py-1.5 text-2xs font-extrabold border-b-2 transition-all cursor-pointer ${
            activeTab === 'campaigns'
              ? 'border-red-600 text-red-600 dark:border-red-400 dark:text-red-400'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          {language === 'th' ? 'สถิติหมู่เลือดหายาก' : 'Rare Blood & Special Factor'}
        </button>
      </div>

      {/* Analytics Main Viewports */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          
          {/* Chart Card 1: National Blood Type Distribution */}
          <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xs font-black text-slate-800 dark:text-slate-200">
                  {language === 'th' ? 'การกระจายปริมาณโลหิตสำรองตามหมู่โลหิต' : 'National Blood Type Reserves (Units)'}
                </h3>
                <p className="text-3xs text-slate-400">สต็อกรวมทั่วประเทศ ณ สภากาชาดและคลังเครือข่าย</p>
              </div>
              <BarChart3 className="h-4.5 w-4.5 text-red-600" />
            </div>

            <div className="h-72 w-full text-3xs font-mono">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={bloodTypeData} margin={{ top: 15, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F022" />
                  <XAxis dataKey="name" stroke="#94A3B8" fontSize={9} tickLine={false} />
                  <YAxis stroke="#94A3B8" fontSize={9} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}
                    labelClassName="font-extrabold text-slate-800 text-3xs"
                  />
                  <Bar dataKey="units" radius={[4, 4, 0, 0]}>
                    {bloodTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart Card 2: Monthly Trends */}
          <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xs font-black text-slate-800 dark:text-slate-200">
                  {language === 'th' ? 'แนวโน้มการผู้บริจาคโลหิตสะสมเทียบเป้าหมายคลัง' : 'Monthly Donor Intake vs Demand target'}
                </h3>
                <p className="text-3xs text-slate-400">เปรียบเทียบโควตาเป้าหมายรับบริจาคกับสถิติตามเวลาจริง</p>
              </div>
              <TrendingUp className="h-4.5 w-4.5 text-emerald-600" />
            </div>

            <div className="h-72 w-full text-3xs font-mono">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyTrends} margin={{ top: 15, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorDonors" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#D90429" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#D90429" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F022" />
                  <XAxis dataKey="month" stroke="#94A3B8" fontSize={9} tickLine={false} />
                  <YAxis stroke="#94A3B8" fontSize={9} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none' }} />
                  <Legend verticalAlign="top" height={28} iconType="circle" wrapperStyle={{ fontSize: '9px' }} />
                  <Area type="monotone" name={language === 'th' ? 'ผู้บริจาคจริง' : 'Actual Donors'} dataKey="donors" stroke="#D90429" strokeWidth={2.5} fillOpacity={1} fill="url(#colorDonors)" />
                  <Line type="monotone" name={language === 'th' ? 'เกณฑ์ปลอดภัยขั้นต่ำ' : 'Optimal Target'} dataKey="target" stroke="#94A3B8" strokeDasharray="4 4" strokeWidth={1.5} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      )}

      {activeTab === 'regional' && (
        <div className="space-y-4">
          
          {/* Chart Card 3: Province Comparison */}
          <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xs font-black text-slate-800 dark:text-slate-200">
                  {language === 'th' ? 'ดัชนีเปรียบเทียบผู้บริจาคแอคทีฟและความต้องการระดับจังหวัด' : 'Provincial Demographics: Active Donors vs Demand'}
                </h3>
                <p className="text-3xs text-slate-400">วิเคราะห์เพื่อกระจายคลังไปยังจังหวัดที่มีสัดส่วนผู้รับสูงกว่าผู้ให้</p>
              </div>
              <Calendar className="h-4.5 w-4.5 text-red-600" />
            </div>

            <div className="h-80 w-full text-3xs font-mono">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={provinceComparison} margin={{ top: 15, right: 10, left: -15, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F022" />
                  <XAxis dataKey="province" stroke="#94A3B8" fontSize={9} tickLine={false} />
                  <YAxis stroke="#94A3B8" fontSize={9} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none' }} />
                  <Legend verticalAlign="top" height={28} wrapperStyle={{ fontSize: '9px' }} />
                  <Bar name={language === 'th' ? 'ผู้บริจาคลงทะเบียนแล้ว (คน)' : 'Registered Donors'} dataKey="active" fill="#D90429" radius={[4, 4, 0, 0]} />
                  <Bar name={language === 'th' ? 'โลหิตที่ถูกขอใช้ (ยูนิต)' : 'Requested Units'} dataKey="needed" fill="#1E293B" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      )}

      {activeTab === 'campaigns' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          
          {/* Chart Card 4: Rare Blood Factors Rh Negative (Col 7) */}
          <div className="lg:col-span-7 rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-3">
            <div>
              <h3 className="text-xs font-black text-slate-800 dark:text-slate-200">
                {language === 'th' ? 'สถิติโลหิตหมู่พิเศษหายาก (Rh Negative)' : 'Rh- Rare Blood Inventory vs Target'}
              </h3>
              <p className="text-3xs text-slate-400">กลุ่มโลหิตหายากที่มีอัตราจัดหาต่ำกว่า 10% ของเคสทั่วไป</p>
            </div>

            <div className="h-72 w-full text-3xs font-mono">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={rareBloodData} layout="vertical" margin={{ top: 15, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F022" />
                  <XAxis type="number" stroke="#94A3B8" fontSize={9} tickLine={false} />
                  <YAxis dataKey="name" type="category" stroke="#94A3B8" fontSize={8} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '8px' }} />
                  <Legend wrapperStyle={{ fontSize: '9px' }} />
                  <Bar name={language === 'th' ? 'สต็อกพร้อมใช้ปัจจุบัน' : 'Current Stock'} dataKey="current" fill="#D90429" radius={[0, 4, 4, 0]} />
                  <Bar name={language === 'th' ? 'เป้าหมายความมั่นคงคลัง' : 'Target Buffer'} dataKey="optimal" fill="#94A3B8" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pie Chart Representation (Col 5) */}
          <div className="lg:col-span-5 rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800/80 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-black text-slate-800 dark:text-slate-200">
                {language === 'th' ? 'สัดส่วนกลุ่มโลหิตสะสม' : 'Distribution Demographics'}
              </h3>
              <p className="text-3xs text-slate-400">อัตราส่วนผู้บริจาคตามกลุ่มโลหิตหลัก</p>
            </div>

            <div className="h-56 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={bloodTypeData.slice(0, 4)} // major blood types
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={3}
                    dataKey="units"
                  >
                    {bloodTypeData.slice(0, 4).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Micro details panel */}
            <div className="grid grid-cols-2 gap-2 mt-3 border-t border-slate-100 dark:border-slate-800/50 pt-3">
              {bloodTypeData.slice(0, 4).map((item, index) => (
                <div key={item.name} className="flex items-center gap-1 text-[10px]">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.fill }} />
                  <span className="text-slate-500 font-extrabold">{item.name}:</span>
                  <strong className="text-slate-800 dark:text-slate-200">{item.units} U</strong>
                </div>
              ))}
            </div>

          </div>

        </div>
      )}

      {/* Campaign Performance Summary Cards */}
      <div className="rounded-xl bg-slate-50 dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 text-left">
        <div className="space-y-0.5">
          <span className="text-[9px] font-extrabold text-red-600 dark:text-red-400 uppercase tracking-widest">PROACTIVE CAMPAIGNS HEALTH</span>
          <h4 className="text-xs font-black text-slate-800 dark:text-slate-100">
            {language === 'th' ? 'อัตราความสำเร็จของแคมเปญบริจาคโลหิตช่วงภัยพิบัติ' : 'Disaster Relief Campaign Performance Metrics'}
          </h4>
          <p className="text-3xs text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
            {language === 'th' ? 'การจัดตั้งแคมเปญเคลื่อนที่เชิงรุกของ AI ร่วมกับห้างค้าปลีกชั้นนำ ช่วยกู้คืนสมดุลคลังเลือดขาดแคลนในพื้นที่วิกฤตได้เฉลี่ย 94.2% ภายใน 5 วันทำการ' : 'AI-coordinated recruitment with major local department stores recovered critical regional shortage margins by an average of 94.2% in 5 days.'}
          </p>
        </div>
        <div className="p-3 bg-white dark:bg-slate-950 border border-slate-200/55 dark:border-slate-800/80 rounded-xl text-center shrink-0 min-w-[120px]">
          <span className="text-[9px] text-slate-400 block uppercase font-black">AI EFFICIENCY</span>
          <strong className="text-xl font-extrabold text-red-600 dark:text-red-400 font-sans">+94.2%</strong>
          <span className="block text-[9px] text-slate-400 mt-0.5">Success Ratio</span>
        </div>
      </div>

    </div>
  );
}
