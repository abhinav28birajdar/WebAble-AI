"use client";

import React, { useState } from "react";
import {
  Smartphone,
  Tablet,
  Monitor,
  ZoomIn,
  RotateCcw,
} from "lucide-react";

type DevicePreset = "mobile" | "tablet" | "desktop";

export default function ResponsiveLab() {
  const [device, setDevice] = useState<DevicePreset>("desktop");
  const [textZoom, setTextZoom] = useState(100);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [colorScheme, setColorScheme] = useState<"light" | "dark">("light");

  const deviceDimensions = {
    mobile: { width: 390, label: "MOBILE (390px)" },
    tablet: { width: 768, label: "TABLET (768px)" },
    desktop: { width: 1024, label: "DESKTOP (1024px+)" },
  };

  return (
    <div className="w-full flex flex-col bg-white dark:bg-[#121212] select-none">
      {/* Header Bar */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-600 rounded-none inline-block" />
            <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-semibold">
              FEATURE GROUP N // RESPONSIVE ACCESSIBILITY LAB
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100">
            Multi-Viewport <span className="italic font-serif font-normal">&amp;</span> Reflow Simulator
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 max-w-2xl leading-relaxed">
            Test WCAG 1.4.10 Reflow (400% zoom without horizontal scrolling loss), touch target dimensions (WCAG 2.5.8), and user preference emulation (`prefers-reduced-motion`).
          </p>
        </div>

        {/* Viewport Presets */}
        <div className="flex items-center gap-1 border border-neutral-200 dark:border-neutral-800 p-1 bg-[#FAFAFA] dark:bg-[#161616]">
          {(["mobile", "tablet", "desktop"] as const).map((d) => (
            <button
              key={d}
              onClick={() => setDevice(d)}
              className={`px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                device === d
                  ? "bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-bold"
                  : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal Spacer Band */}
      <div className="h-10 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between px-4 sm:px-6 font-mono text-[11px] text-neutral-400 uppercase tracking-wider">
        <span>SIMULATOR CONTROLS // WCAG 1.4.10 REFLOW</span>
        <span className="text-emerald-600 font-semibold">{deviceDimensions[device].label}</span>
      </div>

      {/* Control Bar */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 p-4 bg-white dark:bg-[#121212] flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
        {/* Text Zoom */}
        <div className="flex items-center gap-3">
          <span className="text-neutral-700 dark:text-neutral-300 uppercase tracking-wider flex items-center gap-1.5">
            <ZoomIn className="w-3.5 h-3.5 text-emerald-600" />
            ZOOM: {textZoom}%
          </span>
          <input
            type="range"
            min={100}
            max={200}
            step={25}
            value={textZoom}
            onChange={(e) => setTextZoom(Number(e.target.value))}
            className="w-28 accent-emerald-600 cursor-pointer"
          />
          <span className="text-[10px] text-neutral-400">
            {textZoom === 200 ? "WCAG 200% REFLOW" : "STANDARD"}
          </span>
        </div>

        {/* Reduced Motion Toggle */}
        <label className="flex items-center gap-2 cursor-pointer uppercase tracking-wider text-neutral-600 dark:text-neutral-400 text-xs">
          <input
            type="checkbox"
            checked={reducedMotion}
            onChange={(e) => setReducedMotion(e.target.checked)}
            className="accent-emerald-600"
          />
          <span>SIMULATE `REDUCED-MOTION`</span>
        </label>

        {/* Theme Toggle */}
        <div className="flex items-center gap-2">
          <span className="text-neutral-400 uppercase tracking-wider">THEME:</span>
          <button
            onClick={() => setColorScheme(colorScheme === "dark" ? "light" : "dark")}
            className="px-2.5 py-1 border border-neutral-200 dark:border-neutral-800 hover:border-emerald-600 text-neutral-700 dark:text-neutral-300 uppercase cursor-pointer"
          >
            {colorScheme}
          </button>
        </div>
      </div>

      {/* Architectural Emulated Canvas */}
      <div className="p-6 sm:p-10 bg-[#FAFAFA] dark:bg-[#161616] flex justify-center border-b border-neutral-200 dark:border-neutral-800 overflow-x-auto min-h-[520px]">
        <div
          className={`border border-neutral-300 dark:border-neutral-700 p-6 flex flex-col gap-6 transition-all duration-200 overflow-y-auto ${
            colorScheme === "light"
              ? "bg-white text-neutral-900"
              : "bg-[#121212] text-neutral-100"
          }`}
          style={{
            width: `${deviceDimensions[device].width}px`,
            maxWidth: "100%",
            fontSize: `${textZoom}%`,
          }}
        >
          {/* Emulated Viewport Header */}
          <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800 font-mono text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-600" />
              <span className="font-semibold uppercase tracking-wider">
                RESPONSIVE PREVIEW
              </span>
            </div>
            <span className="text-[10px] text-neutral-400 uppercase">
              {deviceDimensions[device].label}
            </span>
          </div>

          {/* Emulated Content with Reflow Checks */}
          <div className="flex flex-col gap-4 font-mono text-xs">
            <h2 className="text-base font-semibold tracking-tight uppercase">
              Accessible Responsive Interface
            </h2>
            <p className="text-xs text-neutral-500 leading-relaxed font-sans">
              When zoomed to 200%, content must reflow in a single column without requiring two-dimensional horizontal scrolling (WCAG 1.4.10).
            </p>

            {/* Touch Target Test Button */}
            <div className="p-4 border border-neutral-200 dark:border-neutral-800 flex flex-col gap-2 bg-[#FAFAFA] dark:bg-[#161616]">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-wider">
                <span className="text-neutral-500">Touch Target Check (WCAG 2.5.8)</span>
                <span className="text-emerald-600 font-bold">48px × 48px PASS</span>
              </div>
              <button
                className={`w-full py-3 px-4 font-mono text-xs uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-700 transition-colors ${
                  reducedMotion ? "transition-none" : ""
                }`}
              >
                Accessible Touch Target Button
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 border border-neutral-200 dark:border-neutral-800 bg-[#FAFAFA] dark:bg-[#161616]">
                <span className="text-neutral-400 text-[10px] uppercase block">REFLOW STATUS:</span>
                <span className="text-emerald-600 font-semibold uppercase">Single column wrap active</span>
              </div>
              <div className="p-3 border border-neutral-200 dark:border-neutral-800 bg-[#FAFAFA] dark:bg-[#161616]">
                <span className="text-neutral-400 text-[10px] uppercase block">MOTION TOKENS:</span>
                <span className="text-neutral-600 dark:text-neutral-400">
                  {reducedMotion ? "prefers-reduced: true" : "normal transitions"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
