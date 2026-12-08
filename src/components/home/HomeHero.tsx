"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

interface HeroSlide {
  id: number;
  heading: string;
  ctaText: string;
  ctaHref: string;
  image: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    heading: "Precision Aluminium & Architectural Systems.",
    ctaText: "Explore Products",
    ctaHref: "/products",
    image:
      "https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?auto=format&fit=crop&w=2000&q=85",
  },
  {
    id: 2,
    heading: "Minimal Sightlines. Maximum Clarity.",
    ctaText: "View Window Systems",
    ctaHref: "/products/windows",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85",
  },
  {
    id: 3,
    heading: "Engineered for Modern Living.",
    ctaText: "Book Consultation",
    ctaHref: "/contact-us",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=85",
  },
];

export default function HomeHero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  const activeSlide = HERO_SLIDES[currentSlide];

  return (
    <section className="relative w-full h-[46vh] min-h-[340px] sm:h-[68vh] sm:min-h-[480px] max-h-[660px] overflow-hidden bg-[#0E1014] select-none">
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
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20" />
        </div>
      ))}

      {/* Centered Architectural Hero Copy (Vertically & Horizontally Centered) */}
      <div className="relative z-20 h-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col justify-center items-center text-center">
        <div className="max-w-3xl space-y-5 flex flex-col items-center">
          <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-[54px] text-white tracking-[-0.03em] leading-[1.08]">
            {activeSlide.heading}
          </h1>

          <div>
            <Link
              href={activeSlide.ctaHref}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#C82333] hover:bg-[#A71D2A] text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors"
            >
              <span>{activeSlide.ctaText}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Minimal Slide Controls */}
        <div className="absolute bottom-8 sm:bottom-14 right-4 sm:right-8 flex items-center gap-2">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="w-9 h-9 rounded-full bg-black/35 hover:bg-black/60 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="w-9 h-9 rounded-full bg-black/35 hover:bg-black/60 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
