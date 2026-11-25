import { useEffect, useState } from "react";
import { getLenders, getBrokers } from "@/services";
import { lenders, products } from "@/data/lenders";
import { emi } from "@/lib/fmt";

export const FREE = 3;
export const KEYS = { borrower: "rinkram_search_count_borrower", partner: "rinkram_search_count_partner" };
const EV = "rk-search-count";
export const getCount = (k) => { try { return +localStorage.getItem(KEYS[k]) || 0; } catch { return 0; } };
export const bumpCount = (k) => { localStorage.setItem(KEYS[k], String(getCount(k) + 1)); window.dispatchEvent(new Event(EV)); };
export const resetCount = (k) => { (k ? [k] : ["borrower", "partner"]).forEach((x) => localStorage.removeItem(KEYS[x])); window.dispatchEvent(new Event(EV)); };
export function useCount(k) {
  const [c, setC] = useState(() => getCount(k));
  useEffect(() => { const f = () => setC(getCount(k)); window.addEventListener(EV, f); return () => window.removeEventListener(EV, f); }, [k]);
  return c;
}

const CITIES = ["Mumbai", "Delhi", "Bengaluru", "Pune", "Chennai", "Hyderabad", "Kolkata", "Jaipur", "Ahmedabad", "Lucknow", "Kochi", "Indore", "Chandigarh", "Surat"];
export function parseIntent(text) {
  const t = text.toLowerCase();
  const assumed = [];
  let amount = null;
  const m = t.match(/(?:₹|rs\.?|inr)?\s*(\d+(?:\.\d+)?)\s*(lakh|lac|lakhs|l\b|crore|cr\b|k\b)/);
  if (m) { const n = +m[1]; amount = m[2].startsWith("c") ? n * 1e7 : m[2] === "k" ? n * 1e3 : n * 1e5; }
  if (!amount) { amount = 500000; assumed.push("amount ₹5 lakh"); }
  let type = /gold/.test(t) ? "gold" : /loan against property|\blap\b/.test(t) ? "lap" : /home|house|flat|apartment/.test(t) ? "home" : /msme|business|working capital|gst/.test(t) ? "business" : /education|study|college|tuition/.test(t) ? "education" : /vehicle|\bcar\b|bike|two-wheeler/.test(t) ? "vehicle" : /personal/.test(t) ? "personal" : null;
  if (!type) { type = "personal"; assumed.push("personal loan"); }
  let emp = /salaried/.test(t) ? "Salaried" : /msme|gst|business/.test(t) ? "MSME" : /self[- ]?employed|freelanc|gig/.test(t) ? "Self-employed" : null;
  if (!emp) { emp = "Salaried"; assumed.push("salaried"); }
  const city = /\bncr\b/.test(t) ? "Delhi" : /bangalore/.test(t) ? "Bengaluru" : CITIES.find((c) => t.includes(c.toLowerCase())) || null;
  const cm = t.match(/(?:cibil|score)\D{0,14}(\d{3})/) || t.match(/\b([3-8]\d{2})\b/);
  const cibil = cm && +cm[1] >= 300 && +cm[1] <= 900 ? +cm[1] : null;
  return { amount, type, emp, city, cibil, assumed };
}

export const lakh = (n) => (n >= 1e7 ? `₹${+(n / 1e7).toFixed(2)} crore` : `₹${+(n / 1e5).toFixed(1)} lakh`);
const DOCS = { Salaried: ["PAN", "Aadhaar", "3 salary slips", "6-month statement"], "Self-employed": ["PAN", "Aadhaar", "ITR (2 yrs)", "12-month statement"], MSME: ["PAN", "GST returns", "ITR (2 yrs)", "12-month statement"] };

