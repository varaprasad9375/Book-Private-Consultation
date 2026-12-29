import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { RoutePath } from '../types.ts';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: RoutePath) => void;
  studioName: string;
}

const NAV_LINKS: Array<{ label: string; path: RoutePath }> = [
  { label: 'Projects', path: '/projects' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Philosophy', path: '/philosophy' },
  { label: 'Press', path: '/press' },
  { label: 'Contact', path: '/contact' },
];

export function Header({ currentPath, onNavigate, studioName }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = currentPath === '/';
  const transparentMode = isHome && !scrolled && !menuOpen;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (path: RoutePath) => {
    setMenuOpen(false);
    onNavigate(path);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          transparentMode
            ? 'bg-gradient-to-b from-[#171717]/65 to-transparent text-[#F4F1EA]'
            : 'bg-[#F4F1EA]/95 backdrop-blur-md text-[#171717] border-b border-[#A6A49E]/30'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('/')}
            className="font-editorial text-2xl md:text-[26px] font-medium tracking-[0.14em] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#777C68]"
          >
            {studioName}
          </button>

          {/* Zone 2: 5 concise single-line links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8 text-[13px] tracking-[0.04em]"
          >
            {NAV_LINKS.map((link) => {
              const active =
                currentPath === link.path ||
                (link.path === '/projects' && currentPath.startsWith('/projects/'));
              return (
                <button
                  key={link.path}
                  type="button"
                  onClick={() => handleNavClick(link.path)}
                  className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#777C68] ${
                    active ? 'opacity-100 font-medium' : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  {link.label}
                  <span
                    className={`block h-[1px] mt-0.5 transition-transform duration-300 origin-left ${
                      transparentMode ? 'bg-[#F4F1EA]' : 'bg-[#171717]'
                    } ${active ? 'scale-x-100' : 'scale-x-0'}`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA + mobile drawer toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick('/book-consultation')}
              className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[12px] font-medium tracking-[0.05em] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#777C68] ${
                transparentMode
                  ? 'bg-[#F4F1EA] text-[#171717] hover:bg-white'
                  : 'bg-[#171717] text-[#F4F1EA] hover:bg-[#777C68]'
              }`}
            >
              Book Consultation
            </button>
            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#777C68]"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-30 bg-[#171717] text-[#F4F1EA] pt-24 px-8 pb-10 flex flex-col justify-between lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#F4F1EA]/15">
            <button
              type="button"
              onClick={() => handleNavClick('/')}
              className="py-5 text-left font-editorial text-3xl tracking-wide hover:text-[#A6A49E] transition-colors"
            >
              Home
            </button>
            {NAV_LINKS.map((link) => (
              <button
                key={link.path}
                type="button"
                onClick={() => handleNavClick(link.path)}
                className="py-5 text-left font-editorial text-3xl tracking-wide hover:text-[#A6A49E] transition-colors"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNavClick('/book-consultation')}
              className="py-5 text-left font-editorial text-3xl tracking-wide text-[#A6A49E] hover:text-[#F4F1EA] transition-colors"
            >
              Book Consultation
            </button>
          </nav>

          <div className="flex items-center justify-between text-xs text-[#A6A49E] border-t border-[#F4F1EA]/15 pt-6">
            <span>Zürich · Milan · Kyoto</span>
            <button
              type="button"
              onClick={() => handleNavClick('/admin')}
              className="underline underline-offset-4 hover:text-[#F4F1EA]"
            >
              Admin Portal
            </button>
          </div>
        </div>
      )}
    </>
  );
}
