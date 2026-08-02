export interface Donor {
  id: string;
  name: string;
  nameEn: string;
  bloodType: 'A+' | 'A-' | 'B+' | 'B-' | 'O+' | 'O-' | 'AB+' | 'AB-';
  gender: 'M' | 'F' | 'Other';
  age: number;
  weight: number;
  height: number;
  province: string;
  provinceEn: string;
  district: string;
  phone: string;
  email: string;
  healthStatus: string;
  healthStatusEn: string;
  underlyingDisease: string;
  lastDonationDate: string;
  available: boolean;
  avatarUrl: string;
  heroLevel: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';
  points: number;
  donationsCount: number;
}

export interface Hospital {
  id: string;
  name: string;
  nameEn: string;
  province: string;
  provinceEn: string;
  stock: { [key: string]: number }; // blood type -> units
  phone: string;
}

export interface EmergencyRequest {
  id: string;
  hospitalId: string;
  hospitalName: string;
  hospitalNameEn: string;
  bloodType: string;
  unitsNeeded: number;
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  province: string;
  provinceEn: string;
  date: string;
  timeRemainingSec: number;
  notifiedCount: number;
  matchedCount: number;
  responseTimeMin: number;
}

export interface BloodCampaign {
  id: string;
  title: string;
  titleEn: string;
  location: string;
  locationEn: string;
  date: string;
  donorsRegistered: number;
  targetUnits: number;
}

export interface SystemNotification {
  id: string;
  type: 'emergency' | 'reminder' | 'campaign' | 'system';
  title: string;
  titleEn: string;
  message: string;
  messageEn: string;
  timestamp: string;
  read: boolean;
}

