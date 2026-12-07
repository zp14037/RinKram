import React, { useMemo, useState } from "react";
import { toast } from "sonner";
import { Ban, Check, Lock } from "lucide-react";
import { Badge, Btn } from "@/components/ui/kit";
import { DemoShell, Panel, RailGate, Switch } from "@/components/demos/shared";
import { useLocal } from "@/store";
import { cn } from "@/lib/fmt";
import { NiceSelect } from "@/components/ui/nice-select";

const CITIES = ["Mumbai", "Delhi", "Bengaluru", "Pune", "Chennai", "Jaipur", "Hyderabad", "Kolkata"];
const CARDS = Array.from({ length: 14 }, (_, i) => ({
  id: `C${2100 + i}`, city: CITIES[(i * 3) % CITIES.length], amount: ["₹2–5L", "₹5–10L", "₹10–25L", "₹25–60L"][i % 4],
  income: ["₹30–60k/mo", "₹60k–1.2L/mo", "₹1.2–2.5L/mo"][i % 3], docs: 50 + ((i * 17) % 50), score: ["650–699", "700–749", "750–799", "800–849"][(i + 1) % 4], type: ["Personal", "LAP", "Business", "Home"][i % 4],
}));
const CAP = 10;

export function RinDexDemo() {
  const [st, setSt] = useLocal("rinkram_rindex", { credits: 60, req: {}, used: 0 });
  const [asBorrower, setAsB] = useState(false);
  const [f, setF] = useState({ city: "", score: "", docs: 0 });
  const list = useMemo(() => CARDS.filter((c) => (!f.city || c.city === f.city) && (!f.score || c.score === f.score) && c.docs >= f.docs), [f]);
  const request = (id) => {
    if (st.used >= CAP) return toast.error("Daily request cap reached (mock)");
    setSt({ ...st, used: st.used + 1, req: { ...st.req, [id]: "pending" } }); toast("Request sent", { description: "The borrower decides. Nothing unlocks without a yes." });
  };
  const decide = (id, d) => {
    if (d === "accepted" && st.credits < 1) return toast.error("No credits left (mock)");
    setSt({ ...st, credits: d === "accepted" ? st.credits - 1 : st.credits, req: { ...st.req, [id]: d } });
    toast(d === "accepted" ? "Accepted. One credit used." : d === "blocked" ? "Firm blocked." : "Declined.");
  };
  const reset = () => { setSt({ credits: 60, req: {}, used: 0 }); toast("Demo reset"); };
  const pend = Object.entries(st.req).filter(([, v]) => v === "pending");
  return (
    <DemoShell title="RinDex" lead="Search anonymised cards, request, switch to the borrower to accept, then see the masked unlock. No raw number, no CIR." testid="demo-rindex">
      <div className="mb-6 flex flex-wrap items-center gap-4 rounded-2xl border border-gold/30 bg-panel p-4">
        <div data-testid="credits-meter"><p className="text-sm text-ink3">Credits</p><p className="mono text-2xl text-v600"><span data-testid="credits-val">{st.credits}</span><span className="text-sm text-ink3"> / 60</span></p></div>
        <div><p className="text-sm text-ink3">Requests today</p><p className="mono text-2xl" data-testid="cap-val">{st.used}<span className="text-sm text-ink3"> / {CAP} cap</span></p></div>
        <div className="ml-auto flex items-center gap-3"><span className="text-sm">Act as borrower</span><Switch on={asBorrower} onChange={setAsB} label="Act as borrower" testid="act-as-borrower" /><button type="button" className="min-h-[44px] text-sm text-ink3 underline" onClick={reset}>Reset demo</button></div>
      </div>
      {asBorrower ? (
        <Panel title="Borrower inbox" testid="borrower-inbox"><p className="mt-2 text-sm text-ink3">Requests from partners. Your real number is never shown to them.</p>
          {pend.length === 0 ? <p className="mt-6 text-ink2">No pending requests. Send one from the partner view.</p> : <ul className="mt-4 divide-y divide-ink/10">{pend.map(([id]) => <li key={id} className="flex flex-wrap items-center gap-3 py-4"><span className="flex-1">Meridian Capital &amp; Loans DSA wants to open card <span className="mono text-v500">{id}</span>.</span><Btn size="sm" onClick={() => decide(id, "accepted")} data-testid={`accept-${id}`}>Accept</Btn><Btn size="sm" variant="ghost" onClick={() => decide(id, "declined")}>Decline</Btn><Btn size="sm" variant="ghost" onClick={() => decide(id, "blocked")} data-testid={`block-${id}`}><Ban size={14} />Block this firm</Btn></li>)}</ul>}</Panel>
      ) : (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-3" data-testid="rindex-filters">
            <div><label className="label" htmlFor="f-city">City</label><NiceSelect id="f-city" className="input" value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })} data-testid="rf-city"><option value="">Any</option>{CITIES.map((c) => <option key={c}>{c}</option>)}</NiceSelect></div>
            <div><label className="label" htmlFor="f-score">Bureau Score Band</label><NiceSelect id="f-score" className="input" value={f.score} onChange={(e) => setF({ ...f, score: e.target.value })}><option value="">Any</option>{["650–699", "700–749", "750–799", "800–849"].map((c) => <option key={c}>{c}</option>)}</NiceSelect></div>
            <div><label className="label" htmlFor="f-docs">Doc readiness at least {f.docs}%</label><input id="f-docs" type="range" min={0} max={90} step={10} value={f.docs} onChange={(e) => setF({ ...f, docs: +e.target.value })} className="h-11 w-full accent-[#2563EB]" /></div>
          </div>
          <p className="mb-3 text-ink2" aria-live="polite">{list.length} anonymised cards</p>
          <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3" data-testid="rindex-cards">{list.map((c) => { const s = st.req[c.id]; return (
            <li key={c.id} className="card-flat p-5" data-testid={`rcard-${c.id}`}>
              <div className="flex items-center justify-between"><p className="mono text-v500">{c.id}</p><Badge tone="mute">{c.type}</Badge></div>
              <dl className="mt-3 grid grid-cols-2 gap-2 text-sm"><div><dt className="text-ink3">Amount</dt><dd>{c.amount}</dd></div><div><dt className="text-ink3">City</dt><dd>{c.city}</dd></div><div><dt className="text-ink3">Income band</dt><dd>{c.income}</dd></div><div><dt className="text-ink3">Doc readiness</dt><dd>{c.docs}%</dd></div><div className="col-span-2"><dt className="text-ink3">Bureau Score Band</dt><dd className="mono">{c.score}</dd></div></dl>
              {!s && <Btn size="sm" className="mt-4 w-full" onClick={() => request(c.id)} data-testid={`request-${c.id}`}>Request</Btn>}
              {s === "pending" && <p className="mt-4 text-sm text-warn" data-testid={`state-${c.id}`}>Pending. Switch to “Act as borrower” to accept.</p>}
              {(s === "declined" || s === "blocked") && <p className="mt-4 text-sm text-ink3" data-testid={`state-${c.id}`}>{s === "blocked" ? "Blocked by borrower." : "Declined. No credit used."}</p>}
              {s === "accepted" && (
                <div className="mt-4 rounded-xl border border-ok/40 bg-ok/5 p-3 text-sm" data-testid={`unlocked-${c.id}`}><p className="flex items-center gap-2 font-semibold text-ok"><Check size={15} />Unlocked</p><p className="mt-1 text-ink2">Masked line: <span className="mono text-v600">+91 22 4XXX 02{c.id.slice(-2)}</span></p><p className="text-ink2">File pack: PAN (masked), income proof, 6-month statement.</p><p className="mt-1 flex items-center gap-1.5 text-sm text-ink3"><Lock size={12} />Bureau CIR is not attached.</p></div>)}
            </li>); })}</ul>
        </>
      )}
      <div className="mt-8"><RailGate topic="RinDex partner seat" role="dsa" /></div>
    </DemoShell>
  );
}
