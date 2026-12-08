import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailView from "@/components/catalogue/ProductDetailView";
import { ALL_PRODUCT_MODELS } from "@/content/catalogue";

interface PageProps {
  params: Promise<{
    subcategory: string;
    series: string;
    model: string;
  }>;
}

function findWindowModel(subcategory: string, series: string, modelSlug: string) {
  return ALL_PRODUCT_MODELS.find(
    (m) =>
      m.category === "windows" &&
      m.subcategorySlug === subcategory &&
      m.seriesSlug === series &&
      m.slug === modelSlug
  );
}

export async function generateStaticParams() {
  return ALL_PRODUCT_MODELS.filter((m) => m.category === "windows" && m.subcategorySlug).map(
    (m) => ({
      subcategory: m.subcategorySlug!,
      series: m.seriesSlug,
      model: m.slug,
    })
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { subcategory, series, model } = await params;
  const found = findWindowModel(subcategory, series, model);
  if (!found) return {};
  return {
    title: `${found.seriesName} ${found.name} | ${found.subcategoryName} | SkyTech Aluminium`,
    description: found.description,
  };
}

export default async function WindowModelDetailPage({ params }: PageProps) {
  const { subcategory, series, model } = await params;
  const found = findWindowModel(subcategory, series, model);
  if (!found) notFound();

  return (
    <ProductDetailView
      model={found}
      breadcrumbs={[
        { label: "Products", href: "/products" },
        { label: "Windows", href: "/products/windows" },
        {
          label: found.subcategoryName ?? "Windows",
          href: `/products/windows/${found.subcategorySlug}`,
        },
        { label: found.name },
      ]}
      backHref={`/products/windows/${found.subcategorySlug}`}
      backLabel={found.subcategoryName ?? "Windows"}
    />
  );
}
