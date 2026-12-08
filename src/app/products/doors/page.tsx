import type { Metadata } from "next";
import CategoryHeroBanner from "@/components/catalogue/CategoryHeroBanner";
import SeriesCatalogueView from "@/components/catalogue/SeriesCatalogueView";
import { DOOR_SERIES, getModelsByCategory } from "@/content/catalogue";

export const metadata: Metadata = {
  title: "Aluminium Doors | SkyTech Aluminium",
  description:
    "Explore SkyTech Aluminium door systems across Urban, Vogue, Vogue Plus, Finesse, and Finesse Plus series (12 models) with downloadable technical brochures.",
};

export default function DoorsPage() {
  const models = getModelsByCategory("doors");

  return (
    <div className="w-full bg-white flex-1">
      <CategoryHeroBanner
        title="Doors"
        subtitle="Full-height architectural aluminium door systems across five specialized profile series — engineered for residential suites, balconies, and commercial entries."
        badgeText="5 Series • 12 Models"
        bannerImage="/products/categories/doors-banner.svg"
        breadcrumbs={[
          { label: "Products", href: "/products" },
          { label: "Doors" },
        ]}
      />

      <SeriesCatalogueView seriesList={DOOR_SERIES} models={models} />
    </div>
  );
}
