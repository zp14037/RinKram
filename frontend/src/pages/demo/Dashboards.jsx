import React, { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { CheckCircle2, PhoneCall, Plus, ShieldCheck, X } from "lucide-react";
import { Badge, Btn } from "@/components/ui/kit";
import { DemoShell, Panel, RailGate, Switch } from "@/components/demos/shared";
import { useWaitlist } from "@/components/ui/Waitlist";
import { getLender } from "@/services";
import { useLocal } from "@/store";
import { inr, fmtDate, cn } from "@/lib/fmt";
import { NiceSelect } from "@/components/ui/nice-select";

const statusTone = { "In review": "violet", "Docs needed": "warn", Offer: "ok", Submitted: "mute" };

export function DashBorrower() {
  const wl = useWaitlist();
  const [saved, setSaved] = useLocal("rinkram_saved", ["state-bank-of-india", "hdfc-bank", "tata-capital"]);
  const [mask, setMask] = useLocal("rinkram_mask", { discover: false, calls: true, quiet: true });
  const apply = (() => { try { return JSON.parse(localStorage.getItem("rinkram_demo_apply")); } catch { return null; } })();
  const pct = apply ? Math.min(100, 40 + apply.docs.length * 10) : 55;
  const apps = [
    ["tata-capital", "In review", "Soft match → Underwriting (FOIR 38%)"],
    ["hdfc-bank", "Docs needed", "Upload 6-mo statement via AA"],
    ["state-bank-of-india", "Submitted", "EBLR 8.15% · Zero hard-pull yet"],
  ];

  return (
    <DemoShell title="Borrower dashboard" lead="Vault, saved lenders, enquiry hygiene, and masked-line controls in one calm place." testid="dash-borrower">
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="card-flat p-4"><p className="eyebrow">CIBIL Hard Enquiries</p><p className="mono mt-1 text-3xl font-semibold text-[#0E471E]">0</p><p className="text-xs text-ink3">Zero-Hit protection active until you pick a lender</p></div>
        <div className="card-flat p-4"><p className="eyebrow">Virtual RinKram Line</p><p className="mono mt-1 text-xl font-semibold text-[#0066FF]">022 4XX 0147</p><p className="text-xs text-ink3">{mask.quiet ? "Quiet hours 9pm–9am ON" : "24x7 virtual forwarding"}</p></div>
        <div className="card-flat p-4"><p className="eyebrow">PAN Masking</p><p className="mono mt-1 text-xl font-semibold text-ink">ABXXXXX34F</p><p className="text-xs text-ink3">Full bureau CIR never shared on portal</p></div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title="Vault completeness">
          <p className="mono mt-3 text-5xl text-v600" data-testid="vault-complete">{pct}%</p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-navy"><div className="h-full bg-gradient-to-r from-gold to-goldsoft" style={{ width: `${pct}%` }} /></div>
          <p className="mt-3 text-sm text-ink2">{apply ? "Updated from your sample apply." : "Fill the one-form apply to raise this."}</p>
          <Btn to="/demo/apply" variant="ghost" size="sm" className="mt-4">Open the one form</Btn>
        </Panel>
        <Panel title="Saved lenders" testid="saved" className="lg:col-span-2">
          <ul className="mt-3 divide-y divide-ink/10">
            {saved.map((s) => (
              <li key={s} className="flex min-h-[52px] items-center justify-between gap-3">
                <Link to={`/directory/${s}`} className="font-medium hover:text-v600">{getLender(s)?.name}</Link>
                <button type="button" aria-label={`Remove ${getLender(s)?.name}`} className="grid h-11 w-11 place-items-center text-ink3 hover:text-bad" onClick={() => setSaved(saved.filter((x) => x !== s))} data-testid={`unsave-${s}`}><X size={16} /></button>
              </li>
            ))}
            {!saved.length && <li className="py-4 text-ink3">No saved lenders. Save some from the directory.</li>}
          </ul>
        </Panel>
        <Panel title="Application milestone tracker" className="lg:col-span-2" testid="statuses">
          <ul className="mt-3 divide-y divide-ink/10">
            {apps.map(([s, st, note]) => (
              <li key={s} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div>
                  <p className="font-semibold text-ink">{getLender(s)?.name}</p>
                  <p className="text-xs text-ink3">{note}</p>
                </div>
                <Badge tone={statusTone[st]}>{st}</Badge>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Mask controls" testid="mask-controls">
          <ul className="mt-3 space-y-3">
            {[["discover", "Searchable in RinDex (default off)"], ["calls", "Allow calls via the RinKram line"], ["quiet", "Quiet hours, 9pm–9am"]].map(([k, l]) => (
              <li key={k} className="flex items-center justify-between gap-4"><span className="text-sm">{l}</span><Switch on={mask[k]} onChange={(v) => setMask({ ...mask, [k]: v })} label={l} testid={`mask-${k}`} /></li>
            ))}
          </ul>
          <p className="mt-4 flex items-center gap-1.5 text-xs text-[#0E471E]"><PhoneCall size={13} /> 0 spam calls leaked · 2 consented callbacks</p>
        </Panel>
        <Panel title="Optional Coach" className="lg:col-span-3">
          <Badge tone="warn">Subject to legal review</Badge>
          <p className="mt-3 max-w-2xl text-ink2">A document-gap plan and enquiry hygiene walkthrough. Not required to see your ranks, to apply or to be discovered. Not a processing fee.</p>
          <Btn variant="ghost" size="sm" className="mt-4" onClick={() => wl({ topic: "Credit Readiness Coach", title: "Coach waitlist", note: "Credit Readiness Coach — subject to legal review." })} data-testid="dash-coach">Join the Coach waitlist</Btn>
        </Panel>
      </div>
    </DemoShell>
  );
}

const STAGES = ["Lead", "File ready", "Submitted", "Disbursed"];
const INIT_CASES = [
  { id: "0412", title: "Case 0412 · Salaried · ₹8L", stage: 0, cibil: "760+", foir: "34%", lender: "HDFC Bank" },
  { id: "0413", title: "Case 0413 · LAP · ₹45L", stage: 1, cibil: "745", foir: "42%", lender: "ICICI Bank" },
  { id: "0408", title: "Case 0408 · Business · ₹20L", stage: 2, cibil: "730", foir: "46%", lender: "Bajaj Finance" },
  { id: "0397", title: "Case 0397 · Personal · ₹5L", stage: 3, cibil: "780", foir: "28%", lender: "SBI" },
  { id: "0415", title: "Case 0415 · Home · ₹60L", stage: 0, cibil: "770+", foir: "39%", lender: "LIC HFL" },
];
const LEDGER = [
  ["0397", "Expected", 25000, "Disbursed · Sec 194H TDS 5%"],
  ["0388", "Paid", 18000, "Paid 02 Jul (Net post-TDS + 18% GST)"],
  ["0371", "Clawback", -6000, "Prepaid within 60-day clawback window"],
  ["0408", "Expected", 14000, "Awaiting final sanction letter"],
];

export function DashDsa() {
  const [cases, setCases] = useState(INIT_CASES);
  const [newTitle, setNewTitle] = useState("");
  const [newLender, setNewLender] = useState("HDFC Bank");
  const adv = (i) => setCases((c) => c.map((x, j) => (j === i ? { ...x, stage: Math.min(3, x.stage + 1) } : x)));
  const addCase = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const id = String(Math.floor(420 + Math.random() * 500));
    setCases((prev) => [{ id, title: `Case ${id} · ${newTitle.trim()}`, stage: 0, cibil: "750+", foir: "35%", lender: newLender }, ...prev]);
    setNewTitle("");
    toast.success("Lead added to local DSA pipeline");
  };
  const tot = (k) => LEDGER.filter((l) => l[1] === k).reduce((a, l) => a + l[2], 0);
  const grossPositive = tot("Expected") + tot("Paid");
  const tds5 = Math.round(grossPositive * 0.05);
  const gst18 = Math.round(grossPositive * 0.18);

  return (
    <DemoShell title="DSA dashboard" lead="Ground-reality pipeline with CIBIL/FOIR metrics, TDS/GST payout ledger, and sub-DSAs without raw numbers." testid="dash-dsa">
      <div className="grid gap-6 lg:grid-cols-4">
        <Panel title="RinDex credits">
          <p className="mono mt-3 text-4xl text-v600">52 <span className="text-base text-ink3">/ 60</span></p>
          <p className="text-sm text-ink3">Used only when borrower accepts.</p>
          <Btn to="/demo/rindex" size="sm" className="mt-4">Open RinDex</Btn>
        </Panel>
        {[["Expected", tot("Expected")], ["Paid", tot("Paid")], ["Clawback", tot("Clawback")]].map(([k, v]) => (
          <Panel key={k} title={k}>
            <p className={cn("mono mt-3 text-3xl", v < 0 ? "text-bad" : "text-v600")} data-testid={`ledger-${k.toLowerCase()}`}>{v < 0 ? "−" : ""}{inr(Math.abs(v))}</p>
            <p className="mt-1 text-xs text-ink3">{k === "Paid" ? `TDS 5%: ${inr(tds5)} · GST 18%: ${inr(gst18)}` : "Compliant GST-ready ledger"}</p>
          </Panel>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-end justify-between gap-4">
        <h2 className="h1">Pipeline</h2>
        <form onSubmit={addCase} className="flex flex-wrap items-center gap-2">
          <input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="New lead (e.g. MSME · ₹18L)" className="input !min-h-[42px] !w-56" />
          <NiceSelect value={newLender} onChange={(e) => setNewLender(e.target.value)} className="input !min-h-[42px] !w-auto">
            {["HDFC Bank", "ICICI Bank", "SBI", "Bajaj Finance", "ECB Offshore"].map((l) => <option key={l}>{l}</option>)}
          </NiceSelect>
          <button type="submit" className="btn btn-primary btn-sm"><Plus size={14} /> Add Lead</button>
        </form>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-4" data-testid="pipeline">
        {STAGES.map((s, si) => (
          <div key={s} className="card-flat p-4">
            <p className="eyebrow">{s}</p>
            <ul className="mt-3 space-y-2">
              {cases.map((c, i) => c.stage === si && (
                <li key={c.id} className="rounded-xl border border-ink/10 bg-navy p-3 text-sm">
                  <p className="font-semibold text-ink">{c.title}</p>
                  <p className="mono mt-1 text-[11px] text-ink3">CIBIL {c.cibil} · FOIR {c.foir} · {c.lender}</p>
                  {si < 3 && (
                    <button type="button" onClick={() => adv(i)} className="mt-2 block min-h-[36px] text-xs font-semibold text-v500 hover:underline" data-testid={`advance-${i}`}>
                      Move to {STAGES[si + 1]} →
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <Panel title="Payout &amp; GST/TDS ledger">
          <table className="mt-3 w-full text-left text-sm">
            <thead className="text-ink3"><tr><th className="py-2">Case</th><th>Type</th><th>Amount</th><th className="hidden sm:table-cell">Tax / Note</th></tr></thead>
            <tbody>
              {LEDGER.map((l) => (
                <tr key={l[0]} className="border-t border-ink/10">
                  <td className="py-3 mono">{l[0]}</td>
                  <td>{l[1]}</td>
                  <td className={cn("mono", l[2] < 0 && "text-bad")}>{l[2] < 0 ? "−" : ""}{inr(Math.abs(l[2]))}</td>
                  <td className="hidden text-xs text-ink3 sm:table-cell">{l[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
        <Panel title="Sub-DSAs &amp; Masked SLA" testid="sub-dsa">
          <ul className="mt-3 divide-y divide-ink/10">
            {[["SD-01", "Pune", 6, "42% conv."], ["SD-02", "Nashik", 3, "38% conv."], ["SD-03", "Thane", 9, "51% conv."]].map(([id, c, n, conv]) => (
              <li key={id} className="flex min-h-[52px] items-center justify-between gap-2">
                <span><span className="mono text-v500">{id}</span> · {c}</span>
                <span className="text-xs text-ink3">{n} active · {conv} · number masked</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
      <div className="mt-6"><RailGate topic="DSA verified seat" role="dsa" /></div>
    </DemoShell>
  );
}

const PACKS = [
  { id: "Pack 2201", type: "Personal", amt: "₹5L", city: "Mumbai", foir: "32%", vault: "92%", cibil: "760+" },
  { id: "Pack 2202", type: "LAP", amt: "₹40L", city: "Pune", foir: "44%", vault: "85%", cibil: "740+" },
  { id: "Pack 2203", type: "Business / ECB", amt: "₹15L", city: "Jaipur", foir: "41%", vault: "100%", cibil: "755+" },
];

export function LenderPortal() {
  const [pol, setPol] = useLocal("rinkram_policy", []);
  const [f, setF] = useState({ product: "personal", benchmark: "RBI Repo / EBLR", apr: "10.5–16.0", maxFoir: "55", ticket: "20", notes: "" });
  const [st, setSt] = useState({ 0: "New", 1: "New", 2: "New" });
  const publish = (e) => {
    e.preventDefault();
    setPol([{ ...f, at: new Date().toISOString() }, ...pol]);
    toast.success("Policy saved on this device", { description: "Nothing is published to a server." });
  };

  return (
    <DemoShell title="Lender portal" lead="Publish a dated KFS policy with benchmark spreads, underwrite consented packs, and update status." testid="lender-portal">
      <div className="mb-6 flex items-center gap-2.5 rounded-xl border border-gold/40 bg-gold/5 p-4 text-sm" data-testid="rank-reminder">
        <ShieldCheck size={18} className="shrink-0 text-[#0066FF]" />
        <span><strong className="text-v500">The rank cannot be bought.</strong> Listing fees and RinDex spend never change public or personalised rank.</span>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Publish dated policy (local only)">
          <form onSubmit={publish} className="mt-4 space-y-4" data-testid="policy-form">
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="label" htmlFor="p-prod">Product</label><NiceSelect id="p-prod" className="input" value={f.product} onChange={(e) => setF({ ...f, product: e.target.value })}>{["personal", "home", "lap", "business", "vehicle", "gold", "ecb"].map((x) => <option key={x}>{x}</option>)}</NiceSelect></div>
              <div><label className="label" htmlFor="p-bench">Benchmark</label><NiceSelect id="p-bench" className="input" value={f.benchmark} onChange={(e) => setF({ ...f, benchmark: e.target.value })}>{["RBI Repo / EBLR", "MCLR", "SOFR (USD ECB)", "SORA (SGD)"].map((x) => <option key={x}>{x}</option>)}</NiceSelect></div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div><label className="label" htmlFor="p-apr">APR band (%)</label><input id="p-apr" className="input" value={f.apr} onChange={(e) => setF({ ...f, apr: e.target.value })} /></div>
              <div><label className="label" htmlFor="p-foir">Max FOIR (%)</label><input id="p-foir" type="number" className="input" value={f.maxFoir} onChange={(e) => setF({ ...f, maxFoir: e.target.value })} /></div>
              <div><label className="label" htmlFor="p-t">Max ticket (₹L)</label><input id="p-t" type="number" className="input" value={f.ticket} onChange={(e) => setF({ ...f, ticket: e.target.value })} /></div>
            </div>
            <div><label className="label" htmlFor="p-n">KFS &amp; underwriting notes</label><textarea id="p-n" className="input min-h-[80px]" value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} /></div>
            <Btn onClick={publish} data-testid="policy-publish">Save dated policy</Btn>
          </form>
          <ul className="mt-5 space-y-2 text-sm" data-testid="policy-list">
            {pol.map((p, i) => <li key={i} className="rounded-lg border border-ink/10 p-3"><span className="mono text-v500">{fmtDate(p.at)}</span> · {p.product} ({p.benchmark || "EBLR"}) · {p.apr}% · FOIR &le;{p.maxFoir || 55}% · up to ₹{p.ticket}L</li>)}
          </ul>
        </Panel>
        <Panel title="Incoming consented packs" testid="packs">
          <ul className="mt-3 divide-y divide-ink/10">
            {PACKS.map((p, i) => (
              <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
                <div>
                  <p className="font-semibold text-ink"><span className="mono text-v500">{p.id}</span> · {p.type} · {p.amt} · {p.city}</p>
                  <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ink3">
                    <span>CIBIL {p.cibil}</span> · <span>FOIR {p.foir}</span> · <span className="inline-flex items-center gap-1 text-[#0E471E]"><CheckCircle2 size={12} /> Vault {p.vault}</span> · <span>No bureau CIR</span>
                  </p>
                </div>
                <NiceSelect aria-label={`Status for ${p.id}`} className="input !w-auto !min-h-[44px]" value={st[i]} onChange={(e) => setSt({ ...st, [i]: e.target.value })} data-testid={`status-${i}`}>
                  {["New", "In review", "More docs", "Offer made", "Declined"].map((x) => <option key={x}>{x}</option>)}
                </NiceSelect>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Listing invoice (placeholder)">
          <p className="mt-3 text-ink2">Estimate ₹50,000–₹2,00,000 / year by size band. Does not buy rank. Phase-0 design partners are listed free.</p>
          <Badge tone="warn">Placeholder · not a live invoice</Badge>
        </Panel>
        <RailGate title="A verified lender seat is needed when the rail is live." topic="Lender portal" role="lender" />
      </div>
    </DemoShell>
  );
}
