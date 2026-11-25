const L = (label, to, note) => ({ label, to, note });

export const NAV = [
  {
    key: "loans", label: "Loans",
    cols: [
      { title: "By type", links: [L("Personal", "/loans/personal"), L("Home", "/loans/home"), L("Loan against property", "/loans/lap"), L("Business / MSME", "/loans/business"), L("Education", "/loans/education"), L("Vehicle", "/loans/vehicle"), L("Gold", "/loans/gold")] },
      { title: "By institution", links: [L("Public sector banks", "/directory?kind=psu_bank"), L("Private banks", "/directory?kind=private_bank"), L("NBFCs & HFCs", "/directory?kind=nbfc&kind=hfc"), L("Digital lenders on the RBI DLA directory", "/directory?kind=fintech")] },
      { title: "Featured sample products", note: "Illustrative", links: [{ ...L("SBI Personal Loan", "/products/state-bank-of-india-personal-loan", "Illustrative"), logo: "state-bank-of-india" }, { ...L("HDFC Bank Home Loan", "/products/hdfc-bank-home-loan", "Illustrative"), logo: "hdfc-bank" }, { ...L("Bajaj Finance Personal Loan", "/products/bajaj-finance-personal-loan", "Illustrative"), logo: "bajaj-finance" }, L("All sample products", "/products")] },
    ],
    featured: { title: "Personalised rank stays free", body: "Preview it with a sample file. No paywall, no hard pull.", ctas: [L("Open directory", "/directory"), L("Preview rank", "/demo/personalised-rank")] },
  },
  {
    key: "investors", label: "Private Investors",
    cols: [
      { title: "Who this is for", note: "Roadmap / informational", links: [L("HNIs", "/private-investors#who"), L("Family offices", "/private-investors#who")] },
      { title: "What they might explore later", links: [L("Loan participation is not for sale in this version", "/private-investors#later"), L("No securities offer is made here", "/private-investors#later")] },
      { title: "Trust rules", links: [L("Not a marketplace for unlicensed capital", "/private-investors#rules"), L("Join the investor explainer waitlist", "/private-investors#waitlist")] },
    ],
    featured: { title: "A later, licensed path", body: "Investor matching is a later, licensed path, not phase one.", ctas: [L("Read the explainer", "/private-investors")] },
  },
  {
    key: "lenders", label: "Private Lenders",
    cols: [
      { title: "Who lists", links: [L("Banks & NBFCs", "/private-lenders#who"), L("HFCs", "/private-lenders#who")] },
      { title: "Why list", links: [L("Dated policy", "/private-lenders#why"), L("Consented, complete files", "/private-lenders#why"), L("No paid rank", "/trust")] },
      { title: "Tools", links: [L("RinDex for lender ops", "/rindex"), L("Lender portal preview", "/demo/lender-portal"), L("Listing estimates", "/pricing")] },
    ],
    featured: { title: "Preview the lender portal", body: "Publish a policy locally, receive consented packs, update status.", ctas: [L("Private lenders", "/private-lenders"), L("Open portal demo", "/demo/lender-portal")] },
  },
  {
    key: "brokers", label: "Brokers & DSAs",
    cols: [
      { title: "Find a verified DSA", links: [L("Sample DSA directory", "/brokers#directory")] },
      { title: "Become a partner", note: "Demo only", links: [L("Free KYC registration", "/brokers#partner"), L("Code of conduct", "/brokers#conduct")] },
      { title: "RinDex", links: [L("Anonymised cards", "/rindex"), L("Accept-to-unlock", "/rindex"), L("Masked contact", "/demo/masked-contact")] },
      { title: "Payout ledger", links: [L("Transparency pitch", "/brokers#payouts"), L("DSA dashboard demo", "/demo/dashboard/dsa")] },
    ],
    featured: { title: "Search opted-in files, never a number dump", body: "Without a raw number dump.", ctas: [L("Brokers & DSAs", "/brokers"), L("Open the RinDex demo", "/demo/rindex")] },
  },
  {
    key: "instruments", label: "Financial Instruments",
    cols: [
      { title: "Debt and deposits", note: "Education, not an offer", links: [L("Bonds", "/instruments/bonds"), L("Bank FDs", "/instruments/bank-fds"), L("Corporate FDs", "/instruments/corporate-fds"), L("NCDs", "/instruments/ncds")] },
      { title: "Business finance", links: [L("Invoice discounting / TReDS", "/instruments/invoice-discounting-treds"), L("Supply-chain notes", "/instruments/supply-chain-notes")] },
      { title: "Secured and revolving", links: [L("Gold loans", "/instruments/gold-loans"), L("Loan against property", "/instruments/loan-against-property"), L("Credit cards", "/instruments/credit-cards")] },
    ],
    featured: { title: "Understand the instrument", body: "Then look at lenders who actually issue it.", ctas: [L("All instruments", "/instruments")] },
  },
];

export const FOOTER = {
  Product: [L("Directory", "/directory"), L("Sample products", "/products"), L("Pricing", "/pricing"), L("Product demos", "/demo")],
  Partners: [L("RinDex", "/rindex"), L("Brokers & DSAs", "/brokers"), L("Private lenders", "/private-lenders"), L("Private investors", "/private-investors")],
  Trust: [L("How it works", "/how-it-works"), L("Trust & compliance", "/trust"), L("Not a lender", "/trust#not-a-lender"), L("Disclaimer", "/legal/disclaimer")],
  Contact: [L("Join the waitlist", "/contact"), L("Instruments explainers", "/instruments")],
};
