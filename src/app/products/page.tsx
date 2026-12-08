import type { Metadata } from "next";
import Link from "next/link";
import CategoryHeroBanner from "@/components/catalogue/CategoryHeroBanner";
import { MAIN_CATEGORIES } from "@/content/catalogue";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Products | SkyTech Aluminium Architectural Systems",
  description:
    "Explore SkyTech Aluminium's complete 85-model product catalogue: Windows (55 models), Ventilators (9 models), Doors (12 models), and Architectural Features (9 systems).",
};

export default function ProductsPage() {
  return (
    <div className="w-full bg-white flex-1">
      <CategoryHeroBanner
        title="Our Key Products"
        subtitle="Explore our complete architectural range of aluminium windows, ventilators, doors, and integrated shading & safety features — engineered for modern living."
        badgeText="85 Precision Models Across 4 Categories"
        bannerImage="/products/categories/windows-banner.svg"
        breadcrumbs={[{ label: "Products" }]}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MAIN_CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={category.href}
              className="group flex flex-col bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-[0_14px_34px_rgba(0,0,0,0.09)] hover:-translate-y-1.5 hover:border-[#E23744]/40 transition-all duration-300"
            >
              <div className="relative aspect-[4/3] bg-[#F4F5F7] overflow-hidden">
                <img
                  src={category.cardImage}
                  alt={`SkyTech Aluminium ${category.name}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/95 text-[#1F1F1F] text-[11px] font-bold shadow-xs">
                  {category.modelCount} Models
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h2 className="font-display font-bold text-xl text-[#1F1F1F] group-hover:text-[#E23744] transition-colors">
                    {category.name}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-[#555555] leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E23744] group-hover:bg-[#C92531] text-white text-xs font-semibold self-start transition-colors">
                  <span>Know More</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
