import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Cpu, Code2 } from "lucide-react";
import { EmeraldButton } from "@/components/ui/EmeraldButton";

export const metadata = {
  title: "How It Works — WebAble AI",
  description: "The 4-step pipeline: Detect, Understand, Repair, and Verify.",
};

export default function HowItWorksPage() {
  const steps = [
    {
      step: "01",
      title: "Deterministic Headless Scanning",
      desc: "WebAble AI opens your public target website inside a secure headless Chromium browser instance. It injects the official axe-core accessibility engine, evaluating 90+ WCAG 2.2 rules against live DOM elements.",
    },
    {
      step: "02",
      title: "Interactive State Exploration",
      desc: "Static scanners miss dropdowns, modals, and tabs. WebAble AI interacts with buttons and navigation elements to uncover state-specific violations like missing focus indicators or trapped keyboard focus.",
    },
    {
      step: "03",
      title: "AI-Assisted Source Repair",
      desc: "Violations are analyzed by evidence-grounded AI models to generate structured remediation candidates: minimal attribute fixes, native semantic HTML replacements, or robust WAI-ARIA refactors.",
    },
    {
      step: "04",
      title: "Automated Sandbox Verification",
      desc: "Every candidate fix is checked against AST parsers and Playwright regression test fixtures to verify that the violation is genuinely resolved without breaking component functionality.",
    },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-16 flex flex-col gap-12">
      <div className="flex flex-col items-center text-center gap-3 max-w-2xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          The Engineering Pipeline
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white font-editorial">
          How WebAble AI <span className="italic font-normal">Works</span>
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-400">
          Bridging deterministic browser rule evaluation and AI code intelligence.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {steps.map((s) => (
          <div
            key={s.step}
            className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row items-start gap-6"
          >
            <span className="text-3xl font-black font-mono text-emerald-600 dark:text-emerald-400 shrink-0">
              {s.step}
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{s.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {s.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-4 text-center flex justify-center">
        <EmeraldButton href="/app/scan" size="lg">
          Try It On Your Site
        </EmeraldButton>
      </div>
    </div>
  );
}
