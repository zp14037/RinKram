import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Lock } from "lucide-react";
import { Btn } from "@/components/ui/kit";
import { GateFooter, UpgradeModal, useGate } from "@/components/search/gate";
import { DEFAULT_COMPANY, companies, rankForPartner } from "@/lib/mockSearch";
import { TYPE_LABEL } from "@/data/lenders";
import { useLocal, useReducedMotion } from "@/store";
import { NiceSelect } from "@/components/ui/nice-select";

const CHIPS = ["Salaried in Pune, ₹8–15 lakh personal loan, CIBIL 750+", "MSME working capital, GST registered, Jaipur", "Home loan, first home, Delhi, CIBIL 700+"];

export function PartnerSearchPanel({ presetType, presetLender, className = "" }) {
  const rm = useReducedMotion();
  const gate = useGate("partner");
  const list = useMemo(companies, []);
  const [cid, setCid] = useLocal("rinkram_partner_company", DEFAULT_COMPANY);
  const company = list.find((c) => c.id === cid) || list[0];
  const [q, setQ] = useState("");
  const [rows, setRows] = useState(null);
  const [locked, setLocked] = useState(false);
  const preset = presetType ? `Borrowers who may fit ${presetLender ? `${presetLender} ` : "a sample "}${TYPE_LABEL[presetType].toLowerCase()} loan` : null;
  const submit = (val) => {
    const v = (val ?? q).trim() || preset || ""; if (!v) return;
    setQ(v);
    gate.attempt(() => setRows(rankForPartner(v + (presetType ? ` ${presetType}` : ""), company)));
  };
  return (
    <aside className={`rounded-2xl border border-ink/10 bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.06)] lg:sticky lg:top-24 ${className}`} aria-label="Partner search" data-testid="partner-panel">
      <p className="eyebrow">For DSAs, brokers and lenders</p>
      <h2 className="mt-2 text-xl font-semibold">Describe the borrowers you want.</h2>
      <label className="label mt-4" htmlFor="pp-company">Your company</label>
      <NiceSelect id="pp-company" className="input" value={cid} onChange={(e) => { setCid(e.target.value); setRows(null); }} data-testid="partner-company">
        <optgroup label="Sample DSA firms">{list.filter((c) => c.id.startsWith("b")).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</optgroup>
        <optgroup label="Lenders in the directory">{list.filter((c) => !c.id.startsWith("b")).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</optgroup>
      </NiceSelect>
      <p className="mt-1 text-sm text-ink3">Ranked against a sample policy for {company.name}. Not a live policy engine.</p>
      <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="relative mt-4">
        <label htmlFor="pp-q" className="sr-only">Describe the borrowers you want</label>
        <input id="pp-q" data-testid="partner-input" className="input !min-h-[52px] !pr-14" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Salaried in Pune, ₹8–15 lakh personal loan, CIBIL 750+." autoComplete="off" />
        <button type="submit" aria-label="Search" data-testid="partner-send" className="absolute right-1.5 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-v500 text-white hover:bg-v600"><ArrowUp size={18} /></button>
      </form>
      <div className="mt-3 flex flex-wrap gap-2">
        {preset && <button type="button" className="chip chip-btn text-left" onClick={() => submit(preset)} data-testid="partner-chip-preset">{preset}</button>}
        {CHIPS.map((c, i) => <button key={c} type="button" className="chip chip-btn text-left" onClick={() => submit(c)} data-testid={`partner-chip-${i}`}>{c}</button>)}
      </div>
      <GateFooter kind="partner" left={gate.left} />
      <AnimatePresence initial={false}>
        {rows && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: rm ? 0 : 0.35 }} className="overflow-hidden" data-testid="partner-results">
            <ol className="mt-4 space-y-3">
              {rows.map((b) => (
                <li key={b.n} className="rounded-xl border border-ink/10 p-4" style={{ background: "rgb(var(--bg-navy))" }} data-testid={`partner-card-${b.n}`}>
                  <div className="flex items-center justify-between gap-2"><p className="font-semibold">Borrower · {b.n}</p><span className="mono rounded-full bg-v800 px-2.5 py-0.5 text-sm font-semibold text-v600">{b.fit}% fit</span></div>
                  <p className="mt-1 text-sm text-ink2">{b.city} · {b.emp} · {b.amt} · {TYPE_LABEL[b.type]}</p>
                  <p className="mt-1 text-sm text-ink2">Bureau Band <span className="mono">{b.band[0]}</span> · Docs {b.docs}% ready</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-ink3" aria-label="Locked details">
                    <Lock size={14} /><span className="mono select-none blur-[3px]" aria-hidden>+91 98••• ••••</span><span className="select-none rounded-full border border-ink/15 px-2 blur-[3px]" aria-hidden>Employer</span><span className="select-none rounded-full border border-ink/15 px-2 blur-[3px]" aria-hidden>Documents</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Btn size="sm" onClick={() => setLocked(true)} data-testid={`unlock-${b.n}`}><Lock size={14} />Unlock with a RinDex plan</Btn>
                    <Btn size="sm" variant="ghost" onClick={() => setLocked(true)}>Request file</Btn>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-sm text-ink3">Anonymised sample cards. No bureau CIR is ever shown. Try the full flow in the <a className="font-semibold text-v600 underline" href="/demo/rindex">RinDex demo</a>.</p>
          </motion.div>
        )}
      </AnimatePresence>
      <UpgradeModal kind="partner" open={gate.open} onOpenChange={gate.setOpen} />
      <UpgradeModal kind="partner" locked open={locked} onOpenChange={setLocked} />
    </aside>
  );
}
