import React, { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, LayoutGroup, motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, EyeOff, PhoneCall, RefreshCw, Scale, ShieldCheck, Sparkles } from "lucide-react";
import { Accordion, Badge, Btn, Counter, EASE, Eyebrow, MaskLines, Marquee, Page, Photo, Reveal, SectionHead } from "@/components/ui/kit";
import { LogoMark, ProductCard, Tile, aprRange } from "@/components/directory/cards";
import { BeforeAfter } from "@/components/home/BeforeAfter";
import { LogoStrip } from "@/components/home/LogoStrip";
import { BorrowerAsk } from "@/components/search/BorrowerAsk";
import { WaitlistForm } from "@/components/ui/Waitlist";
import { Disclaimer } from "@/components/ui/kit";
import { FAQ, HERO_VARIANTS, IMG, PLACEHOLDER_STATS, TAGLINE } from "@/data/constants";
import { getLenders, getProduct } from "@/services";
import { useReducedMotion } from "@/store";
import { useScramble } from "@/components/demos/shared";
import { cn } from "@/lib/fmt";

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
      <p className="mono text-center text-[14px] text-ink3">Interactive preview — sample data.</p>
    </div>
  );
}

function Hero() {
  const [sp] = useSearchParams();
  const [vi, setVi] = useState(0);
  const v = HERO_VARIANTS[vi];
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const pills = [[ShieldCheck, "Zero-Hit CIBIL protection", "Matching on a consumer or soft pull; a hard enquiry only after you choose."], [EyeOff, "Masked number", "Lenders and DSAs see a virtual line until a mandatory KYC step, with your consent."], [Scale, "The rank cannot be bought", "Published metric; listing fees never buy place."]];
  return (
    <section ref={ref} className="wash animate-wash grain relative overflow-hidden pt-28 sm:pt-32 lg:pt-36" data-testid="hero">
      <motion.div style={{ y: y1 }} className="pointer-events-none absolute -right-40 -top-40 h-[46rem] w-[46rem] rounded-full border border-gold/20" aria-hidden />
      <motion.div style={{ y: y2 }} className="pointer-events-none absolute -right-10 top-24 h-[30rem] w-[30rem] rounded-full border border-v400/20" aria-hidden />
      <div className="container-x relative z-10">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.8 }} className="eyebrow flex items-center gap-3"><span className="gold-rule w-10" />{TAGLINE}</motion.p>
        <h1 className="mt-6 font-serif font-medium leading-[1.02] tracking-[-0.03em] text-[clamp(2.2rem,9.4vw,3.6rem)] lg:text-[clamp(3.4rem,6.6vw,6.2rem)]" data-testid="hero-headline">
          <MaskLines key={v.id} lines={v.lines} delay={0.25} lastClass="italic text-v600" />
        </h1>
        {sp.get("debug") === "hero" && <button type="button" className="chip chip-btn mt-4" data-testid="hero-variant-btn" onClick={() => setVi((vi + 1) % 3)}>Try another line (variant {v.id})</button>}
        <div className="mt-10 grid items-start gap-12 lg:mt-14 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <Reveal delay={0.9} y={16}><p className="max-w-xl text-[1.05rem] leading-relaxed text-ink2">India already has comparison sites. What it does not have is a public rail: a dated directory, a personalised list that does not hard-check you to look, a form you fill once, and a masked number so your mobile is not a lead. RinKram is being built for that. What you can surf here is the directory and a full, interactive preview of the product — with sample data, not live offers.</p></Reveal>
            <Reveal delay={1.05} y={16} className="mt-8 flex flex-wrap items-center gap-3">
              <Btn to="/directory" data-testid="hero-cta-explore">Explore the directory <ArrowRight size={16} /></Btn>
              <Btn to="/demo/personalised-rank" variant="ghost" data-testid="hero-cta-preview">Preview personalised rank</Btn>
              <Link to="/how-it-works" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-v500 underline underline-offset-4" data-testid="hero-cta-how">How the rail works</Link>
            </Reveal>
            <BorrowerAsk />
            <ul className="mt-10 grid gap-3" data-testid="trust-strip">
              {pills.map(([I, t, d], i) => (
                <motion.li key={t} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2 + i * 0.1, duration: 0.7, ease: EASE }} className="flex items-start gap-3 rounded-2xl border border-gold/20 bg-panel/60 p-4 backdrop-blur">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/40 text-v500"><I size={18} /></span>
                  <span><span className="block text-[15px] font-semibold">{t}</span><span className="text-sm text-ink2">{d}</span></span>
                </motion.li>
              ))}
            </ul>
          </div>
          <HeroVisual />
        </div>
      </div>
      <div className="mt-16 h-px w-full bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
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
          <SectionHead eyebrow="Why a public rail" title="Four small cruelties of borrowing in India." lead="Calm, adult, precise: here is what we are building against." />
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
        <SectionHead eyebrow="The product" title="Everything you can click through today." lead="Interactive demos on local sample data. No sign-up, no network." />
        <div className="mt-12 grid gap-4 md:grid-cols-6 lg:auto-rows-[15rem] lg:grid-cols-12" data-testid="bento">
          <Reveal className="md:col-span-6 lg:col-span-7 lg:row-span-2"><Link to="/demo/personalised-rank" className={cn(cell, "h-full min-h-[22rem] bg-gradient-to-br from-panel to-v800/60")}>
            <div><Eyebrow>Personalised rank · free</Eyebrow><h3 className="mt-3 font-display text-3xl">Meera's ₹5 lakh, ranked for her.</h3></div>
            <ul className="my-6 space-y-2">{top.map((l, i) => <li key={l.slug} className="flex items-center gap-3 rounded-xl border border-ink/10 bg-deep/40 px-4 py-2.5"><span className="mono text-v500">0{i + 1}</span><LogoMark slug={l.slug} name={l.name} size={32} /><span className="flex-1 truncate text-[15px] font-semibold">{l.short}</span><span className="mono text-sm text-ink2">{Math.min(...l.productObjs.map((p) => p.aprMinPct))}%+</span></li>)}</ul>
            <span className="flex items-center gap-2 text-sm font-semibold text-v500">Open the demo <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span></Link></Reveal>
          {[
            ["/demo/masked-contact", "Masked contact", "Chat, call on the RinKram line, release your number to one bank only.", "md:col-span-3 lg:col-span-5"],
            ["/demo/apply", "One-form apply", "PAN masked, docs as chips, an honest enquiry-count screen.", "md:col-span-3 lg:col-span-5"],
            ["/demo/rindex", "RinDex", "Anonymised cards. Request, borrower accepts, then unlock.", "md:col-span-2 lg:col-span-4"],
            ["/demo/copilot", "Post-loan copilot", "Prepay explorer, mandate guidance, foreclosure checklist.", "md:col-span-2 lg:col-span-4"],
            ["/demo/dashboard/borrower", "Dashboards", "Borrower, DSA and lender workspaces on mock data.", "md:col-span-2 lg:col-span-4"],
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
        <SectionHead eyebrow="Featured sample products" title="Illustrative, plainly labelled." />
        <div className="mt-10 grid gap-5 md:grid-cols-3">{ps.map((p, i) => <Reveal key={p.slug} delay={i * 0.08}><ProductCard p={p} /></Reveal>)}</div>
        <div className="mt-20 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead eyebrow="Directory preview" title="A dated list, in public." lead="Demo ranks across a sample set. Not a national ranking." />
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
            <Reveal key={s.l}><p className="font-display text-6xl text-v600"><Counter to={s.v} suffix={s.s} plain={s.plain} /></p><p className="mt-2 text-ink2">{s.l}</p><div className="mt-2"><Badge tone="warn">Placeholder</Badge> <span className="text-sm text-ink3">{s.n}</span></div></Reveal>
          ))}
        </div>
        <div className="mt-20 grid gap-10 lg:grid-cols-2">
          <div><SectionHead eyebrow="Pricing, in short" title="The core stays free." lead="Estimates only, not a live tariff. Core borrower tools are free; the Coach is optional and subject to legal review." />
            <div className="mt-6 flex flex-wrap gap-3"><Btn to="/pricing">See pricing</Btn><Btn to="/demo" variant="ghost">Preview the product</Btn></div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-sm">{[["Borrowers", "₹0 core"], ["DSAs", "from est. ₹3,499"], ["Lenders", "from est. ₹50,000/yr"]].map(([a, b]) => <div key={a} className="card-flat p-4"><p className="text-ink3">{a}</p><p className="mono mt-1 text-v600">{b}</p></div>)}</div></div>
          <Reveal><h3 className="font-display text-2xl">Questions</h3><Accordion items={FAQ} testid="home-faq" className="mt-4" /></Reveal>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Page title="The honest rank" desc="RinKram is a neutral public rail for honest loans in India. Browse the free directory and click through the product with sample data.">
      <Hero />
      <div className="border-y border-gold/20 bg-deep py-8"><Marquee items={["One form.", "One file.", "Masked number.", "The honest rank."]} /></div>
      <LogoStrip /><BeforeAfter /><Pain /><Bento /><Steps /><Featured /><RinDexPitch /><Stats />
      <section className="section bg-navy" id="waitlist"><div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHead eyebrow="Waitlist" title="Tell us when the rail should open for you." lead="We will open waitlist and applications when the rail is live. Your details stay on this device for now." />
        <Reveal className="card-flat p-6"><WaitlistForm /></Reveal></div></section>
    </Page>
  );
}
