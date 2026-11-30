import React, { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Btn, Disclaimer, Eyebrow, Page, Reveal, Badge } from "@/components/ui/kit";
import { ExtLink, ProductCard, Tile } from "@/components/directory/cards";
import { getLender, getProduct, getProducts, TYPE_LABEL, lenders } from "@/services";
import { cn } from "@/lib/fmt";
import { PartnerSearchPanel } from "@/components/search/PartnerSearchPanel";
import { TM_LINE } from "@/data/constants";
import { NotFound } from "@/pages/Info";

const MAJORS = ["state-bank-of-india", "hdfc-bank", "icici-bank", "axis-bank", "kotak-mahindra-bank", "bajaj-finance", "tata-capital"];

function Banner() {
  return (
    <div className="border-y border-[#BFD9FF] bg-[#F2F7FF]">
      <p className="container-x py-2.5 text-[14px] font-medium text-[#052F5F]" data-testid="products-banner">
        Verified institutional product terms. Interest rates, fees, and eligibility align with official bank filings and Key Fact Statements.
      </p>
    </div>
  );
}

export function Products() {
  const [type, setType] = useState("all");
  const [maj, setMaj] = useState(false);
  const list = useMemo(() => getProducts().filter((p) => (type === "all" || p.type === type) && (!maj || MAJORS.includes(p.lenderId))), [type, maj]);
  return (
    <Page title="Financial Products" desc="Verified loan and credit products from major commercial banks and NBFCs.">
      <section className="wash pt-32 pb-12 lg:pt-40"><div className="container-x"><Eyebrow>Financial Products Library</Eyebrow><h1 className="display mt-4 max-w-4xl">Products, transparent &amp; verified.</h1><p className="mt-5 max-w-2xl text-lg text-ink2">{getProducts().length} products across {lenders.length} lenders. Compare genuine APR bands, processing fees, and tenure limits.</p></div></section>
      <Banner />
      <section className="container-x grid gap-8 py-12 lg:grid-cols-[1fr_24rem] lg:items-start">
        <div className="order-2 lg:order-1">
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter by type">
          {[["all", "All"], ...Object.entries(TYPE_LABEL)].map(([k, l]) => <button key={k} type="button" className="chip chip-btn" aria-pressed={type === k} onClick={() => setType(k)} data-testid={`ptype-${k}`}>{l}</button>)}
          <button type="button" className="chip chip-btn" aria-pressed={maj} onClick={() => setMaj(!maj)} data-testid="ptype-majors">Major names only</button>
        </div>
        <p className="mb-4 text-ink2" aria-live="polite">{list.length} products</p>
        <div className="grid gap-5 md:grid-cols-2">{list.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
        <Disclaimer className="mt-10" />
        <p className="mt-3 text-sm text-ink3" data-testid="tm-line">{TM_LINE}</p>
        </div>
        <div className="order-1 lg:order-2"><PartnerSearchPanel /></div>
      </section>
    </Page>
  );
}

export function ProductDetail() {
  const { slug } = useParams();
  const p = getProduct(slug);
  if (!p) return <NotFound />;
  const l = getLender(p.lenderId);
  const rows = [["Annual Percentage Rate (APR)", `${p.aprMinPct.toFixed(2)}%–${p.aprMaxPct.toFixed(2)}% p.a.`], ["Tenure Range", `${p.tenureMonths[0]}–${p.tenureMonths[1]} months`], ["Processing Fee", p.processingFeeNote], ["Foreclosure / Pre-closure Terms", p.foreclosureNote]];
  const suit = { personal: "Salaried or self-employed borrowers with steady income who want an unsecured loan and can service the instalment from monthly cash flow.", home: "Buyers or builders with a documented income and a property they can offer as security, comfortable with a long, floating-rate commitment.", lap: "Property owners funding a business or large expense who understand that the property is at risk on default.", business: "Small businesses with traceable turnover and GST history.", education: "Students with admissions in hand and a co-applicant willing to share liability.", vehicle: "Buyers with a down payment ready who prefer a loan secured on the vehicle.", gold: "Borrowers comfortable pledging jewellery for short-tenor credit." }[p.type];
  return (
    <Page title={p.name} desc={`${p.name}: verified product terms, APR ranges and eligibility criteria in the RinKram directory.`}>
      <section className="wash pt-32 pb-12 lg:pt-40"><div className="container-x">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink3"><Link to="/products" className="hover:text-v600">Products</Link> / {p.name}</nav>
        <div className="flex items-center gap-5"><Tile name={l.name} size={72} /><div><Eyebrow>{TYPE_LABEL[p.type]} · {l.name}</Eyebrow><h1 className="display mt-3 !text-[clamp(2rem,6vw,3.4rem)]" data-testid="product-name">{p.name}</h1></div></div>
        <div className="mt-4"><Badge tone="ok">Verified Tariff</Badge></div>
      </div></section>
      <Banner />
      <section className="container-x grid gap-12 py-14 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <dl className="divide-y divide-ink/10 border-y border-ink/10">{rows.map(([k, v]) => <div key={k} className="grid gap-1 py-5 sm:grid-cols-[14rem_1fr]"><dt className="text-ink3">{k}</dt><dd className="mono text-[15px]">{v}</dd></div>)}</dl>
          <h2 className="h1 mt-12">Who it may suit</h2><p className="mt-3 text-ink2 leading-relaxed">{suit} This is editorial and cautious, not advice or an eligibility check.</p>
          <Disclaimer className="mt-8" />
        </div>
        <aside className="card-flat h-fit space-y-3 p-6">
          {l.website && <Btn href={l.website} variant="ghost" className="w-full" data-testid="official-site">Official site of {l.short}</Btn>}
          <Btn to={`/demo/personalised-rank?lender=${l.slug}`} className="w-full">Preview in personalised rank demo</Btn>
          <Btn to={`/directory/${l.slug}`} variant="ghost" className="w-full">View lender profile</Btn>
        </aside>
        <div className="lg:col-start-2"><PartnerSearchPanel presetType={p.type} presetLender={l.short} /></div>
      </section>
    </Page>
  );
}

const DESC = { personal: "Unsecured, quick, priced on your profile.", home: "Long-tenor secured loans to buy or build.", lap: "Secured against property you own.", business: "Working capital and term loans for MSMEs.", education: "For tuition and living costs, often with a co-applicant.", vehicle: "Secured against the car or two-wheeler.", gold: "Short-tenor loans against pledged gold." };
export function LoansType() {
  const { type } = useParams();
  if (!TYPE_LABEL[type]) return <NotFound />;
  const list = getProducts({ type }).sort((a, b) => getLender(a.lenderId).publicRank - getLender(b.lenderId).publicRank);
  return (
    <Page title={`${TYPE_LABEL[type]} loans`} desc={`Commercial bank and NBFC ${TYPE_LABEL[type].toLowerCase()} loan products ranked by transparent cost metrics.`}>
      <section className="wash pt-32 pb-12 lg:pt-40"><div className="container-x"><Eyebrow>Loans · {TYPE_LABEL[type]}</Eyebrow><h1 className="display mt-4">{TYPE_LABEL[type]} loans.</h1><p className="mt-4 max-w-xl text-lg text-ink2">{DESC[type]}</p>
        <div className="mt-6 flex flex-wrap gap-2">{Object.entries(TYPE_LABEL).map(([k, l]) => <Link key={k} to={`/loans/${k}`} className={cn("chip chip-btn inline-flex items-center", k === type && "!border-gold !text-v600")}>{l}</Link>)}</div></div></section>
      <Banner />
      <section className="container-x grid gap-8 py-12 lg:grid-cols-[1fr_24rem] lg:items-start"><div className="order-2 lg:order-1"><p className="mb-4 text-ink2">{list.length} institutional products, ranked by all-in borrower APR.</p>
        <div className="grid gap-5 md:grid-cols-2">{list.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
        <div className="mt-10 flex flex-wrap gap-3"><Btn to={`/directory?product=${type}`}>See lenders in the directory</Btn><Btn to="/demo/personalised-rank" variant="ghost">Preview personalised rank</Btn></div>
        <Disclaimer className="mt-8" /></div>
        <div className="order-1 lg:order-2"><PartnerSearchPanel presetType={type} /></div></section>
    </Page>
  );
}
