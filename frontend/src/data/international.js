export const SCOPE_OPTIONS = ["All", "National (India)", "International (Global)"];

export const CURRENCY_SYMBOLS = ["₹", "$", "€", "£", "¥", "د.إ", "S$", "HK$", "RM", "CHF", "₿", "A$", "C$", "₩"];

export const NATIONAL_PRODUCTS = [
  { icon: "Banknote", label: "Personal Loan", badge: "Highest Approval", to: "/loans/personal" },
  { icon: "CreditCard", label: "Credit Cards", badge: "Compare Free", to: "/instruments/credit-cards" },
  { icon: "Briefcase", label: "Business / MSME", badge: null, to: "/loans/business" },
  { icon: "Home", label: "Home Loan", badge: "Lowest Rates", to: "/loans/home" },
  { icon: "Building2", label: "Loan Against Property", badge: null, to: "/loans/lap" },
  { icon: "GraduationCap", label: "Education Loan", badge: null, to: "/loans/education" },
  { icon: "Car", label: "Vehicle Loan", badge: null, to: "/loans/vehicle" },
  { icon: "Gem", label: "Gold Loan", badge: null, to: "/loans/gold" },
];

export const INTERNATIONAL_PRODUCTS = [
  { icon: "Globe", label: "ECB — External Commercial Borrowing", badge: "Cross-Border Debt", to: "/ecb" },
  { icon: "TrendingUp", label: "FDI — Foreign Direct Investment", badge: "Equity Capital", to: "/fdi" },
  { icon: "Building", label: "Company Formation & Structuring", badge: "Multi-Jurisdiction", to: "/company-formation" },
  { icon: "Landmark", label: "Offshore Banking & Finance", badge: null, to: "/directory?scope=international" },
  { icon: "Receipt", label: "Trade Finance (LC / SBLC / BG)", badge: null, to: "/instruments/trade-finance" },
  { icon: "ArrowLeftRight", label: "FX & Cross-Currency", badge: null, to: "/instruments/fx" },
  { icon: "Coins", label: "Islamic Finance (Sukuk, Murabaha)", badge: "Shariah-Compliant", to: "/instruments/islamic-finance" },
  { icon: "Bitcoin", label: "Digital Assets & Blockchain", badge: "Select Hubs", to: "/instruments/digital-blockchain" },
];

export const INSTRUMENT_CATEGORIES = [
  { icon: "Wallet", label: "Cash & Money Market", to: "/instruments/cash-money-market" },
  { icon: "FileText", label: "Debt Instruments", to: "/instruments/bonds" },
  { icon: "BarChart3", label: "Equity & Shares", to: "/instruments/equity" },
  { icon: "PieChart", label: "Investment Funds", to: "/instruments/funds" },
  { icon: "Banknote", label: "Loan & Credit", to: "/loans/personal" },
  { icon: "LineChart", label: "Derivatives", to: "/instruments/derivatives" },
  { icon: "ArrowLeftRight", label: "Foreign Exchange", to: "/instruments/fx" },
  { icon: "Gem", label: "Commodities & Metals", to: "/instruments/commodities" },
  { icon: "Shield", label: "Insurance & Pension", to: "/instruments/insurance" },
  { icon: "Layers", label: "Structured & Securitized", to: "/instruments/structured" },
  { icon: "Receipt", label: "Trade Finance", to: "/instruments/trade-finance" },
  { icon: "Bitcoin", label: "Digital & Blockchain", to: "/instruments/digital-blockchain" },
  { icon: "Coins", label: "Islamic Finance", to: "/instruments/islamic-finance" },
];

