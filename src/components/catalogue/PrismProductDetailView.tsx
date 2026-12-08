"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PrismCategory, PrismProduct, getPrismWhatsAppUrl } from "@/content/prismCatalog";
import CatalogueBreadcrumbs from "@/components/catalogue/CatalogueBreadcrumbs";
import { ArrowLeft, MessageCircle, Calendar } from "lucide-react";

interface PrismProductDetailViewProps {
  category: PrismCategory;
  product: PrismProduct;
  related: PrismProduct[];
}

export default function PrismProductDetailView({
  category,
  product,
  related,
}: PrismProductDetailViewProps) {
  const images = product.images.length > 0 ? product.images : category.image ? [category.image] : [];
  const [activeImage, setActiveImage] = useState(0);

  return (
    <div className="w-full bg-white flex-1">
      {/* Top Breadcrumb Bar */}
      <div className="bg-[#F6F5F2] border-b border-[#E5E4DF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <CatalogueBreadcrumbs
            items={[
              { label: "Products", href: "/products" },
              { label: category.name, href: `/products/collection/${category.slug}` },
              { label: product.name },
            ]}
          />
          <Link
            href={`/products/collection/${category.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#434750] hover:text-[#111317] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to {category.name}</span>
          </Link>
        </div>
      </div>

      {/* Main Product Split */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Product Image Gallery */}
          <div className="lg:col-span-6 space-y-3">
            <div className="aspect-square rounded-xl border border-[#E5E4DF] bg-[#F4F5F8] overflow-hidden">
              {images[activeImage] ? (
                <img
                  src={images[activeImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-sm text-[#6B7280]">
                  {category.name}
                </div>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex flex-wrap gap-2.5">
                {images.map((src, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    className={`w-16 h-16 rounded-lg overflow-hidden border transition-all ${
                      idx === activeImage
                        ? "border-[#111317] ring-2 ring-[#111317]/20"
                        : "border-[#E5E4DF] opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={src}
                      alt={`${product.name} view ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Info & Actions */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#C82333] mb-2">
                {category.name}
              </p>
              <h1 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#111317] tracking-[-0.02em]">
                {product.name}
              </h1>
              {(product.description || product.shortDescription) && (
                <p className="mt-3 text-sm sm:text-base text-[#434750] leading-relaxed">
                  {product.description || product.shortDescription}
                </p>
              )}
            </div>

            {/* Specifications / Attributes */}
            {product.attributes.length > 0 && (
              <div className="rounded-xl border border-[#E5E4DF] overflow-hidden">
                <div className="px-5 py-3 bg-[#111317] text-white">
                  <h2 className="font-display font-bold text-xs uppercase tracking-wider">
                    Specifications &amp; Options
                  </h2>
                </div>
                <dl className="divide-y divide-[#E5E4DF]">
                  {product.attributes.map((attr) => (
                    <div
                      key={attr.name}
                      className="grid grid-cols-1 sm:grid-cols-12 px-5 py-3 text-xs sm:text-sm gap-1 sm:gap-4"
                    >
                      <dt className="sm:col-span-4 font-semibold text-[#434750]">
                        {attr.name}
                      </dt>
                      <dd className="sm:col-span-8 text-[#111317] font-medium">
                        {attr.terms.join(", ")}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {/* Custom Fabrication Details */}
            <div className="rounded-xl border border-[#E5E4DF] bg-[#FAF9F7] p-5 space-y-2 text-xs sm:text-sm text-[#434750]">
              <p className="font-bold text-[#111317]">
                Custom Sizing &amp; Hyderabad Installation
              </p>
              <p>
                Available in custom dimensions, finishes, and toughened glass thicknesses tailored to your interior project. Book a complimentary site measurement for exact sizing and quotation.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={getPrismWhatsAppUrl(product, category.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Get Quote on WhatsApp</span>
              </a>

              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#111317] hover:bg-black text-white text-sm font-semibold transition-colors"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Free Site Survey</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-14 pt-10 border-t border-[#E5E4DF]">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-[#111317] mb-6">
              More in {category.name}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
              {related.map((item) => {
                const img = item.images[0] || category.image;
                return (
                  <Link
                    key={item.id}
                    href={`/products/collection/${category.slug}/${item.slug}`}
                    className="group bg-white rounded-xl border border-[#E5E4DF] overflow-hidden hover:border-[#111317]/25 hover:shadow-md transition-all"
                  >
                    <div className="aspect-square bg-[#F4F5F8] overflow-hidden">
                      {img && (
                        <img
                          src={img}
                          alt={item.name}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <div className="p-3.5">
                      <h3 className="font-display font-bold text-xs sm:text-sm text-[#111317] line-clamp-2">
                        {item.name}
                      </h3>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