export function rankForBorrower(it) {
  const rows = getLenders({ product: [it.type] }).map((l) => {
    const p = l.productObjs.find((x) => x.type === it.type);
    const cityHit = it.city && l.cityHints.includes(it.city);
    const est = Math.min(p.aprMaxPct, p.aprMinPct + (p.aprMaxPct - p.aprMinPct) * 0.35 + (it.emp !== "Salaried" ? 0.6 : 0));
    const score = est - (cityHit ? 0.3 : 0) - (l.kfsRecent ? 0.15 : 0) - (it.cibil && it.cibil >= 750 ? 0.2 : 0);
    return { l, p, est, score, cityHit };
  }).sort((a, b) => a.score - b.score).slice(0, 5);
  return rows.map((r, i) => {
    const ten = Math.min(r.p.tenureMonths[1], 60);
    return {
      ...r, match: Math.max(62, 95 - i * 5 - (r.l.kfsRecent ? 0 : 3)),
      reasons: [`Illustrative APR about ${r.est.toFixed(2)}% for ${lakh(it.amount)}; EMI near ₹${Math.round(emi(it.amount, r.est, ten)).toLocaleString("en-IN")} over ${ten} months.`, r.cityHit ? `Sample presence in ${it.city}.` : it.city ? `No sample desk in ${it.city}; remote handling assumed.` : "No city given; location not scored.", r.l.rankReasons[1]],
      docs: DOCS[it.emp],
    };
  });
}

export const companies = () => [
  ...getBrokers().slice(0, 3).map((b) => ({ id: b.id, name: `${b.displayName} (sample DSA)`, types: b.products, cities: [b.city] })),
  ...lenders.map((l) => ({ id: l.slug, name: l.name, types: [...new Set(products.filter((p) => p.lenderId === l.slug).map((p) => p.type))], cities: l.cityHints })),
];
export const DEFAULT_COMPANY = "b1";

const EMPS = ["Salaried", "Self-employed", "MSME"];
const BANDS = [["650–699", 675], ["700–749", 725], ["750–799", 775], ["800–849", 825]];
const AMTS = ["₹2–5 lakh", "₹5–10 lakh", "₹8–15 lakh", "₹10–25 lakh", "₹25–60 lakh"];
const TYPES = ["personal", "home", "lap", "business", "personal", "vehicle", "education", "gold"];
const POOL = Array.from({ length: 24 }, (_, i) => ({
  n: 10 + i, city: CITIES[(i * 5) % CITIES.length], emp: EMPS[i % 3], amt: AMTS[i % 5], type: TYPES[i % 8], band: BANDS[(i * 3 + 1) % 4], docs: 40 + ((i * 13) % 55),
}));

export function rankForPartner(query, company) {
  const q = (query || "").toLowerCase();
  const it = parseIntent(q);
  const hasType = /personal|home|lap|property|business|msme|education|vehicle|gold|car/.test(q);
  return POOL.map((b) => {
    let fit = 40;
    if (company.types.includes(b.type)) fit += 22;
    if (company.cities.includes(b.city)) fit += 12;
    if (hasType && b.type === it.type) fit += 14;
    if (it.city && b.city === it.city) fit += 12;
    if (it.cibil && b.band[1] >= it.cibil) fit += 8;
    if (/salaried/.test(q) && b.emp === "Salaried") fit += 6;
    fit += Math.round(b.docs / 20);
    return { ...b, fit: Math.min(98, fit) };
  }).sort((a, b) => b.fit - a.fit || a.n - b.n).slice(0, 5);
}

export function useStream(active, text, onDone) {
  const [shown, setShown] = useState("");
  useEffect(() => {
    if (!active) return;
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (rm) { setShown(text); onDone?.(); return; }
    const words = text.split(" "); let i = 0; setShown("");
    const step = Math.max(40, 1100 / words.length);
    const id = setInterval(() => { i++; setShown(words.slice(0, i).join(" ")); if (i >= words.length) { clearInterval(id); onDone?.(); } }, step);
    return () => clearInterval(id);
  }, [active, text]); // eslint-disable-line
  return shown;
}
