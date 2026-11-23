"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Globe,
  Sliders,
  Wrench,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Terminal,
  Layers,
  Eye,
  Check,
  Smartphone,
  Cpu,
  Lock,
  FileCode,
  Play,
} from "lucide-react";
import gsap from "gsap";
import { EmeraldButton } from "@/components/ui/EmeraldButton";
import { GsapHeroReveal, GsapBadgeShine } from "@/components/animations/GsapText";

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(headlineRef.current, {
        y: 40,
        opacity: 0,
        duration: 1.1,
      })
        .from(
          subtextRef.current,
          {
            y: 25,
            opacity: 0,
            duration: 0.9,
          },
          "-=0.7"
        )
        .from(
          buttonsRef.current,
          {
            y: 20,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.6"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={heroRef} className="flex flex-col items-center w-full overflow-hidden">
      {/* Background radial gradient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[640px] pointer-events-none opacity-40 dark:opacity-30">
        <div className="w-[600px] h-[350px] mx-auto bg-gradient-to-tr from-emerald-500/20 via-teal-500/15 to-transparent blur-3xl rounded-full" />
      </div>

      {/* Hero Section */}
      <section className="relative w-full max-w-5xl mx-auto px-4 pt-16 sm:pt-24 pb-16 flex flex-col items-center text-center">
        {/* Sleek Pill Announcement Badge */}
        <GsapBadgeShine>
          <Link
            href="/demo"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-emerald-500/50 hover:text-emerald-600 transition-all shadow-xs group mb-8"
          >
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 uppercase tracking-wider">
              NEW
            </span>
            <span>WebAble 2.0: AI-Powered Autonomous Accessibility Engine</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-500 group-hover:translate-x-0.5 transition-all" />
          </Link>
        </GsapBadgeShine>

        {/* Editorial Modern Serif Headline */}
        <h1
          ref={headlineRef}
          className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-slate-900 dark:text-white max-w-4xl font-editorial leading-[1.08]"
        >
          Accessibility engineering for teams who ship with{" "}
          <span className="italic font-normal underline decoration-emerald-500/60 decoration-wavy decoration-2">
            AI agents
          </span>
        </h1>

        {/* Subtitle */}
        <p
          ref={subtextRef}
          className="mt-6 text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl font-normal leading-relaxed"
        >
          Detect WCAG 2.2 barriers, explore interactive UI states, generate grounded source code repairs, and verify with deterministic browser automation.
        </p>

        {/* Action Buttons (Emerald-600 Primary + Pill styling) */}
        <div
          ref={buttonsRef}
          className="mt-8 flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto"
        >
          <EmeraldButton
            href="/app/scan"
            size="lg"
            icon={<ShieldCheck className="w-4 h-4" />}
            iconPosition="right"
            className="w-full sm:w-auto shadow-emerald-600/30 glow-emerald-sm"
          >
            Launch URL Scanner
          </EmeraldButton>
          <EmeraldButton
            href="/demo"
            variant="secondary"
            size="lg"
            icon={<Play className="w-4 h-4 fill-current" />}
            iconPosition="left"
            className="w-full sm:w-auto"
          >
            Try Interactive Demo (12 Fixtures)
          </EmeraldButton>
        </div>

        {/* Live Interactive Product Card Preview */}
        <div className="w-full max-w-5xl mt-14 rounded-3xl p-2 bg-gradient-to-b from-slate-200 to-slate-300/40 dark:from-slate-800 dark:to-slate-900/40 shadow-2xl">
          <div className="w-full bg-white dark:bg-slate-950 rounded-[22px] border border-slate-200/80 dark:border-slate-800/80 p-5 sm:p-7 flex flex-col gap-6 text-left">
            {/* Window Top Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-xs font-mono text-slate-400">
                  WebAble AI • Chromium Engine v130 • axe-core 4.10.2
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold border border-emerald-500/20">
                  Zero Database • Client-Owned State
                </span>
              </div>
            </div>

            {/* Interactive Showcase Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Card 1: Detect */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider">
                    01. Detect
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/10 text-rose-600">
                    4.1.2 Name, Role
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  Missing Accessible Button Name
                </h4>
                <code className="text-[11px] font-mono text-slate-500 dark:text-slate-400 p-2 rounded-lg bg-slate-100 dark:bg-slate-950 block overflow-x-auto">
                  &lt;button class=&quot;p-2&quot;&gt;&lt;svg /&gt;&lt;/button&gt;
                </code>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Detected deterministically by axe-core in navigation bar. Screen readers announce &quot;button&quot; with no intent.
                </p>
              </div>

              {/* Card 2: Understand & Repair */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                    02. AI Self-Repair
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600">
                    Unified Diff
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  Automated AST Patch
                </h4>
                <code className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 p-2 rounded-lg bg-slate-100 dark:bg-slate-950 block overflow-x-auto">
                  + aria-label=&quot;Search docs&quot;
                </code>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Syntactically validated unified patch generated with zero external dependencies and zero hallucinated tokens.
                </p>
              </div>

              {/* Card 3: Verify */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
                    03. Verify
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/10 text-purple-600">
                    Playwright E2E
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  Deterministic Pass
                </h4>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-emerald-500/10 text-emerald-600 text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>toHaveAccessibleName(&apos;Search docs&apos;)</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Regression test executed in sandbox fixture. Verified before and after compliance delta guaranteed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The 4 Core Pillars */}
      <section className="w-full max-w-7xl mx-auto px-4 py-20 border-t border-slate-200 dark:border-slate-800/80">
        <div className="flex flex-col items-center text-center gap-3 mb-14">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            System Architecture
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-editorial">
            Detect. Understand. <span className="italic font-normal">Repair. Verify.</span>
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl">
            Never guess whether an accessibility fix actually works. WebAble AI bridges deterministic testing engines and LLM code intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col gap-3 shadow-xs hover:border-emerald-500/40 transition-colors">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold">
              01
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Deterministic Detection
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Injects the industry-standard axe-core bundle via Playwright Chromium. Zero fabricated scan results, 100% grounded in WCAG 2.2 rules.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col gap-3 shadow-xs hover:border-emerald-500/40 transition-colors">
            <div className="w-10 h-10 rounded-2xl bg-teal-500/10 text-teal-600 flex items-center justify-center font-bold">
              02
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Dynamic UI State Explorer
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Web applications don&apos;t live on static pages. Automatically triggers modals, dropdowns, drawer menus, and form invalidations to find hidden barriers.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col gap-3 shadow-xs hover:border-emerald-500/40 transition-colors">
            <div className="w-10 h-10 rounded-2xl bg-purple-500/10 text-purple-600 flex items-center justify-center font-bold">
              03
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Autonomous Code Repairs
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Produces candidate unified diffs with side-by-side Monaco comparison. Choose minimal attributes, semantic HTML tags, or full component refactors.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col gap-3 shadow-xs hover:border-emerald-500/40 transition-colors">
            <div className="w-10 h-10 rounded-2xl bg-blue-500/10 text-blue-600 flex items-center justify-center font-bold">
              04
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Automated Verification
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Executes generated Playwright assertions against patched fixtures to mathematically verify that the violation is resolved before code merges.
            </p>
          </div>
        </div>
      </section>

      {/* Zero Database & Security Guarantee */}
      <section className="w-full max-w-7xl mx-auto px-4 py-16">
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 text-white border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="flex flex-col gap-3 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase text-emerald-400">
              <Lock className="w-3.5 h-3.5" /> Zero Database • Complete Client Ownership
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold font-editorial">
              Your source code and tokens never touch a persistent database.
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              WebAble AI operates entirely through request-scoped memory, browser session storage, and client-side downloads. Export audit results in JSON, SARIF, or Markdown anytime.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <EmeraldButton href="/app/scan" size="lg">
              Start Free Scan
            </EmeraldButton>
            <EmeraldButton
              href="/docs"
              variant="secondary"
              size="lg"
            >
              Read Architecture Docs
            </EmeraldButton>
          </div>
        </div>
      </section>
    </div>
  );
}
