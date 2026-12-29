import { ArrowUpRight } from 'lucide-react';
import type { RoutePath, StudioSettings } from '../types.ts';

interface FooterProps {
  settings: StudioSettings;
  onNavigate: (path: RoutePath) => void;
}

export function Footer({ settings, onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#171717] text-[#F4F1EA] border-t border-[#F4F1EA]/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#F4F1EA]/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-6">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="font-editorial text-4xl md:text-5xl tracking-[0.14em] text-[#F4F1EA] cursor-pointer"
            >
              {settings.studioName}
            </button>
            <p className="text-[#A6A49E] text-sm leading-relaxed max-w-sm">
              {settings.tagline} Independent architectural and interior practice shaping timeless
              spaces across {settings.city}.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/book-consultation')}
                className="inline-flex items-center gap-2 border-b border-[#F4F1EA]/60 pb-1 text-sm hover:border-[#F4F1EA] transition-colors cursor-pointer"
              >
                Schedule a private consultation
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-xs text-[#A6A49E] tracking-[0.06em]">Practice</p>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Selected Projects', path: '/projects' as RoutePath },
                { label: 'About the Studio', path: '/about' as RoutePath },
                { label: 'Services & Scope', path: '/services' as RoutePath },
                { label: 'Design Philosophy', path: '/philosophy' as RoutePath },
                { label: 'Press & Media', path: '/press' as RoutePath },
                { label: 'Contact & Enquiries', path: '/contact' as RoutePath },
              ].map((item) => (
                <li key={item.path}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.path)}
                    className="text-[#F4F1EA]/80 hover:text-white transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-xs text-[#A6A49E] tracking-[0.06em]">Studio Atelier</p>
            <div className="space-y-2 text-sm text-[#F4F1EA]/85">
              <p>{settings.address}</p>
              <p>
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-white underline underline-offset-4 decoration-[#A6A49E]/40"
                >
                  {settings.email}
                </a>
              </p>
              <p className="font-tabular text-[#A6A49E]">{settings.phone}</p>
            </div>
            <div className="flex items-center gap-5 pt-3 text-xs text-[#A6A49E]">
              {settings.instagramUrl && (
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#F4F1EA] transition-colors"
                >
                  Instagram
                </a>
              )}
              {settings.linkedinUrl && (
                <a
                  href={settings.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#F4F1EA] transition-colors"
                >
                  LinkedIn
                </a>
              )}
              {settings.pinterestUrl && (
                <a
                  href={settings.pinterestUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#F4F1EA] transition-colors"
                >
                  Pinterest
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A6A49E]">
          <p>
            © {new Date().getFullYear()} {settings.studioName} Architecture &amp; Interiors. All
            rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span>Established {settings.foundedYear}</span>
            <button
              type="button"
              onClick={() => onNavigate('/admin')}
              className="hover:text-[#F4F1EA] underline underline-offset-4 decoration-[#A6A49E]/40 transition-colors cursor-pointer"
            >
              Admin Portal
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
