import React, { useState } from "react";
import { PhoneCall, Send } from "lucide-react";
import { toast } from "sonner";
import { Btn, Modal, Badge } from "@/components/ui/kit";
import { DemoShell, Panel, useScramble } from "@/components/demos/shared";
import { cn } from "@/lib/fmt";

const REPLIES = ["Thanks, Meera. We have your masked file. Could you confirm the loan purpose?", "Noted. Foreclosure after 12 months carries no charge in this sample policy.", "Great. For e-sign and mandate we will need your direct number released, with your consent."];
const now = () => new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

export function MaskedContact() {
  const [msgs, setMsgs] = useState([{ f: "bank", t: "Hello Meera, this is Bank B (sample). Your file reached us through RinKram." }]);
  const [txt, setTxt] = useState("");
  const [ev, setEv] = useState([{ t: now(), l: "Thread opened on a virtual line" }]);
  const [audit, setAudit] = useState([{ t: now(), l: "Mask on. Real number hidden from Bank B (sample)." }]);
  const [rel, setRel] = useState(false);
  const [ask, setAsk] = useState(false);
  const [run, setRun] = useState(1);
  const [n, setN] = useState(0);
  const line = useScramble("+91 22 4XXX 0147", run);
  const log = (l) => setAudit((a) => [{ t: now(), l }, ...a]);
  const send = (e) => {
    e.preventDefault(); if (!txt.trim()) return;
    setMsgs((m) => [...m, { f: "you", t: txt }]); setTxt("");
    const r = REPLIES[Math.min(n, REPLIES.length - 1)]; setN(n + 1);
    setTimeout(() => setMsgs((m) => [...m, { f: "bank", t: r }]), 700);
  };
  const call = () => { setEv((x) => [{ t: now(), l: "Call on RinKram line. Bank B saw the virtual number only." }, ...x]); log("Call routed through the RinKram line."); toast("Call simulated on the RinKram line"); };
  const release = () => { setRel(true); setAsk(false); setEv((x) => [{ t: now(), l: "Number released to Bank B only, for e-sign / mandate." }, ...x]); log("Consent: release number to Bank B (sample) only, for e-sign / mandate."); };
  const revoke = () => { setRel(false); setEv((x) => [{ t: now(), l: "Release revoked." }, ...x]); log("Revoked: Bank B can no longer see the number."); };
  return (
    <DemoShell title="Masked contact" lead="A thread, a virtual number, and a consent step before anything real is released." testid="demo-masked">
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Panel title="Thread with Bank B (sample)">
          <div className="mt-4 max-h-[22rem] min-h-[16rem] space-y-3 overflow-y-auto rounded-xl bg-navy p-4" data-lenis-prevent data-testid="thread" aria-live="polite">
            {msgs.map((m, i) => <div key={i} className={cn("max-w-[85%] rounded-2xl px-4 py-2.5 text-[15px]", m.f === "you" ? "ml-auto bg-v600 text-white" : "bg-panel2")}>{m.t}</div>)}
          </div>
          <form onSubmit={send} className="mt-3 flex gap-2"><label className="sr-only" htmlFor="msg">Message</label><input id="msg" className="input" value={txt} onChange={(e) => setTxt(e.target.value)} placeholder="Write a message" data-testid="msg-input" /><button className="btn btn-primary" aria-label="Send" data-testid="msg-send"><Send size={16} /></button></form>
          <div className="mt-3 flex flex-wrap gap-2"><Btn variant="ghost" size="sm" onClick={call} data-testid="call-btn"><PhoneCall size={14} />Call on RinKram line</Btn><Btn variant="ghost" size="sm" onClick={() => setAsk(true)} disabled={rel} data-testid="release-btn" style={rel ? { opacity: 0.4, pointerEvents: "none" } : undefined}>Release my number…</Btn>{rel && <Btn variant="ghost" size="sm" onClick={revoke} data-testid="revoke-btn">Revoke</Btn>}</div>
        </Panel>
        <div className="space-y-6">
          <Panel title="Your line" testid="virtual-number"><p className="mono mt-3 text-sm text-ink3 line-through">+91 98XXX XXXXX</p><p className="mono text-xl text-goldsoft" data-testid="virtual-line">{line}</p><div className="mt-2 flex items-center gap-2"><Badge tone={rel ? "warn" : "ok"}>{rel ? "Released to Bank B only" : "Masked"}</Badge><button className="min-h-[44px] text-xs font-semibold text-gold underline" onClick={() => setRun((r) => r + 1)}>Replay</button></div></Panel>
          <Panel title="Timeline"><ol className="mt-3 space-y-2 text-sm" data-testid="timeline">{ev.map((e, i) => <li key={i} className="flex gap-3"><span className="mono text-ink3">{e.t}</span><span className="text-ink2">{e.l}</span></li>)}</ol></Panel>
          <Panel title="Audit log"><ul className="mt-3 space-y-2 text-sm" data-testid="audit-log">{audit.map((e, i) => <li key={i} className="flex gap-3"><span className="mono text-ink3">{e.t}</span><span className="text-ink2">{e.l}</span></li>)}</ul></Panel>
        </div>
      </div>
      <Modal open={ask} onOpenChange={setAsk} title="Release number to Bank B only" desc="For e-sign / mandate only. You can revoke this at any time." testid="consent-modal">
        <p className="text-sm text-ink2">Bank B (sample) will see your real number. No other firm will. This is recorded in your audit log. Nothing is pre-ticked.</p>
        <div className="mt-5 flex gap-3"><Btn onClick={release} data-testid="consent-release">Release to Bank B only</Btn><Btn variant="ghost" onClick={() => setAsk(false)}>Not now</Btn></div>
      </Modal>
    </DemoShell>
  );
}
