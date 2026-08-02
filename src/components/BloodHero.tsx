import { useState } from 'react';
import { translations, mockDonors, Donor } from '../types';
import { 
  Trophy, Medal, Award, Calendar, CheckCircle, Flame, 
  Sparkles, Download, Gift, GiftIcon, ShoppingBag, ShieldAlert, Zap 
} from 'lucide-react';

interface BloodHeroProps {
  language: 'th' | 'en';
}

export default function BloodHero({ language }: BloodHeroProps) {
  const t = translations[language];

  // Leaderboard mock
  const sortedLeaderboard = [...mockDonors].sort((a, b) => b.donationsCount - a.donationsCount);

  // Active user mock profile
  const [userPoints, setUserPoints] = useState(2800);
  const [successRedeem, setSuccessRedeem] = useState<string | null>(null);

  const rewards = [
    { id: 'R1', title: 'คูปองตรวจสุขภาพประจำปีฟรี ณ รพ.จุฬาฯ', titleEn: 'Free Annual Physical Checkup Voucher', cost: 1500, img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80' },
    { id: 'R2', title: 'หน้ากากอนามัย Blood Hero ลิมิเต็ด', titleEn: 'Limited Blood Hero Protective Face Mask', cost: 400, img: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80' },
    { id: 'R3', title: 'บัตรกำนัลเครื่องดื่มสภากาชาด', titleEn: 'Red Cross Coffee Shop Beverage Gift Card', cost: 600, img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80' }
  ];

  const handleRedeem = (item: typeof rewards[0]) => {
    if (userPoints < item.cost) {
      alert(language === 'th' ? 'คะแนนสะสมของคุณไม่เพียงพอ' : 'Insufficient reward points.');
      return;
    }
    setUserPoints(prev => prev - item.cost);
    setSuccessRedeem(language === 'th' ? `แลกรางวัล "${item.title}" สำเร็จ รหัสส่วนลดถูกส่งไปยัง SMS ของคุณแล้ว` : `Redemption successful for "${item.titleEn}". Code sent to SMS.`);
    setTimeout(() => setSuccessRedeem(null), 4000);
  };

  const getTierIcon = (level: string) => {
    switch (level) {
      case 'Diamond': return <Flame className="h-5 w-5 text-sky-500" />;
      case 'Platinum': return <Sparkles className="h-5 w-5 text-slate-300" />;
      case 'Gold': return <Medal className="h-5 w-5 text-amber-500" />;
      case 'Silver': return <Medal className="h-5 w-5 text-slate-400" />;
      default: return <Award className="h-5 w-5 text-amber-700" />;
    }
  };

  return (
    <div id="blood-hero-gamification-root" className="flex-1 p-4 sm:p-5 lg:p-6 space-y-4 overflow-y-auto">
      
      {/* Title Header */}
      <div className="text-left">
        <span className="text-red-600 dark:text-red-400 font-extrabold text-3xs uppercase tracking-widest">{t.menuLeaderboard}</span>
        <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white font-sans">{t.heroTitlePage}</h1>
        <p className="text-3xs text-slate-500 dark:text-slate-400 mt-0.5">{t.heroSub}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        
        {/* Left Block: Milestone Badges & Rewards Store (Col 7) */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Rewards store feedback */}
          {successRedeem && (
            <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30 rounded-lg flex items-center gap-2 text-left animate-in fade-in duration-200">
              <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <p className="text-3xs font-extrabold text-slate-700 dark:text-slate-300">{successRedeem}</p>
            </div>
          )}

          {/* Points Status */}
          <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
            <div>
              <span className="text-3xs text-slate-400 uppercase font-black tracking-wider">YOUR PROFILE POINTS SUMMARY</span>
              <h3 className="text-lg font-black text-slate-800 dark:text-white font-sans mt-0.5">
                {userPoints.toLocaleString()} <span className="text-2xs text-slate-500 font-bold">Points Available</span>
              </h3>
            </div>
            <div className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-500/10 border border-amber-500/20 rounded-lg text-3xs font-black text-amber-600">
              <Zap className="h-3.5 w-3.5" />
              <span>DIAMOND MEMBER TIER</span>
            </div>
          </div>

          {/* Milestone Badges cards */}
          <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-3 text-left">
            <h3 className="text-xs font-black text-slate-800 dark:text-slate-200">
              {language === 'th' ? 'ระดับเหรียญเกียรติยศผู้บริจาคหลัก' : 'Donation Milestone Badges & Goals'}
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
              
              <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-850/50 text-center flex flex-col items-center justify-between">
                <div className="h-7 w-7 rounded bg-amber-700/10 text-amber-700 flex items-center justify-center">
                  <Award className="h-4 w-4" />
                </div>
                <span className="block text-[9px] font-extrabold mt-1.5 truncate max-w-full text-slate-600 dark:text-slate-300">{t.badgeBronze}</span>
              </div>

              <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-850/50 text-center flex flex-col items-center justify-between">
                <div className="h-7 w-7 rounded bg-slate-300/20 text-slate-400 flex items-center justify-center">
                  <Medal className="h-4 w-4" />
                </div>
                <span className="block text-[9px] font-extrabold mt-1.5 truncate max-w-full text-slate-600 dark:text-slate-300">{t.badgeSilver}</span>
              </div>

              <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-850/50 text-center flex flex-col items-center justify-between">
                <div className="h-7 w-7 rounded bg-amber-500/15 text-amber-500 flex items-center justify-center">
                  <Medal className="h-4 w-4" />
                </div>
                <span className="block text-[9px] font-extrabold mt-1.5 truncate max-w-full text-slate-600 dark:text-slate-300">{t.badgeGold}</span>
              </div>

              <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-850/50 text-center flex flex-col items-center justify-between">
                <div className="h-7 w-7 rounded bg-purple-500/10 text-purple-600 flex items-center justify-center">
                  <Sparkles className="h-4 w-4" />
                </div>
                <span className="block text-[9px] font-extrabold mt-1.5 truncate max-w-full text-slate-600 dark:text-slate-300">{t.badgePlatinum}</span>
              </div>

              <div className="p-2.5 rounded-lg border border-red-200 dark:border-red-900/50 bg-red-50/10 dark:bg-red-950/15 text-center flex flex-col items-center justify-between">
                <div className="h-7 w-7 rounded bg-red-600 text-white flex items-center justify-center shadow-sm">
                  <Flame className="h-4 w-4 animate-pulse" />
                </div>
                <span className="block text-[9px] font-extrabold mt-1.5 truncate max-w-full text-red-600 dark:text-red-400">{t.badgeDiamond}</span>
              </div>

            </div>
          </div>

          {/* Reward Points redemption Store */}
          <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-3 text-left">
            <h3 className="text-xs font-black text-slate-800 dark:text-slate-200 flex items-center gap-1">
              <ShoppingBag className="h-4 w-4 text-red-600" />
              {language === 'th' ? 'ร้านค้าแลกรับสิทธิประโยชน์ผู้กล้า' : 'Rewards & Perks Redemption Center'}
            </h3>

            <div className="space-y-2.5">
              {rewards.map(item => (
                <div key={item.id} className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-left">
                    <div className="h-8 w-8 rounded bg-slate-200 overflow-hidden shrink-0">
                      <img referrerPolicy="no-referrer" src={item.img} className="h-full w-full object-cover" />
                    </div>
                    <div>
                      <strong className="block text-3xs font-extrabold text-slate-800 dark:text-slate-100">
                        {language === 'th' ? item.title : item.titleEn}
                      </strong>
                      <span className="text-[9px] text-slate-400">Cost: {item.cost} points</span>
                    </div>
                  </div>
                  <button
                    id={`redeem-perk-${item.id}-btn`}
                    onClick={() => handleRedeem(item)}
                    className="inline-flex items-center justify-center gap-1 rounded-md bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 text-3xs font-extrabold cursor-pointer"
                  >
                    <Gift className="h-3 w-3" />
                    <span>Redeem</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Block: National Lifesavers Leaderboard (Col 5) */}
        <div className="lg:col-span-5">
          
          <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-4">
            
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/50 pb-3">
              <div className="text-left">
                <span className="text-[9px] font-extrabold text-red-600 dark:text-red-400 uppercase tracking-widest">LOYALTY HONORS</span>
                <h3 className="text-xs font-black text-slate-800 dark:text-slate-200 mt-0.5">{t.leaderboardTitle}</h3>
              </div>
              <Trophy className="h-4.5 w-4.5 text-amber-500 animate-bounce" />
            </div>

            <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
              {sortedLeaderboard.map((donor, idx) => {
                const isTop1 = idx === 0;
                return (
                  <div key={donor.id} className={`p-2 rounded-lg border flex items-center justify-between gap-3 text-left ${
                    isTop1 
                      ? 'bg-amber-50/40 border-amber-200 dark:bg-amber-950/10 dark:border-amber-900/30' 
                      : 'bg-slate-50/50 dark:bg-slate-900/20 border-slate-100 dark:border-slate-800/80'
                  }`}>
                    
                    <div className="flex items-center gap-2">
                      {/* Rank badge */}
                      <span className={`text-3xs font-black font-sans w-4 ${
                        isTop1 ? 'text-amber-500' : 'text-slate-400'
                      }`}>
                        #{idx + 1}
                      </span>

                      <img referrerPolicy="no-referrer" src={donor.avatarUrl} alt="Donor Avatar" className="h-7 w-7 rounded object-cover" />
                      
                      <div>
                        <strong className="block text-3xs font-extrabold text-slate-800 dark:text-slate-100">
                          {language === 'th' ? donor.name : donor.nameEn}
                        </strong>
                        <span className="text-[9px] text-slate-400 flex items-center gap-0.5">
                          {getTierIcon(donor.heroLevel)}
                          {donor.heroLevel} Tier
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="block text-[8px] text-slate-400 uppercase">Donated</span>
                      <strong className="text-3xs text-red-600 dark:text-red-400 font-sans font-black">
                        {donor.donationsCount} Times
                      </strong>
                    </div>

                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
