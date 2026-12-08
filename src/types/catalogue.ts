export type MainCategorySlug = "windows" | "ventilators" | "doors" | "features";

export type VerificationStatus =
  | "reference-verified"
  | "preliminary"
  | "awaiting-code-verification";

export type AnimationKind =
  | "sliding"
  | "corner"
  | "tilt-and-turn"
  | "vertical-slide"
  | "casement"
  | "top-hung"
  | "fixed"
  | "sliding-and-folding"
  | "ventilator-louver-fan"
  | "ventilator-sash-fan"
  | "door"
  | "feature-blinds"
  | "feature-louvers"
  | "feature-mesh"
  | "feature-architectural";

export interface SpecRow {
  label: string;
  value: string;
  source?: string;
}

export interface ProductModel {
  id: string;
  category: MainCategorySlug;
  categoryName: string;
  subcategorySlug?: string;
  subcategoryName?: string;
  seriesSlug: string;
  seriesName: string;
  name: string;
  modelCode: string;
  slug: string;
  displayOrder: number;
  trackType?: string;
  profileSize?: string;
  description: string;
  shortSpec: string;
  mainImage: string;
  crossSectionImage?: string;
  animationKind: AnimationKind;
  technicalSpecs: SpecRow[];
  features: string[];
  availableFinishes: string[];
  availableConfigurations: string[];
  applications: string[];
  pdfFilename: string;
  pdfPath: string;
  assetSource: string;
  specificationSource: string;
  verificationStatus: VerificationStatus;
  verificationNote?: string;
}

export interface SeriesDefinition {
  slug: string;
  name: string;
  tagline: string;
  description: string;
}

export interface WindowSubcategoryDefinition {
  slug: string;
  name: string;
  shortDescription: string;
  bannerImage: string;
  cardImage: string;
  series: SeriesDefinition[];
}

export interface MainCategoryDefinition {
  slug: MainCategorySlug;
  name: string;
  headline: string;
  description: string;
  cardImage: string;
  bannerImage: string;
  href: string;
  modelCount: number;
}
