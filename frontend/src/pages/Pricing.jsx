import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Check } from "lucide-react";
import { Accordion, Badge, Btn, Eyebrow, Page, Reveal, Tabs, Tick, Modal } from "@/components/ui/kit";
import { useWaitlist } from "@/components/ui/Waitlist";
import { cibilAnchor, comparison, pricingFaq } from "@/data/plans";
import { getPlans } from "@/services";
import { LEGAL_REVIEW } from "@/data/constants";
import { cn } from "@/lib/fmt";

function PlanCard({ p, annual }) {
  const wl = useWaitlist();
  const useAlt = annual && p.alt;
  const price = useAlt ? p.alt : p;
  const click = () => {
    if (p.to) return;
    wl({ role: p.audience === "dsa" ? "dsa" : p.audience === "lender" ? "lender" : "borrower", topic: p.name, title: p.name, note: p.legalReview ? "Credit Readiness Coach — subject to legal review. Not required to see ranks or to apply." : "Estimate only. This is a waitlist, not a checkout." });
  };
  return (
    <article className={cn("card-flat relative flex flex-col p-6", p.mostPopular && "!border-gold/60")} data-testid={`plan-${p.id}`}>
      <div className="flex flex-wrap gap-2">{p.mostPopular && <Badge>Most popular</Badge>}{p.legalReview && <Badge tone="warn">Subject to legal review</Badge>}{p.optional && <Badge tone="mute">Optional</Badge>}</div>
      <h3 className="mt-3 font-display text-2xl">{p.name}</h3>
      <p className="mono mt-4 text-[1.55rem] text-v600">{price.priceLabel}</p>
      <p className="text-sm text-ink3">{price.period}</p>
      {p.quarter && !annual && <p className="mt-1 text-sm text-ink2">{p.quarter}</p>}
      {useAlt && p.id === "dsa-growth" && <p className="mt-1 text-sm text-ink3">Annual = 12 × monthly estimate; no discount is assumed.</p>}
      <p className="mt-2 text-sm text-warn">Estimate. Not a live tariff. GST extra unless stated.</p>
      <ul className="mt-5 flex-1 space-y-2.5 text-[15px] text-ink2">{p.features.map((f) => <li key={f} className="flex gap-2.5"><Check size={16} className="mt-1 shrink-0 text-ok" />{f}</li>)}</ul>
      {p.note && <p className="mt-4 rounded-lg border border-warn/30 bg-warn/5 p-3 text-[14px] text-warn">{p.note}</p>}
      <div className="mt-6">{p.to ? <Btn to={p.to} className="w-full" data-testid={`cta-${p.id}`}>{p.cta}</Btn> : <Btn className="w-full" variant={p.mostPopular ? "primary" : "ghost"} onClick={click} data-testid={`cta-${p.id}`}>{p.cta}</Btn>}</div>
    </article>
  );
}

