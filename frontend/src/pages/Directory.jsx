import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { LayoutGroup } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { Btn, Disclaimer, Eyebrow, Modal, Page } from "@/components/ui/kit";
import { CurrencyLoader } from "@/components/ui/CurrencyLoader";
import { CountryCodeBadge, toIso3 } from "@/components/ui/CountryCode";
import { LenderCard, aprRange } from "@/components/directory/cards";
import { getLenders, KIND_LABEL, TYPE_LABEL, lenders } from "@/services";
import { cn } from "@/lib/fmt";
import { verificationLabel } from "@/data/lenders";
import { getBankProfile, INDIA_BANK_CATEGORIES, INTERNATIONAL_BANKS } from "@/data/internationalBanks";
import { useCountry } from "@/store";
import { TM_LINE } from "@/data/constants";

const CITIES = [...new Set(lenders.flatMap((l) => l.cityHints || []))].sort();
const GROUPS = [
  ["kind", "Institution type", Object.entries(KIND_LABEL)],
  ["product", "Loan product", Object.entries(TYPE_LABEL)],
  ["apr", "Interest Rate Band", [["lt10", "Below 10%"], ["10-12", "10%–12%"], ["12+", "12% and above"]]],
  ["fee", "Processing-fee band", [["lt1", "Below 1%"], ["1-2", "1%–2%"], ["2+", "Above 2%"]]],
  ["city", "Major Service Hub", CITIES.map((c) => [c, c])],
];

function FilterPanel({ sp, setSp }) {
  const toggle = (k, v) => { const n = new URLSearchParams(sp); const cur = n.getAll(k); n.delete(k); (cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]).forEach((x) => n.append(k, x)); setSp(n, { replace: true }); };
  const flag = (k) => { const n = new URLSearchParams(sp); n.get(k) ? n.delete(k) : n.set(k, "1"); setSp(n, { replace: true }); };
  return (
    <div className="space-y-6">
      <div><label className="label" htmlFor="dir-q">Search by name</label><input id="dir-q" data-testid="filter-search" className="input" value={sp.get("q") || ""} onChange={(e) => { const n = new URLSearchParams(sp); e.target.value ? n.set("q", e.target.value) : n.delete("q"); setSp(n, { replace: true }); }} /></div>
      {GROUPS.map(([k, title, opts]) => (
        <fieldset key={k}>
          <legend className="eyebrow mb-2">{title}</legend>
          <div className="flex flex-wrap gap-2">{opts.map(([v, l]) => <button key={v} type="button" className="chip chip-btn" aria-pressed={sp.getAll(k).includes(v)} data-testid={`filter-${k}-${v}`} onClick={() => toggle(k, v)}>{l}</button>)}</div>
        </fieldset>
      ))}
      <fieldset><legend className="eyebrow mb-2">Verification</legend>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="chip chip-btn" aria-pressed={!!sp.get("verified")} data-testid="filter-verified" onClick={() => flag("verified")}>Verified only</button>
          <button type="button" className="chip chip-btn" aria-pressed={!!sp.get("kfs60")} data-testid="filter-kfs60" onClick={() => flag("kfs60")}>KFS dated within 60 days (mock)</button>
        </div>
      </fieldset>
      <button type="button" className="btn btn-ghost btn-sm w-full" onClick={() => setSp({}, { replace: true })} data-testid="filter-clear"><X size={14} />Clear filters</button>
    </div>
  );
}

