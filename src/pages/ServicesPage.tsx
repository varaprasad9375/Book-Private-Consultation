import { ArrowRight } from 'lucide-react';
import { SafeImage } from '../components/SafeImage.tsx';
import { SERVICES_LIST } from '../data/studioContent.ts';
import type { RoutePath } from '../types.ts';

interface ServicesPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div className="bg-[#F4F1EA] min-h-screen pt-28 md:pt-36 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16 border-b border-[#A6A49E]/45">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs tracking-[0.08em] text-[#777C68]">Capabilities</p>
            <h1 className="font-editorial text-5xl md:text-6xl leading-[1.03] text-[#171717]">
              Services &amp; Disciplines
            </h1>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <p className="text-sm md:text-[15px] leading-relaxed text-[#171717]/75 max-w-md">
              We guide every commission from initial site study through architectural structure,
              custom interior craft, landscaping, and handover supervision.
            </p>
          </div>
        </header>

        <div className="divide-y divide-[#A6A49E]/40">
          {SERVICES_LIST.map((service, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <section
                key={service.index}
                className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                <div
                  className={`lg:col-span-6 overflow-hidden bg-[#E5E0D5] aspect-[16/10] ${
                    reversed ? 'lg:order-2' : ''
                  }`}
                >
                  <SafeImage
                    src={service.image}
                    alt={service.title}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div
                  className={`lg:col-span-6 space-y-5 ${
                    reversed ? 'lg:order-1' : ''
                  }`}
                >
                  <p className="font-tabular text-xs text-[#777C68]">
                    Discipline {service.index}
                  </p>
                  <h2 className="font-editorial text-4xl md:text-5xl leading-[1.08] text-[#171717]">
                    {service.title}
                  </h2>
                  <p className="text-sm md:text-[16px] leading-[1.75] text-[#171717]/80 max-w-xl">
                    {service.summary}
                  </p>
                  <p className="text-xs text-[#777C68] tracking-[0.02em] pt-2">
                    {service.deliverables}
                  </p>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => onNavigate('/book-consultation')}
                      className="inline-flex items-center gap-2 text-sm font-medium border-b border-[#171717] pb-1 hover:text-[#777C68] hover:border-[#777C68] transition-colors cursor-pointer"
                    >
                      Inquire about {service.title}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
