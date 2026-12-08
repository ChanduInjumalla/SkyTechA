"use client";

import Link from "next/link";
import { RefreshCw, Home } from "lucide-react";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="w-full flex-1 bg-[#FAF9F5] flex items-center justify-center py-16 px-5">
      <div className="max-w-lg w-full bg-white rounded-2xl border border-[#E5E4DF] p-8 text-center space-y-5 shadow-xs">
        <span className="inline-block px-3 py-1 rounded-full bg-[#C82333]/10 text-[#C82333] font-mono text-xs font-semibold uppercase tracking-wider">
          Unexpected Error
        </span>
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#111317]">
          Something went wrong
        </h1>
        <p className="text-sm text-[#434750]">
          Please try refreshing this section or return to the SkyTech Aluminium homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111317] hover:bg-black text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E5E4DF] hover:border-[#111317]/30 text-[#111317] text-sm font-semibold transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
