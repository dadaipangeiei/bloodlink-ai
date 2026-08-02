import { translations } from '../types';
import { 
  Heart, Users, Building2, ShieldCheck, Zap, BarChart, 
  Sparkles, BrainCircuit, MapPin, ChevronRight, Activity, Award
} from 'lucide-react';

interface LandingPageProps {
  language: 'th' | 'en';
  setView: (view: any) => void;
  stats: {
    donors: number;
    hospitals: number;
    centers: number;
    livesSaved: number;
    emergencies: number;
  };
}

export default function LandingPage({ language, setView, stats }: LandingPageProps) {
  const t = translations[language];

  // Helper function to format numbers beautifully
  const formatNum = (num: number) => {
    return new Intl.NumberFormat().format(num);
  };

  return (
    <div id="landing-page-root" className="flex-1 overflow-y-auto scroll-smooth">
      
      {/* Premium Hero Section */}
      <section className="relative overflow-hidden bg-white dark:bg-slate-950 py-10 sm:py-14 border-b border-rose-50/50 dark:border-slate-900/40">
        
        {/* Dynamic mesh gradients for high-end aesthetic */}
        <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
          <div className="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-rose-200 to-red-600 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72rem]"></div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Title & Description */}
            <div className="lg:col-span-7 text-left space-y-4">
              
              <div className="inline-flex items-center gap-1 rounded bg-rose-50 dark:bg-rose-950/40 px-2.5 py-0.5 text-3xs font-extrabold text-rose-700 dark:text-rose-400 border border-rose-200/40 dark:border-rose-900/20">
                <Sparkles className="h-3 w-3 text-red-600 dark:text-red-400" />
                <span>{language === 'th' ? 'ชนะเลิศอันดับหนึ่งนวัตกรรมสุขภาพดิจิทัล' : 'First Place in Digital Health Innovation'}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white font-sans leading-none">
                <span className="block text-red-600">{t.heroTitle}</span>
                <span className="text-xl sm:text-3xl font-semibold text-slate-800 dark:text-slate-100 mt-1.5 block">
                  {t.heroSubtitle}
                </span>
              </h1>

              <p className="text-2xs sm:text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xl font-sans">
                {t.heroDesc}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-2.5 pt-2">
                <button
                  id="hero-register-donor-btn"
                  onClick={() => setView('register')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white px-4 py-2 text-2xs font-bold shadow hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <Heart className="h-4 w-4 text-white animate-pulse" />
                  {t.btnRegisterDonor}
                </button>
                <button
                  id="hero-find-blood-btn"
                  onClick={() => setView('hospitals')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/85 px-4 py-2 text-2xs font-bold shadow-sm hover:-translate-y-0.5 transition-all border border-slate-200/60 dark:border-slate-800 cursor-pointer"
                >
                  <Activity className="h-4 w-4 text-red-600" />
                  {t.btnFindBlood}
                </button>
                <button
                  id="hero-explore-dashboard-btn"
                  onClick={() => setView('dashboard')}
                  className="inline-flex items-center justify-center gap-1 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-red-700 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-955 px-4 py-2 text-2xs font-bold hover:-translate-y-0.5 transition-all cursor-pointer border border-rose-200/40 dark:border-rose-900/10"
                >
                  <span>{t.btnExploreDashboard}</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>

            </div>

            {/* Right Column: Premium AI Interactive Visualizer Card */}
            <div className="lg:col-span-5 relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-red-500 to-rose-600 opacity-20 blur-3xl -z-10 rounded-full"></div>
              
              <div className="relative rounded-xl bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border border-white/40 dark:border-slate-800 shadow-sm p-4 overflow-hidden">
                
                {/* Visualizer header */}
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/50 pb-2.5 mb-2.5">
                  <div className="flex items-center gap-1.5">
                    <div className="h-7 w-7 rounded-lg bg-purple-500/10 flex items-center justify-center">
                      <BrainCircuit className="h-3.5 w-3.5 text-purple-600" />
                    </div>
                    <div className="text-left">
                      <span className="text-3xs font-extrabold text-slate-800 dark:text-slate-200 block uppercase">AI MATCHING ENGINE</span>
                      <p className="text-[8px] font-bold text-purple-600 dark:text-purple-400 uppercase leading-none">ACTIVE COGNITIVE SEARCH</p>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1 rounded bg-emerald-50 dark:bg-emerald-950/30 px-1.5 py-0.5 text-[8px] font-bold text-emerald-700 dark:text-emerald-400 border border-emerald-200/40">
                    <span className="h-1 w-1 rounded-full bg-emerald-500 animate-ping"></span>
                    ONLINE
                  </div>
                </div>

                {/* Simulated Realtime AI Matching Output */}
                <div className="space-y-2">
                  <div className="rounded-lg bg-gradient-to-r from-red-50 to-rose-50 dark:from-red-950/10 dark:to-rose-950/5 p-2.5 border border-red-100/20 dark:border-red-900/10">
                    <div className="flex justify-between items-center text-3xs">
                      <span className="font-extrabold text-slate-800 dark:text-slate-200">รพ.ยะลา - ขอรับโลหิตด่วน AB-</span>
                      <span className="font-bold text-red-600 dark:text-red-400">วิกฤตสูงสุด</span>
                    </div>
                    <div className="mt-1 flex gap-3 text-[10px] text-slate-500 dark:text-slate-400">
                      <div>จำนวน: <strong className="text-slate-800 dark:text-slate-200">3 ยูนิต</strong></div>
                      <div>พยากรณ์อุปสรรค: <strong className="text-rose-600">พายุกระทบใต้</strong></div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-[8px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest text-left">คำนวณผู้จับคู่ที่มีอัตราความสำเร็จสูงสุด</p>
                    
                    {/* Donor 1 */}
                    <div className="flex items-center justify-between p-1.5 rounded-lg bg-white/80 dark:bg-slate-900/80 border border-slate-100 dark:border-slate-800 shadow-3xs">
                      <div className="flex items-center gap-1.5">
                        <img referrerPolicy="no-referrer" src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=50&h=50&q=80" className="h-6 w-6 rounded object-cover" />
                        <div className="text-left">
                          <span className="block text-[10px] font-black text-slate-800 dark:text-slate-200 leading-none">ณิชาภัทร วงศ์สว่าง</span>
                          <span className="text-[8px] text-slate-400 flex items-center gap-0.5 mt-0.5">
                            <MapPin className="h-2 w-2 text-red-500" /> ยะลา (1.2 กม.)
                          </span>
                        </div>
                      </div>
                      <div className="text-right leading-none">
                        <span className="inline-block px-1 py-0.2 rounded bg-emerald-100 dark:bg-emerald-950 text-[8px] font-extrabold text-emerald-700 dark:text-emerald-400">98% Match</span>
                        <span className="block text-[8px] text-slate-400 mt-0.5">ถึงใน 10 นาที</span>
                      </div>
                    </div>

                    {/* Donor 2 */}
                    <div className="flex items-center justify-between p-1.5 rounded-lg bg-white/80 dark:bg-slate-900/80 border border-slate-100 dark:border-slate-800 shadow-3xs">
                      <div className="flex items-center gap-1.5">
                        <img referrerPolicy="no-referrer" src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=50&h=50&q=80" className="h-6 w-6 rounded object-cover" />
                        <div className="text-left">
                          <span className="block text-[10px] font-black text-slate-800 dark:text-slate-200 leading-none">ดุสิต ไพศาลศิริ</span>
                          <span className="text-[8px] text-slate-400 flex items-center gap-0.5 mt-0.5">
                            <MapPin className="h-2 w-2 text-red-500" /> ยะลา - เบตง (18 กม.)
                          </span>
                        </div>
                      </div>
                      <div className="text-right leading-none">
                        <span className="inline-block px-1 py-0.2 rounded bg-emerald-100 dark:bg-emerald-950 text-[8px] font-extrabold text-emerald-700 dark:text-emerald-400">91% Match</span>
                        <span className="block text-[8px] text-slate-400 mt-0.5">ถึงใน 25 นาที</span>
                      </div>
                    </div>

                  </div>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-800/50 flex justify-between items-center text-[9px] text-slate-400 dark:text-slate-500">
                  <span>ประมวลผลด่วนพิเศษผ่าน Neural Nodes</span>
                  <span className="text-purple-600 dark:text-purple-400 font-bold flex items-center gap-0.5">
                    ● BloodLink LLM v4.2
                  </span>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* National Statistics Cards with Animated Look */}
      <section className="py-8 bg-slate-50/50 dark:bg-slate-900/10 border-b border-rose-50/20 dark:border-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            
            <div className="hd-card p-4 text-center flex flex-col justify-between">
              <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 mb-2">
                <Heart className="h-4 w-4" />
              </div>
              <p className="text-lg font-black text-slate-900 dark:text-white font-sans">{formatNum(stats.donors)}</p>
              <p className="text-3xs font-extrabold uppercase tracking-wider text-slate-400 mt-1">{t.statsDonors}</p>
            </div>

            <div className="hd-card p-4 text-center flex flex-col justify-between">
              <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 mb-2">
                <Building2 className="h-4 w-4" />
              </div>
              <p className="text-lg font-black text-slate-900 dark:text-white font-sans">{stats.hospitals}</p>
              <p className="text-3xs font-extrabold uppercase tracking-wider text-slate-400 mt-1">{t.statsHospitals}</p>
            </div>

            <div className="hd-card p-4 text-center flex flex-col justify-between">
              <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 mb-2">
                <MapPin className="h-4 w-4" />
              </div>
              <p className="text-lg font-black text-slate-900 dark:text-white font-sans">{stats.centers}</p>
              <p className="text-3xs font-extrabold uppercase tracking-wider text-slate-400 mt-1">{t.statsCenters}</p>
            </div>

            <div className="hd-card p-4 text-center flex flex-col justify-between">
              <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 mb-2">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <p className="text-lg font-black text-slate-900 dark:text-white font-sans">{formatNum(stats.livesSaved)}</p>
              <p className="text-3xs font-extrabold uppercase tracking-wider text-slate-400 mt-1">{t.statsLivesSaved}</p>
            </div>

            <div className="col-span-2 md:col-span-1 hd-card p-4 text-center flex flex-col justify-between">
              <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 mb-2 animate-pulse">
                <Zap className="h-4 w-4" />
              </div>
              <p className="text-lg font-black text-slate-900 dark:text-white font-sans">{stats.emergencies}</p>
              <p className="text-3xs font-extrabold uppercase tracking-wider text-slate-400 mt-1">{t.statsEmergencyRequests}</p>
            </div>

          </div>
        </div>
      </section>

      {/* Advanced Features Spotlight */}
      <section className="py-12 bg-white dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-8">
          
          <div className="max-w-xl mx-auto space-y-2">
            <span className="text-red-600 dark:text-red-400 font-bold text-xs uppercase tracking-widest">FEATURES OVERVIEW</span>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white sm:text-3xl">
              {language === 'th' ? 'ทำความรู้จักนวัตกรรมขับเคลื่อนด้วย AI' : 'Discover Our AI-Powered Platform Features'}
            </h2>
            <p className="text-2xs text-slate-400 dark:text-slate-500">
              {language === 'th' ? 'ก้าวนำหน้าสถิติด้วยโมเดลพยากรณ์ความแม่นยำสูง ยกระดับการรักษาชีวิตสู่ขีดสุด' : 'Stay ahead of shortage trends with high-precision neural forecasts, optimizing vital logistics.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            
            {/* Feature 1 */}
            <div 
              onClick={() => setView('register')}
              className="group relative rounded-xl bg-slate-50 dark:bg-slate-900/40 p-4 border border-slate-100 dark:border-slate-800/80 hover:bg-white dark:hover:bg-slate-950 hover:border-red-200 dark:hover:border-red-900/30 hover:shadow transition-all duration-200 text-left cursor-pointer"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 mb-4 group-hover:scale-105 transition-transform">
                <Users className="h-5 w-5" />
              </div>
              <h3 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-tight">{t.featRegistry}</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">{t.featRegistryDesc}</p>
              <div className="mt-3 inline-flex items-center gap-1 text-[10px] font-black text-red-600 dark:text-red-400">
                <span>{language === 'th' ? 'ลงทะเบียนฟรี' : 'Free Registration'}</span>
                <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Feature 2 */}
            <div 
              onClick={() => setView('emergency')}
              className="group relative rounded-xl bg-slate-50 dark:bg-slate-900/40 p-4 border border-slate-100 dark:border-slate-800/80 hover:bg-white dark:hover:bg-slate-950 hover:border-red-200 dark:hover:border-red-900/30 hover:shadow transition-all duration-200 text-left cursor-pointer"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 mb-4 group-hover:scale-105 transition-transform">
                <BrainCircuit className="h-5 w-5 text-red-600" />
              </div>
              <h3 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-tight">{t.featAiMatching}</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">{t.featAiMatchingDesc}</p>
              <div className="mt-3 inline-flex items-center gap-1 text-[10px] font-black text-purple-600 dark:text-purple-400">
                <span>{language === 'th' ? 'เปิดศูนย์ฉุกเฉิน' : 'Launch Emergency'}</span>
                <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Feature 3 */}
            <div 
              onClick={() => setView('map')}
              className="group relative rounded-xl bg-slate-50 dark:bg-slate-900/40 p-4 border border-slate-100 dark:border-slate-800/80 hover:bg-white dark:hover:bg-slate-950 hover:border-red-200 dark:hover:border-red-900/30 hover:shadow transition-all duration-200 text-left cursor-pointer"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 mb-4 group-hover:scale-105 transition-transform">
                <MapPin className="h-5 w-5" />
              </div>
              <h3 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-tight">{t.featMap}</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">{t.featMapDesc}</p>
              <div className="mt-3 inline-flex items-center gap-1 text-[10px] font-black text-red-600 dark:text-red-400">
                <span>{language === 'th' ? 'สำรวจพิกัดคลัง' : 'Explore Map'}</span>
                <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Feature 4 */}
            <div 
              onClick={() => setView('prediction')}
              className="group relative rounded-xl bg-slate-50 dark:bg-slate-900/40 p-4 border border-slate-100 dark:border-slate-800/80 hover:bg-white dark:hover:bg-slate-950 hover:border-red-200 dark:hover:border-red-900/30 hover:shadow transition-all duration-200 text-left cursor-pointer"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 mb-4 group-hover:scale-105 transition-transform">
                <BrainCircuit className="h-5 w-5" />
              </div>
              <h3 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-tight">{t.featPrediction}</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">{t.featPredictionDesc}</p>
              <div className="mt-3 inline-flex items-center gap-1 text-[10px] font-black text-purple-600 dark:text-purple-400">
                <span>{language === 'th' ? 'ตรวจสอบคำพยากรณ์' : 'Review Predictions'}</span>
                <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Feature 5 (Gamified) */}
            <div 
              onClick={() => setView('leaderboard')}
              className="group relative rounded-xl bg-slate-50 dark:bg-slate-900/40 p-4 border border-slate-100 dark:border-slate-800/80 hover:bg-white dark:hover:bg-slate-950 hover:border-red-200 dark:hover:border-red-900/30 hover:shadow transition-all duration-200 text-left cursor-pointer"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 mb-4 group-hover:scale-105 transition-transform">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-tight">{language === 'th' ? 'ระบบสะสมเหรียญผู้กล้า' : 'Lifesaving Gamification'}</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                {language === 'th' ? 'บริจาคคัดเลือกตามระดับขั้น Bronze ถึง Diamond ปลดล็อกคะแนนรางวัล แลกสิทธิพิเศษและรับใบรับรองฮีโร่อิเล็กทรอนิกส์' : 'Elevate your impact through tier advancements. Earn points to claim premium perks and custom digital merit certificates.'}
              </p>
              <div className="mt-3 inline-flex items-center gap-1 text-[10px] font-black text-amber-600">
                <span>{language === 'th' ? 'ดูตารางผู้นำ' : 'View Leaderboard'}</span>
                <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Feature 6 (Analytics) */}
            <div 
              onClick={() => setView('analytics')}
              className="group relative rounded-xl bg-slate-50 dark:bg-slate-900/40 p-4 border border-slate-100 dark:border-slate-800/80 hover:bg-white dark:hover:bg-slate-950 hover:border-red-200 dark:hover:border-red-900/30 hover:shadow transition-all duration-200 text-left cursor-pointer"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 mb-4 group-hover:scale-105 transition-transform">
                <BarChart className="h-5 w-5" />
              </div>
              <h3 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-tight">{language === 'th' ? 'สถิติภาพรวมระดับชาติ' : 'National Analytics Board'}</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                {language === 'th' ? 'รายงานสถิติมิติต่างๆ ของหมู่เลือด อัตราการจัดส่ง และแคมเปญผู้บริจาคในแต่ละช่วงเวลาด้วย Recharts' : 'Comprehensive and fluid charts monitoring blood type flows, demand forecasts, and provincial balances.'}
              </p>
              <div className="mt-3 inline-flex items-center gap-1 text-[10px] font-black text-rose-600 dark:text-rose-400">
                <span>{language === 'th' ? 'เปิดแดชบอร์ดสถิติ' : 'Open Analytics'}</span>
                <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Modern, elegant, non-cluttered footer */}
      <footer className="border-t border-slate-100 dark:border-slate-900 bg-slate-50 dark:bg-slate-950 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-left">
              <span className="font-extrabold text-slate-800 dark:text-slate-200 text-md tracking-tight flex items-center gap-1.5">
                🩸 {t.appName}
              </span>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 max-w-sm">
                {t.tagline}
              </p>
            </div>
            <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <button onClick={() => setView('landing')} className="hover:text-red-600">{t.about}</button>
              <button onClick={() => setView('landing')} className="hover:text-red-600">{t.privacy}</button>
              <button onClick={() => setView('landing')} className="hover:text-red-600">{t.terms}</button>
              <button onClick={() => setView('landing')} className="hover:text-red-600">{t.contact}</button>
            </div>
          </div>
          <div className="mt-8 border-t border-slate-200/50 dark:border-slate-900/60 pt-6 text-center text-3xs text-slate-400 dark:text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span>© 2026 {t.appName}. {t.allRightReserved}.</span>
            <div className="flex gap-4">
              <span className="hover:text-slate-600">Facebook</span>
              <span className="hover:text-slate-600">Instagram</span>
              <span className="hover:text-slate-600">email: support@bloodlink.ai</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
