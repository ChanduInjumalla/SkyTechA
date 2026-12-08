"use client";

import React, { useState } from "react";
import { ProductModel } from "@/types/catalogue";
import { Play, Pause, RotateCcw } from "lucide-react";

interface ProductMotionPreviewProps {
  model: ProductModel;
  compact?: boolean;
}

export default function ProductMotionPreview({
  model,
  compact = false,
}: ProductMotionPreviewProps) {
  const [active, setActive] = useState(false);
  const [tiltMode, setTiltMode] = useState<"tilt" | "turn">("tilt");

  const kind = model.animationKind;
  const code = model.modelCode;

  const trackCount = model.trackType?.includes("4")
    ? 4
    : model.trackType?.includes("3")
    ? 3
    : 2;

  return (
    <div
      className={`group/anim relative w-full overflow-hidden rounded-xl border border-gray-200 bg-gradient-to-br from-[#F8F9FA] to-[#ECEFF4] ${
        compact ? "h-48" : "h-72 sm:h-80"
      }`}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
    >
      {/* Interactive SVG Mechanism Stage */}
      <div className="w-full h-full flex items-center justify-center p-4">
        {kind === "sliding" && (
          <svg viewBox="0 0 320 200" className="w-full h-full max-w-[300px]" aria-hidden="true">
            <rect x="20" y="20" width="280" height="160" rx="4" fill="#1F2937" />
            <rect x="28" y="28" width="264" height="144" fill="#E2E8F0" />
            {Array.from({ length: trackCount }).map((_, idx) => {
              const panelW = 264 / trackCount + 10;
              const baseX = 28 + idx * (264 / trackCount);
              const shift = active ? (idx === 0 ? 48 : idx === trackCount - 1 ? -48 : 16) : 0;
              return (
                <g
                  key={idx}
                  className="transition-transform duration-700 ease-out motion-reduce:transition-none"
                  style={{ transform: `translateX(${shift}px)` }}
                >
                  <rect
                    x={baseX}
                    y={30 + (idx % 2) * 3}
                    width={Math.min(panelW, 136)}
                    height={138 - (idx % 2) * 3}
                    fill="#BAE6FD"
                    fillOpacity="0.65"
                    stroke="#334155"
                    strokeWidth="4"
                  />
                  <line
                    x1={baseX + 12}
                    y1={46}
                    x2={baseX + 34}
                    y2={68}
                    stroke="#FFFFFF"
                    strokeOpacity="0.55"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </g>
              );
            })}
            <rect x="150" y="92" width="4" height="22" rx="2" fill="#E23744" />
          </svg>
        )}

        {kind === "corner" && (
          <svg viewBox="0 0 320 200" className="w-full h-full max-w-[300px]" aria-hidden="true">
            <polygon points="30,36 160,18 160,178 30,162" fill="#1F2937" />
            <polygon points="160,18 290,36 290,162 160,178" fill="#111827" />
            <g
              className="transition-transform duration-700 ease-out motion-reduce:transition-none"
              style={{ transform: active ? "translateX(-28px)" : "translateX(0px)" }}
            >
              <polygon points="40,42 156,26 156,170 40,156" fill="#BAE6FD" fillOpacity="0.7" stroke="#334155" strokeWidth="4" />
            </g>
            <g
              className="transition-transform duration-700 ease-out motion-reduce:transition-none"
              style={{ transform: active ? "translateX(28px)" : "translateX(0px)" }}
            >
              <polygon points="164,26 280,42 280,156 164,170" fill="#BAE6FD" fillOpacity="0.7" stroke="#334155" strokeWidth="4" />
            </g>
            <line x1="160" y1="22" x2="160" y2="174" stroke="#E23744" strokeWidth="2" strokeDasharray="4 4" />
          </svg>
        )}

        {kind === "tilt-and-turn" && (
          <svg viewBox="0 0 320 200" className="w-full h-full max-w-[280px]" aria-hidden="true">
            <rect x="65" y="20" width="190" height="160" rx="4" fill="#1F2937" />
            <rect x="75" y="30" width="170" height="140" fill="#CBD5E1" />
            {tiltMode === "tilt" ? (
              <polygon
                points={active ? "75,170 86,42 234,42 245,170" : "75,170 75,30 245,30 245,170"}
                fill="#BAE6FD"
                fillOpacity="0.78"
                stroke="#334155"
                strokeWidth="5"
                className="transition-all duration-500 motion-reduce:transition-none"
              />
            ) : (
              <polygon
                points={active ? "75,30 205,46 205,154 75,170" : "75,30 245,30 245,170 75,170"}
                fill="#BAE6FD"
                fillOpacity="0.78"
                stroke="#334155"
                strokeWidth="5"
                className="transition-all duration-500 motion-reduce:transition-none"
              />
            )}
            <path d="M75,170 L160,30 L245,170" fill="none" stroke="#E23744" strokeWidth="1.5" strokeDasharray="5 4" />
            <rect x="232" y="90" width="5" height="22" rx="2" fill="#E23744" />
          </svg>
        )}

        {kind === "vertical-slide" && (
          <svg viewBox="0 0 320 200" className="w-full h-full max-w-[260px]" aria-hidden="true">
            <rect x="80" y="16" width="160" height="168" rx="4" fill="#1F2937" />
            <rect x="90" y="26" width="140" height="148" fill="#E2E8F0" />
            <rect x="92" y="28" width="136" height="72" fill="#BAE6FD" fillOpacity="0.7" stroke="#475569" strokeWidth="4" />
            <g
              className="transition-transform duration-700 ease-out motion-reduce:transition-none"
              style={{ transform: active ? "translateY(-44px)" : "translateY(0px)" }}
            >
              <rect x="92" y="98" width="136" height="74" fill="#BAE6FD" fillOpacity="0.82" stroke="#1E293B" strokeWidth="4" />
              <rect x="148" y="102" width="24" height="4" rx="2" fill="#E23744" />
            </g>
          </svg>
        )}

        {kind === "casement" && (
          <svg viewBox="0 0 320 200" className="w-full h-full max-w-[280px]" aria-hidden="true">
            <rect x="60" y="20" width="200" height="160" rx="4" fill="#1F2937" />
            <rect x="70" y="30" width="88" height="140" fill="#BAE6FD" fillOpacity="0.72" stroke="#334155" strokeWidth="4" />
            <polygon
              points={active ? "162,30 232,48 232,152 162,170" : "162,30 250,30 250,170 162,170"}
              fill="#BAE6FD"
              fillOpacity="0.82"
              stroke="#1E293B"
              strokeWidth="4"
              className="transition-all duration-500 motion-reduce:transition-none"
            />
            <path d="M162,30 L250,100 L162,170" fill="none" stroke="#E23744" strokeWidth="1.5" strokeDasharray="5 4" />
          </svg>
        )}

        {kind === "top-hung" && (
          <svg viewBox="0 0 320 200" className="w-full h-full max-w-[280px]" aria-hidden="true">
            <rect x="65" y="22" width="190" height="156" rx="4" fill="#1F2937" />
            <rect x="75" y="32" width="170" height="136" fill="#CBD5E1" />
            <polygon
              points={active ? "75,32 245,32 258,154 62,154" : "75,32 245,32 245,168 75,168"}
              fill="#BAE6FD"
              fillOpacity="0.8"
              stroke="#1E293B"
              strokeWidth="5"
              className="transition-all duration-500 motion-reduce:transition-none"
            />
            <path d="M75,32 L160,168 L245,32" fill="none" stroke="#E23744" strokeWidth="1.5" strokeDasharray="5 4" />
          </svg>
        )}

        {kind === "fixed" && (
          <svg viewBox="0 0 320 200" className="w-full h-full max-w-[300px]" aria-hidden="true">
            <rect x="35" y="22" width="250" height="156" rx="4" fill="#1F2937" />
            <rect x="47" y="34" width="226" height="132" fill="#BAE6FD" fillOpacity="0.75" stroke="#475569" strokeWidth="3" />
            <line
              x1="65"
              y1="52"
              x2="115"
              y2="102"
              stroke="#FFFFFF"
              strokeOpacity={active ? "0.9" : "0.5"}
              strokeWidth="5"
              strokeLinecap="round"
              className="transition-all duration-500"
            />
          </svg>
        )}

        {kind === "sliding-and-folding" && (
          <svg viewBox="0 0 320 200" className="w-full h-full max-w-[300px]" aria-hidden="true">
            <rect x="25" y="22" width="270" height="156" rx="4" fill="#1F2937" />
            <rect x="35" y="32" width="250" height="136" fill="#E2E8F0" />
            <g className="transition-all duration-700 motion-reduce:transition-none">
              <polygon
                points={active ? "35,32 72,44 72,156 35,168" : "35,32 118,32 118,168 35,168"}
                fill="#BAE6FD"
                fillOpacity="0.8"
                stroke="#334155"
                strokeWidth="4"
              />
              <polygon
                points={active ? "72,44 109,32 109,168 72,156" : "118,32 201,32 201,168 118,168"}
                fill="#BAE6FD"
                fillOpacity="0.8"
                stroke="#334155"
                strokeWidth="4"
              />
              <polygon
                points={active ? "109,32 146,44 146,156 109,168" : "201,32 285,32 285,168 201,168"}
                fill="#BAE6FD"
                fillOpacity="0.8"
                stroke="#334155"
                strokeWidth="4"
              />
            </g>
          </svg>
        )}

        {(kind === "ventilator-louver-fan" || kind === "ventilator-sash-fan") && (
          <svg viewBox="0 0 260 220" className="w-full h-full max-w-[230px]" aria-hidden="true">
            <rect x="65" y="12" width="130" height="196" rx="3" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
            {/* Upper Section */}
            <rect x="74" y="20" width="112" height="78" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
            {code !== "V7" && code !== "V8" && (
              <g>
                <circle cx="130" cy="59" r="24" fill="#1E293B" />
                <g
                  className={active ? "animate-spin motion-reduce:animate-none" : ""}
                  style={{ transformOrigin: "130px 59px", animationDuration: "1.4s" }}
                >
                  <path d="M130 59 L114 43 Q125 36 130 52 Z" fill="#64748B" />
                  <path d="M130 59 L146 43 Q153 54 137 59 Z" fill="#64748B" />
                  <path d="M130 59 L146 75 Q135 82 130 66 Z" fill="#64748B" />
                  <path d="M130 59 L114 75 Q107 64 123 59 Z" fill="#64748B" />
                </g>
                <circle cx="130" cy="59" r="5" fill="#CBD5E1" />
              </g>
            )}
            {/* Lower Section */}
            {kind === "ventilator-louver-fan" ? (
              <g>
                <rect x="74" y="106" width="112" height="92" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.5" />
                {[114, 130, 146, 162, 178].map((y) => (
                  <rect
                    key={y}
                    x="78"
                    y={y}
                    width="104"
                    height={active ? "4" : "8"}
                    fill="#CBD5E1"
                    stroke="#64748B"
                    strokeWidth="1"
                    className="transition-all duration-500 motion-reduce:transition-none"
                  />
                ))}
              </g>
            ) : (
              <polygon
                points={active ? "74,106 186,106 196,192 64,192" : "74,106 186,106 186,198 74,198"}
                fill="#DBEAFE"
                fillOpacity="0.85"
                stroke="#475569"
                strokeWidth="4"
                className="transition-all duration-500 motion-reduce:transition-none"
              />
            )}
          </svg>
        )}

        {kind === "door" && (
          <svg viewBox="0 0 260 220" className="w-full h-full max-w-[230px]" aria-hidden="true">
            <path d="M70,14 L190,14 L190,206 L178,206 L178,26 L82,26 L82,206 L70,206 Z" fill="#5D4A38" />
            <polygon
              points={active ? "82,26 154,42 154,190 82,206" : "82,26 178,26 178,206 82,206"}
              fill="#785E47"
              stroke="#3B2E22"
              strokeWidth="2"
              className="transition-all duration-600 motion-reduce:transition-none"
            />
            <polygon
              points={active ? "92,38 144,50 144,178 92,190" : "92,38 168,38 168,190 92,190"}
              fill="#BAE6FD"
              fillOpacity="0.72"
              className="transition-all duration-600 motion-reduce:transition-none"
            />
            <circle cx={active ? "142" : "164"} cy="116" r="4" fill="#E23744" className="transition-all duration-600" />
          </svg>
        )}

        {kind.startsWith("feature-") && (
          <img
            src={model.mainImage}
            alt={model.name}
            className={`w-full h-full object-contain transition-transform duration-500 motion-reduce:transition-none ${
              active ? "scale-105" : "scale-100"
            }`}
          />
        )}
      </div>

      {/* Controls & Illustrative Label */}
      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-white/90 text-[#4A4A4A] border border-gray-200 shadow-xs">
          Illustrative mechanism preview
        </span>
        <div className="flex items-center gap-1.5">
          {kind === "tilt-and-turn" && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setTiltMode((m) => (m === "tilt" ? "turn" : "tilt"));
                setActive(true);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1F1F1F] text-white text-[10px] font-semibold hover:bg-[#E23744] transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              {tiltMode === "tilt" ? "Mode: Tilt" : "Mode: Turn"}
            </button>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActive((prev) => !prev);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-[#1F1F1F] border border-gray-200 text-[10px] font-semibold hover:border-[#E23744] hover:text-[#E23744] transition-colors shadow-xs"
            aria-label={active ? "Reset preview" : "Animate mechanism"}
          >
            {active ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{active ? "Reset" : "Animate"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