// Full multi-language dictionary for seamless switching
export const translations = {
  th: {
    // Top Navigation & Common
    appName: "BloodLink AI",
    tagline: "ระบบจัดการผู้บริจาคโลหิตอัจฉริยะด้วยปัญญาประดิษฐ์",
    searchPlaceholder: "ค้นหาผู้บริจาค, โรงพยาบาล หรือจังหวัด...",
    emergencyBtn: "แจ้งเหตุฉุกเฉิน",
    langSwitch: "English",
    hello: "สวัสดี",
    allRightReserved: "สงวนลิขสิทธิ์",
    about: "เกี่ยวกับเรา",
    privacy: "นโยบายความเป็นส่วนตัว",
    terms: "เงื่อนไขการใช้งาน",
    contact: "ติดต่อเรา",
    loading: "กำลังโหลดข้อมูลระบบ...",
    success: "ดำเนินการสำเร็จ!",
    error: "เกิดข้อผิดพลาดในการประมวลผล",

    // Sidebar
    menuDashboard: "แดชบอร์ดหลัก",
    menuMap: "แผนที่โลหิตอัจฉริยะ",
    menuDonors: "ผู้บริจาค",
    menuRegister: "ลงทะเบียนผู้บริจาค",
    menuHospitals: "โรงพยาบาล / คลัง",
    menuAnalytics: "สถิติและการวิเคราะห์",
    menuPrediction: "AI คาดการณ์วิกฤต",
    menuEmergency: "ศูนย์ฉุกเฉิน",
    menuLeaderboard: "ทำเนียบฮีโร่",
    menuExecutive: "ผู้บริหารระดับสูง",
    menuSettings: "ตั้งค่าระบบ",

    // Landing Page
    heroTitle: "BloodLink AI",
    heroSubtitle: "เชื่อมโยงผู้ให้ ต่อลมหายใจผู้รับ ด้วยขุมพลัง AI ยุคใหม่",
    heroDesc: "แพลตฟอร์มบริหารจัดการโลหิตแห่งชาติอัจฉริยะ เชื่อมต่อผู้บริจาค โรงพยาบาล และผู้ต้องการโลหิตแบบเรียลไทม์ ด้วยอัลกอริทึมจับคู่แม่นยำและการคาดการณ์อุปสงค์อุปทานล่วงหน้า เพื่อไม่ให้มีใครต้องรอคอยโลหิตในวินาทีวิกฤต",
    btnRegisterDonor: "ลงทะเบียนผู้บริจาคใหม่",
    btnFindBlood: "ขอรับบริจาคโลหิต",
    btnExploreDashboard: "เข้าสู่แดชบอร์ดหลัก",
    statsDonors: "ผู้บริจาคลงทะเบียน",
    statsHospitals: "โรงพยาบาลเครือข่าย",
    statsCenters: "ศูนย์รับบริจาค",
    statsLivesSaved: "ชีวิตที่ได้รับการช่วย",
    statsEmergencyRequests: "เคสฉุกเฉินวันนี้",

    // Landing features
    featRegistry: "ระบบลงทะเบียนกลาง",
    featRegistryDesc: "บันทึกข้อมูลและประวัติการบริจาคผ่านระบบดิจิทัล ปลอดภัย และอัปเดตเรียลไทม์",
    featAiMatching: "AI จับคู่ผู้บริจาคด่วน",
    featAiMatchingDesc: "คำนวณหมู่โลหิต ระยะทาง เวลาเดินทาง และประวัติสุขภาพ ค้นหาผู้บริจาคที่พร้อมที่สุดใน 10 วินาที",
    featMap: "แผนที่วิเคราะห์ความหนาแน่น",
    featMapDesc: "แสดงจุดรับบริจาค ปริมาณสต็อกคลัง และผู้บริจาคที่มีชีวิตชีวาในแต่ละจังหวัด",
    featPrediction: "ระบบคาดการณ์วิกฤตคลัง",
    featPredictionDesc: "AI ประเมินแนวโน้มการใช้และเตือนภัยล่วงหน้า 14 วัน ป้องกันภาวะขาดแคลนโลหิต",

    // Main Dashboard
    kpiTotalDonors: "ผู้บริจาคสะสม",
    kpiConnectedHospitals: "โรงพยาบาลที่เชื่อมต่อ",
    kpiTodayRequests: "คำขอโลหิตวันนี้",
    kpiEmergencyRequests: "เคสฉุกเฉินเร่งด่วน",
    kpiBloodStock: "คลังสำรองโลหิตชาติ",
    kpiCriticalBloodTypes: "กรุ๊ปเลือดวิกฤต",
    kpiBloodHeroMembers: "สมาชิก Blood Hero",
    kpiAiAvailability: "คะแนนเสถียรภาพคลัง (AI)",
    kpiUnits: "ยูนิต",
    kpiActive: "เคส",

    // AI Insight Panel
    aiPanelTitle: "ศูนย์วิเคราะห์และแนะนำโดย AI",
    aiScoreStatus: "สถานะระบบ:",
    aiStatusStable: "ปกติ / เสถียรสูง",
    aiStatusWarning: "เฝ้าระวังบางพื้นที่",
    aiExplanation: "บทวิเคราะห์เชิงลึก:",
    aiExpText: "กลุ่มโลหิต O และ A ยังคงอยู่ในเกณฑ์ปลอดภัยในพื้นที่กรุงเทพฯ และภาคเหนือ แต่กลุ่มโลหิตหายาก AB- และ O- เริ่มขาดแคลนในพื้นที่ภาคใต้ตอนล่าง (ยะลา, ปัตตานี, นราธิวาส) คาดว่าจะวิกฤตใน 9 วันข้างหน้า",
    aiRecommend: "ข้อเสนอแนะเชิงรุกจาก AI:",
    aiRecText: "ควรเริ่มแคมเปญกระตุ้นด่วนในพื้นที่ภาคใต้ และแจ้งเตือนผู้บริจาคกลุ่ม AB- ผ่านแอปพลิเคชันเพื่อขอการบริจาคสำรองแบบนัดหมายล่วงหน้า",
    aiLaunchBtn: "เริ่มแคมเปญบริจาคเชิงรุก",

    // Smart Map Dashboard
    mapTitle: "แผนที่วิเคราะห์โลหิตแห่งประเทศไทย (Smart Thailand Map)",
    mapSubtitle: "แสดงข้อมูลเชิงตำแหน่งแบบกระจายตัวพร้อมการควบคุมเลเยอร์และการวิเคราะห์ระดับจังหวัด",
    layerDonors: "ผู้บริจาค",
    layerHospitals: "โรงพยาบาล",
    layerCenters: "ศูนย์รับบริจาค",
    layerEmergency: "คำขอฉุกเฉิน",
    layerStock: "ระดับสต็อกคลัง",
    mapLegendTitle: "เกณฑ์ประเมินสต็อกระดับจังหวัด",
    legendEnough: "ปลอดภัย (>90%)",
    legendMedium: "เริ่มลดลง (60-90%)",
    legendLow: "ขาดแคลน (30-60%)",
    legendCritical: "วิกฤตขั้นสูง (<30%)",
    clickProvincePrompt: "คลิกบนจังหวัดที่แสดงเพื่อเปิดดูข้อมูลเจาะลึก",
    selectedProvinceData: "ข้อมูลเชิงลึกจังหวัด",

    // Donor Registration Form
    regTitle: "ลงทะเบียนผู้บริจาคโลหิตอัจฉริยะ",
    regSubtitle: "กรอกข้อมูลของคุณเพื่อเป็นส่วนหนึ่งในการช่วยเหลือชีวิตผู้อื่นผ่านฐานข้อมูลที่เชื่อมต่อด้วย AI",
    uploadPhoto: "อัปโหลดรูปภาพโปรไฟล์",
    fullName: "ชื่อ-นามสกุล (ภาษาไทย)",
    fullNameEn: "ชื่อ-นามสกุล (ภาษาอังกฤษ)",
    nationalId: "เลขบัตรประจำตัวประชาชน",
    gender: "เพศ",
    genderM: "ชาย",
    genderF: "หญิง",
    genderOther: "อื่นๆ",
    age: "อายุ (ปี)",
    weight: "น้ำหนัก (กก.)",
    height: "ส่วนสูง (ซม.)",
    bloodType: "กรุ๊ปเลือด",
    province: "จังหวัดที่อยู่ปัจจุบัน",
    district: "อำเภอ/เขต",
    phone: "เบอร์โทรศัพท์ติดต่อ",
    email: "อีเมล",
    healthStatus: "สถานะสุขภาพปัจจุบัน",
    healthStatusHealthy: "สมบูรณ์แข็งแรงดี ไม่มีการผ่าตัดใหญ่ใน 6 เดือน",
    healthStatusUnwell: "มีอาการอ่อนเพลีย/นอนน้อยกว่า 6 ชั่วโมง",
    underlyingDisease: "โรคประจำตัว (ถ้ามี)",
    lastDonationDate: "วันที่บริจาคโลหิตครั้งล่าสุด",
    availability: "ความพร้อมในการบริจาคฉุกเฉิน",
    availReady: "พร้อมตลอดเวลาเมื่อมีเคสด่วน",
    availCallFirst: "ติดต่อสอบถามก่อนล่วงหน้า",
    availNo: "ไม่สะดวกรับเคสฉุกเฉิน",
    emergencyContact: "เบอร์ผู้ติดต่อฉุกเฉิน",
    consent: "ฉันยินยอมให้เก็บรักษาข้อมูลการบริจาคและยอมรับข้อกำหนดนโยบายความปลอดภัย",
    btnRegister: "ลงทะเบียนผู้บริจาค",
    btnClear: "ล้างข้อมูล",
    btnPreview: "แสดงตัวอย่างการ์ดฮีโร่",
    regSuccessTitle: "ลงทะเบียนสำเร็จ!",
    regSuccessDesc: "คุณเข้าสู่ทำเนียบ Blood Hero เรียบร้อยแล้ว ขอขอบพระคุณความกล้าหาญของคุณ",
    downloadCard: "ดาวน์โหลดบัตรผู้บริจาคดิจิทัล",

    // Hospital Dashboard
    hospTitle: "แผงควบคุมฝ่ายแพทย์และคลังเลือดโรงพยาบาล",
    hospSub: "ส่งคำขอฉุกเฉิน จัดการปริมาณสำรอง และวิเคราะห์ความสอดคล้องทางการแพทย์",
    hospInfo: "ข้อมูลโรงพยาบาลปัจจุบัน",
    hospStockTitle: "ปริมาณโลหิตสำรองในคลังปัจจุบัน",
    hospCreateRequest: "สร้างใบคำขอรับโลหิตฉุกเฉินด่วนที่สุด",
    reqHospital: "โรงพยาบาลผู้ขอ",
    reqUnits: "จำนวนที่ต้องการ (ยูนิต)",
    reqPriority: "ระดับความเร่งด่วน",
    priorityCritical: "วิกฤตสูงสุด (ใช้ทันที)",
    priorityHigh: "ด่วนมาก (ภายใน 2 ชม.)",
    priorityMedium: "เร่งด่วนทั่วไป (ภายใน 12 ชม.)",
    btnSubmitRequest: "ส่งคำขอพร้อมจับคู่ AI",
    activeEmergencyRequests: "รายการคำขอวิกฤตที่กำลังดำเนินการ",

    // AI Matching Engine Display
    matchingTitle: "AI Intelligent Matcher",
    matchingSubtitle: "วิเคราะห์ระยะทาง ระยะเวลาเดินทาง อัตราความเข้ากันได้ และความเต็มใจในการบริจาคฉุกเฉิน",
    matchScore: "คะแนนความเข้ากันได้",
    matchConfidence: "ความมั่นใจของ AI",
    estArrival: "คาดการณ์เวลาเดินทางถึง",
    topMatchList: "อันดับผู้บริจาคที่ตรงคุณลักษณะสูงสุด 10 ท่าน",
    notifySelected: "แจ้งเตือนผู้บริจาคที่เลือกผ่าน SMS/Line ด่วน",

    // AI Prediction Panel
    predictionTitle: "ระบบพยากรณ์ภาวะวิกฤตคลังโลหิต (AI Forecast)",
    predictionSub: "ประมวลผลด้วยโมเดลวิเคราะห์ข้อมูลอนุกรมเวลา (TimeSeries) คาดการณ์ความต้องการระดับจังหวัด",
    predRiskLevel: "ระดับความเสี่ยงภัย",
    predDaysRemaining: "วันที่คลังคงเหลือปลอดภัย",
    predBangkok: "กรุงเทพมหานคร",
    predChiangMai: "เชียงใหม่",
    predYala: "ยะลา",
    predChonburi: "ชลบุรี",
    predKhonKaen: "ขอนแก่น",
    statusSafe: "ปลอดภัยสูง",
    statusWarning: "เสี่ยงปานกลาง",
    statusDanger: "ขาดแคลนเฉียบพลัน",

    // Emergency Dashboard / Command Center
    emergencyCenterTitle: "ศูนย์บัญชาการวิกฤตโลหิตแห่งชาติ (National Emergency Command Center)",
    emergencyCenterSub: "ติดตามเคสฉุกเฉินที่กำลังแข่งขันกับเวลาแบบเรียลไทม์ พร้อมการคำนวณการเดินทางและตอบสนอง",
    countdown: "เวลาวิกฤตที่เหลือ",
    matchedDonors: "ผู้บริจาคที่ยินยอมแล้ว",
    notifiedStatus: "ส่งสัญญาณด่วนแล้ว",
    avgResponse: "เวลาตอบรับเฉลี่ย",

    // Gamification & Blood Hero Card
    heroTitlePage: "ทำเนียบผู้กล้า Blood Hero Gamification",
    heroSub: "ร่วมบริจาค สะสมคะแนน เลื่อนขั้นรับสิทธิพิเศษ และเกียรติบัตรอิเล็กทรอนิกส์",
    badgeBronze: "ทองแดง (1 ครั้ง)",
    badgeSilver: "เงิน (3 ครั้ง)",
    badgeGold: "ทอง (5 ครั้ง)",
    badgePlatinum: "แพลทินัม (8 ครั้ง)",
    badgeDiamond: "เพชร (12 ครั้งขึ้นไป)",
    rewardPoints: "คะแนนสะสม",
    leaderboardTitle: "ตารางอันดับผู้กล้าบริจาคโลหิตสูงสุด",
    downloadCertificate: "ดาวน์โหลดเกียรติบัตรผู้ทรงเกียรติ",
    upcomingEligibility: "วันที่มีสิทธิ์บริจาคครั้งต่อไป",

    // Executive view
    execTitle: "แดชบอร์ดบริหารเชิงลึกระดับชาติ (Executive Executive View)",
    execSub: "สำหรับกระทรวงสาธารณสุข และสภากาชาดไทย เพื่อควบคุมยุทธศาสตร์ความมั่นคงทางการแพทย์",
    systemHealth: "ความสมบูรณ์ของเครือข่าย",
    nationalStockIndex: "ดัชนีคลังเลือดภาพรวมประเทศ",
    criticalProvinces: "จังหวัดวิกฤตสูงสุดวันนี้",
    generateReportBtn: "ส่งออกรายงานสรุปภาพรวม (PDF/Excel)",
    generateSuccess: "สร้างไฟล์รายงานภาพรวมเสร็จสมบูรณ์ ระบบพร้อมดาวน์โหลด",
  },
  en: {
    // Top Navigation & Common
    appName: "BloodLink AI",
    tagline: "AI-Powered Intelligent Blood Donor Management Platform",
    searchPlaceholder: "Search donors, hospitals, or provinces...",
    emergencyBtn: "Emergency Trigger",
    langSwitch: "ไทย",
    hello: "Hello",
    allRightReserved: "All Rights Reserved",
    about: "About Us",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    contact: "Contact Us",
    loading: "Loading system data...",
    success: "Action completed successfully!",
    error: "An error occurred during processing",

    // Sidebar
    menuDashboard: "Dashboard",
    menuMap: "Smart Blood Map",
    menuDonors: "Donors",
    menuRegister: "Register as Donor",
    menuHospitals: "Hospitals & Inventory",
    menuAnalytics: "Analytics & Statistics",
    menuPrediction: "AI Crisis Forecast",
    menuEmergency: "Emergency Center",
    menuLeaderboard: "Hero Leaderboard",
    menuExecutive: "Executive View",
    menuSettings: "Settings",

    // Landing Page
    heroTitle: "BloodLink AI",
    heroSubtitle: "Connecting Donors, Preserving Life with Next-Gen AI",
    heroDesc: "A national-grade intelligent blood donor platform seamlessly uniting donors, hospitals, and emergency requests in real-time. Powering lives through smart matching algorithms and proactive supply forecasts.",
    btnRegisterDonor: "Register as Donor",
    btnFindBlood: "Request Blood Support",
    btnExploreDashboard: "Explore Central Dashboard",
    statsDonors: "Registered Donors",
    statsHospitals: "Partner Hospitals",
    statsCenters: "Donation Centers",
    statsLivesSaved: "Estimated Lives Saved",
    statsEmergencyRequests: "Active Emergencies Today",

    // Landing features
    featRegistry: "Centralized Digital Registry",
    featRegistryDesc: "Secure, real-time updated donor records and donation histories stored digitally.",
    featAiMatching: "Instant AI Matcher",
    featAiMatchingDesc: "Finds the most eligible matching donors in under 10 seconds using location, type, and readiness metrics.",
    featMap: "Geospatial Heatmap",
    featMapDesc: "Analyze regional blood levels, hospital stocks, and donor distribution profiles visually.",
    featPrediction: "AI Shortage Forecast",
    featPredictionDesc: "Predicts blood type specific regional deficits 14 days in advance to initiate proactive campaigns.",

    // Main Dashboard
    kpiTotalDonors: "Total Donors",
    kpiConnectedHospitals: "Connected Hospitals",
    kpiTodayRequests: "Today's Blood Requests",
    kpiEmergencyRequests: "Active Emergencies",
    kpiBloodStock: "National Blood Reserves",
    kpiCriticalBloodTypes: "Critical Deficit Types",
    kpiBloodHeroMembers: "Blood Hero Members",
    kpiAiAvailability: "AI Stock Stability Score",
    kpiUnits: "Units",
    kpiActive: "Cases",

    // AI Insight Panel
    aiPanelTitle: "AI Cognitive Analysis & Recommendations",
    aiScoreStatus: "System Status:",
    aiStatusStable: "Highly Stable",
    aiStatusWarning: "Regional Surveillance Active",
    aiExplanation: "Deep Insights:",
    aiExpText: "Blood groups O and A remain stable in Bangkok and Northern areas. However, rare groups AB- and O- are rapidly entering deficit in the Southern Border provinces (Yala, Pattani, Narathiwat). Shortage is highly predicted within 9 days.",
    aiRecommend: "Proactive Actions Recommended:",
    aiRecText: "Immediately launch local recruitment campaigns in Southern provinces. Broadcast soft push notifications to registered AB- donors for reservation appointments.",
    aiLaunchBtn: "Launch Precision Campaign",

    // Smart Map Dashboard
    mapTitle: "Smart Thailand Blood Distribution Map",
    mapSubtitle: "High-fidelity spatial layout tracking with interactive layers and regional forecasting stats.",
    layerDonors: "Donors",
    layerHospitals: "Hospitals",
    layerCenters: "Donation Centers",
    layerEmergency: "Emergencies",
    layerStock: "Inventory Status",
    mapLegendTitle: "Provincial Stock Stability Indicator",
    legendEnough: "Safe Reserves (>90%)",
    legendMedium: "Moderate Stocks (60-90%)",
    legendLow: "Low Stock Alert (30-60%)",
    legendCritical: "Critical Deficit (<30%)",
    clickProvincePrompt: "Click on any highlighted province to query specific data panels",
    selectedProvinceData: "Provincial Insight Board",

    // Donor Registration Form
    regTitle: "Smart Blood Donor Registration",
    regSubtitle: "Register your donor profile securely into our AI-connected national health database.",
    uploadPhoto: "Upload Profile Avatar",
    fullName: "Full Name (Thai)",
    fullNameEn: "Full Name (English)",
    nationalId: "National ID / Passport Number",
    gender: "Gender",
    genderM: "Male",
    genderF: "Female",
    genderOther: "Other",
    age: "Age (Years)",
    weight: "Weight (kg)",
    height: "Height (cm)",
    bloodType: "Blood Type",
    province: "Current Province",
    district: "District / Sub-district",
    phone: "Mobile Phone Number",
    email: "Email Address",
    healthStatus: "Medical Clearance Status",
    healthStatusHealthy: "Fully healthy, no major surgeries within 6 months",
    healthStatusUnwell: "Fatigued / Slept less than 6 hours last night",
    underlyingDisease: "Underlying Conditions (if any)",
    lastDonationDate: "Last Donation Date",
    availability: "Emergency Readiness",
    availReady: "Ready to assist immediately for urgent cases",
    availCallFirst: "Contact and verify availability first",
    availNo: "Do not contact for emergency requests",
    emergencyContact: "Emergency Contact Phone",
    consent: "I authorize secure storage of my records and agree to terms of health policies",
    btnRegister: "Register Profile",
    btnClear: "Clear Form",
    btnPreview: "Preview Digital Card",
    regSuccessTitle: "Registration Complete!",
    regSuccessDesc: "Thank you for your courage! Your digital Blood Hero profile is now activated.",
    downloadCard: "Download Digital Donor Card",

    // Hospital Dashboard
    hospTitle: "Clinical Hospital Logistics Control",
    hospSub: "Broadcast critical donor matching requests, monitor local stock levels, and review matching insights.",
    hospInfo: "Hospital Information Panel",
    hospStockTitle: "Current On-site Blood Inventories",
    hospCreateRequest: "Submit Critical Emergency Blood Request",
    reqHospital: "Requesting Hospital",
    reqUnits: "Units Required",
    reqPriority: "Urgency Level",
    priorityCritical: "Immediate (Under 30 Min)",
    priorityHigh: "Urgent (Within 2 Hours)",
    priorityMedium: "Standard (Within 12 Hours)",
    btnSubmitRequest: "Publish & Solve via AI",
    activeEmergencyRequests: "Active Clinical Emergencies Under Treatment",

    // AI Matching Engine Display
    matchingTitle: "AI Intelligent Matcher",
    matchingSubtitle: "Real-time vector calculation of distance, travel time, compatibility, and readiness metrics.",
    matchScore: "Match Affinity Score",
    matchConfidence: "AI Confidence Index",
    estArrival: "Estimated Travel Arrival",
    topMatchList: "Top 10 High-Affinity Eligible Donors Found",
    notifySelected: "Instantly Dispatch Urgent SMS/App Notifications",

    // AI Prediction Panel
    predictionTitle: "AI Regional Stock Forecasting Engine",
    predictionSub: "TimeSeries mathematical models forecasting upcoming regional shortages and demand spikes.",
    predRiskLevel: "Shortage Risk",
    predDaysRemaining: "Estimated Safe Days",
    predBangkok: "Bangkok Metropolitan",
    predChiangMai: "Chiang Mai",
    predYala: "Yala Province",
    predChonburi: "Chonburi Region",
    predKhonKaen: "Khon Kaen Core",
    statusSafe: "Highly Secure",
    statusWarning: "Moderate Threat",
    statusDanger: "Extreme Deficit Warning",

    // Emergency Dashboard / Command Center
    emergencyCenterTitle: "National Crisis Blood Command Center",
    emergencyCenterSub: "Live monitoring of clinical urgencies with automatic route/travel estimates and responsive confirmations.",
    countdown: "Critical Buffer Time",
    matchedDonors: "Pledged Heroes",
    notifiedStatus: "Alert Broadcast Status",
    avgResponse: "Avg Response Time",

    // Gamification & Blood Hero Card
    heroTitlePage: "Blood Hero Gamification & Achievements",
    heroSub: "Complete lifesaving missions, earn experience points, advance tiers, and claim your honors.",
    badgeBronze: "Bronze Tier (1 Donation)",
    badgeSilver: "Silver Tier (3 Donations)",
    badgeGold: "Gold Tier (5 Donations)",
    badgePlatinum: "Platinum Tier (8 Donations)",
    badgeDiamond: "Diamond Tier (12+ Donations)",
    rewardPoints: "Activity Points",
    leaderboardTitle: "National Lifesavers Leaderboard",
    downloadCertificate: "Download Electronic Honorary Certificate",
    upcomingEligibility: "Next Eligible Donation Date",

    // Executive view
    execTitle: "Strategic National Executive Board",
    execSub: "Empowering Ministry officials and Red Cross supervisors with strategic countrywide command tools.",
    systemHealth: "Integrated Infrastructure Health",
    nationalStockIndex: "National Blood Volume Stability Index",
    criticalProvinces: "Top Deficit Provinces Today",
    generateReportBtn: "Export Strategic Assessment (PDF/Excel)",
    generateSuccess: "Strategic summary reports generated. Secure download starting...",
  }
};

