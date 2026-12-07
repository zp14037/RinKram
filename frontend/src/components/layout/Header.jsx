import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronRight, LocateFixed, Menu, MessageSquare, Search, X } from "lucide-react";
import { toast } from "sonner";
import { Btn, EASE, Modal, Wordmark } from "@/components/ui/kit";
import { CountryCodeBadge, toIso3 } from "@/components/ui/CountryCode";
import { NAV } from "@/data/nav";
import { COUNTRIES, detectCountryCode } from "@/data/countries";
import { LogoMark } from "@/components/directory/cards";
import { useCountry, useReducedMotion, useScope } from "@/store";
import { cn } from "@/lib/fmt";

function Featured({ f, onNav }) {
  return (
    <div className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-5">
      <p className="eyebrow">Featured</p>
      <h3 className="mt-2 font-display text-lg font-semibold text-[#0F172A]">{f.title}</h3>
      <p className="mt-1.5 text-[13px] leading-relaxed text-[#475569]">{f.body}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {f.ctas.map((c, i) => (
          <Btn key={c.to} to={c.to} variant={i ? "ghost" : "primary"} size="sm" onClick={onNav}>
            {c.label}
          </Btn>
        ))}
      </div>
    </div>
  );
}

function MegaPanel({ tab, onNav, onClose, panelRef }) {
  const [activeCol, setActiveCol] = useState(0);

  useEffect(() => {
    setActiveCol(0);
  }, [tab?.key]);

  const currentCol = tab.cols[activeCol] || tab.cols[0];

  return (
    <div
      ref={panelRef}
      id={`mega-${tab.key}`}
      role="region"
      aria-label={`${tab.label} menu`}
      className="relative bg-white shadow-xl"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close menu"
        className="absolute right-6 top-4 grid h-8 w-8 place-items-center rounded text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
      >
        <X size={16} />
      </button>

      <div className="container-x grid gap-8 py-7 lg:grid-cols-[240px_1fr_280px]">
        {/* Column 1: L2 Categories */}
        <div className="border-r border-[#E2E8F0] pr-4">
          <p className="mb-2 text-xs font-semibold text-[#64748B]">
            {tab.label} categories
          </p>
          <ul className="space-y-1">
            {tab.cols.map((c, idx) => {
              const active = idx === activeCol;
              return (
                <li key={c.title}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveCol(idx)}
                    onFocus={() => setActiveCol(idx)}
                    onClick={() => setActiveCol(idx)}
                    className={cn(
                      "flex w-full items-center justify-between rounded px-3 py-2.5 text-left text-[13px] font-semibold transition-colors",
                      active
                        ? "bg-[#EFF6FF] text-[#2563EB]"
                        : "text-[#0F172A] hover:bg-[#F8FAFC]"
                    )}
                  >
                    <span>{c.title}</span>
                    <ChevronRight size={14} className={active ? "text-[#2563EB]" : "text-[#94A3B8]"} />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Column 2: L3 Links */}
        <div>
          <p className="mb-2 text-xs font-semibold text-[#2563EB]">
            {currentCol.title} {currentCol.note ? `(${currentCol.note})` : ""}
          </p>
          <ul className="grid gap-1 sm:grid-cols-2">
            {currentCol.links.map((l) => (
              <li key={l.label}>
                <Link
                  to={l.to}
                  onClick={onNav}
                  className="group flex min-h-[38px] items-center justify-between gap-2 rounded px-2.5 text-[13px] font-medium text-[#1E293B] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                >
                  <span className="flex items-center gap-2">
                    {l.logo && <LogoMark slug={l.logo} size={22} />}
                    <span>{l.label}</span>
                    {l.note && (
                      <span className="rounded bg-[#2563EB]/10 px-1.5 py-0.5 text-[10px] font-bold text-[#2563EB]">
                        {l.note}
                      </span>
                    )}
                  </span>
                  <ArrowUpRight size={13} className="opacity-0 transition-opacity group-hover:opacity-100 text-[#2563EB]" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Featured */}
        <Featured f={tab.featured} onNav={onNav} />
      </div>
    </div>
  );
}

function Drawer({ open, setOpen }) {
  const [sec, setSec] = useState(null);
  const close = () => setOpen(false);
  return (
    <Modal open={open} onOpenChange={setOpen} title="Menu" side="right" testid="mobile-drawer">
      <div className="space-y-1">
        {NAV.map((t) => (
          <div key={t.key} className="border-b border-ink/10">
            <button
              type="button"
              aria-expanded={sec === t.key}
              aria-controls={`m-${t.key}`}
              data-testid={`drawer-${t.key}`}
              onClick={() => setSec(sec === t.key ? null : t.key)}
              className="flex min-h-[48px] w-full items-center justify-between text-left font-display text-lg font-semibold"
            >
              {t.label}
              <ChevronDown size={18} className={cn("transition-transform", sec === t.key && "rotate-180")} />
            </button>
            <AnimatePresence initial={false}>
              {sec === t.key && (
                <motion.div
                  id={`m-${t.key}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  {t.cols.map((c) => (
                    <div key={c.title} className="pb-3">
                      <p className="eyebrow mb-1">{c.title}</p>
                      {c.links.map((l) => (
                        <Link
                          key={l.label}
                          to={l.to}
                          onClick={close}
                          className="flex min-h-[40px] items-center text-[14px] text-ink2 hover:text-[#2563EB]"
                        >
                          {l.label}
                        </Link>
                      ))}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
        {[
          ["Pricing & Concierge", "/pricing"],
          ["How it works", "/how-it-works"],
        ].map(([l, to]) => (
          <Link key={to} to={to} onClick={close} className="flex min-h-[48px] items-center border-b border-ink/10 font-display text-lg font-semibold">
            {l}
          </Link>
        ))}
      </div>
      <div className="mt-6 grid gap-3">
        <Btn to="/directory" onClick={close} data-testid="drawer-explore">
          Explore Directory
        </Btn>
        <Btn to="/pricing" variant="ghost" onClick={close}>
          FastTrack Concierge
        </Btn>
      </div>
    </Modal>
  );
}

export function Header() {
  const [open, setOpen] = useState(null);
  const [drawer, setDrawer] = useState(false);
  const [country, setCountry] = useCountry();
  const detectLocation = () => {
    const detected = detectCountryCode();
    setCountry(detected);
    toast.success(`Location set to ${toIso3(detected)}`);
  };

  const t = useRef({});
  const loc = useLocation();
  const panelRef = useRef(null);
  const rm = useReducedMotion();
  const hdr = useRef(null);

  useEffect(() => {
    setOpen(null);
    setDrawer(false);
  }, [loc.pathname, loc.search]);

  useEffect(() => {
    const k = (e) => {
      if (e.key === "Escape" && open) setOpen(null);
    };
    const c = (e) => {
      if (open && hdr.current && !hdr.current.contains(e.target)) setOpen(null);
    };
    document.addEventListener("keydown", k);
    document.addEventListener("mousedown", c);
    return () => {
      document.removeEventListener("keydown", k);
      document.removeEventListener("mousedown", c);
    };
  }, [open]);

  const hover = (k) => {
    clearTimeout(t.current.c);
    t.current.o = setTimeout(() => setOpen(k), 70);
  };
  const leave = () => {
    clearTimeout(t.current.o);
    t.current.c = setTimeout(() => setOpen(null), 150);
  };
  const tab = NAV.find((n) => n.key === open);

  return (
    <header
      ref={hdr}
      className="fixed inset-x-0 top-0 z-50 border-b border-[#E2E8F0] bg-white shadow-[0_4px_6px_-1px_rgba(0,0,0,0.06)]"
      onMouseLeave={leave}
      data-testid="site-header"
    >
      {/* Clean Single-Bar Header (80px) */}
      <div className="container-x flex h-[80px] items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <Link to="/" aria-label="RinKram home" data-testid="logo-link" className="shrink-0">
            <Wordmark sub={false} />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
            {NAV.map((n) => (
              <button
                key={n.key}
                type="button"
                data-testid={`nav-${n.key}`}
                aria-expanded={open === n.key}
                aria-controls={`mega-${n.key}`}
                aria-haspopup="true"
                onMouseEnter={() => hover(n.key)}
                onClick={() => setOpen(open === n.key ? null : n.key)}
                className={cn(
                  "relative inline-flex h-[80px] items-center whitespace-nowrap px-2 text-[14px] font-medium transition-colors",
                  open === n.key ? "text-[#2563EB]" : "text-[#0F172A] hover:text-[#2563EB]"
                )}
              >
                {n.label}
                {open === n.key && (
                  <span className="absolute inset-x-2 bottom-0 h-[2px] bg-[#2563EB]" />
                )}
              </button>
            ))}
            <NavLink
              to="/experts"
              data-testid="nav-experts"
              className={({ isActive }) =>
                cn(
                  "inline-flex h-[80px] items-center whitespace-nowrap px-2 text-[14px] font-medium transition-colors",
                  isActive ? "text-[#2563EB]" : "text-[#0F172A] hover:text-[#2563EB]"
                )
              }
            >
              CA / CPA
            </NavLink>
            <NavLink
              to="/pricing"
              data-testid="nav-pricing"
              className={({ isActive }) =>
                cn(
                  "inline-flex h-[80px] items-center whitespace-nowrap px-2 text-[14px] font-medium transition-colors",
                  isActive ? "text-[#2563EB]" : "text-[#0F172A] hover:text-[#2563EB]"
                )
              }
            >
              Pricing
            </NavLink>
          </nav>
        </div>

        {/* Right Utility: Chat, Country pill, primary CTA */}
        <div className="flex shrink-0 items-center gap-2">
          <Link
            to="/messages"
            aria-label="Deal Room Messages"
            title="Deal Room"
            className="group relative hidden h-10 w-10 items-center justify-center gap-2 rounded-full border border-[#E2E8F0] bg-white text-[13px] min-[2200px]:w-auto min-[2200px]:px-3.5 font-semibold text-[#0F172A] shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all hover:-translate-y-px hover:border-[#2563EB]/50 hover:shadow-[0_6px_16px_rgba(37,99,235,0.12)] md:inline-flex"
            data-testid="header-messages"
          >
            <span className="relative grid place-items-center">
              <MessageSquare size={16} className="text-[#2563EB]" strokeWidth={2.2} />
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-white" aria-hidden />
            </span>
            <span className="hidden min-[2200px]:inline">Chat</span>
          </Link>

          <div className="hidden h-10 items-center rounded-full border border-[#E2E8F0] bg-white pl-3.5 pr-1 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors min-[2200px]:pl-2.5 focus-within:border-[#2563EB] hover:border-[#2563EB]/50 xl:flex">
            <span className="hidden min-[2200px]:block"><CountryCodeBadge code={country.code} /></span>
            <label htmlFor="country-select" className="sr-only">
              Select Country
            </label>
            <div className="relative min-[2200px]:ml-2">
              <select
                id="country-select"
                data-testid="country-selector"
                value={country.code}
                onChange={(e) => setCountry(e.target.value)}
                className="h-10 cursor-pointer appearance-none bg-transparent pr-5 text-[13px] font-semibold text-[#0F172A] focus:outline-none"
              >
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {toIso3(c.code)} {c.currency}
                  </option>
                ))}
              </select>
              <ChevronDown size={14} className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[#64748B]" aria-hidden />
            </div>
            <span className="mx-1 h-5 w-px bg-[#E2E8F0]" aria-hidden />
            <button
              type="button"
              onClick={detectLocation}
              className="grid h-8 w-8 place-items-center rounded-full text-[#2563EB] transition-colors hover:bg-[#EFF6FF]"
              title="Auto-detect country"
              aria-label="Auto-detect country"
              data-testid="detect-country"
            >
              <LocateFixed size={15} />
            </button>
          </div>

          <Link
            to="/directory"
            data-testid="header-explore"
            className="group hidden h-10 items-center gap-1.5 rounded-full bg-[#2563EB] pl-5 pr-4 text-[13px] font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.30)] transition-all hover:-translate-y-px hover:bg-[#1D4ED8] hover:shadow-[0_10px_24px_rgba(37,99,235,0.38)] sm:inline-flex"
          >
            Explore
            <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-[#E2E8F0] bg-white lg:hidden"
            aria-label="Open menu"
            aria-expanded={drawer}
            data-testid="hamburger"
            onClick={() => setDrawer(true)}
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      {/* 2-Column Cascading Mega-Menu */}
      <AnimatePresence>
        {tab && (
          <motion.div
            key="panel"
            initial={rm ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={rm ? { opacity: 1 } : { height: "auto", opacity: 1 }}
            exit={rm ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.18, ease: EASE }}
            onMouseEnter={() => clearTimeout(t.current.c)}
            className="hidden overflow-hidden border-t border-[#E2E8F0] lg:block"
            data-testid="mega-panel"
          >
            <MegaPanel
              tab={tab}
              panelRef={panelRef}
              onNav={() => setOpen(null)}
              onClose={() => setOpen(null)}
            />
          </motion.div>
        )}
      </AnimatePresence>
      <Drawer open={drawer} setOpen={setDrawer} />
    </header>
  );
}
