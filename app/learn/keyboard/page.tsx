import Link from "next/link";
import { ArrowLeft, Keyboard, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Keyboard Accessibility Guide — WebAble AI",
  description: "Learn how to ensure all interactive elements are fully operable with only a keyboard.",
};

export default function KeyboardGuidePage() {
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
          Keyboard Navigation <span className="italic font-serif font-normal">&amp;</span> Focus Management
        </h1>
        <p className="text-xs sm:text-sm text-neutral-500 max-w-2xl leading-relaxed">
          Keyboard accessibility is the cornerstone of web inclusion. Master focus indicators and tab sequencing.
        </p>
      </div>

      {/* Horizontal Spacer Band */}
      <div className="h-10 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center px-4 sm:px-6 font-mono text-[11px] text-neutral-400 uppercase tracking-wider">
        KEYBOARD PRINCIPLES // FOCUS RINGS &amp; TAB INDEX
      </div>

      <div className="flex flex-col divide-y divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212]">
        <div className="p-8 flex flex-col gap-3">
          <span className="font-mono text-[10px] text-emerald-600 uppercase tracking-wider font-semibold">
            RULE 01 // FOCUS INDICATOR PRESERVATION
          </span>
          <h2 className="font-mono text-sm uppercase tracking-wider font-semibold text-neutral-900 dark:text-white">
            Never strip focus rings without high-contrast replacement
          </h2>
          <p className="text-xs text-neutral-500 font-sans leading-relaxed">
            `outline: none` removes the default browser focus ring. Always provide an explicit `:focus-visible` ring using Tailwind CSS:
          </p>
          <pre className="p-4 bg-[#161616] text-emerald-400 font-mono text-xs overflow-x-auto border border-neutral-800">
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2
          </pre>
        </div>

        <div className="p-8 flex flex-col gap-3">
          <span className="font-mono text-[10px] text-emerald-600 uppercase tracking-wider font-semibold">
            RULE 02 // SEQUENTIAL ORDER PRESERVATION
          </span>
          <h2 className="font-mono text-sm uppercase tracking-wider font-semibold text-neutral-900 dark:text-white">
            Avoid positive tabindex (tabIndex &gt; 0)
          </h2>
          <p className="text-xs text-neutral-500 font-sans leading-relaxed">
            Positive tabindex disrupts the natural reading flow of the document. Use only `tabIndex={0}` to add an element to sequential focus navigation, or `tabIndex={-1}` for programmatic focus.
          </p>
        </div>
      </div>
    </div>
  );
}
