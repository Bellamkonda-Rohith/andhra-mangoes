"use client";

import React from "react";

interface MangoArtworkProps {
  id: string;
  colors: {
    primary: string;
    secondary: string;
    highlight: string;
    blush: string;
  };
  size?: number;
  className?: string;
  withPlatter?: boolean;
}

export function MangoArtwork({
  id,
  colors,
  size = 140,
  className = "",
  withPlatter = true,
}: MangoArtworkProps) {
  const gradId = `mango-grad-${id}`;
  const blushId = `mango-blush-${id}`;
  const platterId = `platter-grad-${id}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <radialGradient id={gradId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor={colors.highlight} />
          <stop offset="45%" stopColor={colors.primary} />
          <stop offset="100%" stopColor={colors.secondary} />
        </radialGradient>
        <radialGradient id={blushId} cx="75%" cy="25%" r="55%">
          <stop offset="0%" stopColor={colors.blush} stopOpacity="0.65" />
          <stop offset="100%" stopColor={colors.blush} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={platterId} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FAF6EE" />
          <stop offset="75%" stopColor="#EADBC8" />
          <stop offset="100%" stopColor="#C9A882" />
        </radialGradient>
        <filter id={`shadow-${id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#1C0A0E" floodOpacity="0.38" />
        </filter>
      </defs>

      {withPlatter && (
        <g filter={`url(#shadow-${id})`}>
          {/* Outer Ceramic/Terracotta Rim */}
          <circle cx="100" cy="100" r="90" fill={`url(#${platterId})`} />
          <circle cx="100" cy="100" r="82" stroke="#8C5A3C" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.45" />
          <circle cx="100" cy="100" r="74" fill="#F3E7D4" opacity="0.6" />
        </g>
      )}

      {/* Mango Leaf 1 */}
      <path
        d="M112 52 C136 28, 165 36, 158 58 C148 70, 125 66, 112 52 Z"
        fill="#2D6A4F"
      />
      <path d="M115 52 C132 45, 146 46, 154 54" stroke="#74C69D" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />

      {/* Mango Leaf 2 */}
      <path
        d="M104 48 C96 24, 124 14, 132 32 C128 46, 114 50, 104 48 Z"
        fill="#1B4332"
      />

      {/* Back Mango (sliced/paired) */}
      <g transform="translate(-14, 10) rotate(-18 100 105)" opacity="0.92">
        <path
          d="M95 52 C128 48, 146 78, 138 112 C130 144, 96 154, 74 138 C56 125, 62 94, 72 74 C78 60, 84 53, 95 52 Z"
          fill={colors.secondary}
        />
      </g>

      {/* Main Hero 3D-Shaded Mango */}
      <g filter={`url(#shadow-${id})`}>
        <path
          d="M104 52 C142 46, 162 84, 150 124 C138 160, 96 168, 72 146 C52 128, 60 92, 74 70 C82 58, 92 54, 104 52 Z"
          fill={`url(#${gradId})`}
        />
        <path
          d="M104 52 C142 46, 162 84, 150 124 C138 160, 96 168, 72 146 C52 128, 60 92, 74 70 C82 58, 92 54, 104 52 Z"
          fill={`url(#${blushId})`}
        />
        {/* Specular Gloss Highlight */}
        <ellipse
          cx="92"
          cy="86"
          rx="12"
          ry="24"
          transform="rotate(-22 92 86)"
          fill="#FFFFFF"
          opacity="0.28"
        />
        <circle cx="84" cy="72" r="4" fill="#FFFFFF" opacity="0.45" />
      </g>

      {/* Stem */}
      <path
        d="M105 53 C107 43, 113 38, 118 36"
        stroke="#4A2C1D"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}
