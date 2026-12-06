import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Lock,
  Paperclip,
  Search,
  Send,
  ShieldCheck,
  UserPlus,
  Users,
  Video,
} from "lucide-react";
import { toast } from "sonner";
import { Btn, Page } from "@/components/ui/kit";
import { EXPERTS, INITIAL_THREADS } from "@/data/experts";
import { cn } from "@/lib/fmt";

export function MessagesWorkspace() {
  const [sp] = useSearchParams();
  const [threads, setThreads] = useState(INITIAL_THREADS);
  const [activeId, setActiveId] = useState(INITIAL_THREADS[0].id);
  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState("");
  const [showRight, setShowRight] = useState(true);
  const [coworkers, setCoworkers] = useState([]);

  // If navigated with ?expert=id, focus or create a thread for that expert
  useEffect(() => {
    const expId = sp.get("expert");
    if (!expId) return;
    const existing = threads.find((t) => t.expertId === expId);
    if (existing) {
      setActiveId(existing.id);
      return;
    }
    const exp = EXPERTS.find((e) => e.id === expId);
    if (!exp) return;
    const newThread = {
      id: `thread-${exp.id}`,
      expertId: exp.id,
      expertName: exp.name,
      expertRole: exp.role,
      caseTitle: `New Marketplace Inquiry · ${exp.specialties[0]}`,
      unread: 0,
      lastTime: "Just now",
      slotStatus: "Exclusive Window · 24h",
      messages: [
        {
          id: `init-${Date.now()}`,
          sender: "expert",
          author: exp.name,
          time: "Now",
          text: `Hello! I'm ${exp.name} (${exp.role}). Share your requirement or attach a masked vault file and I'll review it right away.`,
        },
      ],
    };
    setThreads((prev) => [newThread, ...prev]);
    setActiveId(newThread.id);
  }, [sp]); // eslint-disable-line

  const filteredThreads = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return threads;
    return threads.filter(
      (t) =>
        t.expertName.toLowerCase().includes(q) ||
        t.caseTitle.toLowerCase().includes(q)
    );
  }, [threads, search]);

  const activeThread = threads.find((t) => t.id === activeId) || threads[0];

  const appendMessage = (msg) => {
    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? { ...t, lastTime: "Just now", unread: 0, messages: [...t.messages, msg] }
          : t
      )
    );
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    appendMessage({
      id: `u-${Date.now()}`,
      sender: "user",
      author: "You (Masked ID)",
      time: "Just now",
      text: draft.trim(),
    });
    setDraft("");
  };

  const attachVaultDoc = () => {
    appendMessage({
      id: `doc-${Date.now()}`,
      sender: "user",
      author: "You (Masked ID)",
      time: "Just now",
      text: "Shared verified document from RinKram Centralized Vault (PAN & phone remain masked).",
      attachment: "Masked_KYC_ITR_Pack.pdf",
    });
    toast.success("Attached masked vault pack.");
  };

  const scheduleMeeting = () => {
    appendMessage({
      id: `mtg-${Date.now()}`,
      sender: "user",
      author: "You (Masked ID)",
      time: "Just now",
      text: "Requested a 15-minute masked video walkthrough.",
      meeting: {
        title: "15-Minute Deal Room Walkthrough",
        slot: "Tomorrow, 11:30 AM IST",
        status: "pending",
      },
    });
    toast.success("15-minute meeting invite sent.");
  };

  const acceptProposal = (msgId) => {
    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              messages: t.messages.map((m) =>
                m.id === msgId && m.proposal
                  ? { ...m, proposal: { ...m.proposal, status: "accepted" } }
                  : m
              ),
            }
          : t
      )
    );
    toast.success("Proposal accepted! Milestone workspace activated.");
  };

  const confirmMeeting = (msgId) => {
    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              messages: t.messages.map((m) =>
                m.id === msgId && m.meeting
                  ? { ...m, meeting: { ...m.meeting, status: "confirmed" } }
                  : m
              ),
            }
          : t
      )
    );
    toast.success("Meeting slot confirmed on masked call line.");
  };

  const addCoworker = () => {
    const label = coworkers.length === 0 ? "CA Partner (Co-Reviewer)" : `Team Member #${coworkers.length + 1}`;
    setCoworkers((c) => [...c, label]);
    toast.success(`Added ${label} to this deal room.`);
  };

  return (
    <Page
      title="Deal Room Messages — Upwork-Style Marketplace Chat"
      desc="Masked real-time chat workspace with verified CAs, CPAs, Personal Accountants, and DSAs."
    >
      <section className="bg-[#F8FAFC] pt-24 pb-10 min-h-screen">
        <div className="container-x">
          {/* Top Breadcrumb Bar */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="font-display text-2xl font-bold text-[#0F172A]">Messages &amp; Deal Room</h1>
              <p className="text-xs text-[#64748B]">
                Upwork-style masked collaboration · RinKram never processes loans directly
              </p>
            </div>
            <div className="flex gap-2">
              <Btn to="/experts" variant="ghost" size="sm">
                Browse CA / CPA / DSAs
              </Btn>
            </div>
          </div>

          {/* 3-Column Upwork Messaging Shell */}
          <div
            className="grid overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-lux lg:grid-cols-[290px_1fr_270px]"
            data-testid="upwork-chat-workspace"
          >
            {/* Column 1: Conversations List */}
            <aside className="border-b border-[#E2E8F0] bg-[#F8FAFC] lg:border-b-0 lg:border-r">
              <div className="border-b border-[#E2E8F0] p-4">
                <div className="relative">
                  <Search size={15} className="absolute left-3 top-3 text-[#64748B]" />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search conversations..."
                    className="input !min-h-[38px] !py-1.5 pl-9 text-xs"
                  />
                </div>
              </div>
              <div className="divide-y divide-[#E2E8F0]">
                {filteredThreads.map((t) => {
                  const active = t.id === activeThread.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setActiveId(t.id)}
                      className={cn(
                        "flex w-full items-start gap-3 p-4 text-left transition-colors",
                        active ? "bg-[#EFF6FF] border-l-4 border-[#2563EB]" : "hover:bg-white"
                      )}
                      data-testid={`thread-${t.id}`}
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-xs font-bold text-white">
                        {t.expertName
                          .split(" ")
                          .map((w) => w[0])
                          .slice(0, 2)
                          .join("")}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <p className="truncate text-sm font-bold text-[#0F172A]">{t.expertName}</p>
                          <span className="text-[10px] text-[#64748B]">{t.lastTime}</span>
                        </div>
                        <p className="truncate text-[11px] font-medium text-[#2563EB]">{t.expertRole}</p>
                        <p className="mt-0.5 truncate text-xs text-[#475569]">{t.caseTitle}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Column 2: Active Chat Feed + Composer */}
            <div className="flex min-h-[600px] flex-col justify-between bg-white">
              {/* Chat Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] px-5 py-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#0F172A]">
                    {activeThread.expertName}
                  </h2>
                  <p className="text-xs text-[#64748B]">{activeThread.caseTitle}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={scheduleMeeting}
                    className="inline-flex items-center gap-1.5 rounded border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-bold text-[#0F172A] hover:border-[#2563EB] hover:text-[#2563EB]"
                  >
                    <Video size={14} /> 15m Call
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowRight(!showRight)}
                    className="inline-flex items-center gap-1.5 rounded border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-bold text-[#0F172A] hover:border-[#2563EB]"
                  >
                    <Users size={14} /> People
                  </button>
                </div>
              </div>

              {/* Message Feed */}
              <div className="flex-1 space-y-4 overflow-y-auto p-5" data-lenis-prevent>
                {activeThread.messages.map((m) => {
                  const isUser = m.sender === "user";
                  return (
                    <div
                      key={m.id}
                      className={cn("flex flex-col", isUser ? "items-end" : "items-start")}
                    >
                      <div className="mb-1 flex items-center gap-2 text-[11px] text-[#64748B]">
                        <span className="font-bold text-[#0F172A]">{m.author}</span>
                        <span>{m.time}</span>
                      </div>
                      <div
                        className={cn(
                          "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                          isUser
                            ? "bg-[#2563EB] text-white"
                            : "border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A]"
                        )}
                      >
                        <p>{m.text}</p>

                        {m.attachment && (
                          <div
                            className={cn(
                              "mt-2.5 inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-bold",
                              isUser
                                ? "bg-white/15 text-white"
                                : "border border-[#BFDBFE] bg-white text-[#2563EB]"
                            )}
                          >
                            <FileText size={14} /> {m.attachment}
                          </div>
                        )}

                        {m.proposal && (
                          <div className="mt-3 rounded-xl border border-[#BFDBFE] bg-white p-3.5 text-[#0F172A] shadow-sm">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                                Service Proposal
                              </span>
                              <span className="font-mono text-sm font-bold text-[#0F172A]">
                                {m.proposal.amount}
                              </span>
                            </div>
                            <p className="mt-1 text-xs font-bold">{m.proposal.title}</p>
                            <p className="text-[11px] text-[#64748B]">
                              Turnaround: {m.proposal.delivery}
                            </p>
                            {m.proposal.status === "accepted" ? (
                              <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#16A34A]">
                                <CheckCircle2 size={13} /> Accepted
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => acceptProposal(m.id)}
                                className="mt-2.5 rounded bg-[#2563EB] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#1D4ED8]"
                              >
                                Accept Proposal
                              </button>
                            )}
                          </div>
                        )}

                        {m.meeting && (
                          <div className="mt-3 rounded-xl border border-[#E2E8F0] bg-white p-3.5 text-[#0F172A] shadow-sm">
                            <div className="flex items-center gap-2 text-xs font-bold">
                              <Calendar size={14} className="text-[#2563EB]" />
                              <span>{m.meeting.title}</span>
                            </div>
                            <p className="mt-1 text-xs text-[#475569]">{m.meeting.slot}</p>
                            {m.meeting.status === "confirmed" ? (
                              <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#16A34A]">
                                <CheckCircle2 size={13} /> Slot Confirmed
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => confirmMeeting(m.id)}
                                className="mt-2.5 rounded border border-[#2563EB] px-3 py-1 text-xs font-bold text-[#2563EB] hover:bg-[#EFF6FF]"
                              >
                                Confirm 15m Slot
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Verification / Masked Privacy Banner + Rich Composer */}
              <div className="border-t border-[#E2E8F0] p-4">
                <div className="mb-3 flex items-center gap-2 rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-3.5 py-2 text-xs font-medium text-[#92400E]">
                  <ShieldCheck size={15} className="shrink-0 text-[#D97706]" />
                  <span>
                    <strong>Masked Line Active:</strong> Your personal phone number &amp; email stay hidden. Only confirmed participants can access shared vault files.
                  </span>
                </div>

                <form onSubmit={handleSend} className="space-y-2.5">
                  <textarea
                    rows={2}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder={`Message ${activeThread.expertName}...`}
                    className="input min-h-[64px] text-sm"
                    data-testid="chat-input"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={attachVaultDoc}
                        className="inline-flex items-center gap-1.5 rounded border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-bold text-[#334155] hover:border-[#2563EB] hover:text-[#2563EB]"
                      >
                        <Paperclip size={13} /> Attach Vault Doc
                      </button>
                      <button
                        type="button"
                        onClick={scheduleMeeting}
                        className="inline-flex items-center gap-1.5 rounded border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-bold text-[#334155] hover:border-[#2563EB] hover:text-[#2563EB]"
                      >
                        <Calendar size={13} /> Schedule 15m Call
                      </button>
                    </div>
                    <button
                      type="submit"
                      className="btn btn-primary btn-sm"
                      data-testid="chat-send"
                    >
                      Send <Send size={13} />
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Column 3: People & File Lock Panel */}
            {showRight && (
              <aside className="border-t border-[#E2E8F0] bg-[#F8FAFC] p-4 lg:border-l lg:border-t-0">
                <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">People</p>
                <div className="mt-3 space-y-2.5">
                  <div className="flex items-center gap-2.5 rounded-lg bg-white p-2.5 border border-[#E2E8F0]">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2563EB] text-xs font-bold text-white">
                      YO
                    </span>
                    <div>
                      <p className="text-xs font-bold text-[#0F172A]">You (Masked Owner)</p>
                      <p className="text-[10px] text-[#64748B]">File Controller</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-lg bg-white p-2.5 border border-[#E2E8F0]">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0F172A] text-xs font-bold text-white">
                      EX
                    </span>
                    <div>
                      <p className="text-xs font-bold text-[#0F172A]">{activeThread.expertName}</p>
                      <p className="text-[10px] text-[#2563EB]">{activeThread.expertRole}</p>
                    </div>
                  </div>
                  {coworkers.map((cw, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 rounded-lg bg-white p-2.5 border border-[#E2E8F0]">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E2E8F0] text-xs font-bold text-[#0F172A]">
                        CA
                      </span>
                      <p className="text-xs font-bold text-[#0F172A]">{cw}</p>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={addCoworker}
                  className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white py-2 text-xs font-bold text-[#0F172A] hover:border-[#2563EB] hover:text-[#2563EB]"
                >
                  <UserPlus size={13} /> Add Co-worker / CA
                </button>

                {/* Active File Lock Status */}
                <div className="mt-6 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A]">
                    <Lock size={13} className="text-[#2563EB]" /> Exclusive File Window
                  </div>
                  <p className="mt-1 text-[11px] font-semibold text-[#2563EB]">
                    {activeThread.slotStatus}
                  </p>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#475569]">
                    Only a handful of verified DSAs/experts hold active slots. Unconfirmed slots rotate automatically.
                  </p>
                  <Link
                    to="/experts#time-locked-queue"
                    className="mt-2.5 inline-block text-xs font-bold text-[#2563EB] hover:underline"
                  >
                    Manage File Slots →
                  </Link>
                </div>
              </aside>
            )}
          </div>
        </div>
      </section>
    </Page>
  );
}

export default MessagesWorkspace;
