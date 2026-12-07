import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bike,
  Building2,
  Calculator,
  Car,
  CheckCircle2,
  Clock,
  Layers,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { CountryCodeBadge } from "@/components/ui/CountryCode";
import { NerdMatchBanner } from "@/components/ui/NerdSuggestWidget";
import {
  LEASING_BANKS,
  LEASING_HOW_IT_WORKS,
  LEASING_OEMS,
  LEASING_REGIONS,
  LEASING_SPECIALISTS,
} from "@/data/vehicleLeasing";

export function VehicleLeasing() {
  const [region, setRegion] = useState("all");
  const [vehicleType, setVehicleType] = useState("all"); // 'all' | 'cars' | 'bikes'
  const [activeMode, setActiveMode] = useState("lease");

  // Simple interactive Lease vs Loan estimator (2–5 years)
  const [vehiclePriceLakh, setVehiclePriceLakh] = useState(15); // ₹15 Lakh default
  const [tenureYears, setTenureYears] = useState(3); // 2–5 years

  const estimator = useMemo(() => {
    const price = vehiclePriceLakh * 100000;
    const months = tenureYears * 12;
    // Lease: pays depreciation (~45% over 3 yrs, scaled by tenure) + ~8.5% finance charge on avg value
    const depRate = Math.min(0.65, 0.2 + tenureYears * 0.09);
    const residualValue = price * (1 - depRate);
    const depreciationCost = price - residualValue;
    const monthlyLease = Math.round(
      depreciationCost / months + ((price + residualValue) / 2) * (0.088 / 12)
    );
    // Traditional Bank Loan (85% LTV, 9.2% APR)
    const principal = price * 0.85;
    const r = 0.092 / 12;
    const monthlyLoan = Math.round(
      (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1)
    );
    const monthlySavings = Math.max(0, monthlyLoan - monthlyLease);

    return {
      monthlyLease,
      monthlyLoan,
      monthlySavings,
      residualValue: Math.round(residualValue),
    };
  }, [vehiclePriceLakh, tenureYears]);

  const filteredBanks = useMemo(() => {
    return LEASING_BANKS.filter((b) => {
      const regionMatch = region === "all" || b.region === region;
      const typeMatch = vehicleType === "all" || b.vehicles.includes(vehicleType);
      return regionMatch && typeMatch;
    });
  }, [region, vehicleType]);

  const filteredOems = useMemo(() => {
    return LEASING_OEMS.filter((o) => {
      const regionMatch = region === "all" || o.region === region;
      const typeMatch = vehicleType === "all" || o.vehicleType === vehicleType;
      return regionMatch && typeMatch;
    });
  }, [region, vehicleType]);

  const filteredSpecialists = useMemo(() => {
    if (vehicleType === "bikes") {
      return [];
    }
    return LEASING_SPECIALISTS.filter(
      (s) => region === "all" || s.region === region
    );
  }, [region, vehicleType]);

  const formatINR = (val) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(val);

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-16">
      {/* HERO */}
      <section
        className="text-white pt-28 pb-14 border-b border-slate-800"
        style={{
          background:
            "linear-gradient(135deg, #0F172A 0%, #1E293B 55%, #1D4ED8 100%)",
        }}
      >
        <div className="container-x">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-200 mb-3">
            <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15">
              Cars &amp; Two-Wheelers
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15">
              2–5 Year Lease · Subscription · Local Finance
            </span>
            <span className="px-2.5 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-100">
              Pure Marketplace Directory
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold tracking-tight max-w-3xl leading-tight">
            Vehicle Leasing, Subscriptions &amp; Local Auto Finance
          </h1>
          <p className="mt-4 text-slate-200 text-base md:text-lg max-w-3xl leading-relaxed">
            Compare 2 to 5 year depreciation-based car &amp; bike leases, zero-down-payment OEM
            subscriptions, and local bank or NBFC financing across India, Singapore, Europe,
            and North America. RinKram is a transparent marketplace — we connect you with
            lenders, leasing firms, and CA/CPA advisors without issuing loans directly.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/loans/vehicle"
              className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
            >
              Compare Auto Loan Rates <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/experts"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-sm font-semibold text-white transition"
            >
              <Users className="w-4 h-4 text-blue-300" />
              Consult a CA / Tax Advisor
            </Link>
          </div>
        </div>
      </section>

      {/* HOW VEHICLE LEASING WORKS (2 TO 5 YEARS) */}
      <section className="container-x mt-10">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 mb-1.5">
                <Clock className="w-3.5 h-3.5" /> System: How It Works
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                2–5 Year Lease vs. Subscription vs. Local Bank Finance
              </h2>
              <p className="text-slate-600 mt-1.5 max-w-2xl text-sm md:text-base">
                Instead of paying the full price to own a depreciating asset, leasing acts like a
                long-term rental (2 to 5 years) where your monthly fee covers depreciation and
                interest — return the vehicle at term-end and skip the resale hassle.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {LEASING_HOW_IT_WORKS.map((item) => {
              const isSelected = activeMode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveMode(item.id)}
                  className={`text-left rounded-xl p-5 border transition-[background-color,border-color,box-shadow] flex flex-col justify-between ${
                    isSelected
                      ? "border-blue-600 bg-blue-50/40 ring-2 ring-blue-600/15"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                    <p className="text-xs font-medium text-blue-700 mt-0.5">{item.subtitle}</p>
                    <p className="text-sm text-slate-600 mt-3 leading-relaxed">{item.summary}</p>
                    <ul className="mt-4 space-y-2">
                      {item.highlights.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500">
                    <span className="font-semibold text-slate-700">Best for:</span> {item.idealFor}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive 2-5 Year Lease vs Bank Loan Estimator */}
          <div className="mt-7 rounded-xl bg-slate-900 text-white p-5 md:p-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-2 text-blue-300 text-xs font-bold uppercase tracking-wider">
                  <Calculator className="w-4 h-4" />
                  Indicative Monthly Outflow: Lease (Depreciation) vs. Bank EMI
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between text-xs text-slate-300 mb-1.5">
                      <span>On-Road Vehicle Price</span>
                      <span className="font-bold text-white">INR {vehiclePriceLakh} Lakh</span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={60}
                      step={1}
                      value={vehiclePriceLakh}
                      onChange={(e) => setVehiclePriceLakh(Number(e.target.value))}
                      className="w-full accent-blue-500 cursor-pointer"
                    />
                    <div className="flex justify-between text-[11px] text-slate-400 mt-0.5">
                      <span>INR 2L (Bikes)</span>
                      <span>INR 60L (Luxury)</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-slate-300 mb-1.5">
                      <span>Lease / Loan Tenure</span>
                      <span className="font-bold text-white">
                        {tenureYears} Years ({tenureYears * 12} mo)
                      </span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={5}
                      step={1}
                      value={tenureYears}
                      onChange={(e) => setTenureYears(Number(e.target.value))}
                      className="w-full accent-blue-500 cursor-pointer"
                    />
                    <div className="flex justify-between text-[11px] text-slate-400 mt-0.5">
                      <span>2 Years</span>
                      <span>5 Years</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 lg:w-[460px] shrink-0">
                <div className="rounded-lg bg-white/10 border border-white/15 p-3.5">
                  <div className="text-[11px] text-blue-200 font-medium">Est. Monthly Lease</div>
                  <div className="text-lg md:text-xl font-bold mt-1">
                    {formatINR(estimator.monthlyLease)}
                  </div>
                  <div className="text-[10px] text-slate-300 mt-0.5">Depreciation + interest</div>
                </div>
                <div className="rounded-lg bg-white/5 border border-white/10 p-3.5">
                  <div className="text-[11px] text-slate-300 font-medium">Traditional Bank EMI</div>
                  <div className="text-lg md:text-xl font-bold mt-1">
                    {formatINR(estimator.monthlyLoan)}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">85% LTV @ 9.2% APR</div>
                </div>
                <div className="rounded-lg bg-blue-600/30 border border-blue-400/40 p-3.5">
                  <div className="text-[11px] text-blue-100 font-medium">Monthly Cash Saved</div>
                  <div className="text-lg md:text-xl font-bold text-blue-200 mt-1">
                    {formatINR(estimator.monthlySavings)}
                  </div>
                  <div className="text-[10px] text-blue-100/80 mt-0.5">
                    Return at yr {tenureYears}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FILTER BAR */}
      <section className="container-x mt-8">
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
          {/* Region Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {LEASING_REGIONS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRegion(r.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                  region === r.id
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          {/* Vehicle Type Filter (Cars vs Bikes) */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setVehicleType("all")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                vehicleType === "all"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <Layers className="w-3.5 h-3.5" /> All Vehicles
            </button>
            <button
              type="button"
              onClick={() => setVehicleType("cars")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                vehicleType === "cars"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <Car className="w-3.5 h-3.5" /> Cars
            </button>
            <button
              type="button"
              onClick={() => setVehicleType("bikes")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                vehicleType === "bikes"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <Bike className="w-3.5 h-3.5" /> Bikes &amp; Two-Wheelers
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 1: CAR & BIKE MANUFACTURERS (OEM CAPTIVES & SUBSCRIPTIONS) */}
      <section className="container-x mt-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-600" />
              Car &amp; Bike Manufacturer Programs (OEM Captives)
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Official subscription and lease arms from Maruti Suzuki, Mahindra, Toyota, Hyundai,
              Kia, MG, Tata, Audi, BMW, Mercedes-Benz, Harley-Davidson &amp; local bike brands.
            </p>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            {filteredOems.length} programs
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredOems.map((oem) => (
            <div
              key={oem.id}
              className="bg-white rounded-xl border border-slate-200 p-5 hover:border-blue-300 hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <CountryCodeBadge code={oem.countryCode} />
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                    {oem.vehicleType === "bikes" ? (
                      <>
                        <Bike className="w-3 h-3 text-blue-600" /> Bikes / 2-Wheelers
                      </>
                    ) : (
                      <>
                        <Car className="w-3 h-3 text-blue-600" /> Passenger Cars
                      </>
                    )}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900">{oem.name}</h3>
                <p className="text-xs font-semibold text-blue-700 mt-0.5">{oem.programName}</p>
                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">{oem.highlights}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">Term: {oem.tenure}</span>
                <Link
                  to="/experts"
                  className="text-blue-600 hover:text-blue-700 font-semibold inline-flex items-center gap-1"
                >
                  Compare with Advisor <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: GLOBAL & INDIA BANKS + LOCAL NBFC FINANCIERS */}
      <section className="container-x mt-10">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-600" />
              Banks &amp; Local Auto/Bike Financiers
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Major banking &amp; NBFC providers across India (SBI, HDFC, ICICI, Kotak, Bajaj Finance),
              Singapore (DBS, UOB, OCBC), Europe (BNP Paribas, Santander, Société Générale), and
              US/Canada (Bank of America, Wells Fargo, Chase, RBC/TD).
            </p>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            {filteredBanks.length} institutions
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredBanks.map((bank) => (
            <div
              key={bank.id}
              className="bg-white rounded-xl border border-slate-200 p-5 hover:border-blue-300 hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <CountryCodeBadge code={bank.countryCode} />
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700">
                    {bank.category}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900">{bank.name}</h3>
                <p className="text-xs font-semibold text-slate-700 mt-0.5">{bank.programs}</p>
                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">{bank.highlights}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">{bank.tenure}</span>
                <div className="flex items-center gap-1.5">
                  {bank.vehicles.includes("cars") && (
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">
                      Cars
                    </span>
                  )}
                  {bank.vehicles.includes("bikes") && (
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">
                      Bikes
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: SPECIALIZED LEASING & MOBILITY FIRMS */}
      {filteredSpecialists.length > 0 && (
        <section className="container-x mt-10">
          <div className="mb-4">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-blue-600" />
              Specialized Leasing &amp; Subscription Platforms
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Dedicated multi-brand leasing companies powering corporate fleets and zero-down-payment
              retail subscriptions.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredSpecialists.map((firm) => (
              <div
                key={firm.id}
                className="bg-white rounded-xl border border-slate-200 p-5 flex items-start gap-4"
              >
                <CountryCodeBadge code={firm.countryCode} />
                <div>
                  <h3 className="text-base font-bold text-slate-900">{firm.name}</h3>
                  <p className="text-xs font-semibold text-blue-700 mt-0.5">{firm.focus}</p>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{firm.highlights}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* GUIDED MATCHER */}
      <section className="container-x mt-8">
        <NerdMatchBanner
          title="Find the right car or bike lease vs. bank loan for you"
          description="Compare 2–5 year depreciation leases, zero-down-payment OEM subscriptions, and local bank/Bajaj finance tailored to your budget."
          defaultGoal="vehicle"
        />
      </section>

      {/* MARKETPLACE CTA: CA/CPA & DEAL ROOM CHAT */}
      <section className="container-x mt-12">
        <div className="rounded-2xl bg-slate-900 text-white p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-xl md:text-2xl font-bold">
              Not sure whether a 2–5 year lease or bank loan saves more tax?
            </h2>
            <p className="text-slate-300 text-sm md:text-base mt-2">
              Connect with verified CAs, CPAs, and Auto DSAs in the RinKram Marketplace. Share your
              requirement securely with up to 3 time-locked advisors and compare offers in our Deal
              Room chat.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/experts"
              className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
            >
              <Users className="w-4 h-4" /> Find CA / CPA / DSA
            </Link>
            <Link
              to="/messages"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-sm font-semibold text-white transition"
            >
              <MessageSquare className="w-4 h-4 text-blue-300" /> Open Deal Room
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
