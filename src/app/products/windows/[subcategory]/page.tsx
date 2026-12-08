import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryHeroBanner from "@/components/catalogue/CategoryHeroBanner";
import SeriesCatalogueView from "@/components/catalogue/SeriesCatalogueView";
import {
  WINDOW_SUBCATEGORIES,
  getModelsBySubcategory,
  getWindowSubcategory,
} from "@/content/catalogue";

interface PageProps {
  params: Promise<{ subcategory: string }>;
}

export async function generateStaticParams() {
  return WINDOW_SUBCATEGORIES.map((s) => ({ subcategory: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { subcategory } = await params;
  const sub = getWindowSubcategory(subcategory);
  if (!sub) return {};
  return {
    title: `${sub.name} | Windows | SkyTech Aluminium`,
    description: `${sub.shortDescription} Explore all ${sub.name} series and download individual technical PDF brochures.`,
  };
}

export default async function WindowSubcategoryPage({ params }: PageProps) {
  const { subcategory } = await params;
  const sub = getWindowSubcategory(subcategory);
  if (!sub) notFound();

  const models = getModelsBySubcategory(sub.slug);

  return (
    <div className="w-full bg-white flex-1">
      <CategoryHeroBanner
        title={sub.name}
        subtitle={sub.shortDescription}
        badgeText={`${sub.series.length} ${sub.series.length === 1 ? "Series" : "Series"} • ${models.length} Models`}
        bannerImage={sub.bannerImage}
        breadcrumbs={[
          { label: "Products", href: "/products" },
          { label: "Windows", href: "/products/windows" },
          { label: sub.name },
        ]}
      />

      <SeriesCatalogueView seriesList={sub.series} models={models} />
    </div>
  );
}
