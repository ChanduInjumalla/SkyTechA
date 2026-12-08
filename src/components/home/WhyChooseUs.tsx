import React from "react";
import { ShieldCheck, Layers, Ruler, Award, Factory, CheckCircle2 } from "lucide-react";

const PILLARS = [
  {
    index: "01",
    title: "6063-T6 Architectural Alloy",
    description:
      "Virgin-grade extruded aluminium profiles engineered for structural rigidity, coastal corrosion resistance, and slim sightlines.",
    icon: Layers,
  },
  {
    index: "02",
    title: "10-Year Structural Warranty",
    description:
      "Backed by factory-controlled powder coating, PVDF, and anodized finishes designed for decades of thermal stability.",
    icon: ShieldCheck,
  },
  {
    index: "03",
    title: "Laser Site Measurements",
    description:
      "Millimeter-accurate site surveys across Hyderabad ensuring airtight EPDM gasket compression and zero water ingress.",
    icon: Ruler,
  },
  {
    index: "04",
    title: "146-Point QC Inspection",
    description:
      "Every frame, corner cleat, roller carriage, and multi-point lock undergoes multi-stage workshop and site verification.",
    icon: CheckCircle2,
  },
  {
    index: "05",
    title: "In-House Hyderabad Fabrication",
    description:
      "Direct manufacturing control from our Hayathnagar workshop — eliminating middlemen and ensuring predictable timelines.",
    icon: Factory,
  },
  {
    index: "06",
    title: "45-Day Turnkey Execution",
    description:
      "Synchronized delivery of fenestration, 12mm toughened glass, and bespoke architectural interiors under one engineering team.",
    icon: Award,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="w-full py-16 sm:py-20 bg-[#0E1014] text-white border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Dark Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 mb-12 border-b border-white/10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-gray-400 mb-3">
              <span className="w-5 h-[2px] bg-[#C82333]" />
              <span>Engineering Standards</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-[-0.025em]">
              Why Architects &amp; Builders Choose SkyTech
            </h2>
          </div>
          <p className="text-sm text-gray-400 max-w-md leading-relaxed">
            Built around precision fabrication, European-grade hardware compatibility, and transparent project accountability.
          </p>
        </div>

        {/* 6-Pillar Architectural Grid (2-col on mobile, 3-col on desktop) */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-xl overflow-hidden">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.index}
                className="bg-[#12151B] hover:bg-[#181C24] transition-colors p-4 sm:p-7 flex flex-col justify-between gap-4 sm:gap-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] sm:text-xs font-semibold text-[#C82333]">
                    {pillar.index}
                  </span>
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-200">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                </div>

                <div>
                  <h3 className="font-display font-bold text-sm sm:text-lg text-white tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className="hidden sm:block mt-2 text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
