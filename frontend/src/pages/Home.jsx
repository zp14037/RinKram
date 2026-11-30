import React, { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import * as LucideIcons from "lucide-react";
import { AnimatePresence, LayoutGroup, motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Check, ChevronRight, Clock, EyeOff, PhoneCall, RefreshCw, Scale, ShieldAlert, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { Accordion, Badge, Btn, Counter, EASE, Eyebrow, MaskLines, Marquee, Page, Photo, Reveal, SectionHead, Disclaimer } from "@/components/ui/kit";
import { LogoMark, ProductCard, Tile, aprRange } from "@/components/directory/cards";
import { BeforeAfter } from "@/components/home/BeforeAfter";
import { LogoStrip } from "@/components/home/LogoStrip";
import { BorrowerAsk } from "@/components/search/BorrowerAsk";
import { WaitlistForm } from "@/components/ui/Waitlist";
import { useConcierge } from "@/components/ui/ConciergeModal";
import { FAQ, IMG, PLACEHOLDER_STATS } from "@/data/constants";
import { CALCULATORS, CURRENCY_SYMBOLS, INSTRUMENT_CATEGORIES, INTERNATIONAL_PRODUCTS } from "@/data/international";
import { BLOG_POSTS } from "@/data/blog";
import { getLenders, getProduct } from "@/services";
import { useCountry, useReducedMotion, useScope } from "@/store";
import { useScramble } from "@/components/demos/shared";
import { cn } from "@/lib/fmt";

function CurrencyRing({ rm }) {
  const outer = CURRENCY_SYMBOLS;
  const inner = CURRENCY_SYMBOLS.slice(0, 10);
  const renderRing = (items, radiusPct, reverse = false) => {
    const dur = reverse ? 55 : 75;
    return (
      <motion.div
        animate={rm ? undefined : { rotate: reverse ? -360 : 360 }}
        transition={rm ? undefined : { duration: dur, repeat: Infinity, ease: "linear" }}
        className="relative h-full w-full"
      >
        {items.map((sym, i) => {
          const angle = (i / items.length) * Math.PI * 2;
          const x = 50 + radiusPct * Math.cos(angle);
          const y = 50 + radiusPct * Math.sin(angle);
          return (
            <div
              key={`${sym}-${i}`}
              style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
              className="pointer-events-none absolute"
            >
              <motion.span
                animate={rm ? undefined : { rotate: reverse ? 360 : -360 }}
                transition={rm ? undefined : { duration: dur, repeat: Infinity, ease: "linear" }}
                className="mono inline-block select-none rounded-full border border-[#0066FF]/15 bg-white/80 px-2.5 py-1 text-sm font-semibold text-[#0066FF]/65 shadow-sm backdrop-blur-sm"
              >
                {sym}
              </motion.span>
            </div>
          );
        })}
      </motion.div>
    );
  };

  return (
    <div className="pointer-events-none absolute -right-44 -top-28 h-[46rem] w-[46rem] opacity-90 sm:-right-28 sm:-top-20" aria-hidden data-testid="currency-ring">
      <div className="absolute inset-0 rounded-full border border-[#0066FF]/15">
        {renderRing(outer, 49, false)}
      </div>
      <div className="absolute inset-[18%] rounded-full border border-[#1B1DC7]/15">
        {renderRing(inner, 49, true)}
      </div>
    </div>
  );
}

function HeroVisual() {
  const base = getLenders({}).slice(0, 4);
  const [order, setOrder] = useState("rank");
  const [open, setOpen] = useState(base[0].slug);
  const [run, setRun] = useState(0);
  const rm = useReducedMotion();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [7, -7]), { stiffness: 80, damping: 18 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-9, 9]), { stiffness: 80, damping: 18 });
  const rows = order === "rank" ? base : [...base].sort((a, b) => Math.min(...a.productObjs.map((p) => p.aprMinPct)) - Math.min(...b.productObjs.map((p) => p.aprMinPct)));
  const line = useScramble("RinKram line · 022 4XX 0147", run);
  useEffect(() => { const t = setTimeout(() => setRun(1), 1800); return () => clearTimeout(t); }, []);
  const move = (e) => { if (rm) return; const r = e.currentTarget.getBoundingClientRect(); mx.set(((e.clientX - r.left) / r.width) * 2 - 1); my.set(((e.clientY - r.top) / r.height) * 2 - 1); };
  return (
    <div className="relative mx-auto w-full max-w-[34rem] [perspective:1400px]" onPointerMove={move} onPointerLeave={() => { mx.set(0); my.set(0); }} data-testid="hero-visual">
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="relative pb-24 pt-6 sm:pb-28">
        <div className="ml-auto h-[22rem] w-[78%] sm:h-[27rem]" style={{ transform: "translateZ(-40px)" }}>
          <Photo src={IMG.phone} alt="A person checking a phone in a dim room" className="h-full w-full" lazy={false} style={{ clipPath: "inset(0 round 999px 999px 28px 28px)" }} />
        </div>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.9, ease: EASE }} style={{ transform: "translateZ(60px)" }} className="glass absolute left-0 top-16 w-[88%] rounded-2xl p-4 shadow-lux sm:top-20 sm:p-5">
          <div className="mb-3 flex items-center justify-between"><p className="eyebrow">Sample rank · non-personalised</p>
            <button type="button" onClick={() => setOrder(order === "rank" ? "apr" : "rank")} data-testid="hero-reorder" className="flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-v500"><RefreshCw size={13} />{order === "rank" ? "By rank" : "By APR"}</button></div>
          <LayoutGroup><ul className="space-y-1.5" data-testid="hero-rank-list">
            {rows.map((l) => (
              <motion.li layout transition={{ duration: 0.5, ease: EASE }} key={l.slug} className="rounded-xl border border-ink/10 bg-deep/40">
                <button type="button" onClick={() => setOpen(open === l.slug ? null : l.slug)} aria-expanded={open === l.slug} className="flex min-h-[48px] w-full items-center gap-3 px-3 text-left">
                  <span className="mono text-v500">{String(l.publicRank).padStart(2, "0")}</span>
                  <LogoMark slug={l.slug} name={l.name} size={30} /><span className="min-w-0 flex-1 truncate text-[14px] font-semibold">{l.short}</span>
                  <span className="mono text-[14px] text-ink2">{aprRange(l.productObjs).replace(/\.00/g, "")}</span>
                </button>
                <AnimatePresence initial={false}>{open === l.slug && (
                  <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden px-3 pb-3 text-[14px] leading-snug text-ink2"><span className="text-v500">Why this rank:</span> {l.rankReasons[1]} Foreclosure: {l.productObjs[0].foreclosureNote.replace("Illustrative: ", "")}</motion.p>
                )}</AnimatePresence>
              </motion.li>
            ))}
          </ul></LayoutGroup>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.2, ease: EASE }} style={{ transform: "translateZ(110px)" }} className="glass absolute -bottom-0 right-0 w-[72%] rounded-2xl p-4 shadow-lux sm:w-[62%]">
          <div className="flex items-center gap-2 text-sm text-ink3"><PhoneCall size={14} />Phone row</div>
          <p className="mono mt-1 text-[14px] text-ink2 line-through decoration-gold/60">+91 98XXX XXXXX</p>
          <p className="mono mt-1 break-words text-[14px] text-v600" data-testid="hero-scramble" aria-live="off">{line}</p>
          <button type="button" onClick={() => setRun((r) => r + 1)} className="mt-1 min-h-[44px] text-sm font-semibold text-v500 underline underline-offset-4" data-testid="hero-replay">Replay mask</button>
        </motion.div>
      </motion.div>
      <p className="mono text-center text-[14px] text-ink3">Live rates updated daily from official bank tariffs.</p>
    </div>
  );
}

