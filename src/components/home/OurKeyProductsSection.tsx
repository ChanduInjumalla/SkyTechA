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
      className="w-full py-16 sm:py-20 bg-[#F6F5F2] border-b border-[#E5E4DF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial MNC Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 mb-10 border-b border-[#E5E4DF]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#434750] mb-3">
              <span className="w-5 h-[2px] bg-[#C82333]" />
              <span>Product Portfolio</span>
            </div>
            <h2
              id="our-key-products-heading"
              className="font-display font-bold text-3xl sm:text-4xl text-[#111317] tracking-[-0.025em]"
            >
              Our Key Products
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#434750] leading-relaxed">
              Explore our premium range of aluminium windows, doors, ventilators and architectural solutions, designed to complement modern living.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111317] hover:text-[#C82333] transition-colors self-start lg:self-end group"
          >
            <span>Explore Full 85-Model Catalogue</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 4-Column Architectural Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MAIN_CATEGORIES.map((category, index) => (
            <Link
              key={category.slug}
              href={category.href}
              style={{ transitionDelay: `${index * 80}ms` }}
              className={`group relative flex flex-col bg-white rounded-xl border border-[#E5E4DF] overflow-hidden hover:border-[#111317]/30 hover:shadow-[0_20px_44px_rgba(17,19,23,0.08)] hover:-translate-y-1 transition-all duration-500 motion-reduce:transition-none motion-reduce:transform-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C82333] ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6 motion-reduce:opacity-100 motion-reduce:translate-y-0"
              }`}
            >
              {/* Top Index & Spec Header */}
              <div className="px-5 py-3 flex items-center justify-between border-b border-[#E5E4DF] bg-[#FAF9F7]">
                <span className="font-mono text-[11px] font-semibold text-[#6B7280]">
                  0{index + 1}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#434750]">
                  {category.modelCount} Models
                </span>
              </div>

              {/* Clean Studio Visual */}
              <div className="relative aspect-[4/3] w-full bg-[#FFFFFF] overflow-hidden border-b border-[#E5E4DF]">
                <img
                  src={category.cardImage}
                  alt={`SkyTech Aluminium ${category.name}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                />
              </div>

              {/* Content & Precision Action */}
              <div className="p-5 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <h3 className="font-display font-bold text-xl text-[#111317] tracking-tight group-hover:text-[#C82333] transition-colors">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#434750] leading-relaxed line-clamp-3">
                    {category.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E5E4DF] flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#111317] group-hover:text-[#C82333] transition-colors">
                    Know More
                  </span>
                  <span className="w-8 h-8 rounded-lg bg-[#F6F5F2] group-hover:bg-[#C82333] text-[#111317] group-hover:text-white flex items-center justify-center transition-colors">
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none" />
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
