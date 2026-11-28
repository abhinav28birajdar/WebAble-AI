import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Component, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Accessible Component Patterns — WebAble AI",
  description: "Production blueprints for accessible Dialogs, Tabs, Menus, and Comboboxes.",
};

export default function ComponentPatternsPage() {
  const patterns = [
    {
      name: "Modal Dialog (WCAG 2.1.2 & 2.4.3)",
      summary: "Requires role='dialog', aria-modal='true', focus entrapment within the dialog, and Escape key dismissal.",
      dos: [
        "Move initial focus to first interactive element or dialog container",
        "Trap keyboard Tab cycling so focus does not escape to background DOM",
        "Restore focus to the opening trigger button on modal close",
      ],
    },
    {
      name: "Custom Dropdown / Combobox (WCAG 4.1.2)",
      summary: "Requires role='combobox', aria-expanded, aria-haspopup='listbox', and arrow key option navigation.",
      dos: [
        "Support Enter and Space to toggle dropdown open state",
        "Listen to ArrowDown and ArrowUp to change active option",
        "Set aria-selected='true' on the currently active option",
      ],
    },
    {
      name: "Tabs Widget (WAI-ARIA APG)",
      summary: "Requires role='tablist', role='tab', role='tabpanel', aria-controls, and left/right arrow switching.",
      dos: [
        "Only the active tab has tabIndex=0, inactive tabs have tabIndex=-1",
        "ArrowLeft and ArrowRight navigate between tabs",
        "Link tab to panel with aria-controls and aria-labelledby",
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
          Accessible Component <span className="italic font-serif font-normal">Blueprints</span>
        </h1>
        <p className="text-xs sm:text-sm text-neutral-500 max-w-2xl leading-relaxed">
          Standard APG interaction models for complex interactive widgets.
        </p>
      </div>

      {/* Horizontal Spacer Band */}
      <div className="h-10 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center px-4 sm:px-6 font-mono text-[11px] text-neutral-400 uppercase tracking-wider">
        APG PATTERNS // MODALS • COMBOBOXES • TABS
      </div>

      {/* Patterns Rows */}
      <div className="flex flex-col divide-y divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800">
        {patterns.map((p) => (
          <div key={p.name} className="p-8 flex flex-col gap-4 bg-white dark:bg-[#121212]">
            <h3 className="font-mono text-sm uppercase tracking-wider font-semibold text-neutral-900 dark:text-neutral-100">
              {p.name}
            </h3>
            <p className="text-xs text-neutral-500 font-sans leading-relaxed">
              {p.summary}
            </p>

            <div className="p-4 bg-[#FAFAFA] dark:bg-[#161616] border border-neutral-200 dark:border-neutral-800 flex flex-col gap-2">
              <span className="font-mono text-[10px] text-emerald-600 uppercase tracking-wider font-semibold">
                MANDATORY IMPLEMENTATION RULES
              </span>
              <ul className="space-y-1.5 font-mono text-xs text-neutral-700 dark:text-neutral-300">
                {p.dos.map((d) => (
                  <li key={d} className="flex items-center gap-2">
                    <span className="text-emerald-600">✔</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
