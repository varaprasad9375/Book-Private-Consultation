export const GENERATED_IMAGES = {
  heroMonolith: '/src/assets/images/hero_monolith_villa_1798561760379.jpg',
  courtyardResidence: '/src/assets/images/proj_courtyard_residence_1798561755067.jpg',
  monographGallery: '/src/assets/images/proj_monograph_gallery_1798561756102.jpg',
  atelierInterior: '/src/assets/images/proj_atelier_interior_1798561760571.jpg',
  cliffPavilion: '/src/assets/images/proj_cliff_pavilion_1798561762792.jpg',
  botanicalSanctuary: '/src/assets/images/proj_botanical_sanctuary_1798561762722.jpg',
} as const;

export const SERVICES_LIST = [
  {
    index: '01',
    title: 'Architectural Design',
    summary:
      'From early feasibility and massing studies through detailed construction documentation for residences, cultural buildings, and commercial landmarks.',
    deliverables: 'Concept Design · Schematic Planning · Permit Sets · Site Supervision',
    image: GENERATED_IMAGES.heroMonolith,
  },
  {
    index: '02',
    title: 'Interior Design',
    summary:
      'Spatial interiors conceived as an extension of the building envelope—harmonizing custom millwork, tactile stone, linen upholstery, and diffused daylight.',
    deliverables: 'Spatial Planning · Bespoke Millwork · Material Palettes · Lighting Direction',
    image: GENERATED_IMAGES.atelierInterior,
  },
  {
    index: '03',
    title: 'Residential Planning',
    summary:
      'Private villas, hillside retreats, and urban townhouses orchestrated around privacy, seasonal sun paths, and effortless daily rituals.',
    deliverables: 'Site Analysis · Courtyard Sequencing · Landscape Integration · Turnkey Oversight',
    image: GENERATED_IMAGES.courtyardResidence,
  },
  {
    index: '04',
    title: 'Commercial Design',
    summary:
      'Headquarters, galleries, and flagship retail spaces engineered with acoustic clarity, enduring materials, and unmistakable brand permanence.',
    deliverables: 'Brand Spatial Strategy · Workspace Systems · Retail Architecture · Wayfinding',
    image: GENERATED_IMAGES.monographGallery,
  },
  {
    index: '05',
    title: 'Landscape Architecture',
    summary:
      'Contemplative gardens, reflecting basins, and native botanical corridors that anchor architecture seamlessly into surrounding topography.',
    deliverables: 'Master Grading · Water Courts · Native Planting · Exterior Lighting',
    image: GENERATED_IMAGES.botanicalSanctuary,
  },
  {
    index: '06',
    title: 'Renovation & Restoration',
    summary:
      'Sensitive adaptive reuse of heritage structures, preserving original masonry and craft while introducing quiet contemporary infrastructure.',
    deliverables: 'Heritage Audits · Structural Retrofits · Material Conservation · Modernization',
    image: GENERATED_IMAGES.courtyardResidence,
  },
  {
    index: '07',
    title: '3D Visualization',
    summary:
      'Photorealistic daylight studies, tactile material mockups, and physical architectural scale models allowing clients to inhabit spaces prior to groundbreak.',
    deliverables: 'Daylight Simulations · Editorial Stills · Walkthrough Films · Scale Models',
    image: GENERATED_IMAGES.cliffPavilion,
  },
  {
    index: '08',
    title: 'Project Consultation',
    summary:
      'Independent advisory on land acquisition, zoning potential, contractor procurement, budget forecasting, and architectural due diligence.',
    deliverables: 'Plot Evaluation · Feasibility Reports · Cost Frameworks · Design Reviews',
    image: GENERATED_IMAGES.monographGallery,
  },
] as const;

