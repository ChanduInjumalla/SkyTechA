import rawCatalog from "./prismCatalog.json";
import { BUSINESS_INFO } from "./business.ts";

export interface PrismAttribute {
  name: string;
  terms: string[];
}

export interface PrismCategory {
  id: number;
  name: string;
  slug: string;
  count: number;
  image: string;
}

export interface PrismProduct {
  id: number;
  name: string;
  slug: string;
  categories: string[];
  shortDescription: string;
  description: string;
  images: string[];
  attributes: PrismAttribute[];
}

const NAME_FIXES: Record<string, string> = {
  "fabric-lamination-glass": "Fabric Lamination Glass",
  "ss-pvd-fix-partition": "SS PVD Fix Partition",
  "framless-shower": "Frameless Shower",
};

export const PRISM_CATEGORIES: PrismCategory[] = (rawCatalog.categories as PrismCategory[]).map(
  (c) => ({
    ...c,
    name: NAME_FIXES[c.slug] ?? c.name,
  })
);

export const PRISM_PRODUCTS: PrismProduct[] = rawCatalog.products as PrismProduct[];

export function getPrismCategory(slug: string): PrismCategory | undefined {
  return PRISM_CATEGORIES.find((c) => c.slug === slug);
}

export function getPrismProductsByCategory(categorySlug: string): PrismProduct[] {
  return PRISM_PRODUCTS.filter((p) => p.categories.includes(categorySlug));
}

export function getPrismProduct(
  categorySlug: string,
  productSlug: string
): PrismProduct | undefined {
  return PRISM_PRODUCTS.find(
    (p) => p.categories.includes(categorySlug) && p.slug === productSlug
  );
}

export function getPrismWhatsAppUrl(product: PrismProduct, categoryName: string): string {
  const msg = `Hello SkyTech Aluminium, I am interested in ${product.name} (${categoryName}). Please share specifications and quotation details.`;
  return `https://wa.me/91${BUSINESS_INFO.mobile}?text=${encodeURIComponent(msg)}`;
}