// High-fidelity Mock Data matching Thai regions, provinces, and realistic hospital configurations
export const mockDonors: Donor[] = [
  {
    id: "D-101",
    name: "สมศักดิ์ รักดี",
    nameEn: "Somsak Rakdee",
    bloodType: "O+",
    gender: "M",
    age: 34,
    weight: 72,
    height: 175,
    province: "กรุงเทพฯ",
    provinceEn: "Bangkok",
    district: "ปทุมวัน",
    phone: "081-234-5678",
    email: "somsak.r@gmail.com",
    healthStatus: "สมบูรณ์แข็งแรงดี ไม่มีการผ่าตัดใหญ่ใน 6 เดือน",
    healthStatusEn: "Fully healthy, no major surgeries within 6 months",
    underlyingDisease: "-",
    lastDonationDate: "2026-03-12",
    available: true,
    avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80",
    heroLevel: "Gold",
    points: 2400,
    donationsCount: 6
  },
  {
    id: "D-102",
    name: "วิภาดา สมบูรณ์",
    nameEn: "Wipada Somboon",
    bloodType: "A-",
    gender: "F",
    age: 28,
    weight: 54,
    height: 162,
    province: "เชียงใหม่",
    provinceEn: "Chiang Mai",
    district: "เมืองเชียงใหม่",
    phone: "089-876-5432",
    email: "wipada.s@yahoo.com",
    healthStatus: "สมบูรณ์แข็งแรงดี ไม่มีการผ่าตัดใหญ่ใน 6 เดือน",
    healthStatusEn: "Fully healthy, no major surgeries within 6 months",
    underlyingDisease: "ภูมิแพ้อากาศเล็กน้อย",
    lastDonationDate: "2026-04-18",
    available: true,
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    heroLevel: "Silver",
    points: 1200,
    donationsCount: 3
  },
  {
    id: "D-103",
    name: "อนันต์ ทรัพย์แสนดี",
    nameEn: "Anan Supsandee",
    bloodType: "B+",
    gender: "M",
    age: 45,
    weight: 81,
    height: 178,
    province: "ขอนแก่น",
    provinceEn: "Khon Kaen",
    district: "เมืองขอนแก่น",
    phone: "086-555-1234",
    email: "anan.s@outlook.com",
    healthStatus: "สมบูรณ์แข็งแรงดี ไม่มีการผ่าตัดใหญ่ใน 6 เดือน",
    healthStatusEn: "Fully healthy, no major surgeries within 6 months",
    underlyingDisease: "-",
    lastDonationDate: "2026-05-02",
    available: true,
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    heroLevel: "Diamond",
    points: 5200,
    donationsCount: 13
  },
  {
    id: "D-104",
    name: "ณิชาภัทร วงศ์สว่าง",
    nameEn: "Nichaphat Wongsawang",
    bloodType: "AB-",
    gender: "F",
    age: 25,
    weight: 49,
    height: 158,
    province: "ยะลา",
    provinceEn: "Yala",
    district: "เมืองยะลา",
    phone: "082-333-4455",
    email: "nichaphat.w@gmail.com",
    healthStatus: "สมบูรณ์แข็งแรงดี ไม่มีการผ่าตัดใหญ่ใน 6 เดือน",
    healthStatusEn: "Fully healthy, no major surgeries within 6 months",
    underlyingDisease: "-",
    lastDonationDate: "2026-01-20",
    available: true,
    avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80",
    heroLevel: "Bronze",
    points: 400,
    donationsCount: 1
  },
  {
    id: "D-105",
    name: "เกียรติศักดิ์ มั่นคง",
    nameEn: "Kiattisak Mankong",
    bloodType: "O-",
    gender: "M",
    age: 39,
    weight: 75,
    height: 172,
    province: "ปัตตานี",
    provinceEn: "Pattani",
    district: "สายบุรี",
    phone: "084-222-7788",
    email: "kiat.mankong@gmail.com",
    healthStatus: "สมบูรณ์แข็งแรงดี ไม่มีการผ่าตัดใหญ่ใน 6 เดือน",
    healthStatusEn: "Fully healthy, no major surgeries within 6 months",
    underlyingDisease: "-",
    lastDonationDate: "2025-12-05",
    available: true,
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80",
    heroLevel: "Platinum",
    points: 3600,
    donationsCount: 9
  },
  {
    id: "D-106",
    name: "พัชราภรณ์ เกื้อกูล",
    nameEn: "Patcharaporn Kueakul",
    bloodType: "AB-",
    gender: "F",
    age: 31,
    weight: 56,
    height: 165,
    province: "นราธิวาส",
    provinceEn: "Narathiwat",
    district: "สุไหงโก-ลก",
    phone: "085-444-9988",
    email: "patchara.kuea@hotmail.com",
    healthStatus: "สมบูรณ์แข็งแรงดี ไม่มีการผ่าตัดใหญ่ใน 6 เดือน",
    healthStatusEn: "Fully healthy, no major surgeries within 6 months",
    underlyingDisease: "-",
    lastDonationDate: "2026-02-15",
    available: true,
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80",
    heroLevel: "Silver",
    points: 1600,
    donationsCount: 4
  },
  {
    id: "D-107",
    name: "ธีรเดช เจริญสุข",
    nameEn: "Theeradech Jaroensuk",
    bloodType: "O+",
    gender: "M",
    age: 29,
    weight: 68,
    height: 170,
    province: "ชลบุรี",
    provinceEn: "Chonburi",
    district: "ศรีราชา",
    phone: "083-999-0011",
    email: "theeradech.j@gmail.com",
    healthStatus: "สมบูรณ์แข็งแรงดี ไม่มีการผ่าตัดใหญ่ใน 6 เดือน",
    healthStatusEn: "Fully healthy, no major surgeries within 6 months",
    underlyingDisease: "-",
    lastDonationDate: "2026-05-15",
    available: true,
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    heroLevel: "Gold",
    points: 2000,
    donationsCount: 5
  },
  {
    id: "D-108",
    name: "ดุสิต ไพศาลศิริ",
    nameEn: "Dusit Phaisansiri",
    bloodType: "AB-",
    gender: "M",
    age: 42,
    weight: 79,
    height: 176,
    province: "ยะลา",
    provinceEn: "Yala",
    district: "เบตง",
    phone: "081-777-6655",
    email: "dusit.betong@gmail.com",
    healthStatus: "สมบูรณ์แข็งแรงดี ไม่มีการผ่าตัดใหญ่ใน 6 เดือน",
    healthStatusEn: "Fully healthy, no major surgeries within 6 months",
    underlyingDisease: "-",
    lastDonationDate: "2026-02-10",
    available: true,
    avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80",
    heroLevel: "Gold",
    points: 2800,
    donationsCount: 7
  },
  {
    id: "D-109",
    name: "กานดา สันติราษฎร์",
    nameEn: "Kanda Santirat",
    bloodType: "B-",
    gender: "F",
    age: 33,
    weight: 52,
    height: 160,
    province: "ภูเก็ต",
    provinceEn: "Phuket",
    district: "ถลาง",
    phone: "082-123-9900",
    email: "kanda.santi@gmail.com",
    healthStatus: "สมบูรณ์แข็งแรงดี ไม่มีการผ่าตัดใหญ่ใน 6 เดือน",
    healthStatusEn: "Fully healthy, no major surgeries within 6 months",
    underlyingDisease: "-",
    lastDonationDate: "2026-04-01",
    available: true,
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
    heroLevel: "Silver",
    points: 1200,
    donationsCount: 3
  },
  {
    id: "D-110",
    name: "มาโนชญ์ ชัยชนะ",
    nameEn: "Manot Chaichana",
    bloodType: "A+",
    gender: "M",
    age: 50,
    weight: 85,
    height: 180,
    province: "สงขลา",
    provinceEn: "Songkhla",
    district: "หาดใหญ่",
    phone: "089-444-5566",
    email: "manot.c@gmail.com",
    healthStatus: "สมบูรณ์แข็งแรงดี ไม่มีการผ่าตัดใหญ่ใน 6 เดือน",
    healthStatusEn: "Fully healthy, no major surgeries within 6 months",
    underlyingDisease: "-",
    lastDonationDate: "2026-05-10",
    available: true,
    avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&h=150&q=80",
    heroLevel: "Diamond",
    points: 6000,
    donationsCount: 15
  }
];

