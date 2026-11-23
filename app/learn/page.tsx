import Link from "next/link";
import {
  GraduationCap,
  BookOpen,
  Keyboard,
  Component,
  Code2,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { EmeraldButton } from "@/components/ui/EmeraldButton";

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
    },
    {
      title: "Accessible Component Patterns",
      href: "/learn/components",
      icon: Component,
      desc: "Standard accessible blueprints for Modals, Dropdowns, Accordions, Tabs, and Toast notifications.",
      topics: ["Modal Focus Trapping", "ARIA Combobox", "Accessible Tabs", "Alert Live Regions"],
    },
    {
      title: "Keyboard & Focus Engineering",
      href: "/learn/keyboard",
      icon: Keyboard,
      desc: "Learn how to manage roving tabindex, visible focus indicators, skip links, and escape key dismissals.",
      topics: ["Focus Visibility", "Tab Sequence Order", "Keyboard Traps", "Virtual Cursors"],
    },
    {
      title: "WAI-ARIA Authoring Practices (APG)",
      href: "/learn/aria",
      icon: Code2,
      desc: "Understand the first rule of ARIA: do not use ARIA when native HTML can do the job.",
      topics: ["aria-label vs aria-labelledby", "aria-expanded", "aria-live status", "Role Conflicts"],
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-semibold uppercase tracking-wider mb-2">
            <GraduationCap className="w-3.5 h-3.5" />
            Mode 5 — Accessibility Learning Studio
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-editorial">
            Web Accessibility <span className="italic font-normal">Engineering Guides</span>
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
            Learn practical accessibility engineering from first principles. Master WCAG 2.2 success criteria, keyboard accessibility, and WAI-ARIA authoring practices.
          </p>
        </div>

        <EmeraldButton href="/demo" icon={<ArrowRight className="w-4 h-4" />}>
          Try Interactive Lab
        </EmeraldButton>
      </div>

      {/* Topics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sections.map((sec) => {
          const Icon = sec.icon;
          return (
            <Link
              key={sec.title}
              href={sec.href}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 transition-all flex flex-col gap-4 shadow-xs group"
            >
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Icon className="w-5 h-5" />
              </div>

              <div className="flex flex-col gap-1.5">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors flex items-center justify-between">
                  <span>{sec.title}</span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {sec.desc}
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-1.5">
                {sec.topics.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
