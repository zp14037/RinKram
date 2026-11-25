import React, { useMemo, useState } from "react";
import { toast } from "sonner";
import { Btn, Accordion, Badge } from "@/components/ui/kit";
import { DemoShell, Panel, Switch, RailGate } from "@/components/demos/shared";
import { emi, inr } from "@/lib/fmt";
import { useLocal } from "@/store";

const P0 = 500000, APR = 13.5, N = 48, PAID = 14;
export function Copilot() {
  const [extra, setExtra] = useState(100000);
  const [watch, setWatch] = useState(true);
  const [chk, setChk] = useLocal("rinkram_foreclosure_chk", []);
  const calc = useMemo(() => {
    const r = APR / 1200, e = emi(P0, APR, N);
    let bal = P0; for (let i = 0; i < PAID; i++) bal = bal * (1 + r) - e;
    const rem = N - PAID, interestLeft = e * rem - bal;
    const nb = bal - extra;
    const months = nb <= 0 ? 0 : Math.ceil(Math.log(e / (e - nb * r)) / Math.log(1 + r));
    const newInterest = nb <= 0 ? 0 : e * months - nb;
    return { e, bal, rem, interestLeft, months, saved: interestLeft - newInterest, cut: rem - months };
  }, [extra]);
  const items = ["Ask for a written foreclosure statement", "Check for any foreclosure charge in the KFS", "Confirm the exact payoff amount and date", "Pay only into the lender's official account", "Get a no-dues certificate and the lien release", "Cancel the auto-debit mandate after closure"];
  return (
    <DemoShell title="Post-loan copilot" lead="After the loan: prepay with eyes open, cancel mandates cleanly, and notice when a rate did not fall." testid="demo-copilot">
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Your sample loan" testid="loan-card"><p className="mono mt-3 text-4xl text-goldsoft">{inr(P0)}</p><p className="text-ink3">Sample Bank · {APR}% · {N} months · {PAID} paid</p><dl className="mt-4 grid grid-cols-2 gap-4 text-sm"><div><dt className="text-ink3">EMI</dt><dd className="mono">{inr(calc.e)}</dd></div><div><dt className="text-ink3">Outstanding</dt><dd className="mono" data-testid="outstanding">{inr(calc.bal)}</dd></div></dl><Badge tone="warn">Illustrative figures</Badge></Panel>
        <Panel title="Prepay explorer" testid="prepay"><label className="label mt-4" htmlFor="extra">Part-prepayment: <span className="mono text-gold" data-testid="extra-val">{inr(extra)}</span></label><input id="extra" type="range" min={0} max={Math.round(calc.bal / 10000) * 10000} step={10000} value={extra} onChange={(e) => setExtra(+e.target.value)} className="h-11 w-full accent-[#8B5CFF]" data-testid="extra-range" />
          <div className="mt-4 grid grid-cols-2 gap-4"><div><p className="text-sm text-ink3">Interest saved</p><p className="mono text-2xl text-ok" data-testid="interest-saved">{inr(Math.max(0, calc.saved))}</p></div><div><p className="text-sm text-ink3">Months cut</p><p className="mono text-2xl text-ok" data-testid="months-cut">{calc.cut}</p></div></div><p className="mt-3 text-xs text-ink3">Assumes the same EMI and no prepayment charge. Check your KFS.</p></Panel>
        <Panel title="Mandate: cancel guidance"><Accordion className="mt-3" testid="mandate" items={[["Before you cancel", "Make sure the loan is closed or you have another repayment route lined up. A bounced instalment can cost you."], ["How to cancel", "Write to the lender and your bank, quoting the mandate reference. Keep the acknowledgement."], ["If it keeps debiting", "Escalate through the lender's grievance route and then the bank. RinKram does not move money."]]} /></Panel>
        <Panel title="“Rate did not fall” watch"><div className="mt-3 flex items-center justify-between gap-4"><p className="text-ink2">Watch my floating rate against the benchmark.</p><Switch on={watch} onChange={setWatch} label="Rate watch" testid="rate-watch" /></div>{watch && <p className="mt-4 rounded-lg border border-warn/30 bg-warn/5 p-3 text-sm text-warn" data-testid="rate-alert">Sample alert: the benchmark moved down 0.25% last quarter but your rate did not. You could ask your lender to reprice.</p>}</Panel>
        <Panel title="Foreclosure checklist" testid="forecl"><ul className="mt-3 space-y-1">{items.map((t) => <li key={t}><label className="flex min-h-[44px] cursor-pointer items-center gap-3"><input type="checkbox" className="h-5 w-5 accent-[#8B5CFF]" checked={chk.includes(t)} onChange={() => setChk((c) => (c.includes(t) ? c.filter((x) => x !== t) : [...c, t]))} />{t}</label></li>)}</ul><p className="mono mt-2 text-xs text-gold">{chk.length}/{items.length} done</p></Panel>
        <Panel title="CMS link-out"><p className="mt-3 text-ink2">Credit management links would open the lender's official portal.</p><Btn variant="ghost" size="sm" className="mt-4" onClick={() => toast("Placeholder", { description: "CMS link-outs are placeholders in this build." })} data-testid="cms-link">Open lender portal (placeholder)</Btn></Panel>
      </div>
      <div className="mt-6"><RailGate title="Live tracking needs a connected loan." body="Real loan data would come in through an Account Aggregator link when the rail is live." topic="Post-loan copilot" role="borrower" /></div>
    </DemoShell>
  );
}
