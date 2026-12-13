"use client";

import React from "react";

interface BrandMascotProps {
  size?: "sm" | "md" | "lg";
  showSub?: boolean;
}

export function BrandMascot({
  size = "md",
  showSub = false,
}: BrandMascotProps) {
  const width = size === "lg" ? 184 : size === "md" ? 140 : 48;
  const height = Math.round(width * (910 / 1010));

  return (
    <div className="flex flex-col items-center select-none">
      <div
        style={{ width: width * 0.9, height: height * 0.9 }}
        className="relative flex items-center justify-center"
      >
        <img
          src="/logo-misto-dark.png?v=23"
          alt="Misto der Betriebsarzt logosu"
          width={width}
          height={height}
          className="misto-logo-dark w-full h-full object-contain"
        />
        <img
          src="/logo-misto-light.png?v=23"
          alt="Misto der Betriebsarzt logosu"
          width={width}
          height={height}
          className="misto-logo-light w-full h-full object-contain"
        />
      </div>
      {showSub && (
        <div
          className="mt-2 text-[11px] tracking-wide uppercase"
          style={{ color: "var(--muted)" }}
        >
          İşyeri Hekimliği · Aralık 2026
        </div>
      )}
    </div>
  );
}
