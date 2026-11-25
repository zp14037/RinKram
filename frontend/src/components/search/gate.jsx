import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Btn, Modal } from "@/components/ui/kit";
import { FREE, bumpCount, getCount, resetCount, useCount } from "@/lib/mockSearch";

const COPY = {
  borrower: { title: "You've used your 3 sample searches", to: "/pricing#borrowers", body: "Conversational search is capped at 3 per device in this preview. The public directory, the personalised rank demo, one-form apply and masked contact all stay free. The optional Credit Readiness Coach is the only borrower plan, and it is Subject to legal review." },
  partner: { title: "You've used your 3 sample searches", to: "/pricing#partners", body: "Partner search is capped at 3 per device in this preview. Seeing and unlocking borrower files needs a RinDex plan (estimates on the pricing page). Lenders have their own plans, and rank is never for sale." },
};

export function UpgradeModal({ kind, open, onOpenChange, locked }) {
  const nav = useNavigate();
  const t = useRef(null);
  const c = COPY[kind];
  useEffect(() => {
    if (!open) return clearTimeout(t.current);
    t.current = setTimeout(() => { onOpenChange(false); nav(c.to); }, 9000);
    return () => clearTimeout(t.current);
  }, [open]); // eslint-disable-line
  return (
    <Modal open={open} onOpenChange={onOpenChange} title={locked ? "Unlock with a RinDex plan" : c.title} testid={`upgrade-modal-${kind}`}>
      <p className="text-ink2">{locked ? "Names, numbers and documents stay locked until a borrower accepts and you hold a RinDex seat. Never a bureau CIR. This is a waitlist and pricing page, not a checkout." : c.body}</p>
      <p className="mt-3 text-sm text-ink3">We'll take you to pricing in a few seconds. Stay here if you'd rather keep browsing.</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Btn onClick={() => { clearTimeout(t.current); onOpenChange(false); nav(c.to); }} data-testid="upgrade-go">See plans</Btn>
        {kind === "partner" && <Btn variant="ghost" onClick={() => { onOpenChange(false); nav("/pricing#lenders"); }}>Lender plans</Btn>}
        <Btn variant="ghost" onClick={() => { clearTimeout(t.current); onOpenChange(false); }} data-testid="upgrade-stay">Stay here</Btn>
      </div>
    </Modal>
  );
}

export function useGate(kind) {
  const count = useCount(kind);
  const [open, setOpen] = useState(false);
  const attempt = (run) => {
    if (getCount(kind) >= FREE) { setOpen(true); return false; }
    bumpCount(kind); run(); return true;
  };
  return { count, left: Math.max(0, FREE - count), attempt, open, setOpen };
}

export function GateFooter({ kind, left }) {
  return (
    <p className="mt-3 flex flex-wrap items-center gap-x-3 text-sm text-ink3" data-testid={`credits-${kind}`}>
      <span data-testid={`left-${kind}`}>{left} of {FREE} sample searches left on this device.</span>
      <button type="button" className="min-h-[44px] underline hover:text-v600" onClick={() => resetCount(kind)} data-testid={`reset-${kind}`}>Reset sample searches</button>
    </p>
  );
}
