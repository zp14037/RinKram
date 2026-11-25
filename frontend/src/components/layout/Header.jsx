import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Moon, Sun, ArrowUpRight } from "lucide-react";
import { Btn, EASE, Modal, Wordmark } from "@/components/ui/kit";
import { NAV } from "@/data/nav";
import { useReducedMotion } from "@/store";
import { cn } from "@/lib/fmt";

function Featured({ f, onNav }) {
  return (
    <div className="rounded-2xl border border-gold/25 bg-gradient-to-br from-n700 to-v800 p-5">
      <p className="eyebrow">Featured</p>
      <h3 className="mt-3 font-display text-xl">{f.title}</h3>
      <p className="mt-2 text-sm text-ink2">{f.body}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {f.ctas.map((c, i) => <Btn key={c.to} to={c.to} variant={i ? "ghost" : "primary"} size="sm" onClick={onNav}>{c.label}</Btn>)}
      </div>
    </div>
  );
}

function MegaPanel({ tab, onNav, panelRef }) {
  const onKey = (e) => {
    const root = panelRef.current; if (!root) return;
    const cols = [...root.querySelectorAll("[data-col]")];
    const links = [...root.querySelectorAll("a")];
    const i = links.indexOf(document.activeElement); if (i < 0) return;
    const ci = cols.findIndex((c) => c.contains(document.activeElement));
    const go = (el) => { e.preventDefault(); el?.focus(); };
    if (e.key === "ArrowDown") go(links[(i + 1) % links.length]);
    if (e.key === "ArrowUp") go(links[(i - 1 + links.length) % links.length]);
    if (e.key === "ArrowRight") go(cols[Math.min(ci + 1, cols.length - 1)]?.querySelector("a"));
    if (e.key === "ArrowLeft") go(cols[Math.max(ci - 1, 0)]?.querySelector("a"));
  };
  return (
    <div ref={panelRef} onKeyDown={onKey} id={`mega-${tab.key}`} role="region" aria-label={`${tab.label} menu`} className="container-x grid gap-8 py-8 lg:grid-cols-[1fr_20rem]">
      <div className={cn("grid gap-0", tab.cols.length > 3 ? "grid-cols-4" : tab.cols.length === 3 ? "grid-cols-3" : "grid-cols-2")}>
        {tab.cols.map((c, i) => (
          <motion.div key={c.title} data-col initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i, duration: 0.25 }} className={cn("px-5 first:pl-0", i > 0 && "border-l border-gold/25")}>
            <p className="eyebrow">{c.title}</p>
            {c.note && <p className="mt-1 text-xs text-warn">{c.note}</p>}
            <ul className="mt-3 space-y-0.5">
              {c.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} onClick={onNav} className="group flex min-h-[44px] items-center justify-between gap-2 rounded-lg px-2 -mx-2 text-[15px] text-ink2 hover:bg-ink/5 hover:text-ink">
                    <span>{l.label}{l.note && <span className="ml-2 text-[11px] text-warn">{l.note}</span>}</span>
                    <ArrowUpRight size={14} className="opacity-0 transition-opacity group-hover:opacity-100 text-gold" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
      <Featured f={tab.featured} onNav={onNav} />
    </div>
  );
}

function Drawer({ open, setOpen, theme, toggleTheme }) {
  const [sec, setSec] = useState(null);
  const close = () => setOpen(false);
  return (
    <Modal open={open} onOpenChange={setOpen} title="Menu" side="right" testid="mobile-drawer">
      <div className="space-y-1">
        {NAV.map((t) => (
          <div key={t.key} className="border-b border-ink/10">
            <button type="button" aria-expanded={sec === t.key} aria-controls={`m-${t.key}`} data-testid={`drawer-${t.key}`} onClick={() => setSec(sec === t.key ? null : t.key)} className="flex min-h-[52px] w-full items-center justify-between text-left font-display text-xl">
              {t.label}<ChevronDown size={18} className={cn("transition-transform", sec === t.key && "rotate-180")} />
            </button>
            <AnimatePresence initial={false}>
              {sec === t.key && (
                <motion.div id={`m-${t.key}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  {t.cols.map((c) => (
                    <div key={c.title} className="pb-3">
                      <p className="eyebrow mb-1">{c.title}{c.note ? ` · ${c.note}` : ""}</p>
                      {c.links.map((l) => <Link key={l.label} to={l.to} onClick={close} className="flex min-h-[44px] items-center text-[15px] text-ink2 hover:text-ink">{l.label}</Link>)}
                    </div>
                  ))}
                  <div className="pb-4"><Featured f={t.featured} onNav={close} /></div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
        {[["Pricing", "/pricing"], ["How it works", "/how-it-works"]].map(([l, to]) => (
          <Link key={to} to={to} onClick={close} className="flex min-h-[52px] items-center border-b border-ink/10 font-display text-xl">{l}</Link>
        ))}
      </div>
      <div className="mt-6 grid gap-3">
        <Btn to="/directory" onClick={close} data-testid="drawer-explore">Explore the directory</Btn>
        <Btn to="/demo" variant="ghost" onClick={close} data-testid="drawer-preview">Preview the product</Btn>
        <button type="button" onClick={toggleTheme} className="btn btn-ghost">{theme === "dark" ? <Sun size={16} /> : <Moon size={16} />} {theme === "dark" ? "Light" : "Dark"} theme</button>
      </div>
    </Modal>
  );
}

export function Header({ theme, toggleTheme }) {
  const [open, setOpen] = useState(null);
  const [drawer, setDrawer] = useState(false);
  const [solid, setSolid] = useState(false);
  const t = useRef({});
  const loc = useLocation();
  const panelRef = useRef(null);
  const rm = useReducedMotion();
  const hdr = useRef(null);
  useEffect(() => { setOpen(null); setDrawer(false); }, [loc.pathname, loc.search]);
  useEffect(() => { const f = () => setSolid(window.scrollY > 16); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  useEffect(() => {
    const k = (e) => { if (e.key === "Escape" && open) { const b = document.querySelector(`[data-testid="nav-${open}"]`); setOpen(null); b?.focus(); } };
    const c = (e) => { if (open && hdr.current && !hdr.current.contains(e.target)) setOpen(null); };
    document.addEventListener("keydown", k); document.addEventListener("mousedown", c);
    return () => { document.removeEventListener("keydown", k); document.removeEventListener("mousedown", c); };
  }, [open]);
  const hover = (k) => { clearTimeout(t.current.c); t.current.o = setTimeout(() => setOpen(k), 80); };
  const leave = () => { clearTimeout(t.current.o); t.current.c = setTimeout(() => setOpen(null), 150); };
  const tab = NAV.find((n) => n.key === open);
  const trig = (e, k, i) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setOpen(k); setTimeout(() => panelRef.current?.querySelector("a")?.focus(), 60); }
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") { const d = e.key === "ArrowRight" ? 1 : -1; document.querySelector(`[data-testid="nav-${NAV[(i + d + NAV.length) % NAV.length].key}"]`)?.focus(); }
  };
  const lk = ({ isActive }) => cn("hidden min-h-[44px] items-center whitespace-nowrap px-2.5 text-[14px] font-semibold hover:text-gold xl:inline-flex", isActive ? "text-gold" : "text-ink2");
  return (
    <header ref={hdr} className={cn("fixed inset-x-0 top-0 z-50 transition-colors duration-300", solid || open ? "glass" : "border-b border-transparent")} onMouseLeave={leave} data-testid="site-header">
      <div className="container-x !max-w-[1560px] flex h-[68px] items-center justify-between gap-3">
        <Link to="/" aria-label="RinKram home" data-testid="logo-link" className="shrink-0"><Wordmark sub={false} /></Link>
        <nav aria-label="Primary" className="hidden items-center lg:flex">
          {NAV.map((n, i) => (
            <button key={n.key} type="button" data-testid={`nav-${n.key}`} aria-expanded={open === n.key} aria-controls={`mega-${n.key}`} aria-haspopup="true"
              onMouseEnter={() => hover(n.key)} onClick={() => setOpen(open === n.key ? null : n.key)} onKeyDown={(e) => trig(e, n.key, i)}
              className={cn("relative inline-flex min-h-[44px] items-center gap-1 whitespace-nowrap px-2 text-[13.5px] font-semibold transition-colors min-[1440px]:px-3 min-[1440px]:text-[14px]", open === n.key ? "text-ink" : "text-ink2 hover:text-ink")}>
              {n.label}<ChevronDown size={13} className={cn("transition-transform", open === n.key && "rotate-180")} />
              {open === n.key && <motion.span layoutId="navline" className="absolute inset-x-2.5 bottom-1.5 h-px bg-gold" />}
            </button>
          ))}
          <NavLink to="/pricing" className={lk} data-testid="nav-pricing">Pricing</NavLink>
          <NavLink to="/how-it-works" className={cn(lk({ isActive: false }), "!hidden min-[1440px]:!inline-flex")} data-testid="nav-how">How it works</NavLink>
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} data-testid="theme-toggle" className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 text-ink2 hover:border-gold hover:text-gold">{theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}</button>
          <Link to="/demo" className="hidden min-h-[44px] items-center whitespace-nowrap px-2 text-[14px] font-semibold text-ink2 hover:text-gold min-[1600px]:inline-flex" data-testid="header-preview">Preview the product</Link>
          <Btn to="/directory" size="sm" className="hidden xl:inline-flex text-[13.5px]" data-testid="header-explore"><span className="min-[1440px]:hidden">Directory</span><span className="hidden min-[1440px]:inline">Explore the directory</span></Btn>
          <button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 xl:hidden" aria-label="Open menu" aria-expanded={drawer} data-testid="hamburger" onClick={() => setDrawer(true)}><Menu size={20} /></button>
        </div>
      </div>
      <AnimatePresence>
        {tab && (
          <motion.div key="panel" initial={rm ? { opacity: 0 } : { height: 0, opacity: 0 }} animate={rm ? { opacity: 1 } : { height: "auto", opacity: 1 }} exit={rm ? { opacity: 0 } : { height: 0, opacity: 0 }} transition={{ duration: 0.22, ease: EASE }} onMouseEnter={() => clearTimeout(t.current.c)} className="hidden overflow-hidden border-t border-gold/25 lg:block" data-testid="mega-panel">
            <MegaPanel tab={tab} panelRef={panelRef} onNav={() => setOpen(null)} />
          </motion.div>
        )}
      </AnimatePresence>
      <Drawer open={drawer} setOpen={setDrawer} theme={theme} toggleTheme={toggleTheme} />
    </header>
  );
}
