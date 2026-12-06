import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Smartphone, Star } from "lucide-react";
import { Wordmark, Disclaimer } from "@/components/ui/kit";
import { FOOTER } from "@/data/nav";
import { RBI_URL, TM_LINE } from "@/data/constants";
import { useOverlayOpen } from "@/store";
import { cn } from "@/lib/fmt";

export function Footer() {
  return (
    <footer className="relative border-t border-[#E2E8F0] bg-[#F8FAFC] pb-28 pt-16 lg:pb-12" data-testid="site-footer">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_2fr]">
          {/* Left Column: Wordmark + NerdWallet-Style App Store / Play Store Coming Soon Cards */}
          <div>
            <Wordmark />
            <p className="mt-4 max-w-sm font-display text-lg font-bold text-[#0F172A]">
              One form. One vault. Masked number. The honest rank.
            </p>
            <p className="mt-2 max-w-sm text-sm text-[#475569]">
              National &amp; International Capital Platform across RBI, SEBI, IFSCA &amp; Global Central Banks.
            </p>

            {/* NerdWallet-Style App Rating / Coming Soon Row */}
            <div className="mt-6 grid max-w-sm grid-cols-2 gap-3">
              <div className="rounded-lg border border-[#E2E8F0] bg-white p-3 shadow-sm">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A]">
                  <Smartphone size={14} className="text-[#2563EB]" /> App Store
                </div>
                <div className="mt-1 flex items-center gap-1 text-xs font-bold text-[#2563EB]">
                  <Star size={12} fill="currentColor" /> Coming Soon
                </div>
                <p className="mt-0.5 text-[11px] text-[#64748B]">iOS Companion</p>
              </div>
              <div className="rounded-lg border border-[#E2E8F0] bg-white p-3 shadow-sm">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A]">
                  <Smartphone size={14} className="text-[#2563EB]" /> Google Play
                </div>
                <div className="mt-1 flex items-center gap-1 text-xs font-bold text-[#2563EB]">
                  <Star size={12} fill="currentColor" /> Coming Soon
                </div>
                <p className="mt-0.5 text-[11px] text-[#64748B]">Android Companion</p>
              </div>
            </div>
          </div>

          {/* Right Column: 4-Column NerdWallet-Style Directory */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {Object.entries(FOOTER).map(([h, ls]) => (
              <nav key={h} aria-label={h}>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">{h}</p>
                <ul className="mt-3 space-y-1.5">
                  {ls.map((l) => (
                    <li key={l.label}>
                      <Link
                        to={l.to}
                        className="flex min-h-[32px] items-center text-[14px] font-medium text-[#475569] hover:text-[#2563EB]"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="my-10 h-px bg-[#E2E8F0]" />

        <div className="space-y-3 text-[13px] leading-relaxed text-[#64748B]" data-testid="footer-legal">
          <Disclaimer />
          <p>
            <strong className="text-[#0F172A]">RinKram is not a lender</strong> and does not handle loan funds directly.
            Rank is never for sale: listing and Turnkey Concierge fees never alter mathematical public or personalised ranks.
            Check whether a digital lending app is listed by a regulated entity:{" "}
            <a
              href={RBI_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#2563EB] underline underline-offset-4"
              data-testid="rbi-link"
            >
              RBI Citizen&apos;s Corner — DLAs deployed by Regulated Entities
            </a>
            .
          </p>
          <p data-testid="tm-line">{TM_LINE}</p>
        </div>

        <p
          id="footer-end"
          className="mt-8 flex flex-wrap justify-between gap-2 border-t border-[#E2E8F0] pt-6 text-[13px] text-[#64748B]"
          data-testid="footer-copyright"
        >
          <span>© {new Date().getFullYear()} RinKram. All rights reserved.</span>
          <span className="mono">Global Financial Discovery &amp; Regulatory Intelligence Rail</span>
        </p>
      </div>
    </footer>
  );
}

export function StickyCta() {
  const { pathname } = useLocation();
  const modalOpen = useOverlayOpen();
  const [atEnd, setAtEnd] = useState(false);
  useEffect(() => {
    const el = document.getElementById("footer-end");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setAtEnd(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, [pathname]);
  const demo = pathname.startsWith("/demo");
  const hide = modalOpen || atEnd;
  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-all duration-300 lg:hidden",
        hide ? "pointer-events-none translate-y-6 opacity-0" : "opacity-100"
      )}
      aria-hidden={hide}
      data-testid="sticky-cta"
    >
      <div className="glass mx-auto flex max-w-md items-center gap-2 rounded-lg p-1.5 shadow-lux">
        <Link tabIndex={hide ? -1 : 0} to={demo ? "/demo" : "/directory"} className="btn btn-primary flex-1" data-testid="sticky-primary">
          {demo ? "Continue demo" : "Explore directory"}
        </Link>
        <Link tabIndex={hide ? -1 : 0} to={demo ? "/" : "/pricing"} className="btn btn-ghost flex-1" data-testid="sticky-secondary">
          {demo ? "Leave demo" : "Concierge"}
        </Link>
      </div>
    </div>
  );
}
