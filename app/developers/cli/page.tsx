import Link from "next/link";
import { Terminal, Copy, Download, ArrowRight } from "lucide-react";

export const metadata = {
  title: "webable CLI Tool — WebAble AI",
  description: "Automate accessibility scanning in your local development terminal and CI pipelines.",
};

export default function CliDocsPage() {
  const commands = [
    { cmd: "npx webable scan https://myapp.dev", desc: "Run quick accessibility scan on local or staging URL" },
    { cmd: "npx webable scan https://myapp.dev --mode deep", desc: "Execute deep interactive state exploration" },
    { cmd: "npx webable scan https://myapp.dev --output report.sarif", desc: "Generate SARIF format for GitHub Code Scanning" },
    { cmd: "npx webable compare baseline.json current.json", desc: "Fail CI if new accessibility regressions are introduced" },
  ];

  return (
    <div className="w-full flex flex-col bg-white dark:bg-[#121212] select-none">
      {/* Header Bar */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 p-8 sm:p-14 flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-600 rounded-none inline-block" />
          <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-semibold">
            FEATURE GROUP Q // DEVELOPER CLI TOOL
          </span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
          `webable` <span className="italic font-serif font-normal">Command-Line Interface</span>
        </h1>
        <p className="text-sm sm:text-base text-neutral-500 max-w-2xl leading-relaxed">
          Integrate deterministic axe-core audits directly into pre-commit hooks and local developer terminals.
        </p>
      </div>

      {/* Horizontal Spacer Band */}
      <div className="h-10 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center px-4 sm:px-6 font-mono text-[11px] text-neutral-400 uppercase tracking-wider">
        PACKAGE INSTALLATION // NPM GLOBAL SPECIFICATION
      </div>

      {/* Terminal Block */}
      <div className="p-8 border-b border-neutral-200 dark:border-neutral-800 bg-[#FAFAFA] dark:bg-[#161616]">
        <div className="border border-neutral-300 dark:border-neutral-700 bg-[#161616] p-6 text-neutral-200 font-mono text-xs">
          <div className="text-neutral-500 text-[10px] mb-2 uppercase tracking-wider">
            // TERMINAL INSTALLATION COMMAND
          </div>
          <div className="text-emerald-400 text-sm">
            npm install -g @webable/cli
          </div>
        </div>
      </div>

      {/* Horizontal Spacer Band */}
      <div className="h-10 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center px-4 sm:px-6 font-mono text-[11px] text-neutral-400 uppercase tracking-wider">
        COMMAND DIRECTORY // AVAILABLE SUBCOMMANDS
      </div>

      {/* Commands Table */}
      <div className="flex flex-col divide-y divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212]">
        {commands.map((c, idx) => (
          <div
            key={c.cmd}
            className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-neutral-50/50 dark:hover:bg-neutral-850/50 transition-colors"
          >
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs text-emerald-600 font-semibold">
                {c.cmd}
              </span>
              <p className="text-xs text-neutral-500 font-sans">
                {c.desc}
              </p>
            </div>

            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 shrink-0">
              SUBCOMMAND 0{idx + 1}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
