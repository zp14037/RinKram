import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, Globe, ShieldAlert } from "lucide-react";
import { Badge, Btn, Disclaimer, Eyebrow, Page, Reveal, SectionHead } from "@/components/ui/kit";
import { BackBar } from "@/components/ui/BackBar";
import { getInstrument, getInstruments, TYPE_LABEL } from "@/services";
import { NotFound } from "@/pages/Info";
import { cn } from "@/lib/fmt";

const EDU = "This is education, not an offer. RinKram is not a broker, adviser or issuer of any instrument on this page.";

const GLOBAL_13_CATEGORIES = [
  { id: "cash-money-market", name: "1. Cash & Money Market", items: ["Cash / Currency", "Bank Deposits", "Current & Savings Accounts", "Fixed Deposit (FD)", "Recurring Deposit (RD)", "Certificate of Deposit (CD)", "Treasury Bills (T-Bills)", "Commercial Paper (CP)", "Repo & Reverse Repo", "Overnight / Call Money", "Banker's Acceptance"] },
  { id: "bonds", name: "2. Debt Instruments", items: ["Sovereign & Treasury Bonds", "Corporate & Municipal Bonds", "Debentures & Notes", "Zero-Coupon / Floating-Rate Bonds", "Convertible & Perpetual Bonds", "Green, Social & Sustainability Bonds", "Inflation-Linked & Covered Bonds", "Foreign Currency Bonds & Eurobonds"] },
  { id: "equity", name: "3. Equity Instruments", items: ["Common / Ordinary Shares", "Preference Shares & Preferred Stock", "Voting & Non-Voting Shares", "Listed & Unlisted Shares", "Private Equity Shares", "ADR & GDR Depositary Receipts", "ESOPs, Rights Shares & Warrants"] },
  { id: "funds", name: "4. Investment Funds", items: ["Mutual Funds (Equity, Debt, Hybrid)", "Index Funds & ETFs", "Money Market Funds", "Hedge Funds", "Private Equity & VC Funds", "REITs & InvITs", "Alternative Investment Funds (AIFs)", "Fund of Funds (FoF)"] },
  { id: "gold-loans", name: "5. Loan & Credit", items: ["Personal, Home & Auto Loans", "Business & Corporate Loans", "Syndicated & Term Loans", "Secured & Unsecured Loans", "Revolving Credit & Overdrafts", "Bridge Loans & Mezzanine", "P2P & Microfinance", "Trade Finance, Export & Import Credit"] },
  { id: "derivatives", name: "6. Derivative Instruments", items: ["Put, American & European Options", "Index, Stock, Currency & Commodity Options", "Interest Rate & Currency Swaps", "Cross-Currency & Equity Swaps", "Credit Default Swaps (CDS)", "Caps, Floors, Collars & Swaptions", "Total Return, Variance & Weather Swaps"] },
  { id: "fx", name: "7. Foreign Exchange (FX)", items: ["Spot FX & FX Forwards", "FX Futures & FX Options", "Currency & Cross-Currency Swaps", "Non-Deliverable Forwards (NDF)", "Foreign Currency Deposits & Bonds", "Multi-Currency Accounts", "Currency-Linked Notes"] },
  { id: "commodities", name: "8. Commodities & Metals", items: ["Physical Commodities", "Gold & Silver", "Platinum & Palladium", "Crude Oil & Natural Gas", "Copper & Aluminium", "Wheat, Rice, Corn, Coffee & Cotton"] },
  { id: "insurance", name: "9. Insurance & Pension", items: ["Life, Term & Endowment Policies", "ULIPs & Annuities", "Pension & Retirement Funds", "Provident Fund Claims", "Defined Benefit / Contribution", "Insurance Reserves & Reinsurance", "Catastrophe Bonds"] },
  { id: "structured", name: "10. Structured & Securitized", note: "High market value — requires careful structuring", items: ["Asset-Backed Securities (ABS)", "MBS, RMBS & CMBS", "CDO, CLO & CMO", "Structured Notes", "Principal-Protected & Equity-Linked Notes", "Credit-Linked & Reverse Convertible Notes", "Structured Deposits & Synthetic Securities"] },
  { id: "trade-finance", name: "11. Trade Finance & Receivables", items: ["Letter of Credit (LC)", "Standby Letter of Credit (SBLC)", "Bank & Performance Guarantee", "Financial Guarantee & Bill of Exchange", "Promissory Note & Trade Credit", "Accounts Receivable & Payable", "Invoice Financing & Factoring", "Forfaiting & Supply Chain Finance", "Documentary Collection & Securitization"] },
  { id: "digital-blockchain", name: "12. Digital & Blockchain", note: "Restricted in India (FIU-IND/30% tax); regulated in Dubai (VARA) & SG (MAS)", items: ["Cryptocurrencies (Bitcoin, Ether)", "Stablecoins & CBDC", "Tokenized Securities, Bonds & Equity", "Tokenized Real Estate", "Digital Asset Funds", "Crypto-Linked Derivatives", "DeFi Lending Claims & LP Tokens", "Non-Fungible Tokens (NFTs)"] },
  { id: "islamic-finance", name: "13. Islamic Finance", note: "Shariah-compliant structures", items: ["Sukuk", "Murabaha", "Mudarabah", "Musharakah", "Ijarah", "Salam & Istisna", "Qard Hasan", "Wakala & Takaful", "Islamic Trade Finance & Funds"] },
];

