import { ArrowRight } from 'lucide-react';
import { SafeImage } from '../components/SafeImage.tsx';
import {
  CREATIVE_PROCESS,
  GENERATED_IMAGES,
  STUDIO_ACHIEVEMENTS,
  STUDIO_TEAM,
} from '../data/studioContent.ts';
import type { RoutePath, StudioSettings } from '../types.ts';

interface AboutPageProps {
  settings: StudioSettings;
  onNavigate: (path: RoutePath) => void;
}

export function AboutPage({ settings, onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#F4F1EA] min-h-screen pt-28 md:pt-36 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        {/* Studio Intro */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-[#A6A49E]/45">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs tracking-[0.08em] text-[#777C68]">About the Studio</p>
            <h1 className="font-editorial text-5xl md:text-6xl leading-[1.03] text-[#171717]">
              Rooted in permanence, shaped by context.
            </h1>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <p className="text-sm md:text-[15px] leading-[1.75] text-[#171717]/80">
              Established in {settings.foundedYear} across {settings.city}, {settings.studioName}{' '}
              is an independent architectural practice uniting structural clarity, tactile interior
              craft, and restorative landscape architecture.
            </p>
          </div>
        </section>

        {/* Full-Width Architectural Spread */}
        <div className="mt-12 aspect-[21/9] overflow-hidden bg-[#E5E0D5]">
          <SafeImage
            src={GENERATED_IMAGES.courtyardResidence}
            alt="Limestone courtyard residence designed by ARCHÉ"
            fallbackTitle="Studio Monograph"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Mission & Vision Split */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-12 py-20 md:py-28 border-b border-[#A6A49E]/40">
          <div className="md:col-span-6 space-y-4">
            <p className="text-xs tracking-[0.08em] text-[#777C68]">01. Mission</p>
            <h2 className="font-editorial text-3xl md:text-4xl leading-[1.15]">
              To craft calm, structurally honest environments that outlast passing trends.
            </h2>
            <p className="text-sm md:text-[15px] leading-[1.75] text-[#171717]/75 max-w-lg pt-2">
              Every project begins with disciplined observation—sun angles, local stone quarries,
              acoustic stillness, and how human beings move through rooms over a lifetime.
            </p>
          </div>
          <div className="md:col-span-6 space-y-4">
            <p className="text-xs tracking-[0.08em] text-[#777C68]">02. Vision</p>
            <h2 className="font-editorial text-3xl md:text-4xl leading-[1.15]">
              Architecture that recedes into landscape while elevating everyday ritual.
            </h2>
            <p className="text-sm md:text-[15px] leading-[1.75] text-[#171717]/75 max-w-lg pt-2">
              Across private residences, boutique hospitality retreats, and cultural institutions,
              we pursue a quiet luxury measured by daylight quality, joinery precision, and thermal
              comfort.
            </p>
          </div>
        </section>

        {/* Creative Process */}
        <section className="py-20 md:py-28 border-b border-[#A6A49E]/40">
          <div className="mb-14 max-w-xl space-y-3">
            <p className="text-xs tracking-[0.08em] text-[#777C68]">03. Methodology</p>
            <h2 className="font-editorial text-4xl md:text-5xl leading-[1.08]">
              Creative Process
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {CREATIVE_PROCESS.map((item) => (
              <div
                key={item.step}
                className="border-t border-[#171717]/30 pt-6 space-y-3"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-tabular text-xs text-[#777C68]">{item.step}</span>
                  <span className="font-tabular text-[11px] text-[#171717]/55">
                    {item.duration}
                  </span>
                </div>
                <h3 className="font-editorial text-2xl text-[#171717]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#171717]/70">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Leadership Profiles (Editorial 3-column typographic layout) */}
        <section className="py-20 md:py-28 border-b border-[#A6A49E]/40">
          <div className="mb-14 space-y-3">
            <p className="text-xs tracking-[0.08em] text-[#777C68]">04. Leadership</p>
            <h2 className="font-editorial text-4xl md:text-5xl leading-[1.08]">
              Partners &amp; Principals
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {STUDIO_TEAM.map((member) => (
              <article key={member.name} className="space-y-5">
                <div className="aspect-[4/3] bg-[#171717] text-[#F4F1EA] flex flex-col justify-between p-8">
                  <span className="text-xs tracking-[0.08em] text-[#A6A49E]">
                    {member.office} Atelier
                  </span>
                  <span className="font-editorial text-6xl tracking-[0.08em] text-[#F4F1EA]/90">
                    {member.initials}
                  </span>
                  <span className="text-xs text-[#A6A49E]">{member.credentials}</span>
                </div>
                <div className="space-y-2">
                  <h3 className="font-editorial text-3xl text-[#171717]">{member.name}</h3>
                  <p className="text-xs text-[#777C68] tracking-[0.03em]">{member.role}</p>
                  <p className="text-sm leading-relaxed text-[#171717]/75 pt-1">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Studio Recognition Table */}
        <section className="py-20 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-xs tracking-[0.08em] text-[#777C68]">05. Recognition</p>
              <h2 className="font-editorial text-4xl text-[#171717]">Selected Awards</h2>
              <p className="text-sm text-[#171717]/70 leading-relaxed">
                {settings.awardsWon} international honors recognizing architectural clarity,
                adaptive restoration, and material craftsmanship.
              </p>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-2 text-sm font-medium border-b border-[#171717] pb-1 hover:text-[#777C68] hover:border-[#777C68] transition-colors cursor-pointer"
                >
                  Connect with our partners
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="lg:col-span-8 divide-y divide-[#A6A49E]/40 border-y border-[#A6A49E]/40">
              {STUDIO_ACHIEVEMENTS.map((award) => (
                <div
                  key={`${award.year}-${award.title}`}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 items-baseline"
                >
                  <span className="sm:col-span-2 font-tabular text-xs text-[#777C68]">
                    {award.year}
                  </span>
                  <span className="sm:col-span-7 font-editorial text-xl text-[#171717]">
                    {award.title}
                  </span>
                  <span className="sm:col-span-3 sm:text-right text-xs text-[#171717]/65">
                    {award.project}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
