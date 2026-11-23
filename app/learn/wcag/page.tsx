import Link from "next/link";
import { ShieldCheck, ArrowLeft, ExternalLink } from "lucide-react";
import { EmeraldButton } from "@/components/ui/EmeraldButton";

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
    <div className="w-full max-w-5xl mx-auto px-4 py-8 flex flex-col gap-8">
      <div>
        <Link
          href="/learn"
          className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-emerald-600 mb-4"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Learning Studio
        </Link>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-editorial">
          WCAG 2.2 Principles <span className="italic font-normal">&amp;</span> Criteria
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          The Web Content Accessibility Guidelines (WCAG) 2.2 are organized around four foundational principles (POUR).
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {principles.map((p) => (
          <div
            key={p.name}
            className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col gap-4"
          >
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">{p.name}</h2>
            <p className="text-xs text-slate-500">{p.desc}</p>
            <div className="flex flex-col divide-y divide-slate-100 dark:divide-slate-800">
              {p.rules.map((r) => (
                <div key={r.code} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                    {r.code}
                  </span>
                  <span className="text-slate-600 dark:text-slate-400 max-w-lg">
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
