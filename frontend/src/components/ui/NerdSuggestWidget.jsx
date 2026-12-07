import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  Car,
  CheckCircle2,
  Compass,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { getLender, getProducts, TYPE_LABEL } from "@/services";

const GOALS = [
  { id: "personal", label: "Personal or Debt Consolidation", icon: Wallet, desc: "Compare transparent APRs across banks and NBFCs" },
  { id: "home", label: "Home Loan or Loan Against Property", icon: Building2, desc: "Repo-linked housing and secured property credit" },
  { id: "business", label: "Business / MSME or Trade Finance", icon: Compass, desc: "Working capital, GST, CGTMSE, LC & TReDS" },
  { id: "vehicle", label: "Car & Bike Leasing or Auto Loan", icon: Car, desc: "2–5 year lease, OEM subscription, or local finance" },
  { id: "experts", label: "Hire a CA, CPA, or Verified DSA", icon: Users, desc: "Tax advisory, FEMA/ECB structuring, and file routing" },
];

const PRIORITIES = [
  { id: "apr", label: "Lowest all-in APR & fees", desc: "Minimize total borrowing cost" },
  { id: "speed", label: "Fastest digital approval", desc: "Pre-approved or 24–48h turnaround" },
  { id: "flex", label: "Zero down payment / flexible exit", desc: "Subscriptions, zero foreclosure, or low lock-in" },
];

const PROFILES = [
  { id: "salaried", label: "Salaried professional", desc: "Fixed monthly income & Form 16" },
  { id: "business", label: "Business owner / MSME", desc: "GST returns, ITR, or corporate balance sheet" },
  { id: "global", label: "NRI / Global / Cross-border", desc: "ECB, FDI, or multi-currency requirements" },
];

export function NerdMatchBanner({
  title = "Find the right financial option for you",
  description = "Whether you want a lower APR, a 2–5 year vehicle lease, or a verified CA/DSA advisor, answer three quick questions to narrow your best matches.",
  buttonLabel = "Get started",
  defaultGoal = "personal",
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        className="my-8 flex flex-col justify-between gap-5 rounded-lg border border-[#D8D9DA] bg-white p-6 md:flex-row md:items-center"
        data-testid="nerd-match-banner"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB]">
            <Compass size={22} strokeWidth={1.75} />
          </div>
          <div>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">{title}</h3>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#475569]">{description}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-[4px] bg-[#2563EB] px-6 text-sm font-bold text-white transition-colors hover:bg-[#1D4ED8]"
          data-testid="nerd-match-start"
        >
          {buttonLabel} <ArrowRight size={15} />
        </button>
      </div>

      {open && <NerdSmartSuggestModal defaultGoal={defaultGoal} onClose={() => setOpen(false)} />}
    </>
  );
}

