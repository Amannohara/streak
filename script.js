/* ============================================================
   YojanaHub — script.js
   Vanilla JS: Data, Filters, Search, Modal, i18n, Animations
============================================================ */

// ============================================================
// 1. DATA — Scheme Catalogue
// ============================================================
const SCHEMES = [
  {
    id: 1,
    name: "Pradhan Mantri Kaushal Vikas Yojana (PMKVY)",
    nameHi: "प्रधानमंत्री कौशल विकास योजना",
    category: "pm-scheme",
    state: "central",
    eligibility: ["youth", "student"],
    shortDesc: "Free skill training and certification program for Indian youth to enhance employability across 40+ sectors.",
    shortDescHi: "भारतीय युवाओं के लिए 40+ क्षेत्रों में मुफ्त कौशल प्रशिक्षण और प्रमाणन कार्यक्रम।",
    description: "PMKVY enables Indian youth to take up industry-relevant skill training that helps them secure a better livelihood. Training is provided by National Skill Development Corporation (NSDC) partnered training centres. Trainees receive a certificate recognized across India.",
    descriptionHi: "PMKVY भारतीय युवाओं को उद्योग-प्रासंगिक कौशल प्रशिक्षण लेने में सक्षम बनाता है जो उन्हें बेहतर आजीविका सुरक्षित करने में मदद करता है।",
    benefits: [
      "Free skill training across 300+ job roles",
      "Government-recognized certification",
      "Monetary reward on successful completion (₹8,000)",
      "Accident insurance coverage during training",
      "Job placement assistance post-certification"
    ],
    applySteps: [
      "Visit the official PMKVY portal at skillindia.gov.in",
      "Register with your Aadhaar and mobile number",
      "Select your preferred skill sector and training centre",
      "Complete the enrollment and attend training",
      "Appear for the final assessment conducted by SSCs",
      "Receive certificate and claim your monetary reward"
    ],
    applyLink: "https://www.skillindia.gov.in/",
    icon: "fa-solid fa-graduation-cap"
  },
  {
    id: 2,
    name: "PM Mudra Yojana (PMMY)",
    nameHi: "प्रधानमंत्री मुद्रा योजना",
    category: "pm-scheme",
    state: "central",
    eligibility: ["entrepreneur"],
    shortDesc: "Collateral-free business loans up to ₹10 lakh for micro and small enterprises and startups.",
    shortDescHi: "सूक्ष्म और लघु उद्यमों के लिए ₹10 लाख तक का संपार्श्विक-मुक्त व्यवसाय ऋण।",
    description: "PMMY provides loans to non-corporate, non-farm small and micro enterprises. Loans are classified under three categories — Shishu (up to ₹50,000), Kishore (₹50,000–₹5 lakh), and Tarun (₹5–₹10 lakh) — based on the stage of the business.",
    descriptionHi: "PMMY गैर-कॉर्पोरेट, गैर-कृषि लघु और सूक्ष्म उद्यमों को ऋण प्रदान करता है।",
    benefits: [
      "No collateral required for loans up to ₹10 lakh",
      "Loans available through all public/private/co-op banks",
      "Shishu: up to ₹50,000 | Kishore: ₹50K–₹5L | Tarun: ₹5L–₹10L",
      "Low interest rates as per RBI guidelines",
      "Coverage under Credit Guarantee Fund"
    ],
    applySteps: [
      "Identify which MUDRA loan category fits your need",
      "Prepare business plan and KYC documents",
      "Visit your nearest bank, MFI, or NBFC branch",
      "Fill the MUDRA loan application form",
      "Submit required documents (ID proof, business proof, photos)",
      "Loan sanctioned and disbursed after bank verification"
    ],
    applyLink: "https://www.mudra.org.in/",
    icon: "fa-solid fa-coins"
  },
  {
    id: 3,
    name: "National Scholarship Portal (NSP)",
    nameHi: "राष्ट्रीय छात्रवृत्ति पोर्टल",
    category: "scholarship",
    state: "central",
    eligibility: ["student"],
    shortDesc: "One-stop platform for 50+ central and state government scholarship schemes for students from Class 1 to PhD.",
    shortDescHi: "कक्षा 1 से पीएचडी तक के छात्रों के लिए 50+ केंद्र और राज्य सरकार की छात्रवृत्ति योजनाओं का एकल पोर्टल।",
    description: "NSP is an integrated scholarship platform that brings together scholarship schemes of Central Ministries, State Governments, and UGC-AICTE. It simplifies the scholarship journey with a single application form that serves multiple schemes.",
    descriptionHi: "NSP एक एकीकृत छात्रवृत्ति मंच है जो केंद्रीय मंत्रालयों, राज्य सरकारों और यूजीसी-एआईसीटीई की योजनाओं को एकजुट करता है।",
    benefits: [
      "Pre-matric scholarships for Classes 1–10",
      "Post-matric scholarships for Classes 11–PhD",
      "Scholarships for OBC, SC, ST, minorities & merit categories",
      "Direct Benefit Transfer (DBT) to bank account",
      "Single registration for multiple schemes"
    ],
    applySteps: [
      "Visit scholarships.gov.in and click 'New Registration'",
      "Enter Aadhaar, name, date of birth and set password",
      "Log in and complete your profile with academic & bank details",
      "Browse and select eligible scholarship schemes",
      "Upload mark sheets, income certificate, caste certificate",
      "Submit and track application status on the portal"
    ],
    applyLink: "https://scholarships.gov.in/",
    icon: "fa-solid fa-book-open"
  },
  {
    id: 4,
    name: "PM Internship Scheme 2024",
    nameHi: "पीएम इंटर्नशिप योजना 2024",
    category: "internship",
    state: "central",
    eligibility: ["graduate", "youth"],
    shortDesc: "12-month paid internship at India's top 500 companies with ₹5,000/month stipend for youth aged 21–24.",
    shortDescHi: "21–24 वर्ष के युवाओं के लिए भारत की शीर्ष 500 कंपनियों में 12 महीने की पेड इंटर्नशिप, ₹5,000/माह स्टाइपेंड।",
    description: "The PM Internship Scheme aims to provide practical exposure to youth by facilitating internships with top 500 Indian companies across diverse sectors. Selected interns receive a monthly allowance and one-time support, with the government sharing a significant portion of the cost.",
    descriptionHi: "पीएम इंटर्नशिप योजना का उद्देश्य शीर्ष 500 भारतीय कंपनियों में इंटर्नशिप की सुविधा देकर युवाओं को व्यावहारिक अनुभव प्रदान करना है।",
    benefits: [
      "₹5,000/month stipend (₹4,500 from Govt + ₹500 from company)",
      "₹6,000 one-time grant for incidental expenses",
      "PM Jeevan Jyoti Bima & PM Suraksha Bima coverage",
      "Internship in top companies like TCS, Reliance, Mahindra",
      "Broad sectors: manufacturing, services, BFSI, IT, and more"
    ],
    applySteps: [
      "Register on pminternship.mca.gov.in portal",
      "Complete your profile with academic and personal details",
      "Browse available internship opportunities by sector/location",
      "Apply to positions matching your qualifications",
      "Shortlisted candidates will be notified by companies",
      "Accept offer and begin the 12-month internship"
    ],
    applyLink: "https://pminternship.mca.gov.in/",
    icon: "fa-solid fa-briefcase"
  },
  {
    id: 5,
    name: "Beti Bachao Beti Padhao (BBBP)",
    nameHi: "बेटी बचाओ बेटी पढ़ाओ",
    category: "pm-scheme",
    state: "central",
    eligibility: ["women", "student"],
    shortDesc: "Multi-ministry initiative to address declining child sex ratio and promote education and welfare of the girl child.",
    shortDescHi: "बाल लिंग अनुपात में गिरावट को दूर करने और बालिका के कल्याण व शिक्षा को बढ़ावा देने की बहु-मंत्रालयी पहल।",
    description: "BBBP is a convergence of Ministries of WCD, Health & MoE targeting to prevent gender-biased sex selective elimination and ensure survival, protection and education of the girl child across India.",
    descriptionHi: "बेटी बचाओ बेटी पढ़ाओ महिला एवं बाल विकास, स्वास्थ्य और शिक्षा मंत्रालयों का अभिसरण है।",
    benefits: [
      "Sukanya Samriddhi Account – high-interest savings for girl child",
      "Conditional cash transfers for girl child education",
      "Free medical care and immunization",
      "Awareness campaigns against female foeticide",
      "Scholarships and free hostel facilities for girls"
    ],
    applySteps: [
      "Open a Sukanya Samriddhi Account at any post office or bank",
      "Visit your local Anganwadi centre for registration",
      "Provide birth certificate, Aadhaar, and parent ID",
      "Access conditional cash benefits via Aadhaar-linked bank account",
      "Enroll girl child in school to avail education benefits"
    ],
    applyLink: "https://wcd.nic.in/bbbp-schemes",
    icon: "fa-solid fa-female"
  },
  {
    id: 6,
    name: "PM Kisan Samman Nidhi (PM-KISAN)",
    nameHi: "प्रधानमंत्री किसान सम्मान निधि",
    category: "pm-scheme",
    state: "central",
    eligibility: ["farmer"],
    shortDesc: "₹6,000/year income support to all small and marginal farmers, transferred directly to bank accounts in 3 installments.",
    shortDescHi: "सभी छोटे और सीमांत किसानों को ₹6,000/वर्ष आय सहायता, 3 किश्तों में सीधे बैंक खाते में।",
    description: "PM-KISAN provides direct income support to all farmer families across the country to help meet expenses related to agriculture and allied activities. Funds are directly transferred to the bank accounts of the beneficiaries via DBT.",
    descriptionHi: "पीएम-किसान सभी किसान परिवारों को कृषि और संबद्ध गतिविधियों से संबंधित खर्चों को पूरा करने में मदद के लिए प्रत्यक्ष आय सहायता प्रदान करता है।",
    benefits: [
      "₹6,000 per year in three equal installments of ₹2,000",
      "Direct Benefit Transfer (DBT) to bank account",
      "All landholding farmers across India are eligible",
      "No application fee",
      "Easy self-registration via PM-KISAN portal or CSC"
    ],
    applySteps: [
      "Visit pmkisan.gov.in and click 'Farmer Registration'",
      "Enter your Aadhaar number and state",
      "Provide land ownership and bank account details",
      "Verify via OTP sent to Aadhaar-linked mobile",
      "Registration confirmed; installments auto-credited every 4 months",
      "Track payment status via 'Beneficiary Status' on the portal"
    ],
    applyLink: "https://pmkisan.gov.in/",
    icon: "fa-solid fa-wheat-awn"
  },
  {
    id: 7,
    name: "Startup India Seed Fund Scheme",
    nameHi: "स्टार्टअप इंडिया सीड फंड योजना",
    category: "pm-scheme",
    state: "central",
    eligibility: ["entrepreneur", "graduate"],
    shortDesc: "Financial assistance of up to ₹20 lakh for proof-of-concept and ₹50 lakh for product trials to early-stage startups.",
    shortDescHi: "प्रारंभिक स्टार्टअप के लिए प्रूफ-ऑफ-कॉन्सेप्त हेतु ₹20 लाख और उत्पाद परीक्षण हेतु ₹50 लाख तक की वित्तीय सहायता।",
    description: "The Startup India Seed Fund Scheme (SISFS) aims to provide financial assistance to startups for proof of concept, prototype development, product trials, market entry and commercialization through selected incubators across India.",
    descriptionHi: "SISFS का उद्देश्य स्टार्टअप को प्रूफ ऑफ कॉन्सेप्ट, प्रोटोटाइप विकास, उत्पाद परीक्षण और व्यावसायीकरण के लिए वित्तीय सहायता प्रदान करना है।",
    benefits: [
      "Grants up to ₹20 lakh for POC/prototype",
      "Debt/convertible debentures up to ₹50 lakh for market entry",
      "Mentorship from DPIIT-recognized incubators",
      "Networking with investors and industry experts",
      "Access to Startup India ecosystem"
    ],
    applySteps: [
      "Ensure your startup is DPIIT recognized at startupindia.gov.in",
      "Browse participating incubators via the Seed Fund portal",
      "Apply to an incubator of your choice with pitch deck and financials",
      "Undergo evaluation by the Incubator's Experts Committee",
      "If selected, sign grant agreement with the incubator",
      "Receive disbursement as per milestones agreed"
    ],
    applyLink: "https://seedfund.startupindia.gov.in/",
    icon: "fa-solid fa-rocket"
  },
  {
    id: 8,
    name: "Mukhyamantri Kishori Swasthya Yojana (West Bengal)",
    nameHi: "मुख्यमंत्री किशोरी स्वास्थ्य योजना (पश्चिम बंगाल)",
    category: "state-scheme",
    state: "west-bengal",
    eligibility: ["women", "student"],
    shortDesc: "Free sanitary napkins and health awareness for adolescent girls studying in Classes 6–12 in West Bengal government schools.",
    shortDescHi: "पश्चिम बंगाल के सरकारी स्कूलों में कक्षा 6–12 में पढ़ने वाली किशोर लड़कियों के लिए मुफ्त सैनिटरी नैपकिन और स्वास्थ्य जागरूकता।",
    description: "This West Bengal government scheme ensures menstrual hygiene among adolescent girls by providing free sanitary napkins through government schools. It also includes health education sessions conducted by trained health workers.",
    descriptionHi: "यह पश्चिम बंगाल सरकार की योजना सरकारी स्कूलों के माध्यम से मुफ्त सैनिटरी नैपकिन प्रदान करके किशोर लड़कियों में मासिक धर्म स्वच्छता सुनिश्चित करती है।",
    benefits: [
      "Free sanitary napkins distributed through schools",
      "Monthly supply for all enrolled Class 6–12 girls",
      "Health awareness sessions by ASHA workers",
      "Improved school attendance for girls",
      "Zero financial burden on beneficiary families"
    ],
    applySteps: [
      "Enrollment is automatic for eligible girls in WB government schools",
      "No individual application is needed",
      "School authorities register students under the scheme",
      "Napkins are distributed monthly at school",
      "For private school students, contact the local Panchayat office"
    ],
    applyLink: "https://wbhealth.gov.in/",
    icon: "fa-solid fa-heart-pulse"
  },
  {
    id: 9,
    name: "Rajasthan Chief Minister Anuprati Coaching Yojana",
    nameHi: "राजस्थान मुख्यमंत्री अनुप्रति कोचिंग योजना",
    category: "state-scheme",
    state: "rajasthan",
    eligibility: ["student", "graduate"],
    shortDesc: "Free coaching for competitive exams (UPSC, RPSC, IIT, NEET, CLAT) for SC/ST/OBC/EWS students in Rajasthan.",
    shortDescHi: "राजस्थान में SC/ST/OBC/EWS छात्रों के लिए UPSC, RPSC, IIT, NEET, CLAT जैसी प्रतियोगी परीक्षाओं के लिए मुफ्त कोचिंग।",
    description: "CM Anuprati Coaching Yojana provides free coaching and accommodation to meritorious students from economically weaker sections of Rajasthan, helping them prepare for prestigious national and state-level competitive examinations.",
    descriptionHi: "सीएम अनुप्रति कोचिंग योजना राजस्थान के आर्थिक रूप से कमजोर वर्गों के मेधावी छात्रों को मुफ्त कोचिंग और आवास प्रदान करती है।",
    benefits: [
      "Free coaching at top institutes for UPSC, RPSC, IIT-JEE, NEET",
      "Annual allowance of ₹40,000 for living expenses",
      "Free accommodation for outstation students",
      "Covers preparation for CLAT, CA, RPSC-RAS, Constable exams",
      "Open to SC, ST, OBC, EWS categories with income limit ₹8 lakh"
    ],
    applySteps: [
      "Visit sje.rajasthan.gov.in for official notifications",
      "Check eligibility: caste certificate, income certificate, marks",
      "Apply online via SSO (Single Sign-On) Rajasthan portal",
      "Attach Class 10/12 marksheets, income proof, caste certificate",
      "Merit list is published; shortlisted students select institutes",
      "Join coaching and avail stipend directly in bank account"
    ],
    applyLink: "https://sje.rajasthan.gov.in/",
    icon: "fa-solid fa-pen-to-square"
  },
  {
    id: 10,
    name: "Karnataka Rajyotsava Award Scholarship",
    nameHi: "कर्नाटक राज्योत्सव पुरस्कार छात्रवृत्ति",
    category: "state-scheme",
    state: "karnataka",
    eligibility: ["student"],
    shortDesc: "Merit-based scholarships for students who excel in academics or sports in Karnataka, awarded on Karnataka Rajyotsava Day.",
    shortDescHi: "कर्नाटक में शैक्षणिक या खेल में उत्कृष्ट छात्रों के लिए योग्यता-आधारित छात्रवृत्ति।",
    description: "Karnataka's state scholarship recognizes outstanding academic and co-curricular achievements. Students from government and aided schools who score above 90% or represent Karnataka in national-level competitions are eligible to apply.",
    descriptionHi: "कर्नाटक की राज्य छात्रवृत्ति उत्कृष्ट शैक्षणिक और पाठ्यक्रम सह-उपलब्धियों को मान्यता देती है।",
    benefits: [
      "Cash scholarship up to ₹25,000 per year",
      "Certificate of merit from the Karnataka government",
      "Priority admission in state government colleges",
      "Recognition at official Rajyotsava Day celebrations",
      "Renewable annually based on academic performance"
    ],
    applySteps: [
      "Check eligibility: Karnataka domicile + score > 90% or state-level sports",
      "Get a recommendation letter from your school/college principal",
      "Fill the application on sevasindhu.karnataka.gov.in",
      "Upload marksheets, domicile certificate, sports certificates",
      "Submit before the deadline (usually September–October)",
      "Award ceremony held on November 1 (Karnataka Rajyotsava Day)"
    ],
    applyLink: "https://sevasindhu.karnataka.gov.in/",
    icon: "fa-solid fa-star"
  }
];

