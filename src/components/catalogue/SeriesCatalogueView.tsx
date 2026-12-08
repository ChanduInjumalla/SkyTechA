"use client";

import React, { useState } from "react";
import { ProductModel, SeriesDefinition } from "@/types/catalogue";
import ProductModelCard from "@/components/catalogue/ProductModelCard";
import PdfViewerModal from "@/components/catalogue/PdfViewerModal";

interface SeriesCatalogueViewProps {
  seriesList: SeriesDefinition[];
  models: ProductModel[];
  initialSeriesSlug?: string;
}

export default function SeriesCatalogueView({
  seriesList,
  models,
  initialSeriesSlug,
}: SeriesCatalogueViewProps) {
  const [activeSeries, setActiveSeries] = useState<string>(
    initialSeriesSlug && seriesList.some((s) => s.slug === initialSeriesSlug)
      ? initialSeriesSlug
      : seriesList[0]?.slug ?? ""
  );
  const [selectedPdfModel, setSelectedPdfModel] = useState<ProductModel | null>(null);

  const currentSeries = seriesList.find((s) => s.slug === activeSeries) ?? seriesList[0];
  const filteredModels =
    seriesList.length > 1
      ? models.filter((m) => m.seriesSlug === activeSeries)
      : models;

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-6 sm:py-10">
      {/* Series Tabs (when multiple series exist) */}
      {seriesList.length > 1 && (
        <div
          role="tablist"
          aria-label="Product Series"
          className="flex flex-wrap items-center gap-2.5 pb-6 mb-8 border-b border-gray-200"
        >
          {seriesList.map((series) => {
            const isActive = series.slug === activeSeries;
            const count = models.filter((m) => m.seriesSlug === series.slug).length;
            return (
              <button
                key={series.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveSeries(series.slug)}
                className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C82333] ${
                  isActive
                    ? "bg-[#111317] text-white border border-[#111317] shadow-sm"
                    : "bg-white text-[#434750] border border-[#E5E4DF] hover:border-[#111317] hover:text-[#111317]"
                }`}
              >
                <span>{series.name}</span>
                <span
                  className={`ml-2 px-1.5 py-0.5 rounded-full text-[10px] ${
                    isActive ? "bg-white/20 text-white" : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Active Series Header */}
      {currentSeries && (
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#E23744]">
              {currentSeries.tagline}
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1F1F1F] mt-1">
              {currentSeries.name}
            </h2>
            <p className="text-sm text-[#555555] mt-1.5 max-w-2xl">
              {currentSeries.description}
            </p>
          </div>
          <span className="text-xs font-semibold text-[#4A4A4A] bg-[#F4F5F7] px-3.5 py-1.5 rounded-full border border-gray-200 self-start sm:self-auto">
            Showing {filteredModels.length} {filteredModels.length === 1 ? "model" : "models"}
          </span>
        </div>
      )}

      {/* Product Model Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredModels.map((model) => (
          <ProductModelCard
            key={model.id}
            model={model}
            onOpenPdf={(m) => setSelectedPdfModel(m)}
          />
        ))}
      </div>

      {/* Inline / Modal PDF Viewer */}
      <PdfViewerModal
        model={selectedPdfModel}
        onClose={() => setSelectedPdfModel(null)}
      />
    </div>
  );
}
