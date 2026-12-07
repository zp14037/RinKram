import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  Banknote,
  Building,
  CheckCircle2,
  Coins,
  Globe,
  MessageCircle,
  Receipt,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";
import { Badge, Btn, EASE } from "@/components/ui/kit";
import { useConcierge } from "@/components/ui/ConciergeModal";
import { cn } from "@/lib/fmt";

const GOALS = [
  {
    id: "national",
    label: "Domestic Loan (India)",
    icon: Banknote,
    route: "National Bank / NBFC Rail",
    to: "/directory",
    summary: "Zero-Hit soft-pull match across Indian PSUs, Private Banks, SFBs, and RBI-listed NBFCs.",
    hubs: ["State Bank of India", "HDFC Bank", "ICICI Bank", "Bajaj Finance"],
    instruments: ["Term Loan", "Working Capital", "LAP / Gold Loan"],
    docs: [
      { name: "PAN Card (Masked)", tip: "Required for KYC & soft bureau match." },
      { name: "Aadhaar / Address Proof", tip: "Needed for masked KYC verification." },
      { name: "6-Month Bank Statement", tip: "Or connect Account Aggregator for instant cashflow check." },
      { name: "Income Proof / ITR (2 yrs)", tip: "Salary slips or audited ITR for business loans." },
      { name: "GST Registration (if MSME)", tip: "Unlocks TReDS & MSME working capital rates." },
    ],
  },
  {
    id: "ecb",
    label: "International ECB Loan",
    icon: Globe,
    route: "External Commercial Borrowing (ECB)",
    to: "/ecb",
    summary: "Foreign currency or INR cross-border debt from overseas banks or recognised private lenders under RBI 2026 norms.",
    hubs: ["Singapore (DBS / OCBC)", "GIFT IFSC, India", "Dubai / Abu Dhabi", "London (UK)"],
    instruments: ["Syndicated Loans", "Foreign Currency Term Loan", "Project Finance"],
    docs: [
      { name: "Company COI, MOA & AOA", tip: "Establish eligible Indian corporate borrower status." },
      { name: "Board Resolution for ECB", tip: "Authorizes foreign borrowing & AD Bank filing." },
      { name: "Audited Financials (3 yrs)", tip: "Required by overseas lenders for credit underwriting." },
      { name: "Form ECB & LRN (AD Bank)", tip: "Mandatory RBI Loan Registration Number before drawdown." },
      { name: "Hedging / FX Risk Policy", tip: "Recommended to manage currency exposure." },
      { name: "End-Use & Capex Plan", tip: "Verify compliance with RBI permitted end-use list." },
    ],
  },
  {
    id: "fdi",
    label: "Foreign Equity / FDI",
    icon: TrendingUp,
    route: "Foreign Direct Investment (FDI)",
    to: "/fdi",
    summary: "Equity-based capital from foreign private investors, family offices, PE/VC funds — separate from debt.",
    hubs: ["Singapore HoldCo", "Mauritius / Luxembourg", "USA / UK Investors", "Dubai Family Offices"],
    instruments: ["Ordinary Equity Shares", "CCPS (Preference Shares)", "CCDs", "ADR / GDR"],
    docs: [
      { name: "SHA & Term Sheet", tip: "Defines equity stake, valuation, and investor rights." },
      { name: "Fair Market Valuation Report", tip: "Certified CA / Merchant Banker report under FEMA." },
      { name: "FIRC & KYC from AD Bank", tip: "Proof of inward remittance from overseas investor." },
      { name: "Form FC-GPR (RBI FIRMS)", tip: "Must be filed within 30 days of share allotment." },
      { name: "Board & Shareholder Resolution", tip: "Approves preferential allotment / capital raise." },
    ],
  },
  {
    id: "trade",
    label: "Trade Finance (LC / BG)",
    icon: Receipt,
    route: "Trade Finance & Receivables",
    to: "/instruments",
    summary: "Import/export credit, Letters of Credit, SBLCs, Bank Guarantees, and TReDS invoice discounting.",
    hubs: ["Singapore", "Dubai / UAE", "Hong Kong", "India AD-I Banks"],
    instruments: ["Letter of Credit (LC)", "Standby LC (SBLC)", "Bank Guarantee (BG)", "Invoice Factoring"],
    docs: [
      { name: "IEC (Import-Export Code)", tip: "Mandatory for cross-border trade shipments." },
      { name: "Proforma Invoice / Sales Contract", tip: "Underlying trade proof required to issue LC/BG." },
      { name: "GST & Shipping / Bill of Lading", tip: "Required for export credit & discounting." },
      { name: "Collateral / Margin FD", tip: "Banks typically require 10–100% margin or credit limit." },
      { name: "Buyer Creditworthiness Profile", tip: "Key for non-recourse factoring & forfeiting." },
    ],
  },
  {
    id: "company",
    label: "Company Formation",
    icon: Building,
    route: "Strategic Company Formation",
    to: "/company-formation",
    summary: "Incorporate in India MCA, GIFT IFSC, Dubai Freezone, Singapore, Hong Kong, UK, or US Delaware.",
    hubs: ["GIFT IFSC (India)", "Dubai Freezone (UAE)", "Singapore ACRA", "Delaware (USA)"],
    instruments: ["Equity/FDI-Led Setup", "Debt/ECB-Led Setup", "Hybrid HoldCo + OpCo"],
    docs: [
      { name: "Founder Passports & Address Proof", tip: "Notarized/apostilled IDs for offshore filings." },
      { name: "Name Reservation & Activity Code", tip: "Ensure business activity matches Freezone/MCA list." },
      { name: "MOA / AOA / Operating Agreement", tip: "Defines shareholding & governance structure." },
      { name: "Registered Office / Flexi-Desk", tip: "Required physical or virtual address in jurisdiction." },
      { name: "Corporate Bank KYC Pack", tip: "UBO declaration, business plan & source-of-funds." },
    ],
  },
  {
    id: "special",
    label: "Islamic / Digital Finance",
    icon: Coins,
    route: "Jurisdiction-Specific Instruments",
    to: "/instruments",
    summary: "Shariah-compliant structures (Sukuk, Murabaha) and Digital/Blockchain instruments in permitted hubs like Dubai/UAE & Malaysia.",
    hubs: ["Dubai / DIFC (UAE)", "Malaysia (Labuan / KL)", "Bahrain", "Singapore"],
    instruments: ["Sukuk & Murabaha", "Takaful", "Tokenized Securities (Select Hubs)", "Stablecoins (VARA/MAS)"],
    docs: [
      { name: "Jurisdiction Eligibility Check", tip: "Crypto/Digital services are restricted in India; route via Dubai/SG." },
      { name: "Shariah Board / Compliance Cert", tip: "Required for Islamic Finance instruments." },
      { name: "VARA / MAS / DFSA License Check", tip: "Verify regulated entity status for digital assets." },
      { name: "Corporate UBO & AML/KYC Pack", tip: "Enhanced due diligence for cross-border digital/Islamic flows." },
    ],
  },
];

