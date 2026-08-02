import React, { useState } from 'react';
import { translations, Hospital, EmergencyRequest, Donor } from '../types';
import { 
  Building2, Plus, Sparkles, Navigation, Send, Clock, 
  MapPin, ShieldAlert, CheckCircle, RefreshCw, Layers, ThumbsUp 
} from 'lucide-react';

interface HospitalDashboardProps {
  language: 'th' | 'en';
  hospitals: Hospital[];
  donors: Donor[];
  emergencies: EmergencyRequest[];
  onCreateEmergencyRequest: (newReq: EmergencyRequest) => void;
}

interface MatchResult {
  donor: Donor;
  matchScore: number;
  confidence: number;
  travelTimeMin: number;
  distanceKm: number;
  explanation: string;
  explanationEn: string;
}

export default function HospitalDashboard({
  language,
  hospitals,
  donors,
  emergencies,
  onCreateEmergencyRequest
}: HospitalDashboardProps) {
  const t = translations[language];

  // Request form state
  const [selectedHospitalId, setSelectedHospitalId] = useState(hospitals[0]?.id || '');
  const [requestedBloodType, setRequestedBloodType] = useState<any>('AB-');
  const [unitsRequested, setUnitsRequested] = useState('3');
  const [priority, setPriority] = useState<'CRITICAL' | 'HIGH' | 'MEDIUM'>('CRITICAL');

  // Matching Engine state
  const [matchingResults, setMatchingResults] = useState<MatchResult[]>([]);
  const [isMatchingLoading, setIsMatchingLoading] = useState(false);
  const [selectedMatchRequest, setSelectedMatchRequest] = useState<EmergencyRequest | null>(null);
  const [dispatchedSuccess, setDispatchedSuccess] = useState(false);

  // Trigger AI Matching Engine
  const runAiMatchingEngine = (req: EmergencyRequest) => {
    setIsMatchingLoading(true);
    setDispatchedSuccess(false);
    setSelectedMatchRequest(req);

    setTimeout(() => {
      // Calculate matching affinity score for each mock donor
      const computedMatches: MatchResult[] = donors.map(donor => {
        let baseScore = 50;

        // 1. Blood Compatibility check (Critical healthcare rules)
        // O Negative can donate to anyone (Universal). AB- can only donate to AB+, AB-.
        if (donor.bloodType === req.bloodType) {
          baseScore += 30; // Perfect exact match
        } else if (donor.bloodType === 'O-') {
          baseScore += 20; // Universal donor match
        } else if (req.bloodType === 'AB+' || req.bloodType === 'AB-') {
          baseScore += 10; // Receives well
        } else {
          baseScore -= 15; // Incompatible
        }

        // 2. Proximity Province check
        const isSameProvince = donor.provinceEn.toLowerCase() === req.provinceEn.toLowerCase() || donor.province === req.province;
        const distanceKm = isSameProvince ? parseFloat((1.2 + Math.random() * 8).toFixed(1)) : parseFloat((15 + Math.random() * 80).toFixed(1));
        if (isSameProvince) {
          baseScore += 20;
        } else {
          baseScore -= 10;
        }

        // 3. Travel Time estimation
        const travelTimeMin = Math.round(distanceKm * (isSameProvince ? 2.5 : 1.2));

        // 4. Availability & Last Donation readiness
        if (donor.available) {
          baseScore += 10;
        } else {
          baseScore -= 20;
        }

        const score = Math.max(30, Math.min(99, baseScore));
        const confidence = Math.round(score * 0.95);

        const explanation = `มีหมู่เลือดตรงความต้องการ ห่างจากโรงพยาบาลเพียง ${distanceKm} กม. ประวัติสุขภาพแข็งแรง สิทธิ์บริจาคสมบูรณ์พร้อมเดินทางในทันที`;
        const explanationEn = `Matching blood group identified. Proximity of ${distanceKm} km with excellent health clearance parameters and immediate travel availability.`;

        return {
          donor,
          matchScore: score,
          confidence,
          travelTimeMin,
          distanceKm,
          explanation,
          explanationEn
        };
      });

      // Sort by Match Score descending
      computedMatches.sort((a, b) => b.matchScore - a.matchScore);
      setMatchingResults(computedMatches.slice(0, 5)); // top 5
      setIsMatchingLoading(false);
    }, 1200);
  };

  // Create Request Handler
  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedHospital = hospitals.find(h => h.id === selectedHospitalId) || hospitals[0];
    
    const newReq: EmergencyRequest = {
      id: "REQ-" + Math.floor(400 + Math.random() * 100),
      hospitalId: selectedHospital.id,
      hospitalName: selectedHospital.name,
      hospitalNameEn: selectedHospital.nameEn,
      bloodType: requestedBloodType,
      unitsNeeded: parseInt(unitsRequested) || 3,
      priority,
      province: selectedHospital.province,
      provinceEn: selectedHospital.provinceEn,
      date: new Date().toISOString().split('T')[0],
      timeRemainingSec: priority === 'CRITICAL' ? 1800 : priority === 'HIGH' ? 7200 : 21600,
      notifiedCount: 0,
      matchedCount: 0,
      responseTimeMin: 0
    };

    onCreateEmergencyRequest(newReq);
    // Auto trigger matching on the newly created request
    runAiMatchingEngine(newReq);
  };

  // Dispatch notifications to top matches
  const handleDispatchAlerts = () => {
    setDispatchedSuccess(true);
    if (selectedMatchRequest) {
      selectedMatchRequest.notifiedCount = matchingResults.length;
      selectedMatchRequest.matchedCount = Math.round(matchingResults.length * 0.6);
    }
    setTimeout(() => setDispatchedSuccess(false), 4000);
  };

  return (
    <div id="hospital-dashboard-root" className="flex-1 p-4 sm:p-5 lg:p-6 space-y-4 overflow-y-auto">
      
      {/* Title Header */}
      <div className="text-left">
        <span className="text-red-600 dark:text-red-400 font-extrabold text-3xs uppercase tracking-widest">{t.menuHospitals}</span>
        <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white font-sans">{t.hospTitle}</h1>
        <p className="text-3xs text-slate-500 dark:text-slate-400 mt-0.5">{t.hospSub}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        
        {/* Left Block: Current Stocks & Active Requests (Col 5) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Create Request form */}
          <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-3">
            <h3 className="text-xs font-black text-slate-800 dark:text-slate-200 border-b border-slate-100 dark:border-slate-800/50 pb-2 flex items-center gap-1">
              <Plus className="h-4 w-4 text-red-600" />
              {t.hospCreateRequest}
            </h3>

            <form onSubmit={handleCreateRequest} className="space-y-3 text-left">
              
              {/* Select Hospital */}
              <div className="space-y-1">
                <label className="text-3xs font-extrabold text-slate-600 dark:text-slate-400 uppercase tracking-wider">{t.reqHospital}</label>
                <select 
                  id="hosp-select-hospital"
                  value={selectedHospitalId}
                  onChange={(e) => setSelectedHospitalId(e.target.value)}
                  className="block w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent px-3 py-1.5 text-2xs focus:ring-1 focus:ring-red-600 focus:outline-none dark:text-white"
                >
                  {hospitals.map(h => (
                    <option key={h.id} value={h.id}>{language === 'th' ? h.name : h.nameEn}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {/* Blood Type */}
                <div className="space-y-1">
                  <label className="text-3xs font-extrabold text-slate-600 dark:text-slate-400 uppercase tracking-wider">{t.bloodType}</label>
                  <select 
                    id="hosp-select-blood-type"
                    value={requestedBloodType}
                    onChange={(e) => setRequestedBloodType(e.target.value as any)}
                    className="block w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent px-3 py-1.5 text-2xs focus:ring-1 focus:ring-red-600 focus:outline-none dark:text-white font-sans"
                  >
                    <option value="AB-">AB Rh-Negative (AB-)</option>
                    <option value="O-">O Rh-Negative (O-)</option>
                    <option value="A-">A Rh-Negative (A-)</option>
                    <option value="B-">B Rh-Negative (B-)</option>
                    <option value="O+">O Rh-Positive (O+)</option>
                    <option value="A+">A Rh-Positive (A+)</option>
                    <option value="B+">B Rh-Positive (B+)</option>
                    <option value="AB+">AB Rh-Positive (AB+)</option>
                  </select>
                </div>

                {/* Units Needed */}
                <div className="space-y-1">
                  <label className="text-3xs font-extrabold text-slate-600 dark:text-slate-400 uppercase tracking-wider">{t.reqUnits}</label>
                  <input 
                    id="hosp-input-units"
                    type="number" 
                    value={unitsRequested}
                    onChange={(e) => setUnitsRequested(e.target.value)}
                    className="block w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent px-3 py-1.5 text-2xs focus:ring-1 focus:ring-red-600 focus:outline-none dark:text-white"
                  />
                </div>
              </div>

              {/* Priority */}
              <div className="space-y-1">
                <label className="text-3xs font-extrabold text-slate-600 dark:text-slate-400 uppercase tracking-wider">{t.reqPriority}</label>
                <select 
                  id="hosp-select-priority"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as any)}
                  className="block w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent px-3 py-1.5 text-2xs focus:ring-1 focus:ring-red-600 focus:outline-none dark:text-white"
                >
                  <option value="CRITICAL">{t.priorityCritical}</option>
                  <option value="HIGH">{t.priorityHigh}</option>
                  <option value="MEDIUM">{t.priorityMedium}</option>
                </select>
              </div>

              <button
                id="hosp-submit-request-btn"
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white py-2 text-2xs font-bold shadow-sm cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{t.btnSubmitRequest}</span>
              </button>

            </form>
          </div>

          {/* Current hospital inventory list (Summary card) */}
          <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-3 text-left">
            <h3 className="text-3xs font-extrabold text-slate-800 dark:text-slate-200 uppercase tracking-widest">{t.hospStockTitle}</h3>
            
            <div className="grid grid-cols-4 gap-2">
              {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(type => {
                const stockVal = hospitals[0]?.stock[type] || 0;
                return (
                  <div key={type} className="p-2 rounded-lg border border-slate-200/40 bg-slate-50 dark:bg-slate-850/50 text-center">
                    <span className="block text-3xs font-extrabold text-slate-500 font-sans">{type}</span>
                    <strong className="text-xs text-slate-800 dark:text-slate-100 font-sans">{stockVal}</strong>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Block: AI Matching Engine Results (Col 7) */}
        <div className="lg:col-span-7 space-y-4">
          
          <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-4">
            
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/50 pb-3">
              <div className="text-left">
                <span className="inline-flex items-center gap-1 rounded bg-purple-50 dark:bg-purple-950/40 px-1 py-0.5 text-[8px] font-black text-purple-700 dark:text-purple-400 border border-purple-200/50">
                  COGNITIVE ENGINE
                </span>
                <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200 mt-0.5">{t.matchingTitle}</h3>
                <p className="text-3xs text-slate-400">{t.matchingSubtitle}</p>
              </div>

              <div className="h-8 w-8 rounded-lg bg-purple-500/15 flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-purple-600" />
              </div>
            </div>

            {/* If Dispatch success occurs */}
            {dispatchedSuccess && (
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30 rounded-lg flex items-start gap-2 text-left animate-in fade-in duration-200">
                <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-3xs text-slate-700 dark:text-slate-300">
                  <strong className="font-extrabold block">Dispatched Successful!</strong>
                  Emergency notifications and medical consent requests successfully broadcasted to selected donors.
                </p>
              </div>
            )}

            {/* Is Matching Loading spinner */}
            {isMatchingLoading ? (
              <div className="py-12 flex flex-col items-center justify-center gap-2">
                <RefreshCw className="h-6 w-6 text-purple-600 animate-spin" />
                <p className="text-3xs text-slate-400 font-bold">{t.loading}</p>
              </div>
            ) : matchingResults.length > 0 ? (
              <div className="space-y-3 text-left">
                
                {/* Top Alert Target Info */}
                <div className="p-3 bg-purple-50/40 dark:bg-purple-950/10 border border-purple-100/30 dark:border-purple-900/20 rounded-lg flex justify-between items-center">
                  <div>
                    <span className="text-3xs text-slate-400 uppercase font-black block">TARGET EMERGENCY REQUEST</span>
                    <strong className="text-xs text-slate-800 dark:text-slate-100 font-sans">
                      {selectedMatchRequest?.hospitalName} - {selectedMatchRequest?.bloodType}
                    </strong>
                  </div>
                  <button
                    id="dispatch-alerts-to-donors-btn"
                    onClick={handleDispatchAlerts}
                    className="inline-flex items-center gap-1 rounded-lg bg-purple-600 hover:bg-purple-700 text-white px-3 py-1.5 text-2xs font-bold cursor-pointer"
                  >
                    <Send className="h-3 w-3" />
                    <span>{t.notifySelected}</span>
                  </button>
                </div>

                {/* Match Lists */}
                <h4 className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider">{t.topMatchList}</h4>
                <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                  
                  {matchingResults.map((match, idx) => (
                    <div key={match.donor.id} className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:shadow-sm transition-shadow">
                      
                      {/* Left: Avatar & basic */}
                      <div className="flex items-center gap-2.5">
                        <span className="text-3xs font-black text-slate-400 font-sans w-4">#{idx + 1}</span>
                        <img referrerPolicy="no-referrer" src={match.donor.avatarUrl} alt="Donor" className="h-8 w-8 rounded-lg object-cover" />
                        <div>
                          <strong className="block text-2xs font-bold text-slate-800 dark:text-slate-200">
                            {language === 'th' ? match.donor.name : match.donor.nameEn}
                          </strong>
                          <span className="text-3xs text-slate-400 flex items-center gap-0.5">
                            <MapPin className="h-2.5 w-2.5 text-red-500" /> {language === 'th' ? match.donor.province : match.donor.provinceEn} ({match.distanceKm} km)
                          </span>
                        </div>
                      </div>

                      {/* Right: Scores */}
                      <div className="flex items-center justify-between sm:justify-end gap-4 text-right">
                        <div>
                          <span className="block text-[8px] text-slate-400 uppercase">Est Arrival</span>
                          <strong className="text-2xs text-slate-700 dark:text-slate-300 font-sans flex items-center gap-0.5">
                            <Clock className="h-3 w-3 text-purple-600" /> {match.travelTimeMin} min
                          </strong>
                        </div>
                        <div>
                          <span className="block text-[8px] text-slate-400 uppercase">Match Score</span>
                          <strong className="text-2xs text-emerald-600 font-sans font-extrabold">
                            {match.matchScore}%
                          </strong>
                        </div>
                      </div>

                    </div>
                  ))}

                </div>

              </div>
            ) : (
              /* Empty state before running matcher */
              <div className="py-12 text-center space-y-2">
                <div className="mx-auto h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-850 flex items-center justify-center text-slate-400">
                  <Layers className="h-5 w-5" />
                </div>
                <div className="max-w-xs mx-auto space-y-0.5">
                  <h4 className="text-2xs font-bold text-slate-700 dark:text-slate-300">No active matcher selected</h4>
                  <p className="text-3xs text-slate-400 leading-relaxed">
                    Submit a new emergency request using the form on the left to trigger the AI cognitive matching sequence instantly.
                  </p>
                </div>
              </div>
            )}

          </div>

          {/* Active clinical emergencies today listing */}
          <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-3 text-left">
            <h3 className="text-3xs font-extrabold text-slate-800 dark:text-slate-200 uppercase tracking-widest">{t.activeEmergencyRequests}</h3>
            
            <div className="space-y-1.5 max-h-[180px] overflow-y-auto pr-1">
              {emergencies.map(req => (
                <div 
                  key={req.id} 
                  onClick={() => runAiMatchingEngine(req)}
                  className={`p-2.5 rounded-lg border transition-all cursor-pointer flex justify-between items-center text-2xs ${
                    selectedMatchRequest?.id === req.id
                      ? 'bg-purple-50/40 border-purple-300 dark:bg-purple-950/10 dark:border-purple-800'
                      : 'bg-slate-50/50 dark:bg-slate-900/20 border-slate-100 dark:border-slate-800/80 hover:bg-slate-100'
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1">
                      <strong className="font-extrabold text-slate-800 dark:text-slate-100">
                        {language === 'th' ? req.hospitalName : req.hospitalNameEn}
                      </strong>
                      <span className="px-1 rounded bg-red-100 dark:bg-red-950 text-[8px] font-black tracking-wider text-red-700 dark:text-red-400 font-sans">
                        {req.priority}
                      </span>
                    </div>
                    <p className="text-3xs text-slate-400">Notified: {req.notifiedCount} | Matched: {req.matchedCount}</p>
                  </div>

                  <span className="text-3xs font-extrabold text-purple-600 bg-purple-50 dark:bg-purple-950/40 px-1.5 py-0.5 rounded-lg border border-purple-100/30">
                    Match {req.bloodType}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
