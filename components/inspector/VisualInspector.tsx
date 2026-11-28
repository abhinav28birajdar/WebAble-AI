"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Eye,
  ZoomIn,
  ZoomOut,
  Target,
  Wrench,
  Layers,
  ArrowRight,
} from "lucide-react";
import { useScanStore } from "@/lib/store/scanStore";

export default function VisualInspector() {
  const { currentScan } = useScanStore();
  const [selectedBox, setSelectedBox] = useState<number>(0);
  const [zoomLevel, setZoomLevel] = useState(1);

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
        boundingBox: { x: 60, y: 120, width: 720, height: 240 },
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
        boundingBox: { x: 60, y: 390, width: 480, height: 28 },
        contrastRatio: 2.31,
        expectedContrast: 4.5,
        failureSummary: "Foreground #94a3b8 on background #ffffff fails 4.5:1 ratio requirement.",
      },
    },
  ];

  const activeFinding = findings[selectedBox] || findings[0];

  return (
    <div className="w-full flex flex-col bg-white dark:bg-[#121212] select-none">
      {/* Header Bar */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-600 rounded-none inline-block" />
            <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-semibold">
              FEATURE GROUP E // VISUAL COORDINATE OVERLAY
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100">
            Visual Accessibility <span className="italic font-serif font-normal">&amp;</span> Bounding Box Inspector
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 max-w-2xl leading-relaxed">
            Deterministic axe-core findings mapped directly over browser screenshot coordinates. Click highlighted elements to inspect contrast ratios and DOM selectors.
          </p>
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-2">
          <div className="flex items-center border border-neutral-200 dark:border-neutral-800 bg-[#FAFAFA] dark:bg-[#161616]">
            <button
              onClick={() => setZoomLevel((z) => Math.max(0.8, z - 0.1))}
              className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-300 transition-colors cursor-pointer"
              title="Zoom out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono text-xs px-2.5 text-neutral-700 dark:text-neutral-300 font-semibold">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              onClick={() => setZoomLevel((z) => Math.min(1.4, z + 0.1))}
              className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-300 transition-colors cursor-pointer"
              title="Zoom in"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Spacer Band */}
      <div className="h-10 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between px-4 sm:px-6">
        <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
          VIEWPORT EMULATION: 1440 × 900 // {findings.length} ELEMENTS PINNED
        </span>
        <span className="font-mono text-[11px] text-emerald-600 uppercase tracking-wider font-semibold">
          ACTIVE ELEMENT: {activeFinding.evidence.cssSelector}
        </span>
      </div>

      {/* Split Layout: 8-col Canvas, 4-col Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800">
        {/* Canvas Area (8 cols) */}
        <div className="lg:col-span-8 p-4 sm:p-6 bg-[#FAFAFA] dark:bg-[#161616] flex flex-col gap-4">
          <div className="border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#121212] overflow-hidden">
            {/* Window Top Bar */}
            <div className="h-8 px-4 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between font-mono text-[11px] text-neutral-400 bg-[#FAFAFA] dark:bg-[#161616]">
              <span className="uppercase tracking-wider">TARGET DOM CANVAS</span>
              <span className="text-emerald-600 font-semibold uppercase">COORDINATES SYNCHRONIZED</span>
            </div>

            {/* Simulated browser page screenshot with interactive bounding boxes */}
            <div
              className="relative p-6 bg-white dark:bg-[#121212] transition-transform duration-200 origin-top min-h-[480px]"
              style={{ transform: `scale(${zoomLevel})` }}
            >
              {/* Simulated Page Content */}
              <div className="flex flex-col gap-6 opacity-75 select-none font-mono text-xs">
                {/* Simulated Header */}
                <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 bg-neutral-900 dark:bg-white" />
                    <span className="font-bold text-neutral-900 dark:text-white uppercase">App Navbar</span>
                  </div>
                  <div className="flex items-center gap-4 text-neutral-500 uppercase text-[11px]">
                    <span>Docs</span>
                    <span>Pricing</span>
                    <button className="px-2 py-1 border border-neutral-300 text-neutral-400 text-[10px]">
                      Search
                    </button>
                  </div>
                </div>

                {/* Simulated Hero Graphic */}
                <div className="w-full h-40 bg-[#FAFAFA] dark:bg-[#161616] border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-neutral-400 text-[11px] uppercase tracking-wider">
                  [ Hero Banner Graphic - Missing Alt Text ]
                </div>

                {/* Simulated Text Block */}
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-bold text-neutral-900 dark:text-white uppercase text-xs">Customer Agreement</h3>
                  <p className="text-[11px] text-[#94a3b8]">
                    Subscription terms renewal notice with insufficient color contrast ratio (2.31:1 vs 4.5:1 required).
                  </p>
                </div>
              </div>

              {/* Bounding Box Highlights */}
              {findings.map((f, idx) => {
                const box = f.evidence.boundingBox;
                if (!box) return null;
                const isSelected = selectedBox === idx;
                return (
                  <button
                    key={f.id}
                    onClick={() => setSelectedBox(idx)}
                    className={`absolute border transition-all cursor-pointer flex items-start p-1 ${
                      isSelected
                        ? "border-emerald-600 bg-emerald-500/15 ring-2 ring-emerald-600"
                        : "border-red-500/80 bg-red-500/10 hover:border-red-600"
                    }`}
                    style={{
                      left: `${box.x / 1.6}px`,
                      top: `${box.y / 1.6}px`,
                      width: `${box.width / 1.6}px`,
                      height: `${box.height / 1.6}px`,
                    }}
                    title={`${f.title} (${f.impact})`}
                  >
                    <span className="font-mono text-[9px] font-bold uppercase tracking-wider bg-neutral-900 text-white px-1 py-0.2">
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Inspector Panel (4 cols) */}
        <div className="lg:col-span-4 flex flex-col bg-white dark:bg-[#121212]">
          <div className="h-10 px-4 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between font-mono text-xs uppercase tracking-wider text-neutral-500">
            <span>ELEMENT INSPECTION BENCH</span>
            <span className="text-emerald-600 font-semibold">{activeFinding.impact}</span>
          </div>

          <div className="p-6 flex flex-col gap-5 flex-1">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[10px] text-emerald-600 uppercase tracking-wider font-semibold">
                {activeFinding.category} // {activeFinding.wcagCriteria?.[0]}
              </span>
              <h3 className="font-mono text-sm uppercase tracking-wider font-semibold text-neutral-900 dark:text-white">
                {activeFinding.title}
              </h3>
            </div>

            <div className="flex flex-col gap-3 font-mono text-xs">
              <div className="p-3 bg-[#FAFAFA] dark:bg-[#161616] border border-neutral-200 dark:border-neutral-800 flex flex-col gap-1">
                <span className="text-[10px] text-neutral-400 uppercase tracking-wider">
                  CSS SELECTOR
                </span>
                <span className="text-neutral-900 dark:text-neutral-100 font-semibold">
                  {activeFinding.evidence.cssSelector}
                </span>
              </div>

              {activeFinding.evidence.contrastRatio && (
                <div className="p-3 bg-[#FAFAFA] dark:bg-[#161616] border border-neutral-200 dark:border-neutral-800 flex flex-col gap-1">
                  <span className="text-[10px] text-neutral-400 uppercase tracking-wider">
                    CONTRAST RATIO
                  </span>
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-red-600">
                      Measured: {activeFinding.evidence.contrastRatio}:1
                    </span>
                    <span className="text-neutral-500">
                      Required: {activeFinding.evidence.expectedContrast}:1
                    </span>
                  </div>
                </div>
              )}

              <div className="p-3 bg-[#FAFAFA] dark:bg-[#161616] border border-neutral-200 dark:border-neutral-800 flex flex-col gap-1">
                <span className="text-[10px] text-neutral-400 uppercase tracking-wider">
                  FAILURE EVIDENCE
                </span>
                <p className="text-neutral-600 dark:text-neutral-300 text-xs leading-relaxed font-sans">
                  {activeFinding.evidence.failureSummary}
                </p>
              </div>

              <div className="p-3 bg-[#FAFAFA] dark:bg-[#161616] border border-neutral-200 dark:border-neutral-800 flex flex-col gap-1">
                <span className="text-[10px] text-neutral-400 uppercase tracking-wider">
                  HTML CODE SNIPPET
                </span>
                <code className="text-[11px] text-neutral-800 dark:text-neutral-200 overflow-x-auto">
                  {activeFinding.evidence.htmlSnippet}
                </code>
              </div>
            </div>

            <div className="mt-auto pt-4 border-t border-neutral-200 dark:border-neutral-800">
              <Link
                href="/app/repair"
                className="w-full px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
              >
                <Wrench className="w-3.5 h-3.5" />
                <span>GENERATE AST REPAIR</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
