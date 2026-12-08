import type { Metadata } from "next";
import CategoryHeroBanner from "@/components/catalogue/CategoryHeroBanner";
import SeriesCatalogueView from "@/components/catalogue/SeriesCatalogueView";
import { VENTILATOR_SERIES, getModelsByCategory } from "@/content/catalogue";

export const metadata: Metadata = {
  title: "Ventilators – Oxygen Series | SkyTech Aluminium",
  description:
    "Explore SkyTech Aluminium Oxygen Series ventilators (V1–V9) featuring exhaust fan provisions, glass louvers, and openable privacy sashes with individual technical PDFs.",
};

export default function VentilatorsPage() {
  const models = getModelsByCategory("ventilators");

  return (
    <div className="w-full bg-white flex-1">
      <CategoryHeroBanner
        title="Ventilators"
        subtitle="Oxygen Series architectural aluminium ventilators engineered with exhaust fan provisions, fixed and openable glass louvers, and frosted privacy sashes."
        badgeText="Oxygen Series • 9 Models"
        bannerImage="/products/categories/ventilators-banner.svg"
        breadcrumbs={[
          { label: "Products", href: "/products" },
          { label: "Ventilators" },
        ]}
      />

      <SeriesCatalogueView seriesList={VENTILATOR_SERIES} models={models} />
    </div>
  );
}
