import Link from "next/link";
import {
  Globe,
  Sliders,
  Wrench,
  Sparkles,
  Layers,
  Eye,
  CheckCircle2,
  Terminal,
  ShieldCheck,
  Smartphone,
  GitCompare,
  FileText,
  Lock,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

export const metadata = {
  title: "Features — WebAble AI",
  description: "Explore all capabilities of WebAble AI: URL scanning, interactive state exploration, AI self-repair, and SARIF export.",
};

export default function FeaturesPage() {
  const features = [
    {
      icon: Globe,
      title: "URL Accessibility Scanner",
      desc: "Scans public websites using headless Chromium and official axe-core rule bundles. Supports Quick, Standard, and Deep presets with customizable bounds.",
      badge: "MODE 1",
      href: "/app/scan",
    },
    {
      icon: Wrench,
      title: "AI Source Repair Studio",
      desc: "Generates reviewable AST-safe unified diffs. Monaco-style side-by-side comparison with instant patch download and Playwright regression test export.",
      badge: "MODE 2",
      href: "/app/repair",
    },
    {
      icon: Sliders,
      title: "Interactive Demo Laboratory",
      desc: "Collection of 12 controlled broken vs repaired components. Test live failures, run real axe-core audits, and verify patches with celebratory feedback.",
      badge: "MODE 3",
      href: "/demo",
    },
    {
      icon: Terminal,
      title: "Developer CLI & GitHub CI",
      desc: "Standalone command-line tool (`webable`) and automated GitHub CI workflows for blocking pull requests that introduce new accessibility regressions.",
      badge: "MODE 4",
      href: "/developers/cli",
    },
    {
      icon: Layers,
      title: "UI State & Transition Graph",
      desc: "Discovers and tests interactive states that static crawlers miss: modal dialogs, flyout menus, collapsible accordions, and form error states.",
      badge: "CORE FEATURE",
      href: "/app/state-explorer",
    },
    {
      icon: Eye,
      title: "Visual Screenshot Inspector",
      desc: "Pins deterministic violations directly onto browser screenshot coordinates. Interactively inspect contrast ratios, computed styles, and element geometries.",
      badge: "VISUAL ENGINE",
      href: "/app/visual-inspector",
    },
    {
      icon: Smartphone,
      title: "Responsive & Reflow Simulator",
      desc: "Tests WCAG 1.4.10 Reflow at 400% zoom without horizontal scrolling loss, touch target dimensions (WCAG 2.5.8), and motion preferences.",
      badge: "RESPONSIVE",
      href: "/app/responsive-lab",
    },
    {
      icon: GitCompare,
      title: "Baseline Comparison Engine",
      desc: "Tracks regressions across CI builds by calculating deltas between historical audit files and new scans with zero database storage.",
      badge: "COMPLIANCE",
      href: "/app/compare",
    },
    {
      icon: FileText,
      title: "Multi-Format Report Export",
      desc: "Generates machine-readable JSON, OASIS SARIF v2.1 for GitHub Security Code Scanning, and formatted Markdown summaries for pull requests.",
      badge: "REPORTING",
      href: "/app/reports",
    },
  ];

  return (
    <div className="w-full flex flex-col bg-white dark:bg-[#121212] select-none">
      {/* Header Bar */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 p-8 sm:p-14 flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-600 rounded-none inline-block" />
          <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-semibold">
            PLATFORM CAPABILITIES // FEATURE DIRECTORY
          </span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
          Comprehensive Accessibility <span className="italic font-serif font-normal">Engineering</span>
        </h1>
        <p className="text-sm sm:text-base text-neutral-500 max-w-2xl leading-relaxed">
          Every tool, engine, and workflow required to audit, investigate, and remediate WCAG 2.2 barriers across modern web applications.
        </p>
      </div>

      {/* Horizontal Spacer Band */}
      <div className="h-10 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center px-4 sm:px-6 font-mono text-[11px] text-neutral-400 uppercase tracking-wider">
        CORE MODULE MATRIX // 9 ENGINE CAPABILITIES
      </div>

      {/* 3x3 Architectural Grid Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212]">
        {features.map((f, idx) => {
          const Icon = f.icon;
          return (
            <Link
              key={f.title}
              href={f.href}
              className="p-8 flex flex-col justify-between gap-6 hover:bg-neutral-50/70 dark:hover:bg-neutral-850/50 transition-colors group border-b border-neutral-200 dark:border-neutral-800"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between font-mono text-xs">
                  <div className="flex items-center gap-2 text-neutral-500 group-hover:text-emerald-600 transition-colors">
                    <Icon className="w-4 h-4" />
                    <span className="font-semibold uppercase tracking-wider">{f.badge}</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-neutral-300 dark:text-neutral-600 group-hover:text-emerald-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                <h3 className="font-mono text-sm uppercase tracking-wider font-semibold text-neutral-900 dark:text-neutral-100 group-hover:text-emerald-600 transition-colors">
                  {f.title}
                </h3>

                <p className="text-xs text-neutral-500 leading-relaxed font-sans">
                  {f.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 font-mono text-[11px] text-neutral-400 uppercase tracking-wider flex items-center justify-between">
                <span>INDEX // 0{idx + 1}</span>
                <span className="group-hover:text-emerald-600 transition-colors">OPEN MODULE ↗</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
