import Link from "next/link";
import { BookOpen, ShieldCheck, Cpu, Database, Check, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Documentation & Architecture — WebAble AI",
  description: "Complete architectural specification of WebAble AI, scanning pipeline, and zero-database design.",
};

export default function DocsPage() {
  return (
    <div className="w-full flex flex-col bg-white dark:bg-[#121212] select-none">
      {/* Header Bar */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 p-8 sm:p-14 flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-600 rounded-none inline-block" />
          <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-semibold">
            DOCUMENTATION &amp; PLATFORM SPECIFICATION
          </span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
          WebAble AI <span className="italic font-serif font-normal">Architecture</span>
        </h1>
        <p className="text-sm sm:text-base text-neutral-500 max-w-2xl leading-relaxed">
          Comprehensive technical overview of the scanning pipeline, state exploration algorithms, deterministic rule execution, and client-owned storage model.
        </p>
      </div>

      {/* Horizontal Spacer Band */}
      <div className="h-10 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center px-4 sm:px-6 font-mono text-[11px] text-neutral-400 uppercase tracking-wider">
        CORE SUBSYSTEMS // ENGINE SPECIFICATIONS
      </div>

      {/* Subsystems Architectural Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212]">
        <div className="p-8 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-emerald-600" />
            <h3 className="font-mono text-xs uppercase tracking-wider font-semibold text-neutral-900 dark:text-white">
              Deterministic Rule Engine
            </h3>
          </div>
          <p className="text-xs text-neutral-500 leading-relaxed font-sans">
            WebAble AI executes the official axe-core JavaScript bundle inside headless Chromium browsers controlled via Python Playwright. This ensures findings are reproducible and conform 100% with W3C WCAG 2.2 criteria.
          </p>
          <div className="p-3 bg-[#FAFAFA] dark:bg-[#161616] border border-neutral-200 dark:border-neutral-800 font-mono text-[11px] text-neutral-600 dark:text-neutral-400">
            ENGINE: AXE-CORE v4.10.2 // CHROMIUM HEADLESS
          </div>
        </div>

        <div className="p-8 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-emerald-600" />
            <h3 className="font-mono text-xs uppercase tracking-wider font-semibold text-neutral-900 dark:text-white">
              Zero Database Architecture
            </h3>
          </div>
          <p className="text-xs text-neutral-500 leading-relaxed font-sans">
            To ensure maximum security, zero vendor lock-in, and budget-friendly serverless deployment, WebAble AI requires no database. All scan results are held in client session memory and exportable as JSON/SARIF.
          </p>
          <div className="p-3 bg-[#FAFAFA] dark:bg-[#161616] border border-neutral-200 dark:border-neutral-800 font-mono text-[11px] text-neutral-600 dark:text-neutral-400">
            STORAGE: 100% CLIENT MEMORY // ZERO LOG RETENTION
          </div>
        </div>
      </div>
    </div>
  );
}
