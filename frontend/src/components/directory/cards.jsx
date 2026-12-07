import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, ChevronDown, ExternalLink, ShieldCheck, Star } from "lucide-react";
import { Badge, Btn, EASE } from "@/components/ui/kit";
import { KIND_LABEL, TYPE_LABEL, lenders, verificationLabel } from "@/data/lenders";
import { fmtDate, initials, cn } from "@/lib/fmt";
import { lenderName } from "@/services";

export const aprRange = (ps) =>
  `${Math.min(...ps.map((p) => p.aprMinPct)).toFixed(2)}%–${Math.max(
    ...ps.map((p) => p.aprMaxPct)
  ).toFixed(2)}%`;

function Monogram({ name, size }) {
  return (
    <span
      className="mono grid shrink-0 place-items-center rounded-lg border border-[#E5E7EB] bg-[#F2F7FF] font-bold text-[#0F172A]"
      style={{ width: size, height: size, fontSize: Math.max(14, size / 3) }}
      aria-hidden
    >
      {initials(name)}
    </span>
  );
}

export function LogoMark({ slug, name, size = 52, className = "", decorative = true }) {
  const l = lenders.find((x) => x.slug === slug) || lenders.find((x) => x.name === name);
  const srcs =
    l && !l.isSampleEntity
      ? [l.logo, l.domain && `https://www.google.com/s2/favicons?domain=${l.domain}&sz=128`].filter(Boolean)
      : [];
  const [i, setI] = useState(0);
  const label = name || l?.name || "";
  if (i >= srcs.length) return <Monogram name={label} size={size} />;
  return (
    <span
      className={cn("logo-tile grid shrink-0 place-items-center overflow-hidden", className)}
      style={{ width: size, height: size, padding: Math.round(size * 0.14) }}
    >
      <img
        src={srcs[i]}
        alt={decorative ? "" : `${label} logo`}
        loading="lazy"
        width={size}
        height={size}
        className="h-full w-full object-contain"
        onError={() => setI(i + 1)}
        onLoad={(e) => {
          if (e.currentTarget.naturalWidth < 48) setI(i + 1);
        }}
      />
    </span>
  );
}

export function Tile({ name, size = 52 }) {
  return <LogoMark name={name} size={size} />;
}

