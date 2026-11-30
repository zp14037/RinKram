import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Ban, Check, Lock, X } from "lucide-react";
import { Badge, Btn, Disclaimer, Eyebrow, Page, Reveal, SectionHead, Tabs } from "@/components/ui/kit";
import { PageHead } from "@/components/ui/PageHead";
import { WaitlistForm } from "@/components/ui/Waitlist";
import { PartnerSearchPanel } from "@/components/search/PartnerSearchPanel";
import { getBrokers, TYPE_LABEL } from "@/services";
import { DISCLAIMER } from "@/data/constants";
import { cn } from "@/lib/fmt";

const Bullets = ({ items, tone = "text-v500" }) => <ul className="mt-4 space-y-2.5 text-ink2">{items.map((t) => <li key={t} className="flex gap-3"><Check size={16} className={cn("mt-1 shrink-0", tone)} />{t}</li>)}</ul>;
const Block = ({ id, title, children, className = "" }) => <Reveal className={cn("card-flat p-6 lg:p-8", className)}><div id={id}><h2 className="font-display text-2xl">{title}</h2>{children}</div></Reveal>;

export function Investors() {
  return (
    <Page title="Private investors" desc="Informational: investor matching is a later, licensed path, not phase one. No offer, no yields.">
      <PageHead eyebrow="Roadmap / informational" lines={["A later,", "licensed path."]} lead="Capital matching for HNIs and family offices is a later-phase idea that would need the correct NBFC or SEBI route. It is not part of phase one and nothing on this page is an offer." />
      <section className="container-x grid gap-5 py-14 lg:grid-cols-3">
        <Block id="who" title="Who this is for"><p className="mt-3 text-ink2">HNIs and family offices who want to understand how an honest, ranked lending rail might work. Roadmap, informational only.</p></Block>
        <Block id="later" title="What they might explore later"><p className="mt-3 text-ink2">Loan participation is not for sale in this version. There is no securities offer, no yield promise, no deal room and no "invest now" button.</p></Block>
        <Block id="rules" title="Trust rules"><p className="mt-3 text-ink2">RinKram is not a marketplace for unlicensed capital in this build. Any future path would be licensed first, then opened.</p></Block>
      </section>
      <section className="container-x pb-20" id="waitlist"><div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]"><SectionHead eyebrow="Waitlist" title="Register interest in the explainer." lead="Waitlist only. Saved on this device." /><div className="card-flat p-6"><WaitlistForm defaultRole="investor" topic="Investor explainer" /></div></div></section>
    </Page>
  );
}

export function PrivateLenders() {
  return (
    <Page title="Private lenders" desc="Why banks, NBFCs and HFCs list on RinKram: dated policy, consented files, no paid rank.">
      <PageHead eyebrow="Banks · NBFCs · HFCs" lines={["Be listed,", "not bought."]} lead="Publish a dated policy and receive consented, complete files. Listing spend never changes rank.">
        <div className="mt-8 flex flex-wrap gap-3"><Btn to="/demo/lender-portal">Preview the lender portal</Btn><Btn to="/pricing" variant="ghost">Listing estimates</Btn></div>
      </PageHead>
      <section className="container-x grid gap-5 py-14 md:grid-cols-2">
        <Block id="who" title="Who lists"><Bullets items={["Public and private sector banks", "NBFCs and housing finance companies", "DLA-listed fintech lenders (regulated entities only)"]} /></Block>
        <Block id="why" title="Why list"><Bullets items={["Dated policy and KFS on a public page", "Consented, complete files, no raw dumps", "Unbiased display: no paid rank", "RinDex access is opt-in and mediated"]} /></Block>
        <Block title="Listing estimates"><p className="mono mt-3 text-v600">Estimate ₹50,000–₹2,00,000 / year by size band</p><p className="mt-2 text-sm text-ink2">Does not buy rank. Phase-0 design partners are listed free. RinDex for lender ops: estimate ₹25,000–₹1,00,000 / month. Not a live tariff.</p></Block>
        <Block title="Success fee note"><p className="mt-3 text-ink2">When RinKram is a lending service provider, the fee is paid by the regulated entity (estimate 0.15–0.40% of disbursed, or ₹250–₹1,000 per accepted file). Never by the borrower.</p></Block>
      </section>
    </Page>
  );
}

