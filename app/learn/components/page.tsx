import Link from "next/link";
import { ArrowLeft, Component, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Accessible Component Patterns — WebAble AI",
  description: "Production blueprints for accessible Dialogs, Tabs, Menus, and Comboboxes.",
};

export default function ComponentPatternsPage() {
  const patterns = [
    {
      name: "Modal Dialog",
      summary: "Requires role='dialog', aria-modal='true', focus entrapment within the dialog, and Escape key dismissal.",
      dos: [
        "Move initial focus to first interactive element or dialog container",
        "Trap keyboard Tab cycling so focus does not escape to background DOM",
        "Restore focus to the opening trigger button on modal close",
      ],
    },
    {
      name: "Custom Dropdown / Combobox",
      summary: "Requires role='combobox', aria-expanded, aria-haspopup='listbox', and arrow key option navigation.",
      dos: [
        "Support Enter and Space to toggle dropdown open state",
        "Listen to ArrowDown and ArrowUp to change active option",
        "Set aria-selected='true' on the currently active option",
      ],
    },
    {
      name: "Tabs Widget",
      summary: "Requires role='tablist', role='tab', role='tabpanel', aria-controls, and left/right arrow switching.",
      dos: [
        "Only the active tab has tabIndex=0, inactive tabs have tabIndex=-1",
        "ArrowLeft and ArrowRight navigate between tabs",
        "Link tab to panel with aria-controls and aria-labelledby",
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
          Accessible Component <span className="italic font-normal">Blueprints</span>
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          W3C WAI-ARIA Authoring Practices Guide (APG) patterns for complex interactive UI widgets.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {patterns.map((p) => (
          <div
            key={p.name}
            className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col gap-4"
          >
            <div className="flex items-center gap-2">
              <Component className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">{p.name}</h2>
            </div>
            <p className="text-xs text-slate-500">{p.summary}</p>
            <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl flex flex-col gap-2">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Core Implementation Checklist:
              </span>
              {p.dos.map((d) => (
                <div key={d} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{d}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
