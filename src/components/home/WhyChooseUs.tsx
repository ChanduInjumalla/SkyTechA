import React from "react";

const STANDARDS = [
  {
    metric: "6063-T6",
    label: "Architectural Alloy",
    detail: "Virgin-grade extruded aluminium profiles built for structural rigidity and coastal weather resistance.",
  },
  {
    metric: "10 Years",
    label: "Structural Warranty",
    detail: "Factory-backed coverage across powder coatings, anodized finishes, and precision sliding hardware.",
  },
  {
    metric: "146-Point",
    label: "Quality Inspection",
    detail: "Multi-stage workshop and laser site verification ensuring airtight EPDM sealing and smooth glide.",
  },
  {
    metric: "45 Days",
    label: "Turnkey Handover",
    detail: "In-house Hyderabad fabrication and dedicated engineering teams for predictable project delivery.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="w-full py-12 sm:py-16 bg-[#F6F5F2] border-y border-[#E5E4DF]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5E4DF]">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111317] tracking-[-0.02em]">
              Engineering &amp; Quality Standards
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[#434750]">
              Direct factory fabrication from Hayathnagar, Hyderabad with millimeter precision.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 pt-8">
          {STANDARDS.map((item) => (
            <div key={item.metric} className="space-y-2">
              <p className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#111317] tracking-tight">
                {item.metric}
              </p>
              <p className="text-xs sm:text-sm font-bold text-[#C82333] uppercase tracking-wider">
                {item.label}
              </p>
              <p className="hidden sm:block text-xs sm:text-sm text-[#434750] leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
