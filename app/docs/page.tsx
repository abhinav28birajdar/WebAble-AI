import Link from "next/link";
import { BookOpen, ShieldCheck, Cpu, Database, Check } from "lucide-react";
import { EmeraldButton } from "@/components/ui/EmeraldButton";

export const metadata = {
  title: "Documentation & Architecture — WebAble AI",
  description: "Complete architectural specification of WebAble AI, scanning pipeline, and zero-database design.",
};

export default function DocsPage() {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 flex flex-col gap-8">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-semibold uppercase tracking-wider mb-2">
          <BookOpen className="w-3.5 h-3.5" />
          Technical Documentation
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-editorial">
          WebAble AI <span className="italic font-normal">Platform Architecture</span>
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
          Detailed technical overview of the scanning pipeline, state exploration algorithms, deterministic rule execution, and client-owned storage model.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col gap-3">
          <div className="flex items-center gap-2 text-emerald-600">
            <Cpu className="w-5 h-5" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Deterministic Rule Engine</h3>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            WebAble AI executes the official axe-core JavaScript bundle inside headless Chromium browsers controlled via Python Playwright. This ensures findings are reproducible and conform 100% with W3C WCAG 2.2 criteria.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col gap-3">
          <div className="flex items-center gap-2 text-emerald-600">
            <Database className="w-5 h-5" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Zero Database Architecture</h3>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            To ensure maximum security, zero vendor lock-in, and budget-friendly serverless deployment, WebAble AI requires no database. All scan results are held in client session memory and exportable as JSON/SARIF.
          </p>
        </div>
      </div>
    </div>
  );
}
