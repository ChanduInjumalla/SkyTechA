"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Minus, ArrowRight } from "lucide-react";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "accuracy",
    question: "How accurate is the online cost estimate?",
    answer:
      "Our online calculator provides realistic price benchmarks calibrated to our Hayathnagar fabrication rates. Following a free on-site laser measurement, we provide an itemized Bill of Materials with transparent line items and zero hidden markups.",
  },
  {
    id: "warranty",
    question: "What warranty is provided on aluminium systems and modular interiors?",
    answer:
      "We provide up to a 10-year factory warranty covering aluminium profile structural stability, powder/anodized coatings, and sliding hardware, alongside a 10-year warranty on modular cabinetry against termite infestation and delamination.",
  },
  {
    id: "timeline",
    question: "What is the typical execution timeline from measurement to handover?",
    answer:
      "Window and sliding door installations typically take 15–20 business days from measurement approval. Complete turnkey interiors and modular kitchens are engineered and installed within 35–45 days.",
  },
  {
    id: "measurement",
    question: "Do you offer free on-site laser measurements across Hyderabad?",
    answer:
      "Yes. Our technicians provide complimentary laser surveys across Hyderabad—including Jubilee Hills, Banjara Hills, Gachibowli, Kokapet, Financial District, Hitec City, Madhapur, and Hayathnagar.",
  },
  {
    id: "materials",
    question: "What materials and hardware specifications do you utilize?",
    answer:
      "For windows and partitions, we use 6063-T6 architectural aluminium profiles and certified toughened safety glass. For modular interiors, we use genuine 710 BWP marine plywood, HDHMR cores, and German Blum/Hettich hardware.",
  },
  {
    id: "single-source",
    question: "Can SkyTech handle both exterior windows and interior woodwork?",
    answer:
      "Yes. SkyTech Aluminium is a single-source manufacturer and turnkey execution partner, ensuring unified acoustic sealing, coordinated finishes, and one point of accountability.",
  },
];

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>("accuracy");

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section id="faq" className="py-12 sm:py-16 bg-[#FAF9F5]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111317] tracking-[-0.02em]">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-[#434750] leading-relaxed">
              Clear answers on our fabrication standards, site surveys, warranties, and delivery timelines.
            </p>
            <div className="pt-2">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C82333] hover:text-[#A71D2A] transition-colors"
              >
                <span>Speak with an Engineer</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Clean Hairline Accordion */}
          <div className="lg:col-span-8 border-t border-[#E5E4DF] divide-y divide-[#E5E4DF]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="py-4 sm:py-5">
                  <button
                    type="button"
                    onClick={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left group"
                  >
                    <span className="font-display font-semibold text-sm sm:text-base text-[#111317] group-hover:text-[#C82333] transition-colors">
                      {item.question}
                    </span>
                    <span className="w-7 h-7 rounded-md bg-[#F6F5F2] flex items-center justify-center text-[#111317] shrink-0">
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="mt-3 pr-8 text-xs sm:text-sm text-[#434750] leading-relaxed">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