// ============================================================
// 2. i18n TRANSLATIONS
// ============================================================
const I18N = {
  en: {
    nav_schemes: "Schemes",
    nav_about: "About",
    hero_badge: "🇮🇳 India's Largest Scheme Directory",
    hero_title: "Find the Right Government<br><span class='gradient-text'>Scheme for You</span>",
    hero_subtitle: "Discover scholarships, internships, PM yojanas & state schemes — explained simply, in one place.",
    search_placeholder: "Search schemes, yojanas, internships…",
    search_btn: "Search",
    cat_all: "All",
    cat_scholarship: "Scholarships",
    cat_internship: "Internships",
    cat_pm: "PM Schemes",
    cat_state: "State Schemes",
    stat_schemes: "Schemes Listed",
    stat_states: "States Covered",
    stat_beneficiaries: "Beneficiaries",
    filter_title: "Filters",
    clear_filters: "Clear All",
    filter_state: "State",
    filter_eligibility: "Eligibility",
    filter_category: "Category",
    opt_all_states: "All States",
    opt_all_elig: "All",
    opt_all_cat: "All Categories",
    show_filters: "Filters",
    no_results: "No schemes found. Try adjusting filters.",
    reset_btn: "Reset Search",
    about_title: "Why YojanaHub?",
    about_fast: "Instant Access",
    about_fast_desc: "All schemes in one place — no government portal maze.",
    about_lang: "Bilingual",
    about_lang_desc: "Switch between English and Hindi with one click.",
    about_filter: "Smart Filters",
    about_filter_desc: "Find exactly what's relevant to you — by state, eligibility, and category.",
    footer_note: "Built for every Indian. Data sourced from official government portals.",
    modal_eligibility: "Eligibility",
    modal_benefits: "Key Benefits",
    modal_how: "How to Apply",
    modal_apply: "Apply Now (Official Site)",
    view_details: "View Details",
  },
  hi: {
    nav_schemes: "योजनाएं",
    nav_about: "परिचय",
    hero_badge: "🇮🇳 भारत की सबसे बड़ी योजना निर्देशिका",
    hero_title: "अपने लिए सही सरकारी<br><span class='gradient-text'>योजना खोजें</span>",
    hero_subtitle: "छात्रवृत्ति, इंटर्नशिप, पीएम योजनाएं और राज्य योजनाएं — सरल भाषा में, एक ही जगह।",
    search_placeholder: "योजनाएं, योजनाएं, इंटर्नशिप खोजें…",
    search_btn: "खोजें",
    cat_all: "सभी",
    cat_scholarship: "छात्रवृत्ति",
    cat_internship: "इंटर्नशिप",
    cat_pm: "पीएम योजनाएं",
    cat_state: "राज्य योजनाएं",
    stat_schemes: "योजनाएं सूचीबद्ध",
    stat_states: "राज्य शामिल",
    stat_beneficiaries: "लाभार्थी",
    filter_title: "फ़िल्टर",
    clear_filters: "सभी साफ करें",
    filter_state: "राज्य",
    filter_eligibility: "पात्रता",
    filter_category: "श्रेणी",
    opt_all_states: "सभी राज्य",
    opt_all_elig: "सभी",
    opt_all_cat: "सभी श्रेणियां",
    show_filters: "फ़िल्टर",
    no_results: "कोई योजना नहीं मिली। फ़िल्टर बदलने का प्रयास करें।",
    reset_btn: "खोज रीसेट करें",
    about_title: "YojanaHub क्यों?",
    about_fast: "तुरंत पहुंच",
    about_fast_desc: "सभी योजनाएं एक जगह — कोई सरकारी पोर्टल की उलझन नहीं।",
    about_lang: "द्विभाषी",
    about_lang_desc: "एक क्लिक में अंग्रेजी और हिंदी के बीच स्विच करें।",
    about_filter: "स्मार्ट फ़िल्टर",
    about_filter_desc: "राज्य, पात्रता और श्रेणी के अनुसार अपनी जरूरत खोजें।",
    footer_note: "हर भारतीय के लिए बनाया गया। डेटा आधिकारिक सरकारी पोर्टलों से लिया गया है।",
    modal_eligibility: "पात्रता",
    modal_benefits: "मुख्य लाभ",
    modal_how: "कैसे आवेदन करें",
    modal_apply: "अभी आवेदन करें (आधिकारिक साइट)",
    view_details: "विवरण देखें",
  }
};

