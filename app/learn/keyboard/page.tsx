import Link from "next/link";
import { ArrowLeft, Keyboard, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Keyboard Accessibility Guide — WebAble AI",
  description: "Learn how to ensure all interactive elements are fully operable with only a keyboard.",
};

export default function KeyboardGuidePage() {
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
          Keyboard Navigation <span className="italic font-normal">&amp;</span> Focus Management
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Keyboard accessibility is the cornerstone of web inclusion. Discover key rules for focus indicators and tab order.
        </p>
      </div>

      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col gap-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Rule 1: Never strip focus rings without high-contrast replacement
        </h2>
        <p className="text-xs text-slate-500">
          `outline: none` removes the default browser focus ring. Always provide an explicit `:focus-visible` ring using Tailwind CSS:
        </p>
        <pre className="p-4 rounded-xl bg-slate-950 text-emerald-400 font-mono text-xs overflow-x-auto">
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2
        </pre>
      </div>

      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col gap-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Rule 2: Avoid positive tabindex (tabIndex &gt; 0)
        </h2>
        <p className="text-xs text-slate-500">
          Positive tabindex disrupts the natural reading flow of the document. Use only `tabIndex={0}` to add an element to sequential focus navigation, or `tabIndex={-1}` for programmatic focus.
        </p>
      </div>
    </div>
  );
}
