import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Lock } from "lucide-react";
import { Btn, Eyebrow, MaskLines, Page } from "@/components/ui/kit";
import { useWaitlist } from "@/components/ui/Waitlist";
import { useDemoRole, useReducedMotion } from "@/store";
import { cn } from "@/lib/fmt";

export function useScramble(target, run) {
  const [txt, setTxt] = useState("+91 98XXX XXXXX");
  const rm = useReducedMotion();
  useEffect(() => {
    if (run === 0) return;
    if (rm) return setTxt(target);
    let n = 0;
    const id = setInterval(() => {
      n++; const settle = Math.floor(n / 2.2);
      setTxt(target.split("").map((c, i) => (/\d/.test(c) && i >= settle ? String(Math.floor(Math.random() * 10)) : c)).join(""));
      if (settle >= target.length) { clearInterval(id); setTxt(target); }
    }, 55);
    return () => clearInterval(id);
  }, [run, target, rm]);
  return txt;
}

const ROLES = [["borrower", "Borrower", "/demo/dashboard/borrower"], ["dsa", "DSA / broker", "/demo/dashboard/dsa"], ["lender", "Lender ops", "/demo/lender-portal"]];
export const ROLE_HOME = Object.fromEntries(ROLES.map(([k, , to]) => [k, to]));

export function DemoShell({ title, eyebrow = "Interactive demo", lead, desc, children, testid }) {
  const [role, setRole] = useDemoRole();
  return (
    <Page title={title} desc={desc || lead}>
      <section className="wash grain relative overflow-hidden pt-32 pb-10 lg:pt-40">
        <div className="container-x relative z-10">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="display mt-4 max-w-4xl !text-[clamp(2.1rem,6.4vw,4.2rem)]"><MaskLines lines={[title]} /></h1>
          {lead && <p className="mt-5 max-w-2xl text-lg text-ink2">{lead}</p>}
          <div className="mt-6 flex flex-wrap items-center gap-2" data-testid="demo-bar">
            <span className="chip border-ok/40 text-ok">Direct Rail · Verified Benchmarks</span>
            <span className="text-sm text-ink3">Preview as</span>
            {ROLES.map(([k, l]) => <button key={k} type="button" className="chip chip-btn" aria-pressed={role === k} data-testid={`role-${k}`} onClick={() => setRole(k)}>{l}</button>)}
            <Link to="/" className="ml-auto text-sm font-semibold text-v500 underline underline-offset-4" data-testid="leave-demo">Leave demo</Link>
          </div>
        </div>
      </section>
      <div className="container-x py-10 lg:py-14" data-testid={testid}>{children}</div>
    </Page>
  );
}

export function RailGate({ title = "This would require a verified partner seat when the rail is live.", body, topic, role = "other", cta = "Start waitlist" }) {
  const wl = useWaitlist();
  return (
    <div className="relative overflow-hidden rounded-2xl border border-gold/35 bg-gradient-to-br from-n700 to-v800 p-6" data-testid="rail-gate">
      <Lock size={18} className="text-v500" />
      <p className="mt-3 font-display text-xl">{title}</p>
      {body && <p className="mt-2 text-sm text-ink2">{body}</p>}
      <Btn size="sm" className="mt-4" onClick={() => wl({ topic, role, title: "Start the waitlist", note: "The rail is not live. This is a waitlist, not a checkout." })} data-testid="gate-waitlist">{cta}</Btn>
    </div>
  );
}

export const Panel = ({ title, children, className = "", testid }) => (
  <section className={cn("card-flat p-5 lg:p-6", className)} data-testid={testid}>{title && <h2 className="font-display text-xl">{title}</h2>}{children}</section>
);

export const Switch = ({ on, onChange, label, testid }) => (
  <button type="button" role="switch" aria-checked={on} aria-label={label} data-testid={testid} onClick={() => onChange(!on)} className="relative h-8 w-14 shrink-0 rounded-full border border-gold/40 bg-navy"><span className={cn("absolute top-1 h-6 w-6 rounded-full transition-all", on ? "left-7 bg-gold" : "left-1 bg-ink3")} /></button>
);
