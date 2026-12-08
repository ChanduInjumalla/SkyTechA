"use client";

import React, { useState, useMemo } from "react";
import { Star } from "lucide-react";

export const REVIEW_CATEGORIES = [
  "All Reviews",
  "Windows & Glazing",
  "Modular Interiors",
] as const;

export interface ReviewItem {
  id: string;
  category: "Windows & Glazing" | "Modular Interiors";
  quote: string;
  clientType: string;
  location: string;
  project: string;
  rating: number;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: "1",
    category: "Windows & Glazing",
    quote:
      "The acoustic dampening on the Domal sliding windows is extraordinary. Completely cuts off heavy traffic noise, and the corner crimping is factory-perfect.",
    clientType: "Villa Homeowner",
    location: "Jubilee Hills, Hyderabad",
    project: "Full Villa Windows & Glazing",
    rating: 5,
  },
  {
    id: "2",
    category: "Modular Interiors",
    quote:
      "Factory-direct pricing saved us nearly 20% compared to agencies. The 710 BWP modular kitchen and soft-close Blum hardware feel ultra-premium.",
    clientType: "Apartment Owner",
    location: "Kokapet, Hyderabad",
    project: "3 BHK Turnkey Interiors",
    rating: 5,
  },
  {
    id: "3",
    category: "Modular Interiors",
    quote:
      "Floor-to-ceiling slim profile wardrobes with fluted glass. Zero track wobble, perfectly smooth glide, and completed right on the 30-day timeline.",
    clientType: "Duplex Resident",
    location: "Financial District, Hyderabad",
    project: "Master & Guest Wardrobes",
    rating: 5,
  },
  {
    id: "4",
    category: "Windows & Glazing",
    quote:
      "Seamless 12mm acoustic toughened glass partitions with concealed pivot hinges. Clean silicone beading and zero alignment issues. Truly professional execution.",
    clientType: "Commercial Studio",
    location: "Hitec City, Hyderabad",
    project: "Acoustic Partitions & Facade",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Reviews");

  const filteredReviews = useMemo(() => {
    if (selectedCategory === "All Reviews") return REVIEWS;
    return REVIEWS.filter((r) => r.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="reviews" className="py-12 sm:py-16 bg-[#FAF9F5] border-b border-[#E5E4DF]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Clean Editorial Header + Minimal Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-8 mb-8 border-b border-[#E5E4DF]">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111317] tracking-[-0.02em]">
              Client Stories
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[#434750]">
              Verified installations across Hyderabad residences and commercial spaces.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {REVIEW_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#111317] text-white"
                      : "bg-[#F6F5F2] text-[#434750] hover:text-[#111317]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Responsive Grid: 2 col phone/tablet, 4 col desktop (or 2 col when filtered) */}
        <div
          className={`grid gap-3 sm:gap-6 ${
            filteredReviews.length <= 2
              ? "grid-cols-2"
              : "grid-cols-2 lg:grid-cols-4"
          }`}
        >
          {filteredReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between p-3.5 sm:p-6 rounded-xl border border-[#E5E4DF] bg-[#FAF9F7]"
            >
              <div>
                <div className="flex items-center gap-0.5 sm:gap-1 mb-2.5 sm:mb-4">
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-[#C82333] text-[#C82333]"
                    />
                  ))}
                </div>
                <p className="text-[11px] sm:text-sm text-[#111317] leading-relaxed line-clamp-5 sm:line-clamp-none">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-3 sm:mt-6 pt-3 sm:pt-4 border-t border-[#E5E4DF]">
                <p className="text-[11px] sm:text-xs font-bold text-[#111317]">{review.clientType}</p>
                <p className="text-[10px] sm:text-[11px] text-[#6B7280] mt-0.5 line-clamp-1">
                  {review.location}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
