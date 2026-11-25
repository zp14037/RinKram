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
    <Page title={l.name} desc={`${l.name}: illustrative sample profile, products and verification in the RinKram directory.`}>
      <section className="wash relative pt-32 pb-14 lg:pt-40">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink3"><Link to="/directory" className="hover:text-v600">Directory</Link> / {l.name}</nav>
          <div className="flex flex-wrap items-start gap-6">
            <Tile name={l.name} size={84} />
            <div className="min-w-0 flex-1">
              <Eyebrow>{KIND_LABEL[l.kind]} · Demo rank <span className="mono">{String(l.publicRank).padStart(2, "0")}</span></Eyebrow>
              <h1 className="display mt-3 !text-[clamp(2rem,6vw,3.6rem)]" data-testid="lender-name">{l.name}</h1>
              <div className="mt-4 flex flex-wrap gap-2"><Badge tone="ok" icon={BadgeCheck}>{verificationLabel(l)}</Badge><Badge tone="mute">Last verified {fmtDate(l.lastVerified)}</Badge>{l.isSampleEntity && <Badge tone="warn">Sample entity</Badge>}</div>
            </div>
          </div>
          <Disclaimer className="mt-8" />
        </div>
      </section>
      <section className="container-x grid gap-12 py-14 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="h1">About</h2>
          <p className="mt-4 text-ink2 leading-relaxed">{l.name} appears in this directory as a sample entry. {l.isSampleEntity ? "It is an invented, clearly marked sample entity used to make filters feel real." : "Facts here are illustrative and are not drawn from the institution's current tariff."} Cities in the sample: {l.cityHints.join(", ")}.</p>
          <h2 className="h1 mt-12">Why this rank</h2>
          <ul className="mt-4 space-y-2 text-ink2">{l.rankReasons.map((r) => <li key={r} className="flex gap-3"><span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gold" />{r}</li>)}</ul>
          <h2 className="h1 mt-12">Illustrative products</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">{ps.map((p) => <ProductCard key={p.slug} p={p} lender={l} />)}</div>
        </div>
        <aside className="space-y-5">
          <div className="card-flat p-6"><p className="eyebrow">Official links</p>
            <p className="mt-3 text-sm text-ink2">Always verify on the lender's own site and read the Key Fact Statement. This page is not a live KFS.</p>
            <div className="mt-4 space-y-2">{l.website ? <ExtLink href={l.website}>Official website</ExtLink> : <p className="text-sm text-ink3">Sample entity — no official site.</p>}<br /><ExtLink href={RBI_URL}>RBI: DLAs deployed by regulated entities</ExtLink></div>
            <p className="mt-4 text-sm text-ink3">Grievance: use the grievance details on the lender's official site (placeholder here).</p></div>
          <div className="card-flat p-6"><p className="eyebrow">For lenders</p><p className="mt-3 font-display text-xl">List your KFS — ranking stays unpaid.</p><p className="mt-2 text-sm text-ink2">Dated policy and consented files. Listing spend never changes rank.</p><Btn to="/private-lenders" variant="ghost" size="sm" className="mt-4">Private lenders</Btn></div>
          <div className="card-flat p-6"><ShieldCheck className="text-v500" /><p className="mt-3 text-ink2">Personalised rank is free. Preview how {l.short} fits a sample file.</p><Btn to={`/demo/personalised-rank?lender=${l.slug}`} size="sm" className="mt-4">Preview personalised fit</Btn></div>
        </aside>
      </section>
    </Page>
  );
}
