import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailView from "@/components/catalogue/ProductDetailView";
import { ALL_PRODUCT_MODELS } from "@/content/catalogue";

interface PageProps {
  params: Promise<{ series: string; model: string }>;
}

function findVentilatorModel(series: string, modelSlug: string) {
  return ALL_PRODUCT_MODELS.find(
    (m) =>
      m.category === "ventilators" &&
      m.seriesSlug === series &&
      m.slug === modelSlug
  );
}

export async function generateStaticParams() {
  return ALL_PRODUCT_MODELS.filter((m) => m.category === "ventilators").map((m) => ({
    series: m.seriesSlug,
    model: m.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { series, model } = await params;
  const found = findVentilatorModel(series, model);
  if (!found) return {};
  return {
    title: `${found.name} | Ventilators | SkyTech Aluminium`,
    description: found.description,
  };
}

export default async function VentilatorDetailPage({ params }: PageProps) {
  const { series, model } = await params;
  const found = findVentilatorModel(series, model);
  if (!found) notFound();

  return (
    <ProductDetailView
      model={found}
      breadcrumbs={[
        { label: "Products", href: "/products" },
        { label: "Ventilators", href: "/products/ventilators" },
        { label: found.name },
      ]}
      backHref="/products/ventilators"
      backLabel="Ventilators"
    />
  );
}
