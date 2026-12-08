import type { MetadataRoute } from "next";
import {
  ALL_PRODUCT_MODELS,
  MAIN_CATEGORIES,
  WINDOW_SUBCATEGORIES,
  getModelUrl,
} from "@/content/catalogue";
import { PRISM_CATEGORIES } from "@/content/prismCatalog";

const BASE_URL = "https://skytechwindows.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    "",
    "/products",
    "/about-us",
    "/contact-us",
    "/projects",
    "/price-calculators",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.85,
  }));

  const categoryRoutes = MAIN_CATEGORIES.map((cat) => ({
    url: `${BASE_URL}${cat.href}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const subcategoryRoutes = WINDOW_SUBCATEGORIES.map((sub) => ({
    url: `${BASE_URL}/products/windows/${sub.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const modelRoutes = ALL_PRODUCT_MODELS.map((model) => ({
    url: `${BASE_URL}${getModelUrl(model)}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const collectionRoutes = PRISM_CATEGORIES.map((cat) => ({
    url: `${BASE_URL}/products/collection/${cat.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...categoryRoutes, ...subcategoryRoutes, ...collectionRoutes, ...modelRoutes];
}
