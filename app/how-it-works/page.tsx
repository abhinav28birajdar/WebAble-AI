import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, ShieldCheck, Cpu, Code2 } from "lucide-react";

export const metadata = {
  title: "How It Works — WebAble AI",
  description: "The 4-step pipeline: Detect, Understand, Repair, and Verify.",
};

export default function HowItWorksPage() {
  const steps = [
    {
      step: "01",
      tagline: "DETERMINISTIC SCANNING",
      title: "Headless Chromium & Axe-Core",
      desc: "WebAble AI opens your public target website inside a secure headless Chromium browser instance. It injects the official axe-core accessibility engine, evaluating 90+ WCAG 2.2 rules against live DOM elements.",
      specs: ["AXE-CORE 4.10.2", "HEADLESS CHROMIUM", "90+ RULES EVALUATED"],
    },
    {
      step: "02",
      tagline: "INTERACTIVE EXPLORATION",
      title: "Dynamic UI State Mapping",
      desc: "Static scanners miss dropdowns, modals, and tabs. WebAble AI interacts with buttons and navigation elements to uncover state-specific violations like missing focus indicators or trapped keyboard focus.",
      specs: ["PLAYWRIGHT AUTOMATION", "FOCUS TRAP DETECTION", "ESC DISMISSAL VERIFY"],
    },
    {
      step: "03",
      tagline: "CODE INTELLIGENCE",
      title: "AI-Assisted Source Repair",
      desc: "Violations are analyzed by evidence-grounded AI models to generate structured remediation candidates: minimal attribute fixes, native semantic HTML replacements, or robust WAI-ARIA refactors.",
      specs: ["DIFF GENERATION", "GROUNDED SELECTORS", "SEVERITY PRESERVATION"],
    },
    {
      step: "04",
      tagline: "SANDBOX VERIFICATION",
      title: "AST Parsing & Test Assertion",
      desc: "Every candidate fix is checked against AST parsers and Playwright regression test fixtures to verify that the violation is genuinely resolved without breaking component functionality.",
      specs: ["TYPESCRIPT AST", "PLAYWRIGHT FIXTURES", "SARIF EXPORT"],
    },
  ];

  return (
    <div className="w-full flex flex-col bg-white dark:bg-[#121212] select-none">
      {/* Header Bar */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 p-8 sm:p-14 flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-600 rounded-none inline-block" />
          <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-semibold">
            ENGINEERING PIPELINE // 4-STEP METHODOLOGY
          </span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
          How WebAble AI <span className="italic font-serif font-normal">Works</span>
        </h1>
        <p className="text-sm sm:text-base text-neutral-500 max-w-2xl leading-relaxed">
          Bridging deterministic browser rule evaluation and AI code intelligence with zero database reliance.
        </p>
      </div>

      {/* Horizontal Spacer Band */}
      <div className="h-10 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center px-4 sm:px-6 font-mono text-[11px] text-neutral-400 uppercase tracking-wider">
        STEP SEQUENCING // DETECT • UNDERSTAND • REPAIR • VERIFY
      </div>

      {/* 4 Pipeline Steps Table Grid */}
      <div className="flex flex-col divide-y divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800">
        {steps.map((s) => (
          <div
            key={s.step}
            className="p-8 sm:p-10 flex flex-col md:flex-row md:items-start justify-between gap-8 hover:bg-neutral-50/60 dark:hover:bg-neutral-850/50 transition-colors bg-white dark:bg-[#121212]"
          >
            <div className="flex items-start gap-6 flex-1">
              <span className="font-mono text-3xl font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
                {s.step}
              </span>
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-400 font-semibold">
                  {s.tagline}
                </span>
                <h3 className="font-mono text-lg uppercase tracking-wider font-semibold text-neutral-900 dark:text-neutral-100">
                  {s.title}
                </h3>
                <p className="text-sm text-neutral-500 leading-relaxed max-w-2xl font-sans">
                  {s.desc}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap md:flex-col items-start md:items-end gap-2 font-mono text-[10px] uppercase tracking-wider text-neutral-400 shrink-0">
              {s.specs.map((sp) => (
                <span
                  key={sp}
                  className="px-2 py-1 border border-neutral-200 dark:border-neutral-800 bg-[#FAFAFA] dark:bg-[#161616]"
                >
                  {sp}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* CTA Footer Row */}
      <div className="p-8 flex items-center justify-between bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800">
        <span className="font-mono text-xs uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
          READY TO AUDIT YOUR ACCESSIBILITY PIPELINE?
        </span>
        <Link
          href="/app/scan"
          className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs uppercase tracking-wider transition-colors flex items-center gap-1.5"
        >
          <span>START URL SCAN</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
