import Link from "next/link";
import { ArrowLeft, Code2 } from "lucide-react";

export const metadata = {
  title: "ARIA Authoring Practices Guide — WebAble AI",
  description: "When and how to use WAI-ARIA attributes correctly without breaking native HTML semantics.",
};

export default function AriaGuidePage() {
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
          WAI-ARIA 1.2 <span className="italic font-serif font-normal">&amp;</span> APG Best Practices
        </h1>
        <p className="text-xs sm:text-sm text-neutral-500 max-w-2xl leading-relaxed">
          Accessible Rich Internet Applications (WAI-ARIA) bridge the gap for complex interactive JavaScript components.
        </p>
      </div>

      {/* Horizontal Spacer Band */}
      <div className="h-10 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center px-4 sm:px-6 font-mono text-[11px] text-neutral-400 uppercase tracking-wider">
        APG MANDATE // THE FIRST RULE OF ARIA
      </div>

      <div className="p-8 border-b border-neutral-200 dark:border-neutral-800 flex flex-col gap-4 bg-white dark:bg-[#121212]">
        <span className="font-mono text-[10px] text-emerald-600 uppercase tracking-wider font-semibold">
          RULE 01 // FIRST RULE OF ARIA
        </span>
        <blockquote className="p-4 bg-[#FAFAFA] dark:bg-[#161616] border-l-2 border-emerald-600 font-mono text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
          &quot;If you can use a native HTML element or attribute with the semantics and behavior you require already built in, then do so instead of re-purposing an element and adding an ARIA role, state or property to make it accessible.&quot; — W3C WAI
        </blockquote>
      </div>

      {/* Attributes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212]">
        <div className="p-8 flex flex-col gap-2">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-white">
            aria-label
          </span>
          <p className="text-xs text-neutral-500 leading-relaxed font-sans">
            Defines a string value that labels an interactive element when no visible text is available in the DOM.
          </p>
        </div>

        <div className="p-8 flex flex-col gap-2">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-white">
            aria-labelledby
          </span>
          <p className="text-xs text-neutral-500 leading-relaxed font-sans">
            References another element by ID that serves as the descriptive label for this element.
          </p>
        </div>
      </div>
    </div>
  );
}
