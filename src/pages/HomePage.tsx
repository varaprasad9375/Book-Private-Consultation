import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SafeImage } from '../components/SafeImage.tsx';
import {
  GENERATED_IMAGES,
  PHILOSOPHY_PILLARS,
  PRESS_PUBLICATIONS,
  SERVICES_LIST,
} from '../data/studioContent.ts';
import type { Project, RoutePath, StudioSettings } from '../types.ts';

interface HomePageProps {
  projects: Project[];
  settings: StudioSettings;
  onNavigate: (path: RoutePath) => void;
}

export function HomePage({ projects, settings, onNavigate }: HomePageProps) {
  const featured = projects.filter((p) => p.featured);
  const displayProjects = featured.length >= 4 ? featured.slice(0, 5) : projects.slice(0, 5);
  const heroImage = displayProjects[0]?.coverImage || GENERATED_IMAGES.heroMonolith;

  return (
    <div className="bg-[#F4F1EA] text-[#171717]">
      {/* 1. Full-Screen Architectural Hero */}
      <section className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden bg-[#171717]">
        <SafeImage
          src={heroImage}
          alt="Villa Solis cantilevered travertine residence at twilight"
          loading="eager"
          fallbackTitle={settings.studioName}
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171717]/88 via-[#171717]/38 to-[#171717]/25"
        />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-10 pt-32 pb-14 md:pb-20 text-[#F4F1EA]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-6">
              <p className="text-xs md:text-[13px] tracking-[0.08em] text-[#F4F1EA]/80">
                {settings.city} · Established {settings.foundedYear}
              </p>
              <h1 className="font-editorial text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.98] font-normal tracking-[-0.01em] max-w-3xl">
                {settings.tagline}
              </h1>
            </div>
            <div className="lg:col-span-4 lg:pb-2 space-y-6">
              <p className="text-sm md:text-[15px] leading-relaxed text-[#F4F1EA]/85 max-w-sm">
                An independent architecture and interior practice crafting serene residences,
                cultural sanctuaries, and landscapes defined by light, stone, and quiet permanence.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/projects')}
                  className="inline-flex items-center gap-2.5 bg-[#F4F1EA] text-[#171717] px-6 py-3 text-xs font-medium tracking-[0.05em] hover:bg-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Explore Portfolio
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/book-consultation')}
                  className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.05em] text-[#F4F1EA] border-b border-[#F4F1EA]/60 pb-1 hover:border-[#F4F1EA] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Book Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Studio Introduction — Asymmetric Editorial Split */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs tracking-[0.08em] text-[#777C68] mb-3">01. The Practice</p>
            <h2 className="font-editorial text-3xl md:text-4xl leading-[1.15] text-[#171717]">
              Spaces conceived for stillness, proportion, and enduring craft.
            </h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 space-y-6">
            <p className="text-base md:text-[18px] leading-[1.7] text-[#171717]/85 max-w-2xl">
              Founded in {settings.foundedYear}, {settings.studioName} operates at the intersection
              of structural architecture, bespoke interior design, and landscape ecology. Working
              closely with regional quarries, timber masters, and private patrons, each commission
              evolves directly from its climate, horizon, and daily ritual.
            </p>
            <div className="flex flex-wrap items-center gap-8 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="inline-flex items-center gap-2 text-sm font-medium border-b border-[#171717] pb-1 hover:text-[#777C68] hover:border-[#777C68] transition-colors cursor-pointer"
              >
                Read about our studio
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/philosophy')}
                className="inline-flex items-center gap-2 text-sm text-[#171717]/75 border-b border-[#A6A49E] pb-1 hover:text-[#171717] hover:border-[#171717] transition-colors cursor-pointer"
              >
                Design Philosophy
              </button>
            </div>
          </div>
        </div>

        {/* Studio Metrics Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-20 pt-10 border-t border-[#A6A49E]/45">
          {[
            { value: settings.completedProjects, label: 'Completed Commissions' },
            { value: settings.awardsWon, label: 'International Awards' },
            { value: settings.countriesServed, label: 'Countries Built In' },
            { value: settings.foundedYear, label: 'Studio Founded' },
          ].map((stat) => (
            <div key={stat.label} className="space-y-1.5">
              <p className="font-editorial text-4xl md:text-5xl text-[#171717] tabular-nums">
                {stat.value}
              </p>
              <p className="text-xs text-[#171717]/65 tracking-[0.03em]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Subtle Editorial Marquee Ribbon */}
      <div
        aria-hidden="true"
        className="border-y border-[#A6A49E]/35 py-4 overflow-hidden bg-[#ECE8DF]"
      >
        <div className="animate-marquee text-xs tracking-[0.14em] text-[#171717]/70 whitespace-nowrap">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="mx-8">
              Residential Architecture · Commercial Spaces · Interior Design · Hospitality ·
              Landscape Architecture · Institutional Works
            </span>
          ))}
        </div>
      </div>

      {/* 4. Featured Projects — Asymmetrical Magazine Grid */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 py-24 md:py-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs tracking-[0.08em] text-[#777C68] mb-3">02. Selected Monograph</p>
            <h2 className="font-editorial text-4xl md:text-5xl leading-[1.08]">
              Featured Projects
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/projects')}
            className="inline-flex items-center gap-2 text-sm font-medium border-b border-[#171717] pb-1 self-start md:self-auto hover:text-[#777C68] hover:border-[#777C68] transition-colors cursor-pointer"
          >
            View all works ({projects.length})
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-x-10">
          {displayProjects.map((project, index) => {
            const layoutClass =
              index === 0
                ? 'md:col-span-8'
                : index === 1
                  ? 'md:col-span-4 md:mt-20'
                  : index === 2
                    ? 'md:col-span-5'
                    : index === 3
                      ? 'md:col-span-7 md:-mt-10'
                      : 'md:col-span-12 lg:col-span-10 lg:col-start-2';

            const aspectClass =
              index === 0
                ? 'aspect-[16/10]'
                : index === 1
                  ? 'aspect-[4/5]'
                  : index === 2
                    ? 'aspect-[4/5]'
                    : index === 3
                      ? 'aspect-[16/10]'
                      : 'aspect-[21/9]';

            return (
              <article
                key={project.id}
                className={`group cursor-pointer ${layoutClass}`}
                onClick={() => onNavigate(`/projects/${project.slug}`)}
              >
                <div className={`overflow-hidden bg-[#E5E0D5] ${aspectClass}`}>
                  <SafeImage
                    src={project.coverImage}
                    alt={`${project.title} — ${project.location}`}
                    fallbackTitle={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="pt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#A6A49E]/35 pb-4">
                  <div>
                    <h3 className="font-editorial text-2xl md:text-3xl text-[#171717] group-hover:text-[#777C68] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-[#171717]/65 mt-1">
                      {project.categoryName} · {project.location}
                    </p>
                  </div>
                  <span className="font-tabular text-xs text-[#171717]/60 shrink-0">
                    {project.year}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. Services Overview — Editorial Index on Crisp White */}
      <section className="bg-white border-y border-[#A6A49E]/30 py-24 md:py-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
            <div className="lg:col-span-5">
              <p className="text-xs tracking-[0.08em] text-[#777C68] mb-3">03. Disciplines</p>
              <h2 className="font-editorial text-4xl md:text-5xl leading-[1.08]">
                Comprehensive architectural direction.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:col-start-8 flex flex-col justify-end gap-5">
              <p className="text-sm md:text-[15px] leading-relaxed text-[#171717]/75">
                Every commission benefits from integrated oversight—uniting site masterplanning,
                structural articulation, custom interiors, and landscape choreography under one
                studio roof.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="inline-flex items-center gap-2 text-sm font-medium border-b border-[#171717] pb-1 self-start hover:text-[#777C68] hover:border-[#777C68] transition-colors cursor-pointer"
              >
                Explore all 8 services
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="divide-y divide-[#A6A49E]/35 border-t border-[#A6A49E]/35">
            {SERVICES_LIST.slice(0, 6).map((service) => (
              <button
                key={service.index}
                type="button"
                onClick={() => onNavigate('/services')}
                className="w-full py-6 md:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-center text-left group cursor-pointer hover:bg-[#F4F1EA]/55 transition-colors px-2"
              >
                <span className="md:col-span-1 font-tabular text-xs text-[#777C68]">
                  {service.index}
                </span>
                <span className="md:col-span-4 font-editorial text-2xl md:text-3xl text-[#171717] group-hover:translate-x-1 transition-transform">
                  {service.title}
                </span>
                <span className="md:col-span-6 text-sm text-[#171717]/70 leading-relaxed">
                  {service.summary}
                </span>
                <span className="md:col-span-1 flex md:justify-end text-[#171717]/50 group-hover:text-[#171717] transition-colors">
                  <ArrowUpRight className="w-5 h-5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Design Philosophy — Dark Charcoal Contrast Band */}
      <section className="bg-[#171717] text-[#F4F1EA] py-24 md:py-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 overflow-hidden">
              <SafeImage
                src={GENERATED_IMAGES.monographGallery}
                alt="Fluted concrete gallery vaults illuminated by natural skylight"
                fallbackTitle="Design Philosophy"
                className="w-full h-full min-h-[380px] object-cover"
              />
            </div>
            <div className="lg:col-span-6 flex flex-col justify-between gap-12">
              <div className="space-y-5">
                <p className="text-xs tracking-[0.08em] text-[#A6A49E]">04. Philosophy</p>
                <h2 className="font-editorial text-4xl md:text-5xl leading-[1.08]">
                  Light, weight, and the honest grain of matter.
                </h2>
                <p className="text-sm md:text-[15px] leading-relaxed text-[#A6A49E] max-w-xl">
                  We believe memorable architecture emerges not from visual excess, but from the
                  calibrated tension between mass and daylight, shelter and horizon.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 border-t border-[#F4F1EA]/15 pt-8">
                {PHILOSOPHY_PILLARS.slice(0, 4).map((pillar) => (
                  <div key={pillar.index} className="space-y-2">
                    <p className="text-xs text-[#A6A49E] font-tabular">{pillar.index}</p>
                    <h3 className="font-editorial text-xl text-[#F4F1EA]">{pillar.title}</h3>
                    <p className="text-xs leading-relaxed text-[#A6A49E]">{pillar.body}</p>
                  </div>
                ))}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('/philosophy')}
                  className="inline-flex items-center gap-2 text-sm text-[#F4F1EA] border-b border-[#F4F1EA]/60 pb-1 hover:border-[#F4F1EA] transition-colors cursor-pointer"
                >
                  Read our full philosophy
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Press & Media Publications Highlight */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 pt-24 md:pt-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs tracking-[0.08em] text-[#777C68] mb-3">
              05. Press &amp; Recognition
            </p>
            <h2 className="font-editorial text-4xl md:text-5xl leading-[1.08]">
              Featured in Print &amp; Criticism
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/press')}
            className="inline-flex items-center gap-2 text-sm font-medium border-b border-[#171717] pb-1 self-start md:self-auto hover:text-[#777C68] hover:border-[#777C68] transition-colors cursor-pointer"
          >
            View Press &amp; Media
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRESS_PUBLICATIONS.filter((p) => p.kind === 'cover').map((pub) => (
            <article
              key={pub.id}
              onClick={() => onNavigate('/press')}
              className="group cursor-pointer space-y-4"
            >
              <div className="relative aspect-[3/4] bg-[#171717] overflow-hidden flex flex-col justify-between p-6 text-[#F4F1EA]">
                <SafeImage
                  src={pub.image}
                  alt={`${pub.publication} cover story`}
                  fallbackTitle={pub.publication}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-[#171717]/70 via-[#171717]/15 to-[#171717]/88"
                />
                <div className="relative z-10 text-center border-b border-[#F4F1EA]/35 pb-2.5">
                  <p
                    className={`text-[#F4F1EA] leading-none ${
                      pub.mastheadStyle === 'tracked'
                        ? 'text-lg tracking-[0.26em] font-light'
                        : 'font-editorial text-2xl tracking-[0.06em]'
                    }`}
                  >
                    {pub.publication}
                  </p>
                  <p className="font-tabular text-[11px] text-[#F4F1EA]/75 mt-1">{pub.issue}</p>
                </div>
                <div className="relative z-10 space-y-1">
                  <p className="text-[11px] text-[#F4F1EA]/75">{pub.featuredProject}</p>
                  <h3 className="font-editorial text-2xl leading-[1.1]">{pub.title}</h3>
                </div>
              </div>
              <div className="flex items-baseline justify-between gap-3 border-b border-[#A6A49E]/35 pb-3 text-xs text-[#171717]/70">
                <span className="truncate">{pub.author}</span>
                <span className="font-tabular shrink-0">{pub.date}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 8. Client Enquiry Call-to-Action */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border-t border-[#A6A49E]/45 pt-16">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs tracking-[0.08em] text-[#777C68]">06. Commissions</p>
            <h2 className="font-editorial text-4xl md:text-6xl leading-[1.04]">
              Let us shape your next enduring space.
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center lg:items-start xl:items-center gap-4 lg:justify-end">
            <button
              type="button"
              onClick={() => onNavigate('/book-consultation')}
              className="px-7 py-3.5 bg-[#171717] text-[#F4F1EA] text-xs font-medium tracking-[0.06em] hover:bg-[#777C68] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Book Consultation
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="px-7 py-3.5 border border-[#171717] text-[#171717] text-xs font-medium tracking-[0.06em] hover:bg-[#171717] hover:text-[#F4F1EA] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Send an Enquiry
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
