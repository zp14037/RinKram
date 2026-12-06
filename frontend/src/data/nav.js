const L = (label, to, note) => ({ label, to, note });

export const NAV = [
  {
    key: "loans",
    label: "Loans",
    cols: [
      {
        title: "Consumer & Secured Loans",
        links: [
          L("Best Personal Loans", "/loans/personal", "Top Rated"),
          L("Home Loans & Mortgages", "/loans/home"),
          L("Loan Against Property", "/loans/lap"),
          L("Education Loans", "/loans/education"),
          L("Vehicle & Auto Loans", "/loans/vehicle"),
          L("Vehicle Leasing & Bikes", "/vehicle-leasing", "2–5 Yr"),
          L("Gold Loans", "/loans/gold"),
        ],
      },
      {
        title: "Tools & Matching",
        links: [
          L("EMI & Tenure Calculators", "/calculators"),
          L("Zero-Hit Soft Pull Rank", "/demo/personalised-rank"),
          L("One-Form Masked Apply", "/demo/apply"),
          L("All Verified Products", "/products"),
        ],
      },
    ],
    featured: {
      title: "Personalised rank stays free",
      body: "Direct comparisons across national banks and NBFCs. No paywall, zero CIBIL hard pull.",
      ctas: [L("Open directory", "/directory"), L("FastTrack Concierge", "/pricing")],
    },
  },
  {
    key: "banking",
    label: "Banking",
    cols: [
      {
        title: "National & Central Banks",
        links: [
          L("Public Sector Banks (IND)", "/directory?kind=psu_bank"),
          L("Private Banks (IND)", "/directory?kind=private_bank"),
          L("NBFCs & HFCs", "/directory?kind=nbfc"),
          L("Digital Lenders (RBI DLA)", "/directory?kind=fintech"),
        ],
      },
      {
        title: "Global & Foreign Banks",
        links: [
          L("International Banks Directory", "/directory?scope=international"),
          L("GIFT IFSC IBUs", "/ecb"),
          L("Singapore (DBS, OCBC, UOB)", "/directory?scope=international"),
          L("Dubai, UK & US Institutions", "/directory?scope=international"),
        ],
      },
    ],
    featured: {
      title: "RBI, SEBI, IFSCA & Central Banks",
      body: "Explore national institutions and international foreign banks across global financial hubs.",
      ctas: [L("Explore Directory", "/directory")],
    },
  },
  {
    key: "investing",
    label: "Investing",
    cols: [
      {
        title: "Investments & Capital",
        links: [
          L("Best Investment Instruments", "/instruments", "13 Classes"),
          L("Funds & Structured Notes", "/instruments/supply-chain-notes"),
          L("Bonds & Debt", "/instruments/bonds"),
          L("Bank Fixed Deposits", "/instruments/bank-fds"),
          L("Corporate FDs & NCDs", "/instruments/corporate-fds"),
        ],
      },
      {
        title: "Cross-Border & Alternative",
        links: [
          L("Foreign Direct Investment (FDI)", "/fdi", "Equity"),
          L("Digital & Islamic Finance", "/instruments"),
          L("Private Investors & Family Offices", "/private-investors"),
          L("FDI Dilution Calculator", "/calculators?tab=fdi"),
        ],
      },
    ],
    featured: {
      title: "13 Global Instrument Classes",
      body: "Includes Financing Availability matrix and 9-basis regulatory classification.",
      ctas: [L("All instruments", "/instruments"), L("Bonds & Debt", "/instruments/bonds")],
    },
  },
  {
    key: "business",
    label: "Small Business",
    cols: [
      {
        title: "MSME & Trade Finance",
        links: [
          L("MSME & Business Loans", "/loans/business"),
          L("Invoice Discounting / TReDS", "/instruments/invoice-discounting-treds"),
          L("Trade Finance (LC / BG)", "/instruments"),
          L("MSME Turnkey Debt Desk", "/pricing"),
        ],
      },
      {
        title: "Company Formation",
        links: [
          L("India MCA & GIFT IFSC", "/company-formation"),
          L("UAE Dubai Freezone & Mainland", "/company-formation"),
          L("Singapore ACRA & Hong Kong", "/company-formation"),
          L("US Delaware & UK Setup", "/company-formation"),
        ],
      },
    ],
    featured: {
      title: "Strategic Company Formation",
      body: "Compare global incorporation hubs with investment (FDI) vs loan (ECB) structuring.",
      ctas: [L("Open planner", "/company-formation")],
    },
  },
  {
    key: "crossborder",
    label: "ECB & FDI",
    cols: [
      {
        title: "Cross-Border Debt & Equity",
        links: [
          L("ECB — External Commercial Borrowing", "/ecb", "Loans"),
          L("FDI — Foreign Direct Investment", "/fdi", "Equity"),
          L("2026 ECB Headroom Calculator", "/calculators?tab=ecb"),
          L("20 Offshore Financing Hubs", "/ecb"),
        ],
      },
      {
        title: "Partners & Experts",
        links: [
          L("CA, CPA & Accountants", "/experts", "Marketplace"),
          L("Deal Room Chat", "/messages", "Upwork-Style"),
          L("Private Lenders", "/private-lenders"),
          L("Brokers & DSAs", "/brokers"),
        ],
      },
    ],
    featured: {
      title: "Debt (ECB) vs Equity (FDI)",
      body: "Foreign bank loans route via ECB; foreign equity capital routes via FDI. Separate frameworks, one marketplace.",
      ctas: [L("Explore ECB", "/ecb"), L("Hire CA / CPA", "/experts")],
    },
  },
  {
    key: "insights",
    label: "Insights",
    cols: [
      {
        title: "50 Regulatory Briefings",
        links: [
          L("All 50 Guides & Playbooks", "/blog"),
          L("RBI 2026 ECB Overhaul ($1B Cap)", "/blog/rbi-2026-ecb-overhaul-1-billion-limit"),
          L("India FDI 2026 NDI Rules", "/blog/india-fdi-2026-insurance-100-percent-ndi-rules"),
          L("Company Formation: GIFT vs Dubai vs SG", "/blog/strategic-company-formation-gift-ifsc-dubai-singapore"),
        ],
      },
      {
        title: "Platform & Trust",
        links: [
          L("How RinKram Works", "/how-it-works"),
          L("Trust & Masked Privacy", "/trust"),
          L("Turnkey Concierge Pricing", "/pricing"),
          L("Interactive Product Demos", "/demo"),
        ],
      },
    ],
    featured: {
      title: "Actionable Financial Intelligence",
      body: "Read authoritative breakdowns spanning domestic credit, cross-border debt, and global structuring.",
      ctas: [L("Explore 50 Briefings", "/blog")],
    },
  },
];

