import React, { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { LayoutGroup } from "framer-motion";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";
import { Accordion, Btn, Disclaimer, Eyebrow, Modal, Page } from "@/components/ui/kit";
import { NerdMatchBanner, NerdSmartSuggestModal } from "@/components/ui/NerdSuggestWidget";
import { CurrencyLoader } from "@/components/ui/CurrencyLoader";
import { CountryCodeBadge, toIso3 } from "@/components/ui/CountryCode";
import { NerdLenderRow, Tile, aprRange } from "@/components/directory/cards";
import { getLenders, KIND_LABEL, TYPE_LABEL, lenders } from "@/services";
import { cn } from "@/lib/fmt";
import { verificationLabel } from "@/data/lenders";
import { getBankProfile, INDIA_BANK_CATEGORIES, INTERNATIONAL_BANKS } from "@/data/internationalBanks";
import { BLOG_POSTS } from "@/data/blog";
import { useCountry } from "@/store";
import { TM_LINE } from "@/data/constants";

const CITIES = [...new Set(lenders.flatMap((l) => l.cityHints || []))].sort();
const GROUPS = [
  ["kind", "Institution type", Object.entries(KIND_LABEL)],
  ["product", "Loan product", Object.entries(TYPE_LABEL)],
  ["apr", "Interest rate band", [["lt10", "Below 10%"], ["10-12", "10%–12%"], ["12+", "12% and above"]]],
  ["fee", "Processing-fee band", [["lt1", "Below 1%"], ["1-2", "1%–2%"], ["2+", "Above 2%"]]],
  ["city", "Major service hub", CITIES.map((c) => [c, c])],
];

const RATING_WEIGHTS = [
  ["Interest rates and fees", "40%"],
  ["KFS transparency & market share", "25%"],
  ["Product details & tenure options", "20%"],
  ["Customer experience & soft-pull clarity", "15%"],
];

function DirectorySubNav({ activeProduct, scope }) {
  return (
    <div className="border-b border-[#E2E8F0] bg-white pt-20">
      <div className="container-x no-scrollbar flex flex-nowrap items-center gap-5 overflow-x-auto whitespace-nowrap py-2.5 text-xs font-bold">
        <span className="inline-flex shrink-0 items-center border-b-2 border-transparent py-1 text-[#0F172A]">
          Best Lenders:
        </span>
        {Object.entries(TYPE_LABEL).map(([k, l]) => (
          <Link
            key={k}
            to={`/directory?product=${k}`}
            className={cn(
              "inline-flex shrink-0 items-center border-b-2 py-1 transition-colors",
              scope === "national" && activeProduct === k
                ? "border-[#2563EB] text-[#2563EB]"
                : "border-transparent text-[#475569] hover:text-[#2563EB]"
            )}
          >
            {l}
          </Link>
        ))}
        <Link
          to="/vehicle-leasing"
          className="inline-flex shrink-0 items-center border-b-2 border-transparent py-1 text-[#475569] transition-colors hover:text-[#2563EB]"
        >
          Vehicle Leasing &amp; Bikes
        </Link>
        <Link
          to="/directory?scope=international"
          className={cn(
            "inline-flex shrink-0 items-center border-b-2 py-1 transition-colors",
            scope === "international"
              ? "border-[#2563EB] text-[#2563EB]"
              : "border-transparent text-[#475569] hover:text-[#2563EB]"
          )}
        >
          Global &amp; Central Banks
        </Link>
        <Link
          to="/directory"
          className={cn(
            "inline-flex shrink-0 items-center border-b-2 py-1 transition-colors",
            scope === "national" && !activeProduct
              ? "border-[#2563EB] text-[#2563EB]"
              : "border-transparent text-[#475569] hover:text-[#2563EB]"
          )}
        >
          All Lenders
        </Link>
      </div>
    </div>
  );
}

function FilterPanel({ sp, setSp }) {
  const toggle = (k, v) => {
    const n = new URLSearchParams(sp);
    const cur = n.getAll(k);
    n.delete(k);
    (cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]).forEach((x) => n.append(k, x));
    setSp(n, { replace: true });
  };
  const flag = (k) => {
    const n = new URLSearchParams(sp);
    n.get(k) ? n.delete(k) : n.set(k, "1");
    setSp(n, { replace: true });
  };
  return (
    <div className="space-y-6 rounded-lg border border-[#D8D9DA] bg-white p-5">
      <div>
        <label className="label" htmlFor="dir-q">Search by name</label>
        <input
          id="dir-q"
          data-testid="filter-search"
          className="input"
          placeholder="Search bank or NBFC"
          value={sp.get("q") || ""}
          onChange={(e) => {
            const n = new URLSearchParams(sp);
            e.target.value ? n.set("q", e.target.value) : n.delete("q");
            setSp(n, { replace: true });
          }}
        />
      </div>
      {GROUPS.map(([k, title, opts]) => (
        <fieldset key={k}>
          <legend className="eyebrow mb-2">{title}</legend>
          <div className="flex flex-wrap gap-2">
            {opts.map(([v, l]) => (
              <button
                key={v}
                type="button"
                className="chip chip-btn text-xs"
                aria-pressed={sp.getAll(k).includes(v)}
                data-testid={`filter-${k}-${v}`}
                onClick={() => toggle(k, v)}
              >
                {l}
              </button>
            ))}
          </div>
        </fieldset>
      ))}
      <fieldset>
        <legend className="eyebrow mb-2">Verification</legend>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="chip chip-btn text-xs"
            aria-pressed={!!sp.get("verified")}
            data-testid="filter-verified"
            onClick={() => flag("verified")}
          >
            Verified only
          </button>
          <button
            type="button"
            className="chip chip-btn text-xs"
            aria-pressed={!!sp.get("kfs60")}
            data-testid="filter-kfs60"
            onClick={() => flag("kfs60")}
          >
            KFS within 60 days
          </button>
        </div>
      </fieldset>
      <button
        type="button"
        className="btn btn-ghost btn-sm w-full"
        onClick={() => setSp({}, { replace: true })}
        data-testid="filter-clear"
      >
        <X size={14} /> Clear filters
      </button>
    </div>
  );
}

