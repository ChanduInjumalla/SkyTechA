"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { PrismCategory, PrismProduct, getPrismWhatsAppUrl } from "@/content/prismCatalog";
import { Search, ArrowRight, MessageCircle } from "lucide-react";

interface PrismCategoryViewProps {
  category: PrismCategory;
  products: PrismProduct[];
}

export default function PrismCategoryView({
  category,
  products,
}: PrismCategoryViewProps) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    );
  }, [products, query]);

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-6 sm:py-10">
      {/* Search Filter Bar */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative w-full sm:max-w-sm">
          <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search in ${category.name}...`}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#E5E4DF] bg-white text-sm text-[#111317] placeholder:text-[#6B7280] focus:outline-none focus:border-[#111317]"
          />
        </div>
      </div>

      {/* Product Grid (2-col on mobile, 3-col tablet, 4-col desktop) */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center rounded-xl border border-[#E5E4DF] bg-[#FAF9F7]">
          <p className="text-sm font-semibold text-[#111317]">
            No products matched &ldquo;{query}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-3 text-xs font-semibold text-[#C82333] hover:underline"
          >
            Clear search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filtered.map((product) => {
            const detailUrl = `/products/collection/${category.slug}/${product.slug}`;
            const imageSrc = product.images[0] || category.image;

            return (
              <article
                key={`${category.slug}-${product.id}`}
                className="group bg-white rounded-xl border border-[#E5E4DF] overflow-hidden hover:border-[#111317]/25 hover:shadow-[0_14px_34px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <Link
                  href={detailUrl}
                  className="relative aspect-square bg-[#F4F5F8] overflow-hidden block"
                >
                  {imageSrc ? (
                    <img
                      src={imageSrc}
                      alt={product.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-[#6B7280]">
                      {category.name}
                    </div>
                  )}
                </Link>

                <div className="p-3.5 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h2 className="font-display font-bold text-xs sm:text-sm md:text-base text-[#111317] line-clamp-2 leading-snug">
                      <Link href={detailUrl}>{product.name}</Link>
                    </h2>
                    {product.shortDescription && (
                      <p className="hidden sm:line-clamp-2 text-xs text-[#434750] mt-1.5 leading-relaxed">
                        {product.shortDescription}
                      </p>
                    )}
                  </div>

                  <div className="pt-2.5 border-t border-[#E5E4DF] flex items-center justify-between gap-2">
                    <Link
                      href={detailUrl}
                      className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-bold text-[#111317] hover:underline"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>

                    <a
                      href={getPrismWhatsAppUrl(product, category.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Get quote for ${product.name}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#F6F5F2] hover:bg-[#EFEDE8] text-[#111317] text-[11px] font-semibold transition-colors"
                    >
                      <MessageCircle className="w-3 h-3 text-[#25D366]" />
                      <span className="hidden sm:inline">Quote</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
