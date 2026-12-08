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
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="our-key-products-heading"
      className="w-full py-10 sm:py-16 bg-[#FAF9F5] border-b border-gray-100"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Clean Minimalist Heading */}
        <div className="max-w-2xl mb-6 sm:mb-10">
          <h2
            id="our-key-products-heading"
            className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#111317] tracking-[-0.025em]"
          >
            Our Key Products
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#434750] leading-relaxed">
            Explore our premium range of aluminium windows, doors, ventilators and architectural solutions, designed to complement modern living.
          </p>
        </div>

        {/* MOBILE VIEW: Clean 2x2 Grid with ONLY Category Names (No Photos, No Extra Text) */}
        <div className="grid grid-cols-2 gap-3 md:hidden">
          {MAIN_CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={category.href}
              className="flex items-center justify-center py-5 px-4 rounded-xl border border-gray-200 bg-[#F8F8F7] hover:border-[#C82333] hover:text-[#C82333] text-center transition-colors"
            >
              <span className="font-display font-bold text-sm text-[#111317]">
                {category.name}
              </span>
            </Link>
          ))}
        </div>

        {/* TABLET & DESKTOP VIEW: Full-Bleed Realistic Architectural Photography Cards */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {MAIN_CATEGORIES.map((category, index) => (
            <Link
              key={category.slug}
              href={category.href}
              style={{ transitionDelay: `${index * 70}ms` }}
              className={`group relative aspect-[3/4] rounded-xl overflow-hidden bg-[#111317] shadow-sm hover:shadow-xl transition-all duration-500 motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C82333] ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-5 motion-reduce:opacity-100 motion-reduce:translate-y-0"
              }`}
            >
              {/* Full-Bleed Architectural Photograph */}
              <img
                src={category.cardImage}
                alt={category.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
              />

              {/* Subtle Bottom Dark Scrim for Clean Contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

              {/* Minimalist Bottom Label + Know More */}
              <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-3">
                <div>
                  <h3 className="font-display font-bold text-xl text-white tracking-tight">
                    {category.name}
                  </h3>
                  <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-white/80 group-hover:text-white transition-colors">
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
