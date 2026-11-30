import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Globe, Landmark, Scale, ShieldCheck, TrendingUp } from "lucide-react";
import { Badge, Btn, Disclaimer, Eyebrow, Modal, Page, Reveal, SectionHead } from "@/components/ui/kit";
import { BackBar } from "@/components/ui/BackBar";
import { useConcierge } from "@/components/ui/ConciergeModal";
import { ECB_COUNTRIES, FDI_INSTRUMENTS, FDI_ROUTES } from "@/data/international";
import { cn } from "@/lib/fmt";

const ECB_STEPS = [
  ["01 · Recognised Lender", "Identify a foreign bank, GIFT IFSC IBU, or eligible overseas private/institutional lender under RBI's Feb 2026 ECB framework."],
  ["02 · Market-Driven Terms", "Structure FCY or INR currency, >=3-year standard MAMP, and market-aligned pricing (hard spread ceilings abolished in 2026)."],
  ["03 · AD Bank & LRN", "Submit Form ECB through an Authorised Dealer (AD Category-I) bank to obtain a Loan Registration Number (LRN) from RBI."],
  ["04 · Drawdown & ECB-2", "Draw down offshore funds within the higher of $1B or 300% Net Worth cap, hedge FX risk, and file monthly ECB-2 returns."],
];