export const mockHospitals: Hospital[] = [
  {
    id: "H-201",
    name: "โรงพยาบาลจุฬาลงกรณ์ สภากาชาดไทย",
    nameEn: "King Chulalongkorn Memorial Hospital",
    province: "กรุงเทพฯ",
    provinceEn: "Bangkok",
    phone: "02-256-4000",
    stock: { "A+": 120, "A-": 12, "B+": 140, "B-": 18, "O+": 210, "O-": 25, "AB+": 80, "AB-": 8 }
  },
  {
    id: "H-202",
    name: "โรงพยาบาลศิริราช",
    nameEn: "Siriraj Hospital",
    province: "กรุงเทพฯ",
    provinceEn: "Bangkok",
    phone: "02-419-1000",
    stock: { "A+": 180, "A-": 8, "B+": 190, "B-": 15, "O+": 320, "O-": 32, "AB+": 90, "AB-": 10 }
  },
  {
    id: "H-203",
    name: "โรงพยาบาลมหาราชนครเชียงใหม่",
    nameEn: "Maharaj Nakorn Chiang Mai Hospital",
    province: "เชียงใหม่",
    provinceEn: "Chiang Mai",
    phone: "053-936-150",
    stock: { "A+": 85, "A-": 5, "B+": 92, "B-": 6, "O+": 140, "O-": 10, "AB+": 45, "AB-": 3 }
  },
  {
    id: "H-204",
    name: "โรงพยาบาลศรีนครินทร์ ขอนแก่น",
    nameEn: "Srinagarind Hospital",
    province: "ขอนแก่น",
    provinceEn: "Khon Kaen",
    phone: "043-363-000",
    stock: { "A+": 60, "A-": 4, "B+": 80, "B-": 5, "O+": 115, "O-": 8, "AB+": 30, "AB-": 2 }
  },
  {
    id: "H-205",
    name: "โรงพยาบาลชลบุรี",
    nameEn: "Chonburi Hospital",
    province: "ชลบุรี",
    provinceEn: "Chonburi",
    phone: "038-931-000",
    stock: { "A+": 70, "A-": 6, "B+": 75, "B-": 8, "O+": 130, "O-": 12, "AB+": 35, "AB-": 4 }
  },
  {
    id: "H-206",
    name: "โรงพยาบาลยะลา",
    nameEn: "Yala Hospital",
    province: "ยะลา",
    provinceEn: "Yala",
    phone: "073-244-711",
    stock: { "A+": 25, "A-": 2, "B+": 30, "B-": 1, "O+": 40, "O-": 2, "AB+": 12, "AB-": 0 }
  },
  {
    id: "H-207",
    name: "โรงพยาบาลปัตตานี",
    nameEn: "Pattani Hospital",
    province: "ปัตตานี",
    provinceEn: "Pattani",
    phone: "073-348-292",
    stock: { "A+": 20, "A-": 1, "B+": 28, "B-": 0, "O+": 35, "O-": 1, "AB+": 10, "AB-": 0 }
  },
  {
    id: "H-208",
    name: "โรงพยาบาลนราธิวาสราชนครินทร์",
    nameEn: "Narathiwat Ratchanakarin Hospital",
    province: "นราธิวาส",
    provinceEn: "Narathiwat",
    phone: "073-511-125",
    stock: { "A+": 18, "A-": 0, "B+": 24, "B-": 2, "O+": 32, "O-": 1, "AB+": 8, "AB-": 0 }
  }
];

