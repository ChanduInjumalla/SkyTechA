"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MAIN_CATEGORIES } from "@/content/catalogue";
import { ArrowRight } from "lucide-react";

export default function OurKeyProductsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="our-key-products-heading"
      className="w-full py-12 sm:py-16 bg-[#F8F9FA] border-b border-gray-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-8 sm:mb-10">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#E23744] mb-2">
            SkyTech Architectural Systems
          </span>
          <h2
            id="our-key-products-heading"
            className="font-display font-bold text-2xl sm:text-3xl lg:text-[34px] text-[#1F1F1F] tracking-tight"
          >
            Our Key Products
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#4A4A4A] leading-relaxed">
            Explore our premium range of aluminium windows, doors, ventilators and architectural solutions, designed to complement modern living.
          </p>
        </div>

        {/* 4-Card Responsive Grid (Desktop: 4 in 1 row, Tablet: 2 per row, Mobile: 1 col) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {MAIN_CATEGORIES.map((category, index) => (
            <Link
              key={category.slug}
              href={category.href}
              style={{ transitionDelay: `${index * 90}ms` }}
              className={`group relative flex flex-col bg-white rounded-2xl border border-gray-200/90 overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_36px_rgba(0,0,0,0.1)] hover:-translate-y-1.5 hover:border-[#E23744]/40 transition-all duration-500 motion-reduce:transition-none motion-reduce:transform-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E23744] ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6 motion-reduce:opacity-100 motion-reduce:translate-y-0"
              }`}
            >
              {/* Product Architectural Visual */}
              <div className="relative aspect-[4/3] w-full bg-[#F2F4F7] overflow-hidden">
                <img
                  src={category.cardImage}
                  alt={`SkyTech Aluminium ${category.name}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/95 text-[#1F1F1F] text-[11px] font-bold shadow-xs">
                  {category.modelCount} Models
                </span>
              </div>

              {/* Card Copy + Know More CTA */}
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-[#1F1F1F] group-hover:text-[#E23744] transition-colors">
                    {category.name}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#555555] leading-relaxed line-clamp-3">
                    {category.description}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between border-t border-gray-100">
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E23744] group-hover:bg-[#C92531] text-white text-xs font-semibold transition-colors shadow-xs">
                    <span>Know More</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
