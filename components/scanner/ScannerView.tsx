"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  ScanLine,
  Zap,
  Layers,
  Sparkles,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import { ScanConfig, ScanMode, ScanResult } from "@/types/accessibility";
import { runAccessibilityScan, ScanProgressUpdate, validateTargetUrl } from "@/lib/engine/scanner";
import { useScanStore } from "@/lib/store/scanStore";

const scanModes = [
  { value: "quick", title: "Quick", description: "Check the initial page state.", icon: Zap },
  { value: "standard", title: "Standard", description: "Check up to four states, including observed tabs and disclosures.", icon: Layers },
  { value: "deep", title: "Deep", description: "Check up to six states on the same page.", icon: Sparkles },
] as const;

export default function ScannerView() {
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
    <div className="bg-neutral-50 dark:bg-[#101412]">
      <div className="site-width py-9 sm:py-14">
        <header className="mb-7 max-w-2xl">
          <div className="mb-4 grid size-11 place-items-center rounded-xl bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200">
            <ScanLine size={24} aria-hidden="true" />
          </div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">Accessibility scanner</h1>
          <p className="mt-3 leading-relaxed text-neutral-600 dark:text-neutral-400">
            Audit a public page you’re authorized to test. WebAble runs axe-core in Chromium and can explore tabs and disclosures on the page.
          </p>
        </header>

        <form onSubmit={handleStartScan} className="product-panel grid gap-6 p-5 sm:p-7">
          <div>
            <label htmlFor="scan-url" className="block text-sm font-semibold">Website URL</label>
            <input
              id="scan-url"
              type="text"
              inputMode="url"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              placeholder="https://example.com"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              disabled={isScanning}
              className="mt-2 min-h-12 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 dark:border-neutral-700 dark:bg-neutral-900"
            />
          </div>

          <fieldset disabled={isScanning}>
            <legend className="mb-2 text-sm font-semibold">Scan depth</legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {scanModes.map(({ value, title, description, icon: Icon }) => (
                <label key={value} className="relative">
                  <input type="radio" className="peer sr-only" name="scan-depth" checked={mode === value} onChange={() => setMode(value)} />
                  <span className="block h-full cursor-pointer rounded-xl border border-neutral-300 p-4 peer-checked:border-emerald-700 peer-checked:bg-emerald-50 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-emerald-700 peer-disabled:cursor-default dark:border-neutral-700 dark:peer-checked:border-emerald-400 dark:peer-checked:bg-emerald-950/50 dark:peer-focus-visible:outline-emerald-300">
                    <span className="flex items-center gap-2 font-semibold"><Icon size={17} aria-hidden="true" /> {title}</span>
                    <span className="mt-2 block text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{description}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset disabled={isScanning} className="grid gap-4 sm:grid-cols-2">
            <legend className="sr-only">Audit settings</legend>
            <label className="text-sm font-semibold">
              Viewport
              <select value={viewport} onChange={(event) => setViewport(event.target.value as typeof viewport)} className="mt-2 block min-h-11 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3 dark:border-neutral-700 dark:bg-neutral-900">
                <option value="desktop">Desktop</option>
                <option value="tablet">Tablet</option>
                <option value="mobile">Mobile</option>
              </select>
            </label>
            <label className="text-sm font-semibold">
              WCAG target
              <select value={wcagLevel} onChange={(event) => setWcagLevel(event.target.value as typeof wcagLevel)} className="mt-2 block min-h-11 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3 dark:border-neutral-700 dark:bg-neutral-900">
                <option value="A">Level A</option>
                <option value="AA">Level AA</option>
                <option value="AAA">Level AAA</option>
              </select>
            </label>
          </fieldset>

          {error && (
            <p role="alert" className="flex items-start gap-2 rounded-lg bg-rose-50 p-3 text-sm text-rose-900 dark:bg-rose-950/60 dark:text-rose-200">
              <AlertTriangle size={18} className="shrink-0" aria-hidden="true" /> {error}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-4 dark:border-neutral-800">
            <p className="text-sm text-neutral-600 dark:text-neutral-400">Automated checks cover a subset of WCAG requirements.</p>
            <button type="submit" disabled={isScanning} className="product-button product-primary">
              {isScanning ? "Audit running" : "Start audit"}
            </button>
          </div>
        </form>

        {isScanning && (
          <section className="product-panel mt-5 grid gap-4 p-5 sm:p-7" aria-label="Audit progress">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p role="status" className="flex items-center gap-2 font-medium">
                <RefreshCw size={17} className="shrink-0 text-emerald-700 motion-safe:animate-spin dark:text-emerald-300" aria-hidden="true" />
                {progress?.message ?? "Connecting to the scan service…"}
              </p>
              <button type="button" onClick={() => abortControllerRef.current?.abort()} className="product-button product-secondary">Cancel audit</button>
            </div>
            <progress aria-label="Audit completion" max={100} value={progress?.progressPercentage} className="h-2 w-full accent-emerald-700" />
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {progress?.findingsFound ?? 0} findings · {progress?.statesExplored ?? 0} states explored
            </p>
          </section>
        )}

        {completedScan && (
          <section className="product-panel mt-5 grid gap-5 p-5 sm:p-7" aria-labelledby="scan-complete">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <div role="status">
                  <h2 id="scan-complete" className="flex items-center gap-2 text-xl font-semibold">
                    <CheckCircle2 size={20} className="text-emerald-700 dark:text-emerald-300" aria-hidden="true" /> Audit complete
                  </h2>
                </div>
                <p className="mt-1 break-all text-sm text-neutral-600 dark:text-neutral-400">{completedScan.targetUrl}</p>
              </div>
              <Link href="/app/dashboard" className="product-button product-primary">Open dashboard</Link>
            </div>
            <dl className="grid grid-cols-2 gap-4 border-t border-neutral-200 pt-4 sm:grid-cols-4 dark:border-neutral-800">
              {[
                { label: "Violations", value: completedScan.summary.totalViolations },
                { label: "Critical or serious", value: completedScan.summary.criticalCount + completedScan.summary.seriousCount },
                { label: "States explored", value: completedScan.summary.statesExplored },
                { label: "Duration", value: (completedScan.durationMs / 1000).toFixed(1) + " s" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-sm text-neutral-600 dark:text-neutral-400">{label}</dt>
                  <dd className="text-2xl font-semibold tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </div>
    </div>
  );
}
