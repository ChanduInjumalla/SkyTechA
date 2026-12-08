"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X, ArrowRight } from "lucide-react";

export interface SearchableProductItem {
  title: string;
  subtitle: string;
  href: string;
  image?: string;
}

interface ProductSearchBarProps {
  items: SearchableProductItem[];
}

export default function ProductSearchBar({ items }: ProductSearchBarProps) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return items
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q)
      )
      .slice(0, 10);
  }, [items, query]);

  return (
    <div className="relative w-full max-w-2xl">
      <div className="relative flex items-center">
        <Search className="w-4 h-4 text-[#6B7280] absolute left-4 pointer-events-none" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search 540+ products (e.g. LED 101, D2, Wardrobe, PDLC, Ventilator)..."
          aria-label="Search all products"
          className="w-full pl-11 pr-10 py-3 rounded-xl bg-white border border-[#E5E4DF] text-sm text-[#111317] placeholder:text-[#6B7280] focus:outline-none focus:border-[#C82333] shadow-xs"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-3 p-1 text-[#6B7280] hover:text-[#111317] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {query.trim().length >= 2 && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl border border-[#E5E4DF] shadow-xl z-40 max-h-96 overflow-y-auto divide-y divide-[#F0EFEA]">
          {results.length === 0 ? (
            <div className="p-4 text-sm text-[#6B7280]">
              No matching products found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between gap-3 p-3 hover:bg-[#FAF9F5] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-10 h-10 rounded-lg object-cover bg-[#F4F5F8] shrink-0 border border-[#E5E4DF]"
                    />
                  ) : null}
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#111317] truncate">
                      {item.title}
                    </div>
                    <div className="text-xs text-[#6B7280] truncate">
                      {item.subtitle}
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#6B7280] shrink-0" />
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}
