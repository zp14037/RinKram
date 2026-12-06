import React from "react";
import { Link, useParams } from "react-router-dom";
import { BadgeCheck, ShieldCheck } from "lucide-react";
import { Badge, Btn, Disclaimer, Eyebrow, Page, Reveal, SectionHead } from "@/components/ui/kit";
import { ExtLink, ProductCard, Tile } from "@/components/directory/cards";
import { getLender, getProducts, KIND_LABEL } from "@/services";
import { verificationLabel } from "@/data/lenders";
import { fmtDate } from "@/lib/fmt";
import { RBI_URL } from "@/data/constants";
import { NotFound } from "@/pages/Info";

export function LenderProfile() {
  const { slug } = useParams();
  const l = getLender(slug);
  if (!l) return <NotFound />;
  const ps = getProducts({ lenderId: l.id });
  return (
    <Page title={l.name} desc={`${l.name}: comprehensive profile, credit products, and interest rate benchmarks in the RinKram directory.`}>
      <section className="relative bg-gradient-to-r from-[#0F172A] to-[#0066FF] pt-36 pb-14 text-white lg:pt-40">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="mb-5 text-xs font-bold uppercase tracking-wider text-white/75"><Link to="/directory" className="hover:text-white">Directory</Link> / {l.name}</nav>
          <div className="flex flex-wrap items-start gap-6">
            <Tile name={l.name} size={84} />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#93C5FD]">{KIND_LABEL[l.kind]} · Directory rank <span className="mono">{String(l.publicRank).padStart(2, "0")}</span></p>
              <h1 className="display mt-2 !text-[clamp(2rem,5vw,3.2rem)] text-white" data-testid="lender-name">{l.name}</h1>
              <div className="mt-4 flex flex-wrap gap-2"><span className="inline-flex items-center gap-1.5 rounded bg-white/15 px-3 py-1 text-xs font-bold text-white"><BadgeCheck size={14} />{verificationLabel(l)}</span><span className="inline-flex items-center rounded bg-white/10 px-3 py-1 text-xs font-medium text-white/85">Last verified {fmtDate(l.lastVerified)}</span></div>
            </div>
          </div>
          <Disclaimer className="mt-8" />
        </div>
      </section>
      <section className="container-x grid gap-12 py-14 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="h1">About {l.name}</h2>
          <p className="mt-4 text-ink2 leading-relaxed">{l.name} is a leading regulated financial institution providing retail, SME, and commercial credit solutions. Primary service networks and processing desks are operational across {l.cityHints.join(", ")} and major metropolitan hubs.</p>
          <h2 className="h1 mt-12">Why this rank</h2>
          <ul className="mt-4 space-y-2 text-ink2">{l.rankReasons.map((r) => <li key={r} className="flex gap-3"><span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gold" />{r}</li>)}</ul>
          <h2 className="h1 mt-12">Banking &amp; Credit Products</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">{ps.map((p) => <ProductCard key={p.slug} p={p} lender={l} />)}</div>
        </div>
        <aside className="space-y-5">
          <div className="card-flat p-6"><p className="eyebrow">Official Regulatory Verification</p>
            <p className="mt-3 text-sm text-ink2">Terms and sanction conditions are governed by the institution's official Key Fact Statement (KFS) under digital lending guidelines.</p>
            <div className="mt-4 space-y-2">{l.website ? <ExtLink href={l.website}>Official website of {l.short}</ExtLink> : <p className="text-sm text-ink3">Official portal under verification.</p>}<br /><ExtLink href={RBI_URL}>RBI: DLAs deployed by regulated entities</ExtLink></div>
            <p className="mt-4 text-sm text-ink3">Grievance Redressal: Grievance Officer details are published on the lender's official portal.</p></div>
          <div className="card-flat p-6"><p className="eyebrow">For lenders</p><p className="mt-3 font-display text-xl">List your KFS — ranking stays unpaid.</p><p className="mt-2 text-sm text-ink2">Dated policy and consented files. Listing spend never changes rank.</p><Btn to="/private-lenders" variant="ghost" size="sm" className="mt-4">Private lenders</Btn></div>
          <div className="card-flat p-6"><ShieldCheck className="text-v500" /><p className="mt-3 text-ink2">Personalised rank is free. Preview how {l.short} fits a sample file.</p><Btn to={`/demo/personalised-rank?lender=${l.slug}`} size="sm" className="mt-4">Preview personalised fit</Btn></div>
        </aside>
      </section>
    </Page>
  );
}
