import React, { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowLeftRight, Banknote, Globe, PiggyBank, TrendingUp } from "lucide-react";
import { Badge, Btn, Disclaimer, Eyebrow, Page, SectionHead } from "@/components/ui/kit";
import { BackBar } from "@/components/ui/BackBar";
import { cn } from "@/lib/fmt";
import { NiceSelect } from "@/components/ui/nice-select";

const TABS = [
  { id: "emi", label: "Loan EMI", icon: Banknote },
  { id: "ecb", label: "ECB 2026 Headroom", icon: Globe },
  { id: "fdi", label: "FDI Equity Dilution", icon: TrendingUp },
  { id: "fx", label: "FX Converter", icon: ArrowLeftRight },
  { id: "investment", label: "FD & SIP Returns", icon: PiggyBank },
];

const FX_RATES_TO_INR = {
  INR: 1,
  USD: 84.5,
  EUR: 91.2,
  GBP: 107.4,
  AED: 23.0,
  SGD: 63.1,
  HKD: 10.85,
  MYR: 19.1,
  CHF: 95.8,
  JPY: 0.56,
};

const fmtINR = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;

export function Calculators() {
  const [sp, setSp] = useSearchParams();
  const activeTab = TABS.some((t) => t.id === sp.get("tab")) ? sp.get("tab") : "emi";
  const setTab = (id) => {
    const n = new URLSearchParams(sp);
    n.set("tab", id);
    setSp(n, { replace: true });
  };

  // 1. EMI State
  const [emiAmt, setEmiAmt] = useState(1000000);
  const [emiApr, setEmiApr] = useState(10.5);
  const [emiMos, setEmiMos] = useState(48);
  const emiResult = useMemo(() => {
    const r = emiApr / 1200;
    const f = Math.pow(1 + r, emiMos);
    const emi = r === 0 ? emiAmt / emiMos : (emiAmt * r * f) / (f - 1);
    const total = emi * emiMos;
    return { emi, total, interest: total - emiAmt };
  }, [emiAmt, emiApr, emiMos]);

  // 2. ECB State (2026 RBI Dual Limit: Higher of $1B or 300% Net Worth)
  const [ecbNetWorthCr, setEcbNetWorthCr] = useState(250);
  const [ecbExistingDebtCr, setEcbExistingDebtCr] = useState(120);
  const [ecbSofr, setEcbSofr] = useState(4.5);
  const [ecbSpread, setEcbSpread] = useState(2.2);
  const [ecbHedge, setEcbHedge] = useState(3.2);
  const ecbResult = useMemo(() => {
    const maxByNetWorthCr = ecbNetWorthCr * 3;
    const headroomCr = Math.max(0, maxByNetWorthCr - ecbExistingDebtCr);
    const headroomUsdM = (headroomCr * 10) / 84.5;
    const allInFcy = ecbSofr + ecbSpread;
    const hedgedInr = allInFcy + ecbHedge;
    return { maxByNetWorthCr, headroomCr, headroomUsdM, allInFcy, hedgedInr };
  }, [ecbNetWorthCr, ecbExistingDebtCr, ecbSofr, ecbSpread, ecbHedge]);

  // 3. FDI State
  const [fdiPreCr, setFdiPreCr] = useState(40);
  const [fdiRaiseCr, setFdiRaiseCr] = useState(10);
  const [fdiInst, setFdiInst] = useState("CCPS");
  const fdiResult = useMemo(() => {
    const post = fdiPreCr + fdiRaiseCr;
    const invPct = post > 0 ? (fdiRaiseCr / post) * 100 : 0;
    const founderPct = 100 - invPct;
    return { post, invPct, founderPct };
  }, [fdiPreCr, fdiRaiseCr]);

  // 4. FX State
  const [fxAmount, setFxAmount] = useState(100000);
  const [fxFrom, setFxFrom] = useState("USD");
  const [fxTo, setFxTo] = useState("INR");
  const fxConverted = useMemo(() => {
    const inInr = fxAmount * (FX_RATES_TO_INR[fxFrom] || 1);
    return inInr / (FX_RATES_TO_INR[fxTo] || 1);
  }, [fxAmount, fxFrom, fxTo]);

  // 5. FD & SIP State
  const [sipMonthly, setSipMonthly] = useState(25000);
  const [sipYears, setSipYears] = useState(10);
  const [sipRate, setSipRate] = useState(12);
  const sipResult = useMemo(() => {
    const n = sipYears * 12;
    const i = sipRate / 1200;
    const fv = i === 0 ? sipMonthly * n : sipMonthly * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
    const invested = sipMonthly * n;
    return { fv, invested, gain: fv - invested };
  }, [sipMonthly, sipYears, sipRate]);

  return (
    <Page title="Financial, ECB & FX Calculators" desc="Interactive EMI, 2026 RBI ECB headroom, FDI equity dilution, multi-currency FX, and SIP/FD calculators.">
      <section className="wash animate-wash pt-36 pb-12 lg:pt-44">
        <div className="container-x">
          <BackBar fallback="/" label="Back to Home" />
          <Eyebrow>Interactive Tools · Live Modeling</Eyebrow>
          <h1 className="display mt-4 max-w-4xl font-serif font-medium">
            Plan Smart with <span className="italic text-[#0066FF]">Live Calculators.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-ink2">
            Model domestic loan EMIs, 2026 RBI ECB net-worth borrowing headroom, FDI equity dilution, and multi-currency conversions.
          </p>
          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Calculator tabs">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t.id)}
                  data-testid={`calc-tab-${t.id}`}
                  className={cn("chip chip-btn gap-2", active && "!border-[#0066FF] !bg-[#0066FF] !text-white")}
                >
                  <Icon size={15} />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-x py-12">
        {activeTab === "emi" && (
          <div className="grid gap-8 lg:grid-cols-2" data-testid="calc-panel-emi">
            <div className="card-flat space-y-5 p-6">
              <h2 className="font-display text-2xl font-semibold">Loan EMI Inputs</h2>
              <div>
                <label className="label flex justify-between"><span>Loan Amount</span><span className="mono text-[#0066FF]">{fmtINR(emiAmt)}</span></label>
                <input type="range" min={100000} max={20000000} step={50000} value={emiAmt} onChange={(e) => setEmiAmt(+e.target.value)} className="w-full accent-[#0066FF]" />
              </div>
              <div>
                <label className="label flex justify-between"><span>Interest Rate (APR %)</span><span className="mono text-[#0066FF]">{emiApr}%</span></label>
                <input type="range" min={7} max={24} step={0.25} value={emiApr} onChange={(e) => setEmiApr(+e.target.value)} className="w-full accent-[#0066FF]" />
              </div>
              <div>
                <label className="label flex justify-between"><span>Tenure (Months)</span><span className="mono text-[#0066FF]">{emiMos} mos</span></label>
                <input type="range" min={6} max={240} step={6} value={emiMos} onChange={(e) => setEmiMos(+e.target.value)} className="w-full accent-[#0066FF]" />
              </div>
            </div>
            <div className="card-lux flex flex-col justify-between bg-[#F9F2FF]/50 p-7">
              <div>
                <p className="eyebrow">Monthly EMI</p>
                <p className="mono mt-2 text-5xl font-semibold text-[#0066FF]" data-testid="emi-output">{fmtINR(emiResult.emi)}</p>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-white p-4"><p className="text-xs text-ink3">Total Interest</p><p className="mono mt-1 text-lg font-semibold">{fmtINR(emiResult.interest)}</p></div>
                  <div className="rounded-xl bg-white p-4"><p className="text-xs text-ink3">Total Payable</p><p className="mono mt-1 text-lg font-semibold">{fmtINR(emiResult.total)}</p></div>
                </div>
              </div>
              <Btn to="/directory" className="mt-6 w-fit">Compare Lenders for This Loan</Btn>
            </div>
          </div>
        )}

        {activeTab === "ecb" && (
          <div className="grid gap-8 lg:grid-cols-2" data-testid="calc-panel-ecb">
            <div className="card-flat space-y-5 p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-semibold">2026 RBI ECB Headroom &amp; Cost</h2>
                <Badge tone="ok">Feb 2026 Rules</Badge>
              </div>
              <div>
                <label className="label flex justify-between"><span>Audited Net Worth (₹ Cr)</span><span className="mono text-[#0066FF]">₹{ecbNetWorthCr} Cr</span></label>
                <input type="range" min={10} max={5000} step={10} value={ecbNetWorthCr} onChange={(e) => setEcbNetWorthCr(+e.target.value)} className="w-full accent-[#0066FF]" />
              </div>
              <div>
                <label className="label flex justify-between"><span>Existing Domestic + External Debt (₹ Cr)</span><span className="mono text-[#0066FF]">₹{ecbExistingDebtCr} Cr</span></label>
                <input type="range" min={0} max={5000} step={10} value={ecbExistingDebtCr} onChange={(e) => setEcbExistingDebtCr(+e.target.value)} className="w-full accent-[#0066FF]" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div><label className="label text-xs">SOFR %</label><input type="number" step="0.1" value={ecbSofr} onChange={(e) => setEcbSofr(+e.target.value)} className="input !min-h-[42px]" /></div>
                <div><label className="label text-xs">Spread %</label><input type="number" step="0.1" value={ecbSpread} onChange={(e) => setEcbSpread(+e.target.value)} className="input !min-h-[42px]" /></div>
                <div><label className="label text-xs">FX Hedge %</label><input type="number" step="0.1" value={ecbHedge} onChange={(e) => setEcbHedge(+e.target.value)} className="input !min-h-[42px]" /></div>
              </div>
            </div>
            <div className="card-lux flex flex-col justify-between bg-[#F4FBF6]/70 p-7">
              <div>
                <p className="eyebrow">300% Net Worth Borrowing Headroom</p>
                <p className="mono mt-2 text-4xl font-semibold text-[#0E471E]">₹{ecbResult.headroomCr.toLocaleString("en-IN")} Cr <span className="text-lg text-ink2">(~${ecbResult.headroomUsdM.toFixed(1)}M)</span></p>
                <p className="mt-2 text-xs text-ink2">2026 Automatic cap: higher of USD 1B outstanding ECB or 300% of Net Worth (₹{ecbResult.maxByNetWorthCr} Cr).</p>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-white p-4"><p className="text-xs text-ink3">FCY All-in-Cost</p><p className="mono mt-1 text-xl font-semibold text-[#0066FF]">{ecbResult.allInFcy.toFixed(2)}%</p></div>
                  <div className="rounded-xl bg-white p-4"><p className="text-xs text-ink3">Hedged INR Equivalent</p><p className="mono mt-1 text-xl font-semibold text-[#0066FF]">{ecbResult.hedgedInr.toFixed(2)}%</p></div>
                </div>
              </div>
              <Btn to="/ecb" className="mt-6 w-fit">Explore Offshore ECB Hubs</Btn>
            </div>
          </div>
        )}

        {activeTab === "fdi" && (
          <div className="grid gap-8 lg:grid-cols-2" data-testid="calc-panel-fdi">
            <div className="card-flat space-y-5 p-6">
              <h2 className="font-display text-2xl font-semibold">FDI Equity Dilution &amp; Valuation</h2>
              <div>
                <label className="label flex justify-between"><span>Pre-Money Valuation (₹ Cr)</span><span className="mono text-[#0066FF]">₹{fdiPreCr} Cr</span></label>
                <input type="range" min={1} max={500} step={1} value={fdiPreCr} onChange={(e) => setFdiPreCr(+e.target.value)} className="w-full accent-[#0066FF]" />
              </div>
              <div>
                <label className="label flex justify-between"><span>Foreign Equity Raise (₹ Cr)</span><span className="mono text-[#0066FF]">₹{fdiRaiseCr} Cr</span></label>
                <input type="range" min={1} max={250} step={1} value={fdiRaiseCr} onChange={(e) => setFdiRaiseCr(+e.target.value)} className="w-full accent-[#0066FF]" />
              </div>
              <div>
                <label className="label">FDI Equity Instrument</label>
                <div className="flex flex-wrap gap-2">
                  {["Ordinary Shares", "CCPS", "CCD"].map((ins) => (
                    <button key={ins} type="button" onClick={() => setFdiInst(ins)} aria-pressed={fdiInst === ins} className="chip chip-btn">{ins}</button>
                  ))}
                </div>
              </div>
            </div>
            <div className="card-lux flex flex-col justify-between bg-[#F2F7FF] p-7">
              <div>
                <p className="eyebrow">Post-Money Valuation ({fdiInst})</p>
                <p className="mono mt-2 text-5xl font-semibold text-[#0066FF]">₹{fdiResult.post} Cr</p>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-white p-4"><p className="text-xs text-ink3">Foreign Investor Stake</p><p className="mono mt-1 text-2xl font-semibold">{fdiResult.invPct.toFixed(1)}%</p></div>
                  <div className="rounded-xl bg-white p-4"><p className="text-xs text-ink3">Existing / Founder Stake</p><p className="mono mt-1 text-2xl font-semibold">{fdiResult.founderPct.toFixed(1)}%</p></div>
                </div>
                <p className="mt-4 text-xs text-ink2">Remember: File Form FC-GPR on RBI FIRMS within 30 days of allotment with CA/Merchant Banker valuation.</p>
              </div>
              <Btn to="/fdi" className="mt-6 w-fit">View FDI Routes &amp; Sectoral Caps</Btn>
            </div>
          </div>
        )}

        {activeTab === "fx" && (
          <div className="grid gap-8 lg:grid-cols-2" data-testid="calc-panel-fx">
            <div className="card-flat space-y-5 p-6">
              <h2 className="font-display text-2xl font-semibold">Multi-Currency FX Converter</h2>
              <div>
                <label className="label">Amount</label>
                <input type="number" value={fxAmount} onChange={(e) => setFxAmount(+e.target.value || 0)} className="input mono" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">From</label>
                  <NiceSelect value={fxFrom} onChange={(e) => setFxFrom(e.target.value)} className="input">
                    {Object.keys(FX_RATES_TO_INR).map((c) => <option key={c} value={c}>{c}</option>)}
                  </NiceSelect>
                </div>
                <div>
                  <label className="label">To</label>
                  <NiceSelect value={fxTo} onChange={(e) => setFxTo(e.target.value)} className="input">
                    {Object.keys(FX_RATES_TO_INR).map((c) => <option key={c} value={c}>{c}</option>)}
                  </NiceSelect>
                </div>
              </div>
            </div>
            <div className="card-lux flex flex-col justify-between bg-[#F2F7FF] p-7">
              <div>
                <p className="eyebrow">Indicative Market Conversion</p>
                <p className="mono mt-2 text-4xl font-semibold text-[#0066FF]">
                  {fxConverted.toLocaleString("en-US", { maximumFractionDigits: 2 })} {fxTo}
                </p>
                <p className="mt-3 text-sm text-ink2">
                  1 {fxFrom} ≈ {((FX_RATES_TO_INR[fxFrom] || 1) / (FX_RATES_TO_INR[fxTo] || 1)).toFixed(4)} {fxTo} (indicative reference rate).
                </p>
              </div>
              <Btn to="/instruments/fx" variant="ghost" className="mt-6 w-fit">Explore FX &amp; Hedging Instruments</Btn>
            </div>
          </div>
        )}

        {activeTab === "investment" && (
          <div className="grid gap-8 lg:grid-cols-2" data-testid="calc-panel-investment">
            <div className="card-flat space-y-5 p-6">
              <h2 className="font-display text-2xl font-semibold">SIP &amp; Wealth Projection</h2>
              <div>
                <label className="label flex justify-between"><span>Monthly Investment</span><span className="mono text-[#0066FF]">{fmtINR(sipMonthly)}</span></label>
                <input type="range" min={1000} max={500000} step={1000} value={sipMonthly} onChange={(e) => setSipMonthly(+e.target.value)} className="w-full accent-[#0066FF]" />
              </div>
              <div>
                <label className="label flex justify-between"><span>Duration (Years)</span><span className="mono text-[#0066FF]">{sipYears} yrs</span></label>
                <input type="range" min={1} max={30} step={1} value={sipYears} onChange={(e) => setSipYears(+e.target.value)} className="w-full accent-[#0066FF]" />
              </div>
              <div>
                <label className="label flex justify-between"><span>Expected Annual Return (%)</span><span className="mono text-[#0066FF]">{sipRate}%</span></label>
                <input type="range" min={5} max={20} step={0.5} value={sipRate} onChange={(e) => setSipRate(+e.target.value)} className="w-full accent-[#0066FF]" />
              </div>
            </div>
            <div className="card-lux flex flex-col justify-between bg-[#F4FBF6]/70 p-7">
              <div>
                <p className="eyebrow">Estimated Corpus</p>
                <p className="mono mt-2 text-5xl font-semibold text-[#0E471E]">{fmtINR(sipResult.fv)}</p>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-white p-4"><p className="text-xs text-ink3">Invested</p><p className="mono mt-1 text-lg font-semibold">{fmtINR(sipResult.invested)}</p></div>
                  <div className="rounded-xl bg-white p-4"><p className="text-xs text-ink3">Estimated Gain</p><p className="mono mt-1 text-lg font-semibold text-[#0E471E]">{fmtINR(sipResult.gain)}</p></div>
                </div>
              </div>
              <Btn to="/instruments/funds" className="mt-6 w-fit">Explore Investment Funds</Btn>
            </div>
          </div>
        )}
        <Disclaimer className="mt-10" />
      </section>
    </Page>
  );
}
