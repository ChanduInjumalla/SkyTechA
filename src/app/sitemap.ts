import type { MetadataRoute } from "next";
import {
  ALL_PRODUCT_MODELS,
  MAIN_CATEGORIES,
  WINDOW_SUBCATEGORIES,
  getModelUrl,
} from "@/content/catalogue";
import { PRISM_CATEGORIES, PRISM_PRODUCTS } from "@/content/prismCatalog";

const BASE_URL = "https://www.skytechaluminium.in";

const LANDING_ROUTES = [
  "/12mm-glass-partitions",
  "/3d-visualization",
  "/acp-cladding",
  "/aluminium-casement-windows",
  "/aluminium-domal-windows",
  "/aluminium-mosquito-sliding-doors",
  "/aluminium-sliding-windows",
  "/aluminium-wardrobes",
  "/aluminium-windows",
  "/architectural-designing",
  "/balcony-french-doors",
  "/bedroom-designs",
  "/diamond-mirror-work",
  "/execution-works",
  "/facade-elevation",
  "/false-ceiling-designs",
  "/glass-doors-office",
  "/glass-partitions",
  "/glass-railings",
  "/hayathnagar-hyderabad",
  "/hpl-panelling",
  "/interior-designing",
  "/kids-bedroom-designs",
  "/living-room-interiors",
  "/modular-kitchens",
  "/modular-wardrobes",
  "/office-aluminium-partitions",
  "/profile-cupboards",
  "/profile-doors-45mm",
  "/profile-pooja-doors-20mm",
  "/slim-profile-doors",
  "/slim-profile-partitions",
  "/structural-glazing",
  "/study-room-designs",
  "/telescopic-partitions-16x45",
  "/upvc-windows",
  "/wholesale-aluminium-iron-products",
];

const DESIGN_IDEA_CATEGORIES = [
  "kitchen-designs",
  "wardrobe-designs",
  "bathroom-designs",
  "living-room-designs",
  "bedroom-designs",
  "window-designs",
  "door-designs",
  "balcony-designs",
  "modular-kitchens",
  "aluminium-wardrobes",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    "",
    "/products",
    "/products/interior-glazing",
    "/about-us",
    "/contact-us",
    "/projects",
    "/price-calculators",
    "/design-ideas",
    "/help",
    "/terms-and-conditions",
    "/privacy-policy",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.85,
  }));

  const landingRoutes = LANDING_ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const designIdeaRoutes = DESIGN_IDEA_CATEGORIES.map((slug) => ({
    url: `${BASE_URL}/design-ideas/${slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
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

  const prismProductRoutes: MetadataRoute.Sitemap = [];
  const seenUrls = new Set<string>();
  for (const product of PRISM_PRODUCTS) {
    for (const catSlug of product.categories) {
      const url = `${BASE_URL}/products/collection/${catSlug}/${product.slug}`;
      if (!seenUrls.has(url)) {
        seenUrls.add(url);
        prismProductRoutes.push({
          url,
          lastModified: now,
          changeFrequency: "monthly" as const,
          priority: 0.7,
        });
      }
    }
  }

  return [
    ...staticRoutes,
    ...landingRoutes,
    ...designIdeaRoutes,
    ...categoryRoutes,
    ...subcategoryRoutes,
    ...collectionRoutes,
    ...modelRoutes,
    ...prismProductRoutes,
  ];
}
