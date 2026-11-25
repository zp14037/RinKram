import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Btn, Eyebrow, Page, Reveal } from "@/components/ui/kit";
import { getInstrument, getInstruments, TYPE_LABEL } from "@/services";
import { NotFound } from "@/pages/Info";

const EDU = "This is education, not an offer. RinKram is not a broker, adviser or issuer of any instrument on this page.";

export function Instruments() {
  return (
    <Page title="Financial instruments" desc="Careful, educational explainers on bonds, deposits, NCDs, TReDS, gold loans, LAP and credit cards. Not an offer.">
      <section className="wash pt-32 pb-12 lg:pt-40"><div className="container-x"><Eyebrow>Financial instruments</Eyebrow><h1 className="display mt-4 max-w-4xl">Understand the instrument first.</h1><p className="mt-5 max-w-2xl text-lg text-ink2">Plain-language explainers with the risks up front. {EDU}</p></div></section>
      <section className="container-x py-14">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" data-testid="instrument-list">
          {getInstruments().map((i, n) => (
            <Reveal as="li" key={i.slug} delay={(n % 3) * 0.06}><Link to={`/instruments/${i.slug}`} className="card-lux group flex h-full flex-col p-6"><p className="mono text-gold">{String(n + 1).padStart(2, "0")}</p><h2 className="mt-3 font-display text-2xl">{i.title}</h2><p className="mt-2 flex-1 text-ink2">{i.summary}</p><span className="mt-5 flex items-center gap-2 text-sm font-semibold text-gold">Read the explainer <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span></Link></Reveal>
          ))}
        </ul>
        <p className="mt-10 text-sm text-ink3">{EDU}</p>
      </section>
    </Page>
  );
}

export function InstrumentDetail() {
  const { slug } = useParams();
  const i = getInstrument(slug);
  if (!i) return <NotFound />;
  const sec = (t, b) => <Reveal className="border-t border-ink/10 py-8"><h2 className="font-display text-2xl">{t}</h2>{b}</Reveal>;
  return (
    <Page title={i.title} desc={`${i.title}: an educational explainer with risks. Not an offer.`}>
      <section className="wash pt-32 pb-12 lg:pt-40"><div className="container-x"><nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink3"><Link to="/instruments" className="hover:text-gold">Instruments</Link> / {i.title}</nav><Eyebrow>Explainer · education only</Eyebrow><h1 className="display mt-4 max-w-4xl" data-testid="instrument-title">{i.title}</h1><p className="mt-5 max-w-2xl text-lg text-ink2">{i.summary}</p></div></section>
      <section className="container-x grid gap-12 py-12 lg:grid-cols-[1.6fr_1fr]">
        <div>
          {sec("What it is", <p className="mt-3 text-ink2 leading-relaxed">{i.what}</p>)}
          {sec("Who typically uses it", <p className="mt-3 text-ink2 leading-relaxed">{i.who}</p>)}
          {sec("How it differs from a vanilla personal loan", <p className="mt-3 text-ink2 leading-relaxed">{i.differs}</p>)}
          {sec("Main risks", <ul className="mt-3 space-y-2 text-ink2">{i.risks.map((r) => <li key={r} className="flex gap-3"><span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-warn" />{r}</li>)}</ul>)}
          <p className="rounded-xl border border-warn/30 bg-warn/5 p-4 text-sm text-warn">{EDU}</p>
        </div>
        <aside className="card-flat h-fit p-6">
          <p className="eyebrow">Look at lenders who issue it</p>
          <div className="mt-4 flex flex-wrap gap-2">{i.relatedProductTypes.map((t) => <Btn key={t} to={`/directory?product=${t}`} variant="ghost" size="sm">{TYPE_LABEL[t]} lenders</Btn>)}</div>
          <Btn to="/instruments" variant="ghost" size="sm" className="mt-4">All instruments</Btn>
        </aside>
      </section>
    </Page>
  );
}