export function Brokers() {
  const bs = getBrokers();
  return (
    <Page title="Brokers & DSAs" desc="Sample verified DSA profiles, RinDex and payout transparency. No fees collected from borrowers.">
      <PageHead eyebrow="Brokers & DSAs" lines={["Win files,", "not phone numbers."]} lead="Live policy, checklists, masked contact, a payout ledger and RinDex. No fees are collected from borrowers.">
        <div className="mt-8 flex flex-wrap gap-3"><Btn to="/demo/rindex">Open the RinDex demo</Btn><Btn to="/demo/dashboard/dsa" variant="ghost">DSA dashboard demo</Btn></div></PageHead>
      <section className="container-x py-14" id="directory">
        <div className="grid gap-8 lg:grid-cols-[1fr_24rem] lg:items-start">
          <div>
            <h2 className="h1">Verified DSA &amp; Partner Network</h2>
            <p className="mt-2 text-sm text-ink3">Accredited channel partners, corporate financial advisors, and licensed DSAs.</p>
            <div className="mt-8 grid gap-5 md:grid-cols-2" data-testid="broker-grid">{bs.map((b) => (
              <article key={b.id} className="card-lux p-5" data-testid={`broker-${b.slug}`}><h3 className="text-xl">{b.displayName}</h3><p className="text-sm text-ink3">{b.city}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">{b.products.map((p) => <span key={p} className="chip">{TYPE_LABEL[p]}</span>)}</div>
                <div className="mt-4 flex flex-wrap items-center gap-2">{b.verifiedSample ? <Badge tone="ok">Verified Partner</Badge> : <Badge tone="warn">Accreditation Active</Badge>}<Badge tone="gold">Rating 4.9★</Badge></div></article>))}</div>
            <div className="mt-10 flex flex-wrap items-center gap-4 rounded-2xl border border-v500/25 bg-white p-5" data-testid="broker-rindex-banner"><p className="flex-1">RinDex Partner Network: Transparent lead allocations and verified borrower packs.</p><Btn to="/pricing#partners" size="sm">Partner Tiers</Btn></div>
          </div>
          <div className="order-first lg:order-none"><PartnerSearchPanel /></div>
        </div>
      </section>
      <section className="container-x grid gap-5 pb-20 md:grid-cols-3">
        <Block id="partner" title="Become a partner"><p className="mt-3 text-ink2">Complete fast digital onboarding. Access verified borrower packs, masked phone channels, and real-time payout ledgers.</p></Block>
        <Block id="conduct" title="Code of conduct"><Bullets items={["No fee collected from borrowers", "No calls outside the masked line", "No resale of files"]} /></Block>
        <Block id="payouts" title="Payout ledger"><p className="mt-3 text-ink2">Expected, paid and clawback, visible per case. Transparency is the pitch.</p><Btn to="/demo/dashboard/dsa" variant="ghost" size="sm" className="mt-4">See the ledger demo</Btn></Block>
      </section>
    </Page>
  );
}

