import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS_INFO } from "@/content/business";

export const metadata: Metadata = {
  title: "Terms & Conditions | SkyTech Aluminium",
  description:
    "Terms and conditions governing site surveys, custom aluminium fabrication, glass installations, warranty coverage, and turnkey interior execution by SkyTech Aluminium.",
};

export default function TermsAndConditionsPage() {
  return (
    <div className="w-full bg-[#FAF9F5] py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="space-y-2 border-b border-[#E5E4DF] pb-6">
          <p className="text-xs font-mono uppercase tracking-wider text-[#C82333] font-semibold">
            Legal & Service Policy
          </p>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-[#111317]">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-[#434750]">
            {BUSINESS_INFO.name} • {BUSINESS_INFO.address.full}
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-base text-[#434750] leading-relaxed bg-white p-6 sm:p-8 rounded-2xl border border-[#E5E4DF]">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#111317]">1. Quotations &amp; Site Measurements</h2>
            <p>
              All online estimates and product specifications are indicative. Final Bills of Materials (BOM) and fabrication drawings are issued only after an on-site laser survey by our Hayathnagar engineering team.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#111317]">2. Custom Fabrication &amp; Timelines</h2>
            <p>
              Aluminium windows, ventilators, doors, LED mirrors, and glass partitions are custom-fabricated to site dimensions. Standard delivery and installation timelines are 15–20 business days for glazing systems and 35–45 days for turnkey interiors after drawing sign-off.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#111317]">3. Warranty Coverage</h2>
            <p>
              {BUSINESS_INFO.name} provides up to a 10-year structural and coating warranty on 6063-T6 architectural aluminium profiles and hardware, subject to normal residential or commercial usage. Glass breakage due to external impact or unauthorized modification after handover is excluded.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#111317]">4. Contact &amp; Jurisdiction</h2>
            <p>
              For service requests, warranty claims, or clarifications, contact us at{" "}
              <a href={`mailto:${BUSINESS_INFO.email}`} className="text-[#C82333] font-medium hover:underline">
                {BUSINESS_INFO.email}
              </a>{" "}
              or call Office Direct +91 {BUSINESS_INFO.businessPhone}. Disputes are subject to Hyderabad, Telangana jurisdiction.
            </p>
          </section>
        </div>

        <div className="flex flex-wrap gap-4 text-sm font-medium">
          <Link href="/privacy-policy" className="text-[#C82333] hover:underline">
            Privacy Policy →
          </Link>
          <Link href="/help" className="text-[#C82333] hover:underline">
            Help &amp; Support →
          </Link>
          <Link href="/contact-us" className="text-[#111317] hover:underline">
            Contact Us →
          </Link>
        </div>
      </div>
    </div>
  );
}