export const TICKER_BANKS = [
  { code: "IND", name: "State Bank of India" },
  { code: "GBR", name: "HSBC UK" },
  { code: "SGP", name: "DBS Bank" },
  { code: "HKG", name: "Standard Chartered" },
  { code: "IND", name: "HDFC Bank" },
  { code: "ARE", name: "Emirates NBD" },
  { code: "USA", name: "JPMorgan Chase" },
  { code: "IND", name: "ICICI Bank" },
  { code: "SGP", name: "OCBC Bank" },
  { code: "IND", name: "Kotak Mahindra" },
  { code: "GBR", name: "Barclays" },
  { code: "MYS", name: "Maybank" },
];

export const FOOTER = {
  National: [L("Directory", "/directory"), L("Sample products", "/products"), L("Vehicle Leasing & Bikes", "/vehicle-leasing"), L("Calculators", "/calculators"), L("Pricing & Concierge", "/pricing")],
  International: [L("ECB (Foreign Loans)", "/ecb"), L("FDI (Foreign Equity)", "/fdi"), L("Company Formation", "/company-formation"), L("Global Banks", "/directory?scope=international")],
  Marketplace: [L("CA, CPA & Accountants", "/experts"), L("Deal Room Chat", "/messages"), L("All 13 Instruments", "/instruments"), L("All 50 Briefings", "/blog")],
  Trust: [L("How it works", "/how-it-works"), L("Trust & compliance", "/trust"), L("Disclaimer", "/legal/disclaimer"), L("Product demos", "/demo")],
};
