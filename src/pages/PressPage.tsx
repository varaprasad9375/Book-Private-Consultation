import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, X } from 'lucide-react';
import { SafeImage } from '../components/SafeImage.tsx';
import { PRESS_PUBLICATIONS, STUDIO_ACHIEVEMENTS } from '../data/studioContent.ts';
import type { PressPublication, RoutePath, StudioSettings } from '../types.ts';

interface PressPageProps {
  settings: StudioSettings;
  onNavigate: (path: RoutePath) => void;
}

type FilterKey = 'all' | 'cover' | 'review' | 'award';

export function PressPage({ settings, onNavigate }: PressPageProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [activeItem, setActiveItem] = useState<PressPublication | null>(null);

  const items = PRESS_PUBLICATIONS as unknown as PressPublication[];
  const featuredCover = items[0]!;

  const covers = useMemo(
    () => items.filter((item) => item.kind === 'cover'),
    [items],
  );
  const reviews = useMemo(
    () => items.filter((item) => item.kind === 'review'),
    [items],
  );
  const awards = useMemo(
    () => items.filter((item) => item.kind === 'award'),
    [items],
  );

  useEffect(() => {
    if (!activeItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeItem]);

  return (
    <div className="bg-[#F4F1EA] min-h-screen pt-28 md:pt-36 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        {/* Editorial Page Header */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#A6A49E]/45">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs tracking-[0.08em] text-[#777C68]">
              Press &amp; Media Publications
            </p>
            <h1 className="font-editorial text-5xl md:text-6xl leading-[1.03] text-[#171717]">
              Critical Reviews, Covers &amp; Honors
            </h1>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <p className="text-sm md:text-[15px] leading-relaxed text-[#171717]/75 max-w-md">
              An editorial archive documenting monographs, magazine cover stories, independent
              architectural criticism, and international awards across our built work.
            </p>
          </div>
        </header>

        {/* Featured Cover Spotlight */}
        <section
          onClick={() => setActiveItem(featuredCover)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch py-14 border-b border-[#A6A49E]/40 cursor-pointer group"
        >
          <div className="lg:col-span-7 overflow-hidden bg-[#171717] relative aspect-[16/10] lg:aspect-auto lg:min-h-[440px]">
            <SafeImage
              src={featuredCover.image}
              alt={`${featuredCover.publication} — ${featuredCover.title}`}
              loading="eager"
              fallbackTitle={featuredCover.publication}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-transparent to-[#171717]/35"
            />
            <div className="absolute top-6 left-6 right-6 flex items-baseline justify-between text-[#F4F1EA]">
              <span className="font-editorial text-2xl md:text-3xl tracking-[0.18em]">
                {featuredCover.publication}
              </span>
              <span className="font-tabular text-xs text-[#F4F1EA]/85">
                {featuredCover.issue}
              </span>
            </div>
            <div className="absolute bottom-6 left-6 right-6 text-[#F4F1EA]">
              <p className="text-xs tracking-[0.06em] text-[#F4F1EA]/80 mb-1">
                Featured Cover Story · {featuredCover.date}
              </p>
              <p className="font-editorial text-3xl md:text-4xl">{featuredCover.title}</p>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-8 py-2">
            <div className="space-y-5">
              <p className="text-xs tracking-[0.08em] text-[#777C68]">
                Cover Monograph · {featuredCover.featuredProject}
              </p>
              <blockquote className="font-editorial italic text-2xl md:text-3xl leading-[1.3] text-[#171717]">
                “{featuredCover.quote}”
              </blockquote>
              <p className="text-sm leading-relaxed text-[#171717]/75">
                {featuredCover.subtitle} Reviewed by {featuredCover.author}.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-[#A6A49E]/35">
              <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.05em] text-[#171717] border-b border-[#171717] pb-1 group-hover:text-[#777C68] group-hover:border-[#777C68] transition-colors">
                <BookOpen className="w-3.5 h-3.5" />
                Read excerpt
              </span>
              {featuredCover.projectSlug && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigate(`/projects/${featuredCover.projectSlug!}`);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs text-[#777C68] hover:text-[#171717] transition-colors cursor-pointer"
                >
                  View {featuredCover.featuredProject}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter press and publications"
          className="flex flex-wrap items-center gap-x-7 gap-y-3 py-8 border-b border-[#A6A49E]/35 mb-14"
        >
          {(
            [
              { key: 'all', label: `All Publications (${items.length})` },
              { key: 'cover', label: `Magazine Covers (${covers.length})` },
              { key: 'review', label: `Architectural Reviews (${reviews.length})` },
              { key: 'award', label: `Awards & Honors (${awards.length})` },
            ] as const
          ).map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`text-xs md:text-[13px] tracking-[0.03em] pb-1 border-b transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-[#171717] border-[#171717] font-medium'
                    : 'text-[#171717]/60 border-transparent hover:text-[#171717] hover:border-[#A6A49E]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 1. Magazine Covers Section */}
        {(filter === 'all' || filter === 'cover') && (
          <section className="mb-20 md:mb-24 space-y-10">
            <div className="flex items-baseline justify-between border-b border-[#A6A49E]/30 pb-3">
              <h2 className="font-editorial text-3xl md:text-4xl text-[#171717]">
                Magazine Covers
              </h2>
              <span className="font-tabular text-xs text-[#777C68]">
                0{covers.length} Featured Issues
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {covers.map((item) => (
                <article
                  key={item.id}
                  onClick={() => setActiveItem(item)}
                  className="group cursor-pointer space-y-4"
                >
                  {/* Print Magazine Cover Composition */}
                  <div className="relative aspect-[3/4] bg-[#171717] overflow-hidden flex flex-col justify-between p-6 text-[#F4F1EA]">
                    <SafeImage
                      src={item.image}
                      alt={`${item.publication} magazine cover`}
                      fallbackTitle={item.publication}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-b from-[#171717]/70 via-[#171717]/15 to-[#171717]/88"
                    />
                    <div className="relative z-10 text-center border-b border-[#F4F1EA]/35 pb-3 space-y-1">
                      <p
                        className={`text-[#F4F1EA] leading-none ${
                          item.mastheadStyle === 'tracked'
                            ? 'text-xl md:text-2xl tracking-[0.26em] font-light'
                            : 'font-editorial text-2xl md:text-3xl tracking-[0.06em]'
                        }`}
                      >
                        {item.publication}
                      </p>
                      <p className="font-tabular text-[11px] text-[#F4F1EA]/75">{item.issue}</p>
                    </div>
                    <div className="relative z-10 space-y-1.5">
                      <p className="text-[11px] text-[#F4F1EA]/75 tracking-[0.06em]">
                        {item.featuredProject} · {item.year}
                      </p>
                      <h3 className="font-editorial text-2xl md:text-3xl leading-[1.08]">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-1.5 border-b border-[#A6A49E]/35 pb-4">
                    <div className="flex items-baseline justify-between gap-2 text-xs text-[#777C68]">
                      <span>{item.author}</span>
                      <span className="font-tabular">{item.date}</span>
                    </div>
                    <p className="text-sm text-[#171717]/75 leading-relaxed line-clamp-2">
                      {item.subtitle}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* 2. Architectural Review Articles */}
        {(filter === 'all' || filter === 'review') && (
          <section className="mb-20 md:mb-24 space-y-8">
            <div className="flex items-baseline justify-between border-b border-[#A6A49E]/30 pb-3">
              <h2 className="font-editorial text-3xl md:text-4xl text-[#171717]">
                Architectural Reviews &amp; Essays
              </h2>
              <span className="font-tabular text-xs text-[#777C68]">
                0{reviews.length} Selected Articles
              </span>
            </div>

            <div className="divide-y divide-[#A6A49E]/40 border-b border-[#A6A49E]/40">
              {reviews.map((article) => (
                <article
                  key={article.id}
                  onClick={() => setActiveItem(article)}
                  className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center group cursor-pointer hover:bg-white/55 transition-colors px-2 -mx-2"
                >
                  <div className="md:col-span-3 aspect-[4/3] overflow-hidden bg-[#E5E0D5]">
                    <SafeImage
                      src={article.image}
                      alt={article.title}
                      fallbackTitle={article.publication}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="md:col-span-7 space-y-2.5">
                    <p className="text-xs text-[#777C68] tracking-[0.04em]">
                      <span
                        className={
                          article.mastheadStyle === 'italic' ? 'font-editorial italic text-sm' : ''
                        }
                      >
                        {article.publication}
                      </span>{' '}
                      · {article.date} · By {article.author}
                    </p>
                    <h3 className="font-editorial text-3xl md:text-4xl text-[#171717] group-hover:text-[#777C68] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-sm text-[#171717]/75 leading-relaxed max-w-2xl">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="md:col-span-2 flex md:justify-end items-center gap-1.5 text-xs font-medium text-[#171717]">
                    <span className="border-b border-[#171717]/50 pb-0.5">Read review</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* 3. Awards & Honors Ledger */}
        {(filter === 'all' || filter === 'award') && (
          <section className="mb-20 space-y-10">
            <div className="flex items-baseline justify-between border-b border-[#A6A49E]/30 pb-3">
              <h2 className="font-editorial text-3xl md:text-4xl text-[#171717]">
                Awards &amp; Honors
              </h2>
              <span className="font-tabular text-xs text-[#777C68]">
                {settings.awardsWon} Total Distinctions
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
              {awards.map((award) => (
                <article
                  key={award.id}
                  onClick={() => setActiveItem(award)}
                  className="bg-white border border-[#A6A49E]/35 p-7 flex flex-col justify-between gap-6 cursor-pointer group hover:border-[#171717] transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-baseline justify-between gap-3 text-xs text-[#777C68]">
                      <span>{award.publication}</span>
                      <span className="font-tabular">{award.year}</span>
                    </div>
                    <h3 className="font-editorial text-2xl leading-[1.2] text-[#171717] group-hover:text-[#777C68] transition-colors">
                      {award.title}
                    </h3>
                    <p className="text-sm text-[#171717]/70 leading-relaxed">
                      {award.subtitle}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-[#A6A49E]/25 text-xs text-[#171717]/65">
                    <span>{award.featuredProject}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#171717]/50 group-hover:text-[#171717]" />
                  </div>
                </article>
              ))}
            </div>

            {/* Archive Index Table */}
            <div className="divide-y divide-[#A6A49E]/40 border-y border-[#A6A49E]/40">
              {STUDIO_ACHIEVEMENTS.map((entry) => (
                <div
                  key={`${entry.year}-${entry.title}`}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 items-baseline"
                >
                  <span className="sm:col-span-2 font-tabular text-xs text-[#777C68]">
                    {entry.year}
                  </span>
                  <span className="sm:col-span-7 font-editorial text-xl text-[#171717]">
                    {entry.title}
                  </span>
                  <span className="sm:col-span-3 sm:text-right text-xs text-[#171717]/65">
                    {entry.project}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Press Inquiries Strip */}
        <section className="bg-[#171717] text-[#F4F1EA] p-10 md:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs tracking-[0.08em] text-[#A6A49E]">Editorial &amp; Media Desk</p>
            <h2 className="font-editorial text-3xl md:text-4xl">
              High-resolution monograph imagery &amp; interview requests.
            </h2>
            <p className="text-sm text-[#A6A49E]">
              Journalists, curators, and exhibition organizers may reach our press desk directly at{' '}
              <a
                href={`mailto:${settings.email}`}
                className="text-[#F4F1EA] underline underline-offset-4"
              >
                {settings.email}
              </a>
              .
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-2 bg-[#F4F1EA] text-[#171717] px-7 py-3.5 text-xs font-medium tracking-[0.06em] hover:bg-white transition-colors cursor-pointer self-start lg:self-auto whitespace-nowrap shrink-0"
          >
            Request Media Kit
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      </div>

      {/* Editorial Reader Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#171717]/80 flex items-center justify-center p-4 md:p-8"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="bg-[#F4F1EA] text-[#171717] w-full max-w-3xl max-h-[90vh] overflow-y-auto border border-[#A6A49E]/45"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-[#171717] overflow-hidden">
              <SafeImage
                src={activeItem.image}
                alt={activeItem.title}
                fallbackTitle={activeItem.publication}
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#171717]/75 via-transparent to-[#171717]/30"
              />
              <button
                type="button"
                aria-label="Close article reader"
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-[#171717]/70 text-[#F4F1EA] flex items-center justify-center hover:bg-[#171717] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-5 left-6 right-6 text-[#F4F1EA]">
                <p className="text-xs tracking-[0.06em] text-[#F4F1EA]/80">
                  {activeItem.publication} · {activeItem.issue} · {activeItem.date}
                </p>
              </div>
            </div>

            <div className="p-8 md:p-12 space-y-6">
              <div className="space-y-2 border-b border-[#A6A49E]/35 pb-5">
                <h2 className="font-editorial text-4xl leading-[1.08]">{activeItem.title}</h2>
                <p className="text-xs text-[#777C68]">
                  By {activeItem.author} · Featuring {activeItem.featuredProject}
                </p>
              </div>

              <blockquote className="font-editorial italic text-2xl leading-[1.35] text-[#171717] py-2">
                “{activeItem.quote}”
              </blockquote>

              <div className="space-y-4 text-sm md:text-[15px] leading-[1.8] text-[#171717]/80">
                {activeItem.body.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-6 border-t border-[#A6A49E]/35 flex flex-wrap items-center justify-between gap-4">
                {activeItem.projectSlug ? (
                  <button
                    type="button"
                    onClick={() => {
                      const slug = activeItem.projectSlug!;
                      setActiveItem(null);
                      onNavigate(`/projects/${slug}`);
                    }}
                    className="inline-flex items-center gap-2 bg-[#171717] text-[#F4F1EA] px-6 py-3 text-xs font-medium tracking-[0.05em] hover:bg-[#777C68] transition-colors cursor-pointer"
                  >
                    Explore {activeItem.featuredProject}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <span />
                )}
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  className="text-xs text-[#171717]/70 hover:text-[#171717] underline underline-offset-4 cursor-pointer"
                >
                  Close reader
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
