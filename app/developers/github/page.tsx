import Link from "next/link";
import { Terminal, ArrowRight, ShieldCheck } from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";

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
    <div className="w-full flex flex-col bg-white dark:bg-[#121212] select-none">
      {/* Header Bar */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 p-8 sm:p-14 flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-600 rounded-none inline-block" />
          <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-semibold">
            FEATURE GROUP P // GITHUB ACTIONS CI
          </span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
          GitHub Actions <span className="italic font-serif font-normal">CI Integration</span>
        </h1>
        <p className="text-sm sm:text-base text-neutral-500 max-w-2xl leading-relaxed">
          Upload standard OASIS SARIF results directly to your GitHub repository&apos;s Security &amp; Code Scanning tab.
        </p>
      </div>

      {/* Horizontal Spacer Band */}
      <div className="h-10 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center px-4 sm:px-6 font-mono text-[11px] text-neutral-400 uppercase tracking-wider">
        WORKFLOW DEFINITION // .github/workflows/accessibility.yml
      </div>

      {/* Code Viewer in Architectural Window */}
      <div className="p-8 border-b border-neutral-200 dark:border-neutral-800 bg-[#FAFAFA] dark:bg-[#161616]">
        <div className="border border-neutral-300 dark:border-neutral-700 bg-[#161616] p-6 text-neutral-200 font-mono text-xs overflow-x-auto leading-relaxed">
          <pre>{workflowYaml}</pre>
        </div>
      </div>
    </div>
  );
}
