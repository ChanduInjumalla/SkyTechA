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
  const title = `${prod.name} | ${cat.name} | SkyTech Aluminium`;
  const description =
    prod.shortDescription ||
    prod.description ||
    `${prod.name} in ${cat.name} by SkyTech Aluminium Hyderabad.`;
  const image = prod.images[0] || cat.image;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: image ? [{ url: image, alt: prod.name }] : undefined,
    },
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

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.skytechaluminium.in" },
        { "@type": "ListItem", position: 2, name: "Products", item: "https://www.skytechaluminium.in/products" },
        {
          "@type": "ListItem",
          position: 3,
          name: cat.name,
          item: `https://www.skytechaluminium.in/products/collection/${cat.slug}`,
        },
        {
          "@type": "ListItem",
          position: 4,
          name: prod.name,
          item: `https://www.skytechaluminium.in/products/collection/${cat.slug}/${prod.slug}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: prod.name,
      category: cat.name,
      description:
        prod.shortDescription ||
        prod.description ||
        `${prod.name} in ${cat.name} by SkyTech Aluminium Hyderabad.`,
      image: prod.images.length > 0 ? prod.images : [cat.image],
      brand: { "@type": "Brand", name: "SkyTech Aluminium" },
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PrismProductDetailView category={cat} product={prod} related={related} />
    </>
  );
}
