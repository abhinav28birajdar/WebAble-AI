import Link from "next/link";
import {
  GraduationCap,
  BookOpen,
  Keyboard,
  Component,
  Code2,
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

export const metadata = {
  title: "Accessibility Learning Studio — WebAble AI",
  description: "Comprehensive guides to WCAG 2.2 principles, accessible component design, keyboard navigation, and WAI-ARIA authoring practices.",
};

export default function LearnPage() {
  const sections = [
    {
      title: "WCAG 2.2 Core Principles",
      href: "/learn/wcag",
      icon: ShieldCheck,
      desc: "Deep dive into Perceivable, Operable, Understandable, and Robust (POUR) criteria with realistic code failures.",
      topics: ["1.4.3 Contrast", "2.1.1 Keyboard", "2.4.7 Focus Visible", "4.1.2 Name, Role, Value"],
      code: "MODULE 01",
    },
    {
      title: "Accessible Component Patterns",
      href: "/learn/components",
      icon: Component,
      desc: "Standard accessible blueprints for Modals, Dropdowns, Accordions, Tabs, and Toast notifications.",
      topics: ["Modal Focus Trapping", "ARIA Combobox", "Accessible Tabs", "Alert Live Regions"],
      code: "MODULE 02",
    },
    {
      title: "Keyboard & Focus Engineering",
      href: "/learn/keyboard",
      icon: Keyboard,
      desc: "Learn how to manage roving tabindex, visible focus indicators, skip links, and escape key dismissals.",
      topics: ["Focus Visibility", "Tab Sequence Order", "Keyboard Traps", "Virtual Cursors"],
      code: "MODULE 03",
    },
    {
      title: "WAI-ARIA Authoring Practices (APG)",
      href: "/learn/aria",
      icon: Code2,
      desc: "Understand the first rule of ARIA: do not use ARIA when native HTML can do the job.",
      topics: ["aria-label vs aria-labelledby", "aria-expanded", "aria-live status", "Role Conflicts"],
      code: "MODULE 04",
    },
  ];

  return (
    <div className="w-full flex flex-col bg-white dark:bg-[#121212] select-none">
      {/* Header Bar */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 p-8 sm:p-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-600 rounded-none inline-block" />
            <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-semibold">
              MODE 5 // ACCESSIBILITY LEARNING STUDIO
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
            Web Accessibility <span className="italic font-serif font-normal">Engineering Guides</span>
          </h1>
          <p className="text-sm sm:text-base text-neutral-500 max-w-2xl leading-relaxed">
            Learn practical accessibility engineering from first principles. Master WCAG 2.2 success criteria, keyboard accessibility, and WAI-ARIA authoring practices.
          </p>
        </div>

        <Link
          href="/demo"
          className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs uppercase tracking-wider transition-colors flex items-center gap-2 shrink-0"
        >
          <span>TRY INTERACTIVE LAB</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Horizontal Spacer Band */}
      <div className="h-10 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center px-4 sm:px-6 font-mono text-[11px] text-neutral-400 uppercase tracking-wider">
        CURRICULUM DIRECTORY // 4 CORE LEARNING MODULES
      </div>

      {/* 2x2 Architectural Grid Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212]">
        {sections.map((sec) => {
          const Icon = sec.icon;
          return (
            <Link
              key={sec.title}
              href={sec.href}
              className="p-8 flex flex-col justify-between gap-6 hover:bg-neutral-50/70 dark:hover:bg-neutral-850/50 transition-colors group border-b border-neutral-200 dark:border-neutral-800"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between font-mono text-xs">
                  <div className="flex items-center gap-2 text-neutral-500 group-hover:text-emerald-600 transition-colors">
                    <Icon className="w-4 h-4" />
                    <span className="font-semibold uppercase tracking-wider">{sec.code}</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-neutral-300 dark:text-neutral-600 group-hover:text-emerald-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                <h3 className="font-mono text-base uppercase tracking-wider font-semibold text-neutral-900 dark:text-neutral-100 group-hover:text-emerald-600 transition-colors">
                  {sec.title}
                </h3>

                <p className="text-xs text-neutral-500 leading-relaxed font-sans">
                  {sec.desc}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {sec.topics.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 border border-neutral-200 dark:border-neutral-800 bg-[#FAFAFA] dark:bg-[#161616] font-mono text-[10px] uppercase text-neutral-600 dark:text-neutral-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 font-mono text-[11px] text-neutral-400 uppercase tracking-wider flex items-center justify-between">
                <span>READ SPECIFICATION</span>
                <span className="group-hover:text-emerald-600 transition-colors">VIEW MODULE ↗</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
