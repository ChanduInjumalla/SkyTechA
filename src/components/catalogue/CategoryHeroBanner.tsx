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
    <section className="relative w-full bg-[#16181D] text-white overflow-hidden border-b border-gray-200">
      <div
        className="absolute inset-0 opacity-25 bg-cover bg-center pointer-events-none"
        style={{ backgroundImage: `url('${bannerImage}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#121317] via-[#121317]/90 to-[#121317]/65 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <CatalogueBreadcrumbs items={breadcrumbs} light />

        <div className="mt-5 max-w-3xl">
          {badgeText && (
            <span className="inline-block px-3 py-1 rounded-full bg-[#E23744]/20 border border-[#E23744]/40 text-[#FF8A93] text-[11px] font-bold uppercase tracking-wider mb-3">
              {badgeText}
            </span>
          )}
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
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
