import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, ChevronDown, ExternalLink } from "lucide-react";
import { Badge, Btn, EASE } from "@/components/ui/kit";
import { KIND_LABEL, TYPE_LABEL, lenders, verificationLabel } from "@/data/lenders";
import { fmtDate, initials, cn } from "@/lib/fmt";
import { lenderName } from "@/services";

export const aprRange = (ps) => `${Math.min(...ps.map((p) => p.aprMinPct)).toFixed(2)}%–${Math.max(...ps.map((p) => p.aprMaxPct)).toFixed(2)}%`;

function Monogram({ name, size }) {
  return <span className="mono grid shrink-0 place-items-center rounded-xl border border-ink/10 bg-v800 font-semibold text-ink" style={{ width: size, height: size, fontSize: Math.max(14, size / 3) }} aria-hidden>{initials(name)}</span>;
}

export function LogoMark({ slug, name, size = 52, className = "", decorative = true }) {
  const l = lenders.find((x) => x.slug === slug) || lenders.find((x) => x.name === name);
  const srcs = l && !l.isSampleEntity ? [l.logo, l.domain && `https://www.google.com/s2/favicons?domain=${l.domain}&sz=128`].filter(Boolean) : [];
  const [i, setI] = useState(0);
  const label = name || l?.name || "";
  if (i >= srcs.length) return <Monogram name={label} size={size} />;
  return (
    <span className={cn("logo-tile grid shrink-0 place-items-center overflow-hidden", className)} style={{ width: size, height: size, padding: Math.round(size * 0.14) }}>
      <img src={srcs[i]} alt={decorative ? "" : `${label} logo`} loading="lazy" width={size} height={size} className="h-full w-full object-contain"
        onError={() => setI(i + 1)} onLoad={(e) => { if (e.currentTarget.naturalWidth < 32) setI(i + 1); }} />
    </span>
  );
}

export function Tile({ name, size = 52 }) { return <LogoMark name={name} size={size} />; }

export function LenderCard({ l, compare, onCompare, highlight }) {
  const [why, setWhy] = useState(false);
  const ps = l.productObjs;
  const fee = ps[0]?.processingFeeNote;
  return (
    <motion.article layout transition={{ duration: 0.35, ease: EASE }} data-testid={`lender-card-${l.slug}`} className={cn("card-lux p-5", highlight && "ring-2 ring-gold")}>
      <div className="flex items-start gap-4">
        <div className="text-center">
          <p className="mono text-[14px] uppercase tracking-widest text-ink3">Rank</p>
          <p className="mono text-2xl text-v500" data-testid={`rank-${l.slug}`}>{String(l.publicRank).padStart(2, "0")}</p>
        </div>
        <Tile name={l.name} />
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-xl leading-tight">{l.name}</h3>
          <p className="mt-1 text-sm text-ink3">{KIND_LABEL[l.kind]}{l.isSampleEntity && " · Sample entity"}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">{[...new Set(ps.map((p) => p.type))].slice(0, 2).map((t) => <span key={t} className="chip">{TYPE_LABEL[t]}</span>)}{ps.length > 2 && <span className="chip">+{new Set(ps.map((p) => p.type)).size - 2} more</span>}</div>
      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div><dt className="text-ink3">Illustrative APR</dt><dd className="mono text-ink">{aprRange(ps)} p.a.</dd></div>
        <div><dt className="text-ink3">Last verified</dt><dd className="mono text-ink">{fmtDate(l.lastVerified)}</dd></div>
      </dl>
      <p className="mt-3 text-[14px] text-ink3">{fee}</p>
      <div className="mt-3 flex flex-wrap gap-2"><Badge tone="ok" icon={BadgeCheck}>{verificationLabel(l)}</Badge>{l.kfsRecent && <Badge tone="mute">KFS dated within 60 days (mock)</Badge>}</div>
      <button type="button" aria-expanded={why} onClick={() => setWhy(!why)} data-testid={`why-${l.slug}`} className="mt-4 flex min-h-[44px] items-center gap-2 text-sm font-semibold text-v500">Why this rank <ChevronDown size={15} className={cn("transition-transform", why && "rotate-180")} /></button>
      <AnimatePresence initial={false}>
        {why && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden text-sm text-ink2">
            {l.rankReasons.map((r) => <li key={r} className="flex gap-2 py-1"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />{r}</li>)}
          </motion.ul>
        )}
      </AnimatePresence>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Btn to={`/directory/${l.slug}`} size="sm" data-testid={`view-${l.slug}`}>View profile</Btn>
        <Btn to={`/demo/personalised-rank?lender=${l.slug}`} variant="ghost" size="sm">Preview personalised fit</Btn>
        {onCompare && (
          <label className="ml-auto flex min-h-[44px] cursor-pointer items-center gap-2 text-sm text-ink2">
            <input type="checkbox" className="h-5 w-5 accent-[#6D3CCF]" checked={!!compare} onChange={() => onCompare(l.slug)} data-testid={`compare-${l.slug}`} />Compare
          </label>
        )}
      </div>
    </motion.article>
  );
}

export function ProductCard({ p, lender }) {
  return (
    <article className="card-lux flex flex-col p-5" data-testid={`product-card-${p.slug}`}>
      <div className="flex items-start gap-3">
        <Tile name={lender?.name || lenderName(p.lenderId)} size={44} />
        <div className="min-w-0"><h3 className="font-display text-lg leading-tight">{p.name}</h3><p className="text-sm text-ink3">{lender?.name || lenderName(p.lenderId)}</p></div>
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5"><span className="chip">{TYPE_LABEL[p.type]}</span><span className="chip border-warn/40 text-warn">Illustrative</span></div>
      <p className="mono mt-4 text-[15px]">APR band {p.aprMinPct.toFixed(2)}%–{p.aprMaxPct.toFixed(2)}% p.a.</p>
      <p className="mt-1 text-sm text-ink3">Tenure {p.tenureMonths[0]}–{p.tenureMonths[1]} months</p>
      <p className="mt-2 text-[14px] text-ink3">{p.processingFeeNote}</p>
      <p className="mt-3 border-t border-ink/10 pt-3 text-[14px] leading-snug text-ink3">Illustrative sample data for demonstration only. Not a live offer, not advice, and not a sanction. Verify current terms on the lender's official site and Key Fact Statement.</p>
      <div className="mt-4 flex flex-wrap gap-2"><Btn to={`/products/${p.slug}`} size="sm">View sample</Btn><Btn to={`/demo/personalised-rank?lender=${p.lenderId}`} variant="ghost" size="sm">Preview rank</Btn></div>
    </article>
  );
}

export const ExtLink = ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-v500 underline underline-offset-4">{children}<ExternalLink size={14} /></a>;