export const PHILOSOPHY_PILLARS = [
  {
    index: '01',
    title: 'Context-Driven Architecture',
    body: 'Every site carries its own wind, stone, horizon, and memory. We begin by listening—drawing geometry directly from topography rather than imposing foreign forms.',
  },
  {
    index: '02',
    title: 'Sustainable Permanence',
    body: 'The most responsible building is one designed to endure for generations. Passive thermal mass, deep shading overhangs, and regional stone reduce lifetime energy demand.',
  },
  {
    index: '03',
    title: 'Functionality & Restraint',
    body: 'Clarity is earned through editing. When proportion, circulation, and storage resolve effortlessly, ornament becomes unnecessary.',
  },
  {
    index: '04',
    title: 'Material Honesty',
    body: 'We work with unfinished limestone, board-formed concrete, smoked white oak, and patinated bronze—surfaces that deepen in character alongside time and touch.',
  },
  {
    index: '05',
    title: 'Choreographed Natural Light',
    body: 'Daylight is our primary building material. Recessed oculi, timber louvers, and reflecting courts animate rooms quietly from dawn until twilight.',
  },
  {
    index: '06',
    title: 'Human-Centred Quietude',
    body: 'Measured acoustics, intuitive thresholds, and tactile warmth foster calm spaces where people gather, work, reflect, and belong.',
  },
] as const;

export const STUDIO_TEAM = [
  {
    name: 'Elena Lindqvist',
    role: 'Founding Partner & Principal Architect',
    credentials: 'M.Arch ETH Zürich · SIA',
    bio: 'Leads international residential and cultural commissions with a disciplined focus on monolith construction, alpine topography, and natural illumination.',
    office: 'Zürich',
    initials: 'EL',
  },
  {
    name: 'Matteo Ferretti',
    role: 'Partner, Interior Architecture',
    credentials: 'Politecnico di Milano',
    bio: 'Directs bespoke furniture fabrication, stone quarrying partnerships, and atmospheric material curation across residential and hospitality portfolios.',
    office: 'Milan',
    initials: 'MF',
  },
  {
    name: 'Kenji Takahashi',
    role: 'Director of Landscape & Spatial Systems',
    credentials: 'M.L.A Kyoto University',
    bio: 'Integrates architectural water courts, native ecological restoration, and passive climatic courtyards into every studio masterplan.',
    office: 'Kyoto',
    initials: 'KT',
  },
] as const;

export const CREATIVE_PROCESS = [
  {
    step: '01',
    title: 'Site Immersion & Brief',
    duration: 'Weeks 1–4',
    description:
      'On-site solar, acoustic, and geological surveys paired with deep client conversations to frame spatial ambitions and budget clarity.',
  },
  {
    step: '02',
    title: 'Concept & Massing',
    duration: 'Weeks 5–10',
    description:
      'Physical plaster models, charcoal plans, and daylight studies establish primary volumes, thresholds, and landscape dialogue.',
  },
  {
    step: '03',
    title: 'Materiality & Detailing',
    duration: 'Weeks 11–20',
    description:
      'Quarried stone samples, custom joinery elevations, lighting grids, and engineering coordination converge into buildable blueprints.',
  },
  {
    step: '04',
    title: 'Craft & Handover',
    duration: 'Construction Phase',
    description:
      'Regular site walkthroughs alongside master masons and fabricators safeguard tolerances until final furnishing and handover.',
  },
] as const;

export const STUDIO_ACHIEVEMENTS = [
  { year: '2025', title: 'European Prize for Contemporary Architecture', project: 'Kunsthalle Nord' },
  { year: '2024', title: 'Architectural Digest AD100 International', project: 'Studio Recognition' },
  { year: '2024', title: 'World Architecture Festival — Villa Shortlist', project: 'Villa Solis' },
  { year: '2023', title: 'Swiss Timber & Stone Craft Award', project: 'Casa Olivo' },
  { year: '2022', title: 'Dezeen Awards — Hospitality Building of the Year', project: 'Kuro Cliff Pavilion' },
] as const;