export const mockEmergencyRequests: EmergencyRequest[] = [
  {
    id: "REQ-401",
    hospitalId: "H-206",
    hospitalName: "โรงพยาบาลยะลา",
    hospitalNameEn: "Yala Hospital",
    bloodType: "AB-",
    unitsNeeded: 3,
    priority: "CRITICAL",
    province: "ยะลา",
    provinceEn: "Yala",
    date: "2026-06-30",
    timeRemainingSec: 1800, // 30 minutes left
    notifiedCount: 8,
    matchedCount: 3,
    responseTimeMin: 12
  },
  {
    id: "REQ-402",
    hospitalId: "H-207",
    hospitalName: "โรงพยาบาลปัตตานี",
    hospitalNameEn: "Pattani Hospital",
    bloodType: "O-",
    unitsNeeded: 5,
    priority: "HIGH",
    province: "ปัตตานี",
    provinceEn: "Pattani",
    date: "2026-06-30",
    timeRemainingSec: 4200, // 1 hour 10 mins left
    notifiedCount: 15,
    matchedCount: 4,
    responseTimeMin: 22
  },
  {
    id: "REQ-403",
    hospitalId: "H-203",
    hospitalName: "โรงพยาบาลมหาราชนครเชียงใหม่",
    hospitalNameEn: "Maharaj Nakorn Chiang Mai Hospital",
    bloodType: "A-",
    unitsNeeded: 4,
    priority: "MEDIUM",
    province: "เชียงใหม่",
    provinceEn: "Chiang Mai",
    date: "2026-06-29",
    timeRemainingSec: 12000,
    notifiedCount: 12,
    matchedCount: 6,
    responseTimeMin: 45
  }
];