export function ECBPage() {
  const [filter, setFilter] = useState("All");
  const [selectedHub, setSelectedHub] = useState(null);
  const openConcierge = useConcierge();
  const tags = ["All", "ECB", "Syndicated Loans", "Trade Finance", "Islamic Finance", "Bonds"];
  const visible = filter === "All" ? ECB_COUNTRIES : ECB_COUNTRIES.filter((c) => c.activities.includes(filter));

  return (
    <Page
      title="External Commercial Borrowing (ECB)"
      desc="Cross-border foreign bank loans and private institutional debt for Indian companies under RBI's 2026 FEMA ECB framework."
    >
      <section className="wash animate-wash relative pt-36 pb-14 lg:pt-44" data-testid="ecb-hero">
        <div className="container-x">
          <BackBar fallback="/" label="Back to Home" />
          <Eyebrow>ECB · Cross-Border Debt (Feb 2026 RBI Rules)</Eyebrow>
          <h1 className="display mt-4 max-w-4xl font-serif font-medium">
            Borrow internationally. <span className="italic text-[#0066FF]">Through the right channel.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-ink2">
            Foreign bank loans and overseas private debt operate under the External Commercial Borrowing (ECB) framework.
            Under RBI&apos;s 2026 amendment, eligible borrowers can raise up to the higher of <strong>USD 1B</strong> or{" "}
            <strong>300% of Net Worth</strong> at market-driven pricing.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Btn to="/calculators?tab=ecb">Open 2026 ECB Headroom Calculator <ArrowRight size={16} /></Btn>
            <Btn onClick={() => openConcierge({ type: "ecb" })}>Book RBI ECB Desk (₹34,999) <ArrowRight size={16} /></Btn>
            <Btn to="/fdi" variant="ghost">Compare with FDI (Equity)</Btn>
            <Btn to="/blog/rbi-2026-ecb-overhaul-1-billion-limit" variant="ghost">Read 2026 ECB Guide</Btn>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <Badge tone="ok">Foreign Bank + Private Lenders</Badge>
            <Badge>GIFT IFSC IBUs ($11.62B Apr–Aug 2026)</Badge>
            <Badge tone="warn">Click any hub card below to inspect regulator &amp; banks</Badge>
          </div>
        </div>
      </section>

      <section className="container-x py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHead
            eyebrow="Offshore Financing Centres"
            title="20 hubs financing Indian borrowers."
            lead="Click any financial centre to view its regulator, active international banks, and currency options."
          />
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by activity">
            {tags.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setFilter(t)}
                aria-pressed={filter === t}
                className={cn("chip chip-btn", filter === t && "!border-[#0066FF] !bg-[#0066FF] !text-white")}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-testid="ecb-countries-grid">
          {visible.map((c, i) => (
            <Reveal key={c.name} delay={(i % 4) * 0.04}>
              <button
                type="button"
                onClick={() => setSelectedHub(c)}
                data-testid={`ecb-hub-${c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                className="card-lux flex h-full w-full flex-col justify-between p-5 text-left"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl" aria-hidden>{c.flag}</span>
                      <h3 className="font-semibold text-ink">{c.name}</h3>
                    </div>
                    <ArrowRight size={15} className="shrink-0 text-[#0066FF]" />
                  </div>
                  <p className="mono mt-2 text-xs text-ink3">{c.currency}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {c.activities.map((a) => (
                      <span key={a} className="rounded-full bg-[#F2F7FF] px-2.5 py-0.5 text-xs font-medium text-[#0066FF]">
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="mt-4 text-xs font-semibold text-[#0066FF]">Inspect regulator &amp; banks →</p>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section bg-navy">
        <div className="container-x">
          <SectionHead eyebrow="How ECB works" title="Four steps from term sheet to drawdown." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ECB_STEPS.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.06} className="card-flat p-6">
                <p className="mono text-sm font-semibold text-[#0066FF]">{t}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink2">{d}</p>
              </Reveal>
            ))}
          </div>
          <Disclaimer className="mt-10" />
        </div>
      </section>

      <Modal open={!!selectedHub} onOpenChange={(o) => !o && setSelectedHub(null)} title={selectedHub ? `${selectedHub.flag} ${selectedHub.name}` : ""} testid="ecb-hub-modal">
        {selectedHub && (
          <div className="space-y-4">
            <div className="rounded-xl bg-[#F2F7FF] p-4">
              <p className="eyebrow">Regulator &amp; Currency</p>
              <p className="mt-1 font-semibold text-ink">{selectedHub.regulator}</p>
              <p className="mono mt-1 text-xs text-[#0066FF]">Currencies: {selectedHub.currency}</p>
            </div>
            <p className="text-sm leading-relaxed text-ink2">{selectedHub.note}</p>
            <div>
              <p className="eyebrow mb-2">Active Banks &amp; Institutions</p>
              <div className="flex flex-wrap gap-2">
                {selectedHub.banks.map((b) => (
                  <span key={b} className="chip text-xs">{b}</span>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              <Btn to="/calculators?tab=ecb" size="sm">Check 2026 ECB Headroom</Btn>
              <Btn to="/directory?scope=international" variant="ghost" size="sm">Open Global Banks</Btn>
            </div>
          </div>
        )}
      </Modal>
    </Page>
  );
}

const SECTOR_CAPS = [
  ["IT, SaaS & Manufacturing", "100% Automatic", "ok", "Includes wholesale & e-commerce retail of self-manufactured goods."],
  ["Insurance & Intermediaries", "100% Automatic (2026)", "ok", "Raised from 74% to 100% via Press Note 1 (2026); Chair/MD/CEO must be resident Indian."],
  ["Telecom Services", "100% Automatic", "ok", "Subject to DoT licensing conditions and Press Note 3 land-border checks."],
  ["Defence Manufacturing", "74% Auto / >74% Govt", "warn", "Up to 74% automatic for new industrial licences; >74% requires Govt route."],
  ["Multi-Brand Retail", "Up to 51% (Govt Route)", "warn", "Subject to DPIIT sourcing & infrastructure conditions."],
];

export function FDIPage() {
  const [selectedItem, setSelectedItem] = useState(null);
  const openConcierge = useConcierge();

  return (
    <Page
      title="Foreign Direct Investment (FDI)"
      desc="Equity-based foreign capital routes, 2026 sectoral reforms, and eligible equity instruments under FEMA NDI Rules."
    >
      <section className="wash animate-wash relative pt-36 pb-14 lg:pt-44" data-testid="fdi-hero">
        <div className="container-x">
          <BackBar fallback="/" label="Back to Home" />
          <Eyebrow>FDI · Equity Capital (2026 NDI Rules)</Eyebrow>
          <h1 className="display mt-4 max-w-4xl font-serif font-medium">
            Equity-based foreign capital. <span className="italic text-[#0066FF]">Separate from debt.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-ink2">
            Foreign Direct Investment brings long-term equity capital from overseas private investors, family offices,
            PE/VC funds, and strategic corporates—structurally distinct from External Commercial Borrowing (ECB) loans.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Btn to="/calculators?tab=fdi">Open FDI Dilution Calculator <ArrowRight size={16} /></Btn>
            <Btn onClick={() => openConcierge({ type: "fdi" })}>Book FDI &amp; FIRMS Desk (₹29,999) <ArrowRight size={16} /></Btn>
            <Btn to="/ecb" variant="ghost">Compare with ECB (Debt)</Btn>
            <Btn to="/blog/india-fdi-2026-insurance-100-percent-ndi-rules" variant="ghost">Read 2026 FDI Guide</Btn>
          </div>
        </div>
      </section>

      <section className="container-x py-14">
        <SectionHead
          eyebrow="Entry Routes"
          title="Automatic Route vs Government Approval Route."
          lead="Click either route card to inspect timelines, Press Note 3 rules, and FIRMS FC-GPR requirements."
        />
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {FDI_ROUTES.map((r, idx) => (
            <Reveal key={r.route} delay={idx * 0.08}>
              <button
                type="button"
                onClick={() => setSelectedItem({ title: r.route, body: r.details, meta: r.timeline, tags: r.sectors })}
                className="card-lux h-full w-full p-7 text-left"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-navy text-[#0066FF]">
                      {idx === 0 ? <CheckCircle2 size={20} /> : <Scale size={20} />}
                    </span>
                    <h2 className="font-display text-2xl">{r.route}</h2>
                  </div>
                  <ArrowRight size={16} className="text-[#0066FF]" />
                </div>
                <p className="mt-3 text-ink2">{r.desc}</p>
                <p className="mono mt-3 text-xs text-[#0066FF]">Timeline: {r.timeline}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {r.sectors.map((s) => (
                    <span key={s} className="chip text-xs">{s}</span>
                  ))}
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section bg-navy">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead
              eyebrow="Equity Instruments"
              title="Permitted FDI capital instruments."
              lead="Click any instrument to inspect FEMA NDI valuation &amp; conversion rules."
            />
            <div className="mt-6 space-y-3">
              {FDI_INSTRUMENTS.map((ins) => (
                <button
                  key={ins.name}
                  type="button"
                  onClick={() => setSelectedItem({ title: ins.name, body: ins.rules, meta: ins.desc })}
                  className="card-flat flex w-full items-start justify-between gap-3 p-4 text-left transition-colors hover:border-[#0066FF]"
                >
                  <div className="flex items-start gap-3">
                    <TrendingUp size={18} className="mt-1 shrink-0 text-[#0066FF]" />
                    <div>
                      <p className="font-semibold text-ink">{ins.name}</p>
                      <p className="text-sm text-ink2">{ins.desc}</p>
                    </div>
                  </div>
                  <ArrowRight size={15} className="mt-1 shrink-0 text-[#0066FF]" />
                </button>
              ))}
            </div>
          </div>
          <div>
            <SectionHead
              eyebrow="2026 Sectoral Caps"
              title="Key FDI limits by sector."
              lead="Click any sector row for Press Note 1 (2026) &amp; regulatory conditions."
            />
            <div className="mt-6 space-y-2.5">
              {SECTOR_CAPS.map(([sector, cap, tone, note]) => (
                <button
                  key={sector}
                  type="button"
                  onClick={() => setSelectedItem({ title: sector, body: note, meta: `Sectoral Cap: ${cap}` })}
                  className="card-flat flex w-full items-center justify-between gap-3 p-4 text-left transition-colors hover:border-[#0066FF]"
                >
                  <span className="font-medium text-ink">{sector}</span>
                  <Badge tone={tone}>{cap}</Badge>
                </button>
              ))}
            </div>
            <Disclaimer className="mt-6" />
          </div>
        </div>
      </section>

      <Modal open={!!selectedItem} onOpenChange={(o) => !o && setSelectedItem(null)} title={selectedItem?.title || ""} testid="fdi-detail-modal">
        {selectedItem && (
          <div className="space-y-4">
            {selectedItem.meta && <p className="mono text-xs font-semibold text-[#0066FF]">{selectedItem.meta}</p>}
            <p className="text-sm leading-relaxed text-ink2">{selectedItem.body}</p>
            {selectedItem.tags && (
              <div className="flex flex-wrap gap-1.5">
                {selectedItem.tags.map((t) => <span key={t} className="chip text-xs">{t}</span>)}
              </div>
            )}
            <div className="pt-2">
              <Btn to="/calculators?tab=fdi" size="sm">Model Equity Dilution</Btn>
            </div>
          </div>
        )}
      </Modal>
    </Page>
  );
}
