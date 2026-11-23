"use client";

import React, { useState } from "react";
import {
  FileText,
  Download,
  Printer,
  Copy,
  Check,
  ShieldCheck,
  Globe,
  Layers,
  Code,
} from "lucide-react";
import { useScanStore } from "@/lib/store/scanStore";
import { EmeraldButton } from "@/components/ui/EmeraldButton";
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
      <div className="w-full max-w-4xl mx-auto px-4 py-16 text-center flex flex-col items-center gap-4">
        <FileText className="w-12 h-12 text-slate-400" />
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          No Scan Report in Current Session
        </h2>
        <p className="text-sm text-slate-500 max-w-md">
          Execute a scan on any website or test our interactive demo lab to generate machine-readable JSON, SARIF, and Markdown reports.
        </p>
        <EmeraldButton href="/app/scan">Go to Scanner</EmeraldButton>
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
    <div className="w-full max-w-5xl mx-auto px-4 py-8 flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-semibold uppercase tracking-wider mb-2">
            <FileText className="w-3.5 h-3.5" />
            Feature Group U — Accessibility Reports Engine
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-editorial">
            Export <span className="italic font-normal">&amp;</span> Compliance Reports
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
            Export audit results in standard formats: JSON, SARIF (for GitHub Actions Code Scanning), and formatted Markdown.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <EmeraldButton
            onClick={() => window.print()}
            variant="outline"
            size="sm"
            icon={<Printer className="w-4 h-4" />}
            iconPosition="left"
          >
            Print / PDF
          </EmeraldButton>
        </div>
      </div>

      {/* Export Format Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* JSON */}
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Raw JSON
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">
              .json
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Full structured scan dataset including DOM snippets, bounding boxes, and AI repair objects.
          </p>
          <div className="mt-auto flex items-center gap-2 pt-2">
            <EmeraldButton
              size="sm"
              onClick={() => downloadFile(jsonReport, "webable-scan.json", "application/json")}
              icon={<Download className="w-3.5 h-3.5" />}
              className="flex-1"
            >
              Download
            </EmeraldButton>
            <button
              onClick={() => handleCopy(jsonReport, "json")}
              className="p-2 rounded-full border border-slate-200 dark:border-slate-800 hover:bg-slate-100 text-slate-600"
              title="Copy JSON"
            >
              {copiedFormat === "json" ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* SARIF */}
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              SARIF v2.1.0
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/10 text-purple-600 font-semibold">
              CI / GitHub
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Industry standard OASIS SARIF format for ingestion into GitHub Security Code Scanning and CI pipelines.
          </p>
          <div className="mt-auto flex items-center gap-2 pt-2">
            <EmeraldButton
              size="sm"
              onClick={() => downloadFile(sarifReport, "webable-report.sarif", "application/json")}
              icon={<Download className="w-3.5 h-3.5" />}
              className="flex-1"
            >
              Download
            </EmeraldButton>
            <button
              onClick={() => handleCopy(sarifReport, "sarif")}
              className="p-2 rounded-full border border-slate-200 dark:border-slate-800 hover:bg-slate-100 text-slate-600"
              title="Copy SARIF"
            >
              {copiedFormat === "sarif" ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Markdown */}
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Markdown (.md)
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">
              README / Docs
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Executive accessibility summary ready to paste into GitHub Pull Request descriptions or audit docs.
          </p>
          <div className="mt-auto flex items-center gap-2 pt-2">
            <EmeraldButton
              size="sm"
              onClick={() => downloadFile(mdReport, "webable-audit.md", "text/markdown")}
              icon={<Download className="w-3.5 h-3.5" />}
              className="flex-1"
            >
              Download
            </EmeraldButton>
            <button
              onClick={() => handleCopy(mdReport, "md")}
              className="p-2 rounded-full border border-slate-200 dark:border-slate-800 hover:bg-slate-100 text-slate-600"
              title="Copy Markdown"
            >
              {copiedFormat === "md" ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Markdown Preview Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col gap-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
          Report Preview
        </h3>
        <pre className="p-6 rounded-2xl bg-slate-950 text-slate-300 font-mono text-xs overflow-x-auto leading-relaxed border border-slate-800 max-h-[460px]">
          {mdReport}
        </pre>
      </div>
    </div>
  );
}
