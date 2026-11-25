import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Wordmark, Disclaimer } from "@/components/ui/kit";
import { FOOTER } from "@/data/nav";
import { RBI_URL, TM_LINE } from "@/data/constants";
import { useOverlayOpen } from "@/store";
import { cn } from "@/lib/fmt";

export function Footer() {
  return (
    <footer className="relative border-t border-gold/20 bg-navy pb-28 pt-16 lg:pb-12" data-testid="site-footer">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Wordmark />
            <p className="mt-5 max-w-sm font-display text-xl italic text-v600">One form. One file. Masked number. The honest rank.</p>
            <p className="mt-3 max-w-sm text-sm text-ink3">A neutral public rail for honest loans in India. English first.</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {Object.entries(FOOTER).map(([h, ls]) => (
              <nav key={h} aria-label={h}>
                <p className="eyebrow">{h}</p>
                <ul className="mt-3 space-y-0.5">{ls.map((l) => <li key={l.label}><Link to={l.to} className="flex min-h-[44px] items-center text-[15px] text-ink2 hover:text-v600">{l.label}</Link></li>)}</ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="hairline my-10" />
        <div className="space-y-3 text-[14px] leading-relaxed text-ink3" data-testid="footer-legal">
          <Disclaimer />
          <p><strong className="text-ink2">RinKram is not a lender</strong> and does not handle loan funds. Rank is not for sale: listing and RinDex spend never change public or personalised rank. Personalised tools are intended to stay free for borrowers. The optional Credit Readiness Coach is <span className="text-warn">subject to legal review</span>. Under the Digital Lending Directions, 2025, para 9(iv), fees payable to a lending service provider are paid by the regulated entity, not the borrower.</p>
          <p data-testid="tm-line">{TM_LINE}</p>
          <p>Check whether a digital lending app is listed by a regulated entity:{" "}
            <a href={RBI_URL} target="_blank" rel="noopener noreferrer" className="text-v500 underline underline-offset-4" data-testid="rbi-link">RBI Citizen's Corner — DLAs deployed by Regulated Entities</a>.
            {" "}The live directory path under Citizen's Corner is a placeholder here; use the RBI announcement above.</p>
        </div>
        <p id="footer-end" className="mt-10 flex flex-wrap justify-between gap-2 text-[14px] text-ink3" data-testid="footer-copyright"><span>© RinKram. All rights reserved.</span><span className="mono">Illustrative build · no backend · no real accounts</span></p>
      </div>
    </footer>
  );
}

export function StickyCta() {
  const { pathname } = useLocation();
  const modalOpen = useOverlayOpen();
  const [atEnd, setAtEnd] = useState(false);
  useEffect(() => {
    const el = document.getElementById("footer-end"); if (!el) return;
    const io = new IntersectionObserver(([e]) => setAtEnd(e.isIntersecting), { threshold: 0 });
    io.observe(el); return () => io.disconnect();
  }, [pathname]);
  const demo = pathname.startsWith("/demo");
  const hide = modalOpen || atEnd;
  return (
    <div className={cn("fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-all duration-300 lg:hidden", hide ? "pointer-events-none translate-y-6 opacity-0" : "opacity-100")} aria-hidden={hide} data-testid="sticky-cta">
      <div className="glass mx-auto flex max-w-md items-center gap-2 rounded-full p-1.5 shadow-lux">
        <Link tabIndex={hide ? -1 : 0} to={demo ? "/demo" : "/directory"} className="btn btn-primary flex-1" data-testid="sticky-primary">{demo ? "Continue demo" : "Explore directory"}</Link>
        <Link tabIndex={hide ? -1 : 0} to={demo ? "/" : "/pricing"} className="btn btn-ghost flex-1" data-testid="sticky-secondary">{demo ? "Leave demo" : "See plans"}</Link>
      </div>
    </div>
  );
}
