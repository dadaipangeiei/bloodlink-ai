import React, { useState } from 'react';
import { translations, Donor } from '../types';
import { 
  Heart, ShieldCheck, RefreshCw, Upload, Sparkles, 
  Trash2, Eye, Award, Check, Phone, Mail, Calendar, MapPin, Download, AlertCircle 
} from 'lucide-react';

interface DonorRegistrationProps {
  language: 'th' | 'en';
  onRegisterSuccess: (newDonor: Donor) => void;
}

export default function DonorRegistration({ language, onRegisterSuccess }: DonorRegistrationProps) {
  const t = translations[language];

  // Form Fields State
  const [fullName, setFullName] = useState('');
  const [fullNameEn, setFullNameEn] = useState('');
  const [nationalId, setNationalId] = useState('');
  const [gender, setGender] = useState<'M' | 'F' | 'Other'>('M');
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bloodType, setBloodType] = useState<'A+' | 'A-' | 'B+' | 'B-' | 'O+' | 'O-' | 'AB+' | 'AB-'>('O+');
  const [province, setProvince] = useState('กรุงเทพฯ');
  const [provinceEn, setProvinceEn] = useState('Bangkok');
  const [district, setDistrict] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [healthStatus, setHealthStatus] = useState('healthy');
  const [underlyingDisease, setUnderlyingDisease] = useState('');
  const [lastDonationDate, setLastDonationDate] = useState('');
  const [availability, setAvailability] = useState<'ready' | 'call_first' | 'no'>('ready');
  const [emergencyContact, setEmergencyContact] = useState('');
  const [consent, setConsent] = useState(false);

  // Avatar Upload States
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  // Success & Preview States
  const [registeredDonor, setRegisteredDonor] = useState<Donor | null>(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [showSuccessScreen, setShowSuccessScreen] = useState(false);

  // Errors state
  const [errorMsg, setErrorMsg] = useState('');

  // Local lists of provinces
  const provincesList = [
    { th: 'กรุงเทพฯ', en: 'Bangkok' },
    { th: 'เชียงใหม่', en: 'Chiang Mai' },
    { th: 'ขอนแก่น', en: 'Khon Kaen' },
    { th: 'ชลบุรี', en: 'Chonburi' },
    { th: 'ภูเก็ต', en: 'Phuket' },
    { th: 'ยะลา', en: 'Yala' },
    { th: 'ปัตตานี', en: 'Pattani' },
    { th: 'นราธิวาส', en: 'Narathiwat' },
  ];

  const handleProvinceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const thVal = e.target.value;
    setProvince(thVal);
    const match = provincesList.find(p => p.th === thVal);
    if (match) {
      setProvinceEn(match.en);
    }
  };

  // Mock avatar upload picker
  const handleAvatarSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      // Set a random avatar if empty
      setAvatarPreview("https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80");
    }
  };

  // Form Reset
  const handleClear = () => {
    setFullName('');
    setFullNameEn('');
    setNationalId('');
    setGender('M');
    setAge('');
    setWeight('');
    setHeight('');
    setBloodType('O+');
    setProvince('กรุงเทพฯ');
    setProvinceEn('Bangkok');
    setDistrict('');
    setPhone('');
    setEmail('');
    setHealthStatus('healthy');
    setUnderlyingDisease('');
    setLastDonationDate('');
    setAvailability('ready');
    setEmergencyContact('');
    setConsent(false);
    setAvatarPreview(null);
    setErrorMsg('');
  };

  // Form submit callback
  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName || !phone || !email || !age || !weight || !height) {
      setErrorMsg(language === 'th' ? 'กรุณากรอกข้อมูลส่วนสำคัญให้ครบถ้วน' : 'Please fill in all required clinical fields.');
      return;
    }

    if (!consent) {
      setErrorMsg(language === 'th' ? 'กรุณายอมรับเงื่อนไขความปลอดภัยและนโยบายความเป็นส่วนตัว' : 'You must authorize our health storage policies.');
      return;
    }

    setErrorMsg('');

    // Construct new Donor object
    const newDonorObj: Donor = {
      id: "D-" + Math.floor(100 + Math.random() * 900),
      name: fullName,
      nameEn: fullNameEn || fullName,
      bloodType,
      gender,
      age: parseInt(age) || 30,
      weight: parseFloat(weight) || 70,
      height: parseFloat(height) || 170,
      province,
      provinceEn,
      district: district || (language === 'th' ? "เมือง" : "Mueang"),
      phone,
      email,
      healthStatus: healthStatus === 'healthy' ? t.healthStatusHealthy : t.healthStatusUnwell,
      healthStatusEn: healthStatus === 'healthy' ? translations.en.healthStatusHealthy : translations.en.healthStatusUnwell,
      underlyingDisease: underlyingDisease || "-",
      lastDonationDate: lastDonationDate || "None",
      available: availability !== 'no',
      avatarUrl: avatarPreview || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80",
      heroLevel: "Bronze",
      points: 100, // starter points
      donationsCount: lastDonationDate ? 1 : 0
    };

    setRegisteredDonor(newDonorObj);
    onRegisterSuccess(newDonorObj);
    setShowSuccessScreen(true);
  };

  return (
    <div id="donor-registration-root" className="flex-1 p-4 sm:p-5 lg:p-6 space-y-4 overflow-y-auto">
      
      {/* Title Header */}
      <div className="text-left">
        <span className="text-red-600 dark:text-red-400 font-extrabold text-3xs uppercase tracking-widest">{t.menuRegister}</span>
        <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white font-sans">{t.regTitle}</h1>
        <p className="text-3xs text-slate-500 dark:text-slate-400 mt-0.5">{t.regSubtitle}</p>
      </div>

      {!showSuccessScreen ? (
        <form onSubmit={handleRegisterSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          
          {/* Left Block: Photo Upload & Hero Badge Info (Col 4) */}
          <div className="lg:col-span-4 rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-4 text-center">
            
            <h3 className="text-3xs font-extrabold text-slate-800 dark:text-slate-200 uppercase tracking-wider">{t.uploadPhoto}</h3>
            
            <div className="relative mx-auto h-24 w-24 rounded-xl overflow-hidden border border-dashed border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-850 flex flex-col items-center justify-center group cursor-pointer">
              {avatarPreview ? (
                <img referrerPolicy="no-referrer" src={avatarPreview} alt="Avatar" className="h-full w-full object-cover" />
              ) : (
                <div className="text-slate-400 flex flex-col items-center gap-0.5">
                  <Upload className="h-4.5 w-4.5" />
                  <span className="text-[9px] font-black uppercase">Pick Image</span>
                </div>
              )}
              <input 
                id="avatar-file-upload-input"
                type="file" 
                accept="image/*" 
                onChange={handleAvatarSelect} 
                className="absolute inset-0 opacity-0 cursor-pointer" 
              />
            </div>

            {/* Quick Helper guidelines */}
            <div className="text-left text-3xs space-y-1.5 text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-850 p-3 rounded-lg border border-slate-200/50 dark:border-slate-800">
              <strong className="font-extrabold text-slate-800 dark:text-slate-200 block uppercase">🔬 Medical Guidelines:</strong>
              <p>1. Must be aged between 17-60 years old.</p>
              <p>2. Weight must exceed 45 kg for clinical safety.</p>
              <p>3. Sufficient rest (min 6 hrs sleep) preceding donation.</p>
            </div>

            {/* Loyalty levels explained */}
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg flex items-start gap-2 text-left">
              <Award className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
              <p className="text-3xs text-slate-600 dark:text-slate-300">
                <strong className="font-extrabold">Bronze Level Upgrade:</strong> Every new registration starts at Bronze. Points are earned via verified clinical activities.
              </p>
            </div>

          </div>

          {/* Right Block: General input fields (Col 8) */}
          <div className="lg:col-span-8 rounded-xl bg-white dark:bg-slate-900 p-5 border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-4 text-left">
            
            {errorMsg && (
              <div className="p-2.5 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 rounded-lg text-3xs text-red-600 flex items-center gap-1.5">
                <AlertCircle className="h-3.5 w-3.5" />
                <strong>{errorMsg}</strong>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Full Name TH */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t.fullName} <span className="text-red-500">*</span></label>
                <input 
                  id="reg-input-name"
                  type="text" 
                  required
                  placeholder="เช่น สมชาย รักดี" 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent px-4 py-2.5 text-xs focus:ring-2 focus:ring-red-600 focus:outline-none dark:text-white"
                />
              </div>

              {/* Full Name EN */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t.fullNameEn}</label>
                <input 
                  id="reg-input-name-en"
                  type="text" 
                  placeholder="e.g. Somchai Rakdee" 
                  value={fullNameEn}
                  onChange={(e) => setFullNameEn(e.target.value)}
                  className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent px-4 py-2.5 text-xs focus:ring-2 focus:ring-red-600 focus:outline-none dark:text-white"
                />
              </div>

              {/* National ID */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t.nationalId}</label>
                <input 
                  id="reg-input-national-id"
                  type="text" 
                  placeholder="1-2345-67890-12-3" 
                  value={nationalId}
                  onChange={(e) => setNationalId(e.target.value)}
                  className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent px-4 py-2.5 text-xs focus:ring-2 focus:ring-red-600 focus:outline-none dark:text-white"
                />
              </div>

              {/* Gender */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t.gender}</label>
                <select 
                  id="reg-select-gender"
                  value={gender}
                  onChange={(e) => setGender(e.target.value as any)}
                  className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent px-4 py-2.5 text-xs focus:ring-2 focus:ring-red-600 focus:outline-none dark:text-white"
                >
                  <option value="M">{t.genderM}</option>
                  <option value="F">{t.genderF}</option>
                  <option value="Other">{t.genderOther}</option>
                </select>
              </div>

              {/* Age */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t.age} <span className="text-red-500">*</span></label>
                <input 
                  id="reg-input-age"
                  type="number" 
                  placeholder="เช่น 28" 
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent px-4 py-2.5 text-xs focus:ring-2 focus:ring-red-600 focus:outline-none dark:text-white"
                />
              </div>

              {/* Weight */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t.weight} <span className="text-red-500">*</span></label>
                <input 
                  id="reg-input-weight"
                  type="number" 
                  placeholder="เช่น 65" 
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent px-4 py-2.5 text-xs focus:ring-2 focus:ring-red-600 focus:outline-none dark:text-white"
                />
              </div>

              {/* Height */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t.height} <span className="text-red-500">*</span></label>
                <input 
                  id="reg-input-height"
                  type="number" 
                  placeholder="เช่น 175" 
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent px-4 py-2.5 text-xs focus:ring-2 focus:ring-red-600 focus:outline-none dark:text-white"
                />
              </div>

              {/* Blood Type */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t.bloodType}</label>
                <select 
                  id="reg-select-bloodtype"
                  value={bloodType}
                  onChange={(e) => setBloodType(e.target.value as any)}
                  className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent px-4 py-2.5 text-xs focus:ring-2 focus:ring-red-600 focus:outline-none dark:text-white font-sans"
                >
                  <option value="O+">O Rh-Positive (O+)</option>
                  <option value="A+">A Rh-Positive (A+)</option>
                  <option value="B+">B Rh-Positive (B+)</option>
                  <option value="AB+">AB Rh-Positive (AB+)</option>
                  <option value="O-">O Rh-Negative (O-)</option>
                  <option value="A-">A Rh-Negative (A-)</option>
                  <option value="B-">B Rh-Negative (B-)</option>
                  <option value="AB-">AB Rh-Negative (AB-)</option>
                </select>
              </div>

              {/* Province */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t.province}</label>
                <select 
                  id="reg-select-province"
                  value={province}
                  onChange={handleProvinceChange}
                  className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent px-4 py-2.5 text-xs focus:ring-2 focus:ring-red-600 focus:outline-none dark:text-white"
                >
                  {provincesList.map(p => (
                    <option key={p.th} value={p.th}>{language === 'th' ? p.th : p.en}</option>
                  ))}
                </select>
              </div>

              {/* District */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t.district}</label>
                <input 
                  id="reg-input-district"
                  type="text" 
                  placeholder="เช่น ปทุมวัน" 
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent px-4 py-2.5 text-xs focus:ring-2 focus:ring-red-600 focus:outline-none dark:text-white"
                />
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t.phone} <span className="text-red-500">*</span></label>
                <input 
                  id="reg-input-phone"
                  type="tel" 
                  placeholder="เช่น 081-234-5678" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent px-4 py-2.5 text-xs focus:ring-2 focus:ring-red-600 focus:outline-none dark:text-white"
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t.email} <span className="text-red-500">*</span></label>
                <input 
                  id="reg-input-email"
                  type="email" 
                  placeholder="suchart.r@gmail.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent px-4 py-2.5 text-xs focus:ring-2 focus:ring-red-600 focus:outline-none dark:text-white"
                />
              </div>

              {/* Health status */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t.healthStatus}</label>
                <select 
                  id="reg-select-health"
                  value={healthStatus}
                  onChange={(e) => setHealthStatus(e.target.value)}
                  className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent px-4 py-2.5 text-xs focus:ring-2 focus:ring-red-600 focus:outline-none dark:text-white"
                >
                  <option value="healthy">{t.healthStatusHealthy}</option>
                  <option value="unwell">{t.healthStatusUnwell}</option>
                </select>
              </div>

              {/* Underlying Disease */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t.underlyingDisease}</label>
                <input 
                  id="reg-input-disease"
                  type="text" 
                  placeholder="ถ้าไม่มีใส่ -" 
                  value={underlyingDisease}
                  onChange={(e) => setUnderlyingDisease(e.target.value)}
                  className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent px-4 py-2.5 text-xs focus:ring-2 focus:ring-red-600 focus:outline-none dark:text-white"
                />
              </div>

              {/* Last Donation Date */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t.lastDonationDate}</label>
                <input 
                  id="reg-input-last-date"
                  type="date" 
                  value={lastDonationDate}
                  onChange={(e) => setLastDonationDate(e.target.value)}
                  className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent px-4 py-2.5 text-xs focus:ring-2 focus:ring-red-600 focus:outline-none dark:text-white"
                />
              </div>

              {/* Emergency availability readiness */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t.availability}</label>
                <select 
                  id="reg-select-avail"
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value as any)}
                  className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent px-4 py-2.5 text-xs focus:ring-2 focus:ring-red-600 focus:outline-none dark:text-white"
                >
                  <option value="ready">{t.availReady}</option>
                  <option value="call_first">{t.availCallFirst}</option>
                  <option value="no">{t.availNo}</option>
                </select>
              </div>

              {/* Emergency Contact */}
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t.emergencyContact}</label>
                <input 
                  id="reg-input-emergency-contact"
                  type="text" 
                  placeholder="เช่น มารดา (08X-XXX-XXXX)" 
                  value={emergencyContact}
                  onChange={(e) => setEmergencyContact(e.target.value)}
                  className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent px-4 py-2.5 text-xs focus:ring-2 focus:ring-red-600 focus:outline-none dark:text-white"
                />
              </div>

            </div>

            {/* Consent Checkbox */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800/50">
              <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400 cursor-pointer">
                <input 
                  id="reg-consent-checkbox"
                  type="checkbox" 
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 dark:border-slate-800 text-red-600 focus:ring-red-600" 
                />
                <span>{t.consent}</span>
              </label>
            </div>

            {/* Form actions */}
            <div className="flex flex-col sm:flex-row gap-2 pt-3 border-t border-slate-100 dark:border-slate-800/50">
              <button
                id="reg-clear-form-btn"
                type="button"
                onClick={handleClear}
                className="inline-flex items-center justify-center gap-1 rounded-lg bg-slate-50 dark:bg-slate-850 hover:bg-slate-100 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 px-4 py-2 text-2xs font-bold cursor-pointer transition-all active:scale-95"
              >
                <Trash2 className="h-4 w-4" />
                <span>{t.btnClear}</span>
              </button>
              
              <button
                id="reg-preview-card-btn"
                type="button"
                onClick={() => setShowPreviewModal(true)}
                className="inline-flex items-center justify-center gap-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 px-4 py-2 text-2xs font-bold shadow-sm cursor-pointer transition-all hover:bg-slate-50 active:scale-95"
              >
                <Eye className="h-4 w-4" />
                <span>{t.btnPreview}</span>
              </button>

              <button
                id="reg-submit-register-btn"
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white px-4 py-2 text-2xs font-bold shadow-sm cursor-pointer transition-all active:scale-95"
              >
                <Heart className="h-4 w-4 animate-pulse" />
                <span>{t.btnRegister}</span>
              </button>
            </div>

          </div>

        </form>
      ) : (
        /* SUCCESS SCREEN AND DIGITAL CARD PRESENTATION */
        <div className="max-w-2xl mx-auto rounded-3xl bg-white dark:bg-slate-900 p-8 border border-slate-100 dark:border-slate-800/80 shadow-2xl text-center space-y-8 animate-in zoom-in-95 duration-300 text-left">
          
          <div className="flex flex-col items-center gap-3">
            <div className="h-16 w-16 bg-emerald-100 dark:bg-emerald-950/40 rounded-full flex items-center justify-center text-emerald-600">
              <ShieldCheck className="h-10 w-10 animate-bounce" />
            </div>
            <h2 className="text-2xl font-black text-slate-800 dark:text-white text-center">{t.regSuccessTitle}</h2>
            <p className="text-sm text-slate-500 text-center max-w-md">{t.regSuccessDesc}</p>
          </div>

          {/* THE DIGITAL BLOOD HERO CARD (Stunning visual design) */}
          <div className="relative mx-auto max-w-sm rounded-3xl overflow-hidden bg-gradient-to-br from-red-600 via-rose-600 to-red-800 text-white p-6 shadow-2xl shadow-red-600/25 border border-red-500/30">
            
            {/* Background design accents */}
            <div className="absolute right-0 top-0 h-44 w-44 rounded-full bg-white/5 blur-3xl"></div>
            <div className="absolute left-0 bottom-0 h-24 w-24 rounded-full bg-white/5 blur-2xl"></div>

            <div className="flex justify-between items-start border-b border-white/20 pb-4 mb-4">
              <div>
                <span className="text-white/60 text-[10px] uppercase font-black tracking-widest">BLOODLINK DIGITAL HERO</span>
                <h4 className="text-lg font-black font-sans">BloodLink AI</h4>
              </div>
              <div className="h-11 w-11 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center font-black text-lg font-sans">
                {registeredDonor?.bloodType}
              </div>
            </div>

            <div className="flex gap-4 items-center mb-6">
              <img 
                referrerPolicy="no-referrer"
                src={registeredDonor?.avatarUrl} 
                alt="Donor Avatar" 
                className="h-16 w-16 rounded-2xl object-cover border-2 border-white/30"
              />
              <div className="text-left">
                <span className="block text-xs font-medium text-white/70">MEMBER NAME</span>
                <strong className="block text-md font-extrabold font-sans leading-tight">
                  {language === 'th' ? registeredDonor?.name : registeredDonor?.nameEn}
                </strong>
                <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full bg-amber-400 text-slate-900 text-[10px] font-black">
                  ★ {registeredDonor?.heroLevel}
                </span>
              </div>
            </div>

            {/* Grid stats */}
            <div className="grid grid-cols-2 gap-4 border-t border-white/15 pt-4 text-xs">
              <div className="text-left">
                <span className="block text-white/50 text-[10px]">DONOR ID</span>
                <strong className="font-mono">{registeredDonor?.id}</strong>
              </div>
              <div className="text-left">
                <span className="block text-white/50 text-[10px]">CURRENT POINTS</span>
                <strong className="font-sans">{registeredDonor?.points} Points</strong>
              </div>
              <div className="text-left">
                <span className="block text-white/50 text-[10px]">PROVINCE</span>
                <strong className="font-sans">{language === 'th' ? registeredDonor?.province : registeredDonor?.provinceEn}</strong>
              </div>
              <div className="text-left">
                <span className="block text-white/50 text-[10px]">ELIGIBILITY STATUS</span>
                <strong className="text-emerald-300 font-extrabold flex items-center gap-1">
                  ● Eligible
                </strong>
              </div>
            </div>

            {/* QR Code and stamp mock */}
            <div className="mt-5 border-t border-white/15 pt-4 flex justify-between items-center text-3xs text-white/60">
              <span className="text-left max-w-[180px]">Scan to verify health clearance at Red Cross counters</span>
              
              {/* QR Mock code */}
              <div className="h-12 w-12 bg-white p-1 rounded-lg">
                <img referrerPolicy="no-referrer" src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=50&h=50&q=80" className="h-full w-full opacity-0" />
                <div className="h-full w-full bg-slate-950 flex flex-wrap gap-0.5 p-0.5">
                  <div className="w-3 h-3 bg-white"></div>
                  <div className="w-1.5 h-1.5 bg-white"></div>
                  <div className="w-3 h-3 bg-white"></div>
                  <div className="w-1.5 h-1.5 bg-white"></div>
                  <div className="w-3 h-3 bg-white"></div>
                  <div className="w-3 h-3 bg-white"></div>
                </div>
              </div>

            </div>

          </div>

          {/* Action to download or restart */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              id="download-donor-certificate-btn"
              onClick={() => alert(language === 'th' ? 'จำลองการดาวน์โหลดเสร็จสมบูรณ์' : 'Certificate simulated download complete.')}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 px-6 py-3.5 text-xs font-bold cursor-pointer transition-all hover:bg-slate-50"
            >
              <Download className="h-4.5 w-4.5 text-red-600" />
              <span>{t.downloadCertificate}</span>
            </button>
            <button
              id="back-to-registration-btn"
              onClick={handleClear}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-red-600 hover:bg-red-700 text-white px-6 py-3.5 text-xs font-bold shadow-md cursor-pointer transition-all"
            >
              <RefreshCw className="h-4.5 w-4.5" />
              <span>{language === 'th' ? 'ลงทะเบียนเพิ่มเติม' : 'Register another donor'}</span>
            </button>
          </div>

        </div>
      )}

      {/* PREVIEW CARD POPUP MODAL (Only when showPreviewModal is active) */}
      {showPreviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 max-w-sm w-full space-y-6 text-center animate-in zoom-in-95">
            <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
              {language === 'th' ? 'ตัวอย่างบัตรผู้บริจาคดิจิทัลของคุณ' : 'Your Digital Donor Card Preview'}
            </h3>
            
            {/* The mock card layout */}
            <div className="rounded-2xl bg-gradient-to-br from-rose-600 to-red-700 text-white p-5 text-left space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-2xs font-extrabold text-white/70">PREVIEW</span>
                <span className="text-lg font-black">{bloodType}</span>
              </div>
              <div>
                <span className="block text-3xs text-white/50">MEMBER</span>
                <strong className="block text-sm font-extrabold">{fullName || 'Your Name'}</strong>
              </div>
            </div>

            <button
              id="close-card-preview-btn"
              onClick={() => setShowPreviewModal(false)}
              className="w-full inline-flex items-center justify-center rounded-xl bg-red-600 hover:bg-red-700 text-white py-2.5 text-xs font-bold cursor-pointer"
            >
              Close Preview
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