export const ECB_COUNTRIES = [
  { name: "Singapore", flag: "🇸🇬", currency: "SGD / USD", regulator: "MAS (Monetary Authority of Singapore)", banks: ["DBS Bank", "OCBC", "UOB", "Standard Chartered SG"], activities: ["ECB", "Syndicated Loans", "Trade Finance", "Project Finance"], note: "Primary APAC syndication & treasury hub for Indian corporates raising FCY ECBs." },
  { name: "Dubai / Abu Dhabi (UAE)", flag: "🇦🇪", currency: "AED / USD", regulator: "CBUAE, DFSA (DIFC), FSRA (ADGM)", banks: ["Emirates NBD", "First Abu Dhabi Bank", "ADCB", "Barclays UAE"], activities: ["ECB", "Islamic Finance", "Trade Finance", "LC/SBLC"], note: "Key GCC corridor for foreign currency loans, trade finance, and Shariah-compliant Murabaha/Sukuk." },
  { name: "Hong Kong", flag: "🇭🇰", currency: "HKD / USD", regulator: "HKMA", banks: ["HSBC", "Hang Seng", "Bank of China (HK)", "DBS HK"], activities: ["ECB", "Syndicated Loans", "FX", "Project Finance"], note: "Deep Asian debt capital markets and multi-bank syndicated loan desk." },
  { name: "London (UK)", flag: "🇬🇧", currency: "GBP / EUR / USD", regulator: "FCA & PRA (Bank of England)", banks: ["HSBC UK", "Barclays", "Standard Chartered", "Lloyds"], activities: ["ECB", "Syndicated Loans", "Bonds", "Project Finance"], note: "Global Eurobond, green bond, and LMA-documented syndicated corporate debt centre." },
  { name: "New York (USA)", flag: "🇺🇸", currency: "USD", regulator: "Federal Reserve / OCC / SEC", banks: ["JPMorgan Chase", "Citibank N.A.", "Bank of America", "Goldman Sachs"], activities: ["ECB", "Syndicated Loans", "Bonds", "Trade Finance"], note: "Deepest USD institutional debt, SOFR-linked term loans, and 144A bond market." },
  { name: "Bahrain", flag: "🇧🇭", currency: "BHD / USD", regulator: "Central Bank of Bahrain (CBB)", banks: ["Bank ABC", "Gulf International Bank", "Al Baraka"], activities: ["ECB", "Islamic Finance", "Trade Finance"], note: "Established wholesale banking & Islamic syndicated finance hub." },
  { name: "Switzerland", flag: "🇨🇭", currency: "CHF / EUR / USD", regulator: "FINMA", banks: ["UBS", "Julius Baer", "Zürcher Kantonalbank"], activities: ["ECB", "Private Banking", "Wealth Management"], note: "Structured private credit, commodity trade finance (Geneva), and wealth-backed lending." },
  { name: "Luxembourg", flag: "🇱🇺", currency: "EUR / USD", regulator: "CSSF", banks: ["Banque Internationale à Luxembourg", "BNP Paribas Lux"], activities: ["ECB", "Fund Domicile", "Structured Finance"], note: "Premier European debt-fund domicile and cross-border securitization hub." },
  { name: "Mauritius", flag: "🇲🇺", currency: "USD / MUR", regulator: "Bank of Mauritius & FSC", banks: ["MCB", "SBM Bank", "Absa Mauritius"], activities: ["ECB", "FDI Routing", "Fund Domicile"], note: "DTAA-aligned investment fund & India-linked holding/debt structuring." },
  { name: "GIFT IFSC (India)", flag: "🇮🇳", currency: "USD / EUR / INR", regulator: "IFSCA", banks: ["SBI IFSC", "HDFC IBU", "ICICI IBU", "HSBC IFSC", "Barclays IFSC"], activities: ["ECB", "Aircraft Leasing", "Fund Admin", "FX"], note: "Onshore-offshore bridge: IBUs disbursed $11.62B in ECBs (Apr–Aug 2026) in both FCY & INR." },
  { name: "Tokyo (Japan)", flag: "🇯🇵", currency: "JPY / USD", regulator: "FSA Japan", banks: ["MUFG", "SMBC", "Mizuho"], activities: ["ECB", "Syndicated Loans", "Trade Finance"], note: "Low-rate JPY & USD infrastructure, manufacturing, and ECA-backed project finance." },
  { name: "Frankfurt (Germany)", flag: "🇩🇪", currency: "EUR", regulator: "BaFin / ECB", banks: ["Deutsche Bank", "Commerzbank", "KfW IPEX"], activities: ["ECB", "Bonds", "Trade Finance"], note: "Euro-denominated export credit (Hermes-covered) and industrial machinery finance." },
  { name: "Netherlands", flag: "🇳🇱", currency: "EUR / USD", regulator: "DNB / AFM", banks: ["ING", "ABN AMRO", "Rabobank"], activities: ["ECB", "Holding Companies", "Structured Finance"], note: "European HoldCo, treasury, and sustainable/agri-trade finance." },
  { name: "Cayman Islands", flag: "🇰🇾", currency: "USD", regulator: "CIMA", banks: ["Butterfield", "Cayman National"], activities: ["Fund Domicile", "Structured Finance", "SPVs"], note: "Global institutional PE/credit fund SPV jurisdiction." },
  { name: "Labuan (Malaysia)", flag: "🇲🇾", currency: "USD / MYR", regulator: "Labuan FSA", banks: ["Maybank International", "CIMB Labuan"], activities: ["ECB", "Islamic Finance", "Captive Insurance"], note: "ASEAN offshore IBFC for Islamic Sukuk, leasing, and cross-border treasury." },
  { name: "Dublin (Ireland)", flag: "🇮🇪", currency: "EUR / USD", regulator: "Central Bank of Ireland", banks: ["AIB", "Bank of Ireland", "Citi Europe"], activities: ["ECB", "Fund Admin", "Aircraft Leasing"], note: "Global aviation finance and UCITS/ICAV debt fund hub." },
  { name: "Sydney (Australia)", flag: "🇦🇺", currency: "AUD / USD", regulator: "APRA / ASIC", banks: ["ANZ", "Commonwealth Bank", "Macquarie", "NAB"], activities: ["ECB", "Syndicated Loans", "Bonds"], note: "Resources, infrastructure, and APAC institutional credit." },
  { name: "Toronto (Canada)", flag: "🇨🇦", currency: "CAD / USD", regulator: "OSFI", banks: ["RBC", "TD Bank", "Scotiabank", "BMO"], activities: ["ECB", "Syndicated Loans", "Trade Finance"], note: "North American pension/institutional capital and infrastructure lending." },
  { name: "Seoul (South Korea)", flag: "🇰🇷", currency: "KRW / USD", regulator: "FSS / FSC", banks: ["KDB", "KEB Hana", "Shinhan"], activities: ["ECB", "Trade Finance", "FX"], note: "Korea Eximbank ECA-backed manufacturing & electronics supply-chain finance." },
  { name: "Mumbai (India)", flag: "🇮🇳", currency: "INR", regulator: "RBI", banks: ["SBI", "HDFC Bank", "ICICI Bank", "Axis Bank"], activities: ["Domestic Lending", "ECB Borrower", "Trade Finance"], note: "Authorised Dealer (AD Category-I) hub issuing LRN & filing monthly ECB-2 returns." },
];

