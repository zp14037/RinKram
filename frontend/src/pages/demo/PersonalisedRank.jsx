import React, { useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { LayoutGroup, motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { Btn, Badge, EASE } from "@/components/ui/kit";
import { DemoShell, Panel, RailGate } from "@/components/demos/shared";
import { Tile } from "@/components/directory/cards";
import { getLenders } from "@/services";
import { emi, inr, cn } from "@/lib/fmt";

const EMP = { salaried: ["Salaried", 0], self: ["Self-employed", 0.9], freelance: ["Freelance / gig", 1.6] };
export function PersonalisedRank() {
  const [sp] = useSearchParams();
  const hi = sp.get("lender");
  const [amt, setAmt] = useState(500000);
  const [ten, setTen] = useState(36);
  const [emp, setEmp] = useState("freelance");
  const [city, setCity] = useState("Mumbai");
  const list = useMemo(() => {
    const t = (ten - 12) / 72, a = (amt - 50000) / 2450000;
    return getLenders({ product: ["personal"] }).map((l) => {
      const p = l.productObjs.find((x) => x.type === "personal");
      const est = Math.min(p.aprMaxPct, p.aprMinPct + (p.aprMaxPct - p.aprMinPct) * (0.25 + 0.3 * a + 0.2 * t) + EMP[emp][1] * 0.6);
      const e = emi(amt, est, ten);
      const cityHit = l.cityHints.includes(city);
      const reasons = [`Estimated all-in APR ${est.toFixed(2)}% for this profile (illustrative).`, cityHit ? `Branch or desk presence in ${city} in the sample.` : "No sample presence in your city; remote file handling assumed.", emp !== "salaried" ? (l.kind === "psu_bank" ? "May ask for extra income documents for non-salaried profiles." : "Accepts non-salaried profiles in the sample policy.") : "Salaried profile: standard documents.", l.kfsRecent ? "KFS dated within 60 days." : "KFS date older; shown with caution."];
      return { l, p, est, e, total: e * ten - amt, reasons, score: est - (cityHit ? 0.15 : 0) - (l.kfsRecent ? 0.1 : 0) };
    }).sort((x, y) => x.score - y.score).slice(0, 8);
  }, [amt, ten, emp, city]);
  const sl = "w-full accent-[#8B5CFF] h-11";
  return (
    <DemoShell title="Personalised rank" lead="A guided sample file. Change the inputs and the list re-ranks with explanations. Personalised rank is intended to stay free." desc="Preview a personalised loan rank for a fictional sample borrower. Illustrative data." testid="demo-rank">
      <div className="mb-8 rounded-xl border border-ok/40 bg-ok/5 p-4 text-sm" data-testid="free-banner"><strong className="text-ok">Free by design.</strong> Personalised rank is intended to stay free for borrowers. Nothing here is behind a paywall, and nothing can be paid to rank higher.</div>
      <div className="grid gap-8 lg:grid-cols-[22rem_1fr]">
        <div className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <Panel title="Meera (fictional)"><p className="text-sm text-ink3">Freelance designer, Mumbai. A ₹5 lakh personal loan.</p>
            <div className="mt-4 space-y-5">
              <div><label className="label" htmlFor="amt">Amount: <span className="mono text-gold" data-testid="amt-val">{inr(amt)}</span></label><input id="amt" type="range" min={50000} max={2500000} step={50000} value={amt} onChange={(e) => setAmt(+e.target.value)} className={sl} data-testid="amt-range" /></div>
              <div><label className="label" htmlFor="ten">Tenure: <span className="mono text-gold">{ten} months</span></label><input id="ten" type="range" min={12} max={84} step={6} value={ten} onChange={(e) => setTen(+e.target.value)} className={sl} data-testid="ten-range" /></div>
              <div><label className="label" htmlFor="emp">Employment</label><select id="emp" className="input" value={emp} onChange={(e) => setEmp(e.target.value)} data-testid="emp-select">{Object.entries(EMP).map(([k, [l]]) => <option key={k} value={k}>{l}</option>)}</select></div>
              <div><label className="label" htmlFor="city">City</label><select id="city" className="input" value={city} onChange={(e) => setCity(e.target.value)}>{["Mumbai", "Delhi", "Bengaluru", "Pune", "Chennai"].map((c) => <option key={c}>{c}</option>)}</select></div>
            </div></Panel>
          <Panel title="CIBIL-impact preview" testid="cibil-preview"><div className="mt-3 flex items-start gap-3"><ShieldCheck className="shrink-0 text-ok" /><p className="text-sm text-ink2">This list uses a consumer or <strong>soft pull</strong>: <span className="text-ok">no score impact</span>. A hard enquiry happens only after you choose to apply, one per lender.</p></div>
            <p className="mono mt-4 text-sm text-ink3">Illustrative score band: <span className="text-goldsoft">750–799</span> <Badge tone="warn">Illustrative</Badge></p></Panel>
        </div>
        <div>
          <LayoutGroup><ol className="space-y-3" data-testid="rank-list">
            {list.map((r, i) => (
              <motion.li layout transition={{ duration: 0.5, ease: EASE }} key={r.l.slug} data-testid={`rank-row-${r.l.slug}`} className={cn("card-flat p-5", hi === r.l.slug && "ring-2 ring-gold")}>
                <div className="flex flex-wrap items-center gap-4"><span className="mono text-2xl text-gold">{String(i + 1).padStart(2, "0")}</span><Tile name={r.l.name} size={44} />
                  <div className="min-w-0 flex-1"><h3 className="font-display text-lg">{r.l.name}</h3><p className="mono text-sm text-ink2">{r.est.toFixed(2)}% · EMI {inr(r.e)} · interest {inr(r.total)}</p></div>
                  <Btn to={`/demo/apply?lender=${r.l.slug}`} size="sm" data-testid={`apply-${r.l.slug}`}>Mock apply</Btn></div>
                <ul className="mt-3 grid gap-1 text-sm text-ink3 sm:grid-cols-2">{r.reasons.slice(0, 3).map((x) => <li key={x}>· {x}</li>)}</ul>
                {hi === r.l.slug && <p className="mt-2 text-xs text-gold">Highlighted from the directory.</p>}
              </motion.li>
            ))}
          </ol></LayoutGroup>
          <p className="mt-4 text-xs text-ink3">All rates, EMIs and ranks are illustrative sample data. Not a live offer, not advice, and not a sanction.</p>
          <div className="mt-6"><RailGate title="Live matching needs the rail." body="Real soft-pull matching would run after a verified consent step when the rail is live." topic="Personalised rank" role="borrower" cta="Start waitlist" /></div>
        </div>
      </div>
    </DemoShell>
  );
}