// ============================================================
// 3. STATE
// ============================================================
let currentLang = 'en';
let activeCategory = 'all';
let activeSearch = '';
let filteredSchemes = [...SCHEMES];

// Category icons map
const CATEGORY_ICONS = {
  'scholarship': 'fa-solid fa-graduation-cap',
  'internship': 'fa-solid fa-briefcase',
  'pm-scheme': 'fa-solid fa-flag',
  'state-scheme': 'fa-solid fa-map-location-dot'
};

// ============================================================
// 4. DOM REFERENCES
// ============================================================
const cardsGrid        = document.getElementById('cardsGrid');
const skeletonGrid     = document.getElementById('skeletonGrid');
const emptyState       = document.getElementById('emptyState');
const resultCount      = document.getElementById('resultCount');
const searchInput      = document.getElementById('searchInput');
const searchBtn        = document.getElementById('searchBtn');
const stateFilter      = document.getElementById('stateFilter');
const eligibilityFilter= document.getElementById('eligibilityFilter');
const categoryFilter   = document.getElementById('categoryFilter');
const sortSelect       = document.getElementById('sortSelect');
const clearFilters     = document.getElementById('clearFilters');
const resetBtn         = document.getElementById('resetBtn');
const modalOverlay     = document.getElementById('modalOverlay');
const modalClose       = document.getElementById('modalClose');
const modalBody        = document.getElementById('modalBody');
const langToggle       = document.getElementById('langToggle');
const langLabel        = document.getElementById('langLabel');
const filterToggleBtn  = document.getElementById('filterToggleBtn');
const filterCloseBtn   = document.getElementById('filterCloseBtn');
const sidebar          = document.getElementById('sidebar');
const sidebarOverlay   = document.getElementById('sidebarOverlay');
const hamburger        = document.getElementById('hamburger');
const navbar           = document.getElementById('navbar');
const categoryPills    = document.querySelectorAll('.pill');