export const FDI_ROUTES = [
  {
    route: "Automatic Route",
    desc: "No prior government approval needed. File KYC/FIRC & Form FC-GPR on RBI FIRMS within 30 days of share allotment.",
    timeline: "Post-allotment (30 days FIRMS filing)",
    details: "Most sectors—including IT/SaaS, Manufacturing, E-Commerce marketplaces, Telecom (100%), and Insurance (100% via Press Note 1 of 2026)—allow foreign investors to subscribe directly without DPIIT prior clearance.",
    sectors: ["IT / SaaS (100%)", "Manufacturing (100%)", "Insurance (100% Auto · 2026)", "Telecom (100%)", "Defence (up to 74%)", "E-Commerce Marketplace (100%)"],
  },
  {
    route: "Government Approval Route",
    desc: "Prior approval via National Single Window System (NSWS) & DPIIT / concerned Ministry before remittance.",
    timeline: "12-week SOP (60-day fast track for priority mfg)",
    details: "Applies to sensitive sectors above automatic caps and investments from land-bordering countries (Press Note 3, relaxed in 2026 for non-controlling minority stakes <10%).",
    sectors: ["Defence (>74% to 100%)", "Multi-Brand Retail (51%)", "Print Media (26%)", "Broadcasting Content (49%)", "Satellites", "Press Note 3 (>=10% stakes)"],
  },
];

