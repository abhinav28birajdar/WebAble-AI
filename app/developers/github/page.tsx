import Link from "next/link";
import { Terminal, ArrowRight, ShieldCheck } from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { EmeraldButton } from "@/components/ui/EmeraldButton";

export const metadata = {
  title: "GitHub Actions CI Integration — WebAble AI",
  description: "Automate accessibility regressions in GitHub pull requests with SARIF report uploads.",
};

export default function GitHubCiPage() {
  const workflowYaml = `name: Accessibility CI Audit

on:
  pull_request:
    branches: [main]

jobs:
  accessibility:
    name: WebAble AI Scan
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: Install dependencies & Start Preview Server
        run: |
          npm ci
          npm run build
          npm run start &
          npx wait-on http://localhost:3000

      - name: Run WebAble Accessibility Audit
        run: npx @webable/cli scan http://localhost:3000 --output report.sarif

      - name: Upload SARIF to GitHub Security Code Scanning
        uses: github/codeql-action/upload-sarif@v3
        if: always()
        with:
          sarif_file: report.sarif`;

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 flex flex-col gap-8">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-semibold uppercase tracking-wider mb-2">
          <GithubIcon className="w-3.5 h-3.5" />
          Feature Group P — GitHub Actions CI Integration
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-editorial">
          Continuous Accessibility <span className="italic font-normal">CI Workflow</span>
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
          Fail pull requests that introduce new accessibility barriers. Automatically upload SARIF results to the GitHub Security tab.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-slate-500">.github/workflows/accessibility.yml</span>
          <a
            href="https://github.com/abhinav28birajdar/WebAble-AI"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-emerald-600 hover:underline"
          >
            View Repo on GitHub ↗
          </a>
        </div>
        <pre className="p-5 rounded-2xl bg-slate-950 text-slate-200 font-mono text-xs overflow-x-auto leading-relaxed border border-slate-800">
          {workflowYaml}
        </pre>
      </div>
    </div>
  );
}
