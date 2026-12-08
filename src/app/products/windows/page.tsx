import type { Metadata } from "next";
import Link from "next/link";
import CategoryHeroBanner from "@/components/catalogue/CategoryHeroBanner";
import { WINDOW_SUBCATEGORIES, getModelsBySubcategory } from "@/content/catalogue";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Aluminium Windows | SkyTech Aluminium",
  description:
    "Explore 8 architectural aluminium window categories and 55 precision models: Sliding, Corner, Tilt & Turn, Vertical Slide, Casement, Top Hung, Fixed, and Sliding & Folding Windows.",
};

export default function WindowsCategoryPage() {
  return (
    <div className="w-full bg-white flex-1">
      <CategoryHeroBanner
        title="Windows"
        subtitle="Precision-engineered architectural aluminium window systems across 8 specialized categories and 55 individual configurations."
        badgeText="8 Categories • 55 Models"
        bannerImage="/products/categories/windows-banner.svg"
        breadcrumbs={[
          { label: "Products", href: "/products" },
          { label: "Windows" },
        ]}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mb-8 sm:mb-10 max-w-2xl">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1F1F1F]">
            Window Categories
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#555555]">
            Select a window system below to explore profile series, interactive mechanism previews, and individual model technical brochures.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WINDOW_SUBCATEGORIES.map((sub) => {
            const count = getModelsBySubcategory(sub.slug).length;
            return (
              <Link
                key={sub.slug}
                href={`/products/windows/${sub.slug}`}
                className="group flex flex-col bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-[0_14px_34px_rgba(0,0,0,0.09)] hover:-translate-y-1.5 hover:border-[#E23744]/40 transition-all duration-300"
              >
                <div className="relative aspect-[4/3] bg-[#F4F5F7] overflow-hidden">
                  <img
                    src={sub.cardImage}
                    alt={`SkyTech Aluminium ${sub.name}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/95 text-[#1F1F1F] text-[11px] font-bold shadow-xs">
                    {count} {count === 1 ? "Model" : "Models"}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#1F1F1F] group-hover:text-[#E23744] transition-colors">
                      {sub.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#555555] leading-relaxed line-clamp-3">
                      {sub.shortDescription}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E23744] group-hover:gap-2.5 transition-all">
                    <span>Explore Products</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