export function NerdSmartSuggestModal({ defaultGoal = "personal", onClose }) {
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState(defaultGoal);
  const [profile, setProfile] = useState("salaried");
  const [priority, setPriority] = useState("apr");

  const recommendations = useMemo(() => {
    if (goal === "experts") {
      return [
        {
          title: "Verified CA & Tax Advisory Desk",
          sub: "ITR, GST, CMA & Capital Structuring",
          metric: "3-Slot Time-Locked File Access",
          to: "/experts",
          cta: "Browse CA / CPA Marketplace",
        },
        {
          title: "FEMA & Cross-Border ECB Specialists",
          sub: "Form FC-GPR, LRS & GIFT IFSC",
          metric: "48h Turnkey Review",
          to: "/experts",
          cta: "Connect with FEMA Expert",
        },
        {
          title: "Deal Room Direct Chat",
          sub: "Masked communication before sharing contact",
          metric: "Zero Spam Guarantee",
          to: "/messages",
          cta: "Open Deal Room",
        },
      ];
    }

    if (goal === "vehicle") {
      return [
        {
          title: "2–5 Year Depreciation Car Lease",
          sub: "ORIX, Quiklyz & Ayvens multi-brand fleets",
          metric: "Save up to 25–30% monthly outflow",
          to: "/vehicle-leasing",
          cta: "Explore Leasing & Bikes",
        },
        {
          title: "Zero-Down-Payment OEM Subscriptions",
          sub: "Maruti Subscribe, Kia Lease, Toyota KINTO & MG",
          metric: "Insurance & maintenance bundled",
          to: "/vehicle-leasing",
          cta: "Compare OEM Programs",
        },
        {
          title: "Regulated Bank & Local Auto/Bike Loans",
          sub: "SBI, HDFC, ICICI, Kotak & Bajaj Finance",
          metric: "From 9.00% p.a. · Full ownership",
          to: "/loans/vehicle",
          cta: "Compare Auto Loans",
        },
      ];
    }

    const mappedType = ["personal", "home", "business"].includes(goal) ? goal : "personal";
    const list = getProducts({ type: mappedType })
      .slice()
      .sort((a, b) =>
        priority === "apr"
          ? a.aprMinPct - b.aprMinPct
          : getLender(a.lenderId).publicRank - getLender(b.lenderId).publicRank
      )
      .slice(0, 3);

    return list.map((p) => {
      const l = getLender(p.lenderId);
      return {
        title: `${l.short} — ${p.name}`,
        sub: `${TYPE_LABEL[p.type]} · ${p.tenureMonths[0]}–${p.tenureMonths[1]} months`,
        metric: `${p.aprMinPct.toFixed(2)}%–${p.aprMaxPct.toFixed(2)}% Est. APR`,
        to: `/products/${p.slug}`,
        cta: "View KFS Terms",
      };
    });
  }, [goal, priority]);

  const pct = step === 1 ? 33 : step === 2 ? 66 : 100;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="RinKram Smart Match"
    >
      <div className="relative w-full max-w-[560px] overflow-hidden rounded-lg border border-[#D8D9DA] bg-white shadow-2xl">
        {/* Top Progress Bar (NerdWallet CardFinder style) */}
        <div className="h-1.5 w-full bg-[#E2E8F0]">
          <div
            className="h-full bg-[#2563EB] transition-[width] duration-200"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="flex items-center justify-between border-b border-[#E5E7EB] px-6 py-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#2563EB]">
            <Sparkles size={14} />
            <span>RinKram Smart Match · Step {step} of 3</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close matcher"
            className="grid h-8 w-8 place-items-center rounded-md text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-6">
          {step === 1 && (
            <div>
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                What kind of financial solution are you looking for?
              </h2>
              <div className="mt-4 space-y-2.5">
                {GOALS.map((g) => {
                  const Icon = g.icon;
                  const active = goal === g.id;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => {
                        setGoal(g.id);
                        setStep(2);
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg border p-3.5 text-left transition-colors ${
                        active
                          ? "border-[#2563EB] bg-[#EFF6FF]"
                          : "border-[#D8D9DA] bg-white hover:border-[#2563EB]/60"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#F8FAFC] text-[#2563EB] border border-[#E2E8F0]">
                          <Icon size={17} />
                        </span>
                        <div>
                          <p className="text-sm font-bold text-[#0F172A]">{g.label}</p>
                          <p className="text-xs text-[#64748B]">{g.desc}</p>
                        </div>
                      </div>
                      <ArrowRight size={15} className="shrink-0 text-[#64748B]" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                Which profile describes you best?
              </h2>
              <div className="mt-4 space-y-2.5">
                {PROFILES.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setProfile(p.id);
                      setStep(3);
                    }}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg border p-3.5 text-left transition-colors ${
                      profile === p.id
                        ? "border-[#2563EB] bg-[#EFF6FF]"
                        : "border-[#D8D9DA] bg-white hover:border-[#2563EB]/60"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-bold text-[#0F172A]">{p.label}</p>
                      <p className="text-xs text-[#64748B]">{p.desc}</p>
                    </div>
                    <ArrowRight size={15} className="shrink-0 text-[#64748B]" />
                  </button>
                ))}
              </div>
              <div className="mt-5">
                <p className="text-xs font-semibold text-[#475569] mb-2">Priority</p>
                <div className="flex flex-wrap gap-2">
                  {PRIORITIES.map((pr) => (
                    <button
                      key={pr.id}
                      type="button"
                      onClick={() => setPriority(pr.id)}
                      className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        priority === pr.id
                          ? "border-[#2563EB] bg-[#2563EB] text-white"
                          : "border-[#D8D9DA] bg-white text-[#334155] hover:border-[#2563EB]"
                      }`}
                    >
                      {pr.label}
                    </button>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="mt-4 text-xs font-semibold text-[#2563EB] hover:underline"
              >
                Back to step 1
              </button>
            </div>
          )}

          {step === 3 && (
            <div>
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-[#0F172A]">
                  Your top RinKram matches
                </h2>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-semibold text-[#2563EB] hover:underline"
                >
                  Start over
                </button>
              </div>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-[#475569]">
                <ShieldCheck size={14} className="text-[#2563EB]" />
                Checking matches is free and won&apos;t impact your credit score.
              </p>

              <div className="mt-4 divide-y divide-[#E5E7EB] rounded-lg border border-[#D8D9DA]">
                {recommendations.map((rec) => (
                  <div key={rec.title} className="flex items-center justify-between gap-3 p-4">
                    <div>
                      <p className="text-sm font-bold text-[#0F172A]">{rec.title}</p>
                      <p className="text-xs text-[#64748B]">{rec.sub}</p>
                      <p className="mono mt-1 text-xs font-semibold text-[#2563EB]">{rec.metric}</p>
                    </div>
                    <Link
                      to={rec.to}
                      onClick={onClose}
                      className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[4px] bg-[#2563EB] px-3.5 text-xs font-bold text-white transition-colors hover:bg-[#1D4ED8]"
                    >
                      {rec.cta} <ArrowRight size={13} />
                    </Link>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between rounded-lg bg-[#F8FAFC] px-3.5 py-2.5 text-xs text-[#475569]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#2563EB]" />
                  Neutral marketplace · Zero direct loan processing
                </span>
                <Link
                  to="/experts"
                  onClick={onClose}
                  className="font-semibold text-[#2563EB] hover:underline"
                >
                  Ask a CA / DSA
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
