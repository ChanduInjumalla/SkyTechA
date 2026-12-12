"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ProductModel } from "@/types/catalogue";
import { getWhatsAppEnquiryUrl } from "@/content/catalogue";
import CatalogueBreadcrumbs, { BreadcrumbItem } from "@/components/catalogue/CatalogueBreadcrumbs";
import ProductMotionPreview from "@/components/catalogue/ProductMotionPreview";
import PdfViewerModal from "@/components/catalogue/PdfViewerModal";
import {
  Download,
  ExternalLink,
  FileText,
  MessageCircle,
  CheckCircle2,
  ShieldAlert,
  ArrowLeft,
  Layers,
} from "lucide-react";

interface ProductDetailViewProps {
  model: ProductModel;
  breadcrumbs: BreadcrumbItem[];
  backHref: string;
  backLabel: string;
}

export default function ProductDetailView({
  model,
  breadcrumbs,
  backHref,
  backLabel,
}: ProductDetailViewProps) {
  const [pdfModalOpen, setPdfModalOpen] = useState(false);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: `SkyTech Aluminium ${model.seriesName} ${model.name}`,
      sku: model.modelCode,
      brand: {
        "@type": "Brand",
        name: "SkyTech Aluminium",
      },
      category: model.subcategoryName ?? model.categoryName,
      description: model.description,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.skytechaluminium.in" },
        ...breadcrumbs.map((b, idx) => ({
          "@type": "ListItem",
          position: idx + 2,
          name: b.label,
          ...(b.href ? { item: `https://www.skytechaluminium.in${b.href}` } : {}),
        })),
      ],
    },
  ];

  return (
    <div className="w-full bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Top Breadcrumb Bar */}
      <div className="bg-[#F8F9FA] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          <CatalogueBreadcrumbs items={breadcrumbs} />
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A4A4A] hover:text-[#E23744] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to {backLabel}</span>
          </Link>
        </div>
      </div>

      {/* Main Product Hero Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Visual Column */}
          <div className="lg:col-span-6 space-y-4">
            <div className="rounded-2xl border border-gray-200 bg-[#F8F9FA] p-6 flex items-center justify-center aspect-[4/3] overflow-hidden">
              <img
                src={model.mainImage}
                alt={`${model.seriesName} ${model.name}`}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Interactive Animated Mechanism Preview */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#4A4A4A] mb-2 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#E23744]" />
                Interactive Opening &amp; Mechanism Preview
              </p>
              <ProductMotionPreview model={model} />
            </div>
          </div>

          {/* Right Info & Actions Column */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full bg-[#FDF2F3] text-[#E23744] text-xs font-bold uppercase tracking-wider">
                  {model.seriesName}
                </span>
                <span className="px-3 py-1 rounded-full bg-gray-100 text-[#1F1F1F] text-xs font-mono font-semibold">
                  {model.modelCode}
                </span>
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1F1F1F] tracking-tight">
                {model.name}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#4A4A4A] leading-relaxed">
                {model.description}
              </p>
            </div>

            {/* Verification Notice */}
            {model.verificationStatus !== "reference-verified" ? (
              <div className="rounded-xl bg-[#F6F5F2] border border-[#E5E4DF] p-4 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-[#434750] shrink-0 mt-0.5" />
                <div className="text-xs text-[#111317] space-y-1">
                  <p className="font-bold">
                    Preliminary Product Brochure – Technical Specifications Subject to Confirmation
                  </p>
                  <p>
                    {model.verificationNote ??
                      "Exact fabrication dimensions, glass thickness compatibility, and hardware tolerances are to be confirmed by the SkyTech Aluminium technical team."}
                  </p>
                </div>
              </div>
            ) : (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div className="text-xs text-emerald-900 space-y-1">
                  <p className="font-bold">Reference Technical Specifications Loaded</p>
                  <p>{model.verificationNote}</p>
                </div>
              </div>
            )}

            {/* Primary CTA Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => setPdfModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#1F1F1F] hover:bg-[#E23744] text-white text-sm font-semibold transition-colors shadow-sm"
              >
                <FileText className="w-4 h-4" />
                <span>View Technical PDF</span>
              </button>

              <a
                href={model.pdfPath}
                download={model.pdfFilename}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border-2 border-[#1F1F1F] hover:border-[#E23744] hover:text-[#E23744] text-[#1F1F1F] text-sm font-semibold transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download Brochure</span>
              </a>

              <a
                href={model.pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F4F5F7] hover:bg-gray-200 text-[#1F1F1F] text-sm font-semibold transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open PDF in New Tab</span>
              </a>

              <a
                href={getWhatsAppEnquiryUrl(model)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-sm font-semibold transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Get Quote on WhatsApp</span>
              </a>
            </div>

            {/* Technical Specifications Table */}
            <div className="rounded-2xl border border-gray-200 overflow-hidden">
              <div className="px-5 py-3.5 bg-[#1F1F1F] text-white flex items-center justify-between">
                <h2 className="font-display font-bold text-sm uppercase tracking-wider">
                  Technical Specifications
                </h2>
                <span className="text-[11px] text-gray-300">{model.modelCode}</span>
              </div>
              <dl className="divide-y divide-gray-100">
                {model.technicalSpecs.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 sm:grid-cols-12 px-5 py-3 text-xs sm:text-sm gap-1 sm:gap-4"
                  >
                    <dt className="sm:col-span-5 font-semibold text-[#4A4A4A]">{row.label}</dt>
                    <dd className="sm:col-span-7 text-[#1F1F1F] font-medium">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Features & Applications */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-gray-200 p-4 bg-[#F8F9FA]">
                <h3 className="font-display font-bold text-sm text-[#1F1F1F] mb-2.5">
                  Key Features
                </h3>
                <ul className="space-y-1.5 text-xs text-[#4A4A4A]">
                  {model.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E23744] mt-1.5 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-gray-200 p-4 bg-[#F8F9FA]">
                <h3 className="font-display font-bold text-sm text-[#1F1F1F] mb-2.5">
                  Applications &amp; Finishes
                </h3>
                <p className="text-xs text-[#4A4A4A] mb-2">
                  <strong className="text-[#1F1F1F]">Applications:</strong>{" "}
                  {model.applications.join(", ")}
                </p>
                <p className="text-xs text-[#4A4A4A]">
                  <strong className="text-[#1F1F1F]">Finishes:</strong>{" "}
                  {model.availableFinishes.join(", ")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PdfViewerModal
        model={pdfModalOpen ? model : null}
        onClose={() => setPdfModalOpen(false)}
      />
    </div>
  );
}