export const mockCampaigns: BloodCampaign[] = [
  {
    id: "CAMP-01",
    title: "แคมเปญฮีโร่สายใต้ ร่วมใจบริจาคโลหิต",
    titleEn: "Southern Heroes Unified Donation",
    location: "ห้างสรรพสินค้าเซ็นทรัล ยะลา",
    locationEn: "Central Department Store, Yala",
    date: "2026-07-05",
    donorsRegistered: 142,
    targetUnits: 200
  },
  {
    id: "CAMP-02",
    title: "กู้ชีพวิกฤตคลังเลือดใหญ่ กรุงเทพฯ",
    titleEn: "Bangkok Megacity Crisis Salvage",
    location: "ศูนย์บริการโลหิตแห่งชาติ สภากาชาดไทย",
    locationEn: "National Blood Center, Red Cross Bangkok",
    date: "2026-07-10",
    donorsRegistered: 380,
    targetUnits: 500
  },
  {
    id: "CAMP-03",
    title: "สายโลหิตล้านนา กู้ชีพลมหายใจ",
    titleEn: "Lanna Bloodline Life Savers",
    location: "เซ็นทรัล เชียงใหม่ แอร์พอร์ต",
    locationEn: "Central Chiang Mai Airport",
    date: "2026-07-12",
    donorsRegistered: 195,
    targetUnits: 250
  }
];