// ============================================================
// 5. RENDERING
// ============================================================

/**
 * Get human-readable label for a category key
 */
function categoryLabel(cat) {
  const labels = {
    'scholarship': currentLang === 'hi' ? 'छात्रवृत्ति' : 'Scholarship',
    'internship':  currentLang === 'hi' ? 'इंटर्नशिप' : 'Internship',
    'pm-scheme':   currentLang === 'hi' ? 'पीएम योजना' : 'PM Scheme',
    'state-scheme':currentLang === 'hi' ? 'राज्य योजना' : 'State Scheme',
  };
  return labels[cat] || cat;
}

/**
 * Build a single scheme card HTML
 */
function buildCard(scheme) {
  const name   = currentLang === 'hi' ? scheme.nameHi : scheme.name;
  const desc   = currentLang === 'hi' ? scheme.shortDescHi : scheme.shortDesc;
  const icon   = scheme.icon || CATEGORY_ICONS[scheme.category] || 'fa-solid fa-file';
  const badges = scheme.eligibility.map(e =>
    `<span class="card-badge">${capitalise(e)}</span>`
  ).join('');

  return `
    <article class="scheme-card" data-id="${scheme.id}" tabindex="0" role="button"
      aria-label="View details of ${name}">
      <div class="card-top">
        <div class="card-icon ${scheme.category}">
          <i class="${icon}"></i>
        </div>
        <span class="category-tag ${scheme.category}">${categoryLabel(scheme.category)}</span>
      </div>
      <h3 class="card-name">${name}</h3>
      <p class="card-desc">${desc}</p>
      <div class="card-meta">${badges}</div>
      <div class="card-footer">
        <span class="btn-view">${I18N[currentLang].view_details} <i class="fa-solid fa-arrow-right"></i></span>
      </div>
    </article>
  `;
}

