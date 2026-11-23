"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Globe,
  Sliders,
  Play,
  ShieldCheck,
  AlertTriangle,
  Sparkles,
  Zap,
  Layers,
  Monitor,
  Smartphone,
  Tablet,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
  Search,
} from "lucide-react";
import { EmeraldButton } from "@/components/ui/EmeraldButton";
import { ScanConfig, ScanMode, ScanResult } from "@/types/accessibility";
import { runAccessibilityScan, ScanProgressUpdate, validateTargetUrl } from "@/lib/engine/scanner";
import { useScanStore } from "@/lib/store/scanStore";

export default function ScannerView() {
  const router = useRouter();
  const { saveScan } = useScanStore();

  const [url, setUrl] = useState("https://example.com");
  const [mode, setMode] = useState<ScanMode>("standard");
  const [viewport, setViewport] = useState<"desktop" | "mobile" | "tablet">("desktop");
  const [wcagLevel, setWcagLevel] = useState<"AA" | "A" | "AAA">("AA");
  const [enableAi, setEnableAi] = useState(true);
  const [enableScreenshots, setEnableScreenshots] = useState(true);
  const [enableKeyboardCheck, setEnableKeyboardCheck] = useState(true);

  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState<ScanProgressUpdate | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [completedScan, setCompletedScan] = useState<ScanResult | null>(null);

  const handleStartScan = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError(null);
    setCompletedScan(null);

    const validation = validateTargetUrl(url);
    if (!validation.isValid) {
      setError(validation.error || "Please enter a valid website URL.");
      return;
    }

    setIsScanning(true);

    const config: ScanConfig = {
      url: validation.cleanUrl || url,
      mode,
      maxPages: mode === "quick" ? 1 : mode === "standard" ? 3 : 10,
      maxStates: mode === "quick" ? 1 : mode === "standard" ? 4 : 12,
      viewport: viewport === "desktop" ? "desktop" : viewport === "mobile" ? "mobile" : "tablet",
      wcagLevel,
      enableAi,
      enableScreenshots,
      enableKeyboardCheck,
      enableVisualAnalysis: true,
    };

    try {
      const result = await runAccessibilityScan(config, (update) => {
        setProgress(update);
      });
      saveScan(result);
      setCompletedScan(result);
    } catch (err: any) {
      setError(err?.message || "An error occurred while executing the scan.");
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-semibold uppercase tracking-wider w-fit">
          <Globe className="w-3.5 h-3.5" />
          Mode 1 — Deterministic URL Scanner
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-editorial">
          Scan Public Website <span className="italic font-normal">Accessibility</span>
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl">
          Enter any public URL. WebAble AI navigates the target with Chromium, explores dynamic interactive states (modals, dropdowns, navigation drawers), and executes strict WCAG 2.2 A/AA axe-core checks.
        </p>
      </div>

      {/* Main Scan Input Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col gap-6">
        <form onSubmit={handleStartScan} className="flex flex-col gap-4">
          <label htmlFor="scan-url" className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Target Website URL
          </label>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Globe className="w-5 h-5" />
              </div>
              <input
                id="scan-url"
                type="text"
                placeholder="https://yourwebsite.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                disabled={isScanning}
                className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm font-mono text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              />
            </div>
            <EmeraldButton
              type="submit"
              size="lg"
              isLoading={isScanning}
              icon={<Search className="w-4 h-4" />}
              iconPosition="right"
              className="shrink-0"
            >
              {isScanning ? "Scanning DOM..." : "Start Accessibility Scan"}
            </EmeraldButton>
          </div>
        </form>

        {/* Error message */}
        {error && (
          <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs flex items-center gap-3">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Scan Preset Selection */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-col gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Scan Depth Preset
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Quick */}
            <button
              type="button"
              onClick={() => setMode("quick")}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col gap-1.5 ${
                mode === "quick"
                  ? "bg-emerald-500/10 border-emerald-500/40 dark:bg-emerald-950/40 shadow-xs"
                  : "bg-slate-50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800/60"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-amber-500" /> Quick Scan
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono">
                  1 Page
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Single landing page audit with core axe-core rules and instant results.
              </p>
            </button>

            {/* Standard */}
            <button
              type="button"
              onClick={() => setMode("standard")}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col gap-1.5 ${
                mode === "standard"
                  ? "bg-emerald-500/10 border-emerald-500/40 dark:bg-emerald-950/40 shadow-xs"
                  : "bg-slate-50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800/60"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-emerald-500" /> Standard Scan
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-mono font-semibold">
                  Recommended
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Interactive state exploration: modal triggers, menus, and keyboard checks.
              </p>
            </button>

            {/* Deep */}
            <button
              type="button"
              onClick={() => setMode("deep")}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col gap-1.5 ${
                mode === "deep"
                  ? "bg-emerald-500/10 border-emerald-500/40 dark:bg-emerald-950/40 shadow-xs"
                  : "bg-slate-50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800/60"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-purple-500" /> Deep AI Scan
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono">
                  Multi-State
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Full bounded discovery, responsive viewport matrices, and AI root cause synthesis.
              </p>
            </button>
          </div>
        </div>

        {/* Viewport and Advanced Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800/80">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Viewport Emulation
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setViewport("desktop")}
                className={`flex-1 py-2 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${
                  viewport === "desktop"
                    ? "bg-slate-900 text-white dark:bg-slate-800 border-slate-700"
                    : "bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800"
                }`}
              >
                <Monitor className="w-3.5 h-3.5" /> Desktop (1440px)
              </button>
              <button
                type="button"
                onClick={() => setViewport("tablet")}
                className={`flex-1 py-2 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${
                  viewport === "tablet"
                    ? "bg-slate-900 text-white dark:bg-slate-800 border-slate-700"
                    : "bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800"
                }`}
              >
                <Tablet className="w-3.5 h-3.5" /> Tablet (768px)
              </button>
              <button
                type="button"
                onClick={() => setViewport("mobile")}
                className={`flex-1 py-2 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${
                  viewport === "mobile"
                    ? "bg-slate-900 text-white dark:bg-slate-800 border-slate-700"
                    : "bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800"
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" /> Mobile (390px)
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Conformance Standard
            </span>
            <div className="flex items-center gap-2">
              {(["A", "AA", "AAA"] as const).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setWcagLevel(level)}
                  className={`flex-1 py-2 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${
                    wcagLevel === level
                      ? "bg-emerald-600 text-white border-emerald-600 font-bold"
                      : "bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800"
                  }`}
                >
                  WCAG 2.2 Level {level}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Progress Card during active scan */}
      {isScanning && progress && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col gap-5 animate-in fade-in duration-300">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <RefreshCw className="w-5 h-5 text-emerald-600 animate-spin" />
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Executing Automated Accessibility Scan
                </h3>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                  {progress.message}
                </span>
              </div>
            </div>
            <span className="text-sm font-mono font-bold text-emerald-600">
              {progress.progressPercentage}%
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-600 rounded-full transition-all duration-300"
              style={{ width: `${progress.progressPercentage}%` }}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs text-slate-600 dark:text-slate-400">
            <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl">
              <span className="block text-[11px] text-slate-400">Stage</span>
              <span className="font-semibold text-slate-900 dark:text-white uppercase text-[10px]">
                {progress.stage.replace(/_/g, " ")}
              </span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl">
              <span className="block text-[11px] text-slate-400">Violations</span>
              <span className="font-semibold text-rose-500 font-mono">
                {progress.findingsFound ?? 0}
              </span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl">
              <span className="block text-[11px] text-slate-400">UI States</span>
              <span className="font-semibold text-emerald-600 font-mono">
                {progress.statesExplored ?? 0}
              </span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl">
              <span className="block text-[11px] text-slate-400">Engine</span>
              <span className="font-semibold text-slate-900 dark:text-white font-mono text-[10px]">
                axe-core 4.10.2
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Completed Scan Summary View */}
      {completedScan && (
        <div className="bg-white dark:bg-slate-900 border border-emerald-500/40 rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col gap-6 animate-in slide-in-from-bottom-4 duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-600 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Scan Completed Successfully
                </h3>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                  {completedScan.targetUrl} • {completedScan.durationMs}ms
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <EmeraldButton
                href="/app/dashboard"
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="right"
              >
                View Full Dashboard
              </EmeraldButton>
            </div>
          </div>

          {/* Metric cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <span className="text-xs text-slate-500">Total Violations</span>
              <span className="block text-2xl font-bold font-mono text-slate-900 dark:text-white mt-1">
                {completedScan.summary.totalViolations}
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20">
              <span className="text-xs text-rose-600 dark:text-rose-400">Critical / Serious</span>
              <span className="block text-2xl font-bold font-mono text-rose-600 dark:text-rose-400 mt-1">
                {completedScan.summary.criticalCount + completedScan.summary.seriousCount}
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
              <span className="text-xs text-emerald-600 dark:text-emerald-400">Interactive States</span>
              <span className="block text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1">
                {completedScan.summary.statesExplored}
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/20">
              <span className="text-xs text-purple-600 dark:text-purple-400">Repair Candidates</span>
              <span className="block text-2xl font-bold font-mono text-purple-600 dark:text-purple-400 mt-1">
                {completedScan.allFindings.length}
              </span>
            </div>
          </div>

          {/* Quick links to modes */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <button
              onClick={() => router.push("/app/state-explorer")}
              className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500 text-left text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between"
            >
              <span>Explore Dynamic UI State Graph</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
            <button
              onClick={() => router.push("/app/repair")}
              className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500 text-left text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between"
            >
              <span>Open AI Source Repair Studio</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
            <button
              onClick={() => router.push("/app/reports")}
              className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500 text-left text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between"
            >
              <span>Download PDF / SARIF Report</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
