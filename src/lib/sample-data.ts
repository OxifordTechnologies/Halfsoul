/**
 * SAMPLE CONTENT FOR DEVELOPMENT
 * Clearly marked sample data used as initial seed / fallback when database is not yet connected.
 * Never publish fabricated project details or reviews as genuine HALF SOUL content.
 */

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  location: string;
  year: string;
  shortDescription: string;
  overview: string;
  designConcept: string;
  challenges: string;
  solutions: string;
  coverImage: string;
  images: string[];
  featured: boolean;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  image: string;
  scopeOfWork: string[];
  benefits: string[];
  process: string[];
}

export const SAMPLE_PROJECTS: ProjectItem[] = [
  {
    id: "proj-1",
    slug: "the-quiet-courtyard-residence",
    title: "The Quiet Courtyard Residence",
    category: "Residential",
    location: "Kochi, Kerala",
    year: "2025",
    shortDescription:
      "A warm minimalist residence shaped by natural teak, lime-washed walls, and diffused morning light.",
    overview:
      "Designed for a family seeking calm amidst the city, this 4,200 sq. ft. residence balances open architectural volumes with intimate, tactile living zones.",
    designConcept:
      "Warm minimalism rooted in natural materials—hand-troweled lime plaster, reclaimed Burma teak, and travertine stone.",
    challenges:
      "Managing harsh tropical afternoon glare while preserving an open-plan visual connection to the central courtyard.",
    solutions:
      "Introduced slatted timber screens and recessed ceiling coves that filter daylight into soft, shifting shadows.",
    coverImage:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",
    images: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=82",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=82",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=82",
    ],
    featured: true,
  },
  {
    id: "proj-2",
    slug: "atelier-beige-living-sanctuary",
    title: "Atelier Beige Living Sanctuary",
    category: "Living Room",
    location: "Bengaluru, Karnataka",
    year: "2025",
    shortDescription:
      "Sculptural seating, monolithic stone tables, and warm recessed lighting in a serene penthouse.",
    overview:
      "A bespoke living and dining transformation focusing on acoustic comfort, low-slung silhouettes, and earthy tonal harmony.",
    designConcept:
      "Monochromatic warmth layered through bouclé upholstery, brushed bronze hardware, and smoked oak millwork.",
    challenges:
      "A long, narrow living room footprint that initially felt disconnected from the dining terrace.",
    solutions:
      "Anchored the space with a custom curved sectional and continuous travertine plinths that guide movement naturally.",
    coverImage:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85",
    images: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1600&q=85",
    ],
    featured: true,
  },
  {
    id: "proj-3",
    slug: "linen-and-oak-suite",
    title: "Linen & Oak Master Suite",
    category: "Bedroom",
    location: "Hyderabad, Telangana",
    year: "2024",
    shortDescription:
      "An understated bedroom retreat designed around rest, soft textiles, and concealed architectural storage.",
    overview:
      "Crafted to feel like a private boutique sanctuary, stripping away visual clutter in favour of pure material honesty.",
    designConcept:
      "Soft clay and warm beige tones paired with fluted oak panelling and diffused bedside pendant lighting.",
    challenges:
      "Integrating a full walk-in wardrobe and study nook without compromising the serene sleeping volume.",
    solutions:
      "Designed a floor-to-ceiling pocket partition in ribbed glass and timber that conceals the dressing zone effortlessly.",
    coverImage:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=85",
    images: [
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1600&q=85",
    ],
    featured: true,
  },
  {
    id: "proj-4",
    slug: "monolith-culinary-studio",
    title: "Monolith Culinary Studio",
    category: "Kitchen",
    location: "Mumbai, Maharashtra",
    year: "2024",
    shortDescription:
      "A sculptural stone island and handleless walnut cabinetry redefining the modern residential kitchen.",
    overview:
      "Transforming a functional kitchen into the social heart of the home with seamless appliance integration.",
    designConcept:
      "Deep coffee brown walnut veneers contrasted against honed quartz and warm under-cabinet task lighting.",
    challenges:
      "Limited natural light in the kitchen core.",
    solutions:
      "Removed a non-structural partition and introduced a reflective bronze-tinted mirror backsplash.",
    coverImage:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1600&q=85",
    images: [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1600&q=85",
    ],
    featured: false,
  },
  {
    id: "proj-5",
    slug: "vaayo-flagship-atelier",
    title: "Solace Flagship Atelier",
    category: "Commercial",
    location: "Chennai, Tamil Nadu",
    year: "2025",
    shortDescription:
      "A calm, gallery-like commercial studio where clients experience materials, light, and spatial proportion.",
    overview:
      "A 2,800 sq. ft. commercial space designed to feel more like a private residence than a traditional office.",
    designConcept:
      "Arched plaster niches, monolithic display plinths, and warm architectural spotlights.",
    challenges:
      "Accommodating private client meetings alongside an open material library.",
    solutions:
      "Used curved acoustic plaster walls to zone the studio organically without harsh doors.",
    coverImage:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85",
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85",
    ],
    featured: false,
  },
];

