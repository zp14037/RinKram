import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Globe2, Lock, ShieldCheck, Sparkles, UserCheck } from "lucide-react";
import { useReducedMotion } from "@/store";
import { cn } from "@/lib/fmt";

const ORBIT_CURRENCIES = [
  { sym: "₹", code: "INR" },
  { sym: "$", code: "USD" },
  { sym: "€", code: "EUR" },
  { sym: "£", code: "GBP" },
  { sym: "S$", code: "SGD" },
  { sym: "د.إ", code: "AED" },
  { sym: "¥", code: "JPY" },
  { sym: "HK$", code: "HKD" },
];

const SCENARIOS = [
  {
    id: "national",
    tab: "National Loan",
    leftRole: "Borrower",
    leftSub: "1x KYC & ITR",
    leftColor: "from-[#3B82F6] to-[#1D4ED8]",
    centerLabel: "Masked Vault",
    centerSub: "0 Repeat CIBIL Hits",
    rightRole: "Bank / NBFC",
    rightSub: "48h Sanction",
    rightColor: "from-[#0F172A] to-[#334155]",
    packet: "Encrypted Docket",
    outcome: "Zero spam calls · Real number hidden until consent",
  },
  {
    id: "ecb",
    tab: "ECB Foreign Debt",
    leftRole: "Corporate",
    leftSub: "Board Res + Capex",
    leftColor: "from-[#2563EB] to-[#1E40AF]",
    centerLabel: "RBI 2026 Rail",
    centerSub: "AD-I & LRN Filing",
    rightRole: "Offshore Bank",
    rightSub: "GIFT IFSC / SG",
    rightColor: "from-[#0F172A] to-[#1E3A8A]",
    packet: "Form ECB + Hedging",
    outcome: "Up to $1B or 300% Net Worth · Market-driven pricing",
  },
  {
    id: "fdi",
    tab: "FDI & Formation",
    leftRole: "Global Investor",
    leftSub: "Term Sheet + Remit",
    leftColor: "from-[#0EA5E9] to-[#2563EB]",
    centerLabel: "FIRMS & Entity",
    centerSub: "FC-GPR + Valuation",
    rightRole: "HoldCo / OpCo",
    rightSub: "DE / SG / Dubai",
    rightColor: "from-[#0F172A] to-[#334155]",
    packet: "FIRC + Equity Shares",
    outcome: "Turnkey incorporation + remote Mercury/Airwallex banking",
  },
];

