export const COUNTRIES = [
  {
    code: "IN",
    name: "India",
    flag: "🇮🇳",
    currency: "INR",
    symbol: "₹",
    regulator: "RBI · SEBI · IFSCA",
    benchmark: "RBI Repo 5.50% · SBI EBLR 8.15%",
    depositInsurance: "DICGC ₹5,00,000 per depositor",
    bankRegionKey: "India",
    nationalSubtitle: "RBI-regulated PSUs, Private Banks, Small Finance Banks & NBFCs (Zero-hit soft match)",
    internationalSummary: "Cross-border ECB (up to higher of $1B or 300% Net Worth), FDI Equity (NDI Rules), GIFT IFSC IBUs & global hubs.",
    nationalProducts: [
      { icon: "Banknote", label: "Personal Loan (₹1L–₹40L)", badge: "8.75%–24% p.a.", to: "/loans/personal" },
      { icon: "CreditCard", label: "Credit Cards", badge: "Compare Free", to: "/instruments/credit-cards" },
      { icon: "Briefcase", label: "Business / MSME & TReDS", badge: "GST Invoice", to: "/loans/business" },
      { icon: "Home", label: "Home Loan (₹10L–₹10Cr)", badge: "From 7.75%+", to: "/loans/home" },
      { icon: "Building2", label: "Loan Against Property", badge: "Secured", to: "/loans/lap" },
      { icon: "GraduationCap", label: "Education Loan", badge: "Study Abroad", to: "/loans/education" },
      { icon: "Car", label: "Vehicle Loan", badge: "From 7.80%+", to: "/loans/vehicle" },
      { icon: "Gem", label: "Gold Loan", badge: "Instant LTV", to: "/loans/gold" },
    ],
  },
  {
    code: "SG",
    name: "Singapore",
    flag: "🇸🇬",
    currency: "SGD",
    symbol: "S$",
    regulator: "MAS (Monetary Authority of Singapore)",
    benchmark: "3M Compounded SORA",
    depositInsurance: "SDIC S$100,000 per depositor",
    bankRegionKey: "Singapore",
    nationalSubtitle: "MAS-regulated Local Full Banks (DBS, OCBC, UOB), Digital Banks (GXS, MariBank) & Foreign Banks",
    internationalSummary: "Outbound APAC syndications, India GIFT IFSC / ECB lending, Greater China Twin Hubs & UAE/UK corridors.",
    nationalProducts: [
      { icon: "Banknote", label: "Personal Term Loan (S$5K–S$200K)", badge: "MAS Regulated", to: "/directory?scope=national" },
      { icon: "Briefcase", label: "SME Working Capital (S$50K–S$500K)", badge: "DBS / OCBC / UOB", to: "/directory?scope=national" },
      { icon: "Home", label: "Private & HDB Mortgage", badge: "SORA Pegged", to: "/directory?scope=national" },
      { icon: "Building2", label: "Commercial Property Loan", badge: "Corporate", to: "/directory?scope=national" },
      { icon: "CreditCard", label: "Multi-Currency Cards", badge: "13+ Currencies", to: "/instruments/fx" },
      { icon: "Receipt", label: "Trade & Supply Chain Finance", badge: "LC / SBLC", to: "/instruments/trade-finance" },
      { icon: "Landmark", label: "Digital Full Bank Accounts", badge: "GXS / MariBank", to: "/directory?scope=national" },
      { icon: "Shield", label: "Private Wealth & Lombard", badge: "Bank of Singapore", to: "/instruments/funds" },
    ],
  },
  {
    code: "HK",
    name: "Hong Kong",
    flag: "🇭🇰",
    currency: "HKD",
    symbol: "HK$",
    regulator: "HKMA · SFC",
    benchmark: "HIBOR · HKDUSD Peg",
    depositInsurance: "DPS HK$800,000 per depositor",
    bankRegionKey: "Hong Kong",
    nationalSubtitle: "HKMA Note-Issuing Banks (HSBC, BoC HK, Standard Chartered), Hang Seng & Digital Banks (ZA, Mox)",
    internationalSummary: "GBA Cross-Border RMB/CNH clearing, ASEAN–Greater China syndications, and global ECB/FDI corridors.",
    nationalProducts: [
      { icon: "Banknote", label: "HKD Personal Instalment Loan", badge: "HKMA Licensed", to: "/directory?scope=national" },
      { icon: "Briefcase", label: "SME Financing Guarantee (SFGS)", badge: "80%–90% Backed", to: "/directory?scope=national" },
      { icon: "Home", label: "Residential Mortgage (HIBOR)", badge: "Prime / HIBOR", to: "/directory?scope=national" },
      { icon: "Landmark", label: "Zero-Fee Digital SME Account", badge: "ZA Bank eKYC", to: "/directory?scope=national" },
      { icon: "ArrowLeftRight", label: "CNH / RMB Cross-Border", badge: "BoC HK Clearing", to: "/instruments/fx" },
      { icon: "Receipt", label: "Documentary Trade & LC", badge: "HSBC / SC HK", to: "/instruments/trade-finance" },
      { icon: "CreditCard", label: "Multi-Currency Cash Cards", badge: "Mox / HSBC", to: "/instruments/credit-cards" },
      { icon: "TrendingUp", label: "GBA Wealth Connect", badge: "SFC Regulated", to: "/instruments/funds" },
    ],
  },
  {
    code: "AE",
    name: "UAE (Dubai)",
    flag: "🇦🇪",
    currency: "AED",
    symbol: "د.إ",
    regulator: "CBUAE · DFSA (DIFC) · VARA",
    benchmark: "EIBOR · USD Peg (3.6725)",
    depositInsurance: "CBUAE Prudential Framework",
    bankRegionKey: "UAE & MENA",
    nationalSubtitle: "CBUAE Onshore Banks, DIFC Wholesale/Private Banks, VARA Digital Hub & Shariah-Compliant Finance",
    internationalSummary: "GCC–India/Asia Trade Corridors, Freezone/Mainland Company Formation, Sukuk & USD Syndicated Lending.",
    nationalProducts: [
      { icon: "Banknote", label: "UAE Personal & Salary Finance", badge: "CBUAE Regulated", to: "/directory?scope=national" },
      { icon: "Coins", label: "Islamic Murabaha & Ijarah", badge: "Shariah-Compliant", to: "/instruments/islamic-finance" },
      { icon: "Home", label: "Dubai / Abu Dhabi Mortgage", badge: "Resident & Non-Res", to: "/directory?scope=national" },
      { icon: "Building", label: "Freezone & Mainland Setup", badge: "0% QFZP Tax", to: "/company-formation" },
      { icon: "Bitcoin", label: "VARA Regulated Digital Assets", badge: "507 Licensed VASPs", to: "/instruments/digital-blockchain" },
      { icon: "Receipt", label: "GCC Trade Finance & SBLC", badge: "LC / BG", to: "/instruments/trade-finance" },
      { icon: "Briefcase", label: "SME & Contracting Credit", badge: "ENBD / FAB / BoB", to: "/directory?scope=national" },
      { icon: "Landmark", label: "DIFC Private & Institutional", badge: "DFSA Regulated", to: "/directory?scope=national" },
    ],
  },
  {
    code: "MY",
    name: "Malaysia",
    flag: "🇲🇾",
    currency: "MYR",
    symbol: "RM",
    regulator: "BNM (Bank Negara Malaysia)",
    benchmark: "BNM OPR",
    depositInsurance: "PIDM RM250,000 per depositor",
    bankRegionKey: "Malaysia",
    nationalSubtitle: "BNM Dual Banking System: Commercial Banks (Maybank, CIMB, Public, RHB), Islamic Banks & Digital Banks",
    internationalSummary: "ASEAN Trade Corridors, Labuan IBFC Offshore/Sukuk Hub, Singapore–Malaysia & India–ASEAN Capital Flows.",
    nationalProducts: [
      { icon: "Banknote", label: "Personal Financing / -i", badge: "Conventional & Islamic", to: "/directory?scope=national" },
      { icon: "Coins", label: "Commodity Murabaha Home-i", badge: "Maybank / Bank Islam", to: "/instruments/islamic-finance" },
      { icon: "Briefcase", label: "MSME & HalalBizReady Loans", badge: "CIMB / SME Bank", to: "/directory?scope=national" },
      { icon: "Landmark", label: "Digital MSME FlexiLoan", badge: "GXBank / Boost Bank", to: "/directory?scope=national" },
      { icon: "Home", label: "Residential & ASB Financing", badge: "OPR Linked", to: "/directory?scope=national" },
      { icon: "Receipt", label: "ASEAN Trade & Bankers Accept.", badge: "Maybank2E", to: "/instruments/trade-finance" },
      { icon: "Shield", label: "Takaful & Unit Trusts", badge: "Public Mutual", to: "/instruments/insurance" },
      { icon: "Building", label: "Labuan IBFC Structuring", badge: "Offshore ASEAN", to: "/ecb" },
    ],
  },
  {
    code: "GB",
    name: "United Kingdom",
    flag: "🇬🇧",
    currency: "GBP",
    symbol: "£",
    regulator: "FCA · PRA (Bank of England)",
    benchmark: "BoE Base Rate · SONIA",
    depositInsurance: "FSCS £85,000 per depositor",
    bankRegionKey: "United Kingdom",
    nationalSubtitle: "FCA/PRA Clearing Banks, London Corporate Syndication Desks & ECCTA-Compliant UK Entities",
    internationalSummary: "Global Eurobond & LMA Syndicated Lending, India–UK FTA/FDI flows, and Multi-Currency Treasury.",
    nationalProducts: [
      { icon: "Banknote", label: "UK Personal & Business Loans", badge: "FCA Regulated", to: "/directory?scope=national" },
      { icon: "Home", label: "UK Residential & BTL Mortgage", badge: "BoE Base Linked", to: "/directory?scope=national" },
      { icon: "Briefcase", label: "LMA Corporate Revolving Credit", badge: "Barclays / HSBC", to: "/directory?scope=national" },
      { icon: "FileText", label: "Eurobonds & Green Gilts", badge: "London Capital Mkts", to: "/instruments/bonds" },
      { icon: "Building", label: "UK Ltd / LLP Formation", badge: "Companies House", to: "/company-formation" },
      { icon: "Receipt", label: "Export Credit (UKEF) & LC", badge: "Trade Finance", to: "/instruments/trade-finance" },
      { icon: "ArrowLeftRight", label: "GBP / EUR / USD Treasury", badge: "SONIA Hedging", to: "/instruments/fx" },
      { icon: "TrendingUp", label: "UK PE / VC Equity Funds", badge: "Institutional", to: "/instruments/funds" },
    ],
  },
  {
    code: "US",
    name: "United States",
    flag: "🇺🇸",
    currency: "USD",
    symbol: "$",
    regulator: "Federal Reserve · OCC · SEC",
    benchmark: "SOFR · Fed Funds",
    depositInsurance: "FDIC $250,000 per depositor",
    bankRegionKey: "United States",
    nationalSubtitle: "Money-Center Banks (JPMorgan, Citi, BofA), Venture Banking & Delaware C-Corp / LLC Capital",
    internationalSummary: "Global USD Reserve Liquidity, SOFR-linked ECB Syndications, 144A Bonds & Inbound/Outbound VC Equity.",
    nationalProducts: [
      { icon: "Briefcase", label: "US Commercial & SBA Loans", badge: "OCC / Fed", to: "/directory?scope=national" },
      { icon: "Building", label: "Delaware C-Corp & LLC Setup", badge: "VC Standard", to: "/company-formation" },
      { icon: "FileText", label: "SOFR Term Loans & 144A Bonds", badge: "USD Capital Mkts", to: "/instruments/bonds" },
      { icon: "TrendingUp", label: "Venture Equity & ADR / GDR", badge: "SEC / Reg D", to: "/instruments/equity" },
      { icon: "Receipt", label: "USD Trade Finance & Ex-Im", badge: "LC / SBLC", to: "/instruments/trade-finance" },
      { icon: "ArrowLeftRight", label: "Spot FX & NDF Hedging", badge: "SOFR Swaps", to: "/instruments/derivatives" },
      { icon: "Banknote", label: "Digital Treasury (Mercury/Brex)", badge: "Startup Banking", to: "/company-formation" },
      { icon: "Layers", label: "ABS / CLO Securitization", badge: "Institutional", to: "/instruments/structured" },
    ],
  },
];

export function getCountry(code) {
  return COUNTRIES.find((c) => c.code === code) || COUNTRIES[0];
}

export function detectCountryCode() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz.includes("Singapore")) return "SG";
    if (tz.includes("Hong_Kong")) return "HK";
    if (tz.includes("Dubai") || tz.includes("Muscat") || tz.includes("Riyadh") || tz.includes("Qatar")) return "AE";
    if (tz.includes("Kuala_Lumpur") || tz.includes("Kuching")) return "MY";
    if (tz.includes("London")) return "GB";
    if (tz.includes("America/")) return "US";
    if (tz.includes("Kolkata") || tz.includes("Calcutta") || tz.includes("Asia/")) return "IN";
    const lang = (navigator.language || "").toUpperCase();
    if (lang.endsWith("-SG")) return "SG";
    if (lang.endsWith("-HK")) return "HK";
    if (lang.endsWith("-AE")) return "AE";
    if (lang.endsWith("-MY")) return "MY";
    if (lang.endsWith("-GB")) return "GB";
    if (lang.endsWith("-US")) return "US";
  } catch {}
  return "IN";
}