export const SAMPLE_SERVICES: ServiceItem[] = [
  {
    id: "srv-1",
    slug: "residential-interior-design",
    title: "Residential Interior Design",
    shortDescription:
      "Complete architectural interior design for private residences, villas, and penthouses.",
    description:
      "We craft deeply personal residential spaces that balance architectural precision with everyday emotional comfort—from spatial flow to bespoke millwork.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    scopeOfWork: [
      "Full spatial planning & layout optimization",
      "Custom millwork, cabinetry & architectural detailing",
      "Material, stone & finish specification",
      "Site coordination & turnkey handover",
    ],
    benefits: [
      "Cohesive aesthetic identity across every room",
      "Maximized natural light and spatial flow",
      "Enduring, timeless material selections",
    ],
    process: [
      "Discovery & lifestyle brief",
      "Concept & 3D spatial visualization",
      "Technical drawings & material board",
      "Execution & styling",
    ],
  },
  {
    id: "srv-2",
    slug: "commercial-interior-design",
    title: "Commercial Interior Design",
    shortDescription:
      "Refined studios, boutiques, and hospitality spaces that embody brand identity.",
    description:
      "We translate your brand ethos into physical space—creating memorable commercial environments that elevate client trust and team wellbeing.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    scopeOfWork: [
      "Brand-aligned spatial storytelling",
      "Customer journey & zoning",
      "Acoustic & lighting engineering",
      "Custom display & reception fixtures",
    ],
    benefits: [
      "Distinctive brand presence",
      "Thoughtful ergonomics for teams and guests",
      "Durable, commercial-grade finishes",
    ],
    process: [
      "Brand & operational audit",
      "Spatial concept & circulation study",
      "Detailed documentation",
      "Build supervision & launch",
    ],
  },
  {
    id: "srv-3",
    slug: "space-planning",
    title: "Space Planning",
    shortDescription:
      "Intelligent architectural layouts that unlock proportion, light, and effortless movement.",
    description:
      "Before a single finish is chosen, we refine the bones of your space—ensuring every square foot serves both function and calm.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    scopeOfWork: [
      "2D & 3D circulation analysis",
      "Furniture & zoning layouts",
      "Structural partition optimization",
      "Storage & utility integration",
    ],
    benefits: [
      "Eliminates wasted corridors and dead corners",
      "Improves daylight penetration",
      "Future-proofs the home for evolving needs",
    ],
    process: [
      "Measured site survey",
      "Multiple layout iterations",
      "Finalized architectural floor plans",
    ],
  },
  {
    id: "srv-4",
    slug: "furniture-and-material-selection",
    title: "Furniture & Material Selection",
    shortDescription:
      "Curated tactile palettes of natural stone, timber, linen, and bespoke furniture.",
    description:
      "We source and commission timeless furniture pieces and natural materials that age gracefully and invite touch.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
    scopeOfWork: [
      "Custom furniture design & prototyping",
      "Upholstery, drapery & rug curation",
      "Natural stone & timber sourcing",
      "Art & object styling",
    ],
    benefits: [
      "Harmonious tactile palette",
      "Access to artisan workshops & ateliers",
      "Pieces proportioned specifically for your rooms",
    ],
    process: [
      "Material moodboarding",
      "Sample review & workshop visits",
      "Procurement & white-glove placement",
    ],
  },
  {
    id: "srv-5",
    slug: "lighting-design",
    title: "Lighting Design",
    shortDescription:
      "Layered architectural and decorative lighting that shapes mood from dawn to dusk.",
    description:
      "Light defines how a space feels. We design layered illumination—combining architectural coves, warm task lights, and sculptural fixtures.",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    scopeOfWork: [
      "Reflected ceiling & lighting plans",
      "Warm dimming & scene programming",
      "Decorative fixture curation",
      "Daylight & shadow balancing",
    ],
    benefits: [
      "Enhances material textures and art",
      "Supports circadian comfort",
      "Dramatic yet serene evening atmosphere",
    ],
    process: [
      "Daylight & shadow study",
      "Lighting layout & fixture schedule",
      "On-site aiming & scene tuning",
    ],
  },
  {
    id: "srv-6",
    slug: "custom-interior-solutions",
    title: "Custom Interior Solutions",
    shortDescription:
      "Bespoke architectural elements, wardrobes, kitchens, and signature spatial installations.",
    description:
      "Tailored solutions for unique architectural challenges—crafted with precision joinery and refined detailing.",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80",
    scopeOfWork: [
      "Bespoke modular & custom kitchens",
      "Walk-in wardrobes & dressing systems",
      "Feature walls & acoustic panelling",
      "Turnkey execution",
    ],
    benefits: [
      "Millimeter-accurate fit",
      "Seamless integration with architecture",
      "Signature craftsmanship",
    ],
    process: [
      "Detailed site measurement",
      "Shop drawings & finish approval",
      "Precision fabrication & installation",
    ],
  },
];

export const SAMPLE_REVIEWS = [
  {
    type: "Residential sample",
    quote:
      "The rooms feel calm and connected, and the details make everyday life easier.",
  },
  {
    type: "Whole-home sample",
    quote:
      "Warm materials, clear ideas, and a thoughtful process from the first plan to the finishing touches.",
  },
  {
    type: "Living space sample",
    quote:
      "Our space feels more open, more personal, and much better suited to the way we live.",
  },
];

export const APPROACH_STEPS = [
  {
    number: "01",
    title: "Discover",
    description:
      "We begin by listening—understanding how you live, what calms you, and the unspoken story your space should tell.",
  },
  {
    number: "02",
    title: "Understand",
    description:
      "We study the architecture, natural light, proportions, and constraints to uncover the hidden potential of every room.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "We compose spatial layouts, tactile material palettes, and 3D visualizations that balance structure with soul.",
  },
  {
    number: "04",
    title: "Refine",
    description:
      "Every joint, shadow line, fabric, and lighting scene is meticulously calibrated until the space feels effortless.",
  },
  {
    number: "05",
    title: "Deliver",
    description:
      "Through disciplined execution and white-glove styling, we hand over a timeless space ready to be lived in.",
  },
];
