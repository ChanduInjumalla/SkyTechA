import React from "react";
import Link from "next/link";
import { BUSINESS_INFO, CONTACT_LINKS } from "@/content/business";
import {
  MapPin,
  Phone,
  Mail,
  ArrowRight,
} from "lucide-react";
import { BrandLogoDark } from "@/components/ui/BrandLogo";

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-[#272A30] border-t border-[#3A3E47] text-gray-300 mt-auto">

      {/* Main Footer Directory */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-10">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8">
          {/* Brand & Exact NAP Column */}
          <div className="col-span-2 space-y-3">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <BrandLogoDark className="h-11 sm:h-12 w-auto" />
            </Link>

            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              Precision architectural aluminium, uPVC, glass, and turnkey interior systems across Hyderabad.
            </p>

            {/* Strict NAP Verification */}
            <div className="pt-1 space-y-1.5 text-xs text-gray-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C82333] shrink-0 mt-0.5" />
                <address className="not-italic leading-relaxed text-gray-300">
                  {BUSINESS_INFO.address.full}
                </address>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C82333] shrink-0" />
                <div className="flex flex-wrap gap-x-3 font-medium">
                  <a
                    href={CONTACT_LINKS.phoneOwner}
                    className="hover:text-white transition-colors"
                  >
                    Office Direct: {BUSINESS_INFO.businessPhone}
                  </a>
                  <span className="text-white/25">|</span>
                  <a
                    href={CONTACT_LINKS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    WhatsApp: {BUSINESS_INFO.businessPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C82333] shrink-0" />
                <a
                  href={CONTACT_LINKS.email}
                  className="hover:text-white transition-colors"
                >
                  {BUSINESS_INFO.email}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <svg
                  className="w-4 h-4 text-[#E23744] shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <a
                  href={CONTACT_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E23744] transition-colors font-medium"
                >
                  {BUSINESS_INFO.instagramHandle}
                </a>
              </div>
            </div>
          </div>

          {/* Aluminium & uPVC Columns */}
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-white block">
              Product Catalogue
            </span>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>
                <Link href="/products" className="hover:text-white transition-colors font-semibold text-white">
                  All Products (85 Models)
                </Link>
              </li>
              <li>
                <Link href="/products/windows" className="hover:text-white transition-colors">
                  Windows (55 Models)
                </Link>
              </li>
              <li>
                <Link href="/products/windows/sliding" className="hover:text-white transition-colors">
                  Sliding Windows (25 Models)
                </Link>
              </li>
              <li>
                <Link href="/products/ventilators" className="hover:text-white transition-colors">
                  Ventilators – Oxygen Series
                </Link>
              </li>
              <li>
                <Link href="/products/doors" className="hover:text-white transition-colors">
                  Doors (5 Series)
                </Link>
              </li>
              <li>
                <Link href="/products/features" className="hover:text-white transition-colors">
                  Features &amp; Screening
                </Link>
              </li>
              <li>
                <Link href="/upvc-windows" className="hover:text-white transition-colors">
                  uPVC Windows & Doors
                </Link>
              </li>
              <li>
                <Link href="/aluminium-mosquito-sliding-doors" className="hover:text-white transition-colors">
                  Mosquito Sliding Systems
                </Link>
              </li>
            </ul>
          </div>

          {/* Glass & Facade Columns */}
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-white block">
              Glass & Facade
            </span>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>
                <Link href="/12mm-glass-partitions" className="hover:text-white transition-colors">
                  12mm Toughened Glass
                </Link>
              </li>
              <li>
                <Link href="/glass-doors-office" className="hover:text-white transition-colors">
                  Office Frameless Glass Doors
                </Link>
              </li>
              <li>
                <Link href="/structural-glazing" className="hover:text-white transition-colors">
                  Structural Glazing
                </Link>
              </li>
              <li>
                <Link href="/glass-railings" className="hover:text-white transition-colors">
                  Frameless Glass Railings
                </Link>
              </li>
              <li>
                <Link href="/acp-cladding" className="hover:text-white transition-colors">
                  ACP Composite Cladding
                </Link>
              </li>
              <li>
                <Link href="/hpl-panelling" className="hover:text-white transition-colors">
                  HPL Exterior Panelling
                </Link>
              </li>
              <li>
                <Link href="/diamond-mirror-work" className="hover:text-white transition-colors">
                  Diamond Beveled Mirrors
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Services & Navigation */}
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-white block">
              Design & Company
            </span>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>
                <Link href="/interior-designing" className="hover:text-white transition-colors">
                  Interior Designing
                </Link>
              </li>
              <li>
                <Link href="/architectural-designing" className="hover:text-white transition-colors">
                  Architectural Designing
                </Link>
              </li>
              <li>
                <Link href="/3d-visualization" className="hover:text-white transition-colors">
                  3D Visualization
                </Link>
              </li>
              <li>
                <Link href="/execution-works" className="hover:text-white transition-colors">
                  Turnkey Execution
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition-colors">
                  Portfolio / Case Studies
                </Link>
              </li>
              <li>
                <Link href="/wholesale-aluminium-iron-products" className="hover:text-white transition-colors font-semibold text-[#C82333] flex items-center gap-1">
                  <span>Wholesale Enquiries</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </li>
              <li>
                <Link href="/hayathnagar-hyderabad" className="hover:text-white transition-colors font-semibold text-white">
                  Hayathnagar Location Hub
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Rights & Local Authority Row */}
        <div className="mt-8 pt-5 border-t border-white/15 flex flex-col md:flex-row items-center justify-between text-xs text-gray-400 gap-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>© {currentYear} {BUSINESS_INFO.name}. All rights reserved.</span>
            <span className="hidden md:inline text-white/25">•</span>
            <span>Registration &amp; Fabrication Facility: Hayathnagar Khalsa, Hyderabad</span>
            <span className="hidden md:inline text-white/25">•</span>
            <span>Proprietor: {BUSINESS_INFO.owner}</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium">
            <Link href="/help" className="hover:text-white transition-colors">
              Help
            </Link>
            <span className="text-white/20">•</span>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <span className="text-white/20">•</span>
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span className="text-white/20">•</span>
            <Link href="/contact-us" className="hover:text-white transition-colors">
              Contact &amp; Map
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
