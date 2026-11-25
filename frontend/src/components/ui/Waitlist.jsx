import React, { createContext, useContext, useState } from "react";
import { toast } from "sonner";
import { Modal } from "@/components/ui/kit";
import { saveWaitlist, getWaitlist, clearWaitlist } from "@/services";
import { WAITLIST_MSG } from "@/data/constants";

const Ctx = createContext(() => {});
export const useWaitlist = () => useContext(Ctx);

const ROLES = [["borrower", "Borrower"], ["dsa", "DSA / broker"], ["lender", "Lender"], ["investor", "Investor"], ["other", "Other"]];

export function WaitlistForm({ defaultRole = "borrower", topic = "", onDone, compact }) {
  const [f, setF] = useState({ name: "", email: "", phone: "", role: defaultRole, message: "" });
  const [err, setErr] = useState({});
  const [saved, setSaved] = useState(getWaitlist().length);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (f.name.trim().length < 2) er.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = "Please enter a valid email.";
    if (f.phone && !/^[+\d][\d\s-]{7,14}$/.test(f.phone)) er.phone = "Enter a valid phone or leave it empty.";
    setErr(er);
    if (Object.keys(er).length) return;
    setSaved(saveWaitlist({ ...f, topic }));
    toast.success("You're on the list", { description: WAITLIST_MSG });
    setF({ ...f, name: "", email: "", phone: "", message: "" });
    onDone?.();
  };
  const fld = (id, label, type = "text", extra = {}) => (
    <div>
      <label className="label" htmlFor={`wl-${id}`}>{label}</label>
      <input id={`wl-${id}`} data-testid={`waitlist-${id}`} className="input" type={type} value={f[id]} onChange={set(id)} aria-invalid={!!err[id]} aria-describedby={err[id] ? `wl-${id}-e` : undefined} {...extra} />
      {err[id] && <p id={`wl-${id}-e`} className="mt-1 text-sm text-bad">{err[id]}</p>}
    </div>
  );
  return (
    <form onSubmit={submit} noValidate className="space-y-4" data-testid="waitlist-form">
      {topic && <p className="mono text-sm text-v500">Interest: {topic}</p>}
      <div className={compact ? "space-y-4" : "grid gap-4 sm:grid-cols-2"}>
        {fld("name", "Full name", "text", { autoComplete: "name" })}
        {fld("email", "Email", "email", { autoComplete: "email" })}
        {fld("phone", "Phone (optional)", "tel", { autoComplete: "tel" })}
        <div>
          <label className="label" htmlFor="wl-role">I am a</label>
          <select id="wl-role" data-testid="waitlist-role" className="input" value={f.role} onChange={set("role")}>{ROLES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
        </div>
      </div>
      <div>
        <label className="label" htmlFor="wl-message">Message (optional)</label>
        <textarea id="wl-message" data-testid="waitlist-message" className="input min-h-[96px]" value={f.message} onChange={set("message")} />
      </div>
      <button type="submit" className="btn btn-primary w-full sm:w-auto" data-testid="waitlist-submit">Join the waitlist</button>
      <p className="text-sm text-ink3">{WAITLIST_MSG} No network request is made.</p>
      {saved > 0 && (
        <p className="text-sm text-ink3" data-testid="waitlist-local-note">{saved} entr{saved === 1 ? "y" : "ies"} saved on this device.{" "}
          <button type="button" className="underline hover:text-v600" data-testid="waitlist-clear" onClick={() => { clearWaitlist(); setSaved(0); toast("On-device data cleared"); }}>Clear on-device data</button>
        </p>
      )}
    </form>
  );
}

export function WaitlistProvider({ children }) {
  const [st, setSt] = useState({ open: false, role: "borrower", topic: "", title: "Join the waitlist" });
  const open = (o = {}) => setSt({ open: true, role: "borrower", topic: "", title: "Join the waitlist", ...o });
  return (
    <Ctx.Provider value={open}>
      {children}
      <Modal open={st.open} onOpenChange={(v) => setSt({ ...st, open: v })} title={st.title} desc="This opens a waitlist, not a checkout. No card details are requested, ever." testid="waitlist-modal">
        {st.note && <p className="mb-3 rounded-lg border border-warn/30 bg-warn/5 p-3 text-sm text-warn">{st.note}</p>}
        <WaitlistForm key={st.topic + st.open} defaultRole={st.role} topic={st.topic} compact onDone={() => setSt({ ...st, open: false })} />
      </Modal>
    </Ctx.Provider>
  );
}
