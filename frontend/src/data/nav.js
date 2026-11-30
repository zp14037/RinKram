const L = (label, to, note) => ({ label, to, note });

export const NAV = [
  {
    key: "national", label: "National",
    cols: [
      { title: "India Loans", links: [L("Personal", "/loans/personal"), L("Home", "/loans/home"), L("Loan against property", "/loans/lap"), L("Business / MSME", "/loans/business"), L("Education", "/loans/education"), L("Vehicle", "/loans/vehicle"), L("Gold", "/loans/gold")] },
      { title: "Indian Institutions", links: [L("Public sector banks (12)", "/directory?kind=psu_bank"), L("Private banks (21)", "/directory?kind=private_bank"), L("NBFCs & HFCs", "/directory?kind=nbfc&kind=hfc"), L("Digital lenders (RBI DLA)", "/directory?kind=fintech")] },
      { title: "Featured Products", note: "Verified", links: [{ ...L("SBI Personal Loan", "/products/state-bank-of-india-personal-loan", "Top Rated"), logo: "state-bank-of-india" }, { ...L("HDFC Bank Home Loan", "/products/hdfc-bank-home-loan", "Verified"), logo: "hdfc-bank" }, { ...L("Bajaj Finance Personal Loan", "/products/bajaj-finance-personal-loan", "Instant"), logo: "bajaj-finance" }, L("All Products", "/products")] },
    ],
    featured: { title: "Personalised rank stays free", body: "Direct comparisons across India's leading banks. No paywall, zero hard pull.", ctas: [L("Open directory", "/directory"), L("Preview rank", "/demo/personalised-rank")] },
  },
  {
    key: "international", label: "International",
    cols: [
      { title: "Cross-Border Debt & Equity", links: [L("ECB — External Commercial Borrowing", "/ecb", "Loans"), L("FDI — Foreign Direct Investment", "/fdi", "Equity"), L("Company Formation & Sources", "/company-formation"), L("Global & Offshore Banks", "/directory?scope=international")] },
      { title: "Global Banking Hubs", links: [L("Singapore (DBS, OCBC, UOB)", "/directory?scope=international"), L("Hong Kong (HSBC, Hang Seng)", "/directory?scope=international"), L("UAE / Dubai & MENA", "/directory?scope=international"), L("Malaysia (Maybank, Islamic)", "/directory?scope=international"), L("GIFT IFSC, India", "/ecb")] },
      { title: "Partners & Investors", links: [L("Private Investors (HNIs / Family Offices)", "/private-investors"), L("Private Lenders", "/private-lenders"), L("Brokers & DSAs", "/brokers"), L("RinDex for Partners", "/rindex")] },
    ],
    featured: { title: "Debt (ECB) vs Equity (FDI)", body: "Foreign bank loans route via ECB; foreign equity capital routes via FDI. Separate frameworks, one platform.", ctas: [L("Explore ECB", "/ecb"), L("Explore FDI", "/fdi")] },
  },
  {
    key: "instruments", label: "Instruments",
    cols: [
      { title: "Debt, Equity & Funds", note: "13 categories", links: [L("Bonds & Debt", "/instruments/bonds"), L("Bank FDs", "/instruments/bank-fds"), L("Corporate FDs", "/instruments/corporate-fds"), L("NCDs", "/instruments/ncds")] },
      { title: "Trade & Structured", links: [L("Invoice discounting / TReDS", "/instruments/invoice-discounting-treds"), L("Supply-chain notes", "/instruments/supply-chain-notes"), L("All 13 Categories & Matrix", "/instruments")] },
      { title: "Secured & Cards", links: [L("Gold loans", "/instruments/gold-loans"), L("Loan against property", "/instruments/loan-against-property"), L("Credit cards", "/instruments/credit-cards")] },
    ],
    featured: { title: "13 Global Instrument Classes", body: "Includes Financing Availability matrix and 9-basis classification framework.", ctas: [L("All instruments", "/instruments")] },
  },
  {
    key: "company", label: "Formation",
    cols: [
      { title: "Opening Sources", links: [L("India MCA & GIFT IFSC", "/company-formation"), L("UAE Dubai Freezone & Mainland", "/company-formation"), L("Singapore ACRA & Hong Kong", "/company-formation"), L("UK, USA Delaware, Mauritius", "/company-formation")] },
      { title: "Capital Structuring", links: [L("Equity / FDI-Led Setup", "/fdi"), L("Loan / ECB-Led Setup", "/ecb"), L("Hybrid HoldCo + OpCo", "/company-formation")] },
    ],
    featured: { title: "Strategical Company Formation", body: "Compare incorporation hubs with investment vs loan structuring.", ctas: [L("Open planner", "/company-formation")] },
  },
];

export const FOOTER = {
  National: [L("Directory", "/directory"), L("Sample products", "/products"), L("Calculators", "/calculators"), L("Pricing", "/pricing")],
  International: [L("ECB (Foreign Loans)", "/ecb"), L("FDI (Foreign Equity)", "/fdi"), L("Company Formation", "/company-formation"), L("Global Banks", "/directory?scope=international")],
  Insights: [L("All 2026 Briefings", "/blog"), L("RBI 2026 ECB Rules", "/blog/rbi-2026-ecb-overhaul-1-billion-limit"), L("India FDI 2026", "/blog/india-fdi-2026-insurance-100-percent-ndi-rules"), L("All 13 Instruments", "/instruments")],
  Trust: [L("How it works", "/how-it-works"), L("Trust & compliance", "/trust"), L("Disclaimer", "/legal/disclaimer"), L("Product demos", "/demo")],
};
