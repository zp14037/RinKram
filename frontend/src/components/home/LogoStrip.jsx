import React from "react";
import { Link } from "react-router-dom";
import { LogoMark } from "@/components/directory/cards";
import { lenders } from "@/data/lenders";

const SLUGS = ["state-bank-of-india", "hdfc-bank", "icici-bank", "axis-bank", "kotak-mahindra-bank", "bajaj-finance", "tata-capital", "canara-bank", "yes-bank", "muthoot-finance", "lic-housing-finance", "pnb-housing-finance", "mahindra-finance", "shriram-finance"];

export function LogoStrip() {
  const items = SLUGS.map((s) => lenders.find((l) => l.slug === s)).filter(Boolean);
  const row = [...items, ...items];
  return (
    <section className="logo-strip border-b border-ink/10 bg-white py-8" aria-label="Sample of institutions in the dated directory" data-testid="logo-strip">
      <p className="container-x mb-5 text-sm font-semibold text-ink2">Sample of institutions in the dated directory</p>
      <div className="overflow-hidden">
        <div className="logo-track flex w-max animate-marquee items-center gap-6">
          {row.map((l, i) => (
            <Link key={i} to={`/directory/${l.slug}`} aria-label={l.name} tabIndex={i >= items.length ? -1 : 0} aria-hidden={i >= items.length} className="group flex min-h-[64px] items-center gap-3 rounded-2xl border border-ink/10 bg-white px-4 py-2 grayscale transition hover:grayscale-0 hover:shadow-glow">
              <LogoMark slug={l.slug} name={l.name} size={40} />
              <span className="whitespace-nowrap text-[15px] font-medium text-ink2 group-hover:text-ink">{l.short}</span>
            </Link>
          ))}
        </div>
      </div>
      <p className="container-x mt-4 text-sm text-ink3">Logos are trademarks of their respective owners and are shown only to identify those institutions. No endorsement, sponsorship, or partnership is implied.</p>
    </section>
  );
}