export const FDI_INSTRUMENTS = [
  { name: "Ordinary Equity Shares", desc: "Standard voting shares under Companies Act; permanent risk capital.", rules: "Priced >= Fair Market Value (DCF/CA/Merchant Banker) under FEMA NDI Rule 21." },
  { name: "Preference Shares (CCPS)", desc: "Compulsorily Convertible Preference Shares — most popular for VC/PE rounds.", rules: "Must mandatorily convert to equity; optionally convertible is treated as ECB debt." },
  { name: "Convertible Debentures (CCDs)", desc: "Compulsorily Convertible Debentures carrying coupon until conversion.", rules: "Treated as FDI equity under NDI Rules; conversion price fixed upfront." },
  { name: "ADR / GDR", desc: "American / Global Depository Receipts for listed Indian companies.", rules: "Issued against underlying equity shares via overseas depository bank." },
  { name: "Share Warrants & Startup Notes", desc: "Warrants (25% upfront, 18-mo conversion) & Convertible Notes (DPIIT startups).", rules: "Convertible Notes allowed for DPIIT-recognised startups (min ₹25L, 10-yr conversion)." },
];

export const COMPANY_JURISDICTIONS = [
  { name: "India (MCA)", flag: "🇮🇳", entities: ["Pvt Ltd", "LLP", "OPC", "Public Ltd"], timeline: "7–15 days", cost: "₹5,000–₹15,000", authority: "Ministry of Corporate Affairs (MCA21 V3 · SPICe+)", banking: "Integrated via AGILE-PRO-S (SBI, HDFC, ICICI, Axis, etc.)", steps: ["DSC & DIN", "SPICe+ Part A Name", "SPICe+ Part B + e-MOA/AOA", "AGILE-PRO-S PAN/TAN/GST/Bank"], taxNote: "22% base corporate tax (15% for eligible mfg); full FEMA/RBI compliance for FDI/ECB." },
  { name: "GIFT IFSC (India)", flag: "🇮🇳", entities: ["IFSC Co", "IFSC LLP", "Branch / IBU"], timeline: "10–20 days", cost: "₹25,000–₹1,00,000", authority: "IFSCA (Unified Regulator)", banking: "Onshore-offshore FCY & INR accounts with IFSC Banking Units", steps: ["SEZ Unit Approval", "IFSCA Registration", "MCA Incorporation", "IBU Multi-Currency Account"], taxNote: "10-year tax holiday (out of 15 yrs); non-resident status under FEMA for global capital." },
  { name: "UAE — Dubai Freezone", flag: "🇦🇪", entities: ["FZE", "FZC", "Branch"], timeline: "3–7 days", cost: "AED 15,000–50,000", authority: "DMCC / IFZA / DIFC (DFSA)", banking: "Emirates NBD, Mashreq, Wio, ADCB (KYC 2–4 wks)", steps: ["Activity & Name Approval", "Passport KYC & Lease", "Trade License Issued", "Emirates ID & Corporate Bank"], taxNote: "0% Corporate Tax on Qualifying Income (QFZP); 9% on non-qualifying; mandatory TRN." },
  { name: "UAE — Mainland", flag: "🇦🇪", entities: ["LLC", "Civil Co", "Branch"], timeline: "5–10 days", cost: "AED 20,000–60,000", authority: "Dubai Dept of Economy & Tourism (DET)", banking: "Full UAE onshore commercial banking access", steps: ["Initial DET Approval", "MOA Notarization", "Ejari Office Lease", "Commercial License & Bank"], taxNote: "9% UAE Corporate Tax above AED 375,000 profit; 100% foreign ownership in most sectors." },
  { name: "Singapore (ACRA)", flag: "🇸🇬", entities: ["Pte Ltd", "LLP", "Branch"], timeline: "1–3 days", cost: "SGD 1,500–5,000", authority: "ACRA (BizFile+ · S$315 reg fee)", banking: "DBS, OCBC, UOB, Airwallex, Aspire", steps: ["Appoint >=1 Resident Director", "ACRA Name & Constitution", "BizFile+ Incorporation", "CorpPass & Bank Onboarding"], taxNote: "17% headline corporate tax with partial exemptions; premier APAC HoldCo for India FDI." },
  { name: "Hong Kong", flag: "🇭🇰", entities: ["Ltd Co", "Branch"], timeline: "1–5 days", cost: "HKD 5,000–15,000", authority: "Companies Registry (e-Registry)", banking: "HSBC, Hang Seng, DBS HK, Airwallex", steps: ["Appoint Local Co Secretary", "CR Name & NNC1 Filing", "Business Registration Cert", "Corporate Bank KYC"], taxNote: "Territorial tax: 8.25% on first HK$2M offshore-exempt profits, 16.5% thereafter." },
  { name: "UK", flag: "🇬🇧", entities: ["Ltd", "LLP", "PLC"], timeline: "1–2 days", cost: "£50–£500", authority: "Companies House (ECCTA 2025/26 ID Verified)", banking: "Barclays, HSBC, Wise Business, Revolut", steps: ["Director ECCTA ID Verification", "IN01 Filing & Registered Email", "PSC Register", "UK Bank / EMI Account"], taxNote: "19%–25% Corporation Tax; strong treaty network and LMA debt market access." },
  { name: "USA — Delaware", flag: "🇺🇸", entities: ["LLC", "C-Corp", "S-Corp"], timeline: "1–5 days", cost: "$500–$2,000", authority: "Delaware Division of Corporations", banking: "Mercury, Brex, JPMorgan, Citibank", steps: ["Registered Agent", "Certificate of Incorporation", "IRS EIN", "Bylaws / 83(b) & US Bank"], taxNote: "Standard for US VC/FDI rounds; note 2026 Delaware LLC Franchise Tax is $400/yr." },
  { name: "Mauritius", flag: "🇲🇺", entities: ["GBC", "Authorised Co"], timeline: "5–15 days", cost: "$3,000–$8,000", authority: "Financial Services Commission (FSC)", banking: "MCB, SBM, Absa Mauritius", steps: ["Management Co Engagement", "FSC GBC Application", "Substance & Local Directors", "Multi-Currency Account"], taxNote: "Effective ~3% tax on qualifying foreign income with substance; India-Africa fund corridor." },
  { name: "Luxembourg", flag: "🇱🇺", entities: ["SARL", "SA", "RAIF / SCSp"], timeline: "5–10 days", cost: "€5,000–€15,000", authority: "RCS / CSSF", banking: "BIL, BNP Paribas Lux, ING", steps: ["Notarial Deed / Partnership", "RCS Registration", "CSSF / AIFM Check", "EU Depositary Bank"], taxNote: "Premier EU institutional fund & securitization vehicle hub." },
];

