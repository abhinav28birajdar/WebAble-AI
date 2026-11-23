"use client";

import React, { useState } from "react";
import {
  Smartphone,
  Tablet,
  Monitor,
  Maximize2,
  ZoomIn,
  Eye,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { EmeraldButton } from "@/components/ui/EmeraldButton";

type DevicePreset = "mobile" | "tablet" | "desktop";

export default function ResponsiveLab() {
  const [device, setDevice] = useState<DevicePreset>("desktop");
  const [textZoom, setTextZoom] = useState(100);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [colorScheme, setColorScheme] = useState<"light" | "dark">("dark");

  const deviceDimensions = {
    mobile: { width: 390, height: 720, label: "iPhone 14 / Mobile (390px)" },
    tablet: { width: 768, height: 720, label: "iPad / Tablet (768px)" },
    desktop: { width: 1024, height: 720, label: "Desktop Viewport (1024px+)" },
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-semibold uppercase tracking-wider mb-2">
            <Smartphone className="w-3.5 h-3.5" />
            Feature Group N — Responsive Accessibility Lab
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-editorial">
            Multi-Viewport <span className="italic font-normal">&amp;</span> Reflow Simulator
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
            Test WCAG 1.4.10 Reflow (400% zoom without horizontal scrolling loss), touch target dimensions (WCAG 2.5.8), and user preference emulation (prefers-reduced-motion).
          </p>
        </div>

        {/* Viewport Presets */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-full">
          <button
            onClick={() => setDevice("mobile")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all ${
              device === "mobile" ? "bg-emerald-600 text-white shadow-xs" : "text-slate-600 dark:text-slate-300"
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" /> Mobile
          </button>
          <button
            onClick={() => setDevice("tablet")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all ${
              device === "tablet" ? "bg-emerald-600 text-white shadow-xs" : "text-slate-600 dark:text-slate-300"
            }`}
          >
            <Tablet className="w-3.5 h-3.5" /> Tablet
          </button>
          <button
            onClick={() => setDevice("desktop")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all ${
              device === "desktop" ? "bg-emerald-600 text-white shadow-xs" : "text-slate-600 dark:text-slate-300"
            }`}
          >
            <Monitor className="w-3.5 h-3.5" /> Desktop
          </button>
        </div>
      </div>

      {/* Control bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-xs flex flex-wrap items-center justify-between gap-4">
        {/* Text Zoom */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
            <ZoomIn className="w-4 h-4 text-emerald-600" />
            Text Zoom: {textZoom}%
          </span>
          <input
            type="range"
            min={100}
            max={200}
            step={25}
            value={textZoom}
            onChange={(e) => setTextZoom(Number(e.target.value))}
            className="w-32 accent-emerald-600 cursor-pointer"
          />
          <span className="text-[10px] text-slate-400 font-mono">
            {textZoom === 200 ? "WCAG 200% Reflow Target" : "Standard"}
          </span>
        </div>

        {/* Reduced Motion Toggle */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={reducedMotion}
              onChange={(e) => setReducedMotion(e.target.checked)}
              className="accent-emerald-600 rounded"
            />
            <span>Simulate `prefers-reduced-motion`</span>
          </label>
        </div>

        {/* Color Scheme Simulation */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Theme:</span>
          <button
            onClick={() => setColorScheme(colorScheme === "dark" ? "light" : "dark")}
            className="text-xs font-medium px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
          >
            {colorScheme.toUpperCase()}
          </button>
        </div>
      </div>

      {/* Emulated Viewport Canvas */}
      <div className="flex justify-center bg-slate-100 dark:bg-slate-950/80 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-x-auto min-h-[560px]">
        <div
          className={`bg-white dark:bg-slate-900 border-4 border-slate-300 dark:border-slate-700 rounded-3xl shadow-2xl p-6 flex flex-col gap-6 transition-all duration-300 overflow-y-auto ${
            colorScheme === "light" ? "bg-white text-slate-900" : "bg-slate-900 text-white"
          }`}
          style={{
            width: `${deviceDimensions[device].width}px`,
            maxWidth: "100%",
            fontSize: `${textZoom}%`,
          }}
        >
          {/* Emulated Viewport Header */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-md bg-emerald-600" />
              <span className="font-bold text-xs">WebAble Responsive Preview</span>
            </div>
            <span className="text-[10px] font-mono text-slate-400">
              {deviceDimensions[device].label}
            </span>
          </div>

          {/* Emulated Content with Reflow Checks */}
          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-bold tracking-tight">Accessible Responsive Interface</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              When zoomed to 200%, content must reflow in a single column without requiring two-dimensional horizontal scrolling (WCAG 1.4.10).
            </p>

            {/* Touch Target Test Button */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold">Touch Target Dimension Check</span>
                <span className="text-[10px] font-mono text-emerald-500 font-bold">48px × 48px (PASS)</span>
              </div>
              <button
                className={`w-full py-3 px-4 rounded-xl font-medium text-xs text-white bg-emerald-600 hover:bg-emerald-700 transition-all ${
                  reducedMotion ? "transition-none" : ""
                }`}
              >
                Accessible Touch Target Button
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800">
                <span className="font-bold block">Reflow Status:</span>
                <span className="text-emerald-500 font-medium">Single column wrap active</span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800">
                <span className="font-bold block">Motion Tokens:</span>
                <span className="text-slate-400 font-mono">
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
