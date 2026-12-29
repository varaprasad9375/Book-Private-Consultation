import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SafeImage } from '../components/SafeImage.tsx';
import type { Project, RoutePath } from '../types.ts';

interface ProjectDetailPageProps {
  project: Project;
  allProjects: Project[];
  onNavigate: (path: RoutePath) => void;
}

export function ProjectDetailPage({
  project,
  allProjects,
  onNavigate,
}: ProjectDetailPageProps) {
  const gallery =
    project.galleryImages && project.galleryImages.length > 0
      ? project.galleryImages
      : [project.coverImage];

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const nextProject =
    allProjects.length > 1
      ? allProjects[(currentIndex + 1) % allProjects.length]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % gallery.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + gallery.length) % gallery.length,
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, gallery.length]);

  return (
    <article className="bg-[#F4F1EA] min-h-screen pt-24 md:pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        {/* Back Breadcrumb */}
        <button
          type="button"
          onClick={() => onNavigate('/projects')}
          className="inline-flex items-center gap-2 text-xs tracking-[0.05em] text-[#171717]/70 hover:text-[#171717] mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Portfolio
        </button>

        {/* Title Header */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-[#A6A49E]/45">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs tracking-[0.08em] text-[#777C68]">
              {project.categoryName} · {project.year}
            </p>
            <h1 className="font-editorial text-5xl md:text-7xl leading-[0.98] text-[#171717]">
              {project.title}
            </h1>
          </div>
          <div className="lg:col-span-4 flex items-end">
            <p className="text-sm md:text-[15px] leading-relaxed text-[#171717]/80">
              {project.shortDescription}
            </p>
          </div>
        </header>

        {/* Hero Photograph */}
        <div
          onClick={() => setLightboxIndex(0)}
          className="mt-10 aspect-[16/9] overflow-hidden bg-[#E5E0D5] cursor-zoom-in group"
        >
          <SafeImage
            src={project.coverImage}
            alt={project.title}
            loading="eager"
            fallbackTitle={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
        </div>

        {/* Metadata Dossier Strip */}
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-b border-[#A6A49E]/40">
          <div>
            <dt className="text-xs text-[#777C68] mb-1">Location</dt>
            <dd className="text-sm font-medium text-[#171717]">{project.location}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#777C68] mb-1">Completion Year</dt>
            <dd className="font-tabular text-sm font-medium text-[#171717]">{project.year}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#777C68] mb-1">Built Area</dt>
            <dd className="font-tabular text-sm font-medium text-[#171717]">
              {project.areaSqm || 'Upon request'}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#777C68] mb-1">Client</dt>
            <dd className="text-sm font-medium text-[#171717]">{project.client}</dd>
          </div>
        </dl>

        {/* Architectural Narrative */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-16 md:py-24">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-editorial text-3xl md:text-4xl text-[#171717]">
              Architectural Concept
            </h2>
            <p className="text-base md:text-[17px] leading-[1.75] text-[#171717]/80 max-w-2xl">
              {project.concept}
            </p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 space-y-5">
            <h2 className="font-editorial text-2xl md:text-3xl text-[#171717]">
              Materials &amp; Finishes
            </h2>
            <p className="text-sm md:text-[15px] leading-[1.75] text-[#171717]/75">
              {project.materials}
            </p>
            <div className="pt-4">
              <button
                type="button"
                onClick={() => onNavigate('/book-consultation')}
                className="px-6 py-3 bg-[#171717] text-[#F4F1EA] text-xs font-medium tracking-[0.05em] hover:bg-[#777C68] transition-colors cursor-pointer"
              >
                Discuss a Similar Commission
              </button>
            </div>
          </div>
        </section>

        {/* Project Gallery Grid */}
        <section className="space-y-8 pb-20">
          <div className="flex items-baseline justify-between border-b border-[#A6A49E]/40 pb-4">
            <h2 className="font-editorial text-3xl text-[#171717]">Gallery Plates</h2>
            <span className="font-tabular text-xs text-[#171717]/60">
              {gallery.length} Photographs
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {gallery.map((imgUrl, i) => (
              <button
                key={`${imgUrl}-${i}`}
                type="button"
                onClick={() => setLightboxIndex(i)}
                className={`overflow-hidden bg-[#E5E0D5] cursor-zoom-in group text-left ${
                  i === 0 && gallery.length % 2 === 1 ? 'md:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <SafeImage
                  src={imgUrl}
                  alt={`${project.title} gallery view ${i + 1}`}
                  fallbackTitle={`${project.title} — Plate ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </button>
            ))}
          </div>
        </section>

        {/* Next Project Navigation */}
        {nextProject && (
          <section
            onClick={() => onNavigate(`/projects/${nextProject.slug}`)}
            className="border-t border-[#A6A49E]/45 pt-12 flex flex-col md:flex-row md:items-end justify-between gap-6 cursor-pointer group"
          >
            <div className="space-y-2">
              <p className="text-xs tracking-[0.08em] text-[#777C68]">Next Project</p>
              <h3 className="font-editorial text-4xl md:text-5xl text-[#171717] group-hover:text-[#777C68] transition-colors">
                {nextProject.title}
              </h3>
              <p className="text-xs text-[#171717]/65">
                {nextProject.categoryName} · {nextProject.location} · {nextProject.year}
              </p>
            </div>
            <span className="inline-flex items-center gap-2 text-sm font-medium border-b border-[#171717] pb-1">
              Open monograph
              <ArrowRight className="w-4 h-4" />
            </span>
          </section>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#171717]/95 flex items-center justify-center p-4 md:p-10"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 w-11 h-11 flex items-center justify-center text-[#F4F1EA] hover:bg-[#F4F1EA]/10 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          {gallery.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex - 1 + gallery.length) % gallery.length);
                }}
                className="absolute left-4 md:left-8 w-12 h-12 flex items-center justify-center text-[#F4F1EA] hover:bg-[#F4F1EA]/10 cursor-pointer"
              >
                <ChevronLeft className="w-7 h-7" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % gallery.length);
                }}
                className="absolute right-4 md:right-8 w-12 h-12 flex items-center justify-center text-[#F4F1EA] hover:bg-[#F4F1EA]/10 cursor-pointer"
              >
                <ChevronRight className="w-7 h-7" />
              </button>
            </>
          )}

          <div
            className="max-w-6xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <SafeImage
              src={gallery[lightboxIndex] || project.coverImage}
              alt={`${project.title} full view`}
              className="max-h-[80vh] w-auto object-contain"
            />
            <p className="text-xs text-[#A6A49E] font-tabular">
              {project.title} · Plate {lightboxIndex + 1} / {gallery.length}
            </p>
          </div>
        </div>
      )}
    </article>
  );
}
