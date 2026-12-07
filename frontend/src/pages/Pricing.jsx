import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import {
  Check,
  Clock,
  PhoneCall,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  HelpCircle,
  Zap,
} from "lucide-react";
import { Accordion, Badge, Btn, Eyebrow, Page, Reveal, Tabs } from "@/components/ui/kit";
import { useConcierge } from "@/components/ui/ConciergeModal";
import { diyVsConcierge, diyVsCrossBorder, pricingFaq } from "@/data/plans";
import { getPlans } from "@/services";
import { cn } from "@/lib/fmt";

function PlanCard({ p, annual }) {
  const openConcierge = useConcierge();
  const useAlt = annual && p.alt;
  const price = useAlt ? p.alt : p;

  const handleCta = () => {
    if (p.isConcierge) {
      openConcierge({ type: p.conciergeType, note: `Inquiry regarding ${p.name}` });
      return;
    }
  };

  return (
    <article
      className={cn(
        "relative flex flex-col justify-between rounded-3xl border bg-white p-7 transition-[transform,border-color,box-shadow] duration-200 shadow-sm hover:shadow-md",
        p.mostPopular
          ? "border-[#0066FF] ring-2 ring-[#0066FF]/20"
          : "border-ink/10 hover:border-ink/20"
      )}
      data-testid={`plan-${p.id}`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          {p.badge && (
            <span
              className={cn(
                "rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider",
                p.mostPopular
                  ? "bg-[#0066FF] text-white"
                  : "bg-[#F2F7FF] text-[#0066FF]"
              )}
            >
              {p.badge}
            </span>
          )}
          {p.sla && (
            <span className="flex items-center gap-1 text-xs font-semibold text-[#0E471E]">
              <Clock size={13} /> {p.sla}
            </span>
          )}
        </div>

        <h3 className="mt-4 font-display text-2xl font-bold text-ink">{p.name}</h3>

        <div className="mt-4 flex items-baseline gap-2">
          <span className="font-mono text-3xl font-bold text-ink sm:text-4xl">
            {price.priceLabel}
          </span>
          <span className="text-xs font-medium text-ink3">{price.period}</span>
        </div>

        <ul className="mt-6 space-y-3 text-[14px] text-ink2">
          {p.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#EBF7EE] text-[#0E471E]">
                <Check size={13} />
              </span>
              <span className="leading-snug">{f}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 border-t border-ink/10 pt-6">
        {p.to ? (
          <Btn to={p.to} className="w-full text-center" variant={p.mostPopular ? "primary" : "ghost"} data-testid={`cta-${p.id}`}>
            {p.cta} <ArrowRight size={15} />
          </Btn>
        ) : (
          <Btn
            onClick={handleCta}
            className="w-full text-center"
            variant={p.mostPopular ? "primary" : "ghost"}
            data-testid={`cta-${p.id}`}
          >
            {p.cta} <ArrowRight size={15} />
          </Btn>
        )}
      </div>
    </article>
  );
}

function DiyVsTurnkeySection({ audience }) {
  const openConcierge = useConcierge();
  const rows = audience === "crossborder" ? diyVsCrossBorder : diyVsConcierge;
  const targetType = audience === "crossborder" ? "ecb" : "retail";

  return (
    <section className="section bg-[#F2F7FF]/60 border-y border-ink/10" data-testid="diy-comparison-shelf">
      <div className="container-x">
        <div className="max-w-3xl">
          <Eyebrow>The Economics of Simplicity</Eyebrow>
          <h2 className="display mt-3 text-3xl font-bold text-ink sm:text-4xl">
            Why Borrowers &amp; Corporates Pay for RinKram Turnkey
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink2">
            Independent DIY borrowing means 40+ relentless spam calls, weeks waiting on bank staff, and high rejection rates over clerical errors. RinKram's Turnkey Concierge replaces chaos with a dedicated senior underwriter, masked privacy, and guaranteed SLAs.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto rounded-3xl border border-ink/15 bg-white shadow-sm" data-lenis-prevent>
          <table className="w-full min-w-[36rem] text-left border-collapse">
            <thead>
              <tr className="border-b border-ink/10 bg-[#F7F8FA]">
                <th className="p-5 text-sm font-bold uppercase tracking-wider text-ink3 w-1/4">Evaluation Metric</th>
                <th className="p-5 text-sm font-bold uppercase tracking-wider text-[#A32222] w-3/8">
                  <div className="flex items-center gap-1.5">
                    <ShieldAlert size={16} /> DIY / Standard Broker Route
                  </div>
                </th>
                <th className="p-5 text-sm font-bold uppercase tracking-wider text-[#0066FF] w-3/8 bg-[#F2F7FF]/80">
                  <div className="flex items-center gap-1.5">
                    <Sparkles size={16} /> RinKram Turnkey Concierge Desk
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10 text-sm">
              {rows.map((r) => (
                <tr key={r.metric} className={cn("transition-colors hover:bg-ink/5", r.highlight && "bg-ink/[0.01]")}>
                  <td className="p-5 font-semibold text-ink">{r.metric}</td>
                  <td className="p-5 text-ink2 line-through decoration-[#A32222]/40">
                    {r.diy}
                  </td>
                  <td className="p-5 font-semibold text-[#0E471E] bg-[#F2F7FF]/40">
                    <div className="flex items-start gap-2">
                      <Check size={16} className="mt-0.5 shrink-0 text-[#0E471E]" />
                      <span>{r.concierge || r.turnkey}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#BFD9FF] bg-white p-6 shadow-sm">
          <div>
            <h4 className="font-display text-lg font-bold text-ink">Ready to bypass the paperwork headache?</h4>
            <p className="mt-1 text-sm text-ink2">
              Book a dedicated underwriter or regulatory officer. Single masked contact, 15-minute response SLA.
            </p>
          </div>
          <Btn onClick={() => openConcierge({ type: targetType })}>
            Book Concierge Desk Now <ArrowRight size={16} />
          </Btn>
        </div>
      </div>
    </section>
  );
}

export function Pricing() {
  const loc = useLocation();
  const HASH = { "#borrowers": "borrower", "#crossborder": "crossborder", "#partners": "dsa" };
  const [aud, setAud] = useState(HASH[loc.hash] || "borrower");
  const [annual, setAnnual] = useState(false);

  useEffect(() => {
    const a = HASH[loc.hash] || new URLSearchParams(loc.search).get("aud");
    if (a) {
      setAud(a);
      setTimeout(() => {
        document.querySelector('[data-testid="plan-grid"]')?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 400);
    }
  }, [loc.hash, loc.search]); // eslint-disable-line

  const plansList = getPlans(aud);
  const showToggle = aud === "dsa";

  return (
    <Page
      title="Pricing & Turnkey Concierge Desks"
      desc="Transparent ranks are 100% free. Paid Turnkey Concierge Desks for borrowers and corporates who value speed, privacy, and simplicity."
    >
      {/* Header Wash */}
      <section className="wash pt-36 pb-16 lg:pt-44">
        <div className="container-x">
          <Eyebrow>Transparent Economics · Zero Hidden Spreads</Eyebrow>
          <h1 className="display mt-4 max-w-4xl text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Comparison is free.<br />
            You only pay for <span className="text-[#0066FF]">turnkey simplicity</span>.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink2">
            Anyone can explore official bank tariffs, model loans, and view unbiased ranks at zero cost. When you want an assigned underwriter to eliminate 40 telemarketing calls, assemble your credit docket, and guarantee a 48-hour sanction, hire our Turnkey Concierge Desk.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFD9FF] bg-white px-3.5 py-1 text-xs font-semibold text-ink shadow-sm">
              <ShieldCheck size={14} className="text-[#0E471E]" /> Unbiased Ranks Never Sold
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFD9FF] bg-white px-3.5 py-1 text-xs font-semibold text-ink shadow-sm">
              <PhoneCall size={14} className="text-[#0066FF]" /> 100% Masked Identity &amp; Zero Spam
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFD9FF] bg-white px-3.5 py-1 text-xs font-semibold text-ink shadow-sm">
              <Zap size={14} className="text-[#0066FF]" /> 100% Money-Back SLA Guarantee
            </span>
          </div>
        </div>
      </section>

      {/* Tabs & Plan Cards */}
      <section className="container-x py-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Tabs
            label="Pricing Track"
            value={aud}
            onChange={(v) => setAud(v)}
            tabs={[
              ["borrower", "Retail & MSME Loans"],
              ["crossborder", "Cross-Border (ECB / FDI / Offshore)"],
              ["dsa", "DSAs, Brokers & Lenders"],
            ]}
          />
          {showToggle && (
            <div className="flex items-center gap-3" role="group" aria-label="Billing period">
              <span className={cn("text-sm font-semibold", !annual ? "text-[#0066FF]" : "text-ink3")}>
                Monthly
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={annual}
                aria-label="Annual billing toggle"
                onClick={() => setAnnual(!annual)}
                className="relative h-8 w-14 rounded-full border border-[#BFD9FF] bg-white p-1 transition-colors"
              >
                <span
                  className={cn(
                    "block h-6 w-6 rounded-full bg-[#0066FF] transition-[transform,border-color,box-shadow]",
                    annual ? "translate-x-6" : "translate-x-0"
                  )}
                />
              </button>
              <span className={cn("text-sm font-semibold", annual ? "text-[#0066FF]" : "text-ink3")}>
                Annual (Save 17%)
              </span>
            </div>
          )}
        </div>

        <div
          className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          data-testid="plan-grid"
        >
          {plansList.map((p) => (
            <PlanCard key={p.id} p={p} annual={annual} />
          ))}
        </div>
      </section>

      {/* DIY vs Turnkey Matrix */}
      <DiyVsTurnkeySection audience={aud} />

      {/* FAQ & Transparency */}
      <section className="container-x grid gap-12 py-16 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <Eyebrow>Frequently Asked Questions</Eyebrow>
          <h2 className="display mt-3 text-3xl font-bold text-ink">
            Everything you need to know about our pricing.
          </h2>
          <Accordion className="mt-8" items={pricingFaq} testid="pricing-faq" />
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-ink/15 bg-white p-7 shadow-sm">
            <span className="inline-block rounded-full bg-[#EBF7EE] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0E471E]">
              Zero Spam Commitment
            </span>
            <h3 className="mt-3 font-display text-xl font-bold text-ink">
              Why we will never sell your phone number
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink2">
              Traditional comparison engines make money by selling your lead to 40 brokers who harass you with robocalls. RinKram's architecture generates a virtual masked number. Only when an underwriter pre-approves your file is a direct, consented connection created.
            </p>
            <div className="mt-5 border-t border-ink/10 pt-4">
              <Link to="/trust" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066FF] hover:underline">
                Read our Privacy Charter <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-ink/15 bg-[#0F172A] p-7 text-white shadow-sm">
            <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#9EFFDC]">
              Institutional Independence
            </span>
            <h3 className="mt-3 font-display text-xl font-bold text-white">
              The algorithm is neutral. Nobody buys rank.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/80">
              Banks and NBFCs cannot pay to appear higher in search ranks or get featured badges. Listing subscriptions grant lenders compliance data and file streaming APIs, but will never manipulate credit matching algorithms.
            </p>
            <div className="mt-5 border-t border-white/10 pt-4">
              <Link to="/how-it-works" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9EFFDC] hover:underline">
                How our matching engine works <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Page>
  );
}

export default Pricing;
