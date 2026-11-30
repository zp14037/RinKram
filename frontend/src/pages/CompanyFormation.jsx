import React, { useState } from "react";
import { ArrowRight, Building, CheckCircle2, Globe, Layers, TrendingUp } from "lucide-react";
import { Badge, Btn, Disclaimer, Eyebrow, Modal, Page, Reveal, SectionHead } from "@/components/ui/kit";
import { BackBar } from "@/components/ui/BackBar";
import { useConcierge } from "@/components/ui/ConciergeModal";
import { COMPANY_JURISDICTIONS } from "@/data/international";
import { cn } from "@/lib/fmt";

const STRATEGIES = [
  {
    id: "fdi",
    icon: TrendingUp,
    title: "Equity / FDI-Led Formation",
    badge: "Venture & Growth",
    points: [
      "Raise foreign equity from private angels, family offices, or VC/PE funds.",
      "Zero mandatory interest outflow; investors share upside & governance.",
      "Requires FC-GPR filing (30 days), CA/Merchant Banker valuation, and cap-table structuring.",
    ],
    cta: { label: "Model FDI Dilution", to: "/calculators?tab=fdi" },
  },
  {
    id: "ecb",
    icon: Globe,
    title: "Loan / ECB-Led Formation",
    badge: "Non-Dilutive Debt",
    points: [
      "Preserve 100% founder equity while funding capex via foreign banks or GIFT IFSC IBUs.",
      "Subject to RBI Feb 2026 cap (higher of $1B or 300% net worth) and >=3yr MAMP.",
      "Requires AD Bank LRN registration and monthly ECB-2 compliance.",
    ],
    cta: { label: "Check 2026 ECB Headroom", to: "/calculators?tab=ecb" },
  },
  {
    id: "hybrid",
    icon: Layers,
    title: "Hybrid HoldCo + OpCo Structure",
    badge: "Global Scale",
    points: [
      "Incorporate an offshore HoldCo (Singapore, Dubai Freezone, GIFT IFSC, or Delaware) with an Indian OpCo.",
      "Enables multi-currency banking, global IP holding, and simultaneous FDI + ECB access.",
      "Must comply with ODI / FEMA Round-Tripping & transfer pricing norms.",
    ],
    cta: { label: "Read Structuring Guide", to: "/blog/strategic-company-formation-gift-ifsc-dubai-singapore" },
  },
];

