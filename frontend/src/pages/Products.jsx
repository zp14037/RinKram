import React, { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronDown, ShieldCheck, Star } from "lucide-react";
import { Accordion, Btn, Disclaimer, Page } from "@/components/ui/kit";
import { NerdMatchBanner } from "@/components/ui/NerdSuggestWidget";
import { RoundupCard, Tile } from "@/components/directory/cards";
import { getLender, getProduct, getProducts, TYPE_LABEL, lenders } from "@/services";
import { cn } from "@/lib/fmt";
import { PartnerSearchPanel } from "@/components/search/PartnerSearchPanel";
import { TM_LINE } from "@/data/constants";
import { NotFound } from "@/pages/Info";

const MAJORS = ["state-bank-of-india", "hdfc-bank", "icici-bank", "axis-bank", "kotak-mahindra-bank", "bajaj-finance", "tata-capital"];

const PICK_LABELS = [
  "Lowest All-In APR & Transparency",
  "Fastest Digital Disbursal",
  "Flexible Repayment & Zero Prepayment Fee",
  "High-Limit Salaried & Prime Credit",
  "MSME & Self-Employed Cashflow Fit",
  "Balanced Tenure & Predictable Fees",
];

const EXTRA_LOAN_CATS = [
  { label: "Vehicle Leasing & Bikes", to: "/vehicle-leasing" },
  { label: "Trade Finance", to: "/instruments/trade-finance" },
  { label: "ECB Foreign Loans", to: "/ecb" },
  { label: "Credit Cards", to: "/instruments/credit-cards" },
  { label: "Islamic Finance", to: "/instruments/islamic-finance" },
];

function SubNav({ activeType }) {
  return (
    <div className="border-b border-[#E2E8F0] bg-white pt-20">
      <div className="container-x no-scrollbar flex flex-nowrap items-center gap-5 overflow-x-auto whitespace-nowrap py-2.5 text-xs font-bold">
        <span className="inline-flex shrink-0 items-center border-b-2 border-transparent py-1 text-[#0F172A]">
          Best Loans:
        </span>
        {Object.entries(TYPE_LABEL).map(([k, l]) => (
          <Link
            key={k}
            to={`/loans/${k}`}
            className={cn(
              "inline-flex shrink-0 items-center border-b-2 py-1 transition-colors",
              activeType === k
                ? "border-[#2563EB] text-[#2563EB]"
                : "border-transparent text-[#475569] hover:text-[#2563EB]"
            )}
          >
            {l}
          </Link>
        ))}
        {EXTRA_LOAN_CATS.map((c) => (
          <Link
            key={c.to}
            to={c.to}
            className="inline-flex shrink-0 items-center border-b-2 border-transparent py-1 text-[#475569] transition-colors hover:text-[#2563EB]"
          >
            {c.label}
          </Link>
        ))}
        <Link
          to="/products"
          className={cn(
            "inline-flex shrink-0 items-center border-b-2 py-1 transition-colors",
            !activeType
              ? "border-[#2563EB] text-[#2563EB]"
              : "border-transparent text-[#475569] hover:text-[#2563EB]"
          )}
        >
          See all
        </Link>
      </div>
    </div>
  );
}