/**
 * Render cards with staggered animation
 */
function renderCards(schemes) {
  if (schemes.length === 0) {
    cardsGrid.innerHTML = '';
    emptyState.style.display = 'block';
    resultCount.textContent = '0 schemes found';
    return;
  }
  emptyState.style.display = 'none';
  resultCount.textContent = `${schemes.length} ${currentLang === 'hi' ? 'योजनाएं मिलीं' : 'scheme(s) found'}`;
  cardsGrid.innerHTML = schemes.map((s, i) => {
    const html = buildCard(s);
    return html.replace('class="scheme-card"', `class="scheme-card" style="animation-delay:${i * 0.07}s"`);
  }).join('');

  // Attach click events
  document.querySelectorAll('.scheme-card').forEach(card => {
    const handler = () => openModal(parseInt(card.dataset.id));
    card.addEventListener('click', handler);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') handler(); });
  });
}

// ============================================================
// 6. FILTERING & SEARCH
// ============================================================
function applyFilters() {
  const search      = searchInput.value.trim().toLowerCase();
  const stateVal    = stateFilter.value;
  const eligVal     = eligibilityFilter.value;
  const catVal      = categoryFilter.value !== 'all' ? categoryFilter.value : activeCategory;
  const sort        = sortSelect.value;

  let results = SCHEMES.filter(s => {
    // Category
    const catMatch = (catVal === 'all') || s.category === catVal;
    // Search
    const searchMatch = !search ||
      s.name.toLowerCase().includes(search) ||
      s.shortDesc.toLowerCase().includes(search) ||
      s.nameHi.includes(search) ||
      s.eligibility.some(e => e.includes(search));
    // State
    const stateMatch = stateVal === 'all' || s.state === stateVal || s.state === 'central';
    // Eligibility
    const eligMatch = eligVal === 'all' || s.eligibility.includes(eligVal);

    return catMatch && searchMatch && stateMatch && eligMatch;
  });

  // Sorting
  if (sort === 'az') results.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === 'za') results.sort((a, b) => b.name.localeCompare(a.name));

  filteredSchemes = results;
  renderCards(results);
}

