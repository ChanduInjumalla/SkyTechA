import type { Metadata } from "next";
import Link from "next/link";
import CategoryHeroBanner from "@/components/catalogue/CategoryHeroBanner";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Windows & Interior Glazing Integration | SkyTech Aluminium",
  description:
    "How SkyTech Aluminium window systems, glass partitions, ventilators, and architectural blinds integrate into modern Indian home interiors.",
};

const ROOM_SYSTEMS = [
  {
    room: "Living Room & Balcony",
    system: "Sliding & Corner Windows + Invisible Grills",
    description:
      "Multi-track D Series, Luxury Series, and pillar-free Corner Windows paired with discreet balcony safety grills for unobstructed daylight.",
    image:
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1000&q=85",
    href: "/products/windows/sliding",
  },
  {
    room: "Kitchen & Utility",
    system: "Vertical Slide Windows + Oxygen Ventilators",
    description:
      "Space-saving Spectra vertical sliding windows and Oxygen Series exhaust-ready ventilators built for Indian cooking ventilation.",
    image:
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1000&q=85",
    href: "/products/ventilators",
  },
  {
    room: "Master Bedroom & Study",
    system: "Tilt & Turn / Casement + Motorized Blinds",
    description:
      "Acoustic perimeter-sealed Pixel Tilt & Turn and Vogue Casement windows paired with motorized or manual honeycomb blinds.",
    image:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=85",
    href: "/products/windows/tilt-and-turn",
  },
  {
    room: "Partitions & Suites",
    system: "Architectural Doors + 12mm Glass Partitions",
    description:
      "Urban, Vogue, and Finesse aluminium doors integrated with 12mm toughened glass partitions and pleated mosquito screens.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
    href: "/products/doors",
  },
];

export default function InteriorGlazingPage() {
  return (
    <div className="w-full bg-white flex-1">
      <CategoryHeroBanner
        title="Windows & Interior Integration"
        subtitle="Designed for modern Indian homes — see how SkyTech Aluminium windows, doors, ventilators, and glazing features integrate into every interior space."
        breadcrumbs={[
          { label: "Products", href: "/products" },
          { label: "Interior Integration" },
        ]}
      />

      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ROOM_SYSTEMS.map((item) => (
            <Link
              key={item.room}
              href={item.href}
              className="group bg-white rounded-xl border border-[#E5E4DF] overflow-hidden hover:border-[#111317]/25 hover:shadow-[0_14px_34px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col"
            >
              <div className="aspect-[16/10] bg-gray-100 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.room}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                    {item.room}
                  </p>
                  <h2 className="font-display font-bold text-xl text-[#111317] mt-1">
                    {item.system}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-[#434750] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111317] group-hover:gap-2.5 transition-all">
                  <span>Explore Systems</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
