"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ChevronRight, MessageSquare, CheckCircle2 } from "lucide-react";
import { BUSINESS_INFO, CONTACT_LINKS } from "@/content/business";

interface ProjectItem {
  id: string;
  title: string;
  category:
    | "Luxury Villas"
    | "Apartments & Penthouses"
    | "Modular Kitchens & Interiors"
    | "Glass Facades & Partitions";
  location: string;
  handoverDate: string;
  scope: string;
  image: string;
  clientType: string;
  features: string[];
}

const CATEGORIES = [
  "All Projects",
  "Luxury Villas",
  "Apartments & Penthouses",
  "Modular Kitchens & Interiors",
  "Glass Facades & Partitions",
] as const;

const COMPLETED_PROJECTS: ProjectItem[] = [
  {
    id: "proj-1",
    title: "The Glass Pavilion Villa",
    category: "Luxury Villas",
    location: "Jubilee Hills, Hyderabad",
    handoverDate: "28th November",
    scope: "Domal 27mm Sliding Windows & 15mm Frameless Glass Balustrades",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
    clientType: "Luxury Duplex Residence",
    features: [
      "Acoustic Double Glazed Units (DGU)",
      "High-Wind Load Domal Profiles",
      "Concealed Stainless Mosquito Mesh",
    ],
  },
  {
    id: "proj-2",
    title: "High-Rise Sky Penthouse",
    category: "Apartments & Penthouses",
    location: "Kokapet Golden Mile, Hyderabad",
    handoverDate: "30th November",
    scope: "Acoustic DGU Glass & Slim Profile Walk-In Wardrobes",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
    clientType: "4 BHK Luxury Apartment",
    features: [
      "Floor-to-Ceiling Slim Profile Sliders",
      "Sensor LED Illuminated Dressing Suite",
      "Anti-Fingerprint Matte Laminates",
    ],
  },
  {
    id: "proj-3",
    title: "Modern Minimalist Turnkey Home",
    category: "Modular Kitchens & Interiors",
    location: "Financial District, Gachibowli",
    handoverDate: "24th November",
    scope: "710 BWP Modular Kitchen, TV Louvers & False Ceilings",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80",
    clientType: "3 BHK Premium Residence",
    features: [
      "German Blum Soft-Close Tandem Boxes",
      "Quartz Anti-Stain Countertops",
      "Custom Fluted Charcoal Panelling",
    ],
  },
  {
    id: "proj-4",
    title: "Acoustic Corporate Executive Suites",
    category: "Glass Facades & Partitions",
    location: "Hitec City, Hyderabad",
    handoverDate: "19th November",
    scope: "12mm Toughened Glass Office Partitions with Floor Springs",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80",
    clientType: "Commercial Office Floor",
    features: [
      "Zero-Frame Acoustic Glass Walls",
      "Heavy-Duty Hydraulic Dorma Hinges",
      "Frosted Privacy Film Bands",
    ],
  },
  {
    id: "proj-5",
    title: "Independent Villa Architecture",
    category: "Luxury Villas",
    location: "Hayathnagar, Hyderabad",
    handoverDate: "15th November",
    scope: "Custom Aluminium Casement Windows with Mosquito Mesh & Main Doors",
    image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1000&q=80",
    clientType: "Independent 3-Story Residence",
    features: [
      "Multi-Point Security Locking",
      "Architectural Wood-Finish Coating",
      "Triple Track Heavy Glazing",
    ],
  },
  {
    id: "proj-6",
    title: "Lakeside Luxury Duplex",
    category: "Apartments & Penthouses",
    location: "Banjara Hills, Hyderabad",
    handoverDate: "11th November",
    scope: "Telescopic 45mm Sliding Partitions & Master Dressing Suite",
    image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=80",
    clientType: "Duplex Sky Villa",
    features: [
      "Synchronized 3-Panel Telescopic Doors",
      "Fluted Privacy Toughened Glass",
      "Italian Marble Vanity Framing",
    ],
  },
  {
    id: "proj-7",
    title: "L-Shaped Fluted Glass Kitchen",
    category: "Modular Kitchens & Interiors",
    location: "Nallagandla, Hyderabad",
    handoverDate: "7th November",
    scope: "Slim Aluminium Profile Lift-Ups & BWP Marine Cabinetry",
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=80",
    clientType: "2 BHK Contemporary Flat",
    features: [
      "20mm Matte Black Aluminium Shutters",
      "Tall Pantry Pull-Out Organizers",
      "Under-Cabinet Warm Profile Lighting",
    ],
  },
  {
    id: "proj-8",
    title: "Commercial Showroom Facade",
    category: "Glass Facades & Partitions",
    location: "Madhapur, Hyderabad",
    handoverDate: "2nd November",
    scope: "Structural Glazing, ACP Cladding & Toughened Glass Entry",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80",
    clientType: "Retail & Commercial Complex",
    features: [
      "4mm FR-Grade ACP Exterior Panels",
      "Spider-Fitting Toughened Facade",
      "Weather-Proof Silicone Structural Joints",
    ],
  },
];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Projects");

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All Projects") return COMPLETED_PROJECTS;
    return COMPLETED_PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="w-full bg-white text-[#111317] min-h-screen">
      {/* 1. Clean Header Section */}
      <section className="bg-[#F6F5F2] border-b border-[#E5E4DF] py-10 sm:py-14">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl space-y-2">
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-[#111317] tracking-[-0.025em]">
              Homes By Sky Tech
            </h1>
            <p className="text-xs sm:text-sm md:text-base text-[#434750] leading-relaxed">
              Architectural window installations, glass facades, and turnkey interior deliveries across Jubilee Hills, Kokapet, Gachibowli, and Hayathnagar.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Category Filter Bar (No Count Numbers) */}
      <section className="sticky top-[72px] sm:top-[80px] z-30 bg-white/95 backdrop-blur-md border-b border-[#E5E4DF] py-3">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors shrink-0 cursor-pointer ${
                    isActive
                      ? "bg-[#111317] text-white"
                      : "bg-[#F6F5F2] text-[#434750] hover:text-[#111317]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Projects Responsive Grid */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              className="group bg-white rounded-xl overflow-hidden border border-[#E5E4DF] hover:shadow-[0_14px_34px_rgba(0,0,0,0.08)] hover:border-[#111317]/25 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Clean Photo Container (No Floating Pills) */}
              <div className="relative aspect-[16/11] bg-gray-100 overflow-hidden">
                <img
                  src={proj.image}
                  alt={proj.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Card Information Body */}
              <div className="p-5 flex flex-col justify-between flex-1">
                <div>
                  <p className="text-xs font-medium text-[#6B7280] mb-1.5">
                    {proj.location} &bull; {proj.handoverDate}
                  </p>

                  <h3 className="text-base sm:text-lg font-bold text-[#111317] leading-snug">
                    {proj.title}
                  </h3>

                  <p className="text-xs text-[#434750] mt-2 leading-relaxed">
                    {proj.scope}
                  </p>

                  <div className="mt-3.5 space-y-1.5 pt-3 border-t border-[#E5E4DF]">
                    {proj.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-1.5 text-[11px] text-[#434750]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#111317] shrink-0 mt-0.5" />
                        <span className="leading-tight">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="grid grid-cols-2 gap-2 pt-4 mt-4 border-t border-[#E5E4DF]">
                  <a
                    href={`https://wa.me/91${BUSINESS_INFO.mobile}?text=Hi%20SkyTech,%20I%20am%20interested%20in%20a%20project%20similar%20to%20${encodeURIComponent(proj.title)}%20in%20${encodeURIComponent(proj.location)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-[#F6F5F2] hover:bg-[#EFEDE8] text-[#111317] font-semibold text-xs transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>WhatsApp</span>
                  </a>

                  <Link
                    href="/contact-us"
                    className="flex items-center justify-center gap-1 py-2.5 px-3 rounded-lg bg-[#111317] hover:bg-black text-white font-semibold text-xs transition-colors"
                  >
                    <span>Get Quote</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Bottom Consultation Strip */}
      <section className="bg-[#0E1014] text-white py-10 sm:py-14">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 text-center space-y-4">
          <h2 className="text-xl sm:text-3xl font-display font-bold tracking-tight">
            Want to see your home built with zero-compromise precision?
          </h2>
          <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto leading-relaxed">
            Book a complimentary laser site survey across Hyderabad for acoustic recommendations and an itemized estimate.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/contact-us"
              className="w-full sm:w-auto px-7 py-3 rounded-lg bg-[#C82333] hover:bg-[#A71D2A] text-white font-semibold text-xs tracking-wide transition-colors"
            >
              Book Free Site Survey
            </Link>
            <a
              href={CONTACT_LINKS.phoneBusiness}
              className="w-full sm:w-auto px-7 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold text-xs tracking-wide transition-colors border border-white/20"
            >
              Call: {BUSINESS_INFO.businessPhone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
