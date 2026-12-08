import React from "react";
import CatalogueBreadcrumbs, { BreadcrumbItem } from "@/components/catalogue/CatalogueBreadcrumbs";

interface CategoryHeroBannerProps {
  title: string;
  subtitle: string;
  badgeText?: string;
  bannerImage?: string;
  breadcrumbs: BreadcrumbItem[];
}

export default function CategoryHeroBanner({
  title,
  subtitle,
  breadcrumbs,
}: CategoryHeroBannerProps) {
  return (
    <div className="w-full bg-white">
      {/* Clean Top Breadcrumb Strip */}
      <div className="bg-[#F6F5F2] border-b border-[#E5E4DF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-3.5">
          <CatalogueBreadcrumbs items={breadcrumbs} />
        </div>
      </div>

      {/* Clean Light Page Title Header */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-8 sm:pt-10 pb-2">
        <div className="max-w-3xl">
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#111317] tracking-[-0.025em]">
            {title}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#434750] leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}
