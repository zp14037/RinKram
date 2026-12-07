import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import * as LucideIcons from "lucide-react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  EyeOff,
  HeartHandshake,
  Lock,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Accordion, Badge, Btn, Eyebrow, Page, Reveal, SectionHead } from "@/components/ui/kit";
import { CurrencyLoader } from "@/components/ui/CurrencyLoader";
import { CountryCodeBadge, toIso3 } from "@/components/ui/CountryCode";
import { HeroInfographic } from "@/components/home/HeroInfographic";
import { LogoMark, aprRange } from "@/components/directory/cards";
import { WaitlistForm } from "@/components/ui/Waitlist";
import { useConcierge } from "@/components/ui/ConciergeModal";
import { FAQ } from "@/data/constants";
import { CALCULATORS } from "@/data/international";
import { BLOG_POSTS } from "@/data/blog";
import { getLenders, KIND_LABEL } from "@/services";
import { useCountry, useScope } from "@/store";
import { cn } from "@/lib/fmt";
import { NiceSelect } from "@/components/ui/nice-select";

const SHELF_CARDS = [
  { label: "Personal Loans", desc: "Compare transparent APRs across banks & NBFCs", icon: "Wallet", to: "/loans/personal" },
  { label: "Home & Mortgages", desc: "Long-tenor housing & LAP benchmarks", icon: "Home", to: "/loans/home" },
  { label: "Trade Finance", desc: "Letters of Credit, BGs & TReDS discounting", icon: "Receipt", to: "/instruments/invoice-discounting-treds", serif: true },
  { label: "Savings & Investing", desc: "FDs, Bonds, NCDs & wealth instruments", icon: "HeartHandshake", to: "/instruments", heart: true },
  { label: "MSME & Business", desc: "Working capital, GST & CGTMSE credit", icon: "Briefcase", to: "/loans/business" },
  { label: "ECB Foreign Loans", desc: "RBI 2026 cross-border debt up to $1B", icon: "Globe", to: "/ecb" },
  { label: "FDI Global Equity", desc: "Foreign equity routes & FIRMS filings", icon: "TrendingUp", to: "/fdi" },
  { label: "Company Formation", desc: "GIFT IFSC, Dubai, Singapore & Delaware", icon: "Building2", to: "/company-formation" },
  { label: "Global Banks", desc: "Central banks & foreign institutions", icon: "Landmark", to: "/directory?scope=international" },
  { label: "CA, CPA & Experts", desc: "Hire CAs, CPAs & personal accountants", icon: "Users", to: "/experts" },
];

const RATE_TABS = {
  national: {
    label: "National Loans",
    cards: [
      { title: "Personal Loan APR", best: "10.30%", avg: "14.85%", note: "SBI & top PSU benchmarks", to: "/loans/personal" },
      { title: "Home Loan APR", best: "8.35%", avg: "9.40%", note: "Repo-linked floating rate", to: "/loans/home" },
      { title: "Business / MSME", best: "9.25%", avg: "13.50%", note: "Secured & CGTMSE backed", to: "/loans/business" },
    ],
  },
  mortgages: {
    label: "Mortgages & LAP",
    cards: [
      { title: "Prime Housing", best: "8.35%", avg: "9.25%", note: "Up to 30-year tenure", to: "/loans/home" },
      { title: "Loan Against Property", best: "9.15%", avg: "11.80%", note: "Commercial & residential", to: "/loans/lap" },
      { title: "Balance Transfer", best: "8.40%", avg: "9.60%", note: "Zero foreclosure penalty", to: "/calculators" },
    ],
  },
  crossborder: {
    label: "ECB & Global Debt",
    cards: [
      { title: "GIFT IFSC IBU ECB", best: "SOFR + 1.8%", avg: "SOFR + 3.5%", note: "USD / EUR offshore facilities", to: "/ecb" },
      { title: "Singapore Syndicated", best: "SOFR + 2.1%", avg: "SOFR + 4.0%", note: "DBS, OCBC & UOB desks", to: "/ecb" },
      { title: "Trade LC / SBLC", best: "1.10% p.a.", avg: "2.40% p.a.", note: "Import-export discounting", to: "/instruments" },
    ],
  },
  leasing: {
    label: "Vehicle & Bike Leasing",
    cards: [
      { title: "2–5 Year Car Lease", best: "8.80% eq.", avg: "11.20% eq.", note: "ORIX, Quiklyz & Ayvens fleets", to: "/vehicle-leasing" },
      { title: "OEM Subscriptions", best: "0% down", avg: "All-inclusive", note: "Maruti, Kia, Toyota KINTO & MG", to: "/vehicle-leasing" },
      { title: "Local Bank & Bike Finance", best: "9.00% APR", avg: "13.50% APR", note: "SBI, HDFC, ICICI, Kotak & Bajaj", to: "/vehicle-leasing" },
    ],
  },
};

