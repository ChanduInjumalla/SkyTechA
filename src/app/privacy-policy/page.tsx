import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS_INFO } from "@/content/business";

export const metadata: Metadata = {
  title: "Privacy Policy | SkyTech Aluminium",
  description:
    "How SkyTech Aluminium collects, uses, and protects your contact details for site surveys, quotations, and interior consultation in Hyderabad.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="w-full bg-[#FAF9F5] py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="space-y-2 border-b border-[#E5E4DF] pb-6">
          <p className="text-xs font-mono uppercase tracking-wider text-[#C82333] font-semibold">
            Data &amp; Privacy
          </p>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-[#111317]">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#434750]">
            {BUSINESS_INFO.name} • Hyderabad, Telangana
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-base text-[#434750] leading-relaxed bg-white p-6 sm:p-8 rounded-2xl border border-[#E5E4DF]">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#111317]">1. Information We Collect</h2>
            <p>
              When you request a site survey, submit a quotation enquiry, or message us via WhatsApp, we collect your name, phone number, project location, and architectural requirements solely to prepare your quote and schedule engineering visits.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#111317]">2. How We Use Your Data</h2>
            <p>
              Your details are used strictly for project communication, site measurement scheduling, fabrication updates, and warranty support. We never sell, rent, or share customer contact information with third-party marketers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#111317]">3. Analytics &amp; Cookies</h2>
            <p>
              We may use privacy-respecting website analytics to understand which product categories are most helpful to visitors and improve navigation performance.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#111317]">4. Your Rights</h2>
            <p>
              You may request access to, correction of, or deletion of your enquiry records at any time by emailing{" "}
              <a href={`mailto:${BUSINESS_INFO.email}`} className="text-[#C82333] font-medium hover:underline">
                {BUSINESS_INFO.email}
              </a>.
            </p>
          </section>
        </div>

        <div className="flex flex-wrap gap-4 text-sm font-medium">
          <Link href="/terms-and-conditions" className="text-[#C82333] hover:underline">
            Terms &amp; Conditions →
          </Link>
          <Link href="/help" className="text-[#C82333] hover:underline">
            Help &amp; Support →
          </Link>
        </div>
      </div>
    </div>
  );
}
