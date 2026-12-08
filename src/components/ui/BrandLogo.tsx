import React from "react";

interface BrandBadgeProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function BrandBadge({ size = "md", className = "" }: BrandBadgeProps) {
  const sizeClasses = {
    sm: "h-8 w-11 rounded-md px-1 py-0.5",
    md: "h-10 w-14 rounded-lg px-1.5 py-1",
    lg: "h-12 w-16 rounded-xl px-2 py-1",
  };

  return (
    <div
      className={`relative shrink-0 flex items-center justify-center bg-[#0E1014] border border-black/15 shadow-xs overflow-hidden transition-transform duration-300 group-hover:scale-105 ${sizeClasses[size]} ${className}`}
    >
      <img
        src="/images/logo/skytech-logo-transparent.png"
        alt="SkyTech Aluminium"
        className="w-full h-full object-contain"
      />
    </div>
  );
}

export function BrandLogoDark({ className = "h-14 w-auto" }: { className?: string }) {
  return (
    <img
      src="/images/logo/skytech-logo-transparent.png"
      alt="SkyTech Aluminium"
      className={`object-contain ${className}`}
    />
  );
}

export default BrandBadge;
