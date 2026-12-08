import { BUSINESS_INFO } from "./business.ts";
import type {
  AnimationKind,
  MainCategoryDefinition,
  MainCategorySlug,
  ProductModel,
  SeriesDefinition,
  SpecRow,
  VerificationStatus,
  WindowSubcategoryDefinition,
} from "../types/catalogue.ts";

export const STANDARD_FINISHES = [
  "Satin Powder Coating",
  "Glossy Powder Coating",
  "Semi-Glossy Powder Coating",
  "Matt Powder Coating",
  "Texture Finish",
  "PVDF Coating",
  "Wood Coating",
  "Anodizing",
];

export const MAIN_CATEGORIES: MainCategoryDefinition[] = [
  {
    slug: "windows",
    name: "Windows",
    headline: "Architectural Aluminium Window Systems",
    description:
      "Precision-engineered sliding, corner, tilt & turn, vertical slide, casement, top-hung, fixed, and folding window systems across 55 configurations.",
    cardImage: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=85",
    bannerImage: "/products/categories/windows-banner.svg",
    href: "/products/windows",
    modelCount: 55,
  },
  {
    slug: "ventilators",
    name: "Ventilators",
    headline: "Oxygen Series Aluminium Ventilators",
    description:
      "Purpose-built bathroom, kitchen, and utility ventilation systems combining exhaust fan provisions, adjustable louvers, and frosted glass sashes.",
    cardImage: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1000&q=85",
    bannerImage: "/products/categories/ventilators-banner.svg",
    href: "/products/ventilators",
    modelCount: 9,
  },
  {
    slug: "doors",
    name: "Doors",
    headline: "Architectural Aluminium Door Systems",
    description:
      "Full-height hinged and architectural aluminium door profiles across Urban, Vogue, Vogue Plus, Finesse, and Finesse Plus series.",
    cardImage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
    bannerImage: "/products/categories/doors-banner.svg",
    href: "/products/doors",
    modelCount: 12,
  },
  {
    slug: "features",
    name: "Features",
    headline: "Architectural Enhancements & Screening",
    description:
      "Complementary glazing bars, invisible safety grills, movable louvers, glass railings, ZIP screens, pleated meshes, skylights, and blinds.",
    cardImage: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85",
    bannerImage: "/products/categories/features-banner.svg",
    href: "/products/features",
    modelCount: 9,
  },
];

export const WINDOW_SUBCATEGORIES: WindowSubcategoryDefinition[] = [
  {
    slug: "sliding",
    name: "Sliding Windows",
    shortDescription:
      "Multi-track horizontal gliding systems from 2-track to 4-track configurations across six specialized profile series.",
    bannerImage: "/products/windows/sliding/banner.svg",
    cardImage: "/products/windows/sliding/card.svg",
    series: [
      {
        slug: "d-series",
        name: "D Series",
        tagline: "Versatile 2 to 3½ Track Sliding System",
        description:
          "Compact, reliable aluminium sliding window series engineered for residential apartments and villas with optional mosquito mesh integration.",
      },
      {
        slug: "slim-series",
        name: "Slim Series",
        tagline: "Minimalist Sightline Sliding Profile",
        description:
          "Streamlined interlock profiles maximizing natural daylight and unobstructed panoramic views.",
      },
      {
        slug: "elegance-series",
        name: "Elegance Series",
        tagline: "Balanced Architectural Sliding System",
        description:
          "Refined frame geometry with smooth multi-track operation and integrated insect-screen options.",
      },
      {
        slug: "elegance-plus-series",
        name: "Elegance Plus Series",
        tagline: "Enhanced Structural Sliding System",
        description:
          "Reinforced profiles designed for taller residential openings and demanding wind-load zones.",
      },
      {
        slug: "luxury-series",
        name: "Luxury Series",
        tagline: "Heavy-Duty 2 to 4 Track Villa System",
        description:
          "High-rigidity sections supporting expansive multi-panel openings up to 4 tracks.",
      },
      {
        slug: "luxury-optima-series",
        name: "Luxury Optima Series",
        tagline: "Flagship Architectural Sliding System",
        description:
          "Top-tier acoustic and structural sliding profiles for bespoke luxury residences and commercial facades.",
      },
    ],
  },
  {
    slug: "corner",
    name: "Corner Windows",
    shortDescription:
      "90-degree pillar-free corner glazing systems that open living spaces seamlessly to balconies and views.",
    bannerImage: "/products/windows/corner/banner.svg",
    cardImage: "/products/windows/corner/card.svg",
    series: [
      {
        slug: "luxury-corner-series",
        name: "Luxury Corner Windows Series",
        tagline: "Panoramic 90° Corner Opening System",
        description:
          "Engineered corner-meeting sashes eliminating obstructing corner mullions for uninterrupted architectural sightlines.",
      },
    ],
  },
  {
    slug: "tilt-and-turn",
    name: "Tilt & Turn Windows",
    shortDescription:
      "Dual-action European-style hardware allowing controlled top-tilt ventilation or full inward swing cleaning.",
    bannerImage: "/products/windows/tilt-and-turn/banner.svg",
    cardImage: "/products/windows/tilt-and-turn/card.svg",
    series: [
      {
        slug: "pixel-series",
        name: "Pixel Series",
        tagline: "Dual-Mode Tilt & Inward Turn System",
        description:
          "Precision multi-point locking hardware enabling draft-free inward tilt ventilation and full 90° inward turn operation.",
      },
    ],
  },
  {
    slug: "vertical-slide",
    name: "Vertical Slide Windows",
    shortDescription:
      "Counterbalanced vertical sash windows ideal for compact spaces, kitchens, and classic architectural facades.",
    bannerImage: "/products/windows/vertical-slide/banner.svg",
    cardImage: "/products/windows/vertical-slide/card.svg",
    series: [
      {
        slug: "spectra-series",
        name: "Spectra Series",
        tagline: "Smooth Counterbalanced Vertical Sash",
        description:
          "Space-saving vertical sliding tracks with zero inward or outward projection.",
      },
    ],
  },
  {
    slug: "casement",
    name: "Casement Windows",
    shortDescription:
      "Side-hung outward or inward opening windows offering maximum ventilation and tight acoustic perimeter sealing.",
    bannerImage: "/products/windows/casement/banner.svg",
    cardImage: "/products/windows/casement/card.svg",
    series: [
      {
        slug: "urban-series",
        name: "Urban Series",
        tagline: "40 mm – 68 mm Architectural Casement",
        description:
          "Clean-lined casement profiles tailored for modern urban residences.",
      },
      {
        slug: "vogue-series",
        name: "Vogue Series",
        tagline: "50 mm – 102 mm Heavy-Duty Casement",
        description:
          "Deep-section profiles engineered for large spans, double glazing, and superior acoustic insulation.",
      },
    ],
  },
  {
    slug: "top-hung",
    name: "Top Hung Windows",
    shortDescription:
      "Top-hinged outward-projecting awning windows enabling rain-protected natural airflow.",
    bannerImage: "/products/windows/top-hung/banner.svg",
    cardImage: "/products/windows/top-hung/card.svg",
    series: [
      {
        slug: "urban-series",
        name: "Urban Series",
        tagline: "40 mm – 68 mm Top-Hung Awning",
        description:
          "Compact top-hung awning windows suited for stairwells, corridors, and utility zones.",
      },
      {
        slug: "vogue-series",
        name: "Vogue Series",
        tagline: "50 mm – 102 mm Heavy-Duty Top-Hung",
        description:
          "High-strength friction-stay top-hung systems for wide architectural openings.",
      },
    ],
  },
  {
    slug: "fixed",
    name: "Fixed Windows",
    shortDescription:
      "Non-opening perimeter-glazed picture frames engineered for uninterrupted views and structural daylighting.",
    bannerImage: "/products/windows/fixed/banner.svg",
    cardImage: "/products/windows/fixed/card.svg",
    series: [
      {
        slug: "glazed-series",
        name: "Glazed Series",
        tagline: "50 mm – 102 mm Fixed Picture Glazing",
        description:
          "High-rigidity fixed aluminium frames designed for double-height foyers, facades, and picture windows.",
      },
    ],
  },
  {
    slug: "sliding-and-folding",
    name: "Sliding & Folding Windows",
    shortDescription:
      "Bi-fold multi-panel window systems that stack neatly to one side for wide-open indoor-outdoor living.",
    bannerImage: "/products/windows/sliding-and-folding/banner.svg",
    cardImage: "/products/windows/sliding-and-folding/card.svg",
    series: [
      {
        slug: "sophistica-series",
        name: "Sophistica Series",
        tagline: "Panoramic Bi-Fold Window System",
        description:
          "Smooth roller-guided folding sashes creating expansive clear openings.",
      },
    ],
  },
];

