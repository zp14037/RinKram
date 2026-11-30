import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, animate, useInView } from "framer-motion";
import * as Dialog from "@radix-ui/react-dialog";
import { Check, ChevronDown, X } from "lucide-react";
import { cn } from "@/lib/fmt";
import { useOverlayFlag, useReducedMotion } from "@/store";
import { DISCLAIMER } from "@/data/constants";

export const EASE = [0.22, 1, 0.36, 1];

export function LogoMark({ size = 34, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} role="img" aria-label="RinKram mark">
      <defs><linearGradient id="lg" x1="0" x2="1"><stop offset="0" stopColor="#C9A86C" /><stop offset="1" stopColor="#E8D5A3" /></linearGradient></defs>
      <circle cx="32" cy="32" r="29" fill="none" stroke="url(#lg)" strokeWidth="1.6" />
      <rect x="17" y="20" width="30" height="5.5" rx="2.75" fill="url(#lg)" />
      <rect x="17" y="29.2" width="21" height="5.5" rx="2.75" fill="currentColor" opacity=".85" />
      <rect x="17" y="38.4" width="12" height="5.5" rx="2.75" fill="#8B5CFF" />
    </svg>
  );
}

export function Wordmark({ sub = true }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-ink">
      <LogoMark />
      <span className="leading-none">
        <span className="font-serif text-[1.7rem] font-semibold tracking-tight">Rin<em className="font-normal italic text-v500">Kram</em></span>
        {sub && <span className="mono mt-1 hidden text-[14px] uppercase tracking-[0.28em] text-ink3 xl:block">The honest rank</span>}
      </span>
    </span>
  );
}

export function Btn({ to, href, variant = "primary", size, className = "", children, ...p }) {
  const cls = cn("btn", `btn-${variant}`, size === "sm" && "btn-sm", className);
  if (to) return <Link to={to} className={cls} {...p}>{children}</Link>;
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...p}>{children}</a>;
  return <button type="button" className={cls} {...p}>{children}</button>;
}

export function Page({ title, desc, children, className = "" }) {
  const rm = useReducedMotion();
  useEffect(() => {
    document.title = `${title} — RinKram`;
    let m = document.querySelector('meta[name="description"]');
    if (!m) { m = document.createElement("meta"); m.name = "description"; document.head.appendChild(m); }
    m.content = desc || "RinKram: a neutral public rail for honest loans in India.";
  }, [title, desc]);
  return (
    <motion.main id="main" initial={{ opacity: 0, y: rm ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }} className={className}>
      {children}
    </motion.main>
  );
}

export function Reveal({ children, delay = 0, y = 28, className = "", as = "div" }) {
  const rm = useReducedMotion();
  const M = motion[as];
  return (
    <M initial={{ opacity: 0, y: rm ? 0 : y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8, ease: EASE, delay }} className={className}>
      {children}
    </M>
  );
}

export function MaskLines({ lines, delay = 0.1, className = "", lineClass = "", lastClass = "", inView = false }) {
  const rm = useReducedMotion();
  return (
    <span className={cn("block", className)} aria-label={lines.join(" ")}>
      {lines.map((l, i) => (
        <span key={l} aria-hidden className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
          <motion.span
            className={cn("block", lineClass, i === lines.length - 1 && lastClass)}
            initial={rm ? { opacity: 0 } : { y: "112%", rotate: 2 }}
            {...(inView ? { whileInView: rm ? { opacity: 1 } : { y: 0, rotate: 0 }, viewport: { once: true } } : { animate: rm ? { opacity: 1 } : { y: 0, rotate: 0 } })}
            transition={{ duration: 1, ease: EASE, delay: delay + i * 0.13 }}
            style={{ transformOrigin: "0 100%" }}
          >{l}</motion.span>
        </span>
      ))}
    </span>
  );
}

export function Eyebrow({ children, className = "" }) {
  return <p className={cn("eyebrow flex items-center gap-3", className)}><span className="gold-rule inline-block w-8" />{children}</p>;
}

export function SectionHead({ eyebrow, title, lead, className = "", center = false }) {
  return (
    <Reveal className={cn("max-w-3xl", center && "mx-auto text-center", className)}>
      {eyebrow && <Eyebrow className={center ? "justify-center" : ""}>{eyebrow}</Eyebrow>}
      <h2 className="h1 mt-4 font-display">{title}</h2>
      {lead && <p className="mt-4 text-ink2 text-[1.05rem] leading-relaxed">{lead}</p>}
    </Reveal>
  );
}

export function Badge({ children, tone = "gold", icon: Icon }) {
  const t = { gold: "border-gold/40 text-v500", ok: "border-ok/50 text-ok", warn: "border-warn/50 text-warn", violet: "border-v400/40 text-v400", mute: "border-ink/15 text-ink2" }[tone];
  return <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[14px] font-semibold", t)}>{Icon && <Icon size={12} />}{children}</span>;
}

