import React, { createContext, useContext, useState } from "react";
import { CheckCircle2, Clock, PhoneCall, ShieldCheck, Sparkles, X, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { Badge, Btn, Modal } from "@/components/ui/kit";
import { cn } from "@/lib/fmt";

const ConciergeCtx = createContext(() => {});
export const useConcierge = () => useContext(ConciergeCtx);

const DESKS = [
  {
    id: "retail",
    name: "FastTrack Retail Loan Concierge",
    fee: "₹1,499",
    sla: "48–72 Hours",
    guarantee: "100% Money-Back SLA Guarantee",
    summary: "Dedicated Underwriter + Bank Branch Head Escrow Submission + 0 Spam Calls",
  },
  {
    id: "msme",
    name: "MSME & Commercial Debt Desk",
    fee: "₹4,999",
    sla: "5 Business Days",
    guarantee: "Priority Credit Committee Presentation",
    summary: "Working Capital Audit + GST Reconciliation + CGTMSE Structuring up to ₹10 Cr",
  },
  {
    id: "ecb",
    name: "RBI ECB Regulatory Desk",
    fee: "₹34,999 ($420)",
    sla: "5–7 Business Days",
    guarantee: "Full RBI LRN Generation Filing",
    summary: "Form ECB Preparation + AD-I Bank Liaison + SOFR Hedging & Offshore Term Sheets",
  },
  {
    id: "fdi",
    name: "FDI Equity & FIRMS Filing Desk",
    fee: "₹29,999 ($360)",
    sla: "3–5 Business Days",
    guarantee: "FEMA Certified Valuation & Reporting",
    summary: "FIRC Acquisition + Form FC-GPR on RBI FIRMS Portal + CA DCF Fair Valuation",
  },
  {
    id: "company",
    name: "Turnkey Global Company & Banking",
    fee: "$699 (~₹58,000)",
    sla: "3–5 Business Days",
    guarantee: "Remote Corporate Bank Pre-Approval",
    summary: "Delaware C-Corp / SG ACRA / Dubai Setup + Tax ID (EIN) + Mercury / Airwallex Account",
  },
];

export function ConciergeModal({ open, onOpenChange, initialDesk = "retail", initialNote = "" }) {
  const [selectedDeskId, setSelectedDeskId] = useState(initialDesk);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    amount: "",
    jurisdiction: "India",
    notes: initialNote || "",
  });
  const [confirmed, setConfirmed] = useState(false);
  const [bookingRef, setBookingRef] = useState("");

  const desk = DESKS.find((d) => d.id === selectedDeskId) || DESKS[0];

  const handleSelectDesk = (id) => {
    setSelectedDeskId(id);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error("Please enter your name and contact number.");
      return;
    }

    const refNumber = `RK-CON-${Math.floor(100000 + Math.random() * 900000)}`;
    const booking = {
      ref: refNumber,
      desk: desk.name,
      fee: desk.fee,
      date: new Date().toISOString(),
      ...form,
    };

    try {
      const existing = JSON.parse(localStorage.getItem("rinkram_concierge_bookings") || "[]");
      existing.unshift(booking);
      localStorage.setItem("rinkram_concierge_bookings", JSON.stringify(existing));
    } catch {
      // Local storage fallback
    }

    setBookingRef(refNumber);
    setConfirmed(true);
    toast.success("Turnkey Concierge Booked!", {
      description: `Your booking ID is ${refNumber}. Senior underwriter assigned.`,
    });
  };

  const handleReset = () => {
    setConfirmed(false);
    setBookingRef("");
    onOpenChange(false);
  };

  return (
    <Modal
      open={open}
      onOpenChange={(v) => {
        if (!v) setConfirmed(false);
        onOpenChange(v);
      }}
      title="RinKram Turnkey Concierge Desk"
      testid="concierge-booking-modal"
    >
      {!confirmed ? (
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#BFD9FF] bg-[#F2F7FF] p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0066FF]">
              <Sparkles size={14} /> White-Glove Simplicity Guarantee
            </div>
            <p className="mt-1 text-sm font-medium text-ink">
              We handle bank branch managers, underwriting dockets, and RBI filings so you don't have to.
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-ink2 sm:grid-cols-3">
              <span className="flex items-center gap-1.5 font-medium"><PhoneCall size={13} className="text-[#0066FF]" /> 0 Telemarketing Spam</span>
              <span className="flex items-center gap-1.5 font-medium"><Clock size={13} className="text-[#0066FF]" /> Assigned in 15 mins</span>
              <span className="flex items-center gap-1.5 font-medium"><ShieldCheck size={13} className="text-[#0E471E]" /> 100% SLA Guarantee</span>
            </div>
          </div>

          <div>
            <label className="label mb-2 block font-semibold">Select Turnkey Desk</label>
            <div className="grid gap-2 sm:grid-cols-2">
              {DESKS.map((d) => {
                const active = d.id === selectedDeskId;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => handleSelectDesk(d.id)}
                    className={cn(
                      "flex flex-col rounded-xl border p-3 text-left transition-[border-color,background-color]",
                      active
                        ? "border-[#0066FF] bg-white shadow-sm ring-2 ring-[#0066FF]/20"
                        : "border-ink/10 bg-panel hover:border-ink/25"
                    )}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-ink">{d.name}</span>
                      <span className="rounded bg-[#F2F7FF] px-1.5 py-0.5 text-xs font-bold text-[#0066FF]">{d.fee}</span>
                    </div>
                    <span className="mt-1 text-[11px] text-ink3">{d.sla} · {d.guarantee}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="con-name">Your Full Name *</label>
                <input
                  id="con-name"
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  className="input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div>
                <label className="label" htmlFor="con-phone">WhatsApp / Phone *</label>
                <input
                  id="con-phone"
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  className="input"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="con-email">Email Address</label>
                <input
                  id="con-email"
                  type="email"
                  placeholder="rahul@company.com"
                  className="input"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div>
                <label className="label" htmlFor="con-amount">Loan or Facility Size</label>
                <input
                  id="con-amount"
                  type="text"
                  placeholder="e.g. ₹50 Lakhs / $5M"
                  className="input"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="label" htmlFor="con-notes">Specific Requirement or Bottleneck (Optional)</label>
              <textarea
                id="con-notes"
                rows={2}
                placeholder="e.g. Need quick sanction for commercial machinery purchase / Form ECB filing for $2M debt..."
                className="input text-sm"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
            </div>

            <div className="rounded-xl border border-ink/10 bg-panel2 p-3 text-xs text-ink2">
              <span className="font-semibold text-ink">Turnkey Pricing: </span>
              {desk.fee} flat fee. No hidden commissions. Fee is only payable upon assigned officer file docket review.
            </div>

            <Btn type="submit" className="w-full">
              Confirm &amp; Book {desk.name} <ArrowRight size={16} />
            </Btn>
          </form>
        </div>
      ) : (
        <div className="space-y-6 text-center py-4" data-testid="concierge-confirmed">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#EBF7EE] text-[#0E471E]">
            <CheckCircle2 size={36} />
          </div>
          <div>
            <Badge tone="ok">Booking Confirmed</Badge>
            <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
              Turnkey Desk Activated
            </h3>
            <p className="mt-1 text-sm text-ink2">
              Your Case Reference is <strong className="font-mono text-[#0066FF]">{bookingRef}</strong>
            </p>
          </div>

          <div className="rounded-2xl border border-ink/10 bg-panel2 p-4 text-left text-sm space-y-2">
            <div className="flex justify-between border-b border-ink/10 pb-2">
              <span className="text-ink3">Service Desk:</span>
              <span className="font-semibold text-ink">{desk.name}</span>
            </div>
            <div className="flex justify-between border-b border-ink/10 pb-2">
              <span className="text-ink3">Turnaround SLA:</span>
              <span className="font-semibold text-[#0066FF]">{desk.sla}</span>
            </div>
            <div className="flex justify-between border-b border-ink/10 pb-2">
              <span className="text-ink3">Assigned Underwriter:</span>
              <span className="font-semibold text-[#0E471E]">Senior Desk Officer (15m response)</span>
            </div>
            <div className="flex justify-between pt-1">
              <span className="text-ink3">Privacy Safeguard:</span>
              <span className="font-semibold text-ink">Single-point masked line active</span>
            </div>
          </div>

          <p className="text-xs text-ink3">
            Our officer will initiate secure contact on your provided WhatsApp number within 15 minutes.
          </p>

          <Btn onClick={handleReset} className="w-full">
            Done
          </Btn>
        </div>
      )}
    </Modal>
  );
}

export function ConciergeProvider({ children }) {
  const [state, setState] = useState({
    open: false,
    initialDesk: "retail",
    initialNote: "",
  });

  const openConcierge = (opts = {}) => {
    setState({
      open: true,
      initialDesk: opts.type || "retail",
      initialNote: opts.note || "",
    });
  };

  return (
    <ConciergeCtx.Provider value={openConcierge}>
      {children}
      <ConciergeModal
        open={state.open}
        onOpenChange={(open) => setState((prev) => ({ ...prev, open }))}
        initialDesk={state.initialDesk}
        initialNote={state.initialNote}
      />
    </ConciergeCtx.Provider>
  );
}
