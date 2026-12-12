import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { BUSINESS_INFO } from "@/content/business";

export const metadata: Metadata = {
  title: "Help & Customer Support | SkyTech Aluminium",
  description:
    "Get help with site surveys, product specifications, technical PDFs, warranty support, and showroom visits at SkyTech Aluminium Hyderabad.",
};

export default function HelpPage() {
  return (
    <div className="w-full bg-[#FAF9F5] py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="space-y-2 border-b border-[#E5E4DF] pb-6">
          <p className="text-xs font-mono uppercase tracking-wider text-[#C82333] font-semibold">
            Customer Care
          </p>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-[#111317]">
            Help &amp; Support
          </h1>
          <p className="text-sm sm:text-base text-[#434750]">
            Direct assistance for site surveys, architectural specifications, and after-sales service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-[#E5E4DF] space-y-4">
            <h2 className="text-lg font-bold text-[#111317]">Direct Engineering Support</h2>
            <ul className="space-y-3 text-sm text-[#434750]">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C82333] shrink-0" />
                <a href={`tel:+91${BUSINESS_INFO.mobile}`} className="hover:text-[#C82333]">
                  Office Direct: +91 {BUSINESS_INFO.businessPhone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C82333] shrink-0" />
                <span>{BUSINESS_INFO.email}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C82333] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address.full}</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#C82333] shrink-0" />
                <span>{BUSINESS_INFO.workingHours}</span>
              </li>
            </ul>
            <a
              href={`https://wa.me/91${BUSINESS_INFO.mobile}?text=${encodeURIComponent(
                "Hello SkyTech Aluminium, I need assistance with a project."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E5E4DF] space-y-4">
            <h2 className="text-lg font-bold text-[#111317]">Quick Resources</h2>
            <ul className="space-y-3 text-sm text-[#434750]">
              <li>
                <Link href="/#faq" className="font-semibold text-[#111317] hover:text-[#C82333]">
                  Frequently Asked Questions →
                </Link>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  Answers on 10-year warranty, 45-day execution, and laser measurement.
                </p>
              </li>
              <li>
                <Link href="/products" className="font-semibold text-[#111317] hover:text-[#C82333]">
                  Browse All Product Catalogs &amp; Technical PDFs →
                </Link>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  85 SkyTech Aluminium models plus 17 interior &amp; glass collections.
                </p>
              </li>
              <li>
                <Link href="/price-calculators" className="font-semibold text-[#111317] hover:text-[#C82333]">
                  Project Layout &amp; Quote Request →
                </Link>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  Request a factory-direct quote for your 2 BHK, 3 BHK, 4 BHK, or villa.
                </p>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="font-semibold text-[#111317] hover:text-[#C82333]">
                  Terms &amp; Conditions →
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="font-semibold text-[#111317] hover:text-[#C82333]">
                  Privacy Policy →
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
