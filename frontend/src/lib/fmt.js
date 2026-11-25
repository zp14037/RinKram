export const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
export const emi = (P, apr, n) => { const r = apr / 1200; return r ? (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : P / n; };
export const fmtDate = (iso) => new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
export const initials = (n) => n.replace(/Sample /, "").split(/[\s/&]+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
export const cn = (...a) => a.filter(Boolean).join(" ");
