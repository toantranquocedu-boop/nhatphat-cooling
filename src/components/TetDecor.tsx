import React from "react";
import type { Locale } from "@/types";

export function TetBanner({ locale }: { locale: Locale }) {
  return (
    <div className="tet-ribbon-bg text-amber-50 border-b border-amber-300/40 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-1.5 flex items-center justify-center gap-2 text-center text-[11px] sm:text-xs font-semibold tracking-wide">
        <span aria-hidden="true" className="text-amber-300 text-xs shrink-0">
          ✿
        </span>
        <span className="truncate sm:whitespace-normal">
          {locale === "en" ? (
            <>
              <strong className="text-amber-200">Happy Lunar New Year 2027</strong>
              <span className="mx-1.5 text-amber-300/70">•</span>
              Wishing Prosperity &amp; Success to All Partners
            </>
          ) : (
            <>
              <strong className="text-amber-200">Chúc Mừng Năm Mới — Xuân Đinh Mùi 2027</strong>
              <span className="hidden sm:inline mx-1.5 text-amber-300/70">•</span>
              <span className="hidden sm:inline">An Khang Thịnh Vượng — Khai Xuân Hồng Phát</span>
            </>
          )}
        </span>
        <span aria-hidden="true" className="text-amber-300 text-xs shrink-0">
          ✿
        </span>
      </div>
    </div>
  );
}

const PETALS = [
  { left: "6%", delay: "0s", dur: "11s", size: 9, color: "#FDE047" },
  { left: "16%", delay: "3.2s", dur: "13s", size: 8, color: "#FDA4AF" },
  { left: "28%", delay: "1.4s", dur: "12s", size: 10, color: "#FCD34D" },
  { left: "41%", delay: "5.5s", dur: "14s", size: 8, color: "#FDE047" },
  { left: "53%", delay: "2.1s", dur: "11.5s", size: 9, color: "#FCA5A5" },
  { left: "64%", delay: "4.6s", dur: "13.5s", size: 8, color: "#FDE047" },
  { left: "75%", delay: "0.8s", dur: "12.5s", size: 10, color: "#FDA4AF" },
  { left: "86%", delay: "3.9s", dur: "14s", size: 9, color: "#FCD34D" },
  { left: "93%", delay: "6.2s", dur: "12s", size: 7, color: "#FDE047" },
];

export function TetHeroPetals() {
  return (
    <div
      aria-hidden="true"
      className="tet-petals-layer pointer-events-none absolute inset-0 overflow-hidden"
    >
      {PETALS.map((p, i) => (
        <span
          key={i}
          className="tet-petal"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${Math.round(p.size * 1.25)}px`,
            background: p.color,
            animationDelay: p.delay,
            animationDuration: p.dur,
          }}
        />
      ))}
    </div>
  );
}

function LanternSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Hanging string */}
      <line x1="32" y1="0" x2="32" y2="20" stroke="#F59E0B" strokeWidth="2" />
      {/* Top cap */}
      <rect x="21" y="18" width="22" height="5" rx="2" fill="#D97706" />
      {/* Lantern body */}
      <ellipse cx="32" cy="48" rx="22" ry="25" fill="#B91C1C" stroke="#F59E0B" strokeWidth="1.5" />
      <ellipse cx="32" cy="48" rx="12" ry="24.5" fill="none" stroke="#FCD34D" strokeOpacity="0.45" strokeWidth="1" />
      {/* Subtle gold highlight */}
      <ellipse cx="26" cy="40" rx="5" ry="9" fill="#EF4444" fillOpacity="0.55" />
      {/* Gold center diamond */}
      <rect x="28" y="44" width="8" height="8" rx="1" transform="rotate(45 32 48)" fill="#FCD34D" fillOpacity="0.9" />
      {/* Bottom cap */}
      <rect x="22" y="71" width="20" height="5" rx="2" fill="#D97706" />
      {/* Tassel */}
      <line x1="32" y1="76" x2="32" y2="96" stroke="#F59E0B" strokeWidth="2" />
      <path d="M28 96L32 108L36 96" stroke="#FCD34D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TetLanterns() {
  return (
    <>
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute -top-1 left-5 z-10 origin-top tet-sway"
      >
        <LanternSvg className="w-11 h-20 opacity-90 drop-shadow-[0_6px_14px_rgba(245,158,11,0.35)]" />
      </div>
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute -top-1 right-5 z-10 origin-top tet-sway-delayed"
      >
        <LanternSvg className="w-11 h-20 opacity-90 drop-shadow-[0_6px_14px_rgba(245,158,11,0.35)]" />
      </div>
    </>
  );
}
