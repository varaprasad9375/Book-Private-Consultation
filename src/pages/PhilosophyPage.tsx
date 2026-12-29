import { ArrowRight } from 'lucide-react';
import { SafeImage } from '../components/SafeImage.tsx';
import { GENERATED_IMAGES, PHILOSOPHY_PILLARS } from '../data/studioContent.ts';
import type { RoutePath } from '../types.ts';

interface PhilosophyPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function PhilosophyPage({ onNavigate }: PhilosophyPageProps) {
  return (
    <div className="bg-[#171717] text-[#F4F1EA] min-h-screen pt-28 md:pt-36 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        {/* Editorial Opening */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-[#F4F1EA]/15">
          <div className="lg:col-span-8 space-y-5">
            <p className="text-xs tracking-[0.08em] text-[#A6A49E]">Design Philosophy</p>
            <h1 className="font-editorial text-5xl md:text-7xl leading-[0.99] text-[#F4F1EA]">
              Stillness is an architectural material.
            </h1>
          </div>
          <div className="lg:col-span-4 flex items-end">
            <p className="text-sm md:text-[15px] leading-[1.75] text-[#A6A49E]">
              We strip back visual noise until only proportion, texture, natural illumination, and
              human comfort remain.
            </p>
          </div>
        </header>

        {/* Feature Image Pair */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 py-16">
          <div className="md:col-span-8 aspect-[16/10] overflow-hidden bg-[#242424]">
            <SafeImage
              src={GENERATED_IMAGES.botanicalSanctuary}
              alt="Architectural courtyard garden and reflecting basin"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:col-span-4 aspect-[4/5] md:aspect-auto overflow-hidden bg-[#242424]">
            <SafeImage
              src={GENERATED_IMAGES.atelierInterior}
              alt="Warm travertine hearth bathed in natural light"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        {/* Pillars */}
        <section className="divide-y divide-[#F4F1EA]/15 border-y border-[#F4F1EA]/15 my-8">
          {PHILOSOPHY_PILLARS.map((pillar) => (
            <div
              key={pillar.index}
              className="py-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline"
            >
              <span className="md:col-span-2 font-tabular text-xs text-[#A6A49E]">
                Principle {pillar.index}
              </span>
              <h2 className="md:col-span-4 font-editorial text-3xl md:text-4xl text-[#F4F1EA]">
                {pillar.title}
              </h2>
              <p className="md:col-span-6 text-sm md:text-[16px] leading-[1.75] text-[#A6A49E] max-w-xl">
                {pillar.body}
              </p>
            </div>
          ))}
        </section>

        {/* Closing Statement */}
        <section className="pt-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <h2 className="font-editorial text-4xl md:text-5xl leading-[1.08] text-[#F4F1EA]">
              Experience the philosophy through our built monograph.
            </h2>
            <p className="text-sm text-[#A6A49E]">
              Explore completed residences, galleries, hospitality retreats, and landscapes—or begin
              a conversation with our principals.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/projects')}
              className="inline-flex items-center gap-2 bg-[#F4F1EA] text-[#171717] px-6 py-3.5 text-xs font-medium tracking-[0.05em] hover:bg-white transition-colors cursor-pointer"
            >
              View Portfolio
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/book-consultation')}
              className="inline-flex items-center gap-2 border border-[#F4F1EA]/45 text-[#F4F1EA] px-6 py-3.5 text-xs font-medium tracking-[0.05em] hover:border-[#F4F1EA] transition-colors cursor-pointer"
            >
              Book Consultation
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
