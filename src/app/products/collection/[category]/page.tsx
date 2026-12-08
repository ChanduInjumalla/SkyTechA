import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryHeroBanner from "@/components/catalogue/CategoryHeroBanner";
import PrismCategoryView from "@/components/catalogue/PrismCategoryView";
import {
  PRISM_CATEGORIES,
  getPrismCategory,
  getPrismProductsByCategory,
} from "@/content/prismCatalog";

interface PageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return PRISM_CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const cat = getPrismCategory(category);
  if (!cat) return {};
  return {
    title: `${cat.name} | Products | SkyTech Aluminium`,
    description: `Explore ${cat.name} designs and architectural interior glazing solutions by SkyTech Aluminium Hyderabad.`,
  };
}

export default async function PrismCategoryPage({ params }: PageProps) {
  const { category } = await params;
  const cat = getPrismCategory(category);
  if (!cat) notFound();

  const products = getPrismProductsByCategory(cat.slug);

  return (
    <div className="w-full bg-white flex-1">
      <CategoryHeroBanner
        title={cat.name}
        subtitle={`Explore our curated ${cat.name.toLowerCase()} collection engineered for modern Indian residences and commercial interiors.`}
        breadcrumbs={[
          { label: "Products", href: "/products" },
          { label: cat.name },
        ]}
      />

      <PrismCategoryView category={cat} products={products} />
    </div>
  );
}