function Hero({ onQuickSearch }) {
  const [query, setQuery] = useState("");
  const [country] = useCountry();

  const submit = (e) => {
    e.preventDefault();
    onQuickSearch(query.trim() || "Personal Loan");
  };

  return (
    <section
      className="relative overflow-x-clip bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#1D4ED8] pt-36 pb-32 text-white lg:pt-44 lg:pb-36"
      data-testid="hero"
    >
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="mb-4 inline-flex items-center gap-2.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-white">
            <CountryCodeBadge code={country.code} dark />
            <span className="tabular">{country.currency}</span>
            <span className="text-[#93C5FD]">National and global capital</span>
          </div>

          <h1
            className="font-display text-[clamp(2.25rem,4.5vw,3.125rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-white"
            data-testid="hero-headline"
          >
            Your capital. <span className="text-[#93C5FD]">Any border.</span>
          </h1>

          {/* Contra/Mobbin-inspired Clean Marketplace Search */}
          <form
            onSubmit={submit}
            className="mt-7 max-w-[566px] overflow-hidden rounded-xl bg-white text-[#0F172A] shadow-lg"
            data-testid="hero-search-box"
          >
            <div className="flex items-center gap-2.5 px-4 py-3">
              <Search size={18} strokeWidth={1.5} className="shrink-0 text-[#2563EB]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search loans, vehicle leasing, ECB, or advisors"
                className="w-full bg-transparent text-[15px] font-normal text-[#0F172A] placeholder:text-[#64748B] focus:outline-none"
                aria-label="Search your product or requirement"
              />
              <button
                type="submit"
                className="shrink-0 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                Search
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#1D4ED8] px-4 py-2 text-xs font-medium text-white">
              <span>Quick filters</span>
              <div className="flex flex-wrap items-center gap-1.5">
                {["Personal Loan", "Vehicle Leasing", "ECB Debt", "FDI Equity", "Trade Finance"].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => {
                      setQuery(chip);
                      onQuickSearch(chip);
                    }}
                    className="rounded-md bg-white/15 px-2.5 py-0.5 text-[11px] font-medium transition-colors hover:bg-white/25"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          </form>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Btn to="/directory" data-testid="hero-cta-explore">
              Explore directory <ArrowRight size={15} strokeWidth={1.5} />
            </Btn>
            <Btn
              to="/pricing"
              className="border border-white/25 bg-white/10 text-white hover:bg-white/20"
            >
              FastTrack Concierge
            </Btn>
          </div>
        </div>

        {/* Corporate Infographic */}
        <HeroInfographic />
      </div>
    </section>
  );
}