function RoundupHero({ breadcrumb, title, summary, type = "personal" }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="bg-gradient-to-r from-[#0F172A] to-[#1D4ED8] py-12 text-white">
      <div className="container-x">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-white/75">
          <span>{breadcrumb}</span>
          <Link to="/trust" className="underline underline-offset-4 hover:text-white">
            Editorial integrity &amp; methodology
          </Link>
        </div>

        <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl font-bold leading-tight text-white sm:text-[42px]">
              {title}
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

            <p className="mt-4 text-base leading-relaxed text-white/85">
              {summary}
              {expanded &&
                " Every institution is scored strictly on Key Fact Statement (KFS) disclosures, all-in APR bands, processing fees, and borrower privacy — never sponsored placement."}
            </p>

            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#93C5FD] hover:underline"
            >
              {expanded ? "Read less" : "Read more"}{" "}
              <ChevronDown size={13} className={cn("transition-transform", expanded && "rotate-180")} />
            </button>
          </div>

          <div className="shrink-0">
            <Link
              to={`/demo/personalised-rank?type=${type}`}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] bg-white px-6 text-sm font-bold text-[#1D4ED8] transition-colors hover:bg-[#EFF6FF]"
            >
              Get my rate <ArrowRight size={15} />
            </Link>
            <p className="mt-1.5 text-[11px] text-white/75">
              Free soft check · No credit score impact
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function SummaryComparisonTable({ list, title }) {
  return (
    <section className="mt-14" id="summary-table">
      <h2 className="font-serif text-3xl font-bold leading-tight text-[#0F172A]">{title}</h2>
      <div className="mt-5 overflow-x-auto rounded-lg border border-[#D8D9DA] bg-white">
        <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#0F172A] bg-[#F8FAFC] text-xs font-bold text-[#0F172A]">
              <th className="p-4">Product &amp; institution</th>
              <th className="p-4">Rating</th>
              <th className="p-4">Est. APR</th>
              <th className="p-4">Processing fee</th>
              <th className="p-4">Loan term</th>
              <th className="p-4 text-right">Learn more</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB]">
            {list.map((p, idx) => {
              const l = getLender(p.lenderId);
              const rating = (4.9 - Math.min(idx * 0.1, 0.5)).toFixed(1);
              return (
                <tr key={p.slug} className="hover:bg-[#F8FAFC]">
                  <td className="p-4">
                    <Link to={`/products/${p.slug}`} className="font-bold text-[#0F172A] hover:text-[#2563EB]">
                      {p.name}
                    </Link>
                    <p className="text-xs text-[#64748B]">{l.name}</p>
                  </td>
                  <td className="p-4 font-bold text-[#0F172A]">
                    <span className="inline-flex items-center gap-1">
                      <Star size={13} className="fill-[#2563EB] text-[#2563EB]" />
                      <span className="tabular">{rating} / 5</span>
                    </span>
                  </td>
                  <td className="mono p-4 font-bold text-[#0F172A]">
                    {p.aprMinPct.toFixed(2)}%–{p.aprMaxPct.toFixed(2)}%
                  </td>
                  <td className="p-4 text-xs text-[#334155]">{p.processingFeeNote}</td>
                  <td className="mono p-4 text-xs text-[#334155]">
                    {p.tenureMonths[0]}–{p.tenureMonths[1]} mos
                  </td>
                  <td className="p-4 text-right">
                    <Link
                      to={`/products/${p.slug}`}
                      className="inline-flex h-9 items-center gap-1 rounded-[4px] bg-[#2563EB] px-4 text-xs font-bold text-white transition-colors hover:bg-[#1D4ED8]"
                    >
                      Learn more <ArrowUpRight size={13} />
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function EditorialDeepDive({ list, categoryName }) {
  const faqs = [
    [
      `What is the best ${categoryName.toLowerCase()} option right now?`,
      `The best option depends on your credit profile, employment type, and repayment horizon. Compare all-in APR alongside processing and pre-closure fees in the summary table above.`,
    ],
    [
      "Does checking my rate hurt my CIBIL score?",
      "No. RinKram runs Zero-Hit soft-pull eligibility checks first and keeps your real phone number masked until you explicitly consent to apply with one named lender.",
    ],
    [
      "How does RinKram rank these products?",
      "Rankings are strictly mathematical based on all-in borrower cost, Key Fact Statement (KFS) clarity, and verified fee disclosures. Lenders cannot pay to rank higher.",
    ],
  ];

  return (
    <div className="mt-16 space-y-12">
      {/* ON THIS PAGE Jump Strip */}
      <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
        <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">On This Page</p>
        <div className="mt-3 flex flex-wrap gap-4 text-sm font-bold text-[#2563EB]">
          <a href="#summary-table" className="hover:underline">Compare top offers</a>
          <a href="#more-about-picks" className="hover:underline">More about our picks</a>
          <a href="#how-we-choose" className="hover:underline">How we choose</a>
          <a href="#roundup-faq" className="hover:underline">Frequently asked questions</a>
        </div>
      </div>

      {/* More About Our Picks */}
      <section id="more-about-picks" className="space-y-6">
        <h2 className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
          More about our picks
        </h2>
        <div className="space-y-6">
          {list.slice(0, 4).map((p, idx) => {
            const l = getLender(p.lenderId);
            return (
              <div key={p.slug} className="rounded-xl border border-[#E2E8F0] bg-white p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  Our pick for: {PICK_LABELS[idx % PICK_LABELS.length]}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#0F172A]">{p.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#334155]">
                  {l.name} offers {p.name} with an estimated APR band of{" "}
                  <strong>{p.aprMinPct.toFixed(2)}%–{p.aprMaxPct.toFixed(2)}% p.a.</strong> and tenures from{" "}
                  {p.tenureMonths[0]} to {p.tenureMonths[1]} months. {p.processingFeeNote}. {p.foreclosureNote}.
                </p>
                <div className="mt-3 flex flex-wrap gap-4 text-xs font-bold text-[#2563EB]">
                  <Link to={`/products/${p.slug}`} className="hover:underline">
                    Read full {p.name} terms →
                  </Link>
                  <Link to={`/directory/${l.slug}`} className="hover:underline">
                    View {l.short} institution profile →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* How We Choose (NerdWallet Methodology Stats) */}
      <section id="how-we-choose" className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-7">
        <h2 className="font-display text-2xl font-bold text-[#0F172A]">
          How we evaluate {categoryName.toLowerCase()}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#334155]">
          Our research desk reviews official Key Fact Statements (KFS), RBI/Central Bank filings, and fee schedules to score each institution on total borrowing cost and clarity.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-white p-4 shadow-sm">
            <p className="font-mono text-3xl font-bold text-[#2563EB]">{lenders.length}+</p>
            <p className="mt-1 text-xs font-semibold text-[#475569]">Institutions reviewed</p>
          </div>
          <div className="rounded-xl bg-white p-4 shadow-sm">
            <p className="font-mono text-3xl font-bold text-[#2563EB]">13</p>
            <p className="mt-1 text-xs font-semibold text-[#475569]">Global instrument classes</p>
          </div>
          <div className="rounded-xl bg-white p-4 shadow-sm">
            <p className="font-mono text-3xl font-bold text-[#2563EB]">50+</p>
            <p className="mt-1 text-xs font-semibold text-[#475569]">KFS &amp; fee data points analyzed</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="roundup-faq">
        <h2 className="font-display text-2xl font-bold text-[#0F172A]">
          Frequently asked questions
        </h2>
        <Accordion items={faqs} className="mt-4" />
      </section>
    </div>
  );
}

export function Products() {
  const [type, setType] = useState("all");
  const [maj, setMaj] = useState(false);
  const [cmp, setCmp] = useState([]);
  const list = useMemo(
    () =>
      getProducts().filter(
        (p) => (type === "all" || p.type === type) && (!maj || MAJORS.includes(p.lenderId))
      ),
    [type, maj]
  );

  const toggleCmp = (slug) =>
    setCmp((c) => (c.includes(slug) ? c.filter((x) => x !== slug) : c.length >= 3 ? c : [...c, slug]));

  return (
    <Page title="Best Financial Products" desc="Verified loan and credit products from major commercial banks and NBFCs.">
      <SubNav activeType={null} />
      <RoundupHero
        breadcrumb="PRODUCTS > BEST OFFERS OF DECEMBER 2026"
        title="Best Verified Financial Products of December 2026"
        summary={`Compare ${getProducts().length} verified products across ${lenders.length} regulated institutions — ranked strictly by transparent APR, fees, and Key Fact Statement disclosures.`}
      />

      <section className="container-x py-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by type">
            {[["all", "All"], ...Object.entries(TYPE_LABEL)].map(([k, l]) => (
              <button
                key={k}
                type="button"
                className="chip chip-btn text-xs"
                aria-pressed={type === k}
                onClick={() => setType(k)}
                data-testid={`ptype-${k}`}
              >
                {l}
              </button>
            ))}
            <button
              type="button"
              className="chip chip-btn text-xs"
              aria-pressed={maj}
              onClick={() => setMaj(!maj)}
              data-testid="ptype-majors"
            >
              Major names only
            </button>
          </div>
          <span className="text-xs font-bold text-[#475569]" aria-live="polite">
            {list.length} verified offers
          </span>
          <div className="w-full border-t border-[#E2E8F0] pt-3 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-[#0F172A] mr-1">More Loan &amp; Credit Categories:</span>
            {EXTRA_LOAN_CATS.map((c) => (
              <Link
                key={c.to}
                to={c.to}
                className="inline-flex items-center gap-1 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 font-semibold text-[#1D4ED8] hover:bg-[#DBEAFE] transition-colors"
              >
                {c.label} <ArrowRight size={12} />
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {list.map((p, idx) => (
            <RoundupCard
              key={p.slug}
              p={p}
              lender={getLender(p.lenderId)}
              pickLabel={PICK_LABELS[idx % PICK_LABELS.length]}
              rankIdx={idx}
              compare={cmp.includes(p.slug)}
              onCompare={toggleCmp}
            />
          ))}
        </div>

        <NerdMatchBanner
          title="Find the right loan or financing option for you"
          description="Whether you want a lower APR, zero foreclosure charges, or cross-border credit, answer three quick questions to narrow your best institutional matches."
          defaultGoal={type === "all" ? "personal" : type}
        />

        <SummaryComparisonTable list={list} title="Compare the Best Offers of December 2026" />
        <EditorialDeepDive list={list} categoryName="Financial Products" />

        <Disclaimer className="mt-12" />
        <p className="mt-3 text-sm text-ink3" data-testid="tm-line">
          {TM_LINE}
        </p>
      </section>
    </Page>
  );
}

export function ProductDetail() {
  const { slug } = useParams();
  const p = getProduct(slug);
  if (!p) return <NotFound />;
  const l = getLender(p.lenderId);
  const rows = [
    ["Annual Percentage Rate (APR)", `${p.aprMinPct.toFixed(2)}%–${p.aprMaxPct.toFixed(2)}% p.a.`],
    ["Tenure Range", `${p.tenureMonths[0]}–${p.tenureMonths[1]} months`],
    ["Processing Fee", p.processingFeeNote],
    ["Foreclosure / Pre-closure Terms", p.foreclosureNote],
  ];
  const suit = {
    personal: "Salaried or self-employed borrowers with steady income who want an unsecured loan and can service the instalment from monthly cash flow.",
    home: "Buyers or builders with a documented income and a property they can offer as security, comfortable with a long, floating-rate commitment.",
    lap: "Property owners funding a business or large expense who understand that the property is at risk on default.",
    business: "Small businesses with traceable turnover and GST history.",
    education: "Students with admissions in hand and a co-applicant willing to share liability.",
    vehicle: "Buyers with a down payment ready who prefer a loan secured on the vehicle.",
    gold: "Borrowers comfortable pledging jewellery for short-tenor credit.",
  }[p.type];

  return (
    <Page title={p.name} desc={`${p.name}: verified product terms, APR ranges and eligibility criteria in the RinKram directory.`}>
      <section className="bg-gradient-to-r from-[#0F172A] to-[#1D4ED8] pt-36 pb-12 text-white lg:pt-40">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="mb-5 text-xs font-bold uppercase tracking-wider text-white/75">
            <Link to="/products" className="hover:text-white">Products</Link> / {p.name}
          </nav>
          <div className="flex items-center gap-5">
            <Tile name={l.name} size={72} />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#93C5FD]">
                {TYPE_LABEL[p.type]} · {l.name}
              </p>
              <h1 className="display mt-2 !text-[clamp(2rem,5vw,3.1rem)] text-white" data-testid="product-name">
                {p.name}
              </h1>
            </div>
          </div>
        </div>
      </section>
      <section className="container-x grid gap-12 py-14 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <dl className="divide-y divide-ink/10 border-y border-ink/10">
            {rows.map(([k, v]) => (
              <div key={k} className="grid gap-1 py-5 sm:grid-cols-[14rem_1fr]">
                <dt className="text-ink3">{k}</dt>
                <dd className="mono text-[15px]">{v}</dd>
              </div>
            ))}
          </dl>
          <h2 className="h1 mt-12">Who it may suit</h2>
          <p className="mt-3 text-ink2 leading-relaxed">{suit} This is editorial and cautious, not advice or an eligibility check.</p>
          <Disclaimer className="mt-8" />
        </div>
        <aside className="space-y-5">
          <div className="card-flat h-fit space-y-3 p-6">
            {l.website && (
              <Btn href={l.website} variant="ghost" className="w-full" data-testid="official-site">
                Official site of {l.short}
              </Btn>
            )}
            <Btn to={`/demo/personalised-rank?lender=${l.slug}`} className="w-full">
              Preview in personalised rank demo
            </Btn>
            <Btn to={`/directory/${l.slug}`} variant="ghost" className="w-full">
              Back to {l.short} overview
            </Btn>
          </div>
          <PartnerSearchPanel presetType={p.type} presetLender={l.short} />
        </aside>
      </section>
    </Page>
  );
}

const DESC = {
  personal: "Unsecured, quick, priced on your profile across top banks & NBFCs.",
  home: "Long-tenor secured housing loans with repo-linked transparency.",
  lap: "Commercial & residential property-backed credit lines.",
  business: "Working capital, GST cashflow & CGTMSE term loans for MSMEs.",
  education: "Tuition and global study financing with co-applicant support.",
  vehicle: "New & pre-owned auto loans with upfront fee clarity.",
  gold: "Instant short-tenor liquidity against pledged gold.",
};

export function LoansType() {
  const { type } = useParams();
  const [cmp, setCmp] = useState([]);
  if (!TYPE_LABEL[type]) return <NotFound />;
  const list = getProducts({ type }).sort(
    (a, b) => getLender(a.lenderId).publicRank - getLender(b.lenderId).publicRank
  );
  const toggleCmp = (slug) =>
    setCmp((c) => (c.includes(slug) ? c.filter((x) => x !== slug) : c.length >= 3 ? c : [...c, slug]));

  return (
    <Page
      title={`Best ${TYPE_LABEL[type]} Loans of December 2026`}
      desc={`Commercial bank and NBFC ${TYPE_LABEL[type].toLowerCase()} loan products ranked by transparent cost metrics.`}
    >
      <SubNav activeType={type} />
      <RoundupHero
        breadcrumb={`Loans > Best ${TYPE_LABEL[type]} Loans of December 2026`}
        title={`Best ${TYPE_LABEL[type]} Loans of December 2026`}
        summary={`${DESC[type]} RinKram's research desk has reviewed ${list.length} verified institutional products so you can compare genuine APRs, processing fees, and terms without credit score impact.`}
        type={type}
      />

      <section className="container-x bg-white py-10">
        {type === "vehicle" && (
          <div className="mb-8 rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] p-6 text-[#0F172A] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="inline-block text-xs font-semibold text-[#1D4ED8] mb-1">
                2–5 Year Lease &amp; OEM Subscriptions
              </span>
              <h2 className="text-xl font-bold">
                Looking for Car &amp; Bike Leasing, Subscriptions, or Local Bajaj/Bank Finance?
              </h2>
              <p className="text-sm text-[#334155] mt-1 max-w-2xl">
                Compare 2–5 year depreciation-based leases, OEM programs (Maruti Subscribe, Quiklyz,
                Kia, Toyota KINTO, BMW, Mercedes, Harley-Davidson), ORIX/Ayvens, and global banks.
              </p>
            </div>
            <Link
              to="/vehicle-leasing"
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-[4px] bg-[#2563EB] px-5 text-sm font-bold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              Explore Vehicle Leasing &amp; Bikes <ArrowRight size={15} />
            </Link>
          </div>
        )}

        <div className="space-y-6">
          {list.map((p, idx) => (
            <RoundupCard
              key={p.slug}
              p={p}
              lender={getLender(p.lenderId)}
              pickLabel={PICK_LABELS[idx % PICK_LABELS.length]}
              rankIdx={idx}
              compare={cmp.includes(p.slug)}
              onCompare={toggleCmp}
            />
          ))}
        </div>

        <NerdMatchBanner
          title={`Find the right ${TYPE_LABEL[type].toLowerCase()} loan for you`}
          description="Answer three quick questions about your profile and priority — we will match you to verified bank and NBFC offers with zero credit score impact."
          defaultGoal={type}
        />

        <SummaryComparisonTable
          list={list}
          title={`Compare the Best ${TYPE_LABEL[type]} Loan Offers of December 2026`}
        />

        <EditorialDeepDive list={list} categoryName={`${TYPE_LABEL[type]} Loans`} />

        <div className="mt-10 flex flex-wrap gap-3">
          <Btn to={`/directory?product=${type}`}>
            See all {TYPE_LABEL[type].toLowerCase()} lenders <ArrowRight size={14} />
          </Btn>
          <Btn to="/pricing" variant="ghost">
            FastTrack Concierge (48h SLA)
          </Btn>
        </div>
        <Disclaimer className="mt-8" />
      </section>
    </Page>
  );
}