function BankGridSection({ regions, showIndia, bankQ, onSelectBank }) {
  return (
    <div className="space-y-10">
      {regions.map((reg) => (
        <div key={reg.region} className="space-y-5">
          <div className="flex items-center gap-3 border-b border-ink/10 pb-3">
            <span className="text-3xl" aria-hidden>{reg.flag}</span>
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink">{reg.region} Banks</h2>
              <p className="text-xs text-ink3">{reg.regulator || reg.currency} · Click any bank for products &amp; profile</p>
            </div>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {reg.categories.map((cat) => {
              const banks = cat.banks.filter((b) => !bankQ || b.toLowerCase().includes(bankQ.toLowerCase()));
              if (!banks.length) return null;
              return (
                <div key={cat.title} className="card-flat p-6">
                  <h3 className="eyebrow mb-3">{cat.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {banks.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => onSelectBank({ ...getBankProfile(b, reg.region, cat.title), flag: reg.flag, currency: reg.currency })}
                        className="rounded-full border border-transparent bg-[#F2F7FF] px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-[#0066FF] hover:text-[#0066FF]"
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
      {showIndia && (
        <div className="space-y-5 pt-2">
          <div className="flex items-center gap-3 border-b border-ink/10 pb-3">
            <CountryCodeBadge code="IND" />
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink">India — RBI Categorized Banks</h2>
              <p className="text-xs text-ink3">PSU, Private, Small Finance, Payments, RRB &amp; Co-operative Banks · Click any bank for products</p>
            </div>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {INDIA_BANK_CATEGORIES.map((cat) => {
              const banks = cat.banks.filter((b) => !bankQ || b.toLowerCase().includes(bankQ.toLowerCase()));
              if (!banks.length) return null;
              return (
                <div key={cat.title} className="card-flat p-6">
                  <h3 className="eyebrow mb-3">{cat.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {banks.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => onSelectBank({ ...getBankProfile(b, "India", cat.title), flag: "IND", currency: "INR" })}
                        className="rounded-full border border-transparent bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Directory() {
  const [sp, setSp] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [cmp, setCmp] = useState([]);
  const [showCmp, setShowCmp] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [bankQ, setBankQ] = useState("");
  const [regionFilter, setRegionFilter] = useState("All");
  const [selectedBank, setSelectedBank] = useState(null);
  const [country] = useCountry();
  const scope = sp.get("scope") === "international" ? "international" : "national";
  const setScope = (s) => {
    setLoading(true);
    const n = new URLSearchParams(sp);
    if (s === "international") n.set("scope", "international");
    else n.delete("scope");
    setSp(n, { replace: true });
    setTimeout(() => setLoading(false), 450);
  };
  useEffect(() => { const t = setTimeout(() => setLoading(false), 450); return () => clearTimeout(t); }, []);
  const f = { kind: sp.getAll("kind"), product: sp.getAll("product"), apr: sp.getAll("apr"), fee: sp.getAll("fee"), city: sp.getAll("city"), verified: sp.get("verified"), kfs60: sp.get("kfs60"), q: sp.get("q"), sort: sp.get("sort") || "rank" };
  const list = useMemo(() => getLenders(f), [sp]); // eslint-disable-line
  const toggleCmp = (s) => setCmp((c) => (c.includes(s) ? c.filter((x) => x !== s) : c.length >= 3 ? c : [...c, s]));
  const active = [...sp.keys()].filter((k) => k !== "sort" && k !== "scope").length;
  const foreignRegions = INTERNATIONAL_BANKS.filter((r) => r.region !== country.bankRegionKey);
  const homeRegions = INTERNATIONAL_BANKS.filter((r) => r.region === country.bankRegionKey);

  return (
    <Page title="Lender directory" desc={`Directory for ${toIso3(country.code)} (National) and global Central Banks & foreign institutions (International).`}>
      <CurrencyLoader active={loading} />
      <section className="relative bg-gradient-to-r from-[#0F172A] to-[#0066FF] pt-36 pb-16 text-white lg:pt-40">
        <div className="container-x">
          <div className="inline-flex items-center gap-2 rounded bg-white/10 px-3 py-1 text-xs font-bold text-white">
            <CountryCodeBadge code={country.code} dark />
            <span>{country.currency}</span>
            <span className="text-white/40">·</span>
            <span>Verified Directory</span>
          </div>
          <h1 className="display mt-4 max-w-4xl font-display text-white">
            National &amp; Global Institutions Directory
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/85">
            Showing national &amp; international institutions — in India (RBI, SEBI, IFSCA) and international foreign banks &amp; <strong>Central Banks</strong> across the world.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5" role="tablist" aria-label="Directory scope">
            <button
              type="button"
              role="tab"
              aria-selected={scope === "national"}
              onClick={() => setScope("national")}
              className={cn(
                "rounded-[4px] px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors",
                scope === "national" ? "bg-white text-[#0F172A] shadow" : "bg-[#0F172A]/60 text-white hover:bg-white/20"
              )}
              data-testid="tab-national"
            >
              National ({toIso3(country.code)})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={scope === "international"}
              onClick={() => setScope("international")}
              className={cn(
                "rounded-[4px] px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors",
                scope === "international" ? "bg-white text-[#0F172A] shadow" : "bg-[#0F172A]/60 text-white hover:bg-white/20"
              )}
              data-testid="tab-international"
            >
              International (Central &amp; Foreign Banks)
            </button>
          </div>
        </div>
      </section>

      {/* Floating Personalize Your Search Bar */}
      <div className="container-x relative z-10 -mt-7">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-lux" data-testid="directory-crosssell">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">Personalize Your Search</p>
            <p className="text-sm font-medium text-[#0F172A]">
              Zero-Hit Soft-Pull Matching · One centralized vault, zero repeat CIBIL checks.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Btn to="/demo/personalised-rank" size="sm">GET MY RATE</Btn>
            <Btn to="/pricing" variant="ghost" size="sm">FastTrack Concierge</Btn>
          </div>
        </div>
        <Disclaimer className="mt-4" />
        <p className="mt-2 text-xs text-[#6B7280]" data-testid="tm-line">{TM_LINE}</p>
      </div>
      {scope === "international" || country.code !== "IN" ? (
        <section className="container-x py-12 space-y-10" data-testid="international-banks-directory">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-white p-4">
            <input
              type="search"
              value={bankQ}
              onChange={(e) => setBankQ(e.target.value)}
              placeholder="Search banks (e.g. DBS, HSBC, Maybank, Barclays, SBI)..."
              className="input !min-h-[42px] max-w-md"
              data-testid="intl-bank-search"
            />
            {scope === "international" && (
              <div className="flex flex-wrap gap-1.5">
                {["All", ...foreignRegions.map((r) => r.region), ...(country.code !== "IN" ? ["India"] : [])].map((r) => (
                  <button key={r} type="button" onClick={() => setRegionFilter(r)} aria-pressed={regionFilter === r} className={cn("chip chip-btn text-xs", regionFilter === r && "!border-[#0066FF] !bg-[#0066FF] !text-white")}>
                    {r}
                  </button>
                ))}
              </div>
            )}
          </div>
          {scope === "national" ? (
            <BankGridSection regions={homeRegions} showIndia={false} bankQ={bankQ} onSelectBank={setSelectedBank} />
          ) : (
            <BankGridSection
              regions={foreignRegions.filter((r) => regionFilter === "All" || r.region === regionFilter)}
              showIndia={country.code !== "IN" && (regionFilter === "All" || regionFilter === "India")}
              bankQ={bankQ}
              onSelectBank={setSelectedBank}
            />
          )}
          <Modal open={!!selectedBank} onOpenChange={(o) => !o && setSelectedBank(null)} title={selectedBank ? `${selectedBank.flag} ${selectedBank.name}` : ""} testid="bank-detail-modal">
            {selectedBank && (
              <div className="space-y-4">
                <div className="rounded-xl bg-[#F2F7FF] p-4">
                  <p className="eyebrow">{selectedBank.category}</p>
                  <p className="mt-1 text-sm font-semibold text-ink">{selectedBank.regulator}</p>
                  <p className="mono mt-1 text-xs text-[#0066FF]">Jurisdiction: {selectedBank.region} · Currency: {selectedBank.currency}</p>
                </div>
                {selectedBank.retail && (
                  <div>
                    <p className="eyebrow mb-1.5">Flagship Retail Products</p>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedBank.retail.map((p) => <span key={p} className="chip text-xs">{p}</span>)}
                    </div>
                  </div>
                )}
                {selectedBank.corporate && (
                  <div>
                    <p className="eyebrow mb-1.5">Corporate &amp; Institutional Products</p>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedBank.corporate.map((p) => <span key={p} className="rounded-full bg-[#F4FBF6] px-2.5 py-1 text-xs font-medium text-[#0E471E]">{p}</span>)}
                    </div>
                  </div>
                )}
                <div className="rounded-xl border border-ink/10 p-3.5 text-sm">
                  <p className="font-semibold text-ink">Cross-Border, ECB &amp; Islamic Capabilities</p>
                  <p className="mt-1 text-ink2">{selectedBank.crossBorder}</p>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  <Btn to={selectedBank.region === "India" ? "/loans/business" : "/ecb"} size="sm">
                    {selectedBank.region === "India" ? "Explore India Loans" : "Explore ECB Framework"}
                  </Btn>
                  {selectedBank.website && (
                    <Btn href={selectedBank.website} variant="ghost" size="sm">Official Site</Btn>
                  )}
                </div>
              </div>
            )}
          </Modal>
        </section>
      ) : (
      <section className="container-x grid gap-10 py-10 lg:grid-cols-[18rem_1fr]">
        <aside className="hidden lg:block"><div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2" data-lenis-prevent><FilterPanel sp={sp} setSp={setSp} /></div></aside>
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-ink2" data-testid="result-count" aria-live="polite">{list.length} of {lenders.length} lenders</p>
            <div className="flex items-center gap-2">
              <button type="button" className="btn btn-ghost btn-sm lg:hidden" onClick={() => setSheet(true)} data-testid="open-filters"><SlidersHorizontal size={15} />Filters{active ? ` (${active})` : ""}</button>
              <label className="sr-only" htmlFor="sort">Sort</label>
              <select id="sort" data-testid="sort-select" className="input !min-h-[44px] !w-auto" value={f.sort} onChange={(e) => { const n = new URLSearchParams(sp); n.set("sort", e.target.value); setSp(n, { replace: true }); }}>
                <option value="rank">Sort: Rank</option><option value="apr">Lowest APR</option><option value="name">Name</option>
              </select>
            </div>
          </div>
          {loading ? (
            <div className="grid gap-5 md:grid-cols-2" data-testid="directory-skeleton">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-72 animate-pulse rounded-2xl bg-panel" />)}</div>
          ) : list.length === 0 ? (
            <div className="card-flat p-10 text-center" data-testid="no-matches"><p className="font-display text-2xl">No matches</p><p className="mt-2 text-ink2">Try fewer filters.</p><button type="button" className="btn btn-primary mt-5" onClick={() => setSp({}, { replace: true })}>No matches — clear filters</button></div>
          ) : (
            <LayoutGroup><div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3" data-testid="lender-grid">{list.map((l) => <LenderCard key={l.slug} l={l} compare={cmp.includes(l.slug)} onCompare={toggleCmp} />)}</div></LayoutGroup>
          )}
        </div>
      </section>
      )}
      {cmp.length > 0 && (
        <div className="fixed inset-x-0 bottom-20 z-30 flex justify-center px-3 lg:bottom-6" data-testid="compare-tray">
          <div className="glass flex items-center gap-3 rounded-full py-2 pl-5 pr-2 shadow-lux"><span className="text-sm">{cmp.length}/3 selected</span><Btn size="sm" onClick={() => setShowCmp(true)} data-testid="compare-open" disabled={cmp.length < 2}>Compare</Btn><button type="button" className="grid h-11 w-11 place-items-center" aria-label="Clear compare" onClick={() => setCmp([])}><X size={16} /></button></div>
        </div>
      )}
      <Modal open={showCmp} onOpenChange={setShowCmp} title="Compare lenders" side="wide" testid="compare-modal">
        <div className="overflow-x-auto" data-lenis-prevent>
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead><tr><th className="p-2" />{cmp.map((s) => <th key={s} className="p-2 font-display text-base">{lenders.find((l) => l.slug === s).name}</th>)}</tr></thead>
            <tbody>{[
              ["Directory Rank", (l) => String(l.publicRank).padStart(2, "0")],
              ["Type", (l) => KIND_LABEL[l.kind]],
              ["Benchmark APR", (l) => aprRange(getLenders({}).find((x) => x.slug === l.slug).productObjs)],
              ["Last verified", (l) => l.lastVerified],
              ["Verification", verificationLabel],
              ["Why this rank", (l) => l.rankReasons[0]],
            ].map(([k, fn]) => <tr key={k} className="border-t border-ink/10"><th className="p-2 font-semibold text-ink3">{k}</th>{cmp.map((s) => <td key={s} className="p-2 align-top">{fn(lenders.find((l) => l.slug === s))}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <Disclaimer className="mt-4" compact />
      </Modal>
      <Modal open={sheet} onOpenChange={setSheet} title="Filters" side="bottom" testid="filters-sheet">
        <FilterPanel sp={sp} setSp={setSp} />
        <button type="button" className="btn btn-primary mt-5 w-full" onClick={() => setSheet(false)}>Show {list.length} lenders</button>
      </Modal>
    </Page>
  );
}
