"use client";

import React, { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Zap,
  Layers,
  Sparkles,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  X,
} from "lucide-react";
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

  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState<ScanProgressUpdate | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [completedScan, setCompletedScan] = useState<ScanResult | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const handleStartScan = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError(null);
    setCompletedScan(null);
    setProgress(null);

    const validation = validateTargetUrl(url);
    if (!validation.isValid) {
      setError(validation.error || "Please enter a valid website URL.");
      return;
    }

    setIsScanning(true);
    const controller = new AbortController();
    abortControllerRef.current = controller;

    const config: ScanConfig = {
      url: validation.cleanUrl || url,
      mode,
      maxPages: 1,
      maxStates: mode === "quick" ? 1 : mode === "standard" ? 4 : 6,
      viewport: viewport === "desktop" ? "desktop" : viewport === "mobile" ? "mobile" : "tablet",
      wcagLevel,
      enableAi: true,
      enableScreenshots: true,
      enableKeyboardCheck: true,
      enableVisualAnalysis: true,
    };

    try {
      const result = await runAccessibilityScan(
        config,
        (update) => setProgress(update),
        controller.signal
      );
      saveScan(result);
      setCompletedScan(result);
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === "AbortError") {
        setError("Scan cancelled.");
      } else {
        setError(err instanceof Error ? err.message : "The scan API could not complete the run.");
      }
    } finally {
      abortControllerRef.current = null;
      setIsScanning(false);
    }
  };

  return (
    <div className="flex flex-col w-full bg-white dark:bg-[#121212] select-none">
      {/* Header Band */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 p-6 sm:p-10 flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-600 rounded-none inline-block" />
          <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-medium">
            MODE 01 // DETERMINISTIC URL ACCESSIBILITY SCANNER
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100">
          Scan Public Website Accessibility
        </h1>
        <p className="text-xs sm:text-sm text-neutral-500 max-w-2xl leading-relaxed">
          Enter an authorized public URL. Isolated Chromium runs axe-core against rendered content and the agent explores observed same-page tabs and disclosures. URL-only scans do not inspect source code or verify repairs.
        </p>
      </div>

      {/* Main Scan Input Block with Hairline Grid */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 p-6 sm:p-10 flex flex-col gap-6">
        <form onSubmit={handleStartScan} className="flex flex-col gap-3">
          <label htmlFor="scan-url" className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-semibold">
            TARGET ENDPOINT URL
          </label>
          <div className="flex flex-col sm:flex-row items-stretch border border-neutral-200 dark:border-neutral-800 divide-y sm:divide-y-0 sm:divide-x divide-neutral-200 dark:divide-neutral-800">
            <div className="relative flex-1 flex items-center bg-[#FAFAFA] dark:bg-[#161616]">
              <span className="pl-3.5 pr-2 font-mono text-xs text-neutral-400 select-none">
                URL //
              </span>
              <input
                id="scan-url"
                type="text"
                placeholder="https://example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                disabled={isScanning}
                className="w-full py-3 pr-4 bg-transparent font-mono text-xs text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={isScanning}
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-mono text-xs uppercase tracking-wider font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isScanning ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Scanning DOM...</span>
                </>
              ) : (
                <>
                  <Search className="w-3.5 h-3.5" />
                  <span>Start Scan</span>
                </>
              )}
            </button>
          </div>
        </form>

        {error && (
          <div className="p-4 border border-rose-500/40 bg-rose-500/5 font-mono text-xs text-rose-600 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Preset Depth Selector Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800">
        <button
          type="button"
          onClick={() => setMode("quick")}
          className={`p-6 text-left transition-colors flex flex-col gap-2 cursor-pointer ${
            mode === "quick" ? "bg-neutral-50 dark:bg-neutral-850" : "hover:bg-neutral-50/50"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-wider font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-500" /> QUICK SCAN
            </span>
            <span className="font-mono text-[10px] text-neutral-400">1 PAGE</span>
          </div>
          <p className="text-xs text-neutral-500">
            Single landing page audit with core axe-core rules and rapid execution.
          </p>
        </button>

        <button
          type="button"
          onClick={() => setMode("standard")}
          className={`p-6 text-left transition-colors flex flex-col gap-2 cursor-pointer ${
            mode === "standard" ? "bg-neutral-50 dark:bg-neutral-850" : "hover:bg-neutral-50/50"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-wider font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-emerald-600" /> STANDARD SCAN
            </span>
            <span className="font-mono text-[10px] text-emerald-600 font-bold">RECOMMENDED</span>
          </div>
          <p className="text-xs text-neutral-500">
            Multi-state exploration: navigation drawer, dialog traps, and keyboard checks.
          </p>
        </button>

        <button
          type="button"
          onClick={() => setMode("deep")}
          className={`p-6 text-left transition-colors flex flex-col gap-2 cursor-pointer ${
            mode === "deep" ? "bg-neutral-50 dark:bg-neutral-850" : "hover:bg-neutral-50/50"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-wider font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-purple-500" /> DEEP SCAN
            </span>
            <span className="font-mono text-[10px] text-neutral-400">FULL BOUNDED</span>
          </div>
          <p className="text-xs text-neutral-500">
            Bounded exploration of up to six observed same-page UI states.
          </p>
        </button>
      </div>

      {/* Viewport and Conformance Grid Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800">
        <div className="p-6 flex flex-col gap-2.5">
          <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-semibold">
            VIEWPORT EMULATION
          </span>
          <div className="flex items-center border border-neutral-200 dark:border-neutral-800 divide-x divide-neutral-200 dark:divide-neutral-800">
            <button
              type="button"
              onClick={() => setViewport("desktop")}
              className={`flex-1 py-2 text-center font-mono text-xs uppercase tracking-wider transition-colors ${
                viewport === "desktop" ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-bold" : "text-neutral-600 hover:bg-neutral-50"
              }`}
            >
              DESKTOP
            </button>
            <button
              type="button"
              onClick={() => setViewport("tablet")}
              className={`flex-1 py-2 text-center font-mono text-xs uppercase tracking-wider transition-colors ${
                viewport === "tablet" ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-bold" : "text-neutral-600 hover:bg-neutral-50"
              }`}
            >
              TABLET
            </button>
            <button
              type="button"
              onClick={() => setViewport("mobile")}
              className={`flex-1 py-2 text-center font-mono text-xs uppercase tracking-wider transition-colors ${
                viewport === "mobile" ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-bold" : "text-neutral-600 hover:bg-neutral-50"
              }`}
            >
              MOBILE
            </button>
          </div>
        </div>

        <div className="p-6 flex flex-col gap-2.5">
          <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-semibold">
            WCAG CONFORMANCE LEVEL
          </span>
          <div className="flex items-center border border-neutral-200 dark:border-neutral-800 divide-x divide-neutral-200 dark:divide-neutral-800">
            {(["A", "AA", "AAA"] as const).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setWcagLevel(level)}
                className={`flex-1 py-2 text-center font-mono text-xs uppercase tracking-wider transition-colors ${
                  wcagLevel === level ? "bg-emerald-600 text-white font-bold" : "text-neutral-600 hover:bg-neutral-50"
                }`}
              >
                LEVEL {level}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Active Scan Progress Section */}
      {isScanning && progress && (
        <div className="p-6 sm:p-10 border-b border-neutral-200 dark:border-neutral-800 flex flex-col gap-4 bg-[#FAFAFA] dark:bg-[#161616]">
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-wider">
            <span className="text-neutral-600 dark:text-neutral-300 flex items-center gap-2">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-emerald-600" />
              <span>{progress.message}</span>
            </span>
            <span className="text-emerald-600 font-bold">{progress.progressPercentage}%</span>
          </div>

          <button
            type="button"
            onClick={() => abortControllerRef.current?.abort()}
            className="self-start px-3 py-2 border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 font-mono text-xs uppercase tracking-wider flex items-center gap-2"
          >
            <X className="w-3.5 h-3.5" />
            Cancel run
          </button>

          <div className="w-full h-1 bg-neutral-200 dark:bg-neutral-800">
            <div
              className="h-full bg-emerald-600 transition-all duration-300"
              style={{ width: `${progress.progressPercentage}%` }}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 font-mono text-xs">
            <div>
              <span className="text-neutral-400 block text-[10px] uppercase">STAGE</span>
              <span className="font-semibold text-neutral-800 dark:text-neutral-200 uppercase">
                {progress.stage.replace(/_/g, " ")}
              </span>
            </div>
            <div>
              <span className="text-neutral-400 block text-[10px] uppercase">VIOLATIONS</span>
              <span className="font-semibold text-rose-600">{progress.findingsFound ?? 0}</span>
            </div>
            <div>
              <span className="text-neutral-400 block text-[10px] uppercase">UI STATES</span>
              <span className="font-semibold text-emerald-600">{progress.statesExplored ?? 0}</span>
            </div>
            <div>
              <span className="text-neutral-400 block text-[10px] uppercase">ENGINE</span>
              <span className="font-semibold text-neutral-800 dark:text-neutral-200">AXE-CORE 4.14.1</span>
            </div>
          </div>
        </div>
      )}

      {/* Completed Scan Summary */}
      {completedScan && (
        <div className="border-b border-neutral-200 dark:border-neutral-800 flex flex-col">
          <div className="p-6 sm:p-8 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <div className="flex flex-col">
                <span className="font-mono text-xs uppercase tracking-wider font-bold text-neutral-900 dark:text-neutral-100">
                  SCAN COMPLETED // {completedScan.targetUrl}
                </span>
                <span className="font-mono text-[11px] text-neutral-400">
                  DURATION: {completedScan.durationMs}MS • ENGINE: Chromium Playwright
                </span>
              </div>
            </div>
            <button
              onClick={() => router.push("/app/dashboard")}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs uppercase tracking-wider font-semibold transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>View Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800">
            <div className="p-6 flex flex-col gap-1">
              <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider">TOTAL VIOLATIONS</span>
              <span className="font-mono text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {completedScan.summary.totalViolations}
              </span>
            </div>
            <div className="p-6 flex flex-col gap-1">
              <span className="font-mono text-[10px] text-rose-500 uppercase tracking-wider">CRITICAL / SERIOUS</span>
              <span className="font-mono text-2xl font-bold text-rose-600">
                {completedScan.summary.criticalCount + completedScan.summary.seriousCount}
              </span>
            </div>
            <div className="p-6 flex flex-col gap-1">
              <span className="font-mono text-[10px] text-emerald-600 uppercase tracking-wider">STATES EXPLORED</span>
              <span className="font-mono text-2xl font-bold text-emerald-600">
                {completedScan.summary.statesExplored}
              </span>
            </div>
            <div className="p-6 flex flex-col gap-1">
              <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider">REPAIR CANDIDATES</span>
              <span className="font-mono text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {completedScan.allFindings.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
