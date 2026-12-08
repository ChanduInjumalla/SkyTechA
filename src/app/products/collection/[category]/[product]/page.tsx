import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PrismProductDetailView from "@/components/catalogue/PrismProductDetailView";
import {
  PRISM_CATEGORIES,
  PRISM_PRODUCTS,
  getPrismCategory,
  getPrismProduct,
  getPrismProductsByCategory,
} from "@/content/prismCatalog";

interface PageProps {
  params: Promise<{ category: string; product: string }>;
}

export async function generateStaticParams() {
  const params: Array<{ category: string; product: string }> = [];
  for (const prod of PRISM_PRODUCTS) {
    for (const catSlug of prod.categories) {
      if (PRISM_CATEGORIES.some((c) => c.slug === catSlug)) {
        params.push({ category: catSlug, product: prod.slug });
      }
    }
  }
  return params;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category, product } = await params;
  const cat = getPrismCategory(category);
  const prod = getPrismProduct(category, product);
  if (!cat || !prod) return {};
  return {
    title: `${prod.name} | ${cat.name} | SkyTech Aluminium`,
    description:
      prod.shortDescription ||
      prod.description ||
      `${prod.name} in ${cat.name} by SkyTech Aluminium Hyderabad.`,
  };
}

export default async function PrismProductDetailPage({ params }: PageProps) {
  const { category, product } = await params;
  const cat = getPrismCategory(category);
  const prod = getPrismProduct(category, product);
  if (!cat || !prod) notFound();

  const related = getPrismProductsByCategory(cat.slug)
    .filter((p) => p.id !== prod.id)
    .slice(0, 4);

  return <PrismProductDetailView category={cat} product={prod} related={related} />;
}