function BankGridSection({ regions, showIndia, bankQ, onSelectBank }) {
  return (
    <div className="space-y-10">
      {regions.map((reg) => (
        <div key={reg.region} className="space-y-5">
          <div className="flex items-center gap-3 border-b border-ink/10 pb-3">
            <CountryCodeBadge code={reg.flag || "GLB"} />
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink">{reg.region} Banks</h2>
              <p className="text-xs text-ink3">{reg.regulator || reg.currency} · Click any bank for products &amp; profile</p>
            </div>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {reg.categories.map((cat) => {
              const banks = cat.banks.filter((b) => !bankQ || b.toLowerCase().includes(bankQ.toLowerCase()));
              if (!banks.length) return null;
              return (
                <div key={cat.title} className="rounded-lg border border-[#D8D9DA] bg-white p-6">
                  <h3 className="eyebrow mb-3">{cat.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {banks.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => onSelectBank({ ...getBankProfile(b, reg.region, cat.title), flag: reg.flag, currency: reg.currency })}
                        className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
      {showIndia && (
        <div className="space-y-5 pt-2">
          <div className="flex items-center gap-3 border-b border-ink/10 pb-3">
            <CountryCodeBadge code="IND" />
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink">India — RBI Categorized Banks</h2>
              <p className="text-xs text-ink3">PSU, Private, Small Finance, Payments, RRB &amp; Co-operative Banks · Click any bank for products</p>
            </div>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {INDIA_BANK_CATEGORIES.map((cat) => {
              const banks = cat.banks.filter((b) => !bankQ || b.toLowerCase().includes(bankQ.toLowerCase()));
              if (!banks.length) return null;
              return (
                <div key={cat.title} className="rounded-lg border border-[#D8D9DA] bg-white p-6">
                  <h3 className="eyebrow mb-3">{cat.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {banks.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => onSelectBank({ ...getBankProfile(b, "India", cat.title), flag: "IND", currency: "INR" })}
                        className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Directory() {
  const [sp, setSp] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [cmp, setCmp] = useState([]);
  const [showCmp, setShowCmp] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [quoteModal, setQuoteModal] = useState(false);
  const [estAmount, setEstAmount] = useState("10,00,000");
  const [bankQ, setBankQ] = useState("");
  const [regionFilter, setRegionFilter] = useState("All");
  const [selectedBank, setSelectedBank] = useState(null);
  const [country] = useCountry();

  const scope = sp.get("scope") === "international" ? "international" : "national";
  const activeProduct = sp.getAll("product")[0] || null;
  const activeLabel = activeProduct ? TYPE_LABEL[activeProduct] : null;

  const setScope = (s) => {
    setLoading(true);
    const n = new URLSearchParams(sp);
    if (s === "international") n.set("scope", "international");
    else n.delete("scope");
    setSp(n, { replace: true });
    setTimeout(() => setLoading(false), 320);
  };

  const f = {
    kind: sp.getAll("kind"),
    product: sp.getAll("product"),
    apr: sp.getAll("apr"),
    fee: sp.getAll("fee"),
    city: sp.getAll("city"),
    verified: sp.get("verified"),
    kfs60: sp.get("kfs60"),
    q: sp.get("q"),
    sort: sp.get("sort") || "rank",
  };
  const list = useMemo(() => getLenders(f), [sp]); // eslint-disable-line
  const toggleCmp = (s) =>
    setCmp((c) => (c.includes(s) ? c.filter((x) => x !== s) : c.length >= 3 ? c : [...c, s]));
  const active = [...sp.keys()].filter((k) => k !== "sort" && k !== "scope").length;
  const foreignRegions = INTERNATIONAL_BANKS.filter((r) => r.region !== country.bankRegionKey);
  const homeRegions = INTERNATIONAL_BANKS.filter((r) => r.region === country.bankRegionKey);

  const setSort = (val) => {
    const n = new URLSearchParams(sp);
    n.set("sort", val);
    setSp(n, { replace: true });
  };

  const heroTitle =
    scope === "international"
      ? "Global & Central Banks Institutions Directory"
      : activeLabel
      ? `${list.length} Best ${activeLabel} Loan Lenders of December 2026`
      : `${list.length} Best Regulated Lenders & NBFCs of December 2026`;

  const topThreeNames = list.slice(0, 3).map((l) => l.short).join(", ") || "SBI, HDFC Bank, ICICI Bank";
  const awardWinner = list[0];
  const relatedBriefings = useMemo(() => {
    const kw = activeLabel ? activeLabel.toLowerCase().split(" ")[0] : "loan";
    const matched = BLOG_POSTS.filter(
      (b) =>
        b.title.toLowerCase().includes(kw) ||
        b.category.toLowerCase().includes(kw) ||
        b.summary.toLowerCase().includes(kw)
    );
    return (matched.length >= 3 ? matched : BLOG_POSTS).slice(0, 4);
  }, [activeLabel]);

  return (
    <Page
      title={heroTitle}
      desc={`Directory for ${toIso3(country.code)} (National) and global Central Banks & foreign institutions (International).`}
      className="bg-white"
    >
      <CurrencyLoader active={loading} />
      <DirectorySubNav activeProduct={activeProduct} scope={scope} />

      {/* NerdWallet-Style Deep Hero + Estimated Loan Amount Quote Bar */}
      <section className="bg-gradient-to-r from-[#0F172A] to-[#1D4ED8] py-12 text-white">
        <div className="container-x">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-white/75">
            <span>
              Directory {activeLabel ? `> ${activeLabel} Loans > Best Lenders` : "> Best Regulated Lenders"}
            </span>
            <Link to="/trust" className="underline underline-offset-4 hover:text-white">
              Editorial integrity &amp; methodology
            </Link>
          </div>

          <div className="mt-4 grid gap-8 lg:grid-cols-[1.35fr_0.85fr] lg:items-center">
            <div>
              <h1 className="font-display text-3xl font-bold leading-tight text-white sm:text-[42px]">
                {heroTitle}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-white/85">
                <span>Written by RinKram Research Desk</span>
                <span className="text-white/40">|</span>
                <span>Reviewed by Credit &amp; FEMA Panel</span>
                <span className="text-white/40">|</span>
                <span>Last updated December 2026</span>
                <span className="inline-flex items-center gap-1 rounded bg-white/15 px-2.5 py-0.5 font-semibold text-white">
                  <CheckCircle2 size={12} /> Fact checked
                </span>
              </div>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90">
                {topThreeNames} earned the highest ratings in RinKram&apos;s Key Fact Statement (KFS)
                analysis this month.
              </p>

              {/* NerdWallet-Style Estimated Loan Amount + Get a Quote Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setQuoteModal(true);
                }}
                className="mt-5 max-w-xl"
              >
                <label htmlFor="est-loan-amount" className="block text-xs font-medium text-white/85">
                  Estimated loan requirement ({country.currency})
                </label>
                <div className="mt-1.5 flex flex-col gap-2.5 sm:flex-row">
                  <input
                    id="est-loan-amount"
                    type="text"
                    value={estAmount}
                    onChange={(e) => setEstAmount(e.target.value)}
                    className="h-11 flex-1 rounded-[4px] bg-white px-4 text-sm font-semibold text-[#0F172A] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-[4px] bg-[#DBEAFE] px-6 text-sm font-bold text-[#0F172A] transition-colors hover:bg-white"
                  >
                    Get a quote <ArrowRight size={15} />
                  </button>
                </div>
                <p className="mt-2 text-xs text-white/75">
                  This service is free and will not affect your credit score.
                </p>
              </form>
            </div>

            {/* Right Scope & Marketplace Summary Card */}
            <div className="rounded-lg border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#93C5FD]">
                <CountryCodeBadge code={country.code} dark />
                <span>{country.currency}</span>
                <span>· Neutral Marketplace Rail</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-white/90">
                Compare national institutions (RBI, SEBI, IFSCA) or switch to global Central Banks
                &amp; cross-border desks.
              </p>
              <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Directory scope">
                <button
                  type="button"
                  role="tab"
                  aria-selected={scope === "national"}
                  onClick={() => setScope("national")}
                  className={cn(
                    "rounded-[4px] px-4 py-2 text-xs font-bold transition-colors",
                    scope === "national"
                      ? "bg-white text-[#0F172A]"
                      : "bg-slate-900/50 text-white hover:bg-white/20"
                  )}
                  data-testid="tab-national"
                >
                  National ({toIso3(country.code)})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={scope === "international"}
                  onClick={() => setScope("international")}
                  className={cn(
                    "rounded-[4px] px-4 py-2 text-xs font-bold transition-colors",
                    scope === "international"
                      ? "bg-white text-[#0F172A]"
                      : "bg-slate-900/50 text-white hover:bg-white/20"
                  )}
                  data-testid="tab-international"
                >
                  International Banks
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {quoteModal && (
        <NerdSmartSuggestModal
          defaultGoal={activeProduct || "personal"}
          onClose={() => setQuoteModal(false)}
        />
      )}

      {scope === "international" || country.code !== "IN" ? (
        <section className="container-x py-12 space-y-10" data-testid="international-banks-directory">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#D8D9DA] bg-white p-4">
            <input
              type="search"
              value={bankQ}
              onChange={(e) => setBankQ(e.target.value)}
              placeholder="Search banks (e.g. DBS, HSBC, Maybank, Barclays, SBI)..."
              className="input !min-h-[42px] max-w-md"
              data-testid="intl-bank-search"
            />
            {scope === "international" && (
              <div className="flex flex-wrap gap-1.5">
                {["All", ...foreignRegions.map((r) => r.region), ...(country.code !== "IN" ? ["India"] : [])].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRegionFilter(r)}
                    aria-pressed={regionFilter === r}
                    className={cn(
                      "chip chip-btn text-xs",
                      regionFilter === r && "!border-[#2563EB] !bg-[#2563EB] !text-white"
                    )}
                  >
                    {r}
                  </button>
                ))}
              </div>
            )}
          </div>
          {scope === "national" ? (
            <BankGridSection regions={homeRegions} showIndia={false} bankQ={bankQ} onSelectBank={setSelectedBank} />
          ) : (
            <BankGridSection
              regions={foreignRegions.filter((r) => regionFilter === "All" || r.region === regionFilter)}
              showIndia={country.code !== "IN" && (regionFilter === "All" || regionFilter === "India")}
              bankQ={bankQ}
              onSelectBank={setSelectedBank}
            />
          )}
          <Modal
            open={!!selectedBank}
            onOpenChange={(o) => !o && setSelectedBank(null)}
            title={selectedBank ? `${selectedBank.flag} ${selectedBank.name}` : ""}
            testid="bank-detail-modal"
          >
            {selectedBank && (
              <div className="space-y-4">
                <div className="rounded-lg bg-[#EFF6FF] p-4">
                  <p className="eyebrow">{selectedBank.category}</p>
                  <p className="mt-1 text-sm font-semibold text-ink">{selectedBank.regulator}</p>
                  <p className="mono mt-1 text-xs text-[#2563EB]">
                    Jurisdiction: {selectedBank.region} · Currency: {selectedBank.currency}
                  </p>
                </div>
                {selectedBank.retail && (
                  <div>
                    <p className="eyebrow mb-1.5">Flagship retail products</p>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedBank.retail.map((p) => (
                        <span key={p} className="chip text-xs">{p}</span>
                      ))}
                    </div>
                  </div>
                )}
                {selectedBank.corporate && (
                  <div>
                    <p className="eyebrow mb-1.5">Corporate &amp; institutional products</p>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedBank.corporate.map((p) => (
                        <span key={p} className="rounded-md bg-[#EFF6FF] px-2.5 py-1 text-xs font-medium text-[#1D4ED8]">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                <div className="rounded-lg border border-[#D8D9DA] p-3.5 text-sm">
                  <p className="font-semibold text-ink">Cross-border, ECB &amp; Islamic capabilities</p>
                  <p className="mt-1 text-ink2">{selectedBank.crossBorder}</p>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  <Btn to={selectedBank.region === "India" ? "/loans/business" : "/ecb"} size="sm">
                    {selectedBank.region === "India" ? "Explore India Loans" : "Explore ECB Framework"}
                  </Btn>
                  {selectedBank.website && (
                    <Btn href={selectedBank.website} variant="ghost" size="sm">
                      Official site
                    </Btn>
                  )}
                </div>
              </div>
            )}
          </Modal>
        </section>
      ) : (
        <div className="bg-white">
          {/* Editorial Intro + RinKram Tip + 2026 Best-Of Award Winner (NerdWallet Pattern) */}
          <section className="container-x pt-10 pb-6">
            <div className="max-w-3xl space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                Which {activeLabel ? `${activeLabel.toLowerCase()} lender` : "lender"} should I go with?
              </h2>
              <p className="text-[15px] leading-relaxed text-[#334155]">
                Regulated banks, NBFCs, and housing finance companies vary widely in all-in APR,
                prepayment flexibility, and turnaround time. To build this ranked directory, our
                research desk evaluated:
              </p>
              <ul className="list-disc space-y-1.5 pl-5 text-[15px] text-[#334155]">
                <li>Rates, processing fees, and foreclosure clauses disclosed in official KFS documents.</li>
                <li>Category specialization and branch/digital underwriting coverage.</li>
                <li>Breadth of loan tenures, step-up options, and zero-hit soft-pull support.</li>
                <li>Clear borrower communication without spam-call brokerage cascades.</li>
              </ul>

              {/* RinKram Tip Box */}
              <div className="rounded-lg border border-[#D8D9DA] bg-[#F8FAFC] p-5">
                <p className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                  <Compass size={16} className="text-[#2563EB]" /> RinKram Tip
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                  Not sure which category fits best? Compare our dedicated roundups for{" "}
                  <Link to="/loans/personal" className="font-semibold text-[#2563EB] underline">
                    best personal loans
                  </Link>
                  ,{" "}
                  <Link to="/loans/home" className="font-semibold text-[#2563EB] underline">
                    best home loans
                  </Link>
                  , or{" "}
                  <Link to="/vehicle-leasing" className="font-semibold text-[#2563EB] underline">
                    2–5 year vehicle &amp; bike leasing
                  </Link>
                  .{" "}
                  <a href="#methodology-section" className="font-semibold text-[#2563EB] underline">
                    Read methodology
                  </a>
                </p>
              </div>
            </div>

            {/* Our 2026 Best-Of Award Winner Featured Card */}
            {awardWinner && (
              <div className="mt-8">
                <h2 className="font-display text-xl font-bold text-[#0F172A] mb-3">
                  Our 2026 Best-Of Award Winner
                </h2>
                <div className="overflow-hidden rounded-lg border border-[#D8D9DA] bg-white">
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0F172A] px-5 py-2.5 text-xs font-bold text-white">
                    <span className="inline-flex items-center gap-2">
                      <Award size={15} className="text-[#93C5FD]" />
                      Best {activeLabel || "Overall"} Lender · RinKram 2026
                    </span>
                    <span className="text-[#93C5FD]">Rank #01 · KFS Verified</span>
                  </div>
                  <div className="grid items-center gap-4 p-5 md:grid-cols-[1.4fr_1fr_1fr_auto]">
                    <div className="flex items-center gap-3.5">
                      <Tile name={awardWinner.name} size={52} />
                      <div>
                        <Link
                          to={`/directory/${awardWinner.slug}`}
                          className="font-display text-xl font-bold text-[#0F172A] hover:text-[#2563EB]"
                        >
                          {awardWinner.name}
                        </Link>
                        <p className="text-xs text-[#64748B]">
                          RBI Regulated · {KIND_LABEL[awardWinner.kind]}
                        </p>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="mono text-base font-bold text-[#0F172A]">5.0</span>
                        <span className="inline-flex items-center gap-0.5" aria-hidden>
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} size={13} className="fill-[#2563EB] text-[#2563EB]" />
                          ))}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-[#2563EB]">RinKram rating</p>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#0F172A]">
                        {activeLabel ? `${activeLabel} loans` : "Full product suite"}
                      </p>
                      <p className="mono text-xs text-[#475569]">{aprRange(awardWinner.productObjs)}</p>
                    </div>
                    <Link
                      to={`/demo/personalised-rank?lender=${awardWinner.slug}`}
                      className="inline-flex h-10 items-center justify-center rounded-[4px] bg-[#2563EB] px-6 text-xs font-bold text-white transition-colors hover:bg-[#1D4ED8]"
                    >
                      Get my rate
                    </Link>
                  </div>
                  <div className="border-t border-[#BFDBFE] bg-[#EFF6FF] px-5 py-4 text-sm text-[#1E293B]">
                    <p className="text-xs font-bold text-[#1D4ED8]">Why our desk loves it</p>
                    <p className="mt-1 leading-relaxed">
                      {awardWinner.rankReasons?.[0] ||
                        `${awardWinner.name} leads with transparent repo-linked pricing and low all-in borrowing costs.`}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-4 text-xs font-bold text-[#2563EB]">
                      <a href="#methodology-section" className="hover:underline">
                        Read our methodology
                      </a>
                      <Link to={`/directory/${awardWinner.slug}`} className="hover:underline">
                        View {awardWinner.short} profile
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Main 2-Column Filter + NerdWallet Lender Rows */}
          <section className="container-x grid gap-8 py-6 lg:grid-cols-[17.5rem_1fr]">
            <aside className="hidden lg:block">
              <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-1" data-lenis-prevent>
                <FilterPanel sp={sp} setSp={setSp} />
              </div>
            </aside>

            <div>
              {/* NerdWallet-Style Sort By Pill Bar */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] pb-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-[#475569]">Sort by:</span>
                  {[
                    ["rank", "RinKram rating"],
                    ["apr", "Lowest APR"],
                    ["name", "Institution name"],
                  ].map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setSort(val)}
                      className={cn(
                        "rounded-[4px] border px-3 py-1.5 text-xs font-semibold transition-colors",
                        f.sort === val
                          ? "border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]"
                          : "border-[#D8D9DA] bg-white text-[#334155] hover:border-[#2563EB]"
                      )}
                    >
                      {label}
                    </button>
                  ))}
                  <label className="sr-only" htmlFor="sort">Sort</label>
                  <select
                    id="sort"
                    data-testid="sort-select"
                    className="sr-only"
                    value={f.sort}
                    onChange={(e) => setSort(e.target.value)}
                  >
                    <option value="rank">Sort: Rank</option>
                    <option value="apr">Lowest APR</option>
                    <option value="name">Name</option>
                  </select>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-[#475569]" data-testid="result-count" aria-live="polite">
                    {list.length} of {lenders.length} lenders
                  </span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm lg:hidden"
                    onClick={() => setSheet(true)}
                    data-testid="open-filters"
                  >
                    <SlidersHorizontal size={15} /> Filters{active ? ` (${active})` : ""}
                  </button>
                </div>
              </div>

              {loading ? (
                <div className="space-y-4" data-testid="directory-skeleton">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="h-36 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]" />
                  ))}
                </div>
              ) : list.length === 0 ? (
                <div className="rounded-lg border border-[#D8D9DA] bg-white p-10 text-center" data-testid="no-matches">
                  <p className="font-display text-2xl font-bold text-[#0F172A]">No matching lenders</p>
                  <p className="mt-2 text-sm text-[#475569]">Try clearing one or more active filters.</p>
                  <button
                    type="button"
                    className="btn btn-primary mt-5"
                    onClick={() => setSp({}, { replace: true })}
                  >
                    Clear filters
                  </button>
                </div>
              ) : (
                <LayoutGroup>
                  <div className="space-y-5" data-testid="lender-grid">
                    {list.map((l, idx) => (
                      <NerdLenderRow
                        key={l.slug}
                        l={l}
                        rankIdx={idx}
                        activeProduct={activeProduct}
                        compare={cmp.includes(l.slug)}
                        onCompare={toggleCmp}
                      />
                    ))}
                  </div>
                </LayoutGroup>
              )}

              <NerdMatchBanner
                title="Not sure which bank or NBFC fits your profile?"
                description="Answer three quick questions and RinKram will shortlist the top 3 institutions with lowest all-in APR and transparent KFS terms."
                defaultGoal={activeProduct || "personal"}
              />
            </div>
          </section>

          {/* Bottom Editorial Deep Dive: Sticky "On this page" + Methodology + Behind Our Picks + FAQ + Author Bios */}
          <section className="container-x border-t border-[#E5E7EB] py-14" id="methodology-section">
            <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
              {/* Left Sticky "On this page" */}
              <aside className="hidden lg:block">
                <div className="sticky top-28 border-t-2 border-[#2563EB] pt-3">
                  <p className="text-xs font-bold text-[#0F172A]">On this page</p>
                  <ul className="mt-3 space-y-1 text-xs">
                    {[
                      ["#methodology-section", `How we chose the best ${activeLabel ? activeLabel.toLowerCase() : ""} lenders`],
                      ["#behind-our-picks", "Behind our picks: Why each lender earned a spot"],
                      ["#how-to-qualify", "How to qualify & compare KFS terms"],
                      ["#directory-faq", "Frequently asked questions"],
                      ["#related-articles", "Related guides & briefings"],
                    ].map(([href, label], idx) => (
                      <li key={href}>
                        <a
                          href={href}
                          className={cn(
                            "block px-3 py-2 font-medium transition-colors",
                            idx === 0
                              ? "border-l-[3px] border-[#2563EB] bg-[#EFF6FF] font-semibold text-[#1D4ED8]"
                              : "text-[#475569] hover:text-[#2563EB]"
                          )}
                        >
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>

              {/* Right Main Editorial Column */}
              <div className="space-y-12">
                {/* How we chose + Weighted Star Rating Breakdown */}
                <div>
                  <h2 className="border-b-2 border-[#2563EB] pb-2 font-display text-2xl font-bold text-[#0F172A]">
                    How we chose the best {activeLabel ? `${activeLabel.toLowerCase()} ` : ""}lenders
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#334155]">
                    Our research team follows an objective, borrower-first methodology to evaluate
                    every regulated bank, NBFC, and housing finance institution on RinKram.
                  </p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-lg border border-[#D8D9DA] bg-[#F8FAFC] p-4">
                      <p className="mono text-3xl font-bold text-[#2563EB]">{lenders.length}</p>
                      <p className="mt-1 text-xs font-semibold text-[#475569]">Regulated lenders reviewed</p>
                    </div>
                    <div className="rounded-lg border border-[#D8D9DA] bg-[#F8FAFC] p-4">
                      <p className="mono text-3xl font-bold text-[#2563EB]">13</p>
                      <p className="mt-1 text-xs font-semibold text-[#475569]">Global instrument classes</p>
                    </div>
                    <div className="rounded-lg border border-[#D8D9DA] bg-[#F8FAFC] p-4">
                      <p className="mono text-3xl font-bold text-[#2563EB]">50+</p>
                      <p className="mt-1 text-xs font-semibold text-[#475569]">KFS &amp; fee data points analyzed</p>
                    </div>
                  </div>

                  <div className="mt-6 rounded-lg border border-[#D8D9DA] bg-white p-6">
                    <h3 className="text-base font-bold text-[#0F172A]">Star rating categories</h3>
                    <p className="mt-1 text-xs text-[#475569]">
                      We weigh each factor based on how directly it impacts total borrowing cost and borrower experience.
                    </p>
                    <div className="mt-4 divide-y divide-[#E5E7EB]">
                      {RATING_WEIGHTS.map(([label, pct]) => (
                        <div key={label} className="flex items-center justify-between py-2.5 text-sm">
                          <span className="font-medium text-[#0F172A]">{label}</span>
                          <span className="mono font-bold text-[#2563EB]">{pct}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Behind our picks */}
                <div id="behind-our-picks">
                  <h2 className="border-b-2 border-[#2563EB] pb-2 font-display text-2xl font-bold text-[#0F172A]">
                    Behind our picks: Why each lender earned a spot on this list
                  </h2>
                  <div className="mt-5 space-y-5">
                    {list.slice(0, 8).map((l) => (
                      <div key={l.slug} className="border-b border-[#E5E7EB] pb-4">
                        <h3 className="text-base font-bold text-[#0F172A]">
                          <Link to={`/directory/${l.slug}`} className="text-[#2563EB] hover:underline">
                            {l.name}
                          </Link>
                          : {KIND_LABEL[l.kind]} ({aprRange(l.productObjs)})
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                          {l.rankReasons?.[0] ||
                            `${l.name} ranks strongly for transparent Key Fact Statement terms and predictable fee schedules.`}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* How to qualify & Pros/Cons */}
                <div id="how-to-qualify">
                  <h2 className="border-b-2 border-[#2563EB] pb-2 font-display text-2xl font-bold text-[#0F172A]">
                    How to qualify &amp; compare Key Fact Statements (KFS)
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#334155]">
                    To secure the lowest all-in APR, compare at least three lenders on the same
                    standardized KFS metrics: effective annual percentage rate (APR), upfront
                    processing fee, part-prepayment rules, and foreclosure charges.
                  </p>
                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <div className="rounded-lg border border-[#D8D9DA] bg-[#F8FAFC] p-5">
                      <h3 className="text-sm font-bold text-[#0F172A]">What lowers your APR</h3>
                      <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs text-[#334155]">
                        <li>Credit score of 750+ with low credit card utilization.</li>
                        <li>Clean 6-month banking cashflow and GST/ITR continuity.</li>
                        <li>Using one masked RinKram file instead of multiple hard enquiries.</li>
                      </ul>
                    </div>
                    <div className="rounded-lg border border-[#D8D9DA] bg-[#F8FAFC] p-5">
                      <h3 className="text-sm font-bold text-[#0F172A]">Watch-outs before signing</h3>
                      <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs text-[#334155]">
                        <li>Fixed vs. repo-linked floating rate reset clauses.</li>
                        <li>Mandatory bundled insurance or non-refundable login fees.</li>
                        <li>Lock-in periods on prepayment or balance transfers.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* FAQ */}
                <div id="directory-faq">
                  <h2 className="border-b-2 border-[#2563EB] pb-2 font-display text-2xl font-bold text-[#0F172A]">
                    Frequently asked questions
                  </h2>
                  <Accordion
                    className="mt-4"
                    items={[
                      [
                        "Does RinKram charge lenders to rank higher?",
                        "No. Mathematical rank on RinKram is never for sale. Institutions are ordered strictly by verified KFS APR, fee transparency, and borrower fit.",
                      ],
                      [
                        "Will checking my rate on RinKram hurt my CIBIL / credit score?",
                        "No. RinKram uses soft-pull eligibility previews and masked files so your credit score is unaffected while comparing options.",
                      ],
                      [
                        "Can I connect with a CA, CPA, or verified DSA for complex cases?",
                        "Yes. Visit the CA, CPA & DSA Marketplace (/experts) to share your masked file with up to 3 time-locked specialists.",
                      ],
                    ]}
                  />
                </div>

                {/* Related Articles from Blog */}
                <div id="related-articles">
                  <div className="flex items-center justify-between border-b-2 border-[#2563EB] pb-2">
                    <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                      More from RinKram Research
                    </h2>
                    <Link to="/blog" className="text-xs font-bold text-[#2563EB] hover:underline">
                      Explore all {BLOG_POSTS.length} guides
                    </Link>
                  </div>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {relatedBriefings.map((b) => (
                      <Link
                        key={b.slug}
                        to={`/blog/${b.slug}`}
                        className="rounded-lg border border-[#D8D9DA] bg-white p-4 transition-colors hover:border-[#2563EB]"
                      >
                        <p className="text-xs font-semibold text-[#2563EB]">{b.category}</p>
                        <p className="mt-1 font-display text-base font-bold text-[#0F172A]">
                          {b.title}
                        </p>
                        <p className="mt-1 text-xs text-[#64748B]">{b.readTime}</p>
                      </Link>
                    ))}
                  </div>
                </div>

                <Disclaimer />
                <p className="text-xs text-[#64748B]" data-testid="tm-line">{TM_LINE}</p>
              </div>
            </div>
          </section>
        </div>
      )}

      {cmp.length > 0 && (
        <div className="fixed inset-x-0 bottom-20 z-30 flex justify-center px-3 lg:bottom-6" data-testid="compare-tray">
          <div className="glass flex items-center gap-3 rounded-full py-2 pl-5 pr-2 shadow-lg">
            <span className="text-sm font-semibold">{cmp.length}/3 selected</span>
            <Btn size="sm" onClick={() => setShowCmp(true)} data-testid="compare-open" disabled={cmp.length < 2}>
              Compare
            </Btn>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center"
              aria-label="Clear compare"
              onClick={() => setCmp([])}
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      <Modal open={showCmp} onOpenChange={setShowCmp} title="Compare lenders" side="wide" testid="compare-modal">
        <div className="overflow-x-auto" data-lenis-prevent>
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead>
              <tr>
                <th className="p-2" />
                {cmp.map((s) => (
                  <th key={s} className="p-2 font-display text-base">
                    {lenders.find((l) => l.slug === s).name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["Directory Rank", (l) => String(l.publicRank).padStart(2, "0")],
                ["Type", (l) => KIND_LABEL[l.kind]],
                ["Benchmark APR", (l) => aprRange(getLenders({}).find((x) => x.slug === l.slug).productObjs)],
                ["Last verified", (l) => l.lastVerified],
                ["Verification", verificationLabel],
                ["Why this rank", (l) => l.rankReasons[0]],
              ].map(([k, fn]) => (
                <tr key={k} className="border-t border-ink/10">
                  <th className="p-2 text-ink3">{k}</th>
                  {cmp.map((s) => (
                    <td key={s} className="p-2">
                      {fn(lenders.find((l) => l.slug === s))}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Modal>

      <Modal open={sheet} onOpenChange={setSheet} title="Filters" side="right" testid="filter-sheet">
        <FilterPanel sp={sp} setSp={setSp} />
      </Modal>
    </Page>
  );
}
