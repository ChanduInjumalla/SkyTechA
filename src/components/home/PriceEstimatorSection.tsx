"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { BUSINESS_INFO } from "@/content/business";

interface EstimatorOption {
  id: string;
  title: string;
  priceStarting: string;
  summary: string;
  image: string;
  href: string;
}

const ESTIMATOR_OPTIONS: EstimatorOption[] = [
  {
    id: "full-home",
    title: "Full Home Interiors",
    priceStarting: "From ₹1,350 / sq.ft",
    summary: "Turnkey aluminium fenestration, custom carpentry, and coordinated finishes.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
    href: "/price-calculator",
  },
  {
    id: "kitchen",
    title: "Modular Kitchens",
    priceStarting: "From ₹2.25 Lakhs",
    summary: "710 BWP marine ply, German soft-close hardware, and aluminium glass lift-ups.",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80",
    href: "/price-calculator",
  },
  {
    id: "wardrobe",
    title: "Precision Wardrobes",
    priceStarting: "From ₹1,150 / sq.ft",
    summary: "Floor-to-ceiling slim aluminium sliding profiles and concealed soft-close tracks.",
    image:
      "https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=900&q=80",
    href: "/price-calculator",
  },
];

const LAYOUTS = [
  { key: "2bhk", label: "2 BHK", area: "1,100 sq.ft", range: "₹6.5L – ₹11.2L" },
  { key: "3bhk", label: "3 BHK", area: "1,600 sq.ft", range: "₹9.8L – ₹16.5L" },
  { key: "4bhk", label: "4 BHK", area: "2,400 sq.ft", range: "₹14.5L – ₹24.8L" },
  { key: "villa", label: "Luxury Villa", area: "3,500 sq.ft", range: "₹22.0L – ₹45.0L" },
];

export default function PriceEstimatorSection() {
  const [selectedKey, setSelectedKey] = useState("3bhk");
  const activeLayout = LAYOUTS.find((l) => l.key === selectedKey) ?? LAYOUTS[1];

  const whatsappHref = `https://wa.me/91${BUSINESS_INFO.mobile}?text=${encodeURIComponent(
    `Hello SkyTech Aluminium, I would like a factory-direct cost estimate for a ${activeLayout.label} (${activeLayout.area}) project.`
  )}`;

  return (
    <section className="py-12 sm:py-16 bg-[#F6F5F2] border-y border-[#E5E4DF]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Clean Editorial Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-8 border-b border-[#E5E4DF]">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111317] tracking-[-0.02em]">
              Cost Intelligence &amp; Estimator
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[#434750]">
              Factory-direct cost benchmarks calibrated for Hyderabad residences and villas.
            </p>
          </div>
          <Link
            href="/price-calculator"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C82333] hover:text-[#A71D2A] transition-colors shrink-0"
          >
            <span>Open Full Calculator</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 3 Clean Architectural Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ESTIMATOR_OPTIONS.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group bg-white rounded-xl border border-[#E5E4DF] overflow-hidden hover:border-[#111317]/30 hover:shadow-[0_14px_32px_rgba(17,19,23,0.07)] transition-all duration-300 flex flex-col"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-gray-100">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display font-bold text-lg text-[#111317] group-hover:text-[#C82333] transition-colors">
                      {item.title}
                    </h3>
                    <span className="text-xs font-semibold text-[#111317] shrink-0">
                      {item.priceStarting}
                    </span>
                  </div>
                  <p className="mt-2 text-xs sm:text-sm text-[#434750] leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E5E4DF] flex items-center justify-between text-xs font-bold text-[#111317] group-hover:text-[#C82333] transition-colors">
                  <span>Calculate Estimate</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Compact Quick Property Layout Estimator */}
        <div className="mt-8 bg-white rounded-xl border border-[#E5E4DF] p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#434750]">
              Quick Property Estimate
            </p>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5">
              {LAYOUTS.map((layout) => {
                const active = layout.key === selectedKey;
                return (
                  <button
                    key={layout.key}
                    type="button"
                    onClick={() => setSelectedKey(layout.key)}
                    className={`px-4 py-2.5 rounded-lg text-left transition-colors border ${
                      active
                        ? "bg-[#111317] text-white border-[#111317]"
                        : "bg-[#FAF9F7] text-[#111317] border-[#E5E4DF] hover:border-[#111317]"
                    }`}
                  >
                    <span className="block text-xs font-bold">{layout.label}</span>
                    <span
                      className={`block text-[11px] ${
                        active ? "text-gray-300" : "text-[#6B7280]"
                      }`}
                    >
                      {layout.area}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-5 lg:gap-8 pt-4 lg:pt-0 border-t lg:border-t-0 border-[#E5E4DF]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                Estimated Range ({activeLayout.label})
              </p>
              <p className="font-display font-extrabold text-2xl sm:text-3xl text-[#111317] mt-0.5">
                {activeLayout.range}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/price-calculator"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#C82333] hover:bg-[#A71D2A] text-white text-xs font-semibold transition-colors"
              >
                <span>Detailed BOM</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#E5E4DF] hover:border-[#111317] text-[#111317] text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                <span>WhatsApp Quote</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
