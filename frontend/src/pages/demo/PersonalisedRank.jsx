import React, { useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { LayoutGroup, motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { Btn, Badge, EASE } from "@/components/ui/kit";
import { DemoShell, Panel, RailGate } from "@/components/demos/shared";
import { Tile } from "@/components/directory/cards";
import { getLenders } from "@/services";
import { emi, inr, cn } from "@/lib/fmt";
import { NiceSelect } from "@/components/ui/nice-select";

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
      const reasons = [`Estimated all-in APR ${est.toFixed(2)}% for this profile.`, cityHit ? `Branch or desk presence in ${city}.` : "Remote file handling supported across metro zones.", emp !== "salaried" ? (l.kind === "psu_bank" ? "May ask for additional income documents for self-employed profiles." : "Accepts non-salaried profiles under standard policy.") : "Salaried profile: fast documentation track.", l.kfsRecent ? "KFS updated within 60 days." : "KFS on file with regulator."];
      return { l, p, est, e, total: e * ten - amt, reasons, score: est - (cityHit ? 0.15 : 0) - (l.kfsRecent ? 0.1 : 0) };
    }).sort((x, y) => x.score - y.score).slice(0, 8);
  }, [amt, ten, emp, city]);
  const sl = "w-full accent-[#2563EB] h-11";
  return (
    <DemoShell title="Personalised rank" lead="A guided profile file. Change the inputs and the list re-ranks dynamically with transparent mathematical explanations." desc="Preview personalized loan ranking algorithm with real-time interest rate benchmarking." testid="demo-rank">
      <div className="mb-8 rounded-xl border border-ok/40 bg-ok/5 p-4 text-sm" data-testid="free-banner"><strong className="text-ok">Free by design.</strong> Personalised rank is intended to stay free for borrowers. Nothing here is behind a paywall, and nothing can be paid to rank higher.</div>
      <div className="grid gap-8 lg:grid-cols-[22rem_1fr]">
        <div className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <Panel title="Meera (Profile)"><p className="text-sm text-ink3">Freelance designer, Mumbai. A ₹5 lakh personal loan.</p>
            <div className="mt-4 space-y-5">
              <div><label className="label" htmlFor="amt">Amount: <span className="mono text-v500" data-testid="amt-val">{inr(amt)}</span></label><input id="amt" type="range" min={50000} max={2500000} step={50000} value={amt} onChange={(e) => setAmt(+e.target.value)} className={sl} data-testid="amt-range" /></div>
              <div><label className="label" htmlFor="ten">Tenure: <span className="mono text-v500">{ten} months</span></label><input id="ten" type="range" min={12} max={84} step={6} value={ten} onChange={(e) => setTen(+e.target.value)} className={sl} data-testid="ten-range" /></div>
              <div><label className="label" htmlFor="emp">Employment</label><NiceSelect id="emp" className="input" value={emp} onChange={(e) => setEmp(e.target.value)} data-testid="emp-select">{Object.entries(EMP).map(([k, [l]]) => <option key={k} value={k}>{l}</option>)}</NiceSelect></div>
              <div><label className="label" htmlFor="city">City</label><NiceSelect id="city" className="input" value={city} onChange={(e) => setCity(e.target.value)}>{["Mumbai", "Delhi", "Bengaluru", "Pune", "Chennai"].map((c) => <option key={c}>{c}</option>)}</NiceSelect></div>
            </div></Panel>
          <Panel title="CIBIL-impact preview" testid="cibil-preview"><div className="mt-3 flex items-start gap-3"><ShieldCheck className="shrink-0 text-ok" /><p className="text-sm text-ink2">This list uses a consumer or <strong>soft pull</strong>: <span className="text-ok">no score impact</span>. A hard enquiry happens only after you choose to apply, one per lender.</p></div>
            <p className="mono mt-4 text-sm text-ink3">Bureau Score Band: <span className="text-v600">750–799</span> <Badge tone="ok">Prime</Badge></p></Panel>
        </div>
        <div>
          <LayoutGroup><ol className="space-y-3" data-testid="rank-list">
            {list.map((r, i) => (
              <motion.li layout transition={{ duration: 0.5, ease: EASE }} key={r.l.slug} data-testid={`rank-row-${r.l.slug}`} className={cn("card-flat p-5", hi === r.l.slug && "ring-2 ring-gold")}>
                <div className="flex flex-wrap items-center gap-4"><span className="mono text-2xl text-v500">{String(i + 1).padStart(2, "0")}</span><Tile name={r.l.name} size={44} />
                  <div className="min-w-0 flex-1"><h3 className="font-display text-lg">{r.l.name}</h3><p className="mono text-sm text-ink2">{r.est.toFixed(2)}% · EMI {inr(r.e)} · interest {inr(r.total)}</p></div>
                  <Btn to={`/demo/apply?lender=${r.l.slug}`} size="sm" data-testid={`apply-${r.l.slug}`}>Start Application</Btn></div>
                <ul className="mt-3 grid gap-1 text-sm text-ink3 sm:grid-cols-2">{r.reasons.slice(0, 3).map((x) => <li key={x}>· {x}</li>)}</ul>
                {hi === r.l.slug && <p className="mt-2 text-sm text-v500">Highlighted from the directory.</p>}
              </motion.li>
            ))}
          </ol></LayoutGroup>
          <p className="mt-4 text-sm text-ink3">Rankings are evaluated dynamically based on credit criteria, bureau scores, and official lender KFS filings.</p>
          <div className="mt-6"><RailGate title="Live matching needs the rail." body="Real soft-pull matching would run after a verified consent step when the rail is live." topic="Personalised rank" role="borrower" cta="Start waitlist" /></div>
        </div>
      </div>
    </DemoShell>
  );
}
