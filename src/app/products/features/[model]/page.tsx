import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailView from "@/components/catalogue/ProductDetailView";
import { ALL_PRODUCT_MODELS } from "@/content/catalogue";

interface PageProps {
  params: Promise<{ model: string }>;
}

function findFeatureModel(modelSlug: string) {
  return ALL_PRODUCT_MODELS.find(
    (m) => m.category === "features" && m.slug === modelSlug
  );
}

export async function generateStaticParams() {
  return ALL_PRODUCT_MODELS.filter((m) => m.category === "features").map((m) => ({
    model: m.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { model } = await params;
  const found = findFeatureModel(model);
  if (!found) return {};
  return {
    title: `${found.name} | Features | SkyTech Aluminium`,
    description: found.description,
  };
}

export default async function FeatureDetailPage({ params }: PageProps) {
  const { model } = await params;
  const found = findFeatureModel(model);
  if (!found) notFound();

  return (
    <ProductDetailView
      model={found}
      breadcrumbs={[
        { label: "Products", href: "/products" },
        { label: "Features", href: "/products/features" },
        { label: found.name },
      ]}
      backHref="/products/features"
      backLabel="Features"
    />
  );
}
