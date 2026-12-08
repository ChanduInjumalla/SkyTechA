"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight, ShieldCheck } from "lucide-react";

interface HeroSlide {
  id: number;
  eyebrow: string;
  heading: string;
  subcopy: string;
  ctaText: string;
  ctaHref: string;
  secondaryText: string;
  secondaryHref: string;
  image: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    eyebrow: "ARCHITECTURAL FENESTRATION & INTERIORS",
    heading: "Precision Aluminium Systems Engineered for Modern Architecture.",
    subcopy:
      "Bespoke sliding, casement, and structural glazing profiles fabricated to millimeter tolerances for luxury residences and commercial towers.",
    ctaText: "Explore Product Catalogue",
    ctaHref: "/products",
    secondaryText: "Estimate Project Cost",
    secondaryHref: "/contact-us",
    image:
      "https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?auto=format&fit=crop&w=2000&q=85",
  },
  {
    id: 2,
    eyebrow: "10-YEAR STRUCTURAL WARRANTY • HYDERABAD",
    heading: "Seamless Indoor–Outdoor Living with Minimal Sightlines.",
    subcopy:
      "From slim-interlock villa sliders to acoustic multi-chamber uPVC and 12mm toughened glass partitions.",
    ctaText: "View Window Systems",
    ctaHref: "/products/windows",
    secondaryText: "Book Site Measurement",
    secondaryHref: "/contact-us",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85",
  },
  {
    id: 3,
    eyebrow: "TURNKEY DESIGN, FABRICATION & EXECUTION",
    heading: "One Architectural Partner From Blueprint to Handover.",
    subcopy:
      "Integrated aluminium fenestration, custom kitchens, anodized wardrobes, and facade cladding under unified engineering supervision.",
    ctaText: "Consult Our Engineers",
    ctaHref: "/contact-us",
    secondaryText: "View Recent Projects",
    secondaryHref: "/projects",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=85",
  },
];

export default function HomeHero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  const activeSlide = HERO_SLIDES[currentSlide];

  return (
    <div className="relative w-full bg-[#0E1014]">
      <section className="relative w-full h-[68vh] sm:h-[74vh] min-h-[480px] max-h-[680px] overflow-hidden bg-[#0E1014] select-none">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <div
              className="absolute inset-0 bg-cover bg-center transform transition-transform duration-[8000ms] ease-out scale-105"
              style={{ backgroundImage: `url(${slide.image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0E1014]/92 via-[#0E1014]/65 to-[#0E1014]/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E1014]/90 via-transparent to-[#0E1014]/35" />
          </div>
        ))}

        {/* Editorial Left-Aligned MNC Hero Content */}
        <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-between py-10 sm:py-14">
          <div />

          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80">
              <span className="w-6 h-[2px] bg-[#C82333]" />
              <span>{activeSlide.eyebrow}</span>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-[54px] text-white tracking-[-0.03em] leading-[1.08]">
              {activeSlide.heading}
            </h1>

            <p className="text-sm sm:text-base text-gray-300 max-w-2xl leading-relaxed font-normal">
              {activeSlide.subcopy}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                href={activeSlide.ctaHref}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#C82333] hover:bg-[#A71D2A] text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors shadow-lg shadow-black/25"
              >
                <span>{activeSlide.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href={activeSlide.secondaryHref}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors"
              >
                <span>{activeSlide.secondaryText}</span>
              </Link>
            </div>
          </div>

          {/* Bottom Architectural Spec & Slide Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/15">
            <div className="hidden sm:flex items-center gap-6 text-xs text-gray-300">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C82333]" />
                <span>85 Technical Systems</span>
              </span>
              <span className="text-white/20">|</span>
              <span>6063-T6 Extrusion Profiles</span>
              <span className="text-white/20">|</span>
              <span>Hayathnagar Fabrication Hub, Hyderabad</span>
            </div>

            <div className="flex items-center gap-3 ml-auto">
              <span className="font-mono text-xs text-white/70 mr-1">
                0{currentSlide + 1} / 0{HERO_SLIDES.length}
              </span>
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
