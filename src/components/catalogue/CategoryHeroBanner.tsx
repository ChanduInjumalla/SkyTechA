import React from "react";
import CatalogueBreadcrumbs, { BreadcrumbItem } from "@/components/catalogue/CatalogueBreadcrumbs";

interface CategoryHeroBannerProps {
  title: string;
  subtitle: string;
  badgeText?: string;
  bannerImage: string;
  breadcrumbs: BreadcrumbItem[];
}

export default function CategoryHeroBanner({
  title,
  subtitle,
  badgeText,
  bannerImage,
  breadcrumbs,
}: CategoryHeroBannerProps) {
  return (
    <section className="relative w-full bg-[#0E1014] text-white overflow-hidden border-b border-white/10">
      <div
        className="absolute inset-0 opacity-20 bg-cover bg-center pointer-events-none"
        style={{ backgroundImage: `url('${bannerImage}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0E1014] via-[#0E1014]/92 to-[#0E1014]/70 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <CatalogueBreadcrumbs items={breadcrumbs} light />

        <div className="mt-6 max-w-3xl">
          {badgeText && (
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-gray-300 mb-3">
              <span className="w-5 h-[2px] bg-[#C82333]" />
              <span>{badgeText}</span>
            </div>
          )}
          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] text-white">
            {title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-300 leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
