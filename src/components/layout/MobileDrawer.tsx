"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  DESIGN_IDEAS_COL1,
  DESIGN_IDEAS_COL2,
  SERVICES_COL1,
  SERVICES_COL2,
} from "@/content/navigation";
import { MAIN_CATEGORIES, WINDOW_SUBCATEGORIES } from "@/content/catalogue";
import { PRISM_CATEGORIES } from "@/content/prismCatalog";
import { CONTACT_LINKS } from "@/content/business";
import { X, ChevronRight, ChevronLeft, Phone, MessageCircle } from "lucide-react";
import { BrandBadge } from "@/components/ui/BrandLogo";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

type DrillView = "root" | "windows" | "collections" | "design" | "services";

export default function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  const [view, setView] = useState<DrillView>("root");

  if (!isOpen) return null;

  const handleClose = () => {
    setView("root");
    onClose();
  };

  const allDesignIdeas = [...DESIGN_IDEAS_COL1, ...DESIGN_IDEAS_COL2];
  const allServices = [...SERVICES_COL1, ...SERVICES_COL2];

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-xs transition-opacity"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Clean MNC Slide-Over Drawer */}
      <div className="relative ml-auto w-full max-w-sm bg-white h-full flex flex-col shadow-2xl z-50 text-[#111317]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E5E4DF]">
          {view === "root" ? (
            <Link href="/" onClick={handleClose} className="flex items-center gap-2.5">
              <BrandBadge size="sm" />
              <span className="font-display font-bold text-base tracking-tight text-[#111317]">
                SkyTech <span className="text-[#C82333]">Aluminium</span>
              </span>
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => setView("root")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111317] hover:text-[#C82333] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleClose}
            className="p-2 text-[#434750] hover:text-[#111317] rounded-lg hover:bg-[#F6F5F2] transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {view === "root" && (
            <div className="space-y-6">
              {/* Key Products 2x2 Clean Grid */}
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B7280] mb-3">
                  Products
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {MAIN_CATEGORIES.map((cat) =>
                    cat.slug === "windows" ? (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() => setView("windows")}
                        className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-[#F6F5F2] hover:bg-[#EFEDE8] text-left transition-colors"
                      >
                        <span className="font-display font-bold text-sm text-[#111317]">
                          {cat.name}
                        </span>
                        <ChevronRight className="w-4 h-4 text-[#6B7280]" />
                      </button>
                    ) : (
                      <Link
                        key={cat.slug}
                        href={cat.href}
                        onClick={handleClose}
                        className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-[#F6F5F2] hover:bg-[#EFEDE8] transition-colors"
                      >
                        <span className="font-display font-bold text-sm text-[#111317]">
                          {cat.name}
                        </span>
                        <ChevronRight className="w-4 h-4 text-[#6B7280]" />
                      </Link>
                    )
                  )}
                </div>
              </div>

              {/* Clean Single-Level Architectural Links */}
              <nav className="border-t border-[#E5E4DF] divide-y divide-[#E5E4DF]">
                <button
                  type="button"
                  onClick={() => setView("collections")}
                  className="w-full flex items-center justify-between py-3.5 text-sm font-semibold text-[#111317] hover:text-[#C82333] transition-colors"
                >
                  <span>Mirrors, Wardrobes &amp; Glass</span>
                  <ChevronRight className="w-4 h-4 text-[#6B7280]" />
                </button>

                <button
                  type="button"
                  onClick={() => setView("design")}
                  className="w-full flex items-center justify-between py-3.5 text-sm font-semibold text-[#111317] hover:text-[#C82333] transition-colors"
                >
                  <span>Design Ideas</span>
                  <ChevronRight className="w-4 h-4 text-[#6B7280]" />
                </button>

                <button
                  type="button"
                  onClick={() => setView("services")}
                  className="w-full flex items-center justify-between py-3.5 text-sm font-semibold text-[#111317] hover:text-[#C82333] transition-colors"
                >
                  <span>Services &amp; Systems</span>
                  <ChevronRight className="w-4 h-4 text-[#6B7280]" />
                </button>

                <Link
                  href="/price-calculator"
                  onClick={handleClose}
                  className="flex items-center justify-between py-3.5 text-sm font-semibold text-[#111317] hover:text-[#C82333] transition-colors"
                >
                  <span>Price Calculator</span>
                  <ChevronRight className="w-4 h-4 text-[#6B7280]" />
                </Link>

                <Link
                  href="/projects"
                  onClick={handleClose}
                  className="flex items-center justify-between py-3.5 text-sm font-semibold text-[#111317] hover:text-[#C82333] transition-colors"
                >
                  <span>Projects</span>
                  <ChevronRight className="w-4 h-4 text-[#6B7280]" />
                </Link>

                <Link
                  href="/about-us"
                  onClick={handleClose}
                  className="flex items-center justify-between py-3.5 text-sm font-semibold text-[#111317] hover:text-[#C82333] transition-colors"
                >
                  <span>About SkyTech</span>
                  <ChevronRight className="w-4 h-4 text-[#6B7280]" />
                </Link>
              </nav>
            </div>
          )}

          {view === "windows" && (
            <div className="space-y-2">
              <div className="pb-3 mb-2 border-b border-[#E5E4DF] flex items-center justify-between">
                <h3 className="font-display font-bold text-lg text-[#111317]">Windows</h3>
                <Link
                  href="/products/windows"
                  onClick={handleClose}
                  className="text-xs font-semibold text-[#C82333]"
                >
                  View All
                </Link>
              </div>
              <div className="divide-y divide-[#E5E4DF]">
                {WINDOW_SUBCATEGORIES.map((sub) => (
                  <Link
                    key={sub.slug}
                    href={`/products/windows/${sub.slug}`}
                    onClick={handleClose}
                    className="flex items-center justify-between py-3.5 text-sm font-medium text-[#111317] hover:text-[#C82333] transition-colors"
                  >
                    <span>{sub.name}</span>
                    <ChevronRight className="w-4 h-4 text-[#6B7280]" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {view === "collections" && (
            <div className="space-y-2">
              <div className="pb-3 mb-2 border-b border-[#E5E4DF] flex items-center justify-between">
                <h3 className="font-display font-bold text-lg text-[#111317]">
                  Mirrors, Wardrobes &amp; Glass
                </h3>
                <Link
                  href="/products"
                  onClick={handleClose}
                  className="text-xs font-semibold text-[#C82333]"
                >
                  View All
                </Link>
              </div>
              <div className="divide-y divide-[#E5E4DF]">
                {PRISM_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/products/collection/${cat.slug}`}
                    onClick={handleClose}
                    className="flex items-center justify-between py-3 text-sm font-medium text-[#111317] hover:text-[#C82333] transition-colors"
                  >
                    <span>{cat.name}</span>
                    <ChevronRight className="w-4 h-4 text-[#6B7280]" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {view === "design" && (
            <div className="space-y-2">
              <div className="pb-3 mb-2 border-b border-[#E5E4DF] flex items-center justify-between">
                <h3 className="font-display font-bold text-lg text-[#111317]">Design Ideas</h3>
                <Link
                  href="/design-ideas"
                  onClick={handleClose}
                  className="text-xs font-semibold text-[#C82333]"
                >
                  View All
                </Link>
              </div>
              <div className="divide-y divide-[#E5E4DF]">
                {allDesignIdeas.map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.href}
                    onClick={handleClose}
                    className="block py-3 text-sm font-medium text-[#111317] hover:text-[#C82333] transition-colors"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {view === "services" && (
            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg text-[#111317] pb-3 mb-2 border-b border-[#E5E4DF]">
                Services &amp; Systems
              </h3>
              <div className="divide-y divide-[#E5E4DF]">
                {allServices.map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.href}
                    onClick={handleClose}
                    className="block py-3 text-sm font-medium text-[#111317] hover:text-[#C82333] transition-colors"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Clean Bottom Action Bar */}
        <div className="p-4 border-t border-[#E5E4DF] bg-[#FAF9F7] space-y-2.5">
          <Link
            href="/contact-us"
            onClick={handleClose}
            className="w-full py-3 rounded-lg bg-[#C82333] hover:bg-[#A71D2A] text-white text-xs font-semibold text-center block transition-colors"
          >
            Book Free Consultation
          </Link>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={CONTACT_LINKS.phoneOwner}
              className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-white border border-[#E5E4DF] text-xs font-semibold text-[#111317]"
            >
              <Phone className="w-3.5 h-3.5 text-[#C82333]" />
              <span>Call</span>
            </a>
            <a
              href={CONTACT_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-white border border-[#E5E4DF] text-xs font-semibold text-[#111317]"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
