import { count } from 'drizzle-orm';
import { db } from './index.ts';
import {
  categories,
  consultations,
  enquiries,
  projects,
  studioSettings,
} from './schema.ts';
import { GENERATED_IMAGES } from '../data/studioContent.ts';

const SEED_CATEGORIES = [
  {
    name: 'Residential Architecture',
    slug: 'residential-architecture',
    description: 'Private villas, courtyards, and serene alpine retreats.',
    sortOrder: 1,
  },
  {
    name: 'Commercial Architecture',
    slug: 'commercial-architecture',
    description: 'Headquarters, galleries, and enduring flagship environments.',
    sortOrder: 2,
  },
  {
    name: 'Interior Design',
    slug: 'interior-design',
    description: 'Tactile spatial interiors, bespoke millwork, and curated lighting.',
    sortOrder: 3,
  },
  {
    name: 'Hospitality',
    slug: 'hospitality',
    description: 'Cliffside retreats, boutique hotels, and restorative sanctuaries.',
    sortOrder: 4,
  },
  {
    name: 'Landscape Architecture',
    slug: 'landscape-architecture',
    description: 'Reflecting courts, botanical terraces, and passive land restoration.',
    sortOrder: 5,
  },
  {
    name: 'Institutional Projects',
    slug: 'institutional-projects',
    description: 'Museums, libraries, and contemplative civic architecture.',
    sortOrder: 6,
  },
];

let seedPromise: Promise<void> | null = null;

export async function ensureSeeded(): Promise<void> {
  if (seedPromise) return seedPromise;
  seedPromise = runSeed().catch((err) => {
    seedPromise = null;
    throw err;
  });
  return seedPromise;
}

