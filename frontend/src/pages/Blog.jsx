import React, { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, BookOpen, CheckCircle2, Clock, Search, Sparkles } from "lucide-react";
import { Badge, Btn, Disclaimer, Eyebrow, Page, Reveal } from "@/components/ui/kit";
import { BackBar } from "@/components/ui/BackBar";
import { BLOG_POSTS, getBlogPost } from "@/data/blog";
import { NotFound } from "@/pages/Info";
import { cn } from "@/lib/fmt";

const CATEGORIES = [
  "All",
  "Personal Loans",
  "Home Loans & LAP",
  "MSME & Business",
  "ECB & Cross-Border Debt",
  "FDI & Global Equity",
  "Company Formation",
  "Credit Cards & Banking",
  "Digital & Islamic Finance",
];

export function BlogList() {
  const [cat, setCat] = useState("All");
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(12);

  const filtered = useMemo(() => {
    return BLOG_POSTS.filter((p) => {
      const matchCat = cat === "All" || p.category === cat;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.highlights.some((h) => h.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [cat, search]);

  const list = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <Page
      title="Financial Insights & Regulatory Intelligence Hub"
      desc="50 comprehensive 2026 briefings on RBI ECB rules, FDI, mortgages, personal loans, MSME finance, credit cards, company formation, and Islamic finance."
    >
      <section className="wash animate-wash pt-36 pb-12 lg:pt-44">
        <div className="container-x">
          <BackBar fallback="/" label="Back to Home" />
          <Eyebrow>Knowledge &amp; Regulatory Hub · 50 Comprehensive Briefings</Eyebrow>
          <h1 className="display mt-4 max-w-4xl font-serif font-medium">
            Financial insights, benchmarks &amp; <span className="italic text-[#0066FF]">cross-border guides.</span>
          </h1>
          <p className="mt-5 max-w-3xl text-lg text-ink2">
            In-depth analysis across personal loans, mortgages, business lines, ECB debt, foreign equity (FDI), offshore jurisdictions, and credit products.
          </p>

          {/* Search bar */}
          <div className="mt-8 max-w-xl">
            <div className="relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink3" />
              <input
                type="text"
                placeholder="Search across 50 guides (e.g. CIBIL, Repo Rate, ECB, Dubai, TReDS, FDI)..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setVisibleCount(12);
                }}
                className="input !h-12 !pl-11 !pr-4 !text-base shadow-sm"
              />
            </div>
          </div>

          {/* Category Chips */}
          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter articles">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setCat(c);
                  setVisibleCount(12);
                }}
                aria-pressed={cat === c}
                className={cn(
                  "chip chip-btn transition-colors",
                  cat === c && "!border-[#0066FF] !bg-[#0066FF] !text-white font-medium shadow-sm"
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between text-sm text-ink3">
            <span>
              Showing <strong className="text-ink">{filtered.length}</strong> guides
              {cat !== "All" && ` in ${cat}`}
              {search && ` matching "${search}"`}
            </span>
            {filtered.length !== BLOG_POSTS.length && (
              <button
                type="button"
                onClick={() => {
                  setCat("All");
                  setSearch("");
                  setVisibleCount(12);
                }}
                className="text-[#0066FF] hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="container-x py-14">
        {list.length === 0 ? (
          <div className="card-flat p-12 text-center">
            <p className="font-display text-2xl font-semibold text-ink">No articles matched your criteria</p>
            <p className="mt-2 text-ink2">Try searching for other terms like &quot;ECB&quot;, &quot;Loan&quot;, &quot;CIBIL&quot;, or reset your filters.</p>
            <button
              type="button"
              onClick={() => {
                setCat("All");
                setSearch("");
              }}
              className="btn btn-primary mt-6"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" data-testid="blog-grid">
            {list.map((post, i) => (
              <Reveal key={post.slug} delay={(i % 3) * 0.04}>
                <Link
                  to={`/blog/${post.slug}`}
                  className="card-lux group flex h-full flex-col justify-between p-6 transition-[border-color,box-shadow] hover:border-[#0066FF]/40 hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Badge tone="ok">{post.category}</Badge>
                      <span className="mono flex items-center gap-1 text-xs text-ink3">
                        <Clock size={12} /> {post.readTime}
                      </span>
                    </div>
                    <h2 className="mt-4 font-display text-xl font-semibold leading-snug text-ink group-hover:text-[#0066FF]">
                      {post.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink2">{post.summary}</p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-4 text-sm font-semibold text-[#0066FF]">
                    <span>Read briefing</span>
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}

        {hasMore && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + 12)}
              className="btn btn-secondary px-8 py-3 text-base font-semibold shadow-sm"
            >
              Load More Articles ({filtered.length - visibleCount} remaining)
            </button>
          </div>
        )}

        <Disclaimer className="mt-14" />
      </section>
    </Page>
  );
}

export function BlogDetail() {
  const { slug } = useParams();
  const post = getBlogPost(slug);
  if (!post) return <NotFound />;

  // Related articles from same category or general
  const related = BLOG_POSTS.filter((p) => p.slug !== slug && p.category === post.category).slice(0, 3);
  const fallbackRelated = related.length ? related : BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <Page title={post.title} desc={post.summary}>
      <article className="pb-16">
        <section className="bg-gradient-to-r from-[#0F172A] to-[#1D4ED8] pt-36 pb-12 text-white lg:pt-40">
          <div className="container-x max-w-4xl">
            <BackBar
              fallback="/blog"
              label="Back to Insights"
              meta={`${post.category} · ${post.date} · ${post.readTime}`}
            />
            <div className="mt-3 flex items-center gap-2.5">
              <span className="rounded bg-[#2563EB] px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-white">
                {post.category}
              </span>
              <span className="mono text-xs text-white/80">{post.readTime}</span>
              <span className="rounded bg-white/15 px-2 py-0.5 text-[11px] font-bold text-white">
                ✓ Fact Checked
              </span>
            </div>
            <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-[44px]" data-testid="blog-article-title">
              {post.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-white/85">{post.summary}</p>
          </div>
        </section>

        <section className="container-x max-w-4xl py-12">
          {/* Key Takeaways */}
          <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-6 shadow-sm">
            <p className="eyebrow flex items-center gap-2 text-[#2563EB]">
              <BookOpen size={16} /> Key Regulatory &amp; Financial Takeaways
            </p>
            <ul className="mt-4 space-y-2.5">
              {post.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm font-medium text-[#0F172A]">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#2563EB]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* NerdWallet-Style Table of Contents */}
          <div className="mt-8 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
              In This Briefing
            </p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {post.sections.map((sec, i) => (
                <li key={sec.heading}>
                  <a
                    href={`#sec-${i}`}
                    className="text-sm font-semibold text-[#2563EB] hover:underline"
                  >
                    {i + 1}. {sec.heading}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Body Sections with NerdWallet Left Accent Bar on H2 */}
          <div className="mt-10 space-y-8">
            {post.sections.map((sec, i) => (
              <div id={`sec-${i}`} key={sec.heading} className="border-t border-[#E2E8F0] pt-6">
                <h2 className="border-l-4 border-[#2563EB] pl-3 font-display text-2xl font-bold text-[#0F172A]">
                  {sec.heading}
                </h2>
                <p className="mt-3 text-[16px] leading-relaxed text-[#334155]">{sec.body}</p>
              </div>
            ))}
          </div>

          {/* Turnkey Concierge Callout */}
          <div className="mt-10 rounded-2xl border border-[#BFD9FF] bg-[#F2F7FF] p-5 shadow-sm sm:flex sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-[#0066FF] shadow-sm">
                <Sparkles size={18} />
              </span>
              <div>
                <p className="text-sm font-bold text-ink">Need white-glove execution for this?</p>
                <p className="text-xs text-ink2">
                  Our Turnkey Desks handle bank branch liaison, underwriting dockets, and RBI filings on guaranteed SLAs.
                </p>
              </div>
            </div>
            <Btn to="/pricing" size="sm" className="mt-3 sm:mt-0 shrink-0">
              Explore Turnkey Desks <ArrowRight size={14} />
            </Btn>
          </div>

          {/* Action CTA */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-white p-6 shadow-sm">
            <div>
              <p className="eyebrow flex items-center gap-1.5 text-[#0066FF]">
                <Sparkles size={14} /> Actionable Next Step
              </p>
              <p className="mt-1 font-display text-lg font-semibold text-ink">Put this framework into action</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Btn to={post.cta.to}>
                {post.cta.label} <ArrowRight size={16} />
              </Btn>
              <Btn to="/pricing" variant="ghost">
                FastTrack Concierge
              </Btn>
              <Btn to="/calculators" variant="ghost">
                Open Calculators
              </Btn>
            </div>
          </div>

          {/* Related Articles */}
          <div className="mt-14 border-t border-ink/10 pt-10">
            <h3 className="font-display text-xl font-semibold text-ink">Related Financial Briefings</h3>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {fallbackRelated.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/blog/${rel.slug}`}
                  className="card-flat group flex flex-col justify-between p-5 transition-[border-color,box-shadow] hover:border-[#0066FF]/40"
                >
                  <div>
                    <Badge tone="ok">{rel.category}</Badge>
                    <h4 className="mt-3 font-display text-base font-semibold text-ink group-hover:text-[#0066FF]">
                      {rel.title}
                    </h4>
                    <p className="mt-2 line-clamp-2 text-xs text-ink3">{rel.summary}</p>
                  </div>
                  <span className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-[#0066FF]">
                    Read <ArrowRight size={12} />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Back button and legal disclosure */}
          <div className="mt-12 border-t border-ink/10 pt-8">
            <BackBar fallback="/blog" label="Back to all 50 financial guides" />
            <Disclaimer className="mt-6" />
          </div>
        </section>
      </article>
    </Page>
  );
}
