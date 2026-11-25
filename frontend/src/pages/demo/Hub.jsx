import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowRight, Building2, Users, UserRound } from "lucide-react";
import { Btn, Reveal } from "@/components/ui/kit";
import { DemoShell, ROLE_HOME } from "@/components/demos/shared";
import { useDemoRole } from "@/store";

const CARDS = [
  ["borrower", UserRound, "Borrower", "Meera, freelance designer, Mumbai, a ₹5 lakh personal loan. Rank, apply, mask, copilot.", "Enter borrower demo"],
  ["dsa", Users, "DSA / broker", "Search anonymised cards in Resdex, request, wait for the borrower, work the pack, track payouts.", "Enter DSA demo"],
  ["lender", Building2, "Lender ops", "Publish a dated policy, receive consented packs, update status. Rank stays unpaid.", "Enter lender demo"],
];
const FLOWS = [
  ["/demo/personalised-rank", "Personalised rank", "Tweak amount and tenure; watch the list re-rank with reasons."],
  ["/demo/apply", "One-form apply", "Vault, shortlist, enquiry-count screen, submit."],
  ["/demo/masked-contact", "Masked contact", "Thread, RinKram line, consent to release, revoke, audit."],
  ["/demo/copilot", "Post-loan copilot", "Prepay explorer, mandate guidance, rate watch, foreclosure checklist."],
  ["/demo/dashboard/borrower", "Borrower dashboard", "Vault completeness, saved lenders, statuses, mask controls."],
  ["/demo/resdex", "Loan Resdex", "Request, borrower accepts, masked unlock, credits and caps."],
  ["/demo/dashboard/dsa", "DSA dashboard", "Pipeline, credits, payout ledger, sub-DSAs."],
  ["/demo/lender-portal", "Lender portal", "Policy publish, incoming packs, status updates."],
];

export function DemoHub() {
  const [role, setRole] = useDemoRole();
  const nav = useNavigate();
  return (
    <DemoShell title="Choose who you are." eyebrow="Product demos" lead="Everything here is clickable and runs on local sample data. There is no login: entering a demo just remembers a preview role on this device." testid="demo-hub">
      <div className="grid gap-5 md:grid-cols-3">
        {CARDS.map(([k, I, t, d, c], i) => (
          <Reveal key={k} delay={i * 0.07}><div className="card-lux flex h-full flex-col p-6"><I className="text-gold" /><h2 className="mt-4 font-display text-2xl">{t}</h2><p className="mt-2 flex-1 text-ink2">{d}</p>
            <Btn className="mt-5" onClick={() => { setRole(k); nav(ROLE_HOME[k]); }} data-testid={`enter-${k}`}>{c} <ArrowRight size={15} /></Btn>
            {role === k && <p className="mt-2 text-xs text-ok">Current preview role</p>}</div></Reveal>
        ))}
      </div>
      <h2 className="h1 mt-16">Or jump to a flow</h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FLOWS.map(([to, t, d]) => <li key={to}><Link to={to} className="card-lux block h-full p-5" data-testid={`flow-${to.split("/").pop()}`}><h3 className="font-display text-lg">{t}</h3><p className="mt-1 text-sm text-ink2">{d}</p></Link></li>)}
      </ul>
    </DemoShell>
  );
}
