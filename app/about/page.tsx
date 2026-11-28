import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";

export const metadata = {
  title: "About WebAble AI — Built by Abhinav",
  description: "Learn about the mission of WebAble AI and its creator, Abhinav Birajdar.",
};

export default function AboutPage() {
  return (
    <div className="w-full flex flex-col bg-white dark:bg-[#121212] select-none">
      {/* Header Bar */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 p-8 sm:p-14 flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-600 rounded-none inline-block" />
          <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-semibold">
            MISSION &amp; CREATOR // ABOUT
          </span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
          Building a web <span className="italic font-serif font-normal">everyone</span> can use.
        </h1>
        <p className="text-sm sm:text-base text-neutral-500 max-w-2xl leading-relaxed">
          Making web accessibility engineering intuitive, automated, and mathematically verifiable for developers worldwide.
        </p>
      </div>

      {/* Horizontal Spacer Band */}
      <div className="h-10 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center px-4 sm:px-6 font-mono text-[11px] text-neutral-400 uppercase tracking-wider">
        PRINCIPAL ARCHITECT &amp; AUTHOR // REPOSITORY SPECIFICATION
      </div>

      {/* Creator Profile Section in Architectural Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212]">
        {/* Left Column: Creator Avatar (4 cols) */}
        <div className="md:col-span-4 p-8 flex flex-col items-center justify-center gap-4 bg-[#FAFAFA] dark:bg-[#161616]">
          <div className="relative w-36 h-36 border border-neutral-300 dark:border-neutral-700 overflow-hidden">
            <Image
              src="/Profile image.jpg"
              alt="Abhinav Birajdar"
              width={144}
              height={144}
              className="object-cover"
              priority
            />
          </div>
          <div className="flex flex-col items-center text-center">
            <span className="font-mono text-xs uppercase tracking-wider font-semibold text-neutral-900 dark:text-white">
              Abhinav Birajdar
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
              Architect &amp; Lead Engineer
            </span>
          </div>
        </div>

        {/* Right Column: Bio & Repository Information (8 cols) */}
        <div className="md:col-span-8 p-8 flex flex-col justify-between gap-8">
          <div className="flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-wider text-emerald-600 font-semibold">
              ENGINEERING PHILOSOPHY
            </span>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Software engineer passionate about AI systems, browser automation, and digital accessibility. Created WebAble AI to eliminate the gap between automated testing and source code remediation.
            </p>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Traditional accessibility tools provide passive lists of errors without actionable guidance. WebAble AI combines deterministic headless Chromium execution, official axe-core rule evaluation, and AST-safe AI code repair to deliver verified patches directly to developer workflows.
            </p>
          </div>

          <div className="flex flex-col gap-3 pt-6 border-t border-neutral-200 dark:border-neutral-800">
            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
              CONNECTED REPOSITORIES &amp; PROFILES
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://github.com/abhinav28birajdar/WebAble-AI"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 border border-neutral-200 dark:border-neutral-800 hover:border-emerald-600 hover:text-emerald-600 font-mono text-xs uppercase tracking-wider transition-colors flex items-center gap-2"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>abhinav28birajdar/WebAble-AI</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://github.com/abhinav28birajdar"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 border border-neutral-200 dark:border-neutral-800 hover:border-emerald-600 hover:text-emerald-600 font-mono text-xs uppercase tracking-wider transition-colors flex items-center gap-2"
              >
                <span>Creator Profile ↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Spacer Band */}
      <div className="h-10 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center px-4 sm:px-6 font-mono text-[11px] text-neutral-400 uppercase tracking-wider">
        KEY ENGINEERING PRINCIPLES // 4 PILLARS
      </div>

      {/* 3 Core Principles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212]">
        <div className="p-6 flex flex-col gap-3">
          <span className="font-mono text-[10px] text-emerald-600 uppercase tracking-wider font-semibold">
            01 // DETERMINISTIC GROUNDING
          </span>
          <h3 className="font-mono text-xs uppercase tracking-wider font-semibold text-neutral-900 dark:text-neutral-100">
            Never Fabricate Violations
          </h3>
          <p className="text-xs text-neutral-500 leading-relaxed font-sans">
            Every reported violation originates from official axe-core evaluation in real browser DOMs. No imagined errors or hallucinated numbers.
          </p>
        </div>

        <div className="p-6 flex flex-col gap-3">
          <span className="font-mono text-[10px] text-emerald-600 uppercase tracking-wider font-semibold">
            02 // AST INTEGRITY
          </span>
          <h3 className="font-mono text-xs uppercase tracking-wider font-semibold text-neutral-900 dark:text-neutral-100">
            Syntactically Safe Repairs
          </h3>
          <p className="text-xs text-neutral-500 leading-relaxed font-sans">
            AI code patches are verified through TypeScript/JSX AST parsers and Playwright regression fixtures before being presented for review.
          </p>
        </div>

        <div className="p-6 flex flex-col gap-3">
          <span className="font-mono text-[10px] text-emerald-600 uppercase tracking-wider font-semibold">
            03 // ZERO PERSISTENCE
          </span>
          <h3 className="font-mono text-xs uppercase tracking-wider font-semibold text-neutral-900 dark:text-neutral-100">
            Zero Database Policy
          </h3>
          <p className="text-xs text-neutral-500 leading-relaxed font-sans">
            Your source code and URLs never touch a persistent database. Scans and patches exist only in memory during your active developer session.
          </p>
        </div>
      </div>
    </div>
  );
}