const FINANCING_MATRIX = [
  ["Pension Funds", "Limited / Regulated", "Generally not directly available for financing", "/instruments/insurance"],
  ["Accounts Receivable", "Yes", "Invoice Financing / Bill Discounting", "/instruments/invoice-discounting-treds"],
  ["Trade Receivables", "Yes", "Factoring / Receivables Financing", "/instruments/trade-finance"],
  ["Inventory / Stock", "Yes", "Working Capital Finance / Inventory Financing", "/instruments/trade-finance"],
  ["Letter of Credit (LC)", "Yes", "Trade Finance / LC-backed Credit Facility", "/instruments/trade-finance"],
  ["Bank Guarantee (BG)", "Yes", "Guarantee-backed Credit Facility", "/instruments/trade-finance"],
  ["Commodities", "Yes (subject to eligibility)", "Commodity-backed Collateral Financing", "/instruments/commodities"],
  ["Private Company Shares", "Limited", "Share Pledge / Structured Lending", "/instruments/equity"],
  ["Crypto Assets", "Jurisdiction-dependent", "Not accepted by many banks; select global hubs only", "/instruments/digital-blockchain"],
  ["Futures / Options", "Limited", "Margin Financing / Trading Facility", "/instruments/derivatives"],
  ["Structured Notes", "In certain cases", "Collateral-backed Lending", "/instruments/structured"],
];

const CLASSIFICATION_BASIS = [
  ["Nature", "Debt, Equity, Derivative"],
  ["Maturity", "Short-term, Long-term"],
  ["Trading Mechanism", "Exchange-Traded, Over-the-Counter (OTC)"],
  ["Return Structure", "Interest, Dividend, Capital Gain"],
  ["Risk Profile", "Low-risk, High-risk"],
  ["Liquidity", "Liquid, Illiquid"],
  ["Ownership Structure", "Ownership-based, Debt-based"],
  ["Underlying Asset", "Currency, Interest Rate, Equity, Commodity, Credit"],
  ["Purpose", "Investment, Financing, Hedging, Speculation"],
];

