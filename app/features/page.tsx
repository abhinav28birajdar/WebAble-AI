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
} from "lucide-react";
import { EmeraldButton } from "@/components/ui/EmeraldButton";

export const metadata = {
  title: "Features — WebAble AI",
  description: "Explore all capabilities of WebAble AI: URL scanning, interactive state exploration, AI self-repair, and SARIF export.",
};

export default function FeaturesPage() {
  const features = [
    {
      icon: Globe,
      title: "Deterministic URL Accessibility Scanner",
      desc: "Scans public websites using headless Chromium and official axe-core rule bundles. Supports Quick, Standard, and Deep presets with customizable bounds.",
      badge: "Mode 1",
    },
    {
      icon: Wrench,
      title: "Autonomous AI Source Repair Studio",
      desc: "Generates reviewable AST-safe unified diffs. Monaco-style side-by-side comparison with instant patch download and Playwright regression test export.",
      badge: "Mode 2",
    },
    {
      icon: Sliders,
      title: "Interactive Accessibility Laboratory",
      desc: "Collection of 12 controlled broken vs repaired components. Test live failures, run real axe-core audits, and verify patches with celebratory feedback.",
      badge: "Mode 3",
    },
    {
      icon: Terminal,
      title: "Developer CLI & GitHub Actions CI",
      desc: "Standalone command-line tool (`webable`) and automated GitHub CI workflows for blocking pull requests that introduce new accessibility regressions.",
      badge: "Mode 4",
    },
    {
      icon: Layers,
      title: "Dynamic UI State & Transition Explorer",
      desc: "Discovers and tests interactive states that static crawlers miss: modal dialogs, flyout menus, collapsible accordions, and form error states.",
      badge: "Core Feature",
    },
    {
      icon: Eye,
      title: "Visual Screenshot & Bounding Box Inspector",
      desc: "Pins deterministic violations directly onto browser screenshot coordinates. Interactively inspect contrast ratios, computed styles, and element geometries.",
      badge: "Visual Engine",
    },
    {
      icon: Smartphone,
      title: "Responsive Viewport & Reflow Lab",
      desc: "Emulates Mobile, Tablet, Desktop, and 200% text reflow targets. Tests touch target dimensions and user motion preference simulations.",
      badge: "Responsive",
    },
    {
      icon: GitCompare,
      title: "Audit Baseline Regression Comparison",
      desc: "Zero-database baseline comparison. Import historical JSON audit files to calculate newly introduced vs resolved findings with mathematical precision.",
      badge: "Baselines",
    },
    {
      icon: Lock,
      title: "Zero-Database Stateless Architecture",
      desc: "Zero user accounts, zero persistent database costs, zero data retention. Your code and credentials remain 100% client-owned and secure.",
      badge: "Privacy First",
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-16 flex flex-col gap-12">
      <div className="flex flex-col items-center text-center gap-3 max-w-3xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          Complete Feature Inventory
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white font-editorial">
          Engineering Platform <span className="italic font-normal">Capabilities</span>
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-400">
          Everything developers need to identify accessibility barriers, understand root causes, repair code, and verify compliance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f) => {
          const Icon = f.icon;
          return (
            <div
              key={f.title}
              className="p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col gap-4 hover:border-emerald-500/50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold">
                  {f.badge}
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {f.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {f.desc}
              </p>
            </div>
          );
        })}
      </div>

      <div className="pt-8 text-center flex justify-center">
        <EmeraldButton href="/app/scan" size="lg">
          Launch Accessibility Scanner
        </EmeraldButton>
      </div>
    </div>
  );
}
