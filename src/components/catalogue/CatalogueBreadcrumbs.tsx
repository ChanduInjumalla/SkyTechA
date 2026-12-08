import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export default function CatalogueBreadcrumbs({
  items,
  light = false,
}: {
  items: BreadcrumbItem[];
  light?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
      <Link
        href="/"
        className={`inline-flex items-center gap-1 transition-colors ${
          light
            ? "text-white/80 hover:text-white"
            : "text-[#666666] hover:text-[#E23744]"
        }`}
      >
        <Home className="w-3.5 h-3.5" />
        <span>Home</span>
      </Link>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            <ChevronRight
              className={`w-3.5 h-3.5 shrink-0 ${
                light ? "text-white/50" : "text-gray-400"
              }`}
              aria-hidden="true"
            />
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className={`transition-colors ${
                  light
                    ? "text-white/80 hover:text-white"
                    : "text-[#666666] hover:text-[#E23744]"
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <span
                className={`font-semibold ${
                  light ? "text-white" : "text-[#1F1F1F]"
                }`}
                aria-current={isLast ? "page" : undefined}
              >
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
