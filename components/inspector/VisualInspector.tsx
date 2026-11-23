"use client";

import React, { useState } from "react";
import {
  Eye,
  Sliders,
  CheckCircle2,
  XCircle,
  Maximize2,
  ZoomIn,
  ZoomOut,
  Target,
  Sparkles,
  Layers,
  ArrowRight,
} from "lucide-react";
import { useScanStore } from "@/lib/store/scanStore";
import { EmeraldButton } from "@/components/ui/EmeraldButton";
import { getSeverityBadgeColor } from "@/lib/utils";

export default function VisualInspector() {
  const { currentScan } = useScanStore();
  const [selectedBox, setSelectedBox] = useState<number | null>(0);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [viewMode, setViewMode] = useState<"annotated" | "side_by_side">("annotated");

  const findings = currentScan?.allFindings || [
    {
      id: "box-1",
      title: "Button Missing Accessible Name",
      impact: "critical" as const,
      category: "Semantic HTML" as const,
      wcagCriteria: ["4.1.2 Name, Role, Value"],
      evidence: {
        cssSelector: "nav button.search-toggle",
        htmlSnippet: '<button class="p-2"><svg></svg></button>',
        boundingBox: { x: 740, y: 18, width: 38, height: 38 },
        failureSummary: "Interactive icon button lacks aria-label or accessible text.",
      },
    },
    {
      id: "box-2",
      title: "Informative Banner Missing Alt Text",
      impact: "critical" as const,
      category: "Images & Alt Text" as const,
      wcagCriteria: ["1.1.1 Non-text Content"],
      evidence: {
        cssSelector: "div.hero-banner img",
        htmlSnippet: '<img src="/hero.png" />',
        boundingBox: { x: 60, y: 120, width: 720, height: 260 },
        failureSummary: "Informational graphic lacks descriptive alt attribute.",
      },
    },
    {
      id: "box-3",
      title: "Insufficient Contrast Ratio (2.31:1)",
      impact: "serious" as const,
      category: "Visual & Contrast" as const,
      wcagCriteria: ["1.4.3 Contrast (Minimum)"],
      evidence: {
        cssSelector: "p.terms-disclaimer",
        htmlSnippet: '<p class="text-[#94a3b8]">Renewal terms apply</p>',
        boundingBox: { x: 60, y: 410, width: 480, height: 28 },
        contrastRatio: 2.31,
        expectedContrast: 4.5,
        failureSummary: "Foreground #94a3b8 on background #ffffff fails 4.5:1 ratio requirement.",
      },
    },
  ];

  const activeFinding = selectedBox !== null ? findings[selectedBox] : null;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-semibold uppercase tracking-wider mb-2">
            <Eye className="w-3.5 h-3.5" />
            Feature Group E — Visual Intelligence &amp; Screenshot Canvas
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-editorial">
            Visual Accessibility <span className="italic font-normal">&amp;</span> Bounding Box Inspector
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
            Interactive visual overlay pinning deterministic axe-core findings directly over browser screenshot coordinates. Click highlighted elements to inspect contrast ratios and DOM selectors.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-full">
            <button
              onClick={() => setZoomLevel((z) => Math.max(0.8, z - 0.1))}
              className="p-1.5 rounded-full hover:bg-white dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300"
              title="Zoom out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono font-semibold px-2">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              onClick={() => setZoomLevel((z) => Math.min(1.4, z + 0.1))}
              className="p-1.5 rounded-full hover:bg-white dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300"
              title="Zoom in"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Visual Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Screenshot Canvas (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-3">
          <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 overflow-hidden shadow-2xl relative">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 text-xs text-slate-400 font-mono">
              <span className="flex items-center gap-2">
                <Target className="w-4 h-4 text-emerald-500" />
                Emulated Viewport: 1440 × 900 (Desktop)
              </span>
              <span>{findings.length} Elements Overlayed</span>
            </div>

            {/* Simulated browser page screenshot with interactive bounding boxes */}
            <div
              className="relative mt-4 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden transition-transform duration-200 origin-top"
              style={{
                height: "520px",
                transform: `scale(${zoomLevel})`,
              }}
            >
              {/* Simulated Page Content */}
              <div className="p-8 flex flex-col gap-8 opacity-80 pointer-events-none select-none">
                {/* Simulated Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-emerald-600" />
                    <span className="font-bold text-sm text-white">App Header</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-400">Documentation</span>
                    <span className="text-xs text-slate-400">Pricing</span>
                    <div className="w-8 h-8 rounded-lg bg-slate-800" />
                  </div>
                </div>

                {/* Simulated Hero Graphic */}
                <div className="w-full h-48 bg-gradient-to-r from-emerald-950/40 via-slate-800/60 to-purple-950/40 rounded-xl border border-slate-800 flex items-center justify-center">
                  <span className="text-xs text-slate-400 font-mono">
                    Hero Illustration Banner (Missing Alt Text)
                  </span>
                </div>

                {/* Simulated Text Block */}
                <div className="flex flex-col gap-2">
                  <h3 className="text-base font-bold text-white">Customer Agreement</h3>
                  <p className="text-xs text-[#94a3b8]">
                    Subscription terms renewal notice with insufficient color contrast ratio.
                  </p>
                </div>
              </div>

              {/* Interactive SVG Bounding Boxes Overlay */}
              <svg className="absolute inset-0 w-full h-full pointer-events-auto">
                {findings.map((f, idx) => {
                  const b = f.evidence.boundingBox;
                  if (!b) return null;
                  const isSelected = selectedBox === idx;
                  return (
                    <g
                      key={f.id}
                      onClick={() => setSelectedBox(idx)}
                      className="cursor-pointer group"
                    >
                      {/* Bounding box rect */}
                      <rect
                        x={b.x}
                        y={b.y}
                        width={b.width}
                        height={b.height}
                        rx={6}
                        className={`transition-all duration-200 ${
                          isSelected
                            ? "fill-rose-500/20 stroke-rose-500 stroke-2"
                            : "fill-rose-500/10 stroke-rose-400/70 stroke-[1.5] hover:stroke-rose-400 hover:fill-rose-500/20"
                        }`}
                      />
                      {/* Violation Tag */}
                      <rect
                        x={b.x}
                        y={Math.max(4, b.y - 20)}
                        width={84}
                        height={18}
                        rx={4}
                        className={isSelected ? "fill-rose-600" : "fill-slate-800"}
                      />
                      <text
                        x={b.x + 6}
                        y={Math.max(16, b.y - 7)}
                        className="fill-white text-[10px] font-mono font-bold"
                      >
                        Violation #{idx + 1}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>

        {/* Selected Element Inspector Panel (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs flex flex-col gap-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Element Evidence Inspector
              </span>
              {activeFinding && (
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-600 border border-rose-500/20">
                  {activeFinding.impact}
                </span>
              )}
            </div>

            {activeFinding ? (
              <div className="flex flex-col gap-4 text-xs">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {activeFinding.title}
                  </h4>
                  <span className="text-slate-500 font-mono mt-0.5 block truncate">
                    {activeFinding.wcagCriteria?.[0]}
                  </span>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col gap-1.5">
                  <span className="text-[11px] font-semibold text-slate-400">CSS Selector</span>
                  <code className="font-mono text-emerald-600 break-all">
                    {activeFinding.evidence.cssSelector}
                  </code>
                </div>

                {activeFinding.evidence.contrastRatio && (
                  <div className="p-3.5 bg-amber-500/10 rounded-2xl border border-amber-500/30 flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 block">
                        Measured Contrast
                      </span>
                      <span className="font-mono font-bold text-sm text-slate-900 dark:text-white">
                        {activeFinding.evidence.contrastRatio}:1
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] text-slate-400 block">Required AA</span>
                      <span className="font-mono font-bold text-sm text-emerald-600">
                        {activeFinding.evidence.expectedContrast || 4.5}:1
                      </span>
                    </div>
                  </div>
                )}

                <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col gap-1">
                  <span className="text-[11px] font-semibold text-slate-400">Bounding Box Coordinates</span>
                  <span className="font-mono text-slate-700 dark:text-slate-300">
                    X: {activeFinding.evidence.boundingBox?.x}px, Y: {activeFinding.evidence.boundingBox?.y}px • W: {activeFinding.evidence.boundingBox?.width}px, H: {activeFinding.evidence.boundingBox?.height}px
                  </span>
                </div>

                <div className="pt-2">
                  <EmeraldButton href="/app/repair" className="w-full justify-center">
                    Repair In Source Studio
                  </EmeraldButton>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-xs text-slate-400">
                Click any highlighted bounding box on the screenshot to inspect coordinates and evidence.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