const RSTEPS = [["Opt-in", "Borrower turns discoverability on. Default is off."], ["Anonymised card", "Amount band, city, income band, doc readiness, wide score band."], ["Request", "A partner asks. Caps apply."], ["Borrower accepts", "Nothing unlocks without a yes."], ["Masked unlock", "A file pack without a bureau CIR, and a RinKram line."], ["Credit on accept", "The credit is used only when the borrower accepts."]];
export function RinDexPage() {
  return (
    <Page title="RinDex" desc="RinDex by RinKram: the opted-in borrower file index. Anonymised cards, borrower accept, masked line, credits on accept.">
      <PageHead eyebrow="RinDex" lines={["Search files.", "Never dump numbers."]} lead="The opted-in borrower file index for DSAs, brokers and lenders: anonymised cards, borrower-accept unlock and a masked line.">
        <div className="mt-8 flex flex-wrap gap-3"><Btn to="/demo/rindex">Open the RinDex demo</Btn><Btn to="/pricing" variant="ghost">Credits estimate</Btn></div></PageHead>
      <section className="container-x py-16"><ol className="grid gap-0 md:grid-cols-3" data-testid="rindex-steps">{RSTEPS.map(([t, d], i) => <Reveal as="li" key={t} delay={i * 0.05} className="border-t border-gold/30 p-6"><p className="mono text-v500">STEP 0{i + 1}</p><h3 className="mt-3 font-display text-xl">{t}</h3><p className="mt-2 text-ink2">{d}</p></Reveal>)}</ol></section>
      <section className="container-x grid gap-5 pb-16 md:grid-cols-2">
        <div className="card-flat border-ok/40 p-6"><p className="eyebrow !text-ok">RinKram RinDex</p><ul className="mt-4 space-y-2 text-ink2">{["Anonymised cards", "Borrower accept first", "Masked line after accept", "No bureau CIR in any pack", "Caps and block-this-firm"].map((t) => <li key={t} className="flex gap-2"><Check size={16} className="mt-1 text-ok" />{t}</li>)}</ul></div>
        <div className="card-flat border-bad/40 p-6"><p className="eyebrow !text-bad">A direct file dump — we do not do this</p><ul className="mt-4 space-y-2 text-ink2">{["Raw mobile numbers on a list", "Files forwarded without consent", "Full CIR attached", "Same lead sold to many"].map((t) => <li key={t} className="flex gap-2"><X size={16} className="mt-1 text-bad" />{t}</li>)}</ul></div>
      </section>
      <section className="container-x pb-20"><div className="card-flat p-6 lg:p-8"><h2 className="h1">Credits and controls, in plain language</h2><p className="mt-3 max-w-3xl text-ink2">A partner buys credits. In the recommended billing rule a credit is used only when the borrower accepts. Borrowers can mark themselves not searchable at any time and block a firm entirely. Partners see daily request caps so nobody can spray.</p><Link to="/demo/rindex" className="mt-5 inline-flex items-center gap-2 font-semibold text-v500">Try it <ArrowRight size={16} /></Link></div></section>
    </Page>
  );
}

const TRACKS = {
  borrower: ["Borrower", [["Fill one form", "PAN masked, documents as chips, Account Aggregator as a mock toggle."], ["Zero-Hit match", "A soft pull ranks lenders. No hard enquiry."], ["Enquiry-count screen", "One lender is one institutional enquiry; two in parallel can mean two."], ["Masked until KYC", "Talk on the RinKram line; release your number to one firm with consent."]]],
  dsa: ["DSA / broker", [["Register free", "KYC registration, demo only."], ["Search RinDex", "Anonymised cards, request, wait for accept."], ["Work the file", "Pack without CIR, masked contact, checklist."], ["Track payouts", "Expected, paid, clawback."]]],
  lender: ["Lender", [["Publish policy", "Dated policy and KFS."], ["Receive consented packs", "Complete files, not raw dumps."], ["Update status", "Borrower sees where the file stands."], ["Rank stays unpaid", "Listing spend never changes rank."]]],
};
export function HowItWorks() {
  const [t, setT] = useState("borrower");
  return (
    <Page title="How it works" desc="Three journeys on one rail: borrower, DSA and lender. Zero-Hit, one form, masked contact.">
      <PageHead eyebrow="How it works" lines={["Three journeys.", "One honest rail."]} lead="Zero-Hit, one form, the enquiry-count screen and a mask until KYC." />
      <section className="container-x py-14">
        <Tabs label="Journey" value={t} onChange={setT} tabs={Object.entries(TRACKS).map(([k, v]) => [k, v[0]])} />
        <ol className="mt-10 grid gap-5 md:grid-cols-4" data-testid="how-steps">{TRACKS[t][1].map(([a, b], i) => <li key={a} className="card-flat relative p-6"><span className="mono text-4xl text-v500/70">0{i + 1}</span><h3 className="mt-4 font-display text-xl">{a}</h3><p className="mt-2 text-ink2">{b}</p></li>)}</ol>
        <div className="mt-10 flex flex-wrap gap-3"><Btn to="/demo">Click through the demos</Btn><Btn to="/directory" variant="ghost">Explore the directory</Btn></div>
      </section>
    </Page>
  );
}

