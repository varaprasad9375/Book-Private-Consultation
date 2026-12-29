import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Footer } from './components/Footer.tsx';
import { Header } from './components/Header.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { AdminDashboardPage } from './pages/AdminDashboardPage.tsx';
import { AdminLoginPage } from './pages/AdminLoginPage.tsx';
import { BookConsultationPage } from './pages/BookConsultationPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { PhilosophyPage } from './pages/PhilosophyPage.tsx';
import { PressPage } from './pages/PressPage.tsx';
import { ProjectDetailPage } from './pages/ProjectDetailPage.tsx';
import { ProjectsPage } from './pages/ProjectsPage.tsx';
import { ServicesPage } from './pages/ServicesPage.tsx';
import type {
  AdminProfile,
  Category,
  Project,
  RoutePath,
  StudioSettings,
} from './types.ts';

const DEFAULT_SETTINGS: StudioSettings = {
  studioName: 'ARCHÉ',
  tagline: 'Architecture Beyond Boundaries.',
  email: 'studio@arche-architects.com',
  phone: '+41 44 580 24 90',
  address: 'Talstrasse 83, 8001 Zürich',
  city: 'Zürich · Milan · Kyoto',
  instagramUrl: 'https://instagram.com',
  linkedinUrl: 'https://linkedin.com',
  pinterestUrl: 'https://pinterest.com',
  foundedYear: '2011',
  completedProjects: '118',
  awardsWon: '34',
  countriesServed: '16',
};

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(
    () => window.location.pathname || '/',
  );
  const [projects, setProjects] = useState<Project[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [settings, setSettings] = useState<StudioSettings>(DEFAULT_SETTINGS);
  const [booting, setBooting] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Admin auth session held strictly in memory (never localStorage)
  const [admin, setAdmin] = useState<AdminProfile | null>(null);

  const loadBootstrap = useCallback(async () => {
    try {
      const res = await fetch('/api/bootstrap');
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.projects)) setProjects(data.projects);
      if (Array.isArray(data.categories)) setCategories(data.categories);
      if (data.settings) setSettings(data.settings);
    } catch {
      // Retain default studio state if offline
    } finally {
      setBooting(false);
    }
  }, []);

  useEffect(() => {
    loadBootstrap();
  }, [loadBootstrap]);

  useEffect(() => {
    const onPopState = () => setCurrentPath(window.location.pathname || '/');
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigate = useCallback((path: RoutePath) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Admin route renders outside the public chrome
  if (currentPath.startsWith('/admin')) {
    if (!admin) {
      return (
        <AdminLoginPage
          onAuthenticated={(profile) => setAdmin(profile)}
          onNavigate={navigate}
        />
      );
    }
    return (
      <AdminDashboardPage
        admin={admin}
        onLogout={() => setAdmin(null)}
        onNavigate={navigate}
        onDataChanged={loadBootstrap}
      />
    );
  }

  const projectMatch = currentPath.startsWith('/projects/')
    ? projects.find((p) => p.slug === currentPath.replace('/projects/', ''))
    : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1EA] text-[#171717]">
      {/* Branded initial loading screen */}
      {booting && (
        <div
          aria-live="polite"
          className="fixed inset-0 z-50 bg-[#171717] text-[#F4F1EA] flex flex-col items-center justify-center gap-3 transition-opacity duration-500"
        >
          <span className="font-editorial text-4xl md:text-5xl tracking-[0.22em]">
            {settings.studioName}
          </span>
          <span className="text-xs tracking-[0.14em] text-[#A6A49E]">
            Architecture &amp; Interiors
          </span>
        </div>
      )}

      <Header
        currentPath={currentPath}
        onNavigate={navigate}
        studioName={settings.studioName}
      />

      <main className="flex-1">
        {currentPath === '/' && (
          <HomePage projects={projects} settings={settings} onNavigate={navigate} />
        )}
        {currentPath === '/projects' && (
          <ProjectsPage
            projects={projects}
            categories={categories}
            onNavigate={navigate}
          />
        )}
        {currentPath.startsWith('/projects/') &&
          (projectMatch ? (
            <ProjectDetailPage
              project={projectMatch}
              allProjects={projects}
              onNavigate={navigate}
            />
          ) : (
            <div className="pt-40 pb-28 px-6 text-center space-y-5">
              <h1 className="font-editorial text-4xl">Project not found</h1>
              <p className="text-sm text-[#171717]/70">
                This monograph entry may have been archived or moved.
              </p>
              <button
                type="button"
                onClick={() => navigate('/projects')}
                className="px-6 py-3 bg-[#171717] text-[#F4F1EA] text-xs font-medium tracking-[0.05em] cursor-pointer"
              >
                Return to Portfolio
              </button>
            </div>
          ))}
        {currentPath === '/about' && (
          <AboutPage settings={settings} onNavigate={navigate} />
        )}
        {currentPath === '/services' && <ServicesPage onNavigate={navigate} />}
        {currentPath === '/philosophy' && <PhilosophyPage onNavigate={navigate} />}
        {currentPath === '/press' && (
          <PressPage settings={settings} onNavigate={navigate} />
        )}
        {currentPath === '/contact' && (
          <ContactPage
            settings={settings}
            categories={categories}
            onNavigate={navigate}
          />
        )}
        {currentPath === '/book-consultation' && (
          <BookConsultationPage onNavigate={navigate} />
        )}
        {![
          '/',
          '/projects',
          '/about',
          '/services',
          '/philosophy',
          '/press',
          '/contact',
          '/book-consultation',
        ].includes(currentPath) &&
          !currentPath.startsWith('/projects/') && (
            <HomePage projects={projects} settings={settings} onNavigate={navigate} />
          )}
      </main>

      <Footer settings={settings} onNavigate={navigate} />

      {/* Back to top button */}
      {showBackToTop && (
        <button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-30 w-11 h-11 bg-[#171717] text-[#F4F1EA] flex items-center justify-center hover:bg-[#777C68] transition-colors shadow-sm cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
