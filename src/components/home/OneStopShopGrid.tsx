"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { PRISM_CATEGORIES } from "@/content/prismCatalog";

const CATEGORY_SUBTITLES: Record<string, string> = {
  "led-mirror": "Backlit & laser-etched smart mirrors",
  "designer-mirror": "SS PVD & decorative wall mirrors",
  "aluminium-wardrobe": "Slim-frame glass & aluminium closets",
  "openable-wardrobe-series": "Hinged architectural wardrobe systems",
  "sliding-wardrobe": "Smooth-glide aluminium sliding closets",
  "shelf-series": "Modular open shelving & walk-in systems",
  "wardrobe-accessories": "Soft-close racks, safes & organizers",
  "aluminium-partition": "Slim-profile acoustic room dividers",
  "ss-pvd-fix-partition": "PVD-coated stainless fixed glass walls",
  "synchro-sliding-partition": "Synchronized multi-panel glass doors",
  "aluminium-shower-cubicle": "Moisture-proof framed shower enclosures",
  "ss-pvd-shower-cubicle": "Luxury PVD finish shower cubicles",
  "framless-shower": "Minimalist toughened glass enclosures",
  "3d-embossed-glass": "Textured architectural feature glass",
  "fabric-lamination-glass": "Laminated fabric safety & decor glass",
  "stain-glass": "Artistic stained architectural glazing",
};

export default function OneStopShopGrid() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const checkScrollState = useCallback(() => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    const maxScroll = scrollWidth - clientWidth;

    setCanScrollLeft(scrollLeft > 15);
    setCanScrollRight(scrollLeft < maxScroll - 15);

    if (maxScroll > 0) {
      setScrollProgress(Math.min(Math.max(scrollLeft / maxScroll, 0), 1));
    }
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    checkScrollState();
    el.addEventListener("scroll", checkScrollState, { passive: true });
    window.addEventListener("resize", checkScrollState);

    return () => {
      el.removeEventListener("scroll", checkScrollState);
      window.removeEventListener("resize", checkScrollState);
    };
  }, [checkScrollState]);

  const handleScroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const cardStep = 340;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -cardStep : cardStep,
      behavior: "smooth",
    });
  };

  return (
    <section className="pt-10 sm:pt-14 pb-8 sm:pb-10 bg-white select-none border-b border-[#E5E4DF]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Clean Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl md:text-[32px] font-bold text-[#111317] tracking-tight leading-snug">
              One-stop shop for all things interiors
            </h2>
            <p className="text-xs sm:text-sm text-[#434750] mt-2 leading-relaxed font-normal">
              Explore our LED mirrors, designer mirrors, aluminium wardrobes, SS PVD partitions, shower cubicles, and decorative architectural glass.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C82333] hover:text-[#A71D2A] transition-colors shrink-0"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Carousel Container */}
        <div className="relative group/carousel">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleScroll("left");
            }}
            aria-label="Scroll left"
            className={`hidden md:flex absolute -left-3 sm:-left-5 top-[42%] -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white shadow-[0_4px_16px_rgba(0,0,0,0.12)] border border-gray-100 items-center justify-center text-[#111317] hover:scale-105 active:scale-95 transition-all cursor-pointer ${
              canScrollLeft ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
            }`}
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleScroll("right");
            }}
            aria-label="Scroll right"
            className={`hidden md:flex absolute -right-3 sm:-right-5 top-[42%] -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white shadow-[0_4px_16px_rgba(0,0,0,0.12)] border border-gray-100 items-center justify-center text-[#111317] hover:scale-105 active:scale-95 transition-all cursor-pointer ${
              canScrollRight ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
            }`}
          >
            <ChevronRight className="w-5 h-5" strokeWidth={2.5} />
          </button>

          <div
            ref={scrollRef}
            className="flex gap-4 sm:gap-5 overflow-x-auto scroll-smooth py-2 px-1 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {PRISM_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/products/collection/${cat.slug}`}
                className="group snap-start shrink-0 w-[210px] sm:w-[250px] lg:w-[265px] bg-white rounded-xl border border-[#E5E4DF] overflow-hidden hover:border-[#111317]/25 hover:shadow-[0_12px_28px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full bg-[#F4F5F8] overflow-hidden">
                  {cat.image && (
                    <img
                      src={cat.image}
                      alt={cat.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                  )}
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-sm sm:text-base text-[#111317] leading-snug">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-[#434750] mt-1 line-clamp-2 leading-relaxed">
                      {CATEGORY_SUBTITLES[cat.slug] ?? `Explore ${cat.name} designs`}
                    </p>
                  </div>

                  <div className="flex items-center justify-end pt-2 border-t border-[#E5E4DF]">
                    <ChevronRight className="w-4 h-4 text-[#111317] transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Scroll Progress Bar */}
        <div className="mt-4 flex justify-center">
          <div className="w-24 sm:w-28 h-[3px] bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#111317] rounded-full transition-all duration-150"
              style={{ width: `${Math.max(20, scrollProgress * 100)}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