function CharacterAvatar({ type, gradient }) {
  return (
    <div
      className={cn(
        "relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg ring-2 ring-white/25",
        gradient
      )}
    >
      {type === "left" ? (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none" aria-hidden="true">
          <circle cx="18" cy="12" r="5.5" fill="currentColor" fillOpacity="0.95" />
          <path
            d="M8 29c0-5.2 4.5-9 10-9s10 3.8 10 9"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <Building2 size={22} className="text-white" />
      )}
      <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-white text-[#2563EB] shadow">
        <UserCheck size={10} />
      </span>
    </div>
  );
}

export function HeroInfographic() {
  const rm = useReducedMotion();
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (rm) return;
    const t = setInterval(() => setIdx((p) => (p + 1) % SCENARIOS.length), 3600);
    return () => clearInterval(t);
  }, [rm]);

  const sc = SCENARIOS[idx];

  return (
    <div
      className="relative mx-auto flex min-h-[520px] w-full max-w-[660px] items-center justify-center py-12"
      data-testid="hero-infographic"
    >
      {/* Large Architectural Orbital Ring-Ball Halo Wrapping AROUND the Value Engine */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {/* Ambient Radial Glow */}
        <div className="h-[460px] w-[460px] rounded-full bg-[#2563EB]/20 blur-3xl sm:h-[580px] sm:w-[580px]" />

        {/* Outer Visible Ring */}
        <div
          className="absolute h-[420px] w-[420px] rounded-full border border-[#60A5FA]/30 sm:h-[540px] sm:w-[540px]"
          style={{ transform: "rotateX(22deg) rotateZ(-12deg)" }}
        />

        {/* Inner Visible Ring */}
        <div className="absolute h-[360px] w-[360px] rounded-full border border-white/15 sm:h-[470px] sm:w-[470px]" />

        {/* Currency Pills Orbiting OUTSIDE the Rings (no border on this outer orbit) */}
        <motion.div
          animate={rm ? undefined : { rotate: 360 }}
          transition={rm ? undefined : { duration: 38, repeat: Infinity, ease: "linear" }}
          className="absolute h-[490px] w-[490px] sm:h-[640px] sm:w-[640px]"
        >
          {ORBIT_CURRENCIES.map((c, i) => {
            const angle = (i / ORBIT_CURRENCIES.length) * Math.PI * 2;
            const x = 50 + 49 * Math.cos(angle);
            const y = 50 + 49 * Math.sin(angle);
            return (
              <div
                key={c.code}
                style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
                className="absolute"
              >
                <motion.div
                  animate={rm ? undefined : { rotate: -360 }}
                  transition={rm ? undefined : { duration: 38, repeat: Infinity, ease: "linear" }}
                  className="flex items-center gap-1.5 rounded-full border border-white/25 bg-[#0F172A]/90 px-3 py-1.5 text-[11px] font-bold text-white shadow-xl backdrop-blur-md"
                >
                  <span className="mono text-[#93C5FD]">{c.sym}</span>
                  <span className="tracking-wider text-white/95">{c.code}</span>
                </motion.div>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Centerpiece: Interactive Character-Driven Value Engine */}
      <div className="relative z-10 w-full max-w-[440px] rounded-2xl border border-white/20 bg-white/95 p-5 text-[#0F172A] shadow-[0_24px_60px_rgba(15,23,42,0.45)] backdrop-blur-xl sm:p-6">
        {/* Top Bar + Interactive Scenario Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3.5">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2563EB] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
            </span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F172A]">
              RinKram Value Engine
            </span>
          </div>

          <div className="flex gap-1 rounded-lg bg-[#F1F5F9] p-1">
            {SCENARIOS.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIdx(i)}
                className={cn(
                  "rounded-md px-2 py-1 text-[10px] font-bold transition-all",
                  i === idx
                    ? "bg-[#2563EB] text-white shadow-sm"
                    : "text-[#475569] hover:text-[#0F172A]"
                )}
              >
                {s.tab}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Character Flow Stage */}
        <div className="mt-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
            {/* Left Character: Applicant / Founder / Investor */}
            <div className="flex flex-col items-center text-center">
              <CharacterAvatar type="left" gradient={sc.leftColor} />
              <p className="mt-2 text-xs font-bold text-[#0F172A]">{sc.leftRole}</p>
              <p className="text-[10px] font-medium text-[#64748B]">{sc.leftSub}</p>
            </div>

            {/* Center Animated Beam + RinKram Router */}
            <div className="flex flex-col items-center px-1">
              <span className="mb-1.5 rounded-full bg-[#EFF6FF] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#2563EB] border border-[#BFDBFE]">
                {sc.packet}
              </span>

              <div className="relative flex w-28 items-center justify-center sm:w-32">
                <div className="h-[2px] w-full bg-[#CBD5E1]" />
                {!rm && (
                  <motion.div
                    key={sc.id}
                    initial={{ x: -46, opacity: 0 }}
                    animate={{ x: 46, opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute h-2 w-5 rounded-full bg-[#2563EB] shadow-[0_0_10px_#2563EB]"
                  />
                )}
                <div className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#2563EB] bg-white text-[#2563EB] shadow">
                  <Lock size={14} />
                </div>
              </div>

              <p className="mt-1.5 text-[11px] font-bold text-[#0F172A]">{sc.centerLabel}</p>
              <p className="text-[10px] text-[#64748B]">{sc.centerSub}</p>
            </div>

            {/* Right Character: Institution / Offshore Desk */}
            <div className="flex flex-col items-center text-center">
              <CharacterAvatar type="right" gradient={sc.rightColor} />
              <p className="mt-2 text-xs font-bold text-[#0F172A]">{sc.rightRole}</p>
              <p className="text-[10px] font-medium text-[#64748B]">{sc.rightSub}</p>
            </div>
          </div>
        </div>

        {/* Live Outcome Strip */}
        <div className="mt-4 flex items-center justify-between gap-2 rounded-lg bg-[#0F172A] px-3.5 py-2.5 text-white">
          <div className="flex items-center gap-2 text-[11px] font-medium text-white/90">
            <ShieldCheck size={15} className="shrink-0 text-[#60A5FA]" />
            <span>{sc.outcome}</span>
          </div>
          <ArrowRight size={13} className="shrink-0 text-[#60A5FA]" />
        </div>

        {/* Bottom Modern Metrics */}
        <div className="mt-3.5 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-lg border border-[#E2E8F0] bg-white p-2">
            <Globe2 size={13} className="mx-auto text-[#2563EB]" />
            <p className="mt-1 text-[11px] font-bold text-[#0F172A]">20+ Hubs</p>
            <p className="text-[10px] text-[#64748B]">National &amp; Global</p>
          </div>
          <div className="rounded-lg border border-[#E2E8F0] bg-white p-2">
            <Sparkles size={13} className="mx-auto text-[#2563EB]" />
            <p className="mt-1 text-[11px] font-bold text-[#0F172A]">13 Classes</p>
            <p className="text-[10px] text-[#64748B]">Debt, Equity &amp; Trade</p>
          </div>
          <div className="rounded-lg border border-[#E2E8F0] bg-white p-2">
            <Lock size={13} className="mx-auto text-[#2563EB]" />
            <p className="mt-1 text-[11px] font-bold text-[#0F172A]">1x Vault</p>
            <p className="text-[10px] text-[#64748B]">Zero Spam Calls</p>
          </div>
        </div>
      </div>
    </div>
  );
}
