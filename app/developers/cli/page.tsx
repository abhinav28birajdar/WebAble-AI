import Link from "next/link";
import { Terminal, Copy, Download, ArrowRight } from "lucide-react";
import { EmeraldButton } from "@/components/ui/EmeraldButton";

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
    <div className="w-full max-w-5xl mx-auto px-4 py-8 flex flex-col gap-8">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-semibold uppercase tracking-wider mb-2">
          <Terminal className="w-3.5 h-3.5" />
          Feature Group Q — Developer CLI Tool
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-editorial">
          `webable` <span className="italic font-normal">Command-Line Interface</span>
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
          Integrate deterministic axe-core audits directly into pre-commit hooks and local terminals.
        </p>
      </div>

      <div className="p-6 rounded-3xl bg-slate-950 text-slate-200 border border-slate-800 shadow-xl flex flex-col gap-4">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Installation &amp; Execution
        </span>
        <pre className="p-4 rounded-2xl bg-slate-900 text-emerald-400 font-mono text-sm overflow-x-auto border border-slate-800">
          npm install -g @webable/cli
        </pre>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col gap-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
          Command Reference
        </h3>
        <div className="flex flex-col divide-y divide-slate-100 dark:divide-slate-800">
          {commands.map((c) => (
            <div key={c.cmd} className="py-4 flex flex-col gap-1.5">
              <code className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                {c.cmd}
              </code>
              <span className="text-xs text-slate-500">{c.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