export const MEETING_TYPES = [
  {
    value: 'Studio Visit',
    subtitle: 'In-person monograph review at our Zürich or Milan atelier',
    duration: '60 min',
  },
  {
    value: 'Video Call',
    subtitle: 'Private digital briefing with our founding partners',
    duration: '45 min',
  },
  {
    value: 'Site Walkthrough',
    subtitle: 'Preliminary spatial assessment at your property location',
    duration: '90 min',
  },
] as const;

export const TIME_SLOTS = [
  '09:30 AM',
  '11:00 AM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
] as const;

export const BUDGET_RANGES = [
  '$250K – $500K',
  '$500K – $1M',
  '$1M – $2.5M',
  '$2.5M – $5M',
  '$5M+',
  'Undisclosed',
] as const;

export const PRESS_PUBLICATIONS = [
  {
    id: 'el-croquis-231',
    kind: 'cover' as const,
    publication: 'EL CROQUIS',
    mastheadStyle: 'tracked' as const,
    issue: 'Issue 231 · Winter',
    date: 'February 2026',
    year: '2026',
    title: 'Horizon as Structure',
    subtitle: 'Monograph cover feature examining cantilevered concrete and alpine light across Villa Solis.',
    author: 'Prof. Lukas Meyer',
    excerpt:
      'ARCHÉ reduces residential shelter to two razor-thin planes suspended between stone ledge and reflecting water.',
    body: [
      'Across Lake Como, contemporary residences frequently compete for spectacle with glass gymnastics. Villa Solis chooses the opposite discipline: horizontal stillness anchored into granite.',
      'In this thirty-two-page monograph dossier, El Croquis documents how the studio coordinated cast-in-place travertine formwork tolerances under four millimeters so water reflections become an uninterrupted interior ceiling plane.',
      'Rather than framing nature as a passive backdrop behind heavy mullions, the building calibrates fog, wind, and twilight as active structural materials.',
    ],
    quote:
      'A rare contemporary house that achieves monumentality not through height or ornament, but through calibrated silence.',
    featuredProject: 'Villa Solis',
    projectSlug: 'villa-solis',
    image: GENERATED_IMAGES.heroMonolith,
  },
  {
    id: 'domus-1109',
    kind: 'cover' as const,
    publication: 'DOMUS',
    mastheadStyle: 'serif' as const,
    issue: 'No. 1109 · Milan',
    date: 'November 2025',
    year: '2025',
    title: 'The Quiet Vault',
    subtitle: 'Kunsthalle Nord reimagines civic gallery silence through fluted concrete acoustics.',
    author: 'Beatrice Conti',
    excerpt:
      'Fluted vaults diffuse zenithal northern daylight into an even mineral wash while quieting footsteps across the exhibition hall.',
    body: [
      'Institutional museums often oscillate between neutral white-cube anonymity and loud sculptural ego. At Kunsthalle Nord in Basel, ARCHÉ strikes a poised third path drawn from Roman masonry and Swiss structural rigor.',
      'Each curved concrete rib acts simultaneously as rainwater channel, acoustic baffle, and solar louver. Visitors enter from compressed travertine thresholds into a luminous central court bathed in shifting cloud shadow.',
    ],
    quote:
      'When daylight is sculpted with this much patience, every sculpture inside the room appears to breathe.',
    featuredProject: 'Kunsthalle Nord',
    projectSlug: 'kunsthalle-nord',
    image: GENERATED_IMAGES.monographGallery,
  },
  {
    id: 'ad-100-collector',
    kind: 'cover' as const,
    publication: 'ARCHITECTURAL DIGEST',
    mastheadStyle: 'serif' as const,
    issue: 'AD100 Annual Edition',
    date: 'September 2025',
    year: '2025',
    title: 'Living in Warm Stone',
    subtitle: 'Inside Atelier Lumen, a Milanese collector residence composed from vein-cut travertine and Belgian flax.',
    author: 'Claire Deschamps',
    excerpt:
      'Soft morning light drifts through floor-to-ceiling sheer linen, illuminating blackened bronze joinery and monolithic hearth geometry.',
    body: [
      'Named to the AD100 International list for a second consecutive year, ARCHÉ’s interior architecture resists fleeting styling trends in favor of raw tactile permanence.',
      'In Atelier Lumen, every threshold transitions seamlessly between wide smoked oak planks and unfilled Roman travertine. Even library hardware was sand-cast in small batches outside Brescia to patinate organically over decades of touch.',
    ],
    quote:
      'Luxury stripped down to honest grain, generous daylight, and furniture low enough to honor the horizon.',
    featuredProject: 'Atelier Lumen',
    projectSlug: 'atelier-lumen',
    image: GENERATED_IMAGES.atelierInterior,
  },
  {
    id: 'detail-review-courtyard',
    kind: 'review' as const,
    publication: 'DETAIL Magazine',
    mastheadStyle: 'tracked' as const,
    issue: 'Vol. 65 · Courtyard Typologies',
    date: 'January 2026',
    year: '2026',
    title: 'Thermal Mass Without Nostalgia',
    subtitle: 'Technical review of load-bearing Santanyí limestone walls and recessed oak soffits at Casa Olivo.',
    author: 'Martin Gruber',
    excerpt:
      'Thick hand-dressed stone walls lower peak summer interior temperatures by 6.4 °C without mechanical over-sizing.',
    body: [
      'Casa Olivo demonstrates how vernacular Mediterranean courtyard massing can operate at peak modern thermal performance. Deep recessed loggias shield south-facing steel glazing from high zenith sun while admitting low winter warmth.',
      'Drainage scuppers disappear behind shadow gaps cut into the monolithic parapet, leaving only clean shadow lines slicing across pale river gravel and a solitary olive tree.',
    ],
    quote:
      'An exemplary synthesis of passive climatic intelligence and razor-sharp joinery.',
    featuredProject: 'Casa Olivo',
    projectSlug: 'casa-olivo',
    image: GENERATED_IMAGES.courtyardResidence,
  },
  {
    id: 'arch-review-cliff',
    kind: 'review' as const,
    publication: 'The Architectural Review',
    mastheadStyle: 'italic' as const,
    issue: 'Issue 1528 · Coastal Edges',
    date: 'August 2025',
    year: '2025',
    title: 'Anchored in Basalt',
    subtitle: 'Critical essay on Kuro Cliff Pavilion’s 6.5-meter structural cantilever above Atlantic swells.',
    author: 'Hannah O’Sullivan',
    excerpt:
      'Rather than flattening the volcanic ridge, vertical cedar louvers echo cliff striations while sheltering guests from coastal trade winds.',
    body: [
      'Coastal hospitality frequently destroys the very geology it sells. At Kuro Cliff Pavilion in Tenerife, ARCHÉ stepped foundations directly onto existing lava shelves, leaving native scrub undisturbed beneath the hovering travertine deck.',
      'As dusk settles, warm timber slats filter interior light softly across the tidal cove, avoiding the harsh glare typical of glass resort facades.',
    ],
    quote:
      'The pavilion does not conquer the cliff; it pauses along its edge with remarkable humility.',
    featuredProject: 'Kuro Cliff Pavilion',
    projectSlug: 'kuro-cliff-pavilion',
    image: GENERATED_IMAGES.cliffPavilion,
  },
  {
    id: 'monocle-landscape-essay',
    kind: 'review' as const,
    publication: 'MONOCLE',
    mastheadStyle: 'tracked' as const,
    issue: 'Design Directory · Kyoto',
    date: 'May 2025',
    year: '2025',
    title: 'Stepping Between Water and Moss',
    subtitle: 'How Arashiyama Water Court brings Swiss structural calm into a Japanese stroll garden.',
    author: 'Kenichi Sato',
    excerpt:
      'Board-formed concrete stepping stones appear to float above dark basalt basins, slowing pedestrian pace to the rhythm of breathing.',
    body: [
      'Landscape commissions are too often treated as leftover landscaping after construction ends. Here, water planes, granite boulders, and maple canopies were modeled simultaneously with the adjacent pavilion.',
      'During heavy autumn rains, overflow channels animate the basin edge softly before replenishing subterranean irrigation cisterns beneath the gravel terrace.',
    ],
    quote:
      'A masterclass in pacing—every step frames a quieter composition than the last.',
    featuredProject: 'Arashiyama Water Court',
    projectSlug: 'arashiyama-water-court',
    image: GENERATED_IMAGES.botanicalSanctuary,
  },
  {
    id: 'award-european-prize',
    kind: 'award' as const,
    publication: 'European Prize for Architecture',
    mastheadStyle: 'serif' as const,
    issue: 'Jury Citation · Winner',
    date: 'October 2025',
    year: '2025',
    title: 'Grand Jury Laureate — Cultural Architecture',
    subtitle: 'Awarded to Kunsthalle Nord for exemplary acoustic restraint and daylight permanence.',
    author: 'International Jury Panel',
    excerpt:
      'Recognized among 280 civic nominations across Europe for elevating everyday material honesty into enduring public architecture.',
    body: [
      'The jury commended ARCHÉ’s disciplined integration of structural vaults, passive zenithal illumination, and low-embodied-carbon mineral finishes across all 2,400 square meters of exhibition space.',
    ],
    quote:
      'A civic benchmark proving quiet structural clarity outshines rhetorical spectacle.',
    featuredProject: 'Kunsthalle Nord',
    projectSlug: 'kunsthalle-nord',
    image: GENERATED_IMAGES.monographGallery,
  },
  {
    id: 'award-swiss-craft',
    kind: 'award' as const,
    publication: 'Swiss Timber & Stone Craft Award',
    mastheadStyle: 'serif' as const,
    issue: 'Gold Distinction',
    date: 'December 2024',
    year: '2024',
    title: 'Excellence in Regional Masonry & Joinery',
    subtitle: 'Honoring Casa Olivo’s hand-dressed limestone walls and seamless white oak soffit engineering.',
    author: 'Swiss Craft Council',
    excerpt:
      'Celebrated for pairing fifth-generation quarry craftspeople with contemporary passive thermal modeling.',
    body: [
      'By sourcing Santanyí limestone within thirty kilometers of the building site and employing dry-joint timber soffits allowing seasonal movement, Casa Olivo minimizes waste while achieving museum-grade tactile finish.',
    ],
    quote:
      'A luminous dialogue between ancestral stonecraft and disciplined modern geometry.',
    featuredProject: 'Casa Olivo',
    projectSlug: 'casa-olivo',
    image: GENERATED_IMAGES.courtyardResidence,
  },
  {
    id: 'award-dezeen-hospitality',
    kind: 'award' as const,
    publication: 'Dezeen Awards',
    mastheadStyle: 'tracked' as const,
    issue: 'Hospitality Building of the Year',
    date: 'November 2024',
    year: '2024',
    title: 'Winner — Small Hospitality Retreat',
    subtitle: 'Kuro Cliff Pavilion selected for sensitive coastal siting and low-impact basalt engineering.',
    author: 'Dezeen Awards Jury',
    excerpt:
      'Judges praised the pavilion’s restraint, minimal site footprint, and effortless integration with dramatic Atlantic topography.',
    body: [
      'Selected from over 4,100 international entries, Kuro Cliff Pavilion stood out for demonstrating how boutique luxury hospitality can harmonize quietly with fragile volcanic coastlines.',
    ],
    quote:
      'Proof that dramatic landscapes ask for calm architecture, not louder buildings.',
    featuredProject: 'Kuro Cliff Pavilion',
    projectSlug: 'kuro-cliff-pavilion',
    image: GENERATED_IMAGES.cliffPavilion,
  },
] as const;

