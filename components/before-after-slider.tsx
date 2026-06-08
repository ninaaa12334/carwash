"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/i18n";

export function BeforeAfterSlider() {
  const [position, setPosition] = useState(52);
  const { t } = useLanguage();

  return (
    <div className="glass-panel overflow-hidden rounded-md p-3">
      <div className="relative aspect-[16/10] overflow-hidden rounded-md">
        <img
          alt="Detailed luxury car after treatment"
          className="absolute inset-0 h-full w-full object-cover"
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=85"
        />
        <div className="absolute inset-0 overflow-hidden" style={{ width: `${position}%` }}>
          <img
            alt="Luxury car before detail"
            className="h-full w-full max-w-none object-cover grayscale"
            style={{ width: `${10000 / position}%` }}
            src="https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=1400&q=85"
          />
        </div>
        <div className="absolute inset-y-0 w-0.5 bg-white shadow-glow" style={{ left: `${position}%` }} />
        <span className="absolute left-4 top-4 rounded-md bg-night/70 px-3 py-1 text-xs font-bold text-white backdrop-blur">
          {t("before")}
        </span>
        <span className="absolute right-4 top-4 rounded-md bg-electric px-3 py-1 text-xs font-bold text-night">
          {t("after")}
        </span>
        <input
          aria-label="Before and after comparison"
          className="absolute inset-x-6 bottom-6 h-1 cursor-ew-resize appearance-none bg-white/40 accent-electric"
          max="82"
          min="18"
          type="range"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
        />
      </div>
    </div>
  );
}