export function Pricing() {
  const loc = useLocation();
  const HASH = { "#borrowers": "borrower", "#partners": "dsa", "#lenders": "lender" };
  const [aud, setAud] = useState(HASH[loc.hash] || "borrower");
  useEffect(() => {
    const a = HASH[loc.hash] || new URLSearchParams(loc.search).get("aud");
    if (a) { setAud(a); setTimeout(() => document.querySelector('[data-testid="plan-grid"]')?.scrollIntoView({ behavior: "smooth", block: "center" }), 400); }
  }, [loc.hash, loc.search]); // eslint-disable-line
  const [annual, setAnnual] = useState(false);
  const [open, setOpen] = useState(false);
  const cmp = comparison[aud];
  const showToggle = aud !== "lender";
  return (
    <Page title="Pricing" desc="RinKram pricing estimates by audience. Core borrower tools stay free. Not a live tariff.">
      <section className="wash pt-32 pb-12 lg:pt-40"><div className="container-x"><Eyebrow>Pricing · estimates only</Eyebrow><h1 className="display mt-4 max-w-4xl">The core stays free. Nobody buys rank.</h1><p className="mt-5 max-w-2xl text-lg text-ink2">Fees payable to a lending service provider are paid by the regulated entity, never collected from the borrower. Every figure below is a planning estimate, not a live tariff.</p></div></section>
      <section className="container-x py-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Tabs label="Audience" value={aud} onChange={(v) => { setAud(v); }} tabs={[["borrower", "Borrowers"], ["dsa", "DSAs & brokers"], ["lender", "Lenders"]]} />
          {showToggle && <div className="flex items-center gap-3" role="group" aria-label="Billing period"><span className={cn("text-sm", !annual && "text-v500")}>Monthly</span>
            <button type="button" role="switch" aria-checked={annual} aria-label="Annual billing" data-testid="billing-toggle" onClick={() => setAnnual(!annual)} className="relative h-8 w-14 rounded-full border border-gold/40 bg-navy"><span className={cn("absolute top-1 h-6 w-6 rounded-full bg-gold transition-all", annual ? "left-7" : "left-1")} /></button>
            <span className={cn("text-sm", annual && "text-v500")}>Annual</span></div>}
        </div>
        <div className={cn("mt-8 grid gap-5", aud === "lender" || aud === "dsa" ? "lg:grid-cols-3" : "md:grid-cols-2")} data-testid="plan-grid">{getPlans(aud).map((p) => <PlanCard key={p.id} p={p} annual={annual} />)}</div>
        {aud === "borrower" && <p className="mt-4 text-sm text-ink3">Founder note: the recommended default is core loan tools free, coach optional. A different packaging may be chosen later. {LEGAL_REVIEW}</p>}
        {aud === "lender" && <p className="mt-4 text-sm text-ink3">Phase-0 design partners are listed free. Success fees are a contract note paid by the regulated entity.</p>}
      </section>
      <section className="container-x pb-12">
        <h2 className="h1">Compare</h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-ink/10" data-lenis-prevent>
          <table className="w-full min-w-[32rem] text-left" data-testid="comparison-table">
            <thead className="bg-panel2"><tr><th className="p-4 text-sm text-ink3">Feature</th>{cmp.cols.map((c) => <th key={c} className="p-4 font-display text-lg">{c}</th>)}</tr></thead>
            <tbody>{cmp.rows.map(([f, ...v]) => <tr key={f} className="border-t border-ink/10"><th className="p-4 text-[15px] font-medium text-ink2">{f}</th>{v.map((x, i) => <td key={i} className="p-4">{typeof x === "boolean" ? <Tick on={x} /> : <span className="mono text-sm">{x}</span>}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>
      <section className="container-x grid gap-10 pb-20 lg:grid-cols-[1.2fr_1fr]">
        <div><h2 className="h1">Pricing FAQ</h2><Accordion className="mt-5" items={pricingFaq} testid="pricing-faq" />
          <p className="mt-4 text-sm text-warn" data-testid="legal-review-note">Credit Readiness Coach: {LEGAL_REVIEW}</p></div>
        <div className="space-y-5">
          <div className="card-flat p-6"><p className="eyebrow">Cross-sell, gently</p><p className="mt-3 text-ink2">Partners looking for anonymised search: see the RinDex starter estimate.</p><div className="mt-4 flex flex-wrap gap-2"><Btn to="/rindex" variant="ghost" size="sm">RinDex</Btn><Btn to="/brokers" variant="ghost" size="sm">Brokers & DSAs</Btn><Btn variant="ghost" size="sm" onClick={() => setOpen(true)} data-testid="why-free-btn">Why is it free?</Btn></div></div>
          <p className="text-sm leading-relaxed text-ink3">{cibilAnchor}</p>
        </div>
      </section>
      <Modal open={open} onOpenChange={setOpen} title="Why the core stays free" testid="why-free-modal"><p className="text-ink2">A list nobody can buy only works if the borrower is not the one paying for it. Personalised rank, one-form apply and masked contact are free in the recommended design.</p><Btn to="/demo/personalised-rank" className="mt-5 w-full" onClick={() => setOpen(false)}>Preview personalised rank</Btn></Modal>
    </Page>
  );
}
