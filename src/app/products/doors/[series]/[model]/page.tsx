import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailView from "@/components/catalogue/ProductDetailView";
import { ALL_PRODUCT_MODELS } from "@/content/catalogue";

interface PageProps {
  params: Promise<{ series: string; model: string }>;
}

function findDoorModel(series: string, modelSlug: string) {
  return ALL_PRODUCT_MODELS.find(
    (m) =>
      m.category === "doors" &&
      m.seriesSlug === series &&
      m.slug === modelSlug
  );
}

export async function generateStaticParams() {
  return ALL_PRODUCT_MODELS.filter((m) => m.category === "doors").map((m) => ({
    series: m.seriesSlug,
    model: m.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { series, model } = await params;
  const found = findDoorModel(series, model);
  if (!found) return {};
  return {
    title: `${found.seriesName} ${found.name} | Doors | SkyTech Aluminium`,
    description: found.description,
  };
}

export default async function DoorDetailPage({ params }: PageProps) {
  const { series, model } = await params;
  const found = findDoorModel(series, model);
  if (!found) notFound();

  return (
    <ProductDetailView
      model={found}
      breadcrumbs={[
        { label: "Products", href: "/products" },
        { label: "Doors", href: "/products/doors" },
        { label: found.name },
      ]}
      backHref="/products/doors"
      backLabel="Doors"
    />
  );
}
