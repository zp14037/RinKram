// Estimates from RinKram PRD v2. Not live tariffs. GST extra unless stated.
// Packaging note: core borrower tools stay free by default. The Coach is optional and may be repackaged by the founder.
export const plans = [
  { id: "borrower-free", audience: "borrower", name: "Free", priceLabel: "₹0", period: "forever for the core tools", mostPopular: true, cta: "Preview personalised rank", to: "/demo/personalised-rank", features: ["Public directory", "Personalised rank", "One-form apply", "Masked contact", "Post-loan copilot basics"] },
  { id: "borrower-coach", audience: "borrower", name: "Credit Readiness Coach", legalReview: true, optional: true, cta: "Join the Coach waitlist", priceLabel: "Estimate ₹99", period: "/ month",
    alt: { priceLabel: "Estimate ₹799–₹999", period: "/ year" },
    features: ["Document-gap plans", "Enquiry hygiene guidance", "Human-style walkthroughs (demo)", "Priority concierge-style support (demo)"],
    note: "Not required to see ranks, to apply, or to be discoverable. Not a processing fee." },
  { id: "dsa-free", audience: "dsa", name: "Verified registration", priceLabel: "₹0", period: "to register", cta: "Open the DSA demo", to: "/demo/dashboard/dsa", features: ["Free KYC registration (demo only)", "Workspace preview", "Masked contact", "Pipeline for your own cases", "Payout view (demo)"] },
  { id: "dsa-starter", audience: "dsa", name: "Starter (Loan Resdex)", mostPopular: true, priceLabel: "Estimate ₹3,499–₹4,999", period: "/ 30 days", cta: "Join the Starter waitlist", features: ["1–2 seats", "About 40–80 unlock credits", "Anonymised card search", "Credit used on borrower accept"] },
  { id: "dsa-growth", audience: "dsa", name: "Growth", priceLabel: "Estimate ₹9,999", period: "/ month", cta: "Join the Growth waitlist",
    alt: { priceLabel: "Estimate ₹1,19,988", period: "/ year (12 × ₹9,999)" }, quarter: "Or estimate ₹24,999 / quarter",
    features: ["More seats and credits", "Sub-DSA management", "Statements and payout ledger", "Caps and block-firm controls"] },
  { id: "lender-listing", audience: "lender", name: "Listing and verification", priceLabel: "Estimate ₹50,000–₹2,00,000", period: "/ year by size band", cta: "Talk to us about listing", to: "/demo/lender-portal", features: ["Dated policy and KFS listing", "Verification badge", "Consented, complete files", "Does not buy rank"], note: "Phase-0 design partners are listed free." },
  { id: "lender-resdex", audience: "lender", name: "Loan Resdex for lender ops", priceLabel: "Estimate ₹25,000–₹1,00,000", period: "/ month, or annual quote", cta: "Join the Resdex waitlist", features: ["Mediated access only", "Anonymised cards", "Borrower-accept unlock", "Seat and cap controls"] },
  { id: "lender-success", audience: "lender", name: "Success / qualified-file fee", priceLabel: "Estimate 0.15–0.40%", period: "of disbursed, or ₹250–₹1,000 per accepted file", cta: "Read the contract note", features: ["Applies when RinKram is a lending service provider", "Paid by the regulated entity", "Never charged to the borrower"], note: "Contract note only. Not a borrower charge." },
];

export const comparison = {
  borrower: { cols: ["Free", "Coach (optional)"], rows: [["Public directory", true, true], ["Personalised rank", true, true], ["One-form apply", true, true], ["Masked contact", true, true], ["Copilot basics", true, true], ["Document-gap plan", false, true], ["Enquiry hygiene guidance", false, true], ["Priority concierge-style walkthrough (demo)", false, true]] },
  dsa: { cols: ["Registration", "Starter", "Growth"], rows: [["KYC workspace preview", true, true, true], ["Masked contact", true, true, true], ["Own-case pipeline", true, true, true], ["Resdex search + credits", false, true, true], ["Seats", "1", "1–2", "More"], ["Sub-DSA management", false, false, true], ["Payout statements", "View", "View", "Full"]] },
  lender: { cols: ["Listing", "Resdex ops", "Success fee"], rows: [["Dated policy listed", true, true, true], ["Verification badge", true, true, true], ["Can change rank", false, false, false], ["Anonymised card search", false, true, false], ["Charged to borrower", false, false, false], ["Basis", "Annual", "Monthly", "Per file / %"]] },
};

export const pricingFaq = [
  ["Why does the core stay free for borrowers?", "Because a list nobody can buy only works if the borrower is not the one paying for it. Fees payable to a lending service provider are paid by the regulated entity, not collected from the borrower."],
  ["What does 'Subject to legal review' mean?", "The optional Coach is a draft packaging under counsel's review. The founder may later choose a different packaging. The recommended default is: core loan tools stay free, coach is optional."],
  ["Is GST included?", "No. GST is extra unless stated. All RinKram figures here are planning estimates, not a live tariff."],
  ["Can anyone pay to rank higher?", "No. Listing and Resdex spend never change public or personalised rank."],
  ["Is Resdex a lead dump?", "No. Cards are anonymised, a borrower must accept, and only then is a masked line and a file pack without a bureau CIR released."],
];

export const cibilAnchor = "For anchoring only: official CIBIL unlimited-access plans on myscore.cibil.com are listed at ₹550 for 1 month, ₹800 for 6 months and ₹1,200 for 12 months.";
