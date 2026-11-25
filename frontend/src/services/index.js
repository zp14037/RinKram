import { lenders, products, KIND_LABEL, TYPE_LABEL } from "@/data/lenders";
import { brokers } from "@/data/brokers";
import { instruments } from "@/data/instruments";
import { plans } from "@/data/plans";

// Thin data layer. Swap these bodies for API calls when a real backend exists.
const KEYS = { waitlist: "rinkram_waitlist" };
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };

export const getLenders = (f = {}) => {
  let r = lenders.map((l) => ({ ...l, productObjs: products.filter((p) => p.lenderId === l.id) }));
  const has = (v) => v && v.length;
  if (has(f.kind)) r = r.filter((l) => f.kind.includes(l.kind));
  if (has(f.product)) r = r.filter((l) => l.productObjs.some((p) => f.product.includes(p.type)));
  if (has(f.city)) r = r.filter((l) => l.cityHints?.some((c) => f.city.includes(c)));
  if (has(f.apr)) r = r.filter((l) => f.apr.some((b) => { const m = Math.min(...l.productObjs.map((p) => p.aprMinPct)); return b === "lt10" ? m < 10 : b === "10-12" ? m >= 10 && m < 12 : m >= 12; }));
  if (has(f.fee)) r = r.filter((l) => f.fee.some((b) => { const m = Math.min(...l.productObjs.map((p) => p.processingFeePct)); return b === "lt1" ? m < 1 : b === "1-2" ? m >= 1 && m <= 2 : m > 2; }));
  if (f.verified) r = r.filter((l) => l.demoVerified && (l.kind !== "fintech" || l.dlaListedSample));
  if (f.kfs60) r = r.filter((l) => l.kfsRecent);
  if (f.q) r = r.filter((l) => l.name.toLowerCase().includes(f.q.toLowerCase()));
  const minApr = (l) => Math.min(...l.productObjs.map((p) => p.aprMinPct));
  if (f.sort === "apr") r.sort((a, b) => minApr(a) - minApr(b));
  else if (f.sort === "name") r.sort((a, b) => a.name.localeCompare(b.name));
  else r.sort((a, b) => a.publicRank - b.publicRank);
  return r;
};
export const getLender = (slug) => lenders.find((l) => l.slug === slug);
export const getProducts = (f = {}) => products.filter((p) => (!f.type || p.type === f.type) && (!f.lenderId || p.lenderId === f.lenderId));
export const getProduct = (slug) => products.find((p) => p.slug === slug);
export const getBrokers = () => brokers;
export const getInstruments = () => instruments;
export const getInstrument = (slug) => instruments.find((i) => i.slug === slug);
export const getPlans = (audience) => plans.filter((p) => !audience || p.audience === audience);
export const lenderName = (id) => lenders.find((l) => l.id === id)?.name ?? id;

export const getWaitlist = () => read(KEYS.waitlist, []);
export const saveWaitlist = (entry) => {
  const all = [...getWaitlist(), { ...entry, savedAt: new Date().toISOString() }];
  localStorage.setItem(KEYS.waitlist, JSON.stringify(all));
  return all.length;
};
export const clearWaitlist = () => localStorage.removeItem(KEYS.waitlist);

export { KIND_LABEL, TYPE_LABEL, lenders, products };
