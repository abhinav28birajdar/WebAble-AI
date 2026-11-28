"use client";

import React from "react";
import Link from "next/link";
import {
  Globe,
  Sliders,
  Wrench,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Terminal,
  Layers,
  Eye,
  Smartphone,
  Lock,
  Cpu,
  FileCode,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full bg-white dark:bg-[#121212] select-none">
      {/* Top Hairline Announcement Bar */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 px-4 sm:px-6 py-2.5 bg-[#FAFAFA] dark:bg-[#161616] flex items-center justify-between">
        <Link
          href="/demo"
          className="flex items-center gap-2.5 text-neutral-700 dark:text-neutral-300 hover:text-emerald-600 transition-colors group"
        >
          <span className="px-1.5 py-0.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-mono text-[10px] font-bold uppercase tracking-wider">
            NEW
          </span>
          <span className="font-mono text-xs uppercase tracking-wider text-neutral-600 dark:text-neutral-400 group-hover:text-emerald-600 transition-colors">
            Inbound WCAG 2.2 API: WebAble can now auto-repair interactive states.
          </span>
        </Link>
        <Link
          href="/demo"
          className="hidden sm:flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-neutral-400 hover:text-emerald-600 transition-colors group"
        >
          <span>READ APG GUIDES</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      {/* Hero Display Section with Sharp Hairline Borders */}
      <section className="border-b border-neutral-200 dark:border-neutral-800 p-6 sm:p-12 lg:p-16 flex flex-col gap-6">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-600 rounded-none inline-block" />
          <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-medium">
            AI-POWERED ACCESSIBILITY ENGINEERING PLATFORM
          </span>
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100 max-w-4xl leading-[1.08]">
          Accessibility engineering for teams who ship with{" "}
          <span className="italic font-serif font-normal">agents</span>.
        </h1>

        <p className="text-base sm:text-lg text-neutral-500 dark:text-neutral-400 max-w-2xl leading-relaxed font-normal">
          Detect deterministic WCAG 2.2 violations, explore interactive UI states, generate grounded source code repairs, and verify improvements through automated browser testing.
        </p>

        {/* Action Buttons Row */}
        <div className="pt-4 flex flex-wrap items-center gap-3">
          <Link
            href="/app/scan"
            className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-mono text-xs uppercase tracking-wider font-semibold transition-colors flex items-center gap-2"
          >
            <span>Start Free Scan</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/demo"
            className="px-6 py-3 border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-850 text-neutral-800 dark:text-neutral-200 font-mono text-xs uppercase tracking-wider transition-colors flex items-center gap-2"
          >
            <span>Try Demo Lab (12 Fixtures)</span>
          </Link>
        </div>
      </section>

      {/* Horizontal Spacer Band as specified */}
      <div className="h-10 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center px-4 sm:px-6">
        <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
          CORE ACTION MATRIX // EXPLORE CAPABILITIES
        </span>
      </div>

      {/* Split CTA / Action Matrix (Exact section specified in prompt!) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 border-b border-neutral-200 dark:border-neutral-800 divide-y lg:divide-y-0 lg:divide-x divide-neutral-200 dark:divide-neutral-800">
        {/* Left Cell: Large sans-serif heading + 2-line muted description */}
        <div className="p-8 sm:p-12 flex flex-col justify-between gap-8 bg-white dark:bg-[#121212]">
          <div className="flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-wider text-emerald-600 font-semibold">
              01 // INVESTIGATION & REPAIR
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
              A comprehensive accessibility engineering suite built for speed.
            </h2>
            <p className="text-sm text-neutral-500 leading-relaxed max-w-md">
              From automated axe-core scanning to AST-safe code repairs, WebAble AI gives engineers mathematically verifiable confidence before deploying to production.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-neutral-400 uppercase tracking-wider pt-4 border-t border-neutral-200 dark:border-neutral-800">
            <span>AXE-CORE 4.10.2</span>
            <span>•</span>
            <span>WCAG 2.2 LEVEL AA</span>
            <span>•</span>
            <span>ZERO DATABASE</span>
          </div>
        </div>

        {/* Right Cell: 2x2 grid of bordered interactive tiles stacked above single action row */}
        <div className="flex flex-col bg-white dark:bg-[#121212]">
          {/* 2x2 Interactive Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800">
            {/* Tile 1 */}
            <Link
              href="/app/scan"
              className="p-6 hover:bg-neutral-50 dark:hover:bg-neutral-850 transition-colors flex items-center justify-between group border-b sm:border-b-0 border-neutral-200 dark:border-neutral-800"
            >
              <div className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-neutral-500 group-hover:text-emerald-600 transition-colors" />
                <span className="font-mono text-xs uppercase tracking-wider text-neutral-800 dark:text-neutral-200 group-hover:text-emerald-600 transition-colors">
                  URL Scanner
                </span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </Link>

            {/* Tile 2 */}
            <Link
              href="/app/state-explorer"
              className="p-6 hover:bg-neutral-50 dark:hover:bg-neutral-850 transition-colors flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <Sparkles className="w-4 h-4 text-neutral-500 group-hover:text-emerald-600 transition-colors" />
                <span className="font-mono text-xs uppercase tracking-wider text-neutral-800 dark:text-neutral-200 group-hover:text-emerald-600 transition-colors">
                  State Explorer
                </span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-neutral-200 dark:border-neutral-800 border-b border-neutral-200 dark:border-neutral-800">
            {/* Tile 3 */}
            <Link
              href="/app/repair"
              className="p-6 hover:bg-neutral-50 dark:hover:bg-neutral-850 transition-colors flex items-center justify-between group border-b sm:border-b-0 border-neutral-200 dark:border-neutral-800"
            >
              <div className="flex items-center gap-3">
                <Wrench className="w-4 h-4 text-neutral-500 group-hover:text-emerald-600 transition-colors" />
                <span className="font-mono text-xs uppercase tracking-wider text-neutral-800 dark:text-neutral-200 group-hover:text-emerald-600 transition-colors">
                  Repair Studio
                </span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </Link>

            {/* Tile 4 */}
            <Link
              href="/app/reports"
              className="p-6 hover:bg-neutral-50 dark:hover:bg-neutral-850 transition-colors flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <FileCode className="w-4 h-4 text-neutral-500 group-hover:text-emerald-600 transition-colors" />
                <span className="font-mono text-xs uppercase tracking-wider text-neutral-800 dark:text-neutral-200 group-hover:text-emerald-600 transition-colors">
                  SARIF / Reports
                </span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </Link>
          </div>

          {/* Full-width action row: TALK TO A HUMAN or EXPLORE 12 DEMO FIXTURES */}
          <Link
            href="/demo"
            className="p-5 hover:bg-neutral-50 dark:hover:bg-neutral-850 transition-colors flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <Sliders className="w-4 h-4 text-emerald-600" />
              <span className="font-mono text-xs uppercase tracking-wider font-semibold text-neutral-900 dark:text-neutral-100 group-hover:text-emerald-600 transition-colors">
                EXPLORE 12 CONTROLLED ACCESSIBILITY FIXTURES
              </span>
            </div>
            <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
          </Link>
        </div>
      </section>

      {/* Horizontal Spacer Band */}
      <div className="h-10 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center px-4 sm:px-6">
        <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
          ARCHITECTURE // THE 4-STAGE PIPELINE
        </span>
      </div>

      {/* 4-Pillar Architectural Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800">
        <div className="p-6 sm:p-8 flex flex-col gap-3">
          <span className="font-mono text-xs uppercase tracking-wider text-neutral-400 font-bold">
            01 / DETECT
          </span>
          <h3 className="text-base font-medium tracking-tight text-neutral-900 dark:text-neutral-100">
            Deterministic Rule Engine
          </h3>
          <p className="text-xs text-neutral-500 leading-relaxed">
            Injects the official axe-core bundle inside headless Chromium browsers via Playwright. 100% grounded in WCAG 2.2 rules.
          </p>
        </div>

        <div className="p-6 sm:p-8 flex flex-col gap-3 border-t sm:border-t-0 border-neutral-200 dark:border-neutral-800">
          <span className="font-mono text-xs uppercase tracking-wider text-neutral-400 font-bold">
            02 / EXPLORE
          </span>
          <h3 className="text-base font-medium tracking-tight text-neutral-900 dark:text-neutral-100">
            UI State Transitions
          </h3>
          <p className="text-xs text-neutral-500 leading-relaxed">
            Explores interactive transitions that static crawlers miss: modal dialogs, drawers, dropdowns, and form validation error states.
          </p>
        </div>

        <div className="p-6 sm:p-8 flex flex-col gap-3 border-t lg:border-t-0 border-neutral-200 dark:border-neutral-800">
          <span className="font-mono text-xs uppercase tracking-wider text-neutral-400 font-bold">
            03 / REPAIR
          </span>
          <h3 className="text-base font-medium tracking-tight text-neutral-900 dark:text-neutral-100">
            Autonomous AST Patches
          </h3>
          <p className="text-xs text-neutral-500 leading-relaxed">
            Generates reviewable unified diffs and side-by-side Monaco comparisons with minimal attribute, semantic, or refactor options.
          </p>
        </div>

        <div className="p-6 sm:p-8 flex flex-col gap-3 border-t lg:border-t-0 border-neutral-200 dark:border-neutral-800">
          <span className="font-mono text-xs uppercase tracking-wider text-neutral-400 font-bold">
            04 / VERIFY
          </span>
          <h3 className="text-base font-medium tracking-tight text-neutral-900 dark:text-neutral-100">
            Sandbox Verification
          </h3>
          <p className="text-xs text-neutral-500 leading-relaxed">
            Executes generated Playwright assertions against patched fixtures to mathematically confirm rule compliance before code merges.
          </p>
        </div>
      </section>

      {/* Horizontal Spacer Band */}
      <div className="h-10 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center px-4 sm:px-6">
        <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
          ZERO DATABASE ARCHITECTURE // CLIENT-OWNED STATE
        </span>
      </div>

      {/* Security & Stateless Guarantee Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800">
        <div className="p-8 sm:p-12 flex flex-col gap-4">
          <div className="flex items-center gap-2 text-emerald-600 font-mono text-xs uppercase tracking-wider font-semibold">
            <Lock className="w-3.5 h-3.5" />
            <span>Zero Database Persistence</span>
          </div>
          <h3 className="text-2xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100">
            Your source code and tokens never touch a persistent server database.
          </h3>
          <p className="text-xs text-neutral-500 leading-relaxed">
            WebAble AI operates entirely through request-scoped memory, browser session storage, and client-side downloads. Export audit results in JSON, SARIF, or Markdown anytime.
          </p>
        </div>

        <div className="p-8 sm:p-12 flex flex-col justify-between gap-6 bg-[#FAFAFA] dark:bg-[#161616]">
          <div className="flex flex-col gap-3 font-mono text-xs text-neutral-600 dark:text-neutral-400">
            <div className="flex items-center justify-between py-2 border-b border-neutral-200 dark:border-neutral-800">
              <span className="uppercase tracking-wider">DATABASE REQUIRED</span>
              <span className="text-emerald-600 font-bold">NONE (0%)</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-neutral-200 dark:border-neutral-800">
              <span className="uppercase tracking-wider">SSRF PROTECTION</span>
              <span className="text-emerald-600 font-bold">ENFORCED</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-neutral-200 dark:border-neutral-800">
              <span className="uppercase tracking-wider">EXPORT COMPLIANCE</span>
              <span className="text-emerald-600 font-bold">OASIS SARIF v2.1</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/app/scan"
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs uppercase tracking-wider font-medium transition-colors"
            >
              Launch Scanner
            </Link>
            <Link
              href="/docs"
              className="px-5 py-2.5 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212] font-mono text-xs uppercase tracking-wider text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 transition-colors"
            >
              Read Docs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
