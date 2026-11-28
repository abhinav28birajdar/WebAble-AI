import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "WCAG 2.2 Principles Guide — WebAble AI",
  description: "Master the 4 principles of WCAG: Perceivable, Operable, Understandable, and Robust.",
};

export default function WcagGuidePage() {
  const principles = [
    {
      name: "1. Perceivable",
      desc: "Information and user interface components must be presentable to users in ways they can perceive.",
      rules: [
        { code: "1.1.1 Non-text Content (Level A)", explanation: "All non-decorative images must have descriptive alt attributes." },
        { code: "1.4.3 Contrast Minimum (Level AA)", explanation: "Text must have at least 4.5:1 contrast against its background (3:1 for large text)." },
        { code: "1.4.10 Reflow (Level AA)", explanation: "Content must reflow without loss of information and without requiring scrolling in two dimensions." },
      ],
    },
    {
      name: "2. Operable",
      desc: "User interface components and navigation must be operable via keyboard.",
      rules: [
        { code: "2.1.1 Keyboard (Level A)", explanation: "All functionality must be accessible via keyboard without requiring specific timings." },
        { code: "2.1.2 No Keyboard Trap (Level A)", explanation: "Keyboard focus must never be trapped inside a component without an escape route." },
        { code: "2.4.7 Focus Visible (Level AA)", explanation: "Any keyboard-operable interface must have an observable focus indicator." },
      ],
    },
    {
      name: "3. Understandable",
      desc: "Information and the operation of user interface must be understandable.",
      rules: [
        { code: "3.3.1 Error Identification (Level A)", explanation: "If an input error is automatically detected, the item in error is identified and described in text." },
        { code: "3.3.2 Labels or Instructions (Level A)", explanation: "Labels or instructions are provided when content requires user input." },
      ],
    },
    {
      name: "4. Robust",
      desc: "Content must be robust enough that it can be interpreted reliably by a wide variety of user agents, including assistive technologies.",
      rules: [
        { code: "4.1.2 Name, Role, Value (Level A)", explanation: "For all UI components, the name and role can be programmatically determined." },
        { code: "4.1.3 Status Messages (Level AA)", explanation: "Dynamic status messages can be programmatically determined through roles or live regions." },
      ],
    },
  ];

  return (
    <div className="w-full flex flex-col bg-white dark:bg-[#121212] select-none">
      {/* Header Bar */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 p-8 sm:p-12 flex flex-col gap-4">
        <Link
          href="/learn"
          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-neutral-500 hover:text-emerald-600 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Learning Studio
        </Link>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100">
          WCAG 2.2 Principles <span className="italic font-serif font-normal">&amp;</span> Success Criteria
        </h1>
        <p className="text-xs sm:text-sm text-neutral-500 max-w-2xl leading-relaxed">
          The Web Content Accessibility Guidelines (WCAG) 2.2 are organized around four core principles (POUR).
        </p>
      </div>

      {/* Horizontal Spacer Band */}
      <div className="h-10 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center px-4 sm:px-6 font-mono text-[11px] text-neutral-400 uppercase tracking-wider">
        POUR SPECIFICATION // 4 CORE FOUNDATIONAL PILLARS
      </div>

      {/* Principles List */}
      <div className="flex flex-col divide-y divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800">
        {principles.map((p) => (
          <div key={p.name} className="p-8 flex flex-col gap-6 bg-white dark:bg-[#121212]">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs uppercase tracking-wider text-emerald-600 font-semibold">
                PRINCIPLE // {p.name}
              </span>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-3xl">
                {p.desc}
              </p>
            </div>

            <div className="flex flex-col divide-y divide-neutral-200 dark:divide-neutral-800 border border-neutral-200 dark:border-neutral-800">
              {p.rules.map((r) => (
                <div
                  key={r.code}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-neutral-50 dark:hover:bg-neutral-850 transition-colors"
                >
                  <span className="font-mono text-xs uppercase tracking-wider font-semibold text-neutral-900 dark:text-white">
                    {r.code}
                  </span>
                  <span className="text-xs text-neutral-500 max-w-xl">
                    {r.explanation}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