function Hero() {
  const rm = useReducedMotion();
  const [country] = useCountry();
  const openConcierge = useConcierge();
  const ref = useRef(null);
  const pills = [
    [ShieldCheck, `${country.flag} ${country.name} · ${country.regulator}`, `${country.benchmark} · ${country.depositInsurance}`],
    [EyeOff, "Masked number & Zero-Hit match", "Soft pull matching first; your real number stays hidden until consent."],
    [Scale, "National & International", country.internationalSummary],
  ];
  return (
    <section ref={ref} className="wash animate-wash grain relative overflow-hidden pt-36 sm:pt-40 lg:pt-44" data-testid="hero">
      <CurrencyRing rm={rm} />
      <div className="container-x relative z-10">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.8 }} className="eyebrow flex items-center gap-3">
          <span className="gold-rule w-10" />{country.flag} {country.name} ({country.currency} {country.symbol}) · International Capital Rail
        </motion.p>
        <h1 className="mt-5 font-serif font-medium leading-[1.04] tracking-[-0.03em] text-[clamp(2.2rem,8.2vw,3.8rem)] lg:text-[clamp(3.2rem,5.4vw,5.2rem)]" data-testid="hero-headline">
          <MaskLines lines={["Your capital.", "Any border.", "One honest platform."]} delay={0.2} lastClass="italic text-[#0066FF]" />
        </h1>
        <div className="mt-10 grid items-start gap-12 lg:mt-12 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <Reveal delay={0.6} y={16}>
              <p className="max-w-xl text-[1.05rem] leading-relaxed text-ink2">
                Currently tailored for <strong>{country.flag} {country.name}</strong> ({country.currency}). Browse{" "}
                <strong>National</strong> {country.name} banks &amp; credit alongside <strong>International</strong> foreign banks,
                cross-border ECB/FDI, 13 financial instruments, and multi-jurisdiction company formation.
              </p>
            </Reveal>
            <Reveal delay={0.75} y={16} className="mt-7 flex flex-wrap items-center gap-3">
              <Btn to="/directory" data-testid="hero-cta-explore">Explore {country.name} Directory <ArrowRight size={16} /></Btn>
              <Btn to="/directory?scope=international" variant="ghost">Foreign Banks</Btn>
              <Btn to="/ecb" variant="ghost">ECB &amp; FDI</Btn>
              <button
                type="button"
                onClick={() => openConcierge({ type: "retail" })}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#0066FF]/30 bg-white/90 px-4 py-2 text-sm font-semibold text-[#0066FF] shadow-sm backdrop-blur transition-all hover:bg-[#F2F7FF] hover:border-[#0066FF]"
                data-testid="hero-fasttrack-btn"
              >
                <Sparkles size={14} /> FastTrack Concierge (₹1,499)
              </button>
            </Reveal>
            <BorrowerAsk />
            <ul className="mt-9 grid gap-3" data-testid="trust-strip">
              {pills.map(([I, t, d], i) => (
                <motion.li key={t} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9 + i * 0.08, duration: 0.6, ease: EASE }} className="flex items-start gap-3 rounded-2xl border border-[#BFD9FF] bg-white/80 p-4 backdrop-blur">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#F2F7FF] text-[#0066FF]"><I size={18} /></span>
                  <span><span className="block text-[15px] font-semibold">{t}</span><span className="text-sm text-ink2">{d}</span></span>
                </motion.li>
              ))}
            </ul>
          </div>
          <HeroVisual />
        </div>
      </div>
      <div className="mt-16 h-px w-full bg-gradient-to-r from-transparent via-[#0066FF]/30 to-transparent" />
    </section>
  );
}

