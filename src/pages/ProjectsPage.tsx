import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SafeImage } from '../components/SafeImage.tsx';
import type { Category, Project, RoutePath } from '../types.ts';

interface ProjectsPageProps {
  projects: Project[];
  categories: Category[];
  onNavigate: (path: RoutePath) => void;
}

export function ProjectsPage({ projects, categories, onNavigate }: ProjectsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filterNames = useMemo(() => {
    const names = categories.map((c) => c.name);
    if (names.length === 0) {
      return Array.from(new Set(projects.map((p) => p.categoryName)));
    }
    return names;
  }, [categories, projects]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.categoryName === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <div className="bg-[#F4F1EA] min-h-screen pt-28 md:pt-36 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        {/* Page Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#A6A49E]/45">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs tracking-[0.08em] text-[#777C68]">Selected Monograph</p>
            <h1 className="font-editorial text-5xl md:text-6xl leading-[1.02] text-[#171717]">
              Projects &amp; Built Works
            </h1>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <p className="text-sm md:text-[15px] leading-relaxed text-[#171717]/75 max-w-md">
              A curated archive of residential, commercial, cultural, hospitality, and landscape
              commissions shaped around natural light and honest material craft.
            </p>
          </div>
        </div>

        {/* Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-x-6 gap-y-3 py-8 border-b border-[#A6A49E]/30 mb-14"
        >
          {['All', ...filterNames].map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs md:text-[13px] tracking-[0.03em] pb-1 border-b transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-[#171717] border-[#171717] font-medium'
                    : 'text-[#171717]/60 border-transparent hover:text-[#171717] hover:border-[#A6A49E]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Asymmetrical Portfolio Gallery */}
        {filtered.length === 0 ? (
          <div className="py-24 text-center space-y-4">
            <p className="font-editorial text-3xl text-[#171717]/75">
              No projects published in this category yet.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="text-sm border-b border-[#171717] pb-1 hover:text-[#777C68] hover:border-[#777C68] cursor-pointer"
            >
              Show all projects
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-10 gap-y-16">
            {filtered.map((project, idx) => {
              const span =
                idx % 4 === 0
                  ? 'md:col-span-7'
                  : idx % 4 === 1
                    ? 'md:col-span-5 md:mt-10'
                    : idx % 4 === 2
                      ? 'md:col-span-5'
                      : 'md:col-span-7 md:-mt-6';

              const ratio =
                idx % 4 === 0 || idx % 4 === 3 ? 'aspect-[16/10]' : 'aspect-[4/5]';

              return (
                <article
                  key={project.id}
                  onClick={() => onNavigate(`/projects/${project.slug}`)}
                  className={`group cursor-pointer ${span}`}
                >
                  <div className={`relative overflow-hidden bg-[#E5E0D5] ${ratio}`}>
                    <SafeImage
                      src={project.coverImage}
                      alt={`${project.title} — ${project.categoryName}`}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="pt-4 pb-4 border-b border-[#A6A49E]/40 flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <h2 className="font-editorial text-2xl md:text-3xl text-[#171717] group-hover:text-[#777C68] transition-colors">
                        {project.title}
                      </h2>
                      <p className="text-xs text-[#171717]/65">
                        {project.categoryName} · {project.location}
                        {project.areaSqm ? ` · ${project.areaSqm}` : ''}
                      </p>
                      <p className="text-sm text-[#171717]/75 leading-relaxed max-w-lg pt-1 line-clamp-2">
                        {project.shortDescription}
                      </p>
                    </div>
                    <div className="flex flex-col items-end shrink-0 gap-2 pt-1">
                      <span className="font-tabular text-xs text-[#171717]/60">
                        {project.year}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#171717]/45 group-hover:text-[#171717] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