export const DOOR_SERIES: SeriesDefinition[] = [
  {
    slug: "urban-series",
    name: "Urban Series",
    tagline: "40 mm & 68 mm Architectural Aluminium Doors",
    description:
      "Sleek hinged aluminium door systems for bedrooms, balconies, and modern interior transitions.",
  },
  {
    slug: "vogue-series",
    name: "Vogue Series",
    tagline: "50 mm – 102 mm Heavy-Duty Door Profiles",
    description:
      "Robust architectural door frames with multi-point locking and acoustic glazing compatibility.",
  },
  {
    slug: "vogue-plus-series",
    name: "Vogue Plus Series",
    tagline: "50 mm – 102 mm Reinforced Plus Series",
    description:
      "Upgraded structural door profiles built for high-traffic residential and commercial entrances.",
  },
  {
    slug: "finesse-series",
    name: "Finesse Series",
    tagline: "60 mm Slim Architectural Door",
    description:
      "Minimalist 60 mm sightline door profile balancing slim aesthetics with rigid performance.",
  },
  {
    slug: "finesse-plus-series",
    name: "Finesse Plus Series",
    tagline: "60 mm Enhanced Architectural Door",
    description:
      "Enhanced 60 mm architectural door configuration for premium residential and office entries.",
  },
];

export const VENTILATOR_SERIES: SeriesDefinition[] = [
  {
    slug: "oxygen-series",
    name: "Oxygen Series",
    tagline: "9 Specialized Exhaust & Louver Configurations",
    description:
      "Purpose-engineered aluminium ventilators combining exhaust fan provisions, glass louvers, and openable frosted sashes.",
  },
];

