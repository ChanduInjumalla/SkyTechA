import Link from "next/link";
import { ArrowLeft, Home, Package, MessageCircle } from "lucide-react";
import { BUSINESS_INFO } from "@/content/business";

export default function NotFound() {
  return (
    <div className="w-full flex-1 bg-[#FAF9F5] flex items-center justify-center py-16 px-5">
      <div className="max-w-xl w-full bg-white rounded-2xl border border-[#E5E4DF] p-8 sm:p-10 text-center space-y-6 shadow-xs">
        <div className="space-y-2">
          <span className="inline-block px-3 py-1 rounded-full bg-[#C82333]/10 text-[#C82333] font-mono text-xs font-semibold uppercase tracking-wider">
            404 • Page Not Found
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-[#111317]">
            We couldn&apos;t find that page
          </h1>
          <p className="text-sm sm:text-base text-[#434750] leading-relaxed">
            The link may have moved or been updated. Explore our architectural aluminium &amp; glass product catalog or return to the homepage.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111317] hover:bg-black text-white text-sm font-semibold transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C82333] hover:bg-[#A71D2A] text-white text-sm font-semibold transition-colors"
          >
            <Package className="w-4 h-4" />
            <span>Browse Products</span>
          </Link>
          <a
            href={`https://wa.me/91${BUSINESS_INFO.mobile}?text=${encodeURIComponent(
              "Hello SkyTech Aluminium, I need help finding a product on your website."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E5E4DF] hover:border-[#111317]/30 text-[#111317] text-sm font-semibold transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366]" />
            <span>WhatsApp Support</span>
          </a>
        </div>

        <div className="pt-2 border-t border-[#E5E4DF] flex items-center justify-center gap-4 text-xs text-[#6B7280]">
          <Link href="/help" className="inline-flex items-center gap-1 hover:text-[#111317]">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Help &amp; Support</span>
          </Link>
          <span>•</span>
          <Link href="/contact-us" className="hover:text-[#111317]">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
