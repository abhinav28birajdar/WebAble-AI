"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  ShieldAlert,
  ShieldCheck,
  Search,
  Filter,
  ArrowRight,
  ExternalLink,
  Layers,
  Sparkles,
  Download,
  AlertTriangle,
  Wrench,
  CheckCircle2,
} from "lucide-react";
import { useScanStore } from "@/lib/store/scanStore";
import { EmeraldButton } from "@/components/ui/EmeraldButton";
import { getSeverityBadgeColor } from "@/lib/utils";
import { AccessibilityFinding, SeverityLevel } from "@/types/accessibility";

export default function DashboardView() {
  const { currentScan, updateFinding } = useScanStore();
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
  const repairedCount = findings.filter((f) => f.remediationStatus === "repaired").length;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-semibold uppercase tracking-wider mb-2">
            <LayoutDashboard className="w-3.5 h-3.5" />
            Feature Group K — Analytics &amp; Findings Explorer
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-editorial">
            Accessibility Compliance <span className="italic font-normal">Dashboard</span>
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
            {currentScan
              ? `Inspection summary for ${currentScan.targetUrl} • Scanned ${currentScan.timestamp.slice(0, 10)}`
              : "Live results will populate here following a scan. Showing benchmark detection data."}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <EmeraldButton href="/app/scan" variant="outline" size="sm">
            Run New Scan
          </EmeraldButton>
          <EmeraldButton href="/app/reports" size="sm" icon={<Download className="w-4 h-4" />}>
            Export Report
          </EmeraldButton>
        </div>
      </div>

      {/* Top Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col gap-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Total Issues
          </span>
          <span className="text-2xl font-bold font-mono text-slate-900 dark:text-white">
            {findings.length}
          </span>
          <span className="text-[10px] text-slate-400">100% Deterministic</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-rose-500/30 bg-rose-500/5 shadow-xs flex flex-col gap-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
            Critical
          </span>
          <span className="text-2xl font-bold font-mono text-rose-600 dark:text-rose-400">
            {criticalCount}
          </span>
          <span className="text-[10px] text-rose-500/80">Blocks User Flow</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-amber-500/30 bg-amber-500/5 shadow-xs flex flex-col gap-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Serious
          </span>
          <span className="text-2xl font-bold font-mono text-amber-600 dark:text-amber-400">
            {seriousCount}
          </span>
          <span className="text-[10px] text-amber-500/80">WCAG AA Failure</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col gap-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Moderate
          </span>
          <span className="text-2xl font-bold font-mono text-slate-900 dark:text-white">
            {moderateCount}
          </span>
          <span className="text-[10px] text-slate-400">Degraded UX</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-emerald-500/30 bg-emerald-500/5 shadow-xs flex flex-col gap-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Repairs Applied
          </span>
          <span className="text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400">
            {repairedCount}
          </span>
          <span className="text-[10px] text-emerald-600/80">Verified In Sandbox</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-purple-500/30 bg-purple-500/5 shadow-xs flex flex-col gap-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-purple-600 dark:text-purple-400">
            States Explored
          </span>
          <span className="text-2xl font-bold font-mono text-purple-600 dark:text-purple-400">
            {currentScan?.summary?.statesExplored || 4}
          </span>
          <span className="text-[10px] text-purple-500/80">Dynamic Transitions</span>
        </div>
      </div>

      {/* Main Filter & Findings Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col gap-6">
        {/* Search & Filter Toolbar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Filter by rule, element, selector, or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-mono text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {["all", "critical", "serious", "moderate", "minor"].map((sev) => (
              <button
                key={sev}
                onClick={() => setSelectedSeverity(sev)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium uppercase tracking-wider transition-all cursor-pointer ${
                  selectedSeverity === sev
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900"
                }`}
              >
                {sev}
              </button>
            ))}
          </div>
        </div>

        {/* Findings List */}
        <div className="flex flex-col divide-y divide-slate-100 dark:divide-slate-800/80">
          {filteredFindings.length === 0 ? (
            <div className="py-16 text-center text-xs text-slate-400">
              No accessibility findings match your current search criteria.
            </div>
          ) : (
            filteredFindings.map((f, idx) => {
              const badge = getSeverityBadgeColor(f.impact);
              return (
                <div
                  key={f.id}
                  className="py-4.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/50 dark:hover:bg-slate-850/40 px-2 rounded-xl transition-colors"
                >
                  <div className="flex items-start gap-3.5 flex-1">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase border shrink-0 mt-0.5 ${badge.bg} ${badge.text} ${badge.border}`}
                    >
                      {f.impact}
                    </span>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                          {f.title}
                        </h4>
                        <span className="text-[11px] font-mono text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.2 rounded-md">
                          {f.category}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-2xl">
                        {f.description}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <code className="text-[10px] font-mono text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                          {f.evidence.cssSelector}
                        </code>
                        <span className="text-[11px] text-slate-400 font-mono">
                          {f.wcagCriteria?.[0]}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => setSelectedFinding(f)}
                      className="px-3 py-1.5 rounded-full text-xs font-medium border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors"
                    >
                      Inspect Evidence
                    </button>
                    <EmeraldButton
                      href="/app/repair"
                      size="sm"
                      icon={<Wrench className="w-3.5 h-3.5" />}
                      iconPosition="left"
                    >
                      Self-Repair
                    </EmeraldButton>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Evidence Modal Dialog */}
      {selectedFinding && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col gap-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Axe-Core Rule Finding Evidence
              </span>
              <button
                onClick={() => setSelectedFinding(null)}
                className="text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                ✕ Close
              </button>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {selectedFinding.title}
              </h3>
              <p className="text-xs text-slate-500">{selectedFinding.description}</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 text-slate-200 font-mono text-xs overflow-x-auto border border-slate-800">
              <div className="text-[10px] text-slate-500 mb-1">// Target HTML snippet</div>
              {selectedFinding.evidence.htmlSnippet}
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 text-xs text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 flex flex-col gap-1.5">
              <span className="font-semibold text-slate-900 dark:text-white">
                Failure Summary:
              </span>
              <span>{selectedFinding.evidence.failureSummary || "Element fails deterministic criteria."}</span>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <EmeraldButton
                href="/app/repair"
                icon={<Wrench className="w-4 h-4" />}
                iconPosition="left"
              >
                Open in Repair Studio
              </EmeraldButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
