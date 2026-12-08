"use client";

import React, { useEffect, useState } from "react";
import { ProductModel } from "@/types/catalogue";
import { getWhatsAppEnquiryUrl } from "@/content/catalogue";
import {
  X,
  Download,
  ExternalLink,
  MessageCircle,
  FileText,
  AlertCircle,
  Loader2,
} from "lucide-react";

interface PdfViewerModalProps {
  model: ProductModel | null;
  onClose: () => void;
}

export default function PdfViewerModal({ model, onClose }: PdfViewerModalProps) {
  const [loadedPath, setLoadedPath] = useState<string | null>(null);
  const [errorPath, setErrorPath] = useState<string | null>(null);

  const loading = Boolean(model && loadedPath !== model.pdfPath && errorPath !== model.pdfPath);
  const loadError = Boolean(model && errorPath === model.pdfPath);

  useEffect(() => {
    if (!model) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [model, onClose]);

  if (!model) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-gray-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#1F1F1F] text-white border-b border-white/10">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-[#E23744] flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4 text-white" />
            </div>
            <div className="min-w-0">
              <h2 id="pdf-modal-title" className="font-display font-bold text-sm sm:text-base truncate">
                {model.seriesName} — {model.name}
              </h2>
              <p className="text-[11px] text-gray-300 truncate">
                {model.pdfFilename}
                {model.verificationStatus !== "reference-verified" &&
                  " • Preliminary Brochure"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={getWhatsAppEnquiryUrl(model)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-semibold transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Get Quote</span>
            </a>
            <a
              href={model.pdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Open in New Tab</span>
            </a>
            <a
              href={model.pdfPath}
              download={model.pdfFilename}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#E23744] hover:bg-[#C92531] text-white text-xs font-semibold transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close PDF viewer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Viewer Body */}
        <div className="relative flex-1 bg-[#F4F5F7] flex flex-col">
          {loading && !loadError && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#F4F5F7] z-10 pointer-events-none">
              <Loader2 className="w-7 h-7 text-[#E23744] animate-spin" />
              <span className="text-xs font-medium text-[#4A4A4A]">
                Loading {model.pdfFilename}...
              </span>
            </div>
          )}

          {loadError ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center gap-4">
              <AlertCircle className="w-10 h-10 text-[#E23744]" />
              <div className="max-w-md space-y-1">
                <p className="font-display font-bold text-[#1F1F1F]">
                  Unable to render inline preview on this device
                </p>
                <p className="text-sm text-[#4A4A4A]">
                  Use the buttons below to open or download {model.pdfFilename} directly.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={model.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1F1F1F] text-white text-sm font-semibold"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open in New Tab
                </a>
                <a
                  href={model.pdfPath}
                  download={model.pdfFilename}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E23744] text-white text-sm font-semibold"
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </a>
              </div>
            </div>
          ) : (
            <>
              <iframe
                src={`${model.pdfPath}#view=FitH`}
                title={`${model.name} Technical Brochure`}
                className="w-full h-full border-0 hidden sm:block"
                onLoad={() => setLoadedPath(model.pdfPath)}
                onError={() => {
                  setErrorPath(model.pdfPath);
                }}
              />
              {/* Mobile-optimized fallback bar + direct open */}
              <div className="sm:hidden flex-1 flex flex-col items-center justify-center p-6 text-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#FDF2F3] border border-[#E23744]/20 flex items-center justify-center">
                  <FileText className="w-8 h-8 text-[#E23744]" />
                </div>
                <div className="space-y-1.5 max-w-xs">
                  <h3 className="font-display font-bold text-base text-[#1F1F1F]">
                    {model.name} Technical Brochure
                  </h3>
                  <p className="text-xs text-[#4A4A4A]">
                    Tap below to view the A4 landscape technical PDF in your mobile PDF viewer or download it.
                  </p>
                </div>
                <div className="flex flex-col w-full max-w-xs gap-2.5">
                  <a
                    href={model.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#1F1F1F] text-white text-sm font-semibold"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Open PDF Viewer
                  </a>
                  <a
                    href={model.pdfPath}
                    download={model.pdfFilename}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#E23744] text-white text-sm font-semibold"
                  >
                    <Download className="w-4 h-4" />
                    Download PDF
                  </a>
                  <a
                    href={getWhatsAppEnquiryUrl(model)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#25D366] text-white text-sm font-semibold"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Get Quote on WhatsApp
                  </a>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