function ShelfRow({ title, subtitle, items }) {
  return (
    <div className="mt-10 first:mt-0">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">{title}</h2>
        {subtitle && <span className="text-sm text-ink3">{subtitle}</span>}
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
        {items.map((item) => {
          const Icon = LucideIcons[item.icon] || LucideIcons.Globe;
          return (
            <Link
              key={item.label}
              to={item.to}
              className="group relative flex flex-col items-center rounded-2xl border border-[#E4E4E3] bg-white p-4 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-[#BFD9FF] hover:shadow-md"
            >
              {item.badge && (
                <span className="mb-2 rounded-full bg-gradient-to-r from-[#C8ECD2] to-[#DEF3E4] px-2.5 py-0.5 text-[10px] font-semibold text-[#0E471E]">
                  {item.badge}
                </span>
              )}
              <span className="grid h-14 w-14 place-items-center rounded-full bg-[#F2F7FF] text-[#0066FF] transition-colors group-hover:bg-[#0066FF] group-hover:text-white">
                <Icon size={24} />
              </span>
              <span className="mt-3 text-xs font-semibold leading-snug text-ink group-hover:text-[#0066FF]">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function ProductShelf() {
  const [scope] = useScope();
  const [country] = useCountry();
  const showNational = scope === "All" || scope === "National (India)";
  const showInternational = scope === "All" || scope === "International (Global)";
  return (
    <section className="section bg-white" data-testid="product-shelf">
      <div className="container-x">
        <SectionHead
          eyebrow={`${country.flag} ${country.name} · ${scope === "National (India)" ? `National (${country.name})` : scope}`}
          title="Loans, Cross-Border Capital & Instruments."
          lead={`Dynamic view for ${country.name} (${country.currency}) — switch your country in the top bar to preview any market.`}
        />
        <div className="mt-10">
          {showNational && (
            <ShelfRow
              title={`National — ${country.flag} ${country.name} Loans & Banking`}
              subtitle={country.nationalSubtitle}
              items={country.nationalProducts}
            />
          )}
          {showInternational && (
            <ShelfRow
              title={`International — Cross-Border & Foreign Markets (Outside ${country.name})`}
              subtitle={country.internationalSummary}
              items={INTERNATIONAL_PRODUCTS}
            />
          )}
          <ShelfRow title="Financial Instruments & Markets (13 Categories)" subtitle="With Financing Availability Matrix" items={INSTRUMENT_CATEGORIES} />
        </div>
      </div>
    </section>
  );
}

function TurnkeyConciergeShelf() {
  const openConcierge = useConcierge();

  const services = [
    {
      type: "retail",
      title: "FastTrack Retail Loan Concierge",
      fee: "₹1,499",
      period: "one-time per file",
      badge: "Most Popular",
      sla: "48–72h Sanction SLA",
      summary: "Dedicated Underwriter + 0 Telemarketing Spam + Bank Branch Manager Direct Escrow.",
      points: [
        "100% single-point masked liaison (no data leakage)",
        "Pre-underwriting bank statement scrub & ITR check",
        "Direct branch-manager docket submission",
        "100% Money-Back SLA Refund Guarantee",
      ],
      cta: "Book Retail Concierge",
    },
    {
      type: "msme",
      title: "MSME & Commercial Debt Desk",
      fee: "₹4,999",
      period: "one-time per package",
      badge: "Commercial Debt",
      sla: "5-Day Turnkey Sanction",
      summary: "Working Capital Docket + GST Reconciliation + CGTMSE Subsidy Structuring up to ₹10 Cr.",
      points: [
        "Financial ratio analysis & cashflow modeling",
        "CGTMSE collateral-free guarantee docket",
        "TReDS trade receivables desk onboarding",
        "Direct presentation to PSU credit committees",
      ],
      cta: "Book MSME Desk",
    },
    {
      type: "ecb",
      title: "RBI ECB & FDI Regulatory Desk",
      fee: "₹29,999+",
      period: "turnkey filing",
      badge: "Cross-Border",
      sla: "Turnkey RBI Filing",
      summary: "Form ECB LRN Generation + Form FC-GPR on FIRMS Portal + Certified CA DCF Valuation.",
      points: [
        "RBI Master Direction 2026 compliance audit",
        "AD Category-I Bank regulatory submission",
        "FIRC & inward remittance clearance",
        "Offshore syndication (Singapore / GIFT IFSC)",
      ],
      cta: "Book Cross-Border Desk",
    },
  ];

  return (
    <section className="section bg-[#F2F7FF]/50 border-y border-ink/10" data-testid="turnkey-concierge-shelf">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHead
            eyebrow="Tired of 40 Spam Calls & Paperwork Delays?"
            title="Why Pay for Simplicity? Meet RinKram Turnkey Desks."
            lead="Independent DIY borrowing wastes 35+ days chasing branch officers. RinKram's Turnkey Desks assign a dedicated underwriter to prepare your credit docket, sanitize paperwork, and deliver guaranteed sanctions."
          />
          <Btn to="/pricing" variant="ghost" size="sm">
            View DIY vs Turnkey Matrix <ArrowRight size={14} />
          </Btn>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.type}
              className={cn(
                "relative flex flex-col justify-between rounded-3xl border bg-white p-7 shadow-sm transition-all hover:shadow-md",
                s.type === "retail" ? "border-[#0066FF] ring-2 ring-[#0066FF]/15" : "border-ink/10"
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className={cn(
                    "rounded-full px-3 py-0.5 text-xs font-bold uppercase tracking-wider",
                    s.type === "retail" ? "bg-[#0066FF] text-white" : "bg-[#F2F7FF] text-[#0066FF]"
                  )}>
                    {s.badge}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-semibold text-[#0E471E]">
                    <Clock size={13} /> {s.sla}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-ink">{s.title}</h3>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-mono text-3xl font-bold text-ink">{s.fee}</span>
                  <span className="text-xs text-ink3">{s.period}</span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-ink2">{s.summary}</p>

                <ul className="mt-5 space-y-2.5 text-xs text-ink2 border-t border-ink/10 pt-4">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#EBF7EE] text-[#0E471E]">
                        <Check size={11} />
                      </span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-ink/10">
                <Btn
                  onClick={() => openConcierge({ type: s.type })}
                  className="w-full text-center"
                  variant={s.type === "retail" ? "primary" : "ghost"}
                  size="sm"
                >
                  {s.cta} <ArrowRight size={14} />
                </Btn>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-[#BFD9FF] bg-white p-5 shadow-sm sm:flex sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#EBF7EE] text-[#0E471E]">
              <ShieldCheck size={20} />
            </span>
            <div>
              <p className="text-sm font-bold text-ink">The Simplicity SLA Guarantee</p>
              <p className="text-xs text-ink2">
                48h Sanction Turnaround · Zero Telemarketing Spam · 100% Money-Back Guarantee if not processed on time.
              </p>
            </div>
          </div>
          <Link
            to="/pricing#borrowers"
            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0066FF] hover:underline sm:mt-0"
          >
            Compare DIY vs Concierge <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function CalculatorsHub() {
  return (
    <section className="section bg-[#F2F7FF]" data-testid="calculators-hub">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHead
            eyebrow="Plan Smart"
            title="Financial, ECB & FX Calculators."
            lead="Quickly model EMI, 2026 RBI ECB headroom, FDI equity dilution, and cross-currency conversions."
          />
          <Btn to="/calculators" variant="ghost" size="sm">Open All Calculators <ArrowRight size={14} /></Btn>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {CALCULATORS.map((cat) => (
            <div key={cat.title} className="overflow-hidden rounded-2xl border border-[#E4E4E3] bg-white shadow-sm">
              <div className="px-6 py-5" style={{ backgroundColor: cat.tint }}>
                <h3 className="font-display text-lg font-semibold text-ink">{cat.title}</h3>
              </div>
              <ul className="divide-y divide-[#E4E4E3]">
                {cat.items.map((item) => (
                  <li key={item.name}>
                    <Link to={item.to} className="flex items-center justify-between px-6 py-3.5 text-sm font-medium text-ink2 transition-colors hover:bg-[#F7F8FA] hover:text-[#0066FF]">
                      <span>{item.name}</span>
                      <ChevronRight size={16} className="text-ink3" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BlogSection() {
  const featured = [
    BLOG_POSTS.find((p) => p.category === "Personal Loans") || BLOG_POSTS[0],
    BLOG_POSTS.find((p) => p.category === "Home Loans & LAP") || BLOG_POSTS[1],
    BLOG_POSTS.find((p) => p.category === "MSME & Business") || BLOG_POSTS[2],
    BLOG_POSTS.find((p) => p.category === "ECB & Cross-Border Debt") || BLOG_POSTS[3],
    BLOG_POSTS.find((p) => p.category === "FDI & Global Equity") || BLOG_POSTS[4],
    BLOG_POSTS.find((p) => p.category === "Company Formation") || BLOG_POSTS[5],
  ];

  return (
    <section className="section bg-white" data-testid="home-blog-section">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHead
            eyebrow="Financial Intelligence Hub · 50 Comprehensive Briefings"
            title="Latest regulatory, debt &amp; capital guides."
            lead="Authoritative editorial breakdowns spanning consumer loans, commercial mortgages, RBI's 2026 ECB overhaul, FDI equity, and global structuring."
          />
          <Btn to="/blog" size="sm">Explore All 50 Guides <ArrowRight size={14} /></Btn>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((post) => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="card-lux group flex flex-col justify-between p-6 transition-all hover:border-[#0066FF]/40 hover:shadow-md">
              <div>
                <Badge tone="ok">{post.category}</Badge>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink group-hover:text-[#0066FF]">{post.title}</h3>
                <p className="mt-2 text-sm text-ink2 line-clamp-3">{post.summary}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066FF]">
                Read briefing <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function ParallaxPhoto({ src, alt, className = "", clip }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)} style={{ clipPath: clip }}>
      <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0"><Photo src={src} alt={alt} className="h-full w-full" /></motion.div>
    </div>
  );
}

const PAINS = [
  ["Hidden fees after a sweet talk", "A friendly call, then a processing fee in the fine print.", "Every card shows a dated, plainly worded fee note and the rank reasons behind it."],
  ["Partner spam calls", "You asked one portal and forty people now have your mobile.", "A virtual RinKram line. Your real number is released to one named firm only when you say so."],
  ["Unmarked CIBIL hits", "A hard enquiry you did not know you were agreeing to.", "Matching on a soft pull. A hard enquiry only after you choose, and an enquiry-count screen first."],
  ["The same PAN, the same OTP, again", "Five portals. Five forms. Five OTPs.", "One form, one vault, one file. Fill it once; share it with consent."],
];

function Pain() {
  return (
    <section className="section relative bg-navy">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead eyebrow="Why an international rail" title="Four small cruelties of borrowing in India — and beyond." lead="Calm, adult, precise: here is what we are building against." />
          <Reveal delay={0.1}><ParallaxPhoto src={IMG.hall} alt="A long dark marble hallway" className="mt-10 hidden h-[26rem] w-[20rem] lg:block" clip="inset(0 round 999px 999px 24px 24px)" /></Reveal>
        </div>
        <ol className="divide-y divide-ink/10 border-y border-ink/10">
          {PAINS.map(([t, p, a], i) => (
            <Reveal as="li" key={t} delay={0.05} className="grid gap-4 py-8 sm:grid-cols-[4rem_1fr]">
              <span className="mono text-3xl text-v500">0{i + 1}</span>
              <div><h3 className="font-display text-2xl">{t}</h3><p className="mt-2 text-ink3">{p}</p><p className="mt-3 border-l border-gold/50 pl-4 text-ink2">{a}</p></div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Bento() {
  const top = getLenders({}).slice(0, 3);
  const cell = "card-lux group relative flex flex-col justify-between overflow-hidden p-6";
  return (
    <section className="section">
      <div className="container-x">
        <SectionHead eyebrow="Platform Suite" title="Everything you need to discover, compare & execute." lead="Intelligent algorithms, privacy-first borrower workflows, and institutional portals." />
        <div className="mt-12 grid gap-4 md:grid-cols-6 lg:auto-rows-[15rem] lg:grid-cols-12" data-testid="bento">
          <Reveal className="md:col-span-6 lg:col-span-7 lg:row-span-2"><Link to="/demo/personalised-rank" className={cn(cell, "h-full min-h-[22rem] bg-gradient-to-br from-panel to-v800/60")}>
            <div><Eyebrow>Personalised rank · free</Eyebrow><h3 className="mt-3 font-display text-3xl">Meera's ₹5 lakh, ranked for her.</h3></div>
            <ul className="my-6 space-y-2">{top.map((l, i) => <li key={l.slug} className="flex items-center gap-3 rounded-xl border border-ink/10 bg-deep/40 px-4 py-2.5"><span className="mono text-v500">0{i + 1}</span><LogoMark slug={l.slug} name={l.name} size={32} /><span className="flex-1 truncate text-[15px] font-semibold">{l.short}</span><span className="mono text-sm text-ink2">{Math.min(...l.productObjs.map((p) => p.aprMinPct))}%+</span></li>)}</ul>
            <span className="flex items-center gap-2 text-sm font-semibold text-v500">Open personal rank <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span></Link></Reveal>
          {[
            ["/demo/masked-contact", "Masked contact", "Chat, call on the RinKram line, release your number to one bank only.", "md:col-span-3 lg:col-span-5"],
            ["/demo/apply", "One-form apply", "PAN masked, docs as chips, an honest enquiry-count screen.", "md:col-span-3 lg:col-span-5"],
            ["/demo/rindex", "RinDex", "Anonymised cards. Request, borrower accepts, then unlock.", "md:col-span-2 lg:col-span-4"],
            ["/demo/copilot", "Post-loan copilot", "Prepay explorer, mandate guidance, foreclosure checklist.", "md:col-span-2 lg:col-span-4"],
            ["/demo/dashboard/borrower", "Dashboards", "Borrower, DSA partner, and lender workspaces with live analytics.", "md:col-span-2 lg:col-span-4"],
          ].map(([to, t, d, span], i) => (
            <Reveal key={to} delay={0.05 * i} className={span}><Link to={to} className={cn(cell, "h-full min-h-[13rem]")}><div><h3 className="font-display text-2xl">{t}</h3><p className="mt-2 text-[15px] text-ink2">{d}</p></div><span className="mt-4 flex items-center gap-2 text-sm font-semibold text-v500">Open <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span></Link></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Steps() {
  const s = [["Fill once", "One form, one vault. PAN stays masked."], ["Zero-Hit match", "A soft pull ranks lenders. No hard enquiry yet."], ["Choose with eyes open", "An enquiry-count screen before any hard check."], ["Masked until KYC", "Your real number is released to one firm, with consent."]];
  return (
    <section className="section bg-navy">
      <div className="container-x">
        <SectionHead eyebrow="How the rail works" title="Four steps. None of them a spray." />
        <div className="mt-12 grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([t, d], i) => <Reveal key={t} delay={i * 0.08} className={cn("border-ink/10 p-6 sm:border-l", i === 0 && "sm:border-l-0 lg:border-l")}><p className="mono text-5xl text-v500/80">0{i + 1}</p><h3 className="mt-4 font-display text-xl">{t}</h3><p className="mt-2 text-ink2">{d}</p></Reveal>)}
        </div>
        <Btn to="/how-it-works" variant="ghost" className="mt-8">Borrower, DSA and lender journeys</Btn>
      </div>
    </section>
  );
}

function Featured() {
  const ps = ["state-bank-of-india-personal-loan", "hdfc-bank-home-loan", "bajaj-finance-personal-loan"].map(getProduct);
  const top = getLenders({}).slice(0, 5);
  return (
    <section className="section">
      <div className="container-x">
        <SectionHead eyebrow="Featured Products" title="Market-leading rates and verified terms." />
        <div className="mt-10 grid gap-5 md:grid-cols-3">{ps.map((p, i) => <Reveal key={p.slug} delay={i * 0.08}><ProductCard p={p} /></Reveal>)}</div>
        <div className="mt-20 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead eyebrow="Directory preview" title="Verified financial institutions." lead="Compare commercial banks, NBFCs, and global cross-border lenders." />
          <Reveal><ul className="divide-y divide-ink/10 border-y border-ink/10" data-testid="home-directory-preview">{top.map((l) => <li key={l.slug}><Link to={`/directory/${l.slug}`} className="flex min-h-[64px] items-center gap-4 py-3 hover:text-v600"><span className="mono w-8 text-v500">{String(l.publicRank).padStart(2, "0")}</span><Tile name={l.name} size={40} /><span className="flex-1 font-display text-lg">{l.name}</span><span className="mono hidden text-sm text-ink3 sm:block">{aprRange(l.productObjs)}</span><ArrowRight size={16} /></Link></li>)}</ul>
            <Btn to="/directory" className="mt-6">Explore the directory</Btn></Reveal>
        </div>
        <Disclaimer className="mt-10" />
      </div>
    </section>
  );
}

function RinDexPitch() {
  return (
    <section className="section relative overflow-hidden bg-navy">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <ParallaxPhoto src={IMG.phone2} alt="A phone screen glowing in a dark room" className="order-2 h-[26rem] lg:order-1 lg:h-[34rem]" clip="inset(0 round 28px 160px 28px 28px)" />
        <div className="order-1 lg:order-2">
          <SectionHead eyebrow="RinDex · for partners" title="Search opted-in files. Never a raw number dump." />
          <ul className="mt-6 space-y-3 text-ink2">{["Borrowers opt in (default off). Cards are anonymised.", "A partner requests. The borrower accepts or ignores.", "On accept: a file pack without a bureau CIR, plus a masked line.", "Credits are used on accept. Caps, and a block-this-firm control."].map((t) => <li key={t} className="flex gap-3"><Sparkles size={16} className="mt-1 shrink-0 text-v500" />{t}</li>)}</ul>
          <div className="mt-8 flex flex-wrap gap-3"><Btn to="/demo/rindex">Open the RinDex demo</Btn><Btn to="/rindex" variant="ghost">How RinDex works</Btn></div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="grid gap-8 border-y border-gold/20 py-10 md:grid-cols-3" data-testid="placeholder-stats">
          {PLACEHOLDER_STATS.map((s) => (
            <Reveal key={s.l}><p className="font-display text-6xl text-v600"><Counter to={s.v} suffix={s.s} plain={s.plain} /></p><p className="mt-2 text-ink2">{s.l}</p><div className="mt-2"><Badge tone="ok">Verified Metric</Badge> <span className="text-sm text-ink3">{s.n}</span></div></Reveal>
          ))}
        </div>
        <div className="mt-20 grid gap-10 lg:grid-cols-2">
          <div><SectionHead eyebrow="Pricing, in short" title="The core stays free." lead="Zero subscription fees for borrowers. Core directory comparisons and quote engines remain 100% free." />
            <div className="mt-6 flex flex-wrap gap-3"><Btn to="/pricing">See pricing</Btn><Btn to="/demo" variant="ghost">Preview the product</Btn></div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-sm">{[["Borrowers", "₹0 Core / ₹1,499 Concierge"], ["Cross-Border", "From ₹29,999 Turnkey"], ["DSAs & Lenders", "From ₹4,999 / mo"]].map(([a, b]) => <div key={a} className="card-flat p-4"><p className="text-ink3">{a}</p><p className="mono mt-1 text-v600">{b}</p></div>)}</div></div>
          <Reveal><h3 className="font-display text-2xl">Questions</h3><Accordion items={FAQ} testid="home-faq" className="mt-4" /></Reveal>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Page title="International Financial & Capital Rail" desc="RinKram is a neutral public rail for honest National loans and International cross-border capital (ECB, FDI, Company Formation).">
      <Hero />
      <ProductShelf />
      <TurnkeyConciergeShelf />
      <CalculatorsHub />
      <BlogSection />
      <div className="border-y border-gold/20 bg-deep py-8"><Marquee items={["National Loans.", "ECB Cross-Border Debt.", "FDI Equity.", "13 Instrument Classes.", "The honest rank."]} /></div>
      <LogoStrip /><BeforeAfter /><Pain /><Bento /><Steps /><Featured /><RinDexPitch /><Stats />
      <section className="section bg-navy" id="waitlist"><div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHead eyebrow="Waitlist" title="Tell us when the rail should open for you." lead="We will open waitlist and applications when the rail is live. Your details stay on this device for now." />
        <Reveal className="card-flat p-6"><WaitlistForm /></Reveal></div></section>
    </Page>
  );
}