function toModelSlug(code: string): string {
  return code
    .toLowerCase()
    .replace(/½/g, "-half")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function toPdfFilename(codeOrSlug: string, prefix = "SkyTech", suffix = "Technical-Brochure"): string {
  const clean = codeOrSlug
    .replace(/½/g, "-Half")
    .replace(/\s+/g, "-")
    .replace(/[^a-zA-Z0-9-]/g, "");
  return `${prefix}-${clean}-${suffix}.pdf`;
}

const TBC = "To be confirmed by SkyTech technical team.";

function makeSlidingModel(
  order: number,
  seriesSlug: string,
  seriesName: string,
  trackType: string,
  modelCode: string,
  image: string,
  customSpecs?: SpecRow[],
  verificationStatus: VerificationStatus = "preliminary",
  verificationNote?: string
): ProductModel {
  const slug = toModelSlug(modelCode);
  const pdfFilename = toPdfFilename(modelCode);
  const isDSeries = seriesSlug === "d-series";
  const defaultSpecs: SpecRow[] = customSpecs ?? [
    { label: "Series", value: seriesName },
    { label: "Model Code", value: modelCode },
    { label: "Track Configuration", value: trackType },
    { label: "Track Width", value: TBC },
    { label: "Track Height", value: TBC },
    { label: "Maximum Sash Height", value: TBC },
    { label: "Maximum Sash Width", value: TBC },
    { label: "Sightline", value: TBC },
    { label: "Glass Compatibility", value: TBC },
    { label: "Locking System", value: TBC },
    { label: "Mosquito Mesh", value: "Optional (Fiber / Coated SS / Retractable Pleated)" },
  ];

  return {
    id: `win-sliding-${seriesSlug}-${slug}`,
    category: "windows",
    categoryName: "Windows",
    subcategorySlug: "sliding",
    subcategoryName: "Sliding Windows",
    seriesSlug,
    seriesName,
    name: `${trackType} – ${modelCode}`,
    modelCode,
    slug,
    displayOrder: order,
    trackType,
    description: `${seriesName} ${trackType} (${modelCode}) precision aluminium sliding window engineered for smooth horizontal gliding, natural daylight, and durable architectural performance.`,
    shortSpec: `${trackType} • ${seriesName}`,
    mainImage: image,
    crossSectionImage: image,
    animationKind: "sliding",
    technicalSpecs: defaultSpecs,
    features: [
      "Precision extruded aluminium alloy frame",
      "Smooth multi-roller horizontal sliding operation",
      "EPDM weather-seal gaskets for dust & rain resistance",
      "Optional integrated mosquito mesh track",
      "Compatible with SkyTech powder-coated, wood & anodized finishes",
    ],
    availableFinishes: STANDARD_FINISHES,
    availableConfigurations: [
      `${trackType} Sliding Configuration`,
      "Optional Mosquito Mesh Integration",
      "Combination Window Assembly",
    ],
    applications: [
      "Living Rooms & Bedrooms",
      "Balcony & Terrace Openings",
      "High-Rise Residential Apartments",
      "Commercial Offices",
    ],
    pdfFilename,
    pdfPath: `/pdfs/${pdfFilename}`,
    assetSource: "SkyTech Aluminium Studio Render / Illustrative Profile Visual",
    specificationSource: isDSeries
      ? "Reference D-Series Technical Catalogue (Subject to SkyTech Confirmation)"
      : "Preliminary Catalogue – Technical Specs Pending Confirmation",
    verificationStatus,
    verificationNote,
  };
}

const D_SERIES_IMAGE = "/products/windows/sliding/d-series/d-series-profile.svg";
const SLIM_SERIES_IMAGE = "/products/windows/sliding/slim-series/slim-series-profile.svg";
const ELEGANCE_SERIES_IMAGE = "/products/windows/sliding/elegance-series/elegance-series-profile.svg";
const LUXURY_SERIES_IMAGE = "/products/windows/sliding/luxury-series/luxury-series-profile.svg";

const D_SERIES_MODELS: ProductModel[] = [
  makeSlidingModel(
    1,
    "d-series",
    "D Series",
    "2 Track",
    "D2",
    D_SERIES_IMAGE,
    [
      { label: "Series", value: "D Series" },
      { label: "Model Code", value: "D2" },
      { label: "Track Option", value: "2 Track" },
      { label: "Track Width", value: "50 mm (Reference)" },
      { label: "Track Height", value: "34 mm (Reference)" },
      { label: "Maximum Sash Height", value: "2100 mm (Reference)" },
      { label: "Maximum Sash Width", value: "1200 mm (Reference)" },
      { label: "Sightline", value: "55 mm (Reference)" },
      { label: "Locking Option", value: "Single-point locking (Reference)" },
      { label: "Glass Option", value: "Single glass, 5–6 mm (Reference)" },
      { label: "Mosquito Mesh", value: "Fiber / Coated Tear Resistant SS / Retractable Pleated" },
      { label: "Combination & Anti-Lift", value: "Available" },
    ],
    "reference-verified",
    "Reference D-Series dimensions from attached manufacturer brochure; confirm exact site-supplied profile tolerances with SkyTech technical team."
  ),
  makeSlidingModel(
    2,
    "d-series",
    "D Series",
    "2½ Track",
    "D2½",
    D_SERIES_IMAGE,
    [
      { label: "Series", value: "D Series" },
      { label: "Model Code", value: "D2½" },
      { label: "Track Option", value: "2½ Track (2 Glass + Mosquito Mesh)" },
      { label: "Track Width", value: "60 mm (Reference)" },
      { label: "Track Height", value: "34 mm (Reference)" },
      { label: "Maximum Sash Height", value: "2100 mm (Reference)" },
      { label: "Maximum Sash Width", value: "1200 mm (Reference)" },
      { label: "Sightline", value: "55 mm (Reference)" },
      { label: "Locking Option", value: "Single-point locking (Reference)" },
      { label: "Glass Option", value: "Single glass, 5–6 mm (Reference)" },
      { label: "Mosquito Mesh", value: "Fiber / Coated Tear Resistant SS / Retractable Pleated" },
    ],
    "reference-verified",
    "Reference D-Series dimensions from attached manufacturer brochure; confirm exact site-supplied profile tolerances with SkyTech technical team."
  ),
  makeSlidingModel(
    3,
    "d-series",
    "D Series",
    "3 Track",
    "D3",
    D_SERIES_IMAGE,
    [
      { label: "Series", value: "D Series" },
      { label: "Model Code", value: "D3" },
      { label: "Track Option", value: "3 Track" },
      { label: "Track Width", value: "80 mm (Reference)" },
      { label: "Track Height", value: "34 mm (Reference)" },
      { label: "Maximum Sash Height", value: "2100 mm (Reference)" },
      { label: "Maximum Sash Width", value: "1200 mm (Reference)" },
      { label: "Sightline", value: "55 mm (Reference)" },
      { label: "Locking Option", value: "Single-point locking (Reference)" },
      { label: "Glass Option", value: "Single glass, 5–6 mm (Reference)" },
      { label: "Mosquito Mesh", value: "Fiber / Coated Tear Resistant SS / Retractable Pleated" },
    ],
    "reference-verified",
    "Reference D-Series dimensions from attached manufacturer brochure; confirm exact site-supplied profile tolerances with SkyTech technical team."
  ),
  makeSlidingModel(
    4,
    "d-series",
    "D Series",
    "3½ Track",
    "D3½",
    D_SERIES_IMAGE,
    [
      { label: "Series", value: "D Series" },
      { label: "Model Code", value: "D3½" },
      { label: "Track Option", value: "3½ Track (3 Glass + Mosquito Mesh)" },
      { label: "Track Width", value: "80 mm (Reference)" },
      { label: "Track Height", value: "34 mm (Reference)" },
      { label: "Maximum Sash Height", value: "2100 mm (Reference)" },
      { label: "Maximum Sash Width", value: "1200 mm (Reference)" },
      { label: "Sightline", value: "55 mm (Reference)" },
      { label: "Locking Option", value: "Single-point locking (Reference)" },
      { label: "Glass Option", value: "Single glass, 5–6 mm (Reference)" },
      { label: "Mosquito Mesh", value: "Fiber / Coated Tear Resistant SS / Retractable Pleated" },
    ],
    "reference-verified",
    "Reference D-Series dimensions from attached manufacturer brochure; confirm exact site-supplied profile tolerances with SkyTech technical team."
  ),
];

const SLIM_SERIES_MODELS: ProductModel[] = [
  makeSlidingModel(1, "slim-series", "Slim Series", "2 Track", "S2", SLIM_SERIES_IMAGE),
  makeSlidingModel(2, "slim-series", "Slim Series", "2½ Track", "S2½", SLIM_SERIES_IMAGE),
  makeSlidingModel(
    3,
    "slim-series",
    "Slim Series",
    "3 Track",
    "SW3",
    SLIM_SERIES_IMAGE,
    undefined,
    "awaiting-code-verification",
    "Verify SW3 model code against the original manufacturer catalogue before final publication."
  ),
  makeSlidingModel(4, "slim-series", "Slim Series", "3½ Track", "S3½", SLIM_SERIES_IMAGE),
];

const ELEGANCE_SERIES_MODELS: ProductModel[] = [
  makeSlidingModel(1, "elegance-series", "Elegance Series", "2 Track", "E2", ELEGANCE_SERIES_IMAGE),
  makeSlidingModel(2, "elegance-series", "Elegance Series", "2½ Track", "E2½", ELEGANCE_SERIES_IMAGE),
  makeSlidingModel(3, "elegance-series", "Elegance Series", "2½ Track", "EW2½", ELEGANCE_SERIES_IMAGE),
  makeSlidingModel(4, "elegance-series", "Elegance Series", "3 Track", "E3", ELEGANCE_SERIES_IMAGE),
];

const ELEGANCE_PLUS_SERIES_MODELS: ProductModel[] = [
  makeSlidingModel(1, "elegance-plus-series", "Elegance Plus Series", "2 Track", "EP2", ELEGANCE_SERIES_IMAGE),
  makeSlidingModel(2, "elegance-plus-series", "Elegance Plus Series", "2½ Track", "EP2½", ELEGANCE_SERIES_IMAGE),
  makeSlidingModel(3, "elegance-plus-series", "Elegance Plus Series", "3 Track", "EP3", ELEGANCE_SERIES_IMAGE),
];

const LUXURY_SERIES_MODELS: ProductModel[] = [
  makeSlidingModel(1, "luxury-series", "Luxury Series", "2 Track", "L2", LUXURY_SERIES_IMAGE),
  makeSlidingModel(2, "luxury-series", "Luxury Series", "2½ Track", "L2½", LUXURY_SERIES_IMAGE),
  makeSlidingModel(3, "luxury-series", "Luxury Series", "2½ Track", "LW2½", LUXURY_SERIES_IMAGE),
  makeSlidingModel(4, "luxury-series", "Luxury Series", "3 Track", "L3", LUXURY_SERIES_IMAGE),
  makeSlidingModel(5, "luxury-series", "Luxury Series", "4 Track", "L4", LUXURY_SERIES_IMAGE),
];

const LUXURY_OPTIMA_SERIES_MODELS: ProductModel[] = [
  makeSlidingModel(1, "luxury-optima-series", "Luxury Optima Series", "2 Track", "LO2", LUXURY_SERIES_IMAGE),
  makeSlidingModel(2, "luxury-optima-series", "Luxury Optima Series", "2½ Track", "LO2½", LUXURY_SERIES_IMAGE),
  makeSlidingModel(3, "luxury-optima-series", "Luxury Optima Series", "2½ Track", "LOW2½", LUXURY_SERIES_IMAGE),
  makeSlidingModel(4, "luxury-optima-series", "Luxury Optima Series", "3 Track", "LO3", LUXURY_SERIES_IMAGE),
  makeSlidingModel(5, "luxury-optima-series", "Luxury Optima Series", "4 Track", "LO4", LUXURY_SERIES_IMAGE),
];

const CORNER_MODELS: ProductModel[] = [
  {
    id: "win-corner-lc2",
    category: "windows",
    categoryName: "Windows",
    subcategorySlug: "corner",
    subcategoryName: "Corner Windows",
    seriesSlug: "luxury-corner-series",
    seriesName: "Luxury Corner Windows Series",
    name: "2 Track – LC2",
    modelCode: "LC2",
    slug: "lc2",
    displayOrder: 1,
    trackType: "2 Track",
    description:
      "Pillar-free 90-degree 2-track corner sliding window engineered for seamless panoramic architectural corners.",
    shortSpec: "2 Track • 90° Pillar-Free Corner",
    mainImage: "/products/windows/corner/card.svg",
    animationKind: "corner",
    technicalSpecs: [
      { label: "Series", value: "Luxury Corner Windows Series" },
      { label: "Model Code", value: "LC2" },
      { label: "Track Configuration", value: "2 Track" },
      { label: "Corner Angle", value: "90° Mullion-Free Meeting Sash" },
      { label: "Frame Depth & Dimensions", value: TBC },
      { label: "Glass Compatibility", value: TBC },
    ],
    features: [
      "Eliminates fixed corner pillar for unobstructed 90° views",
      "Precision corner interlock meeting stiles",
      "Smooth heavy-duty roller carriage",
    ],
    availableFinishes: STANDARD_FINISHES,
    availableConfigurations: ["2 Track 90° Corner Opening"],
    applications: ["Corner Living Rooms", "Balcony Suites", "Luxury Villas"],
    pdfFilename: toPdfFilename("LC2"),
    pdfPath: `/pdfs/${toPdfFilename("LC2")}`,
    assetSource: "SkyTech Aluminium Studio Render",
    specificationSource: "Preliminary Catalogue – Technical Specs Pending Confirmation",
    verificationStatus: "preliminary",
  },
  {
    id: "win-corner-lc3",
    category: "windows",
    categoryName: "Windows",
    subcategorySlug: "corner",
    subcategoryName: "Corner Windows",
    seriesSlug: "luxury-corner-series",
    seriesName: "Luxury Corner Windows Series",
    name: "LC3 Corner Window",
    modelCode: "LC3",
    slug: "lc3",
    displayOrder: 2,
    trackType: "Track Configuration Pending Verification",
    description:
      "Architectural corner window system designed for expansive multi-panel corner openings.",
    shortSpec: "Luxury Corner Series • LC3",
    mainImage: "/products/windows/corner/card.svg",
    animationKind: "corner",
    technicalSpecs: [
      { label: "Series", value: "Luxury Corner Windows Series" },
      { label: "Model Code", value: "LC3" },
      { label: "Track Configuration", value: "To be confirmed (initial notes cite 2 Track; verify 3-track vs 2-track against official catalogue)" },
      { label: "Frame Depth & Dimensions", value: TBC },
      { label: "Glass Compatibility", value: TBC },
    ],
    features: [
      "Panoramic corner glazing architecture",
      "Weather-sealed corner meeting profile",
      "Heavy-duty architectural hardware",
    ],
    availableFinishes: STANDARD_FINISHES,
    availableConfigurations: ["Corner Window Configuration (Pending Track Verification)"],
    applications: ["Corner Living Rooms", "Penthouse Terraces", "Luxury Villas"],
    pdfFilename: toPdfFilename("LC3"),
    pdfPath: `/pdfs/${toPdfFilename("LC3")}`,
    assetSource: "SkyTech Aluminium Studio Render",
    specificationSource: "Preliminary Catalogue – Track Configuration Pending Verification",
    verificationStatus: "awaiting-code-verification",
    verificationNote: "Initial client notes describe LC3 as 2 Track; verify exact track configuration against official catalogue before final publication.",
  },
];

const TILT_TURN_MODELS: ProductModel[] = ["PTT1", "PTT2", "PTT3", "PTT4"].map((code, idx) => ({
  id: `win-tilt-turn-${code.toLowerCase()}`,
  category: "windows",
  categoryName: "Windows",
  subcategorySlug: "tilt-and-turn",
  subcategoryName: "Tilt & Turn Windows",
  seriesSlug: "pixel-series",
  seriesName: "Pixel Series",
  name: `Pixel Series – ${code}`,
  modelCode: code,
  slug: code.toLowerCase(),
  displayOrder: idx + 1,
  description: `Pixel Series ${code} dual-action Tilt & Turn aluminium window providing draft-free top-tilt ventilation and full inward-turn cleaning access.`,
  shortSpec: `Pixel Series • Dual-Mode Tilt & Turn`,
  mainImage: "/products/windows/tilt-and-turn/card.svg",
  animationKind: "tilt-and-turn",
  technicalSpecs: [
    { label: "Series", value: "Pixel Series" },
    { label: "Model Code", value: code },
    { label: "Opening Modes", value: "Top-Tilt Ventilation + Inward Side-Turn" },
    { label: "Profile Depth", value: TBC },
    { label: "Maximum Sash Dimensions", value: TBC },
    { label: "Glass Compatibility", value: TBC },
    { label: "Hardware", value: TBC },
  ],
  features: [
    "Dual-action European-style tilt & turn mechanism",
    "Secure top-tilt position for continuous ventilation",
    "Full inward opening for safe interior glass cleaning",
    "Multi-point perimeter compression sealing",
  ],
  availableFinishes: STANDARD_FINISHES,
  availableConfigurations: [`Configuration ${code}`],
  applications: ["High-Rise Apartments", "Bedrooms", "Acoustic Study Rooms"],
  pdfFilename: toPdfFilename(code),
  pdfPath: `/pdfs/${toPdfFilename(code)}`,
  assetSource: "SkyTech Aluminium Studio Render",
  specificationSource: "Preliminary Catalogue – Technical Specs Pending Confirmation",
  verificationStatus: "preliminary",
}));

const VERTICAL_SLIDE_MODELS: ProductModel[] = [
  { code: "SVS2", track: "2 Track", order: 1 },
  { code: "SVS3", track: "3 Track", order: 2 },
].map(({ code, track, order }) => ({
  id: `win-vertical-slide-${code.toLowerCase()}`,
  category: "windows",
  categoryName: "Windows",
  subcategorySlug: "vertical-slide",
  subcategoryName: "Vertical Slide Windows",
  seriesSlug: "spectra-series",
  seriesName: "Spectra Series",
  name: `${track} – ${code}`,
  modelCode: code,
  slug: code.toLowerCase(),
  displayOrder: order,
  trackType: track,
  description: `Spectra Series ${track} (${code}) counterbalanced vertical sliding aluminium window for space-saving vertical ventilation.`,
  shortSpec: `${track} • Spectra Series`,
  mainImage: "/products/windows/vertical-slide/card.svg",
  animationKind: "vertical-slide",
  technicalSpecs: [
    { label: "Series", value: "Spectra Series" },
    { label: "Model Code", value: code },
    { label: "Track Option", value: track },
    { label: "Profile Dimensions", value: TBC },
    { label: "Balance Mechanism", value: TBC },
    { label: "Glass Compatibility", value: TBC },
  ],
  features: [
    "Zero inward or outward sash projection",
    "Smooth counterbalanced vertical sash travel",
    "Compact footprint ideal for tight exterior clearances",
  ],
  availableFinishes: STANDARD_FINISHES,
  availableConfigurations: [`${track} Vertical Slide`],
  applications: ["Kitchens", "Compact Balconies", "Classic Facades"],
  pdfFilename: toPdfFilename(code),
  pdfPath: `/pdfs/${toPdfFilename(code)}`,
  assetSource: "SkyTech Aluminium Studio Render",
  specificationSource: "Preliminary Catalogue – Technical Specs Pending Confirmation",
  verificationStatus: "preliminary",
}));

function makeProfileSizeWindow(
  order: number,
  subcategorySlug: string,
  subcategoryName: string,
  seriesSlug: string,
  seriesName: string,
  profileSize: string,
  modelCode: string,
  mainImage: string,
  animationKind: AnimationKind
): ProductModel {
  const slug = modelCode.toLowerCase();
  return {
    id: `win-${subcategorySlug}-${slug}`,
    category: "windows",
    categoryName: "Windows",
    subcategorySlug,
    subcategoryName,
    seriesSlug,
    seriesName,
    name: `${profileSize} – ${modelCode}`,
    modelCode,
    slug,
    displayOrder: order,
    profileSize,
    description: `${seriesName} ${profileSize} (${modelCode}) ${subcategoryName.toLowerCase()} engineered with high-rigidity aluminium profiles and weather-tight perimeter sealing.`,
    shortSpec: `${profileSize} Profile • ${seriesName}`,
    mainImage,
    animationKind,
    technicalSpecs: [
      { label: "Series", value: seriesName },
      { label: "Model Code", value: modelCode },
      { label: "Profile Size", value: profileSize },
      { label: "Maximum Sash Dimensions", value: TBC },
      { label: "Glass Compatibility", value: TBC },
      { label: "Hardware & Locking", value: TBC },
    ],
    features: [
      `${profileSize} architectural aluminium profile depth`,
      "EPDM acoustic and weather-tight perimeter gaskets",
      "Corrosion-resistant architectural finishes",
    ],
    availableFinishes: STANDARD_FINISHES,
    availableConfigurations: [`${profileSize} ${subcategoryName} Frame`],
    applications: ["Residential Villas", "Apartments", "Commercial Offices"],
    pdfFilename: toPdfFilename(modelCode),
    pdfPath: `/pdfs/${toPdfFilename(modelCode)}`,
    assetSource: "SkyTech Aluminium Studio Render",
    specificationSource: "Preliminary Catalogue – Technical Specs Pending Confirmation",
    verificationStatus: "preliminary",
  };
}

const CASEMENT_MODELS: ProductModel[] = [
  makeProfileSizeWindow(1, "casement", "Casement Windows", "urban-series", "Urban Series", "40 mm", "UC1", "/products/windows/casement/card.svg", "casement"),
  makeProfileSizeWindow(2, "casement", "Casement Windows", "urban-series", "Urban Series", "60 mm", "UC2", "/products/windows/casement/card.svg", "casement"),
  makeProfileSizeWindow(3, "casement", "Casement Windows", "urban-series", "Urban Series", "68 mm", "UC3", "/products/windows/casement/card.svg", "casement"),
  makeProfileSizeWindow(1, "casement", "Casement Windows", "vogue-series", "Vogue Series", "50 mm", "VC1", "/products/windows/casement/card.svg", "casement"),
  makeProfileSizeWindow(2, "casement", "Casement Windows", "vogue-series", "Vogue Series", "80 mm", "VC2", "/products/windows/casement/card.svg", "casement"),
  makeProfileSizeWindow(3, "casement", "Casement Windows", "vogue-series", "Vogue Series", "84 mm", "VC3", "/products/windows/casement/card.svg", "casement"),
  makeProfileSizeWindow(4, "casement", "Casement Windows", "vogue-series", "Vogue Series", "102 mm", "VC4", "/products/windows/casement/card.svg", "casement"),
];

const TOP_HUNG_MODELS: ProductModel[] = [
  makeProfileSizeWindow(1, "top-hung", "Top Hung Windows", "urban-series", "Urban Series", "40 mm", "UT1", "/products/windows/top-hung/card.svg", "top-hung"),
  makeProfileSizeWindow(2, "top-hung", "Top Hung Windows", "urban-series", "Urban Series", "60 mm", "UT2", "/products/windows/top-hung/card.svg", "top-hung"),
  makeProfileSizeWindow(3, "top-hung", "Top Hung Windows", "urban-series", "Urban Series", "68 mm", "UT3", "/products/windows/top-hung/card.svg", "top-hung"),
  makeProfileSizeWindow(1, "top-hung", "Top Hung Windows", "vogue-series", "Vogue Series", "50 mm", "VT1", "/products/windows/top-hung/card.svg", "top-hung"),
  makeProfileSizeWindow(2, "top-hung", "Top Hung Windows", "vogue-series", "Vogue Series", "80 mm", "VT2", "/products/windows/top-hung/card.svg", "top-hung"),
  makeProfileSizeWindow(3, "top-hung", "Top Hung Windows", "vogue-series", "Vogue Series", "84 mm", "VT3", "/products/windows/top-hung/card.svg", "top-hung"),
  makeProfileSizeWindow(4, "top-hung", "Top Hung Windows", "vogue-series", "Vogue Series", "102 mm", "VT4", "/products/windows/top-hung/card.svg", "top-hung"),
];

const FIXED_MODELS: ProductModel[] = [
  { size: "50 mm", code: "FW1" },
  { size: "60 mm", code: "FW2" },
  { size: "68 mm", code: "FW3" },
  { size: "80 mm", code: "FW4" },
  { size: "84 mm", code: "FW5" },
  { size: "102 mm", code: "FW6" },
].map(({ size, code }, idx) =>
  makeProfileSizeWindow(idx + 1, "fixed", "Fixed Windows", "glazed-series", "Glazed Series", size, code, "/products/windows/fixed/card.svg", "fixed")
);

const SLIDING_FOLDING_MODELS: ProductModel[] = [
  {
    id: "win-sliding-folding-c1",
    category: "windows",
    categoryName: "Windows",
    subcategorySlug: "sliding-and-folding",
    subcategoryName: "Sliding & Folding Windows",
    seriesSlug: "sophistica-series",
    seriesName: "Sophistica Series",
    name: "Sophistica Series – Configuration 1",
    modelCode: "SOPH-C1 (Internal ID)",
    slug: "sophistica-configuration-1",
    displayOrder: 1,
    description:
      "Sophistica Series bi-fold sliding & folding aluminium window (Configuration 1). Official manufacturer model code and technical dimensions pending verification.",
    shortSpec: "Sophistica Series • Configuration 1",
    mainImage: "/products/windows/sliding-and-folding/card.svg",
    animationKind: "sliding-and-folding",
    technicalSpecs: [
      { label: "Series", value: "Sophistica Series" },
      { label: "Internal Identifier", value: "SOPH-C1 (Temporary until official code verified)" },
      { label: "Configuration", value: "Configuration 1 (Verify panel folding layout)" },
      { label: "Profile Dimensions", value: TBC },
      { label: "Glass Compatibility", value: TBC },
    ],
    features: [
      "Multi-panel folding sashes stacking neatly to the side",
      "Smooth top/bottom roller track guidance",
      "Wide unobstructed architectural opening",
    ],
    availableFinishes: STANDARD_FINISHES,
    availableConfigurations: ["Configuration 1 (Pending Official Manufacturer Spec)"],
    applications: ["Patios & Verandas", "Garden Openings", "Cafes & Lounges"],
    pdfFilename: "SkyTech-Sophistica-Config-1-Technical-Brochure.pdf",
    pdfPath: "/pdfs/SkyTech-Sophistica-Config-1-Technical-Brochure.pdf",
    assetSource: "SkyTech Aluminium Studio Render",
    specificationSource: "Preliminary Catalogue – Official Model Code Pending Verification",
    verificationStatus: "awaiting-code-verification",
    verificationNote: "Temporary internal identifier SOPH-C1 used until official manufacturer model code and configuration differences are verified.",
  },
  {
    id: "win-sliding-folding-c2",
    category: "windows",
    categoryName: "Windows",
    subcategorySlug: "sliding-and-folding",
    subcategoryName: "Sliding & Folding Windows",
    seriesSlug: "sophistica-series",
    seriesName: "Sophistica Series",
    name: "Sophistica Series – Configuration 2",
    modelCode: "SOPH-C2 (Internal ID)",
    slug: "sophistica-configuration-2",
    displayOrder: 2,
    description:
      "Sophistica Series bi-fold sliding & folding aluminium window (Configuration 2). Official manufacturer model code and technical dimensions pending verification.",
    shortSpec: "Sophistica Series • Configuration 2",
    mainImage: "/products/windows/sliding-and-folding/card.svg",
    animationKind: "sliding-and-folding",
    technicalSpecs: [
      { label: "Series", value: "Sophistica Series" },
      { label: "Internal Identifier", value: "SOPH-C2 (Temporary until official code verified)" },
      { label: "Configuration", value: "Configuration 2 (Verify panel folding layout)" },
      { label: "Profile Dimensions", value: TBC },
      { label: "Glass Compatibility", value: TBC },
    ],
    features: [
      "Multi-panel folding sashes stacking neatly to the side",
      "Heavy-duty architectural hinges and rollers",
      "Weather-tight perimeter compression gaskets",
    ],
    availableFinishes: STANDARD_FINISHES,
    availableConfigurations: ["Configuration 2 (Pending Official Manufacturer Spec)"],
    applications: ["Patios & Verandas", "Double-Width Balconies", "Hospitality Spaces"],
    pdfFilename: "SkyTech-Sophistica-Config-2-Technical-Brochure.pdf",
    pdfPath: "/pdfs/SkyTech-Sophistica-Config-2-Technical-Brochure.pdf",
    assetSource: "SkyTech Aluminium Studio Render",
    specificationSource: "Preliminary Catalogue – Official Model Code Pending Verification",
    verificationStatus: "awaiting-code-verification",
    verificationNote: "Temporary internal identifier SOPH-C2 used until official manufacturer model code and configuration differences are verified.",
  },
];

const VENTILATOR_CONFIGS: Array<{
  code: string;
  configSummary: string;
  animationKind: AnimationKind;
  lowerSection: string;
  upperSection: string;
}> = [
  {
    code: "V1",
    configSummary: "Upper Exhaust Fan Provision + Lower Fixed Glass Louvers",
    animationKind: "ventilator-louver-fan",
    upperSection: "Aluminium frame with integrated exhaust fan provision",
    lowerSection: "Fixed horizontal glass louvers",
  },
  {
    code: "V2",
    configSummary: "Upper Exhaust Fan Provision + Lower Tilting Louver Frame",
    animationKind: "ventilator-louver-fan",
    upperSection: "Aluminium frame with integrated exhaust fan provision",
    lowerSection: "Bottom-tilting/hopper louver frame",
  },
  {
    code: "V3",
    configSummary: "Upper Exhaust Fan Provision + Lower Side-Hung Louver Sash",
    animationKind: "ventilator-louver-fan",
    upperSection: "Aluminium frame with integrated exhaust fan provision",
    lowerSection: "Side-hung openable louver sash",
  },
  {
    code: "V4",
    configSummary: "Upper Exhaust Fan Provision + Lower Hopper Frosted Glass Sash",
    animationKind: "ventilator-sash-fan",
    upperSection: "Aluminium frame with integrated exhaust fan provision",
    lowerSection: "Inward-tilting hopper frosted glass panel",
  },
  {
    code: "V5",
    configSummary: "Upper Exhaust Fan Provision + Lower Side-Hung Frosted Glass Sash",
    animationKind: "ventilator-sash-fan",
    upperSection: "Aluminium frame with integrated exhaust fan provision",
    lowerSection: "Side-hung casement frosted glass sash",
  },
  {
    code: "V6",
    configSummary: "Upper Exhaust Fan Provision + Lower Outward-Opening Glass Sash",
    animationKind: "ventilator-sash-fan",
    upperSection: "Aluminium frame with integrated exhaust fan provision",
    lowerSection: "Outward-opening bottom-hinged frosted glass sash",
  },
  {
    code: "V7",
    configSummary: "Multi-Blade Adjustable Louver Ventilator (No Fan Cutout)",
    animationKind: "ventilator-louver-fan",
    upperSection: "Continuous aluminium louver frame",
    lowerSection: "Full-height adjustable glass louvers",
  },
  {
    code: "V8",
    configSummary: "Fixed Frosted Glass + Lower Louvered Ventilation Panel",
    animationKind: "ventilator-louver-fan",
    upperSection: "Fixed frosted glass transom panel",
    lowerSection: "Louvered ventilation section",
  },
  {
    code: "V9",
    configSummary: "Dual-Section Louver & Openable Casement Ventilator",
    animationKind: "ventilator-sash-fan",
    upperSection: "Louvered / exhaust-ready upper section",
    lowerSection: "Openable privacy glass sash",
  },
];

const VENTILATOR_MODELS: ProductModel[] = VENTILATOR_CONFIGS.map((v, idx) => ({
  id: `vent-oxygen-${v.code.toLowerCase()}`,
  category: "ventilators",
  categoryName: "Ventilators",
  seriesSlug: "oxygen-series",
  seriesName: "Oxygen Series",
  name: `Oxygen Series – ${v.code}`,
  modelCode: v.code,
  slug: v.code.toLowerCase(),
  displayOrder: idx + 1,
  description: `Oxygen Series ${v.code} aluminium ventilator featuring ${v.configSummary.toLowerCase()} for reliable airflow, privacy, and moisture resistance.`,
  shortSpec: `Oxygen Series • ${v.configSummary}`,
  mainImage:
    v.animationKind === "ventilator-louver-fan"
      ? "/products/ventilators/oxygen-series/ventilator-louver.svg"
      : "/products/ventilators/oxygen-series/ventilator-sash.svg",
  animationKind: v.animationKind,
  technicalSpecs: [
    { label: "Series", value: "Oxygen Series" },
    { label: "Model Code", value: v.code },
    { label: "Upper Section", value: v.upperSection },
    { label: "Lower Section", value: v.lowerSection },
    { label: "Frame Dimensions", value: TBC },
    { label: "Exhaust Fan Cutout Size", value: TBC },
    { label: "Glass Options", value: "Frosted / Pinhead / Clear (Confirm thickness)" },
  ],
  features: [
    v.upperSection,
    v.lowerSection,
    "Moisture-resistant extruded aluminium frame",
    "Easy-clean privacy glass & louver configuration",
  ],
  availableFinishes: STANDARD_FINISHES,
  availableConfigurations: [v.configSummary],
  applications: ["Bathrooms & Washrooms", "Kitchens & Utility Areas", "Basements"],
  pdfFilename: toPdfFilename(v.code),
  pdfPath: `/pdfs/${toPdfFilename(v.code)}`,
  assetSource: "SkyTech Aluminium Studio Render + Model-Specific Vector Diagram",
  specificationSource:
    idx < 6
      ? "Reference Oxygen Series Visual Catalogue (Dimensions Pending Confirmation)"
      : "Preliminary Catalogue – Configuration & Specs Pending Confirmation",
  verificationStatus: "preliminary",
}));

function makeDoorModel(
  order: number,
  seriesSlug: string,
  seriesName: string,
  profileSize: string,
  modelCode: string,
  verificationStatus: VerificationStatus = "preliminary",
  verificationNote?: string
): ProductModel {
  const slug = modelCode.toLowerCase();
  return {
    id: `door-${seriesSlug}-${slug}`,
    category: "doors",
    categoryName: "Doors",
    seriesSlug,
    seriesName,
    name: `${profileSize} – ${modelCode}`,
    modelCode,
    slug,
    displayOrder: order,
    profileSize,
    description: `${seriesName} ${profileSize} (${modelCode}) full-height architectural aluminium door engineered with precision hinges, sleek handles, and durable perimeter sealing.`,
    shortSpec: `${profileSize} Profile • ${seriesName}`,
    mainImage: "/products/doors/door-profile.svg",
    animationKind: "door",
    technicalSpecs: [
      { label: "Series", value: seriesName },
      { label: "Model Code", value: modelCode },
      { label: "Profile Size", value: profileSize },
      { label: "Maximum Shutter Dimensions", value: TBC },
      { label: "Glass / Panel Compatibility", value: TBC },
      { label: "Locking & Hinges", value: TBC },
    ],
    features: [
      `${profileSize} precision architectural aluminium door frame`,
      "Full-height glazing or composite panel compatibility",
      "Heavy-duty architectural hinges and ergonomic lever handle",
      "Weather & acoustic perimeter gasket sealing",
    ],
    availableFinishes: STANDARD_FINISHES,
    availableConfigurations: [`${profileSize} Single / Double Leaf Door`],
    applications: ["Balcony Entrances", "Bedrooms & Study", "Commercial Offices", "Villa Patios"],
    pdfFilename: toPdfFilename(modelCode),
    pdfPath: `/pdfs/${toPdfFilename(modelCode)}`,
    assetSource: "SkyTech Aluminium Studio Render",
    specificationSource: "Preliminary Catalogue – Technical Specs Pending Confirmation",
    verificationStatus,
    verificationNote,
  };
}

const DOOR_MODELS: ProductModel[] = [
  makeDoorModel(1, "urban-series", "Urban Series", "40 mm", "UD1"),
  makeDoorModel(2, "urban-series", "Urban Series", "68 mm", "UD2"),
  makeDoorModel(1, "vogue-series", "Vogue Series", "50 mm", "VD1"),
  makeDoorModel(2, "vogue-series", "Vogue Series", "80 mm", "VD2"),
  makeDoorModel(3, "vogue-series", "Vogue Series", "84 mm", "VD3"),
  makeDoorModel(4, "vogue-series", "Vogue Series", "102 mm", "VD4"),
  makeDoorModel(1, "vogue-plus-series", "Vogue Plus Series", "50 mm", "VPD1"),
  makeDoorModel(2, "vogue-plus-series", "Vogue Plus Series", "80 mm", "VPD2"),
  makeDoorModel(3, "vogue-plus-series", "Vogue Plus Series", "84 mm", "VPD3"),
  makeDoorModel(4, "vogue-plus-series", "Vogue Plus Series", "102 mm", "VPD4"),
  makeDoorModel(
    1,
    "finesse-series",
    "Finesse Series",
    "60 mm",
    "FD1",
    "awaiting-code-verification",
    "Proposed model code FD1; verify exact assignment against Finesse Plus FPD1 before final publication."
  ),
  makeDoorModel(
    1,
    "finesse-plus-series",
    "Finesse Plus Series",
    "60 mm",
    "FPD1",
    "awaiting-code-verification",
    "Proposed model code FPD1; verify exact assignment against Finesse FD1 before final publication."
  ),
];

const FEATURE_ITEMS: Array<{
  name: string;
  slug: string;
  image: string;
  animationKind: AnimationKind;
  shortSpec: string;
  description: string;
  applications: string[];
  configurations: string[];
  features: string[];
}> = [
  {
    name: "Georgian Bars",
    slug: "georgian-bars",
    image: "/products/features/georgian-bars.svg",
    animationKind: "feature-architectural",
    shortSpec: "Decorative Glazing Bars",
    description:
      "Classic and contemporary decorative aluminium Georgian glazing bars integrated seamlessly into window and door glass panels.",
    applications: ["French Doors", "Villa Facades", "Heritage & Classic Interiors"],
    configurations: ["Surface-Mounted Bars", "Internal DGU Spacer Bars (Pending Confirmation)"],
    features: [
      "Custom grid layouts (colonial, diamond, rectangular)",
      "Color-matched to primary window/door finish",
      "Zero interference with sash operation",
    ],
  },
  {
    name: "Invisible Grills",
    slug: "invisible-grills",
    image: "/products/features/invisible-grills.svg",
    animationKind: "feature-architectural",
    shortSpec: "High-Tensile Balcony & Window Safety",
    description:
      "Discreet high-tensile stainless steel cable safety grills engineered to protect high-rise balconies and windows without obstructing the view.",
    applications: ["High-Rise Balconies", "Child-Safe Windows", "Terraces"],
    configurations: ["Vertical Cable Grid", "Horizontal Cable Grid"],
    features: [
      "Unobstructed panoramic exterior view",
      "Anti-rust marine-grade cable construction (Confirm grade)",
      "Compatible with aluminium perimeter tracks",
    ],
  },
  {
    name: "Movable Louvers",
    slug: "movable-louvers",
    image: "/products/features/movable-louvers.svg",
    animationKind: "feature-louvers",
    shortSpec: "Adjustable Solar & Airflow Shading",
    description:
      "Adjustable architectural aluminium louver blades allowing precise control of sunlight, privacy, and natural cross-ventilation.",
    applications: ["Building Facades", "Balcony Screens", "Utility Enclosures"],
    configurations: ["Manual Tilting Blades", "Motorized Louver Options (Pending Confirmation)"],
    features: [
      "Rotatable blades for light and privacy control",
      "Weather-resistant powder-coated or wood-finish blades",
      "Reduces solar heat gain on west-facing facades",
    ],
  },
  {
    name: "Railings",
    slug: "railings",
    image: "/products/features/railings.svg",
    animationKind: "feature-architectural",
    shortSpec: "Aluminium & Toughened Glass Balustrades",
    description:
      "Sleek aluminium base-channel and handrail balustrade systems paired with toughened safety glass for balconies and staircases.",
    applications: ["Balconies", "Staircases", "Rooftop Terraces"],
    configurations: ["Spigot-Mounted Glass Railing", "Continuous U-Channel Glass Railing"],
    features: [
      "Minimalist aluminium top-cap & base shoe profiles",
      "Clean unobstructed sightlines",
      "Anodized & powder-coated finish options",
    ],
  },
  {
    name: "ZIP Screen",
    slug: "zip-screen",
    image: "/products/features/zip-screen.svg",
    animationKind: "feature-mesh",
    shortSpec: "Wind-Resistant Retractable Exterior Screen",
    description:
      "Modern motorized or manual retractable ZIP screen systems guided inside side aluminium channels for glare, heat, and insect protection.",
    applications: ["Patios & Pergolas", "Balconies", "Large Facade Windows"],
    configurations: ["Side-Channel Guided ZIP Screen"],
    features: [
      "Taut fabric retention inside aluminium side guides",
      "Blocks harsh sun glare while preserving outward visibility",
      "Neatly conceals into compact head-box when retracted",
    ],
  },
  {
    name: "Retractable Pleated Mesh",
    slug: "retractable-pleated-mesh",
    image: "/products/features/pleated-mesh.svg",
    animationKind: "feature-mesh",
    shortSpec: "Integrated Mosquito Screen System",
    description:
      "Smooth-gliding pleated insect mesh systems designed to integrate cleanly with sliding windows, casements, and wide patio doors.",
    applications: ["Balcony Doors", "Sliding Windows", "Casement Windows"],
    configurations: ["Single-Panel Pleated", "Double-Meeting Pleated"],
    features: [
      "Folds compactly into side cassette when not in use",
      "Low-profile bottom track for barrier-free passage",
      "Tear-resistant pleated mesh fabric",
    ],
  },
  {
    name: "Motorized Venetian and Honeycomb Blinds",
    slug: "motorized-venetian-and-honeycomb-blinds",
    image: "/products/features/motorized-blinds.svg",
    animationKind: "feature-blinds",
    shortSpec: "Automated Light & Privacy Control",
    description:
      "Motorized Venetian and cellular honeycomb blinds offering remote or smart-controlled privacy and thermal comfort.",
    applications: ["Living Rooms", "Master Bedrooms", "Executive Offices"],
    configurations: ["Motorized Venetian Blinds", "Motorized Honeycomb Cellular Blinds"],
    features: [
      "Quiet motorized lift and tilt operation",
      "Thermal-insulating honeycomb cellular structure",
      "Clean integration with modern window frames",
    ],
  },
  {
    name: "Skylights",
    slug: "skylights",
    image: "/products/features/skylights.svg",
    animationKind: "feature-architectural",
    shortSpec: "Overhead Architectural Glazing",
    description:
      "Engineered overhead aluminium skylight systems bringing natural zenithal daylight into double-height foyers, courtyards, and stairwells.",
    applications: ["Double-Height Foyers", "Courtyard Roofs", "Stairwell Atriums"],
    configurations: ["Fixed Pitch Skylight", "Flat Structural Skylight"],
    features: [
      "Drainage-channeled aluminium rafter profiles",
      "Weather-tight structural silicone glazing",
      "Maximizes natural overhead daylighting",
    ],
  },
  {
    name: "Manual Venetian and Honeycomb Blinds",
    slug: "manual-venetian-and-honeycomb-blinds",
    image: "/products/features/manual-blinds.svg",
    animationKind: "feature-blinds",
    shortSpec: "Precision Manual Shading Systems",
    description:
      "Manually operated Venetian and honeycomb blinds delivering smooth, reliable light modulation and daytime privacy.",
    applications: ["Bedrooms", "Home Offices", "Dining & Study Areas"],
    configurations: ["Manual Venetian Blinds", "Manual Honeycomb Blinds"],
    features: [
      "Smooth cord/wand or cordless manual operation",
      "Light-filtering and blackout fabric options",
      "Minimalist headrail profile",
    ],
  },
];

const FEATURE_MODELS: ProductModel[] = FEATURE_ITEMS.map((item, idx) => ({
  id: `feat-${item.slug}`,
  category: "features",
  categoryName: "Features",
  seriesSlug: "architectural-features",
  seriesName: "Architectural Features",
  name: item.name,
  modelCode: item.name,
  slug: item.slug,
  displayOrder: idx + 1,
  description: item.description,
  shortSpec: item.shortSpec,
  mainImage: item.image,
  animationKind: item.animationKind,
  technicalSpecs: [
    { label: "Category", value: "Architectural Features & Screening" },
    { label: "Product", value: item.name },
    { label: "Available Configurations", value: item.configurations.join(" / ") },
    { label: "Dimensions & Limits", value: TBC },
    { label: "Material & Hardware Specs", value: TBC },
  ],
  features: item.features,
  availableFinishes: STANDARD_FINISHES,
  availableConfigurations: item.configurations,
  applications: item.applications,
  pdfFilename: toPdfFilename(item.name, "SkyTech", "Brochure"),
  pdfPath: `/pdfs/${toPdfFilename(item.name, "SkyTech", "Brochure")}`,
  assetSource: "SkyTech Aluminium Architectural Visual",
  specificationSource: "Preliminary Catalogue – Technical Specs Pending Confirmation",
  verificationStatus: "preliminary",
}));

export const ALL_PRODUCT_MODELS: ProductModel[] = [
  ...D_SERIES_MODELS,
  ...SLIM_SERIES_MODELS,
  ...ELEGANCE_SERIES_MODELS,
  ...ELEGANCE_PLUS_SERIES_MODELS,
  ...LUXURY_SERIES_MODELS,
  ...LUXURY_OPTIMA_SERIES_MODELS,
  ...CORNER_MODELS,
  ...TILT_TURN_MODELS,
  ...VERTICAL_SLIDE_MODELS,
  ...CASEMENT_MODELS,
  ...TOP_HUNG_MODELS,
  ...FIXED_MODELS,
  ...SLIDING_FOLDING_MODELS,
  ...VENTILATOR_MODELS,
  ...DOOR_MODELS,
  ...FEATURE_MODELS,
];

export function getModelUrl(model: ProductModel): string {
  if (model.category === "windows" && model.subcategorySlug) {
    return `/products/windows/${model.subcategorySlug}/${model.seriesSlug}/${model.slug}`;
  }
  if (model.category === "features") {
    return `/products/features/${model.slug}`;
  }
  return `/products/${model.category}/${model.seriesSlug}/${model.slug}`;
}

export function getModelsByCategory(category: MainCategorySlug): ProductModel[] {
  return ALL_PRODUCT_MODELS.filter((m) => m.category === category);
}

export function getModelsBySubcategory(subcategorySlug: string): ProductModel[] {
  return ALL_PRODUCT_MODELS.filter(
    (m) => m.category === "windows" && m.subcategorySlug === subcategorySlug
  );
}

export function getWindowSubcategory(slug: string): WindowSubcategoryDefinition | undefined {
  return WINDOW_SUBCATEGORIES.find((s) => s.slug === slug);
}

export function getWhatsAppEnquiryUrl(model: ProductModel): string {
  const parts = [
    model.seriesName !== "Architectural Features" ? model.seriesName : null,
    model.name,
    model.subcategoryName ?? model.categoryName,
  ].filter(Boolean);
  const msg = `Hello SkyTech Aluminium, I am interested in the ${parts.join(" ")}. Please share pricing and installation details.`;
  return `https://wa.me/91${BUSINESS_INFO.mobile}?text=${encodeURIComponent(msg)}`;
}