export default function MasterFitBot() {
  const [open, setOpen] = useState(false);
  const [goalId, setGoalId] = useState("ecb");
  const [checked, setChecked] = useState({});
  const openConcierge = useConcierge();

  const goal = GOALS.find((g) => g.id === goalId) || GOALS[0];
  const toggleDoc = (name) => setChecked((prev) => ({ ...prev, [`${goal.id}:${name}`]: !prev[`${goal.id}:${name}`] }));
  const haveCount = goal.docs.filter((d) => checked[`${goal.id}:${d.name}`]).length;
  const pct = Math.round((haveCount / goal.docs.length) * 100);
  const missing = goal.docs.filter((d) => !checked[`${goal.id}:${d.name}`]);
  const isComplete = missing.length === 0;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open Master Fit Bot advisor"
        data-testid="master-fit-bot-trigger"
        className="fixed bottom-20 right-4 z-50 flex h-12 items-center gap-2 rounded-full bg-[#0066FF] px-4 text-white shadow-[0_12px_30px_rgba(0,102,255,0.38)] transition-transform hover:scale-105 hover:bg-[#0052CC] lg:bottom-6 lg:right-6 lg:h-14 lg:px-5"
      >
        <MessageCircle size={20} />
        <span className="hidden text-sm font-semibold sm:inline">Master Fit Bot</span>
      </button>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[60] flex justify-end" data-testid="master-fit-bot-drawer">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-ink/40 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: EASE }}
              className="relative z-10 flex h-full w-full max-w-[420px] flex-col bg-panel shadow-2xl"
              aria-label="Master Fit Bot"
            >
              <div className="flex items-center justify-between border-b border-ink/10 bg-[#052F5F] px-5 py-4 text-white">
                <div className="flex items-center gap-2.5">
                  <Sparkles size={18} className="text-[#9EFFDC]" />
                  <div>
                    <p className="font-semibold leading-tight">Master Fit Bot</p>
                    <p className="text-xs text-white/75">Requirement &amp; Docs Completeness Advisor</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close Master Fit Bot"
                  className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/10"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 space-y-6 overflow-y-auto p-5" data-lenis-prevent>
                <div>
                  <p className="eyebrow mb-2.5">1. Select your requirement</p>
                  <div className="grid grid-cols-2 gap-2">
                    {GOALS.map((g) => {
                      const Icon = g.icon;
                      const active = g.id === goalId;
                      return (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => setGoalId(g.id)}
                          data-testid={`bot-goal-${g.id}`}
                          className={cn(
                            "card-flat flex items-center gap-2 p-2.5 text-left text-xs font-semibold transition-all",
                            active ? "!border-[#0066FF] bg-[#F2F7FF] text-[#0066FF]" : "text-ink2 hover:border-ink/25"
                          )}
                        >
                          <Icon size={15} className="shrink-0" />
                          <span className="leading-tight">{g.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#BFD9FF] bg-[#F2F7FF] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0066FF]">Recommended Route</p>
                    <Link
                      to={goal.to}
                      onClick={() => setOpen(false)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0066FF] hover:underline"
                    >
                      Open guide <ArrowRight size={12} />
                    </Link>
                  </div>
                  <p className="mt-1 font-display text-lg font-semibold text-ink">{goal.route}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink2">{goal.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {goal.hubs.map((h) => (
                      <span key={h} className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-ink">
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="eyebrow">2. Document Completeness</p>
                    <Badge tone={isComplete ? "ok" : "warn"}>
                      {isComplete ? "Complete" : "Incomplete"}
                    </Badge>
                  </div>
                  <div className="mt-2 flex items-baseline justify-between">
                    <span className="mono text-3xl font-semibold text-[#0066FF]" data-testid="bot-readiness-pct">{pct}%</span>
                    <span className="text-xs text-ink3">{haveCount} of {goal.docs.length} ready</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-navy">
                    <div
                      className="h-full bg-[#0066FF] transition-[transform,opacity] duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <ul className="mt-4 space-y-2">
                    {goal.docs.map((d) => {
                      const isChecked = !!checked[`${goal.id}:${d.name}`];
                      return (
                        <li key={d.name}>
                          <button
                            type="button"
                            onClick={() => toggleDoc(d.name)}
                            aria-pressed={isChecked}
                            className={cn(
                              "flex w-full items-start gap-2.5 rounded-xl border p-3 text-left transition-colors",
                              isChecked ? "border-[#C8ECD2] bg-[#F4FBF6]" : "border-ink/10 bg-white"
                            )}
                          >
                            {isChecked ? (
                              <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#0E471E]" />
                            ) : (
                              <AlertCircle size={17} className="mt-0.5 shrink-0 text-warn" />
                            )}
                            <div className="min-w-0 flex-1">
                              <p className={cn("text-sm font-semibold", isChecked ? "text-[#0E471E]" : "text-ink")}>
                                {d.name}
                              </p>
                              {!isChecked && (
                                <p className="mt-0.5 text-xs text-ink3">Suggestion: {d.tip}</p>
                              )}
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>

                  {missing.length > 0 && (
                    <div className="mt-4 rounded-2xl border border-[#BFD9FF] bg-[#F2F7FF] p-4 text-left shadow-sm">
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0066FF]">
                        <Sparkles size={14} /> Need Turnkey Assistance?
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink2">
                        Missing documents or dealing with complex bank / RBI filings? Our senior underwriter can prepare your credit docket, handle liaison, and fast-track approval on SLA.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setOpen(false);
                          openConcierge({
                            type: goal.id === "national" ? "retail" : goal.id,
                            note: `Assistance needed with ${goal.label} (${missing.length} documents missing)`,
                          });
                        }}
                        className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#0066FF] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-transform hover:bg-[#0052CC] hover:scale-[1.02]"
                      >
                        Book Turnkey Concierge Desk <ArrowRight size={13} />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="border-t border-ink/10 bg-white p-4">
                <Btn to={goal.to} onClick={() => setOpen(false)} className="w-full">
                  Proceed to {goal.label} <ArrowRight size={16} />
                </Btn>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
