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

const SNOWFLAKES = [
  { left: "4%", delay: "0s", dur: "11s", size: 13, opacity: 0.72 },
  { left: "11%", delay: "3.5s", dur: "14s", size: 10, opacity: 0.52 },
  { left: "19%", delay: "1.2s", dur: "12.5s", size: 15, opacity: 0.65 },
  { left: "26%", delay: "5.8s", dur: "15s", size: 11, opacity: 0.48 },
  { left: "34%", delay: "2.3s", dur: "11.5s", size: 14, opacity: 0.68 },
  { left: "42%", delay: "4.9s", dur: "13.5s", size: 9, opacity: 0.45 },
  { left: "49%", delay: "0.6s", dur: "12s", size: 12, opacity: 0.6 },
  { left: "57%", delay: "6.4s", dur: "14.5s", size: 15, opacity: 0.62 },
  { left: "64%", delay: "2.8s", dur: "12.8s", size: 10, opacity: 0.5 },
  { left: "72%", delay: "1.5s", dur: "11.2s", size: 13, opacity: 0.7 },
  { left: "79%", delay: "4.2s", dur: "15.2s", size: 11, opacity: 0.46 },
  { left: "86%", delay: "0.9s", dur: "13s", size: 16, opacity: 0.64 },
  { left: "92%", delay: "5.1s", dur: "12.2s", size: 10, opacity: 0.55 },
  { left: "97%", delay: "3.0s", dur: "14s", size: 12, opacity: 0.5 },
];

export function TetHeroSnowflakes() {
  return (
    <div
      aria-hidden="true"
      className="tet-snow-layer pointer-events-none absolute inset-0 overflow-hidden z-[2]"
    >
      {SNOWFLAKES.map((s, i) => (
        <span
          key={i}
          className="tet-snowflake"
          style={{
            left: s.left,
            fontSize: `${s.size}px`,
            opacity: s.opacity,
            animationDelay: s.delay,
            animationDuration: s.dur,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}

function BlossomFlower({
  cx,
  cy,
  r,
  fill,
  center,
}: {
  cx: number;
  cy: number;
  r: number;
  fill: string;
  center: string;
}) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      {[0, 72, 144, 216, 288].map((deg) => (
        <ellipse
          key={deg}
          cx="0"
          cy={-r * 0.78}
          rx={r * 0.5}
          ry={r * 0.72}
          fill={fill}
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r={r * 0.36} fill={center} />
    </g>
  );
}

/** Delicate minimalist peach (đào) or apricot (mai) blossom branch accent */
export function TetBlossomBranch({
  variant = "dao",
  className = "",
}: {
  variant?: "dao" | "mai";
  className?: string;
}) {
  const petal = variant === "dao" ? "#F9A8D4" : "#FDE047";
  const petalSoft = variant === "dao" ? "#FBCFE8" : "#FEF08A";
  const center = variant === "dao" ? "#BE123C" : "#B45309";
  const branch = variant === "dao" ? "#7C2D12" : "#78350F";

  return (
    <svg
      viewBox="0 0 180 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Main graceful branch */}
      <path
        d="M4 54 C42 48, 86 24, 174 14"
        stroke={branch}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeOpacity="0.8"
      />
      {/* Sub twigs */}
      <path
        d="M66 37 C78 24, 92 18, 108 16"
        stroke={branch}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.72"
      />
      <path
        d="M116 24 C128 32, 140 36, 154 38"
        stroke={branch}
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeOpacity="0.68"
      />
      {/* Blossoms */}
      <BlossomFlower cx={44} cy={44} r={7} fill={petal} center={center} />
      <BlossomFlower cx={78} cy={28} r={6} fill={petalSoft} center={center} />
      <BlossomFlower cx={106} cy={17} r={7.5} fill={petal} center={center} />
      <BlossomFlower cx={136} cy={32} r={5.5} fill={petalSoft} center={center} />
      <BlossomFlower cx={158} cy={16} r={6.5} fill={petal} center={center} />
      {/* Tiny buds */}
      <circle cx={24} cy={49} r={2.5} fill={petalSoft} />
      <circle cx={155} cy={38} r={2.2} fill={petal} />
    </svg>
  );
}

/** Tiny airy corner blossom for product cards — never covers equipment */
export function TetCardBlossom({ variant = "dao" }: { variant?: "dao" | "mai" }) {
  const petal = variant === "dao" ? "#F472B6" : "#FACC15";
  const center = variant === "dao" ? "#9F1239" : "#B45309";
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="pointer-events-none absolute top-2 right-2 w-5 h-5 opacity-75 drop-shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
    >
      <path
        d="M28 4 C22 8, 17 12, 13 18"
        stroke="#78350F"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <BlossomFlower cx={19} cy={12} r={4.6} fill={petal} center={center} />
      <circle cx={26} cy={6} r={1.8} fill={variant === "dao" ? "#FBCFE8" : "#FEF08A"} />
    </svg>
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
      <line x1="32" y1="0" x2="32" y2="20" stroke="#F59E0B" strokeWidth="2" />
      <rect x="21" y="18" width="22" height="5" rx="2" fill="#D97706" />
      <ellipse cx="32" cy="48" rx="22" ry="25" fill="#B91C1C" stroke="#F59E0B" strokeWidth="1.5" />
      <ellipse cx="32" cy="48" rx="12" ry="24.5" fill="none" stroke="#FCD34D" strokeOpacity="0.45" strokeWidth="1" />
      <ellipse cx="26" cy="40" rx="5" ry="9" fill="#EF4444" fillOpacity="0.55" />
      <rect x="28" y="44" width="8" height="8" rx="1" transform="rotate(45 32 48)" fill="#FCD34D" fillOpacity="0.9" />
      <rect x="22" y="71" width="20" height="5" rx="2" fill="#D97706" />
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