export const mockNotifications: SystemNotification[] = [
  {
    id: "N-501",
    type: "emergency",
    title: "ด่วนที่สุด! ต้องการโลหิตกรุ๊ป AB- ที่ รพ.ยะลา",
    titleEn: "URGENT! Rare Blood AB- Required at Yala Hospital",
    message: "เคสผ่าตัดหัวใจฉุกเฉินต้องการด่วน 3 ยูนิต AI จับคู่คุณเป็นหนึ่งในผู้บริจาคที่มีโอกาสเดินทางถึงเร็วที่สุด",
    messageEn: "Emergency cardiovascular surgery requires 3 units of AB-. AI matched you as a nearby eligible high-affinity donor.",
    timestamp: "10 นาทีที่แล้ว",
    read: false
  },
  {
    id: "N-502",
    type: "reminder",
    title: "คุณมีสิทธิ์บริจาคโลหิตครั้งถัดไปแล้ว!",
    titleEn: "You are Eligible for Your Next Donation!",
    message: "ครบกำหนด 3 เดือนจากการบริจาคครั้งล่าสุด สุขภาพของคุณสมบูรณ์พร้อมร่วมเป็นฮีโร่อีกครั้ง",
    messageEn: "Your 3-month cycle has completed. You are healthy and ready to join the hero ranks once more.",
    timestamp: "1 ชั่วโมงที่แล้ว",
    read: false
  },
  {
    id: "N-503",
    type: "campaign",
    title: "เปิดตัวแคมเปญฮีโร่สายใต้ ยะลา-ปัตตานี",
    titleEn: "Southern Heroes Campaign Launched",
    message: "ร่วมบริจาคที่ห้างสรรพสินค้าเซ็นทรัล ยะลา วันที่ 5 ก.ค. นี้ รับคะแนนสะสมพิเศษ 500 แต้มและเหรียญเกียรติยศเฉพาะตัว",
    messageEn: "Donate at Central Yala on July 5th to earn 500 bonus points and an exclusive digital campaign medal.",
    timestamp: "5 ชั่วโมงที่แล้ว",
    read: true
  }
];