export const CALCULATORS = [
  {
    title: "Loan EMI Calculators",
    tint: "#F9F2FF",
    items: [
      { name: "Personal Loan EMI Calculator", to: "/calculators?tab=emi" },
      { name: "Business Loan EMI Calculator", to: "/calculators?tab=emi" },
      { name: "Home Loan EMI Calculator", to: "/calculators?tab=emi" },
      { name: "Prepayment & Tenure Saver", to: "/calculators?tab=emi" },
    ],
  },
  {
    title: "ECB & FDI Calculators",
    tint: "#F4FBF6",
    items: [
      { name: "ECB 2026 Headroom ($1B / 300% NW)", to: "/calculators?tab=ecb" },
      { name: "ECB All-in-Cost & Hedged INR Rate", to: "/calculators?tab=ecb" },
      { name: "FDI Equity Dilution & Valuation", to: "/calculators?tab=fdi" },
      { name: "CCPS / CCD Ownership Split", to: "/calculators?tab=fdi" },
    ],
  },
  {
    title: "FX & Investment Calculators",
    tint: "#F2F7FF",
    items: [
      { name: "Multi-Currency FX Converter", to: "/calculators?tab=fx" },
      { name: "Fixed Deposit (FD) Calculator", to: "/calculators?tab=investment" },
      { name: "Monthly SIP Returns Calculator", to: "/calculators?tab=investment" },
      { name: "Cross-Border Yield Comparison", to: "/calculators?tab=investment" },
    ],
  },
];
