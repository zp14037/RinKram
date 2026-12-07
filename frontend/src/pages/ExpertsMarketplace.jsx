import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  CheckCircle2,
  Clock,
  Globe,
  Lock,
  MapPin,
  MessageSquare,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  UserCheck,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { Btn, Disclaimer, Modal, Page } from "@/components/ui/kit";
import { NerdMatchBanner } from "@/components/ui/NerdSuggestWidget";
import { EXPERT_CATEGORIES, EXPERTS, INITIAL_FILE_SLOTS } from "@/data/experts";
import { cn } from "@/lib/fmt";

function formatMinutes(mins) {
  if (mins <= 0) return "Confirmed";
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h > 0 ? `${h}h ${m}m left` : `${m}m left`;
}

export function ExpertsMarketplace() {
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState(null);
  const [fileState, setFileState] = useState(INITIAL_FILE_SLOTS);
  const navigate = useNavigate();

  // Live countdown ticker (decrements pending slots every 30s for realism)
  useEffect(() => {
    const id = setInterval(() => {
      setFileState((prev) => ({
        ...prev,
        activeSlots: prev.activeSlots.map((s) =>
          s.status === "pending_confirm" && s.minutesLeft > 1
            ? { ...s, minutesLeft: s.minutesLeft - 1 }
            : s
        ),
      }));
    }, 30000);
    return () => clearInterval(id);
  }, []);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return EXPERTS.filter((e) => {
      if (cat !== "all" && e.category !== cat) return false;
      if (!query) return true;
      const hay = `${e.name} ${e.role} ${e.location} ${e.specialties.join(" ")}`.toLowerCase();
      return hay.includes(query);
    });
  }, [cat, q]);

  const confirmSlot = (slotNo) => {
    setFileState((prev) => ({
      ...prev,
      activeSlots: prev.activeSlots.map((s) =>
        s.slotNo === slotNo
          ? { ...s, status: "confirmed", minutesLeft: 0, note: "Confirmed file lock · Reviewing masked docket" }
          : s
      ),
    }));
    toast.success(`Slot #${slotNo} confirmed! Exclusive access locked.`);
  };

  const rotateExpiredSlot = (slotNo) => {
    setFileState((prev) => {
      if (prev.waitQueue.length === 0) {
        toast.info("No more queued DSAs/experts in wait queue.");
        return prev;
      }
      const [nextExpert, ...restQueue] = prev.waitQueue;
      const displaced = prev.activeSlots.find((s) => s.slotNo === slotNo);
      toast.success(
        `Slot #${slotNo} timed out for ${displaced?.name} — rotated to ${nextExpert.name}!`
      );
      return {
        ...prev,
        activeSlots: prev.activeSlots.map((s) =>
          s.slotNo === slotNo
            ? {
                slotNo,
                expertId: nextExpert.expertId,
                name: nextExpert.name,
                role: nextExpert.role,
                status: "pending_confirm",
                minutesLeft: 1440,
                note: "Rotated in · 24h confirmation window started",
              }
            : s
        ),
        waitQueue: displaced
          ? [...restQueue, { expertId: displaced.expertId, name: displaced.name, role: displaced.role }]
          : restQueue,
      };
    });
  };

  const inviteToDealRoom = (expert) => {
    setSelected(null);
    toast.success(`Opened masked deal room with ${expert.name}`);
    navigate(`/messages?expert=${expert.id}`);
  };

  return (
    <Page
      title="CA, CPA, Personal Accountants & Verified DSA Marketplace"
      desc="Hire verified Chartered Accountants, CPAs, Personal Accountants, FEMA specialists, and DSAs in an Upwork-style marketplace."
    >
      {/* Marketplace Hero */}
      <section className="bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#1D4ED8] pt-36 pb-14 text-white lg:pt-40">
        <div className="container-x">
          <div className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1 text-xs font-semibold text-[#93C5FD]">
            <Users size={13} /> Pure marketplace · Zero direct loan processing
          </div>
          <h1 className="mt-4 max-w-4xl font-display text-3xl font-semibold leading-tight text-white sm:text-5xl">
            Hire Verified CAs, CPAs, Personal Accountants &amp; DSAs.
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/85">
            RinKram is strictly a neutral marketplace connecting borrowers and businesses with verified financial professionals and regulated institutions. Browse public profiles, grant time-locked file access to a handful of DSAs, and collaborate inside our masked deal-room chat.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Btn to="/messages">
              <MessageSquare size={15} /> Open Deal Room Chat
            </Btn>
            <a
              href="#time-locked-queue"
              className="inline-flex h-[44px] items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
            >
              <Clock size={14} /> View time-locked file queue
            </a>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="container-x py-10">
        <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 shadow-sm">
          <div className="flex flex-col gap-4">
            <div className="relative w-full max-w-xl">
              <Search size={16} className="absolute left-3.5 top-3.5 text-[#2563EB]" />
              <input
                id="experts-search"
                name="experts-search"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search CA, CPA, FEMA, ITR, CMA, TReDS, Delaware..."
                className="input pl-10"
                data-testid="experts-search"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {EXPERT_CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCat(c.id)}
                  aria-pressed={cat === c.id}
                  className="chip-btn text-xs"
                  data-testid={`expert-cat-${c.id}`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Public Expert Profiles Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3" data-testid="experts-grid">
          {filtered.map((e) => (
            <article
              key={e.id}
              className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-lux transition-[border-color,box-shadow] hover:border-[#2563EB]/45"
              data-testid={`expert-card-${e.id}`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0F172A] font-display text-sm font-bold text-white">
                      {e.name
                        .split(" ")
                        .map((w) => w[0])
                        .slice(0, 2)
                        .join("")}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h2 className="font-display text-lg font-bold text-[#0F172A]">{e.name}</h2>
                        <BadgeCheck size={15} className="shrink-0 text-[#2563EB]" />
                      </div>
                      <p className="text-xs font-medium text-[#64748B]">{e.role}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#475569]">
                  <span className="inline-flex items-center gap-1 font-bold text-[#0F172A]">
                    <Star size={13} className="fill-[#2563EB] text-[#2563EB]" /> {e.rating} ({e.reviewsCount})
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={12} className="text-[#2563EB]" /> {e.location}
                  </span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#334155] line-clamp-3">{e.bio}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {e.specialties.slice(0, 3).map((sp) => (
                    <span
                      key={sp}
                      className="rounded bg-[#EFF6FF] px-2 py-0.5 text-[11px] font-semibold text-[#1E40AF]"
                    >
                      {sp}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t border-[#E2E8F0] pt-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#0F172A]">{e.rateLabel}</span>
                  <span className="text-[#64748B]">{e.totalFilings} completed</span>
                </div>
                <div className="mt-3 flex gap-2">
                  <Btn
                    onClick={() => setSelected(e)}
                    size="sm"
                    variant="ghost"
                    className="flex-1"
                    data-testid={`view-expert-${e.id}`}
                  >
                    Public Profile
                  </Btn>
                  <Btn onClick={() => inviteToDealRoom(e)} size="sm" className="flex-1">
                    Message
                  </Btn>
                </div>
              </div>
            </article>
          ))}
        </div>

        <NerdMatchBanner
          title="Need help picking the right CA, CPA, or verified DSA?"
          description="Tell us whether you need ITR/GST advisory, FEMA/ECB structuring, or time-locked loan file routing and we will suggest the best-fit specialists."
          defaultGoal="experts"
        />
      </section>

      {/* Upwork-Style Time-Locked File Access & Rotation System */}
      <section
        id="time-locked-queue"
        className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-14"
        data-testid="time-locked-queue"
      >
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Upwork-Style Exclusive Routing</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#0F172A]">
                Time-Locked File Access &amp; Auto-Rotation
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569]">
                To eliminate broker spam, a borrower&apos;s masked file is shared with only a <strong>handful of DSAs &amp; CAs ({fileState.maxActiveSlots} active slots max)</strong> for a limited confirmation window. If a DSA fails to confirm in time, their slot expires and automatically rotates to the next queued specialist.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-lg border border-[#BFDBFE] bg-white px-4 py-2 text-xs font-bold text-[#0F172A]">
              <Lock size={14} className="text-[#2563EB]" />
              {fileState.fileCode} · {fileState.title}
            </span>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
            {/* Active Handful of Slots */}
            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                Active Exclusive Slots ({fileState.activeSlots.length}/{fileState.maxActiveSlots} Filled)
              </p>
              {fileState.activeSlots.map((slot) => (
                <div
                  key={slot.slotNo}
                  className={cn(
                    "flex flex-col justify-between gap-4 rounded-xl border bg-white p-5 shadow-sm sm:flex-row sm:items-center",
                    slot.status === "confirmed" ? "border-[#2563EB]/40" : "border-[#E2E8F0]"
                  )}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-[#0F172A] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                        SLOT #{slot.slotNo}
                      </span>
                      <h3 className="font-display text-base font-bold text-[#0F172A]">{slot.name}</h3>
                      <span
                        className={cn(
                          "rounded px-2 py-0.5 text-[11px] font-bold",
                          slot.status === "confirmed"
                            ? "bg-[#EFF6FF] text-[#2563EB]"
                            : "bg-[#FEF3C7] text-[#92400E]"
                        )}
                      >
                        {slot.status === "confirmed" ? "Confirmed & Locked" : formatMinutes(slot.minutesLeft)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#64748B]">{slot.role} · {slot.note}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {slot.status === "pending_confirm" ? (
                      <>
                        <Btn
                          size="sm"
                          onClick={() => confirmSlot(slot.slotNo)}
                          data-testid={`confirm-slot-${slot.slotNo}`}
                        >
                          Confirm Lock
                        </Btn>
                        <Btn
                          size="sm"
                          variant="ghost"
                          onClick={() => rotateExpiredSlot(slot.slotNo)}
                          data-testid={`rotate-slot-${slot.slotNo}`}
                        >
                          <RefreshCw size={13} /> Simulate Timeout
                        </Btn>
                      </>
                    ) : (
                      <Btn size="sm" to={`/messages?expert=${slot.expertId}`}>
                        Open Chat <ArrowRight size={13} />
                      </Btn>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Waitlist Queue */}
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                Standby Rotation Queue ({fileState.waitQueue.length})
              </p>
              <p className="mt-1 text-xs text-[#475569]">
                If any active slot expires without confirmation, the next verified professional is automatically promoted:
              </p>
              <ul className="mt-4 space-y-3">
                {fileState.waitQueue.map((w, i) => (
                  <li
                    key={w.expertId}
                    className="flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-xs"
                  >
                    <div>
                      <p className="font-bold text-[#0F172A]">
                        #{i + 1} · {w.name}
                      </p>
                      <p className="text-[#64748B]">{w.role}</p>
                    </div>
                    <span className="rounded bg-white px-2 py-1 font-mono text-[10px] font-bold text-[#475569] border border-[#E2E8F0]">
                      Queued
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Disclaimer className="mt-8" />
        </div>
      </section>

      {/* Upwork-Style 2-Column Public Profile Modal */}
      <Modal
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
        title={selected ? `${selected.name} — Public Profile` : ""}
        side="wide"
        testid="expert-profile-modal"
      >
        {selected && (
          <div className="space-y-6">
            {/* Top Profile Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2E8F0] pb-5">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0F172A] font-display text-lg font-bold text-white">
                  {selected.name
                    .split(" ")
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-2xl font-bold text-[#0F172A]">{selected.name}</h3>
                    <span className="inline-flex items-center gap-1 rounded bg-[#EFF6FF] px-2.5 py-0.5 text-xs font-bold text-[#2563EB]">
                      <BadgeCheck size={13} /> {selected.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#475569]">
                    {selected.location} · {selected.timezone}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB]">
                    <Sparkles size={12} /> {selected.availability}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Btn onClick={() => inviteToDealRoom(selected)} size="sm">
                  <MessageSquare size={14} /> Message in Deal Room
                </Btn>
              </div>
            </div>

            {/* 2-Column Upwork Body */}
            <div className="grid gap-8 md:grid-cols-[240px_1fr]">
              {/* Left Column: Stats, Verifications, Education */}
              <div className="space-y-5 border-r border-[#E2E8F0] pr-4 text-xs">
                <div className="grid grid-cols-2 gap-3 rounded-lg bg-[#F8FAFC] p-3">
                  <div>
                    <p className="font-mono text-lg font-bold text-[#0F172A]">{selected.totalFilings}</p>
                    <p className="text-[#64748B]">Total filings</p>
                  </div>
                  <div>
                    <p className="font-mono text-lg font-bold text-[#2563EB]">{selected.completionRate}</p>
                    <p className="text-[#64748B]">Success rate</p>
                  </div>
                </div>

                <div>
                  <p className="font-bold uppercase tracking-wider text-[#64748B]">Verifications</p>
                  <ul className="mt-2 space-y-1.5">
                    {selected.verifications.map((v) => (
                      <li key={v} className="flex items-center gap-1.5 font-medium text-[#0F172A]">
                        <CheckCircle2 size={13} className="shrink-0 text-[#2563EB]" /> {v}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-bold uppercase tracking-wider text-[#64748B]">Languages</p>
                  <ul className="mt-1.5 space-y-1 text-[#334155]">
                    {selected.languages.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-bold uppercase tracking-wider text-[#64748B]">Credentials</p>
                  <p className="mt-1.5 leading-relaxed text-[#334155]">{selected.education}</p>
                </div>
              </div>

              {/* Right Column: Rate, Bio, Specialties, Work History */}
              <div className="space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-display text-lg font-bold text-[#0F172A]">{selected.role}</h4>
                  <div className="text-right">
                    <span className="font-mono text-lg font-bold text-[#2563EB]">{selected.rateLabel}</span>
                    <p className="text-xs text-[#64748B]">{selected.retainerLabel}</p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[#334155]">{selected.bio}</p>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">Specialties</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selected.specialties.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1E40AF]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-[#E2E8F0] pt-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Completed Engagements &amp; Client Reviews
                  </p>
                  <div className="mt-3 space-y-3">
                    {selected.reviews.map((rev) => (
                      <div key={rev.title} className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-sm font-bold text-[#0F172A]">{rev.title}</p>
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#2563EB]">
                            <Star size={12} className="fill-[#2563EB]" /> {rev.rating.toFixed(1)} · {rev.date}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">&ldquo;{rev.comment}&rdquo;</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </Page>
  );
}

export default ExpertsMarketplace;
