import type { Metadata } from "next";
import CategoryHeroBanner from "@/components/catalogue/CategoryHeroBanner";
import SeriesCatalogueView from "@/components/catalogue/SeriesCatalogueView";
import { getModelsByCategory } from "@/content/catalogue";
import { SeriesDefinition } from "@/types/catalogue";

export const metadata: Metadata = {
  title: "Architectural Features & Screening | SkyTech Aluminium",
  description:
    "Explore SkyTech Aluminium architectural features: Georgian Bars, Invisible Grills, Movable Louvers, Railings, ZIP Screen, Retractable Pleated Mesh, Motorized & Manual Blinds, and Skylights.",
};

const FEATURES_SERIES: SeriesDefinition[] = [
  {
    slug: "architectural-features",
    name: "Architectural Features",
    tagline: "9 Complementary Glazing, Screening & Shading Systems",
    description:
      "Integrated architectural enhancements engineered to pair seamlessly with SkyTech Aluminium windows, doors, and facades.",
  },
];

export default function FeaturesPage() {
  const models = getModelsByCategory("features");

  return (
    <div className="w-full bg-white flex-1">
      <CategoryHeroBanner
        title="Features"
        subtitle="Architectural glazing enhancements, invisible safety grills, adjustable louvers, glass railings, retractable screens, skylights, and motorized shading."
        badgeText="9 Architectural Systems"
        bannerImage="/products/categories/features-banner.svg"
        breadcrumbs={[
          { label: "Products", href: "/products" },
          { label: "Features" },
        ]}
      />

      <SeriesCatalogueView seriesList={FEATURES_SERIES} models={models} />
    </div>
  );
}