export function CompanyFormation() {
  const [selectedJur, setSelectedJur] = useState(null);
  const [activeStrat, setActiveStrat] = useState("hybrid");
  const openConcierge = useConcierge();

  return (
    <Page
      title="Company Formation & Structuring"
      desc="Company opening sources across India, GIFT IFSC, UAE, Singapore, Hong Kong, UK, and US with investment vs loan strategy."
    >
      <section className="wash animate-wash relative pt-36 pb-14 lg:pt-44" data-testid="company-hero">
        <div className="container-x">
          <BackBar fallback="/" label="Back to Home" />
          <Eyebrow>Global Structuring · Company Opening Sources</Eyebrow>
          <h1 className="display mt-4 max-w-4xl font-serif font-medium">
            Open a company. <span className="italic text-[#0066FF]">Any jurisdiction.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-ink2">
            Click any jurisdiction to view the registering authority, step-by-step incorporation workflow, corporate banking
            partners, and tax/repatriation highlights.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Btn onClick={() => openConcierge({ type: "company" })}>Book Turnkey Formation ($699) <ArrowRight size={16} /></Btn>
            <Btn to="/ecb" variant="ghost">Explore ECB (Loans)</Btn>
            <Btn to="/fdi" variant="ghost">Explore FDI (Equity)</Btn>
            <Btn to="/blog/strategic-company-formation-gift-ifsc-dubai-singapore" variant="ghost">Read Formation Guide</Btn>
          </div>
        </div>
      </section>

      <section className="container-x py-14">
        <SectionHead
          eyebrow="10 Incorporation Hubs"
          title="Company opening sources & banking pathways."
          lead="Click any card to inspect registration steps, tax rules, and banking setup."
        />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-testid="jurisdictions-grid">
          {COMPANY_JURISDICTIONS.map((j, i) => (
            <Reveal key={j.name} delay={(i % 3) * 0.05}>
              <button
                type="button"
                onClick={() => setSelectedJur(j)}
                data-testid={`jur-card-${j.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                className="card-lux flex h-full w-full flex-col justify-between p-6 text-left"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl" aria-hidden>{j.flag}</span>
                      <h3 className="font-display text-xl text-ink">{j.name}</h3>
                    </div>
                    <Building size={16} className="text-[#0066FF]" />
                  </div>
                  <p className="mt-2 text-xs text-ink3">{j.authority}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {j.entities.map((e) => (
                      <span key={e} className="chip text-xs">{e}</span>
                    ))}
                  </div>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-3 text-sm">
                  <span className="text-ink3">Timeline: <strong className="text-ink">{j.timeline}</strong></span>
                  <span className="mono font-semibold text-[#0066FF]">{j.cost}</span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section bg-navy">
        <div className="container-x">
          <SectionHead
            eyebrow="Capital Strategy"
            title="Strategical company formation: Investment vs Loan vs Hybrid."
            lead="Select a strategy card to highlight its execution path."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {STRATEGIES.map((s, i) => {
              const Icon = s.icon;
              const selected = activeStrat === s.id;
              return (
                <Reveal key={s.title} delay={i * 0.08}>
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveStrat(s.id)}
                    onKeyDown={(e) => e.key === "Enter" && setActiveStrat(s.id)}
                    className={cn("card-lux flex h-full cursor-pointer flex-col justify-between p-6", selected && "!border-[#0066FF] ring-2 ring-[#0066FF]/20")}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="grid h-10 w-10 place-items-center rounded-full bg-navy text-[#0066FF]">
                          <Icon size={20} />
                        </span>
                        <Badge tone="ok">{s.badge}</Badge>
                      </div>
                      <h3 className="mt-4 font-display text-xl">{s.title}</h3>
                      <ul className="mt-4 space-y-2 text-sm text-ink2">
                        {s.points.map((p) => (
                          <li key={p} className="flex gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0066FF]" />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-6 pt-3">
                      <Btn to={s.cta.to} size="sm" variant={selected ? "primary" : "ghost"}>{s.cta.label} <ArrowRight size={14} /></Btn>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <Disclaimer className="mt-10" />
        </div>
      </section>

      <Modal open={!!selectedJur} onOpenChange={(o) => !o && setSelectedJur(null)} title={selectedJur ? `${selectedJur.flag} ${selectedJur.name}` : ""} testid="jurisdiction-modal">
        {selectedJur && (
          <div className="space-y-4">
            <div className="rounded-xl bg-[#F2F7FF] p-4">
              <p className="eyebrow">Registering Authority</p>
              <p className="mt-1 font-semibold text-ink">{selectedJur.authority}</p>
              <p className="mono mt-1 text-xs text-[#0066FF]">Timeline: {selectedJur.timeline} · Est. Fee: {selectedJur.cost}</p>
            </div>
            <div>
              <p className="eyebrow mb-2">Incorporation Steps</p>
              <ol className="space-y-1.5 text-sm text-ink2">
                {selectedJur.steps.map((st, idx) => (
                  <li key={st} className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="shrink-0 text-[#0E471E]" />
                    <span>{idx + 1}. {st}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-xl border border-ink/10 p-3.5 text-sm">
              <p className="font-semibold text-ink">Corporate Banking Sources</p>
              <p className="mt-1 text-ink2">{selectedJur.banking}</p>
            </div>
            <div className="rounded-xl border border-ink/10 p-3.5 text-sm">
              <p className="font-semibold text-ink">Tax &amp; Regulatory Note</p>
              <p className="mt-1 text-ink2">{selectedJur.taxNote}</p>
            </div>
            <div className="flex flex-wrap gap-2 pt-2 border-t border-ink/10">
              <Btn onClick={() => { setSelectedJur(null); openConcierge({ type: "company", note: `Entity setup in ${selectedJur.name}` }); }} size="sm">
                Book Turnkey Formation ($699) <ArrowRight size={14} />
              </Btn>
              <Btn to="/pricing#crossborder" variant="ghost" size="sm">
                View Pricing Tiers
              </Btn>
            </div>
          </div>
        )}
      </Modal>
    </Page>
  );
}
