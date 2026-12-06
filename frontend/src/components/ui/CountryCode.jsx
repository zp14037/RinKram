import React from "react";
import { cn } from "@/lib/fmt";

const ISO3_MAP = {
  IN: "IND",
  US: "USA",
  GB: "GBR",
  SG: "SGP",
  AE: "ARE",
  HK: "HKG",
  MY: "MYS",
  EU: "EUR",
};

export function toIso3(codeOrName = "IN") {
  const upper = String(codeOrName).toUpperCase();
  if (ISO3_MAP[upper]) return ISO3_MAP[upper];
  if (upper.length === 3) return upper;
  return "IND";
}

export function CountryCodeBadge({ code = "IN", dark = false, className = "" }) {
  const iso = toIso3(code);

  return (
    <span
      className={cn(
        "inline-flex items-center rounded px-2 py-0.5 font-mono text-[11px] font-bold tracking-wider",
        dark
          ? "bg-white/15 text-white border border-white/20"
          : "bg-[#EFF6FF] text-[#1E40AF] border border-[#BFDBFE]",
        className
      )}
      aria-label={iso}
    >
      {iso}
    </span>
  );
}
