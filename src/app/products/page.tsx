import type { Metadata } from "next";
import Link from "next/link";
import CategoryHeroBanner from "@/components/catalogue/CategoryHeroBanner";
import ProductSearchBar, { SearchableProductItem } from "@/components/catalogue/ProductSearchBar";
import { ALL_PRODUCT_MODELS, MAIN_CATEGORIES, getModelUrl } from "@/content/catalogue";
import { PRISM_CATEGORIES, PRISM_PRODUCTS } from "@/content/prismCatalog";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Products | SkyTech Aluminium Architectural Systems",
  description:
    "Explore SkyTech Aluminium's complete 85-model product catalogue: Windows (55 models), Ventilators (9 models), Doors (12 models), and Architectural Features (9 systems).",
};

export default function ProductsPage() {
  const searchItems: SearchableProductItem[] = [
    ...ALL_PRODUCT_MODELS.map((m) => ({
      title: `${m.seriesName} ${m.name}`,
      subtitle: `${m.subcategoryName ?? m.categoryName} • ${m.modelCode}`,
      href: getModelUrl(m),
    })),
    ...PRISM_PRODUCTS.map((p) => {
      const catSlug = p.categories[0] || "led-mirror";
      const catName = PRISM_CATEGORIES.find((c) => c.slug === catSlug)?.name ?? catSlug;
      return {
        title: p.name,
        subtitle: catName,
        href: `/products/collection/${catSlug}/${p.slug}`,
        image: p.images[0],
      };
    }),
  ];

  return (
    <div className="w-full bg-[#FAF9F5] flex-1">
      <CategoryHeroBanner
        title="Our Key Products"
        subtitle="Explore our complete architectural range of aluminium windows, ventilators, doors, and integrated shading & safety features — engineered for modern living."
        badgeText="85 Precision Models Across 4 Categories"
        bannerImage="/products/categories/windows-banner.svg"
        breadcrumbs={[{ label: "Products" }]}
      />

      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-8 sm:pt-10 pb-2">
        <ProductSearchBar items={searchItems} />
      </section>

      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-6 sm:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MAIN_CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={category.href}
              className="group flex flex-col bg-white rounded-xl border border-[#E5E4DF] overflow-hidden shadow-xs hover:shadow-[0_14px_34px_rgba(0,0,0,0.08)] hover:-translate-y-1 hover:border-[#111317]/25 transition-all duration-300"
            >
              <div className="relative aspect-[4/3] bg-[#F4F5F8] overflow-hidden">
                <img
                  src={category.cardImage}
                  alt={`SkyTech Aluminium ${category.name}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h2 className="font-display font-bold text-xl text-[#111317]">
                    {category.name}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-[#434750] leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#111317] group-hover:bg-black text-white text-xs font-semibold self-start transition-colors">
                  <span>Know More</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Mirrors, Wardrobes, Partitions & Shower Cubicles */}
        <div className="mt-14 pt-12 border-t border-[#E5E4DF]">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111317] tracking-[-0.02em]">
              Mirrors, Wardrobes, Partitions &amp; Shower Cubicles
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#434750]">
              Explore our complete interior glass, LED mirror, SS PVD partition, wardrobe, and shower cubicle collections.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {PRISM_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/products/collection/${cat.slug}`}
                className="group flex flex-col bg-white rounded-xl border border-[#E5E4DF] overflow-hidden shadow-xs hover:shadow-[0_14px_34px_rgba(0,0,0,0.08)] hover:-translate-y-1 hover:border-[#111317]/25 transition-all duration-300"
              >
                <div className="relative aspect-[4/3] bg-[#F4F5F8] overflow-hidden">
                  {cat.image && (
                    <img
                      src={cat.image}
                      alt={cat.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>

                <div className="p-4 flex-1 flex items-center justify-between gap-2">
                  <h3 className="font-display font-bold text-sm sm:text-base text-[#111317]">
                    {cat.name}
                  </h3>
                  <ArrowRight className="w-4 h-4 text-[#111317] shrink-0 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Interior & Window Integration Banner */}
        <div className="mt-10 rounded-xl border border-[#E5E4DF] bg-[#F6F5F2] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold text-xl text-[#111317]">
              Windows &amp; Interior Space Integration
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[#434750]">
              Explore how our aluminium windows, ventilators, doors, and blinds pair with living rooms, kitchens, bedrooms, and balconies.
            </p>
          </div>
          <Link
            href="/products/interior-glazing"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#111317] hover:bg-black text-white text-xs font-semibold shrink-0 self-start sm:self-auto transition-colors"
          >
            <span>Explore Room-by-Room Guide</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