export function Disclaimer({ className = "", compact = false }) {
  return (
    <p data-testid="illustrative-disclaimer" className={cn("flex gap-2 text-ink2", compact ? "text-sm text-ink3" : "rounded-xl border border-[#BFD9FF] bg-[#F2F7FF] p-3.5 text-[14px]", className)}>
      <span className="mono shrink-0 font-semibold text-[#0066FF]">{compact ? "•" : "REGULATORY NOTICE:"}</span><span>{DISCLAIMER}</span>
    </p>
  );
}

export function Photo({ src, alt, className = "", style, lazy = true, children }) {
  return (
    <div className={cn("photo", className)} style={style}>
      <img src={src} alt={alt} loading={lazy ? "lazy" : "eager"} width="1200" height="1500" />
      {children}
    </div>
  );
}

export function Modal({ open, onOpenChange, title, desc, children, side = "center", testid }) {
  useOverlayFlag(open);
  const pos = {
    center: "left-1/2 top-1/2 w-[calc(100%-1.5rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-2xl max-h-[88vh]",
    wide: "left-1/2 top-1/2 w-[calc(100%-1.5rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 rounded-2xl max-h-[88vh]",
    right: "right-0 top-0 h-full w-full max-w-[26rem]",
    bottom: "bottom-0 left-0 w-full rounded-t-3xl max-h-[88vh] pb-[env(safe-area-inset-bottom)]",
  }[side];
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-slate-900/40 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content data-lenis-prevent data-testid={testid} aria-describedby={desc ? undefined : undefined}
          className={cn("fixed z-[70] overflow-y-auto border border-gold/25 bg-panel p-6 shadow-lux data-[state=open]:animate-in data-[state=open]:fade-in-0", pos)}>
          <div className="mb-4 flex items-start justify-between gap-4">
            <Dialog.Title className="font-display text-2xl">{title}</Dialog.Title>
            <Dialog.Close className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/15 text-ink2 hover:text-v600" aria-label="Close" data-testid="modal-close"><X size={18} /></Dialog.Close>
          </div>
          {desc && <Dialog.Description className="mb-4 text-sm text-ink2">{desc}</Dialog.Description>}
          {!desc && <Dialog.Description className="sr-only">{title}</Dialog.Description>}
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function Accordion({ items, className = "", testid = "accordion", defaultOpen = -1 }) {
  const [o, setO] = useState(defaultOpen);
  return (
    <div className={cn("divide-y divide-ink/10 border-y border-ink/10", className)} data-testid={testid}>
      {items.map(([q, a], i) => (
        <div key={q}>
          <h3 className="font-sans text-base font-semibold">
            <button type="button" aria-expanded={o === i} aria-controls={`${testid}-${i}`} onClick={() => setO(o === i ? -1 : i)} className="flex min-h-[56px] w-full items-center justify-between gap-4 py-3 text-left hover:text-v600">
              {q}<ChevronDown size={18} className={cn("shrink-0 transition-transform duration-200", o === i && "rotate-180")} />
            </button>
          </h3>
          <AnimatePresence initial={false}>
            {o === i && (
              <motion.div id={`${testid}-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25, ease: EASE }} className="overflow-hidden">
                <div className="pb-5 text-ink2 leading-relaxed">{a}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export function Tabs({ tabs, value, onChange, className = "", label = "Tabs" }) {
  return (
    <div role="tablist" aria-label={label} className={cn("inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-ink/12 bg-navy p-1", className)}>
      {tabs.map(([k, l]) => (
        <button key={k} role="tab" type="button" aria-selected={value === k} data-testid={`tab-${k}`} onClick={() => onChange(k)}
          className={cn("min-h-[44px] whitespace-nowrap rounded-full px-5 text-sm font-semibold transition-colors", value === k ? "bg-v500 text-white" : "text-ink2 hover:text-ink")}>{l}</button>
      ))}
    </div>
  );
}

export function Marquee({ items, className = "" }) {
  const row = [...items, ...items];
  return (
    <div className={cn("overflow-hidden", className)} aria-hidden>
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className={cn("font-display text-[clamp(2.2rem,6vw,4.5rem)] tracking-tight", i % 2 ? "outline-text italic" : "")}>{t}</span>
            <span className="h-2 w-2 rotate-45 bg-gold" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Counter({ to, suffix = "", plain }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  const rm = useReducedMotion();
  useEffect(() => { if (!inView) return; if (rm) return setV(to); const c = animate(0, to, { duration: 1.6, ease: EASE, onUpdate: (x) => setV(Math.round(x)) }); return () => c.stop(); }, [inView, to, rm]);
  return <span ref={ref}>{plain ?? `${v}${suffix}`}</span>;
}

export const Tick = ({ on = true }) => (on ? <Check size={16} className="text-ok" aria-label="Included" /> : <span className="text-ink3" aria-label="Not included">—</span>);
