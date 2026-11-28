"use client";

import React, { useState } from "react";
import {
  GitCompare,
  Upload,
  CheckCircle2,
  ShieldAlert,
} from "lucide-react";
import { useScanStore } from "@/lib/store/scanStore";
import { ScanResult, ComparisonResult } from "@/types/accessibility";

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
    <div className="w-full flex flex-col bg-white dark:bg-[#121212] select-none">
      {/* Header Bar */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-600 rounded-none inline-block" />
            <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-semibold">
              FEATURE GROUP V // BASELINE REGRESSION COMPARISON
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100">
            Compare Against <span className="italic font-serif font-normal">Audit Baseline</span>
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 max-w-2xl leading-relaxed">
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
            <span className="px-4 py-2 border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-850 text-neutral-800 dark:text-neutral-200 font-mono text-xs uppercase tracking-wider transition-colors flex items-center gap-2">
              <Upload className="w-3.5 h-3.5 text-emerald-600" />
              <span>IMPORT BASELINE JSON</span>
            </span>
          </label>
        </div>
      </div>

      {/* Comparison Metrics */}
      {comparison ? (
        <div className="flex flex-col">
          {/* Horizontal Spacer Band */}
          <div className="h-10 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center px-4 sm:px-6 font-mono text-[11px] text-neutral-400 uppercase tracking-wider">
            DELTA METRICS // BASELINE: {comparison.baselineTimestamp.slice(0, 10)} ➔ CURRENT: {comparison.currentTimestamp.slice(0, 10)}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212]">
            <div className="p-6 flex flex-col gap-1">
              <span className="font-mono text-[10px] text-emerald-600 uppercase tracking-wider font-semibold">
                RESOLVED ISSUES
              </span>
              <span className="font-mono text-3xl font-bold text-emerald-600">
                +{comparison.summary.resolvedCount}
              </span>
              <span className="font-mono text-[10px] text-neutral-400">VIOLATIONS FIXED</span>
            </div>

            <div className="p-6 flex flex-col gap-1">
              <span className="font-mono text-[10px] text-red-600 uppercase tracking-wider font-semibold">
                NEW REGRESSIONS
              </span>
              <span className="font-mono text-3xl font-bold text-red-600">
                {comparison.summary.newCount}
              </span>
              <span className="font-mono text-[10px] text-neutral-400">NEWLY INTRODUCED</span>
            </div>

            <div className="p-6 flex flex-col gap-1">
              <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-wider font-semibold">
                PERSISTENT ISSUES
              </span>
              <span className="font-mono text-3xl font-bold text-neutral-900 dark:text-neutral-100">
                {comparison.summary.persistentCount}
              </span>
              <span className="font-mono text-[10px] text-neutral-400">UNRESOLVED FROM BASELINE</span>
            </div>

            <div className="p-6 flex flex-col gap-1">
              <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-wider font-semibold">
                NET COMPLIANCE DELTA
              </span>
              <span className="font-mono text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {comparison.summary.netChange <= 0 ? "IMPROVING ✔" : "REGRESSING ⚠"}
              </span>
              <span className="font-mono text-[10px] text-neutral-400">
                DELTA: {comparison.summary.netChange}
              </span>
            </div>
          </div>

          {/* Breakdown List */}
          <div className="p-6 border-b border-neutral-200 dark:border-neutral-800 flex flex-col gap-4 bg-white dark:bg-[#121212]">
            <h3 className="font-mono text-xs uppercase tracking-wider font-semibold text-neutral-900 dark:text-white">
              DELTA FINDINGS BREAKDOWN
            </h3>

            {comparison.resolvedFindings.length > 0 && (
              <div className="flex flex-col divide-y divide-neutral-200 dark:divide-neutral-800 border border-neutral-200 dark:border-neutral-800">
                <div className="h-8 px-4 bg-[#FAFAFA] dark:bg-[#161616] flex items-center font-mono text-[10px] text-emerald-600 font-semibold uppercase tracking-wider">
                  FIXED SINCE BASELINE ({comparison.resolvedFindings.length})
                </div>
                {comparison.resolvedFindings.map((f) => (
                  <div key={f.id} className="p-3 text-xs flex justify-between items-center hover:bg-neutral-50 dark:hover:bg-neutral-850">
                    <span className="font-mono text-neutral-800 dark:text-neutral-200">{f.title}</span>
                    <span className="font-mono text-[10px] font-semibold text-emerald-600 uppercase border border-emerald-300 px-2 py-0.5">
                      RESOLVED
                    </span>
                  </div>
                ))}
              </div>
            )}

            {comparison.newFindings.length > 0 && (
              <div className="flex flex-col divide-y divide-neutral-200 dark:divide-neutral-800 border border-neutral-200 dark:border-neutral-800">
                <div className="h-8 px-4 bg-[#FAFAFA] dark:bg-[#161616] flex items-center font-mono text-[10px] text-red-600 font-semibold uppercase tracking-wider">
                  NEW REGRESSIONS ({comparison.newFindings.length})
                </div>
                {comparison.newFindings.map((f) => (
                  <div key={f.id} className="p-3 text-xs flex justify-between items-center hover:bg-neutral-50 dark:hover:bg-neutral-850">
                    <span className="font-mono text-neutral-800 dark:text-neutral-200">{f.title}</span>
                    <span className="font-mono text-[10px] font-semibold text-red-600 uppercase border border-red-300 px-2 py-0.5">
                      REGRESSION
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="p-16 text-center flex flex-col items-center justify-center gap-4 bg-white dark:bg-[#121212] border-b border-neutral-200 dark:border-neutral-800">
          <GitCompare className="w-10 h-10 text-neutral-400" />
          <h3 className="font-mono text-base uppercase tracking-wider font-semibold text-neutral-900 dark:text-white">
            Set or Import a Baseline to Compare
          </h3>
          <p className="text-xs text-neutral-500 max-w-md font-mono">
            Click &quot;IMPORT BASELINE JSON&quot; above to load an exported audit file, or establish the current session as the baseline.
          </p>
          {currentScan && (
            <button
              onClick={() => {
                saveBaseline(currentScan);
                setImportedBaseline(currentScan);
              }}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              SET CURRENT SCAN AS BASELINE
            </button>
          )}
        </div>
      )}
    </div>
  );
}
