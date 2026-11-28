"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  Download,
  Printer,
  Copy,
  Check,
  ArrowRight,
} from "lucide-react";
import { useScanStore } from "@/lib/store/scanStore";
import {
  generateJsonReport,
  generateSarifReport,
  generateMarkdownReport,
} from "@/lib/reports/reportGenerator";

export default function ReportViewer() {
  const { currentScan } = useScanStore();
  const [copiedFormat, setCopiedFormat] = useState<string | null>(null);

  if (!currentScan) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-20 px-6 text-center bg-white dark:bg-[#121212] select-none border-b border-neutral-200 dark:border-neutral-800">
        <FileText className="w-10 h-10 text-neutral-400 mb-4" />
        <h2 className="font-mono text-base uppercase tracking-wider font-semibold text-neutral-900 dark:text-neutral-100">
          No Scan Report in Current Session
        </h2>
        <p className="text-xs text-neutral-500 max-w-md mt-2 mb-6 font-mono">
          Execute a scan on any public URL or test our interactive demo lab to generate machine-readable JSON, SARIF, and Markdown reports.
        </p>
        <Link
          href="/app/scan"
          className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs uppercase tracking-wider transition-colors"
        >
          GO TO URL SCANNER
        </Link>
      </div>
    );
  }

  const downloadFile = (content: string, filename: string, type: string) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopy = (content: string, format: string) => {
    navigator.clipboard.writeText(content);
    setCopiedFormat(format);
    setTimeout(() => setCopiedFormat(null), 2000);
  };

  const jsonReport = generateJsonReport(currentScan);
  const sarifReport = generateSarifReport(currentScan);
  const mdReport = generateMarkdownReport(currentScan);

  return (
    <div className="w-full flex flex-col bg-white dark:bg-[#121212] select-none">
      {/* Header Bar */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-600 rounded-none inline-block" />
            <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-semibold">
              FEATURE GROUP U // ACCESSIBILITY REPORTS ENGINE
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100">
            Export <span className="italic font-serif font-normal">&amp;</span> Compliance Reports
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 max-w-2xl leading-relaxed">
            Export audit results in standard formats: JSON, OASIS SARIF v2.1 (for GitHub Actions Code Scanning), and formatted Markdown.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => window.print()}
            className="px-4 py-2 border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-850 text-neutral-800 dark:text-neutral-200 font-mono text-xs uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>PRINT / PDF</span>
          </button>
        </div>
      </div>

      {/* Horizontal Spacer Band */}
      <div className="h-10 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center px-4 sm:px-6 font-mono text-[11px] text-neutral-400 uppercase tracking-wider">
        STANDARDIZED EXPORT MATRIX // 3 RECOGNIZED FORMATS
      </div>

      {/* 3-Column Export Formats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212]">
        {/* JSON */}
        <div className="p-6 flex flex-col justify-between gap-6 hover:bg-neutral-50/50 dark:hover:bg-neutral-850/50 transition-colors">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="font-semibold uppercase tracking-wider text-neutral-900 dark:text-white">
                RAW JSON DATASET
              </span>
              <span className="px-1.5 py-0.5 border border-neutral-200 dark:border-neutral-800 text-[10px] text-neutral-500">
                .json
              </span>
            </div>
            <p className="text-xs text-neutral-500 leading-relaxed font-sans">
              Full structured scan dataset including DOM selectors, bounding boxes, and AI repair candidates.
            </p>
          </div>

          <div className="flex items-center gap-2 pt-2 border-t border-neutral-200 dark:border-neutral-800">
            <button
              onClick={() => downloadFile(jsonReport, "webable-scan.json", "application/json")}
              className="flex-1 px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3 h-3" />
              <span>DOWNLOAD</span>
            </button>
            <button
              onClick={() => handleCopy(jsonReport, "json")}
              className="p-2 border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 text-neutral-600 dark:text-neutral-300 transition-colors cursor-pointer"
              title="Copy JSON"
            >
              {copiedFormat === "json" ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* SARIF */}
        <div className="p-6 flex flex-col justify-between gap-6 hover:bg-neutral-50/50 dark:hover:bg-neutral-850/50 transition-colors">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="font-semibold uppercase tracking-wider text-neutral-900 dark:text-white">
                SARIF v2.1.0
              </span>
              <span className="px-1.5 py-0.5 border border-neutral-200 dark:border-neutral-800 text-[10px] text-purple-600 font-semibold">
                GITHUB CI
              </span>
            </div>
            <p className="text-xs text-neutral-500 leading-relaxed font-sans">
              Industry standard OASIS SARIF format for direct upload to GitHub Security Code Scanning and PR checks.
            </p>
          </div>

          <div className="flex items-center gap-2 pt-2 border-t border-neutral-200 dark:border-neutral-800">
            <button
              onClick={() => downloadFile(sarifReport, "webable-report.sarif", "application/json")}
              className="flex-1 px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3 h-3" />
              <span>DOWNLOAD</span>
            </button>
            <button
              onClick={() => handleCopy(sarifReport, "sarif")}
              className="p-2 border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 text-neutral-600 dark:text-neutral-300 transition-colors cursor-pointer"
              title="Copy SARIF"
            >
              {copiedFormat === "sarif" ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Markdown */}
        <div className="p-6 flex flex-col justify-between gap-6 hover:bg-neutral-50/50 dark:hover:bg-neutral-850/50 transition-colors">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="font-semibold uppercase tracking-wider text-neutral-900 dark:text-white">
                MARKDOWN SUMMARY
              </span>
              <span className="px-1.5 py-0.5 border border-neutral-200 dark:border-neutral-800 text-[10px] text-neutral-500">
                .md
              </span>
            </div>
            <p className="text-xs text-neutral-500 leading-relaxed font-sans">
              Executive accessibility summary ready to paste into GitHub Pull Request descriptions or audit docs.
            </p>
          </div>

          <div className="flex items-center gap-2 pt-2 border-t border-neutral-200 dark:border-neutral-800">
            <button
              onClick={() => downloadFile(mdReport, "webable-audit.md", "text/markdown")}
              className="flex-1 px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3 h-3" />
              <span>DOWNLOAD</span>
            </button>
            <button
              onClick={() => handleCopy(mdReport, "md")}
              className="p-2 border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 text-neutral-600 dark:text-neutral-300 transition-colors cursor-pointer"
              title="Copy Markdown"
            >
              {copiedFormat === "md" ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Spacer Band */}
      <div className="h-10 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center px-4 sm:px-6 font-mono text-[11px] text-neutral-400 uppercase tracking-wider">
        REPORT PREVIEW BENCH // LIVE GENERATION
      </div>

      {/* Markdown Preview Viewer */}
      <div className="p-6 bg-white dark:bg-[#121212] border-b border-neutral-200 dark:border-neutral-800">
        <pre className="p-6 bg-[#161616] text-neutral-200 font-mono text-xs overflow-x-auto leading-relaxed border border-neutral-800 max-h-[460px]">
          {mdReport}
        </pre>
      </div>
    </div>
  );
}