export function Instruments() {
  const [basis, setBasis] = useState("All");
  return (
    <Page title="Financial instruments" desc="13 global financial instrument categories, financing availability matrix, and explainers.">
      <section className="bg-gradient-to-r from-[#0F172A] to-[#1D4ED8] pt-36 pb-14 text-white lg:pt-40">
        <div className="container-x">
          <BackBar fallback="/" label="Back to Home" />
          <p className="mt-2 text-xs font-bold uppercase tracking-wider text-[#93C5FD]">
            Financial Instruments · 13 Global Categories
          </p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl font-medium leading-[1.12] text-white sm:text-[54px]">
            Understand the instrument first.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">
            Plain-language explainers, global categories, and bank financing eligibility. {EDU}
          </p>
        </div>
      </section>

      <section className="container-x py-12">
        <SectionHead eyebrow="Core Explainers" title="Deep-dive instrument guides." />
        <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3" data-testid="instrument-list">
          {getInstruments().slice(0, 9).map((i, n) => (
            <Reveal as="li" key={i.slug} delay={(n % 3) * 0.06}>
              <Link to={`/instruments/${i.slug}`} className="card-lux group flex h-full flex-col p-6">
                <p className="mono text-v500">{String(n + 1).padStart(2, "0")}</p>
                <h2 className="mt-3 font-display text-2xl">{i.title}</h2>
                <p className="mt-2 flex-1 text-ink2">{i.summary}</p>
                <span className="mt-5 flex items-center gap-2 text-sm font-semibold text-v500">Read the explainer <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="section bg-navy">
        <div className="container-x">
          <SectionHead eyebrow="Complete Taxonomy" title="All 13 Global Instrument Categories." lead="Click any category card to open its full explainer, use cases, and risk profile." />
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3" data-testid="global-13-grid">
            {GLOBAL_13_CATEGORIES.map((cat) => (
              <Link key={cat.id} to={`/instruments/${cat.id}`} className="card-lux group flex flex-col justify-between p-6">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-ink group-hover:text-[#0066FF]">{cat.name}</h3>
                    <Globe size={16} className="mt-1 shrink-0 text-[#0066FF]" />
                  </div>
                  {cat.note && (
                    <p className="mt-2 flex items-center gap-1.5 rounded-lg bg-[#F9F2FF] px-2.5 py-1 text-xs font-medium text-[#1B1DC7]">
                      <ShieldAlert size={13} className="shrink-0" /> {cat.note}
                    </p>
                  )}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {cat.items.map((item) => (
                      <span key={item} className="rounded-full bg-[#F7F8FA] px-2.5 py-0.5 text-xs text-ink2">{item}</span>
                    ))}
                  </div>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0066FF]">
                  Read full guide <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-14 lg:grid-cols-2">
        <div>
          <SectionHead eyebrow="Bank Financing Availability" title="Which instruments can be financed?" />
          <div className="mt-6 overflow-x-auto rounded-2xl border border-ink/10 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F2F7FF] text-xs uppercase text-ink3">
                <tr><th className="p-3.5">Instrument</th><th className="p-3.5">Financing</th><th className="p-3.5">Method / Remarks</th></tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {FINANCING_MATRIX.map(([inst, avail, method, to]) => (
                  <tr key={inst} className="hover:bg-[#F7F8FA]">
                    <td className="p-3.5 font-semibold text-[#0066FF]"><Link to={to} className="hover:underline">{inst}</Link></td>
                    <td className="p-3.5"><Badge tone={avail === "Yes" ? "ok" : "warn"}>{avail}</Badge></td>
                    <td className="p-3.5 text-ink2">{method}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <SectionHead eyebrow="Classification Framework" title="9 ways institutions classify instruments." />
          <div className="mt-4 flex flex-wrap gap-1.5">
            {["All", ...CLASSIFICATION_BASIS.map(([b]) => b)].map((b) => (
              <button key={b} type="button" onClick={() => setBasis(b)} aria-pressed={basis === b} className={cn("chip chip-btn text-xs")}>
                {b}
              </button>
            ))}
          </div>
          <div className="mt-5 space-y-2.5">
            {CLASSIFICATION_BASIS.filter(([b]) => basis === "All" || basis === b).map(([b, cats]) => (
              <div key={b} className="card-flat flex items-center justify-between gap-4 p-4">
                <span className="font-semibold text-ink">{b}</span>
                <span className="text-right text-sm text-[#0066FF]">{cats}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container-x pb-14"><Disclaimer /></div>
    </Page>
  );
}

export function InstrumentDetail() {
  const { slug } = useParams();
  const i = getInstrument(slug);
  if (!i) return <NotFound />;
  const sec = (t, b) => <Reveal className="border-t border-ink/10 py-8"><h2 className="font-display text-2xl">{t}</h2>{b}</Reveal>;
  return (
    <Page title={i.title} desc={`${i.title}: an educational explainer with risks. Not an offer.`}>
      <section className="wash pt-36 pb-12 lg:pt-44">
        <div className="container-x">
          <BackBar fallback="/instruments" label="Back to Instruments" />
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-ink3"><Link to="/instruments" className="hover:text-v600">Instruments</Link> / {i.title}</nav>
          <Eyebrow>Explainer · education only</Eyebrow>
          <h1 className="display mt-4 max-w-4xl font-serif font-medium" data-testid="instrument-title">{i.title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-ink2">{i.summary}</p>
        </div>
      </section>
      <section className="container-x grid gap-12 py-12 lg:grid-cols-[1.6fr_1fr]">
        <div>
          {sec("What it is", <p className="mt-3 leading-relaxed text-ink2">{i.what}</p>)}
          {sec("Who typically uses it", <p className="mt-3 leading-relaxed text-ink2">{i.who}</p>)}
          {sec("How it differs from a vanilla personal loan", <p className="mt-3 leading-relaxed text-ink2">{i.differs}</p>)}
          {sec("Main risks", <ul className="mt-3 space-y-2 text-ink2">{i.risks.map((r) => <li key={r} className="flex gap-3"><span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-warn" />{r}</li>)}</ul>)}
          <p className="rounded-xl border border-warn/30 bg-warn/5 p-4 text-sm text-warn">{EDU}</p>
        </div>
        <aside className="card-flat h-fit p-6">
          <p className="eyebrow">Look at lenders who issue it</p>
          <div className="mt-4 flex flex-wrap gap-2">{i.relatedProductTypes.map((t) => <Btn key={t} to={`/directory?product=${t}`} variant="ghost" size="sm">{TYPE_LABEL[t]} lenders</Btn>)}</div>
          <Btn to="/instruments" variant="ghost" size="sm" className="mt-4">All instruments</Btn>
        </aside>
      </section>
    </Page>
  );
}