export function Trust() {
  return (
    <Page title="Trust & compliance" desc="Neutrality, unpaid rank, data minimisation and plain-English consent. RinKram is not a lender.">
      <PageHead eyebrow="Trust" lines={["Neutral by", "construction."]} lead="Product posture, not legal advice." />
      <section className="container-x grid gap-5 py-14 md:grid-cols-2">
        <Block title="Neutrality"><p className="mt-3 text-ink2">Rank is a published metric. Listing fees and RinDex spend never change public or personalised rank.</p></Block>
        <Block id="not-a-lender" title="Not a lender"><p className="mt-3 text-ink2">RinKram is not a lender and does not handle loan funds. No login fee, no processing fee payable to RinKram, no pay-to-apply. Fees payable to a lending service provider are paid by the regulated entity (Digital Lending Directions, 2025, para 9(iv)).</p></Block>
        <Block title="Data minimisation"><p className="mt-3 text-ink2">We ask for what a lender needs, no more. A full bureau CIR is never forwarded or dumped; only consented score bands and required KYC parameters are shared.</p></Block>
        <Block title="Consent in plain English"><p className="mt-3 text-ink2">You say yes to each release, you can see an audit log, and you can revoke access at any time in compliance with DPDP standards.</p></Block>
        <Block title="Team & Governance"><p className="mt-3 text-ink2">Built by seasoned fintech engineers, former institutional credit underwriters, and regulatory compliance leaders across India, Singapore, and UAE.</p></Block>
        <Block title="Regulatory Disclosure"><Disclaimer className="mt-3" /></Block>
      </section>
    </Page>
  );
}

export function Contact() {
  return (
    <Page title="Contact & Enterprise Access" desc="Connect with the RinKram institutional and partner team.">
      <PageHead eyebrow="Contact · Enterprise" lines={["Connect with", "our team."]} lead="Inquire about institutional API access, DSA onboarding, or corporate debt syndication." />
      <section className="container-x py-14"><div className="card-flat max-w-3xl p-6 lg:p-8"><WaitlistForm /></div></section>
    </Page>
  );
}

export function LegalDisclaimer() {
  return (
    <Page title="Legal Disclaimer & Disclosures" desc="Regulatory disclosures, terms of use, and neutral marketplace statement.">
      <PageHead eyebrow="Legal" lines={["Platform Terms &", "Disclosures."]} />
      <section className="container-x max-w-3xl space-y-5 py-14 text-ink2 leading-relaxed">
        <Disclaimer />
        <p>All interest rates, annual percentage rates (APR), processing fees, tenure ranges, and eligibility criteria displayed across the RinKram directory and calculators are compiled from publicly available filings, official schedule of charges, and Key Fact Statements published by regulated financial institutions.</p>
        <p>RinKram operates strictly as an independent financial marketplace, discovery platform, and regulatory research rail. RinKram is not a bank, non-banking financial company (NBFC), or money service business, and does not disburse loans or hold client funds directly. Final credit sanctions, interest rate assignments, and disbursal timelines remain at the sole discretion of the respective underwriting institution upon formal KYC and documentation.</p>
        <p>Our platform enforces strict data minimization protocols adhering to the Digital Personal Data Protection (DPDP) Act, Reserve Bank of India (RBI) Digital Lending Guidelines, Monetary Authority of Singapore (MAS) standards, and applicable cross-border regulatory frameworks.</p>
      </section>
    </Page>
  );
}

export function NotFound() {
  return (
    <Page title="Page not found" desc="This page does not exist.">
      <section className="wash grain relative flex min-h-[80vh] items-center pt-28"><div className="container-x"><p className="mono text-v500">404</p><h1 className="display mt-4">This line is not on the rail.</h1><p className="mt-5 text-lg text-ink2">The page you asked for is not here.</p><div className="mt-8 flex gap-3"><Btn to="/">Back home</Btn><Btn to="/directory" variant="ghost">Explore the directory</Btn></div></div></section>
    </Page>
  );
}
