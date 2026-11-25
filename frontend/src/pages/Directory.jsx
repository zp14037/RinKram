import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { LayoutGroup } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { Btn, Disclaimer, Eyebrow, Modal, Page, Reveal } from "@/components/ui/kit";
import { LenderCard, aprRange } from "@/components/directory/cards";
import { getLenders, KIND_LABEL, TYPE_LABEL, lenders } from "@/services";
import { cn } from "@/lib/fmt";
import { verificationLabel } from "@/data/lenders";
import { TM_LINE } from "@/data/constants";

const CITIES = [...new Set(lenders.flatMap((l) => l.cityHints || []))].sort();
const GROUPS = [
  ["kind", "Institution type", Object.entries(KIND_LABEL)],
  ["product", "Loan product", Object.entries(TYPE_LABEL)],
  ["apr", "Rate band (illustrative)", [["lt10", "Below 10%"], ["10-12", "10%–12%"], ["12+", "12% and above"]]],
  ["fee", "Processing-fee band", [["lt1", "Below 1%"], ["1-2", "1%–2%"], ["2+", "Above 2%"]]],
  ["city", "City (sample)", CITIES.map((c) => [c, c])],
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

export default function Directory() {
  const [sp, setSp] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [cmp, setCmp] = useState([]);
  const [showCmp, setShowCmp] = useState(false);
  const [sheet, setSheet] = useState(false);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 450); return () => clearTimeout(t); }, []);
  const f = { kind: sp.getAll("kind"), product: sp.getAll("product"), apr: sp.getAll("apr"), fee: sp.getAll("fee"), city: sp.getAll("city"), verified: sp.get("verified"), kfs60: sp.get("kfs60"), q: sp.get("q"), sort: sp.get("sort") || "rank" };
  const list = useMemo(() => getLenders(f), [sp]); // eslint-disable-line
  const toggleCmp = (s) => setCmp((c) => (c.includes(s) ? c.filter((x) => x !== s) : c.length >= 3 ? c : [...c, s]));
  const active = [...sp.keys()].filter((k) => k !== "sort").length;
  return (
    <Page title="Lender directory" desc="A dated, free directory of sample Indian lenders with non-personalised ranks. Illustrative sample data.">
      <section className="wash animate-wash relative pt-32 pb-12 lg:pt-40">
        <div className="container-x">
          <Eyebrow>Free directory · no sign-up</Eyebrow>
          <h1 className="display mt-4 max-w-4xl">The dated directory.</h1>
          <p className="mt-5 max-w-2xl text-lg text-ink2">{lenders.length} sample lenders with demo ranks. Ranks are for this sample set, not a national ranking, and cannot be bought.</p>
          <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-gold/30 bg-panel/70 p-4 backdrop-blur" data-testid="directory-crosssell">
            <p className="flex-1 text-[15px]">Personalised rank is free — preview it with a sample file.</p>
            <Btn to="/demo/personalised-rank" size="sm">Preview personalised rank</Btn>
          </div>
          <Disclaimer className="mt-5" />
          <p className="mt-3 text-sm text-ink3" data-testid="tm-line">{TM_LINE}</p>
        </div>
      </section>
      <section className="container-x grid gap-10 py-10 lg:grid-cols-[18rem_1fr]">
        <aside className="hidden lg:block"><div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2" data-lenis-prevent><FilterPanel sp={sp} setSp={setSp} /></div></aside>
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-ink2" data-testid="result-count" aria-live="polite">{list.length} of {lenders.length} lenders</p>
            <div className="flex items-center gap-2">
              <button type="button" className="btn btn-ghost btn-sm lg:hidden" onClick={() => setSheet(true)} data-testid="open-filters"><SlidersHorizontal size={15} />Filters{active ? ` (${active})` : ""}</button>
              <label className="sr-only" htmlFor="sort">Sort</label>
              <select id="sort" data-testid="sort-select" className="input !min-h-[44px] !w-auto" value={f.sort} onChange={(e) => { const n = new URLSearchParams(sp); n.set("sort", e.target.value); setSp(n, { replace: true }); }}>
                <option value="rank">Sort: Rank</option><option value="apr">Lowest illustrative APR</option><option value="name">Name</option>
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
              ["Demo rank", (l) => String(l.publicRank).padStart(2, "0")],
              ["Type", (l) => KIND_LABEL[l.kind]],
              ["Illustrative APR", (l) => aprRange(getLenders({}).find((x) => x.slug === l.slug).productObjs)],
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
