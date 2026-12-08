"use client";

import React from "react";
import { CONTACT_LINKS } from "@/content/business";

export default function FloatingWhatsApp() {
  return (
    <aside
      aria-label="Direct WhatsApp Contact"
      className="fixed bottom-6 right-5 sm:right-6 z-40 flex items-center select-none"
    >
      <a
        href={CONTACT_LINKS.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat directly on WhatsApp with SkyTech Aluminium"
        className="relative group flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-[0_6px_22px_rgba(37,211,102,0.38)] hover:shadow-[0_10px_28px_rgba(37,211,102,0.5)] transition-all duration-300 hover:scale-105 active:scale-95"
      >
        {/* Official WhatsApp SVG Logo */}
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="w-7 h-7 sm:w-8 sm:h-8 text-white"
          aria-hidden="true"
        >
          <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.458 1.71 6.4L3.2 28.8l6.58-1.724a12.74 12.74 0 0 0 6.224 1.624h.006c7.058 0 12.796-5.74 12.796-12.8 0-3.42-1.332-6.634-3.75-9.052A12.716 12.716 0 0 0 16.004 3.2Zm0 23.346h-.004a10.6 10.6 0 0 1-5.404-1.48l-.388-.23-3.904 1.024 1.042-3.808-.252-.402a10.578 10.578 0 0 1-1.62-5.65c0-5.85 4.76-10.61 10.614-10.61 2.834 0 5.498 1.104 7.502 3.108a10.54 10.54 0 0 1 3.106 7.504c0 5.852-4.76 10.544-10.692 10.544Zm5.82-7.946c-.318-.16-1.886-.93-2.178-1.036-.292-.106-.504-.16-.716.16-.212.318-.822 1.036-1.008 1.248-.186.212-.372.238-.69.08-.318-.16-1.344-.496-2.56-1.58-.946-.844-1.586-1.886-1.772-2.204-.186-.318-.02-.49.14-.648.144-.144.318-.372.478-.558.16-.186.212-.318.318-.53.106-.212.054-.398-.026-.558-.08-.16-.716-1.726-.982-2.364-.258-.62-.52-.536-.716-.546h-.61c-.212 0-.558.08-.85.398-.292.318-1.114 1.088-1.114 2.654 0 1.566 1.14 3.078 1.3 3.29.16.212 2.244 3.428 5.436 4.806.76.328 1.352.524 1.814.67.762.242 1.456.208 2.004.126.612-.092 1.886-.77 2.152-1.514.266-.742.266-1.38.186-1.514-.08-.132-.292-.212-.61-.372Z" />
        </svg>

        {/* Desktop Tooltip */}
        <span className="hidden sm:inline-block absolute right-full mr-3.5 px-3 py-1.5 rounded-lg bg-[#111317] text-white text-xs font-semibold whitespace-nowrap shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
          Chat on WhatsApp
        </span>
      </a>
    </aside>
  );
}