async function runSeed() {
  const settingsCount = await db
    .select({ value: count() })
    .from(studioSettings);
  if ((settingsCount[0]?.value ?? 0) === 0) {
    await db.insert(studioSettings).values({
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
    });
  }

  const catCount = await db.select({ value: count() }).from(categories);
  if ((catCount[0]?.value ?? 0) === 0) {
    for (const cat of SEED_CATEGORIES) {
      await db.insert(categories).values(cat).onConflictDoNothing();
    }
  }

  const allCats = await db.select().from(categories);
  const catByName = new Map(allCats.map((c) => [c.name, c.id]));

  const projCount = await db.select({ value: count() }).from(projects);
  if ((projCount[0]?.value ?? 0) === 0) {
    const seedProjects = [
      {
        slug: 'villa-solis',
        title: 'Villa Solis',
        categoryId: catByName.get('Residential Architecture') ?? null,
        categoryName: 'Residential Architecture',
        location: 'Lake Como, Italy',
        year: '2025',
        areaSqm: '680 m²',
        client: 'Private Commission',
        shortDescription:
          'A cantilevered travertine and board-formed concrete pavilion hovering above a black-stone reflecting basin against misty alpine ridges.',
        concept:
          'Positioned along a natural granite ledge, Villa Solis pairs razor-thin horizontal roof slabs with deep frameless bronze glazing. The reflecting pool acts as a passive acoustic buffer and mirrors shifting mountain fog deep into the living volume.',
        materials: 'Roman travertine, board-formed architectural concrete, blackened bronze, smoked European oak, honed basalt.',
        coverImage: GENERATED_IMAGES.heroMonolith,
        galleryImages: [
          GENERATED_IMAGES.heroMonolith,
          GENERATED_IMAGES.atelierInterior,
          GENERATED_IMAGES.botanicalSanctuary,
        ],
        featured: true,
        status: 'published',
        sortOrder: 1,
      },
      {
        slug: 'casa-olivo',
        title: 'Casa Olivo',
        categoryId: catByName.get('Residential Architecture') ?? null,
        categoryName: 'Residential Architecture',
        location: 'Mallorca, Spain',
        year: '2024',
        areaSqm: '520 m²',
        client: 'Private Family Residence',
        shortDescription:
          'A warm limestone courtyard house orchestrated around a solitary mature olive tree and deeply shaded white oak loggias.',
        concept:
          'Rather than projecting outward, Casa Olivo turns inward to choreograph Mediterranean light across thick thermal stone walls. Diagonal afternoon shadows sweep across pale river gravel and honed concrete colonnades.',
        materials: 'Local Santanyí limestone, natural white oak soffits, lime-wash plaster, steel-framed glazing, river gravel.',
        coverImage: GENERATED_IMAGES.courtyardResidence,
        galleryImages: [
          GENERATED_IMAGES.courtyardResidence,
          GENERATED_IMAGES.atelierInterior,
          GENERATED_IMAGES.heroMonolith,
        ],
        featured: true,
        status: 'published',
        sortOrder: 2,
      },
      {
        slug: 'kunsthalle-nord',
        title: 'Kunsthalle Nord',
        categoryId: catByName.get('Institutional Projects') ?? null,
        categoryName: 'Institutional Projects',
        location: 'Basel, Switzerland',
        year: '2025',
        areaSqm: '2,400 m²',
        client: 'Nord Cultural Foundation',
        shortDescription:
          'Monumental contemporary exhibition atrium shaped by soaring fluted concrete vaults and continuous zenithal daylighting.',
        concept:
          'Designed to strip away visual distraction, Kunsthalle Nord allows sculpture and daylight to converse in uninterrupted stillness. Fluted concrete columns transfer structural load gracefully while softening gallery reverberation.',
        materials: 'Fluted cast-in-place concrete, honed travertine floor slabs, diffused triple-glazed skylight louvers, carved limestone seating.',
        coverImage: GENERATED_IMAGES.monographGallery,
        galleryImages: [
          GENERATED_IMAGES.monographGallery,
          GENERATED_IMAGES.heroMonolith,
          GENERATED_IMAGES.courtyardResidence,
        ],
        featured: true,
        status: 'published',
        sortOrder: 3,
      },
      {
        slug: 'atelier-lumen',
        title: 'Atelier Lumen',
        categoryId: catByName.get('Interior Design') ?? null,
        categoryName: 'Interior Design',
        location: 'Milan, Italy',
        year: '2024',
        areaSqm: '340 m²',
        client: 'Private Collector Residence',
        shortDescription:
          'Serene living sanctuary anchored by a monolithic honed travertine hearth, blackened bronze library shelving, and ivory linen drapery.',
        concept:
          'Every junction is concealed to celebrate pure material grain. Soft morning light enters through sheer flax curtains, grazing tactile bouclé seating and olive-toned wool accents framed by wide smoked oak planks.',
        materials: 'Honed vein-cut travertine, smoked oak flooring, patinated blackened bronze, Belgian linen, raw bouclé wool.',
        coverImage: GENERATED_IMAGES.atelierInterior,
        galleryImages: [
          GENERATED_IMAGES.atelierInterior,
          GENERATED_IMAGES.courtyardResidence,
          GENERATED_IMAGES.botanicalSanctuary,
        ],
        featured: true,
        status: 'published',
        sortOrder: 4,
      },
      {
        slug: 'kuro-cliff-pavilion',
        title: 'Kuro Cliff Pavilion',
        categoryId: catByName.get('Hospitality') ?? null,
        categoryName: 'Hospitality',
        location: 'Tenerife, Canary Islands',
        year: '2024',
        areaSqm: '1,150 m²',
        client: 'Kuro Retreats Group',
        shortDescription:
          'A coastal boutique retreat carved from volcanic stone and weathered cedar louvers extending over glassy Atlantic horizons.',
        concept:
          'Cantilevered 6.5 meters beyond the basalt ridge, the pavilion terrace floats over tidal swells. Vertical cedar fins filter intense afternoon sun while maintaining uninterrupted horizon sightlines from every suite.',
        materials: 'Hand-dressed volcanic basalt, weathered western red cedar louvers, marine-grade bronze glass, bush-hammered travertine.',
        coverImage: GENERATED_IMAGES.cliffPavilion,
        galleryImages: [
          GENERATED_IMAGES.cliffPavilion,
          GENERATED_IMAGES.heroMonolith,
          GENERATED_IMAGES.atelierInterior,
        ],
        featured: true,
        status: 'published',
        sortOrder: 5,
      },
      {
        slug: 'arashiyama-water-court',
        title: 'Arashiyama Water Court',
        categoryId: catByName.get('Landscape Architecture') ?? null,
        categoryName: 'Landscape Architecture',
        location: 'Kyoto, Japan',
        year: '2023',
        areaSqm: '910 m²',
        client: 'Kansai Botanical Trust',
        shortDescription:
          'A contemplative courtyard landscape where floating concrete slabs bridge a dark basalt reflecting basin lined with moss and grasses.',
        concept:
          'Inspired by stroll-garden compression and release, visitors navigate slowly across staggered stepping stones accompanied by filtered canopy light and the muted murmur of a spring-fed channel.',
        materials: 'Board-formed concrete stepping slabs, dark Kyoto basalt, mossy granite boulders, Japanese maple, native ferns.',
        coverImage: GENERATED_IMAGES.botanicalSanctuary,
        galleryImages: [
          GENERATED_IMAGES.botanicalSanctuary,
          GENERATED_IMAGES.courtyardResidence,
          GENERATED_IMAGES.cliffPavilion,
        ],
        featured: false,
        status: 'published',
        sortOrder: 6,
      },
      {
        slug: 'mercer-foundation-hq',
        title: 'Mercer Foundation HQ',
        categoryId: catByName.get('Commercial Architecture') ?? null,
        categoryName: 'Commercial Architecture',
        location: 'Zürich, Switzerland',
        year: '2023',
        areaSqm: '1,820 m²',
        client: 'Mercer Architectural Trust',
        shortDescription:
          'Quiet executive headquarters combining vaulted concrete collaboration halls with timber reading rooms and diffused north light.',
        concept:
          'Rejecting conventional glazed corporate towers, the foundation interior elevates calm focus through thick masonry thresholds, acoustic lime plaster ceilings, and generous public gallery circulation.',
        materials: 'Architectural precast concrete, Jura limestone, oiled ash joinery, acoustic mineral plaster.',
        coverImage: GENERATED_IMAGES.monographGallery,
        galleryImages: [
          GENERATED_IMAGES.monographGallery,
          GENERATED_IMAGES.atelierInterior,
        ],
        featured: false,
        status: 'published',
        sortOrder: 7,
      },
    ];

    for (const proj of seedProjects) {
      await db.insert(projects).values(proj).onConflictDoNothing();
    }
  }

  const enqCount = await db.select({ value: count() }).from(enquiries);
  if ((enqCount[0]?.value ?? 0) === 0) {
    await db.insert(enquiries).values([
      {
        fullName: 'Henrik Lindholm',
        email: 'henrik.lindholm@example.com',
        phone: '+46 8 501 22 14',
        projectType: 'Residential Architecture',
        estimatedBudget: '$2.5M – $5M',
        projectLocation: 'Gothenburg Archipelago, Sweden',
        message:
          'We recently acquired a coastal granite parcel facing west and are seeking a principal studio to lead masterplanning, residence design, and interiors.',
        status: 'new',
      },
      {
        fullName: 'Camille Laurent',
        email: 'c.laurent@example.com',
        phone: '+33 1 42 68 55 10',
        projectType: 'Interior Design',
        estimatedBudget: '$500K – $1M',
        projectLocation: 'Provence, France',
        message:
          'Restoring a 19th-century stone bastide with quiet contemporary interventions, custom oak millwork, and travertine bathing rooms.',
        status: 'reviewed',
      },
    ]);
  }

  const consCount = await db.select({ value: count() }).from(consultations);
  if ((consCount[0]?.value ?? 0) === 0) {
    await db.insert(consultations).values([
      {
        fullName: 'Sofia Moretti',
        email: 'sofia.moretti@example.com',
        phone: '+39 02 8941 2210',
        meetingType: 'Studio Visit',
        preferredDate: '2027-01-14',
        timeSlot: '11:00 AM',
        projectBrief:
          'Boutique gallery space and private residence renovation in Brera, Milan.',
        status: 'confirmed',
      },
      {
        fullName: 'Daniel Okafor',
        email: 'd.okafor@example.com',
        phone: '+44 20 7946 0821',
        meetingType: 'Video Call',
        preferredDate: '2027-01-19',
        timeSlot: '02:00 PM',
        projectBrief:
          'Feasibility consultation for a hillside hospitality retreat with 14 standalone pavilions.',
        status: 'pending',
      },
    ]);
  }
}
