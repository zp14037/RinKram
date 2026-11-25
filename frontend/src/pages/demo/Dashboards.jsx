import React, { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { X } from "lucide-react";
import { Badge, Btn } from "@/components/ui/kit";
import { DemoShell, Panel, RailGate, Switch } from "@/components/demos/shared";
import { useWaitlist } from "@/components/ui/Waitlist";
import { getLender } from "@/services";
import { useLocal } from "@/store";
import { inr, fmtDate, cn } from "@/lib/fmt";

const statusTone = { "In review": "violet", "Docs needed": "warn", Offer: "ok", Submitted: "mute" };

export function DashBorrower() {
  const wl = useWaitlist();
  const [saved, setSaved] = useLocal("rinkram_saved", ["state-bank-of-india", "hdfc-bank", "tata-capital"]);
  const [mask, setMask] = useLocal("rinkram_mask", { discover: false, calls: true, quiet: true });
  const apply = (() => { try { return JSON.parse(localStorage.getItem("rinkram_demo_apply")); } catch { return null; } })();
  const pct = apply ? Math.min(100, 40 + apply.docs.length * 10) : 55;
  const apps = [["tata-capital", "In review"], ["hdfc-bank", "Docs needed"], ["state-bank-of-india", "Submitted"]];
  return (
    <DemoShell title="Borrower dashboard" lead="Vault, saved lenders, statuses and mask controls in one calm place." testid="dash-borrower">
      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title="Vault completeness"><p className="mono mt-3 text-5xl text-goldsoft" data-testid="vault-complete">{pct}%</p><div className="mt-3 h-2 overflow-hidden rounded-full bg-navy"><div className="h-full bg-gradient-to-r from-gold to-goldsoft" style={{ width: `${pct}%` }} /></div><p className="mt-3 text-sm text-ink2">{apply ? "Updated from your sample apply." : "Fill the one-form apply to raise this."}</p><Btn to="/demo/apply" variant="ghost" size="sm" className="mt-4">Open the one form</Btn></Panel>
        <Panel title="Saved lenders" testid="saved" className="lg:col-span-2"><ul className="mt-3 divide-y divide-ink/10">{saved.map((s) => <li key={s} className="flex min-h-[52px] items-center justify-between gap-3"><Link to={`/directory/${s}`} className="hover:text-gold">{getLender(s)?.name}</Link><button type="button" aria-label={`Remove ${getLender(s)?.name}`} className="grid h-11 w-11 place-items-center text-ink3 hover:text-bad" onClick={() => setSaved(saved.filter((x) => x !== s))} data-testid={`unsave-${s}`}><X size={16} /></button></li>)}{!saved.length && <li className="py-4 text-ink3">No saved lenders. Save some from the directory.</li>}</ul></Panel>
        <Panel title="Application status" className="lg:col-span-2" testid="statuses"><ul className="mt-3 divide-y divide-ink/10">{apps.map(([s, st]) => <li key={s} className="flex min-h-[52px] items-center justify-between gap-3"><span>{getLender(s).name}</span><Badge tone={statusTone[st]}>{st}</Badge></li>)}</ul></Panel>
        <Panel title="Mask controls" testid="mask-controls"><ul className="mt-3 space-y-3">{[["discover", "Searchable in Resdex (default off)"], ["calls", "Allow calls via the RinKram line"], ["quiet", "Quiet hours, 9pm–9am"]].map(([k, l]) => <li key={k} className="flex items-center justify-between gap-4"><span className="text-sm">{l}</span><Switch on={mask[k]} onChange={(v) => setMask({ ...mask, [k]: v })} label={l} testid={`mask-${k}`} /></li>)}</ul></Panel>
        <Panel title="Optional Coach" className="lg:col-span-3"><Badge tone="warn">Subject to legal review</Badge><p className="mt-3 max-w-2xl text-ink2">A document-gap plan and enquiry hygiene walkthrough. Not required to see your ranks, to apply or to be discovered. Not a processing fee.</p><Btn variant="ghost" size="sm" className="mt-4" onClick={() => wl({ topic: "Credit Readiness Coach", title: "Coach waitlist", note: "Credit Readiness Coach — subject to legal review." })} data-testid="dash-coach">Join the Coach waitlist</Btn></Panel>
      </div>
    </DemoShell>
  );
}

const STAGES = ["Lead", "File ready", "Submitted", "Disbursed"];
const CASES = [["Case 0412 · Salaried · ₹8L", 0], ["Case 0413 · LAP · ₹45L", 1], ["Case 0408 · Business · ₹20L", 2], ["Case 0397 · Personal · ₹5L", 3], ["Case 0415 · Home · ₹60L", 0]];
const LEDGER = [["0397", "Expected", 25000, "Disbursed"], ["0388", "Paid", 18000, "Paid 02 Jul"], ["0371", "Clawback", -6000, "Prepaid in 60 days"], ["0408", "Expected", 14000, "Awaiting sanction"]];
export function DashDsa() {
  const [cases, setCases] = useState(CASES);
  const adv = (i) => setCases((c) => c.map((x, j) => (j === i ? [x[0], Math.min(3, x[1] + 1)] : x)));
  const tot = (k) => LEDGER.filter((l) => l[1] === k).reduce((a, l) => a + l[2], 0);
  return (
    <DemoShell title="DSA dashboard" lead="Pipeline, credits, a payout ledger that adds up, and sub-DSAs without raw numbers." testid="dash-dsa">
      <div className="grid gap-6 lg:grid-cols-4">
        <Panel title="Resdex credits"><p className="mono mt-3 text-4xl text-goldsoft">52 <span className="text-base text-ink3">/ 60</span></p><p className="text-sm text-ink3">Mock. Used when a borrower accepts.</p><Btn to="/demo/resdex" size="sm" className="mt-4">Open Resdex</Btn></Panel>
        {[["Expected", tot("Expected")], ["Paid", tot("Paid")], ["Clawback", tot("Clawback")]].map(([k, v]) => <Panel key={k} title={k}><p className={cn("mono mt-3 text-3xl", v < 0 ? "text-bad" : "text-goldsoft")} data-testid={`ledger-${k.toLowerCase()}`}>{v < 0 ? "−" : ""}{inr(Math.abs(v))}</p></Panel>)}
      </div>
      <h2 className="h1 mt-12">Pipeline</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-4" data-testid="pipeline">{STAGES.map((s, si) => <div key={s} className="card-flat p-4"><p className="eyebrow">{s}</p><ul className="mt-3 space-y-2">{cases.map(([t, st], i) => st === si && <li key={t} className="rounded-xl border border-ink/10 bg-navy p-3 text-sm">{t}{si < 3 && <button type="button" onClick={() => adv(i)} className="mt-2 block min-h-[44px] text-xs font-semibold text-gold" data-testid={`advance-${i}`}>Move to {STAGES[si + 1]} →</button>}</li>)}</ul></div>)}</div>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <Panel title="Payout ledger"><table className="mt-3 w-full text-left text-sm"><thead className="text-ink3"><tr><th className="py-2">Case</th><th>Type</th><th>Amount</th><th className="hidden sm:table-cell">Note</th></tr></thead><tbody>{LEDGER.map((l) => <tr key={l[0]} className="border-t border-ink/10"><td className="py-3 mono">{l[0]}</td><td>{l[1]}</td><td className={cn("mono", l[2] < 0 && "text-bad")}>{l[2] < 0 ? "−" : ""}{inr(Math.abs(l[2]))}</td><td className="hidden text-ink3 sm:table-cell">{l[3]}</td></tr>)}</tbody></table></Panel>
        <Panel title="Sub-DSAs" testid="sub-dsa"><ul className="mt-3 divide-y divide-ink/10">{[["SD-01", "Pune", 6], ["SD-02", "Nashik", 3], ["SD-03", "Thane", 9]].map(([i, c, n]) => <li key={i} className="flex min-h-[52px] items-center justify-between"><span><span className="mono text-gold">{i}</span> · {c}</span><span className="text-ink3">{n} active cases · number masked</span></li>)}</ul></Panel>
      </div>
      <div className="mt-6"><RailGate topic="DSA verified seat" role="dsa" /></div>
    </DemoShell>
  );
}

const PACKS = [["Pack 2201", "Personal", "₹5L", "Mumbai"], ["Pack 2202", "LAP", "₹40L", "Pune"], ["Pack 2203", "Business", "₹15L", "Jaipur"]];
export function LenderPortal() {
  const [pol, setPol] = useLocal("rinkram_policy", []);
  const [f, setF] = useState({ product: "personal", apr: "10.5–16.0", ticket: "20", notes: "" });
  const [st, setSt] = useState({ 0: "New", 1: "New", 2: "New" });
  const publish = (e) => { e.preventDefault(); setPol([{ ...f, at: new Date().toISOString() }, ...pol]); toast.success("Policy saved on this device", { description: "Nothing is published to a server." }); };
  return (
    <DemoShell title="Lender portal" lead="Publish a dated policy, receive consented packs, update status. The rank cannot be bought." testid="lender-portal">
      <div className="mb-6 rounded-xl border border-gold/40 bg-gold/5 p-4 text-sm" data-testid="rank-reminder"><strong className="text-gold">The rank cannot be bought.</strong> Listing fees and Resdex spend never change public or personalised rank.</div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Publish policy (local only)"><form onSubmit={publish} className="mt-4 space-y-4" data-testid="policy-form">
          <div><label className="label" htmlFor="p-prod">Product</label><select id="p-prod" className="input" value={f.product} onChange={(e) => setF({ ...f, product: e.target.value })}>{["personal", "home", "lap", "business", "vehicle", "gold"].map((x) => <option key={x}>{x}</option>)}</select></div>
          <div className="grid gap-4 sm:grid-cols-2"><div><label className="label" htmlFor="p-apr">Illustrative APR band (%)</label><input id="p-apr" className="input" value={f.apr} onChange={(e) => setF({ ...f, apr: e.target.value })} /></div><div><label className="label" htmlFor="p-t">Max ticket (₹ lakh)</label><input id="p-t" type="number" className="input" value={f.ticket} onChange={(e) => setF({ ...f, ticket: e.target.value })} /></div></div>
          <div><label className="label" htmlFor="p-n">Policy notes</label><textarea id="p-n" className="input min-h-[80px]" value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} /></div>
          <Btn onClick={publish} data-testid="policy-publish">Save dated policy</Btn></form>
          <ul className="mt-5 space-y-2 text-sm" data-testid="policy-list">{pol.map((p, i) => <li key={i} className="rounded-lg border border-ink/10 p-3"><span className="mono text-gold">{fmtDate(p.at)}</span> · {p.product} · {p.apr}% · up to ₹{p.ticket}L</li>)}</ul></Panel>
        <Panel title="Incoming consented packs" testid="packs"><ul className="mt-3 divide-y divide-ink/10">{PACKS.map(([id, t, a, c], i) => <li key={id} className="flex flex-wrap items-center justify-between gap-3 py-3"><span><span className="mono text-gold">{id}</span> · {t} · {a} · {c}<span className="block text-xs text-ink3">No bureau CIR attached · masked line</span></span><select aria-label={`Status for ${id}`} className="input !w-auto !min-h-[44px]" value={st[i]} onChange={(e) => setSt({ ...st, [i]: e.target.value })} data-testid={`status-${i}`}>{["New", "In review", "More docs", "Offer made", "Declined"].map((x) => <option key={x}>{x}</option>)}</select></li>)}</ul></Panel>
        <Panel title="Listing invoice (placeholder)"><p className="mt-3 text-ink2">Estimate ₹50,000–₹2,00,000 / year by size band. Does not buy rank. Phase-0 design partners are listed free.</p><Badge tone="warn">Placeholder · not a live invoice</Badge></Panel>
        <RailGate title="A verified lender seat is needed when the rail is live." topic="Lender portal" role="lender" />
      </div>
    </DemoShell>
  );
}