// ============================================================
// 7. MODAL
// ============================================================
function openModal(id) {
  const s = SCHEMES.find(x => x.id === id);
  if (!s) return;
  const t = I18N[currentLang];
  const name = currentLang === 'hi' ? s.nameHi : s.name;
  const desc = currentLang === 'hi' ? s.descriptionHi : s.description;

  const benefitItems  = s.benefits.map(b => `<li>${b}</li>`).join('');
  const stepItems     = s.applySteps.map(step => `<li>${step}</li>`).join('');

  modalBody.innerHTML = `
    <div class="modal-header-section">
      <span class="modal-category-tag category-tag ${s.category}">${categoryLabel(s.category)}</span>
      <h2 class="modal-title" id="modalTitle">${name}</h2>
      <p class="modal-desc">${desc}</p>
    </div>

    <div class="modal-section">
      <p class="modal-section-title">${t.modal_eligibility}</p>
      <ul>
        ${s.eligibility.map(e => `<li>${capitalise(e)}</li>`).join('')}
      </ul>
    </div>

    <div class="modal-section">
      <p class="modal-section-title">${t.modal_benefits}</p>
      <ul>${benefitItems}</ul>
    </div>

    <div class="modal-section">
      <p class="modal-section-title">${t.modal_how}</p>
      <ol class="steps-list">${stepItems}</ol>
    </div>

    <a href="${s.applyLink}" target="_blank" rel="noopener noreferrer" class="modal-apply-btn">
      <i class="fa-solid fa-arrow-up-right-from-square"></i>
      ${t.modal_apply}
    </a>
  `;

  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

// ============================================================
// 8. LANGUAGE TOGGLE
// ============================================================
function applyLanguage() {
  const t = I18N[currentLang];
  // Update all data-i18n elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.innerHTML = t[key];
  });
  // Update placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (t[key]) el.setAttribute('placeholder', t[key]);
  });
  // Re-render cards in new language
  applyFilters();
}

