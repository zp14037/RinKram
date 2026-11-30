import React, { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { Btn, Badge, Eyebrow } from "@/components/ui/kit";
import { DemoShell, Panel, Switch, RailGate } from "@/components/demos/shared";
import { useWaitlist } from "@/components/ui/Waitlist";
import { Tile } from "@/components/directory/cards";
import { getLenders, getLender } from "@/services";
import { useLocal } from "@/store";
import { WAITLIST_MSG } from "@/data/constants";
import { cn } from "@/lib/fmt";

const DOCS = ["PAN card", "Aadhaar (masked)", "Salary / income proof", "6-month bank statement", "ITR", "Address proof"];
const STEPS = ["Vault", "Shortlist", "Enquiries", "Submit"];
export function Apply() {
  const [sp] = useSearchParams();
  const pre = sp.get("lender");
  const [step, setStep] = useState(0);
  const [pan, setPan] = useState("ABCDE1234F");
  const [docs, setDocs] = useState(["PAN card", "Aadhaar (masked)", "6-month bank statement"]);
  const [aa, setAa] = useState(false);
  const [pick, setPick] = useState(pre && getLender(pre) ? [pre] : []);
  const [mode, setMode] = useState("sequential");
  const [done, setDone] = useLocal("rinkram_demo_apply", null);
  const wl = useWaitlist();
  const lenders = getLenders({ product: ["personal"] }).slice(0, 8);
  const masked = pan.length >= 6 ? pan.slice(0, 2) + "X".repeat(pan.length - 5) + pan.slice(-3) : pan;
  const toggleDoc = (d) => setDocs((x) => (x.includes(d) ? x.filter((y) => y !== d) : [...x, d]));
  const togglePick = (s) => setPick((x) => (x.includes(s) ? x.filter((y) => y !== s) : x.length >= 2 ? x : [...x, s]));
  const complete = Math.round(((docs.length + (aa ? 1 : 0)) / (DOCS.length + 1)) * 100);
  const enq = mode === "parallel" ? pick.length : 1;
  const submit = () => { setDone({ lenders: pick, mode, docs, at: new Date().toISOString(), pan: masked }); setStep(4); toast.success("Sample application recorded on this device", { description: WAITLIST_MSG }); };
  return (
    <DemoShell title="One-form apply" lead="Fill once. Shortlist one or two lenders. See the enquiry count before anything is sent. Nothing leaves this device." testid="demo-apply">
      <ol className="mb-8 flex gap-2" aria-label="Progress">{STEPS.map((s, i) => <li key={s} className={cn("flex-1 border-t-2 pt-2 text-sm", i <= Math.min(step, 3) ? "border-gold text-v500" : "border-ink/15 text-ink3")}>{i + 1}. {s}</li>)}</ol>
      {step === 0 && (
        <div className="grid gap-6 lg:grid-cols-2" data-testid="apply-step-vault">
          <Panel title="Your vault">
            <label className="label mt-4" htmlFor="pan">PAN</label>
            <input id="pan" className="input mono" value={pan} maxLength={10} onChange={(e) => setPan(e.target.value.toUpperCase())} data-testid="pan-input" aria-describedby="pan-m" />
            <p id="pan-m" className="mt-1 text-sm text-ink3">Shown to lenders as <span className="mono text-v600" data-testid="pan-masked">{masked}</span></p>
            <p className="label mt-5">Documents</p>
            <div className="flex flex-wrap gap-2">{DOCS.map((d) => <button key={d} type="button" className="chip chip-btn" aria-pressed={docs.includes(d)} onClick={() => toggleDoc(d)} data-testid={`doc-${d.split(" ")[0].toLowerCase()}`}>{docs.includes(d) && <Check size={14} />}{d}</button>)}</div>
            <div className="mt-5 flex items-center justify-between gap-4 rounded-xl border border-ink/10 p-3"><div><p className="font-semibold">Account Aggregator</p><p className="text-sm text-ink3">{aa ? "Connected (mock)" : "Not connected. Mock toggle."}</p></div><Switch on={aa} onChange={setAa} label="Account Aggregator connected" testid="aa-switch" /></div>
          </Panel>
          <Panel title="Vault completeness"><p className="mono mt-4 text-5xl text-v600" data-testid="vault-pct">{complete}%</p><div className="mt-3 h-2 overflow-hidden rounded-full bg-navy"><div className="h-full bg-gradient-to-r from-gold to-goldsoft transition-all duration-500" style={{ width: `${complete}%` }} /></div><p className="mt-4 text-sm text-ink2">A raw bureau CIR is never forwarded to lenders without consent. Only verified score bands and checklist completeness are shared.</p><Btn className="mt-6" onClick={() => setStep(1)} data-testid="apply-next-1">Continue to shortlist</Btn></Panel>
        </div>
      )}
      {step === 1 && (
        <div data-testid="apply-step-shortlist"><p className="mb-4 text-ink2">Pick up to two sample lenders ({pick.length}/2).</p>
          <ul className="grid gap-3 md:grid-cols-2">{lenders.map((l) => <li key={l.slug}><button type="button" aria-pressed={pick.includes(l.slug)} onClick={() => togglePick(l.slug)} data-testid={`pick-${l.slug}`} className={cn("card-flat flex min-h-[64px] w-full items-center gap-4 p-4 text-left", pick.includes(l.slug) && "!border-gold")}><span className="mono text-v500">{String(l.publicRank).padStart(2, "0")}</span><Tile name={l.name} size={40} /><span className="flex-1 font-semibold">{l.name}</span>{pick.includes(l.slug) && <Check className="text-v500" size={18} />}</button></li>)}</ul>
          <div className="mt-6 flex gap-3"><Btn variant="ghost" onClick={() => setStep(0)}>Back</Btn><Btn onClick={() => setStep(2)} disabled={!pick.length} data-testid="apply-next-2" style={!pick.length ? { opacity: 0.4, pointerEvents: "none" } : undefined}>See enquiry count</Btn></div></div>
      )}
      {step === 2 && (
        <div className="grid gap-6 lg:grid-cols-2" data-testid="apply-step-enquiry">
          <Panel title="Enquiry-count screen"><p className="mt-3 text-ink2">1 lender = 1 institutional enquiry. Two lenders in parallel can mean two enquiries on your file. Going one at a time is recommended.</p>
            <div className="mt-5 space-y-3" role="radiogroup" aria-label="Order">{[["sequential", "One at a time (recommended)", "Next lender only if the first does not proceed."], ["parallel", "Both in parallel", "Faster, but can mean two hard enquiries."]].map(([k, t, d]) => <button key={k} role="radio" aria-checked={mode === k} type="button" onClick={() => setMode(k)} disabled={k === "parallel" && pick.length < 2} data-testid={`mode-${k}`} className={cn("card-flat block w-full p-4 text-left disabled:opacity-40", mode === k && "!border-gold")}><p className="font-semibold">{t}</p><p className="text-sm text-ink3">{d}</p></button>)}</div></Panel>
          <Panel title="What will be sent"><p className="mono mt-4 text-5xl text-v600" data-testid="enquiry-count">{enq}</p><p className="text-ink2">hard enquiry{enq > 1 ? " enquiries" : ""} at most</p><ul className="mt-4 space-y-1.5 text-sm text-ink2"><li>· PAN as {masked}</li><li>· {docs.length} documents{aa ? " + Account Aggregator data (mock)" : ""}</li><li className="text-ok">· Soft enquiry only until you submit</li><li className="text-ok">· CIR is not attached</li></ul>
            <div className="mt-6 flex gap-3"><Btn variant="ghost" onClick={() => setStep(1)}>Back</Btn><Btn onClick={() => setStep(3)} data-testid="apply-next-3">Review</Btn></div></Panel>
        </div>
      )}
      {step === 3 && (
        <Panel title="Review and submit" testid="apply-step-review"><ul className="mt-4 space-y-2 text-ink2"><li>Lenders: {pick.map((s) => getLender(s).name).join(", ")}</li><li>Order: {mode}</li><li>Enquiries: up to {enq}</li></ul><p className="mt-4 text-sm text-ink3">{WAITLIST_MSG} No network request is made.</p>
          <div className="mt-6 flex gap-3"><Btn variant="ghost" onClick={() => setStep(2)}>Back</Btn><Btn onClick={submit} data-testid="apply-submit">Submit sample application</Btn></div></Panel>
      )}
      {step === 4 && (
        <div className="space-y-6" data-testid="apply-success">
          <div className="rounded-2xl border border-ok/40 bg-ok/5 p-6"><Eyebrow>Done</Eyebrow><h2 className="mt-3 font-display text-3xl">Your sample file is ready.</h2><p className="mt-2 text-ink2">Recorded on this device only. When the rail is live, this is where lenders would receive your consented pack on a masked line.</p>
            <div className="mt-5 flex flex-wrap gap-3"><Btn to="/demo/masked-contact">See masked contact</Btn><Btn to="/demo/dashboard/borrower" variant="ghost">Borrower dashboard</Btn></div></div>
          <div className="card-flat p-6" data-testid="coach-crosssell"><Badge tone="warn">Subject to legal review</Badge><h3 className="mt-3 font-display text-xl">Optional Coach</h3><p className="mt-2 text-ink2">A document-gap plan and enquiry hygiene walkthrough. Not required to apply, not a processing fee.</p><Btn variant="ghost" size="sm" className="mt-4" onClick={() => wl({ topic: "Credit Readiness Coach", title: "Coach waitlist", note: "Credit Readiness Coach — subject to legal review." })} data-testid="coach-waitlist">Join the Coach waitlist</Btn></div>
        </div>
      )}
    </DemoShell>
  );
}
