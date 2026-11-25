import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, ShieldCheck, X } from "lucide-react";
import { Badge, Btn, EASE } from "@/components/ui/kit";
import { LogoMark } from "@/components/directory/cards";
import { GateFooter, UpgradeModal, useGate } from "@/components/search/gate";
import { lakh, parseIntent, rankForBorrower, useStream } from "@/lib/mockSearch";
import { TYPE_LABEL } from "@/data/lenders";
import { useReducedMotion } from "@/store";

const CHIPS = ["₹5 lakh personal loan, salaried in Bengaluru", "Home loan, first home, Delhi NCR", "MSME working capital under ₹15 lakh, GST registered", "Gold loan, 6 months, Chennai"];

export function BorrowerAsk() {
  const rm = useReducedMotion();
  const gate = useGate("borrower");
  const [q, setQ] = useState("");
  const [run, setRun] = useState(null);
  const [done, setDone] = useState(false);
  const it = run?.it;
  const summary = it ? `Here is what I understood: a ${TYPE_LABEL[it.type].toLowerCase()} loan of ${lakh(it.amount)}${it.city ? ` in ${it.city}` : ""}, ${it.emp.toLowerCase()}${it.cibil ? `, CIBIL around ${it.cibil}` : ""}.${it.assumed.length ? ` I assumed ${it.assumed.join(", ")}.` : ""} These ${run.rows.length} sample lenders fit best, ranked on a soft check only.` : "";
  const text = useStream(!!run, summary, () => setDone(true));
  const submit = (val) => {
    const v = (val ?? q).trim(); if (!v) return;
    setQ(v);
    gate.attempt(() => { setDone(false); const i = parseIntent(v); setRun({ it: i, rows: rankForBorrower(i), id: Date.now() }); });
  };
  const clear = () => { setRun(null); setQ(""); setDone(false); };
  return (
    <div className="mt-8 max-w-xl" data-testid="borrower-ask">
      <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="relative">
        <label htmlFor="ask-input" className="sr-only">Describe the loan you need</label>
        {!rm && !q && <span className="pointer-events-none absolute left-4 top-1/2 h-5 w-0.5 -translate-y-1/2 animate-pulse bg-v500" aria-hidden />}
        <input id="ask-input" data-testid="ask-input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Describe the loan you need…" className="input !min-h-[56px] !rounded-full !pl-6 !pr-16 shadow-[0_8px_30px_rgba(15,23,42,0.08)]" autoComplete="off" />
        <button type="submit" aria-label="Send" data-testid="ask-send" className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-v500 text-white hover:bg-v600"><ArrowUp size={18} /></button>
      </form>
      <p className="mt-2 text-sm text-ink3">e.g. a ₹8 lakh personal loan in Pune, salaried, CIBIL around 750. Sample answer, not a sanction.</p>
      <div className="mt-3 flex flex-wrap gap-2">{CHIPS.map((c, i) => <button key={c} type="button" className="chip chip-btn text-left" onClick={() => submit(c)} data-testid={`ask-chip-${i}`}>{c}</button>)}</div>
      <GateFooter kind="borrower" left={gate.left} />
      <AnimatePresence initial={false}>
        {run && (
          <motion.div key="panel" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: rm ? 0 : 0.4, ease: EASE }} className="overflow-hidden" data-testid="ask-panel">
            <div className="mt-4 rounded-2xl border border-ink/10 bg-white/90 p-4 shadow-[0_8px_30px_rgba(15,23,42,0.08)] backdrop-blur sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-wrap gap-1.5" data-testid="parsed-chips">
                  <span className="chip">{TYPE_LABEL[it.type]}</span><span className="chip">{lakh(it.amount)}</span><span className="chip">{it.emp}</span>{it.city && <span className="chip">{it.city}</span>}{it.cibil && <span className="chip">CIBIL ~{it.cibil}</span>}
                </div>
                <button type="button" onClick={clear} className="grid h-11 shrink-0 place-items-center px-2 text-sm font-semibold text-v600" data-testid="ask-clear"><X size={15} className="mr-1" />Clear</button>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-ink" data-testid="ask-answer" aria-live="polite">{text}{!done && <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-v500 align-middle" />}</p>
              {done && (
                <ol className="mt-4 space-y-3" data-testid="ask-results">
                  {run.rows.map((r, i) => (
                    <motion.li key={r.l.slug} initial={{ opacity: 0, y: rm ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: rm ? 0 : i * 0.06 }} className="rounded-xl border border-ink/10 bg-white p-4" data-testid={`ask-result-${r.l.slug}`}>
                      <div className="flex items-center gap-3">
                        <LogoMark slug={r.l.slug} name={r.l.name} size={44} />
                        <div className="min-w-0 flex-1"><p className="font-semibold">{r.l.name}</p><p className="mono text-sm text-ink3">Demo rank {String(r.l.publicRank).padStart(2, "0")}</p></div>
                        <span className="mono rounded-full bg-v800 px-3 py-1 text-sm font-semibold text-v600">{r.match}% match</span>
                      </div>
                      <ul className="mt-3 space-y-1 text-sm text-ink2">{r.reasons.map((x) => <li key={x}>· {x}</li>)}</ul>
                      <p className="mt-2 text-sm text-ink2"><span className="font-semibold">Docs typically needed:</span> {r.docs.join(", ")}.</p>
                      <div className="mt-3 flex flex-wrap items-center gap-2"><Badge tone="ok" icon={ShieldCheck}>Soft check · Zero-Hit</Badge>
                        <Link to={`/directory/${r.l.slug}`} className="text-sm font-semibold text-v600 underline underline-offset-4">Profile</Link>
                        <Link to={`/products/${r.p.slug}`} className="text-sm font-semibold text-v600 underline underline-offset-4">Sample product</Link>
                        <Link to={`/demo/personalised-rank?lender=${r.l.slug}`} className="text-sm font-semibold text-v600 underline underline-offset-4">Preview personalised rank</Link></div>
                    </motion.li>
                  ))}
                </ol>
              )}
              <p className="mt-4 text-sm text-ink3">Sample, on-device answer. Not a live offer, not advice, not a sanction. A hard CIBIL enquiry is not made to produce this list. All figures are illustrative.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <UpgradeModal kind="borrower" open={gate.open} onOpenChange={gate.setOpen} />
    </div>
  );
}
