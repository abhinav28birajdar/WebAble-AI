"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Search,
  Wrench,
  X,
} from "lucide-react";
import { useScanStore } from "@/lib/store/scanStore";
import { AccessibilityFinding } from "@/types/accessibility";

export default function DashboardView() {
  const { currentScan } = useScanStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSeverity, setSelectedSeverity] = useState<string>("all");
  const [selectedFinding, setSelectedFinding] = useState<AccessibilityFinding | null>(null);

  const findings = currentScan?.allFindings || [];

  const filteredFindings = findings.filter((f) => {
    const matchesSearch =
      f.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.ruleId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.evidence.cssSelector.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeverity =
      selectedSeverity === "all" || f.impact.toLowerCase() === selectedSeverity.toLowerCase();
    return matchesSearch && matchesSeverity;
  });

  const criticalCount = findings.filter((f) => f.impact === "critical").length;
  const seriousCount = findings.filter((f) => f.impact === "serious").length;
  const moderateCount = findings.filter((f) => f.impact === "moderate").length;
  const minorCount = findings.filter((f) => f.impact === "minor").length;
  const metrics = [
    { label: "Total findings", count: findings.length },
    { label: "Critical", count: criticalCount },
    { label: "Serious", count: seriousCount },
    { label: "Moderate", count: moderateCount },
    { label: "Minor", count: minorCount },
    { label: "States explored", count: currentScan?.summary.statesExplored ?? 0 },
  ];

  return (
    <div className="site-width space-y-5 py-9 sm:py-14">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <div className="mb-4 grid size-11 place-items-center rounded-xl bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200">
            <LayoutDashboard size={24} aria-hidden="true" />
          </div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">Audit dashboard</h1>
          <p className="mt-3 break-all text-neutral-600 dark:text-neutral-400">
            {currentScan ? currentScan.targetUrl : "Review accessibility findings and browser evidence from your latest audit."}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/app/scan" className="product-button product-primary">Start an audit</Link>
          {currentScan && <Link href="/app/reports" className="product-button product-secondary">Export reports</Link>}
        </div>
      </header>

      {!currentScan ? (
        <section className="product-panel p-6 sm:p-8" aria-labelledby="empty-audit">
          <h2 id="empty-audit" className="text-xl font-semibold">No audit yet</h2>
          <p className="mt-2 text-neutral-600 dark:text-neutral-400">Run a scan or open the demo lab to explore an accessibility example.</p>
          <Link href="/demo" className="product-button product-secondary mt-4">Open demo lab</Link>
        </section>
      ) : (
        <>
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {metrics.map(({ label, count }) => (
              <div key={label} className="product-panel p-4">
                <dt className="text-sm text-neutral-600 dark:text-neutral-400">{label}</dt>
                <dd className="mt-2 text-2xl font-semibold tabular-nums">{count}</dd>
              </div>
            ))}
          </dl>
          <h2 className="pt-3 text-xl font-semibold">Findings</h2>
          {/* Search & Severity Filter Bar */}
          <div className="p-4 border-b border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white dark:bg-[#121212]">
            <div className="relative flex-1 max-w-md">
              <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-neutral-400" />
              <input
                type="text"
                aria-label="Search findings" placeholder="Search by rule, selector, or category"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-[#FAFAFA] dark:bg-[#161616] border border-neutral-200 dark:border-neutral-800 text-xs font-mono uppercase text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:border-emerald-600"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto">
              {["all", "critical", "serious", "moderate", "minor"].map((sev) => (
                <button
                  key={sev}
                  aria-pressed={selectedSeverity === sev} onClick={() => setSelectedSeverity(sev)}
                  className={`px-3 py-1.5 font-mono text-xs uppercase tracking-wider border transition-colors cursor-pointer ${
                    selectedSeverity === sev
                      ? "bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 border-neutral-900 dark:border-white font-semibold"
                      : "bg-white dark:bg-[#161616] text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-800 hover:border-emerald-600"
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>
          </div>

          {/* Tabular Findings Rows */}
          <div className="flex flex-col divide-y divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800">
            {filteredFindings.length === 0 ? (
              <div className="py-16 text-center font-mono text-xs uppercase tracking-wider text-neutral-400">
                {findings.length === 0 ? "No issues were detected by the automated checks." : "No findings match your filters."}
              </div>
            ) : (
              filteredFindings.map((f) => {
                const isCritical = f.impact === "critical";
                const isSerious = f.impact === "serious";
                return (
                  <div
                    key={f.id}
                    className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-neutral-50 dark:hover:bg-neutral-850 transition-colors group"
                  >
                    <div className="flex items-start gap-4 flex-1">
                      <span
                        className={`font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 border shrink-0 mt-0.5 ${
                          isCritical
                            ? "text-red-600 border-red-300 bg-red-50 dark:bg-red-950/20"
                            : isSerious
                            ? "text-amber-600 border-amber-300 bg-amber-50 dark:bg-amber-950/20"
                            : "text-neutral-600 border-neutral-300 bg-neutral-100 dark:bg-neutral-800"
                        }`}
                      >
                        {f.impact}
                      </span>

                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-mono text-xs uppercase tracking-wider font-semibold text-neutral-900 dark:text-white group-hover:text-emerald-600 transition-colors">
                            {f.title}
                          </h4>
                          <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider">
                            // {f.category}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-500 max-w-2xl leading-relaxed">
                          {f.description}
                        </p>
                        <div className="flex items-center gap-3 mt-1 font-mono text-[11px] text-neutral-400">
                          <span className="text-neutral-600 dark:text-neutral-300">
                            {f.evidence.cssSelector}
                          </span>
                          <span>•</span>
                          <span>{f.wcagCriteria?.[0]}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => setSelectedFinding(f)}
                        className="px-3 py-1.5 border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        EVIDENCE
                      </button>
                      <Link
                        href="/app/repair"
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs uppercase tracking-wider transition-colors flex items-center gap-1.5"
                      >
                        <Wrench className="w-3 h-3" />
                        <span>REPAIR</span>
                      </Link>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </>
      )}

      {/* Evidence Modal in Sharp 1px Bordered Window */}
      {selectedFinding && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#121212] border border-neutral-300 dark:border-neutral-700 max-w-2xl w-full shadow-2xl flex flex-col max-h-[90vh] overflow-y-auto">
            {/* Modal Header Bar */}
            <div className="h-10 px-4 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between font-mono text-xs uppercase tracking-wider text-neutral-500">
              <span>FINDING EVIDENCE // {selectedFinding.ruleId}</span>
              <button
                onClick={() => setSelectedFinding(null)} aria-label="Close finding evidence"
                className="hover:text-neutral-900 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[10px] text-emerald-600 uppercase tracking-wider font-semibold">
                  {selectedFinding.category} // {selectedFinding.wcagCriteria?.[0]}
                </span>
                <h3 className="font-mono text-sm uppercase tracking-wider font-semibold text-neutral-900 dark:text-white">
                  {selectedFinding.title}
                </h3>
                <p className="text-xs text-neutral-500 leading-relaxed">
                  {selectedFinding.description}
                </p>
              </div>

              <div className="p-3 bg-[#FAFAFA] dark:bg-[#161616] border border-neutral-200 dark:border-neutral-800 font-mono text-xs text-neutral-800 dark:text-neutral-200 overflow-x-auto">
                <div className="text-[10px] text-neutral-400 mb-1 uppercase tracking-wider">
                  // DOM OUTER HTML SNIPPET
                </div>
                <code>{selectedFinding.evidence.htmlSnippet}</code>
              </div>

              <div className="p-3 bg-[#FAFAFA] dark:bg-[#161616] border border-neutral-200 dark:border-neutral-800 font-mono text-xs flex flex-col gap-1 text-neutral-700 dark:text-neutral-300">
                <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold">
                  FAILURE SUMMARY
                </span>
                <span>
                  {selectedFinding.evidence.failureSummary ||
                    "Element failed deterministic axe-core compliance check."}
                </span>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-neutral-200 dark:border-neutral-800">
                <button
                  onClick={() => setSelectedFinding(null)} aria-label="Close finding evidence"
                  className="px-4 py-2 border border-neutral-200 dark:border-neutral-800 font-mono text-xs uppercase tracking-wider hover:bg-neutral-50 cursor-pointer"
                >
                  CLOSE
                </button>
                <Link
                  href="/app/repair"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs uppercase tracking-wider flex items-center gap-1.5"
                >
                  <Wrench className="w-3.5 h-3.5" />
                  <span>OPEN IN REPAIR STUDIO</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
