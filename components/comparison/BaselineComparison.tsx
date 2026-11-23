"use client";

import React, { useState } from "react";
import {
  GitCompare,
  Upload,
  ArrowRight,
  ShieldCheck,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  FileCode,
} from "lucide-react";
import { useScanStore } from "@/lib/store/scanStore";
import { EmeraldButton } from "@/components/ui/EmeraldButton";
import { ScanResult, ComparisonResult, AccessibilityFinding } from "@/types/accessibility";

export default function BaselineComparison() {
  const { currentScan, baselineScan, saveBaseline } = useScanStore();
  const [importedBaseline, setImportedBaseline] = useState<ScanResult | null>(baselineScan);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        setImportedBaseline(json);
        saveBaseline(json);
      } catch {
        alert("Invalid scan JSON file.");
      }
    };
    reader.readAsText(file);
  };

  // Compute comparison if baseline and current are available
  let comparison: ComparisonResult | null = null;
  if (currentScan && importedBaseline) {
    const baselineRuleIds = new Set(importedBaseline.allFindings.map((f) => f.ruleId));
    const currentRuleIds = new Set(currentScan.allFindings.map((f) => f.ruleId));

    const newFindings = currentScan.allFindings.filter((f) => !baselineRuleIds.has(f.ruleId));
    const resolvedFindings = importedBaseline.allFindings.filter((f) => !currentRuleIds.has(f.ruleId));
    const persistentFindings = currentScan.allFindings.filter((f) => baselineRuleIds.has(f.ruleId));

    comparison = {
      baselineTimestamp: importedBaseline.timestamp,
      currentTimestamp: currentScan.timestamp,
      newFindings,
      resolvedFindings,
      persistentFindings,
      changedSeverityFindings: [],
      summary: {
        newCount: newFindings.length,
        resolvedCount: resolvedFindings.length,
        persistentCount: persistentFindings.length,
        netChange: newFindings.length - resolvedFindings.length,
      },
    };
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-semibold uppercase tracking-wider mb-2">
            <GitCompare className="w-3.5 h-3.5" />
            Feature Group V — Baseline Comparison Engine
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-editorial">
            Compare Against <span className="italic font-normal">Audit Baseline</span>
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
            Track accessibility regressions across CI builds and development releases. Import any historical audit JSON to calculate newly introduced vs resolved findings with zero database reliance.
          </p>
        </div>

        <div>
          <label className="cursor-pointer">
            <input
              type="file"
              accept=".json"
              onChange={handleFileUpload}
              className="hidden"
            />
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <Upload className="w-4 h-4 text-emerald-600" />
              Import Baseline JSON
            </span>
          </label>
        </div>
      </div>

      {/* Comparison Metrics */}
      {comparison ? (
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="p-5 rounded-3xl bg-emerald-500/10 border border-emerald-500/20">
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 block">
                Resolved Issues
              </span>
              <span className="text-3xl font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1 block">
                +{comparison.summary.resolvedCount}
              </span>
              <span className="text-[11px] text-emerald-700 dark:text-emerald-300">Violations fixed</span>
            </div>

            <div className="p-5 rounded-3xl bg-rose-500/10 border border-rose-500/20">
              <span className="text-xs font-semibold text-rose-600 dark:text-rose-400 block">
                New Regressions
              </span>
              <span className="text-3xl font-bold font-mono text-rose-600 dark:text-rose-400 mt-1 block">
                {comparison.summary.newCount}
              </span>
              <span className="text-[11px] text-rose-500">Newly introduced</span>
            </div>

            <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs font-semibold text-slate-500 block">
                Persistent Issues
              </span>
              <span className="text-3xl font-bold font-mono text-slate-900 dark:text-white mt-1 block">
                {comparison.summary.persistentCount}
              </span>
              <span className="text-[11px] text-slate-400">Unresolved from baseline</span>
            </div>

            <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs font-semibold text-slate-500 block">
                Net Compliance Delta
              </span>
              <span className="text-3xl font-bold font-mono text-slate-900 dark:text-white mt-1 block">
                {comparison.summary.netChange <= 0 ? "Improving ✅" : "Regressing ⚠️"}
              </span>
              <span className="text-[11px] text-slate-400">
                Delta: {comparison.summary.netChange}
              </span>
            </div>
          </div>

          {/* Breakdown List */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col gap-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Delta Findings Breakdown
            </h3>
            {comparison.resolvedFindings.length > 0 && (
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold text-emerald-600 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Fixed Since Baseline ({comparison.resolvedFindings.length})
                </span>
                {comparison.resolvedFindings.map((f) => (
                  <div key={f.id} className="p-3 bg-emerald-500/5 rounded-xl border border-emerald-500/20 text-xs text-slate-700 dark:text-slate-300 flex justify-between">
                    <span>{f.title}</span>
                    <span className="font-mono text-emerald-600 font-semibold">RESOLVED</span>
                  </div>
                ))}
              </div>
            )}

            {comparison.newFindings.length > 0 && (
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold text-rose-600 flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4" /> New Regressions ({comparison.newFindings.length})
                </span>
                {comparison.newFindings.map((f) => (
                  <div key={f.id} className="p-3 bg-rose-500/5 rounded-xl border border-rose-500/20 text-xs text-slate-700 dark:text-slate-300 flex justify-between">
                    <span>{f.title}</span>
                    <span className="font-mono text-rose-600 font-semibold">REGRESSION</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="p-12 text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl flex flex-col items-center gap-4">
          <GitCompare className="w-10 h-10 text-slate-400" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Set or Import a Baseline to Compare
          </h3>
          <p className="text-xs text-slate-500 max-w-md">
            Click &quot;Import Baseline JSON&quot; above to load an exported audit file, or run a new scan to establish the current session as the baseline.
          </p>
          {currentScan && (
            <EmeraldButton
              onClick={() => {
                saveBaseline(currentScan);
                setImportedBaseline(currentScan);
              }}
              size="sm"
            >
              Set Current Scan as Baseline
            </EmeraldButton>
          )}
        </div>
      )}
    </div>
  );
}
