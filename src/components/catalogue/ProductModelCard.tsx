"use client";

import React from "react";
import Link from "next/link";
import { ProductModel } from "@/types/catalogue";
import { getModelUrl, getWhatsAppEnquiryUrl } from "@/content/catalogue";
import { FileText, Download, MessageCircle, ArrowUpRight, ShieldAlert } from "lucide-react";

interface ProductModelCardProps {
  model: ProductModel;
  onOpenPdf?: (model: ProductModel) => void;
}

export default function ProductModelCard({ model, onOpenPdf }: ProductModelCardProps) {
  const modelUrl = getModelUrl(model);

  return (
    <article className="group bg-white rounded-xl border border-[#E5E4DF] overflow-hidden hover:border-[#111317]/30 hover:shadow-[0_16px_36px_rgba(17,19,23,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col">
      {/* Clickable Visual Header -> opens PDF viewer or model page */}
      <div
        role={onOpenPdf ? "button" : undefined}
        tabIndex={onOpenPdf ? 0 : undefined}
        onClick={onOpenPdf ? () => onOpenPdf(model) : undefined}
        onKeyDown={
          onOpenPdf
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onOpenPdf(model);
                }
              }
            : undefined
        }
        className="relative aspect-[4/3] bg-[#F8F9FA] border-b border-gray-100 overflow-hidden cursor-pointer flex items-center justify-center p-4"
      >
        <img
          src={model.mainImage}
          alt={`${model.seriesName} ${model.name}`}
          loading="lazy"
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          <span className="px-2.5 py-1 rounded-full bg-white/95 border border-gray-200 text-[11px] font-semibold text-[#1F1F1F] shadow-xs">
            {model.seriesName}
          </span>
          {model.verificationStatus !== "reference-verified" && (
            <span
              title="Preliminary specification – pending confirmation by SkyTech technical team"
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-[10px] font-semibold text-amber-800"
            >
              <ShieldAlert className="w-3 h-3" />
              Preliminary
            </span>
          )}
        </div>

        {/* Hover PDF Cue */}
        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
          <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#1F1F1F] text-white text-[11px] font-semibold shadow-md">
            <FileText className="w-3 h-3 text-[#E23744]" />
            Open Technical PDF
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#E23744]">
                {model.modelCode}
              </p>
              <h3 className="font-display font-bold text-base sm:text-lg text-[#1F1F1F] mt-0.5 leading-snug">
                <Link href={modelUrl} className="hover:text-[#E23744] transition-colors">
                  {model.name}
                </Link>
              </h3>
            </div>
            <Link
              href={modelUrl}
              aria-label={`View ${model.name} details`}
              className="p-1.5 rounded-full text-gray-400 hover:text-[#E23744] hover:bg-[#FDF2F3] transition-colors shrink-0"
            >
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <p className="text-xs text-[#666666] mt-1.5 line-clamp-2 leading-relaxed">
            {model.shortSpec}
          </p>
        </div>

        {/* Action Row */}
        <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-2">
            {onOpenPdf ? (
              <button
                type="button"
                onClick={() => onOpenPdf(model)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#1F1F1F] hover:bg-[#E23744] text-white text-xs font-semibold transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View Specs</span>
              </button>
            ) : (
              <Link
                href={modelUrl}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#1F1F1F] hover:bg-[#E23744] text-white text-xs font-semibold transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View Specs</span>
              </Link>
            )}

            <a
              href={model.pdfPath}
              download={model.pdfFilename}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 hover:border-[#E23744] hover:text-[#E23744] text-[#1F1F1F] text-xs font-semibold transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Brochure</span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link
              href={modelUrl}
              className="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg bg-[#F8F9FA] hover:bg-gray-100 text-[#4A4A4A] text-[11px] font-semibold transition-colors"
            >
              Model Details
            </Link>
            <a
              href={getWhatsAppEnquiryUrl(model)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg bg-[#25D366]/10 hover:bg-[#25D366] text-[#128C4E] hover:text-white text-[11px] font-semibold transition-colors"
            >
              <MessageCircle className="w-3 h-3" />
              <span>Get Quote</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