function OverlappingProductShelf() {
  return (
    <section className="relative z-10 -mt-16 pb-10" data-testid="product-shelf">
      <div className="container-x">
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm sm:p-6">
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
            {SHELF_CARDS.map((item) => {
              const Icon = item.heart
                ? HeartHandshake
                : LucideIcons[item.icon] || LucideIcons.Globe;
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className="group relative flex flex-col justify-between rounded-xl bg-[#0F172A] p-4 text-white transition-[background-color,box-shadow] duration-150 hover:bg-[#2563EB] hover:shadow-md"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0F172A]">
                      <Icon size={20} strokeWidth={1.5} />
                    </div>
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.5}
                      className="text-white/60 transition-colors group-hover:text-white"
                    />
                  </div>
                  <div className="mt-4">
                    <h2
                      className={cn(
                        "text-[15px] font-semibold leading-snug text-white",
                        item.serif && "font-serif font-semibold tracking-normal"
                      )}
                    >
                      {item.label}
                    </h2>
                    <p className="mt-1 text-xs leading-snug text-white/80">
                      {item.desc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function SearchAndPersonalizeSection({ externalQuery, setExternalQuery }) {
  const [scope, setScope] = useScope();
  const [profile, setProfile] = useState("salaried");
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(false);

  const triggerFilter = (fn) => {
    setLoading(true);
    fn();
    setTimeout(() => setLoading(false), 420);
  };

  const results = useMemo(() => {
    const q = externalQuery.toLowerCase();
    const all = getLenders({});
    return all
      .filter((l) => {
        if (category !== "all" && !l.productObjs.some((p) => p.type === category)) return false;
        if (q) {
          const hay = `${l.name} ${l.kind} ${l.productObjs.map((p) => p.name + " " + p.type).join(" ")}`.toLowerCase();
          return hay.includes(q);
        }
        return true;
      })
      .slice(0, 4);
  }, [externalQuery, category]);

  return (
    <section
      id="search-refine-section"
      className="section bg-[#F4F5F7] border-y border-[#E5E7EB]"
      data-testid="search-refine-section"
    >
      <CurrencyLoader active={loading} />
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Search &amp; Personalize Your Profile</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0F172A]">
              Search your product. Refine your match.
            </h2>
            <p className="mt-2 max-w-2xl text-[15px] text-[#374151]">
              Search across national banks, NBFCs, foreign lenders, and instruments — then refine by profile and route without a CIBIL hard pull.
            </p>
          </div>
          <Btn to="/directory" size="sm">
            Open Full Directory <ArrowRight size={14} />
          </Btn>
        </div>

        {/* Search + Personalize Panel */}
        <div className="mt-7 rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-lux">
          <div className="grid gap-4 md:grid-cols-4">
            <div className="md:col-span-2">
              <label className="label" htmlFor="refine-q">
                Search your product or institution
              </label>
              <div className="relative">
                <Search size={16} className="absolute left-3 top-3.5 text-[#0066FF]" />
                <input
                  id="refine-q"
                  type="text"
                  value={externalQuery}
                  onChange={(e) => setExternalQuery(e.target.value)}
                  placeholder="e.g. SBI, Personal, Home, Bajaj, HDFC..."
                  className="input pl-9"
                />
              </div>
            </div>

            <div>
              <label className="label" htmlFor="refine-profile">
                Borrower / Entity Profile
              </label>
              <NiceSelect
                id="refine-profile"
                value={profile}
                onChange={(e) => triggerFilter(() => setProfile(e.target.value))}
                className="input"
              >
                <option value="salaried">Salaried Individual</option>
                <option value="self_employed">Self-Employed / Professional</option>
                <option value="freelancer">Freelancer / Consultant</option>
                <option value="corporate">Corporate (ECB / FDI / MSME)</option>
              </NiceSelect>
            </div>

            <div>
              <label className="label" htmlFor="refine-category">
                Product Category
              </label>
              <NiceSelect
                id="refine-category"
                value={category}
                onChange={(e) => triggerFilter(() => setCategory(e.target.value))}
                className="input"
              >
                <option value="all">All Loan &amp; Capital Types</option>
                <option value="personal">Personal Loan</option>
                <option value="home">Home Loan</option>
                <option value="lap">Loan Against Property</option>
                <option value="business">MSME / Business Loan</option>
                <option value="education">Education Loan</option>
              </NiceSelect>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7EB] pt-4">
            <div className="flex flex-wrap gap-2">
              {[
                ["All", "All Markets"],
                ["National (India)", "National (IND)"],
                ["International (Global)", "International (Global)"],
              ].map(([val, lbl]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => triggerFilter(() => setScope(val))}
                  aria-pressed={scope === val}
                  className="chip-btn text-xs"
                >
                  {lbl}
                </button>
              ))}
            </div>
            {(externalQuery || category !== "all") && (
              <button
                type="button"
                onClick={() => {
                  setExternalQuery("");
                  setCategory("all");
                }}
                className="text-xs font-bold text-[#0066FF] hover:underline"
              >
                Clear All
              </button>
            )}
          </div>
        </div>

        {/* Live Filtered Preview Cards */}
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {results.map((l) => (
            <div
              key={l.slug}
              className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm transition-[border-color,box-shadow] hover:border-[#0066FF]/40"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <LogoMark slug={l.slug} name={l.name} size={46} />
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0F172A]">{l.name}</h3>
                    <p className="text-xs text-[#6B7280]">
                      {KIND_LABEL[l.kind]} · Rank #{String(l.publicRank).padStart(2, "0")}
                    </p>
                  </div>
                </div>
                <span className="rounded bg-[#F2F7FF] px-2.5 py-1 font-mono text-xs font-bold text-[#0066FF]">
                  {aprRange(l.productObjs)}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7EB] pt-3">
                <span className="text-xs font-medium text-[#374151]">
                  Profile fit: <strong className="capitalize">{profile.replace("_", " ")}</strong> · Soft pull ready
                </span>
                <Btn to={`/directory/${l.slug}`} size="sm">
                  LEARN MORE <ArrowUpRight size={14} />
                </Btn>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SmarterRatesSection() {
  const [tabKey, setTabKey] = useState("national");
  const activeTab = RATE_TABS[tabKey];

  return (
    <section className="section bg-white" data-testid="smarter-rates">
      <div className="container-x">
        <div className="rounded-[16px] bg-[#F2F7FF] px-6 py-10 sm:px-10 sm:py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Live Benchmarks</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#0F172A] sm:text-4xl">
                Find smarter rates today.
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {Object.entries(RATE_TABS).map(([k, v]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setTabKey(k)}
                  aria-pressed={tabKey === k}
                  className="chip-btn text-xs"
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {activeTab.cards.map((c) => (
              <div
                key={c.title}
                className="flex flex-col justify-between rounded-[12px] bg-white p-6 shadow-lux"
              >
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">{c.title}</h3>
                  <p className="mt-1 text-xs text-[#6B7280]">{c.note}</p>
                  <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#E5E7EB] pt-4">
                    <div>
                      <p className="text-xs font-medium text-[#6B7280]">
                        Best on RinKram
                      </p>
                      <p className="mt-1 font-mono text-2xl font-bold text-[#0066FF]">{c.best}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#6B7280]">
                        Market Avg
                      </p>
                      <p className="mt-1 font-mono text-xl font-semibold text-[#6B7280]">{c.avg}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-5">
                  <Btn to={c.to} size="sm" className="w-full">
                    Compare Now <ArrowRight size={14} />
                  </Btn>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function NewsAndBriefingsSection() {
  const leadPost = BLOG_POSTS.find((p) => p.category === "ECB & Cross-Border Debt") || BLOG_POSTS[0];
  const sidePosts = BLOG_POSTS.filter((p) => p.slug !== leadPost.slug).slice(0, 3);

  return (
    <section className="section bg-[#F4F5F7]" data-testid="home-blog-section">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">50 Financial Intelligence Briefings</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0F172A]">
              News &amp; Guides That Impact Your Capital
            </h2>
          </div>
          <Btn to="/blog" size="sm">
            Explore All 50 Guides <ArrowRight size={14} />
          </Btn>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          {/* Lead Large Editorial Card */}
          <Link
            to={`/blog/${leadPost.slug}`}
            className="group flex flex-col justify-between rounded-[12px] bg-[#0F172A] p-7 text-white shadow-lux transition-transform hover:-translate-y-1"
          >
            <div>
              <span className="inline-block rounded bg-[#0066FF] px-2.5 py-1 text-[11px] font-semibold text-white">
                {leadPost.category}
              </span>
              <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug text-white group-hover:text-[#93C5FD] sm:text-3xl">
                {leadPost.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-white/80">
                {leadPost.summary}
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4 text-sm font-bold text-[#93C5FD]">
              <span>{leadPost.readTime} · Regulatory Deep Dive</span>
              <span className="inline-flex items-center gap-1">
                Read Briefing <ArrowRight size={14} />
              </span>
            </div>
          </Link>

          {/* Stacked Secondary Briefings */}
          <div className="flex flex-col justify-between gap-4">
            {sidePosts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group flex flex-col justify-between rounded-[12px] border border-[#E5E7EB] bg-white p-5 shadow-sm transition-[border-color,box-shadow] hover:border-[#0066FF]"
              >
                <div>
                  <span className="text-[11px] font-semibold text-[#0066FF]">
                    {post.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#0F172A] group-hover:text-[#0066FF]">
                    {post.title}
                  </h3>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#0066FF]">
                  Read briefing <ArrowRight size={12} />
                </span>
              </Link>
            ))}
          </div>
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
      summary: "Dedicated Underwriter + Zero Spam Calls + Direct Branch Manager Submission.",
      points: [
        "100% single-point masked communication",
        "Pre-underwriting bank statement & ITR scrub",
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
      summary: "Working Capital Docket + GST Reconciliation + CGTMSE Structuring up to ₹10 Cr.",
      points: [
        "Financial ratio & cashflow docket prep",
        "TReDS trade receivables onboarding",
        "Direct PSU & private credit committee filing",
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
      summary: "Form ECB LRN Generation + Form FC-GPR on FIRMS Portal + Certified CA Valuation.",
      points: [
        "RBI Master Direction 2026 compliance",
        "AD Category-I Bank & FIRMS clearance",
        "GIFT IFSC & Singapore bank syndication",
      ],
      cta: "Book Cross-Border Desk",
    },
  ];

  return (
    <section className="section bg-white" data-testid="turnkey-concierge-shelf">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHead
            eyebrow="Why Pay for Simplicity?"
            title="Skip the paperwork chaos with RinKram Turnkey Desks."
            lead="Comparison is 100% free. Hire our dedicated underwriting desks when you want zero spam calls, sanitized credit dockets, and guaranteed turnaround."
          />
          <Btn to="/pricing" size="sm">
            View DIY vs Turnkey Matrix <ArrowRight size={14} />
          </Btn>
        </div>

        <div className="mt-9 grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.type}
              className={cn(
                "flex flex-col justify-between rounded-[12px] border bg-white p-6 shadow-lux",
                s.type === "retail" ? "border-[#0066FF] ring-2 ring-[#0066FF]/15" : "border-[#E5E7EB]"
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "rounded px-2.5 py-0.5 text-[11px] font-semibold",
                      s.type === "retail" ? "bg-[#0066FF] text-white" : "bg-[#F2F7FF] text-[#0066FF]"
                    )}
                  >
                    {s.badge}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-bold text-[#0F172A]">
                    <Clock size={12} /> {s.sla}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[#0F172A]">{s.title}</h3>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-mono text-2xl font-bold text-[#0F172A]">{s.fee}</span>
                  <span className="text-xs text-[#6B7280]">{s.period}</span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#374151]">{s.summary}</p>
                <ul className="mt-4 space-y-2 border-t border-[#E5E7EB] pt-4 text-xs text-[#374151]">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <Check size={14} className="mt-0.5 shrink-0 text-[#0066FF]" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6">
                <Btn onClick={() => openConcierge({ type: s.type })} size="sm" className="w-full">
                  {s.cta} <ArrowRight size={14} />
                </Btn>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrustAndVaultSection() {
  const pillars = [
    {
      icon: Lock,
      title: "Centralized Document Vault",
      desc: "Submit your KYC, PAN, and financials once. Banks and DSAs access your verified docket with consent — no repeated uploads or repeated CIBIL pulls.",
    },
    {
      icon: EyeOff,
      title: "Masked Identity & Zero Spam",
      desc: "Your mobile number stays behind a virtual RinKram line until you choose one lender. Zero 40-broker spam call cascades.",
    },
    {
      icon: ShieldCheck,
      title: "Unbiased Mathematical Rank",
      desc: "No bank or NBFC can pay to buy rank. Every comparison aligns with official Key Fact Statements (KFS) and RBI / Central Bank filings.",
    },
  ];

  return (
    <section className="section bg-[#0F172A] text-white" data-testid="trust-pillars">
      <div className="container-x">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#93C5FD]">
            Centralized Infrastructure
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            Why institutions &amp; borrowers trust RinKram.
          </h2>
        </div>

        <div className="mt-9 grid gap-6 md:grid-cols-3">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.title} className="rounded-[12px] border border-white/15 bg-white/5 p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0F172A]">
                  <Icon size={20} />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{p.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 grid gap-8 border-t border-white/15 pt-10 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-2xl font-bold text-white">
              Financial, ECB &amp; FX Calculators
            </h3>
            <p className="mt-2 text-sm text-white/80">
              Model EMIs, 2026 RBI ECB headroom, FDI equity dilution, and cross-currency conversions.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {CALCULATORS.flatMap((c) => c.items).slice(0, 6).map((item) => (
                <Link
                  key={item.name}
                  to={item.to}
                  className="rounded bg-[#0066FF] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0052CC]"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-[12px] bg-white p-6 text-[#0F172A]">
            <h3 className="font-display text-lg font-bold text-[#0F172A]">Common Questions</h3>
            <Accordion items={FAQ.slice(0, 3)} testid="home-faq" className="mt-3" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleQuickSearch = (q) => {
    setSearchQuery(q);
    document.getElementById("search-refine-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Page
      title="International Financial & Capital Rail"
      desc="RinKram is a neutral public rail for honest National loans and International cross-border capital (ECB, FDI, Company Formation)."
    >
      <Hero onQuickSearch={handleQuickSearch} />
      <OverlappingProductShelf />
      <SearchAndPersonalizeSection
        externalQuery={searchQuery}
        setExternalQuery={setSearchQuery}
      />
      <SmarterRatesSection />
      <NewsAndBriefingsSection />
      <TurnkeyConciergeShelf />
      <TrustAndVaultSection />

      <section className="section bg-[#F4F5F7]" id="waitlist">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow">Direct Onboarding</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0F172A]">
              Submit one verified request.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#374151]">
              Whether you are a salaried borrower, MSME, or corporate looking for ECB/FDI syndication, register once and keep your real number masked.
            </p>
          </div>
          <Reveal className="card-flat p-6">
            <WaitlistForm />
          </Reveal>
        </div>
      </section>
    </Page>
  );
}
