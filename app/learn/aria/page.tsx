import Link from "next/link";
import { ArrowLeft, Code2 } from "lucide-react";

export const metadata = {
  title: "ARIA Authoring Practices Guide — WebAble AI",
  description: "When and how to use WAI-ARIA attributes correctly without breaking native HTML semantics.",
};

export default function AriaGuidePage() {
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
          WAI-ARIA 1.2 <span className="italic font-normal">&amp;</span> APG Best Practices
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Accessible Rich Internet Applications (WAI-ARIA) bridge the gap for complex interactive JavaScript components.
        </p>
      </div>

      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col gap-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          The First Rule of ARIA
        </h2>
        <blockquote className="p-4 rounded-2xl bg-amber-500/10 border-l-4 border-amber-500 text-xs text-amber-900 dark:text-amber-200 leading-relaxed font-medium">
          &quot;If you can use a native HTML element or attribute with the semantics and behavior you require already built in, then do so instead of re-purposing an element and adding an ARIA role, state or property to make it accessible.&quot; — W3C WAI
        </blockquote>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col gap-2">
          <span className="text-xs font-bold text-slate-900 dark:text-white">aria-label</span>
          <p className="text-xs text-slate-500">
            Defines a string value that labels an interactive element when no visible text is available.
          </p>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col gap-2">
          <span className="text-xs font-bold text-slate-900 dark:text-white">aria-labelledby</span>
          <p className="text-xs text-slate-500">
            References another element by ID that serves as the label for this element.
          </p>
        </div>
      </div>
    </div>
  );
}