export function LenderCard({ l, compare, onCompare, highlight }) {
  const [why, setWhy] = useState(false);
  const ps = l.productObjs;
  const fee = ps[0]?.processingFeeNote || "Standard bank tariff";
  const uniqueTypes = [...new Set(ps.map((p) => p.type))];

  return (
    <motion.article
      layout
      transition={{ duration: 0.3, ease: EASE }}
      data-testid={`lender-card-${l.slug}`}
      className={cn(
        "overflow-hidden rounded-[12px] border border-[#E5E7EB] bg-white shadow-lux transition-[border-color,box-shadow] hover:border-[#2563EB]/45",
        highlight && "ring-2 ring-[#0066FF]"
      )}
    >
      {/* Top Award / Verification Ribbon */}
      <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-[#F2F7FF] px-5 py-2 text-[11px] font-bold uppercase tracking-wider text-[#0F172A]">
        <span className="flex items-center gap-1.5">
          <BadgeCheck size={13} className="text-[#0066FF]" />
          {verificationLabel(l)}
        </span>
        <span className="font-mono text-[#0066FF]" data-testid={`rank-${l.slug}`}>
          RANK #{String(l.publicRank).padStart(2, "0")}
        </span>
      </div>

      <div className="p-5">
        {/* Header Row */}
        <div className="flex items-start gap-3.5">
          <Tile name={l.name} size={48} />
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-lg font-bold leading-snug text-[#0F172A]">{l.name}</h3>
            <p className="mt-0.5 text-xs font-medium text-[#6B7280]">{KIND_LABEL[l.kind]}</p>
          </div>
        </div>

        {/* Clickable Blue Category Pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {uniqueTypes.slice(0, 3).map((t) => (
            <Link
              key={t}
              to={`/loans/${t}`}
              className="rounded-[4px] bg-[#0066FF] px-2.5 py-1 text-[11px] font-bold text-white transition-colors hover:bg-[#0052CC]"
            >
              {TYPE_LABEL[t]}
            </Link>
          ))}
          {uniqueTypes.length > 3 && (
            <Link
              to={`/directory/${l.slug}`}
              className="rounded-[4px] bg-[#0F172A] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#0066FF]"
            >
              +{uniqueTypes.length - 3} more
            </Link>
          )}
        </div>

        {/* 4-Column Metric Grid */}
        <dl className="mt-4 grid grid-cols-2 gap-3 rounded-lg bg-[#F4F5F7] p-3.5 text-xs">
          <div>
            <dt className="font-semibold text-[#6B7280]">Est. APR</dt>
            <dd className="mono mt-0.5 font-bold text-[#0F172A]">{aprRange(ps)}</dd>
          </div>
          <div>
            <dt className="font-semibold text-[#6B7280]">Last verified</dt>
            <dd className="mono mt-0.5 font-semibold text-[#0F172A]">{fmtDate(l.lastVerified)}</dd>
          </div>
          <div className="col-span-2 border-t border-[#E5E7EB] pt-2">
            <dt className="font-semibold text-[#6B7280]">Processing Fee</dt>
            <dd className="mt-0.5 text-[#374151]">{fee}</dd>
          </div>
        </dl>

        {/* Actions */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Btn to={`/directory/${l.slug}`} size="sm" data-testid={`view-${l.slug}`}>
            VIEW PROFILE <ArrowUpRight size={14} />
          </Btn>
          <Btn to={`/demo/personalised-rank?lender=${l.slug}`} variant="ghost" size="sm">
            Soft-Pull Fit
          </Btn>
          {onCompare && (
            <label className="ml-auto flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#374151]">
              <input
                type="checkbox"
                className="h-4 w-4 accent-[#0066FF]"
                checked={!!compare}
                onChange={() => onCompare(l.slug)}
                data-testid={`compare-${l.slug}`}
              />
              Compare
            </label>
          )}
        </div>

        {/* Expandable Pros & Rank Rationale Accordion */}
        <div className="mt-4 border-t border-[#E5E7EB] pt-2">
          <button
            type="button"
            aria-expanded={why}
            onClick={() => setWhy(!why)}
            data-testid={`why-${l.slug}`}
            className="flex w-full items-center justify-between py-1.5 text-xs font-bold text-[#0066FF]"
          >
            <span>Pros, Policy &amp; Rank Rationale</span>
            <ChevronDown size={15} className={cn("transition-transform", why && "rotate-180")} />
          </button>
          <AnimatePresence initial={false}>
            {why && (
              <motion.ul
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden pt-1 text-xs text-[#374151]"
              >
                {l.rankReasons.map((r) => (
                  <li key={r} className="flex gap-2 py-1">
                    <ShieldCheck size={13} className="mt-0.5 shrink-0 text-[#0066FF]" />
                    <span>{r}</span>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.article>
  );
}

export function ProductCard({ p, lender }) {
  return (
    <article
      className="flex flex-col justify-between overflow-hidden rounded-[12px] border border-[#E5E7EB] bg-white shadow-lux transition-[border-color,box-shadow] hover:border-[#2563EB]/45"
      data-testid={`product-card-${p.slug}`}
    >
      <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-[#F2F7FF] px-5 py-2 text-[11px] font-bold uppercase tracking-wider text-[#0F172A]">
        <span>{TYPE_LABEL[p.type]}</span>
        <span className="text-[#0066FF]">Verified KFS</span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-start gap-3">
            <Tile name={lender?.name || lenderName(p.lenderId)} size={44} />
            <div className="min-w-0">
              <h3 className="font-display text-lg font-bold leading-snug text-[#0F172A]">{p.name}</h3>
              <p className="text-xs font-medium text-[#6B7280]">{lender?.name || lenderName(p.lenderId)}</p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 rounded-lg bg-[#F4F5F7] p-3 text-xs">
            <div>
              <p className="font-semibold text-[#6B7280]">Est. APR</p>
              <p className="mono mt-0.5 font-bold text-[#0F172A]">
                {p.aprMinPct.toFixed(2)}%–{p.aprMaxPct.toFixed(2)}%
              </p>
            </div>
            <div>
              <p className="font-semibold text-[#6B7280]">Tenure</p>
              <p className="mono mt-0.5 font-semibold text-[#0F172A]">
                {p.tenureMonths[0]}–{p.tenureMonths[1]} mos
              </p>
            </div>
          </div>

          <p className="mt-3 text-xs text-[#374151]">{p.processingFeeNote}</p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2 border-t border-[#E5E7EB] pt-4">
          <Btn to={`/products/${p.slug}`} size="sm" className="flex-1">
            LEARN MORE <ArrowUpRight size={14} />
          </Btn>
          <Btn to={`/demo/personalised-rank?lender=${p.lenderId}`} variant="ghost" size="sm">
            Get Rate
          </Btn>
        </div>
      </div>
    </article>
  );
}

export function RoundupCard({ p, lender, pickLabel, rankIdx = 0, compare, onCompare }) {
  const [tab, setTab] = useState(null);
  const rating = (4.9 - Math.min(rankIdx * 0.1, 0.5)).toFixed(1);
  const name = lender?.name || lenderName(p.lenderId);

  const tabs = {
    fees: {
      label: "Rates & Fees",
      content: `${p.processingFeeNote}. Foreclosure / Pre-closure: ${p.foreclosureNote}. All terms governed by official Key Fact Statement (KFS).`,
    },
    details: {
      label: "Product details",
      content: `Est. APR ${p.aprMinPct.toFixed(2)}%–${p.aprMaxPct.toFixed(2)}% p.a. across ${p.tenureMonths[0]}–${p.tenureMonths[1]} months tenure. Zero-hit soft pull matching supported via RinKram Centralized Vault.`,
    },
    take: {
      label: "RinKram's take",
      content:
        lender?.rankReasons?.[0] ||
        `Ranked #${String(lender?.publicRank || rankIdx + 1).padStart(2, "0")} for transparent KFS disclosures, predictable fee structure, and fast digital underwriting.`,
    },
  };

  return (
    <article
      className="overflow-hidden rounded-lg border border-[#D8D9DA] bg-white transition-[border-color] hover:border-[#2563EB]/60"
      data-testid={`roundup-card-${p.slug}`}
    >
      {/* Top Pick Ribbon (NerdWallet Soft Tint Header) */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#BFDBFE] bg-[#EFF6FF] px-6 py-2.5 text-xs font-semibold text-[#0F172A]">
        <span>
          Our pick for: <span className="text-[#1D4ED8]">{pickLabel || `Top ${TYPE_LABEL[p.type]} option`}</span>
        </span>
        <span className="mono text-xs font-semibold text-[#1D4ED8]">
          Verified KFS · Rank #{String(lender?.publicRank || rankIdx + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Main Horizontal Row */}
      <div className="p-6">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <Tile name={name} size={60} />
            <div>
              <Link
                to={`/products/${p.slug}`}
                className="font-display text-[22px] font-bold leading-snug text-[#0F172A] hover:text-[#2563EB]"
              >
                {p.name}
              </Link>
              <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs">
                <span className="font-semibold text-[#475569]">{name}</span>
                <span className="inline-flex items-center gap-1 font-bold text-[#0F172A]">
                  <span className="inline-flex items-center gap-0.5" aria-hidden>
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} size={12} className="fill-[#2563EB] text-[#2563EB]" />
                    ))}
                  </span>
                  <span className="tabular ml-0.5">{rating}</span>
                  <span className="font-normal text-[#64748B]">RinKram rating</span>
                </span>
                {onCompare && (
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[#D8D9DA] px-2.5 py-1 font-semibold text-[#334155] hover:border-[#2563EB]">
                    <input
                      type="checkbox"
                      className="h-3.5 w-3.5 accent-[#2563EB]"
                      checked={!!compare}
                      onChange={() => onCompare(p.slug)}
                    />
                    Add to compare
                  </label>
                )}
              </div>
            </div>
          </div>

          {/* Right CTA Block */}
          <div className="flex shrink-0 flex-col items-stretch sm:items-end">
            <Link
              to={`/products/${p.slug}`}
              className="inline-flex min-h-[42px] min-w-[180px] items-center justify-center gap-1.5 rounded-[4px] bg-[#2563EB] px-6 text-sm font-bold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              Learn more <ArrowUpRight size={15} />
            </Link>
            <div className="mt-1.5 flex items-center gap-3 text-xs text-[#64748B]">
              <span>on {lender?.short || name}&apos;s rail</span>
              <Link to={`/demo/personalised-rank?lender=${p.lenderId}`} className="font-semibold text-[#2563EB] hover:underline">
                Get my rate
              </Link>
            </div>
          </div>
        </div>

        {/* Hairline-Divided 4-Column Specs Grid (No card-inside-card box) */}
        <dl className="mt-6 grid grid-cols-2 divide-y divide-[#E5E7EB] border-t border-[#E5E7EB] pt-4 text-xs sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="py-2 sm:py-0 sm:pr-4">
            <dt className="font-medium text-[#64748B]">Est. APR</dt>
            <dd className="mono mt-1 text-base font-bold text-[#0F172A]">
              {p.aprMinPct.toFixed(2)}%–{p.aprMaxPct.toFixed(2)}%
            </dd>
          </div>
          <div className="py-2 sm:px-4 sm:py-0">
            <dt className="font-medium text-[#64748B]">Loan term</dt>
            <dd className="mono mt-1 text-base font-bold text-[#0F172A]">
              {p.tenureMonths[0]}–{p.tenureMonths[1]} mos
            </dd>
          </div>
          <div className="py-2 sm:px-4 sm:py-0">
            <dt className="font-medium text-[#64748B]">Processing fee</dt>
            <dd className="mt-1 font-semibold text-[#0F172A] line-clamp-2">{p.processingFeeNote}</dd>
          </div>
          <div className="py-2 sm:pl-4 sm:py-0">
            <dt className="font-medium text-[#64748B]">Recommended credit score</dt>
            <dd className="mt-1 font-semibold text-[#0F172A]">680–850 (Good+)</dd>
          </div>
        </dl>
      </div>

      {/* Stacked Full-Width Accordion Footer (NerdWallet Pattern) */}
      <div className="divide-y divide-[#D8D9DA] border-t border-[#D8D9DA]">
        {Object.entries(tabs).map(([k, v]) => {
          const open = tab === k;
          return (
            <div key={k}>
              <button
                type="button"
                onClick={() => setTab(open ? null : k)}
                aria-expanded={open}
                className="flex w-full items-center justify-between px-6 py-3.5 text-left text-xs font-bold text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
              >
                <span>{v.label}</span>
                <ChevronDown size={15} className={cn("text-[#64748B] transition-transform", open && "rotate-180 text-[#2563EB]")} />
              </button>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="border-t border-[#E5E7EB] bg-[#F8FAFC] px-6 py-3.5 text-xs leading-relaxed text-[#334155]">
                      {v.content}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </article>
  );
}

const LENDER_PICK_BADGES = [
  "Best for lowest all-in APR & transparent KFS",
  "Best for fast digital approval & soft pull",
  "Best for flexible tenure & low prepayment fees",
  "Best for broad branch network & prime borrowers",
  "Best for MSME & self-employed cashflow fit",
  "Best for digital-first instant underwriting",
];

export function NerdLenderRow({ l, rankIdx = 0, activeProduct, compare, onCompare }) {
  const [open, setOpen] = useState(false);
  const rating = (5.0 - Math.min(rankIdx * 0.1, 0.5)).toFixed(1);
  const targetProd =
    (activeProduct && l.productObjs?.find((p) => p.type === activeProduct)) ||
    l.productObjs?.[0];
  const aprText = targetProd
    ? `${targetProd.aprMinPct.toFixed(2)}%–${targetProd.aprMaxPct.toFixed(2)}%`
    : aprRange(l.productObjs || []);
  const tenureText = targetProd
    ? `${targetProd.tenureMonths[0]}–${targetProd.tenureMonths[1]} mos`
    : "12–84 mos";
  const pickTag = LENDER_PICK_BADGES[rankIdx % LENDER_PICK_BADGES.length];
  const prodLabel = activeProduct ? `${TYPE_LABEL[activeProduct]} loans` : "Multi-product";

  return (
    <article
      className="overflow-hidden rounded-lg border border-[#D8D9DA] bg-white transition-[border-color] hover:border-[#2563EB]/60"
      data-testid={`lender-card-${l.slug}`}
    >
      {/* Top Tinted Header Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#BFDBFE] bg-[#EFF6FF] px-5 py-2 text-xs font-semibold text-[#0F172A]">
        <span className="text-[#1D4ED8]">{pickTag}</span>
        {onCompare && (
          <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#334155]">
            <input
              type="checkbox"
              className="h-3.5 w-3.5 accent-[#2563EB]"
              checked={!!compare}
              onChange={() => onCompare(l.slug)}
              data-testid={`compare-${l.slug}`}
            />
            Add to compare
          </label>
        )}
      </div>

      {/* Main Horizontal 4-Zone Row */}
      <div className="px-5 py-4">
        <div className="grid items-center gap-4 md:grid-cols-[1.35fr_1fr_0.9fr_0.9fr_auto]">
          {/* Zone 1: Brand + Regulator */}
          <div className="flex items-center gap-3.5">
            <Tile name={l.name} size={48} />
            <div className="min-w-0">
              <Link
                to={`/directory/${l.slug}`}
                className="font-display text-lg font-bold text-[#0F172A] hover:text-[#2563EB]"
              >
                {l.name}
              </Link>
              <p className="text-xs text-[#64748B]">
                RBI Regulated · {KIND_LABEL[l.kind]}
              </p>
            </div>
          </div>

          {/* Zone 2: Rating + Product Type */}
          <div>
            <p className="text-xs font-medium text-[#2563EB]">RinKram rating</p>
            <div className="mt-0.5 flex items-center gap-1.5">
              <span className="inline-flex items-center gap-0.5" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={13} className="fill-[#2563EB] text-[#2563EB]" />
                ))}
              </span>
              <span className="mono text-sm font-bold text-[#0F172A]">{rating}</span>
            </div>
            <p className="mt-0.5 text-xs text-[#64748B]">{prodLabel}</p>
          </div>

          {/* Zone 3: Est. APR */}
          <div>
            <p className="text-xs font-medium text-[#64748B]">Est. APR</p>
            <p className="mono mt-0.5 text-lg font-bold text-[#0F172A]">{aprText}</p>
          </div>

          {/* Zone 4: Loan Term */}
          <div>
            <p className="text-xs font-medium text-[#64748B]">Loan term</p>
            <p className="mono mt-0.5 text-lg font-bold text-[#0F172A]">{tenureText}</p>
          </div>

          {/* Zone 5: Primary CTA */}
          <div className="flex flex-col items-stretch md:items-end">
            <Link
              to={`/demo/personalised-rank?lender=${l.slug}`}
              className="inline-flex h-10 min-w-[156px] items-center justify-center gap-1.5 rounded-[4px] bg-[#2563EB] px-5 text-xs font-bold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              Get my rate <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        {/* Expandable "Our take on [Lender]" */}
        <div className="mt-3 pt-2.5 border-t border-[#F1F5F9]">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline"
          >
            Our take on {l.short}
            <ChevronDown size={14} className={cn("transition-transform", open && "rotate-180")} />
          </button>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-3 rounded-md border border-[#E5E7EB] bg-[#F8FAFC] p-4 text-xs text-[#334155]">
                  <p className="font-semibold text-[#0F172A]">
                    Why {l.name} earned Rank #{String(l.publicRank).padStart(2, "0")}:
                  </p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4">
                    {(l.rankReasons || []).map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <Link
                      to={`/directory/${l.slug}`}
                      className="font-bold text-[#2563EB] hover:underline"
                    >
                      Read full {l.short} review &amp; KFS terms
                    </Link>
                    {targetProd && (
                      <Link
                        to={`/products/${targetProd.slug}`}
                        className="font-semibold text-[#475569] hover:text-[#2563EB]"
                      >
                        View {targetProd.name} details
                      </Link>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </article>
  );
}

export const ExtLink = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-1.5 font-semibold text-[#0066FF] underline underline-offset-4"
  >
    {children}
    <ExternalLink size={14} />
  </a>
);