function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'hi' : 'en';
  langLabel.textContent = currentLang === 'en' ? 'हिंदी' : 'English';
  document.documentElement.lang = currentLang;
  applyLanguage();
}

// ============================================================
// 9. UTILITIES
// ============================================================
function capitalise(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function resetAll() {
  searchInput.value = '';
  stateFilter.value = 'all';
  eligibilityFilter.value = 'all';
  categoryFilter.value = 'all';
  sortSelect.value = 'default';
  activeCategory = 'all';
  categoryPills.forEach(p => p.classList.remove('active'));
  categoryPills[0].classList.add('active');
  applyFilters();
}

// ============================================================
// 10. NAVBAR SCROLL EFFECT
// ============================================================
window.addEventListener('scroll', () => {
  if (window.scrollY > 30) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

// ============================================================
// 11. EVENT LISTENERS
// ============================================================

// Search
searchBtn.addEventListener('click', applyFilters);
searchInput.addEventListener('keydown', e => { if (e.key === 'Enter') applyFilters(); });
searchInput.addEventListener('input', () => {
  if (searchInput.value === '') applyFilters();
});

// Filters
stateFilter.addEventListener('change', applyFilters);
eligibilityFilter.addEventListener('change', applyFilters);
categoryFilter.addEventListener('change', () => {
  activeCategory = categoryFilter.value;
  categoryPills.forEach(p => {
    p.classList.toggle('active', p.dataset.category === activeCategory);
  });
  applyFilters();
});
sortSelect.addEventListener('change', applyFilters);

// Clear filters
clearFilters.addEventListener('click', resetAll);
resetBtn.addEventListener('click', resetAll);

// Category Pills
categoryPills.forEach(pill => {
  pill.addEventListener('click', () => {
    categoryPills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    activeCategory = pill.dataset.category;
    categoryFilter.value = activeCategory;
    applyFilters();
    // Scroll to results
    setTimeout(() => {
      document.getElementById('schemes').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  });
});

// Modal
modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', e => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// Language toggle
langToggle.addEventListener('click', toggleLanguage);

// Mobile sidebar
filterToggleBtn.addEventListener('click', () => {
  sidebar.classList.add('open');
  sidebarOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
});
function closeSidebar() {
  sidebar.classList.remove('open');
  sidebarOverlay.classList.remove('active');
  document.body.style.overflow = '';
}
filterCloseBtn.addEventListener('click', closeSidebar);
sidebarOverlay.addEventListener('click', closeSidebar);

// Hamburger
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  document.querySelector('.nav-links').classList.toggle('mobile-open');
});

// ============================================================
// 12. INIT — Show loading skeleton then render
// ============================================================
function init() {
  // Simulate loading delay for UX
  setTimeout(() => {
    skeletonGrid.style.display = 'none';
    applyFilters();
  }, 900);
}

document.addEventListener('DOMContentLoaded', init);
