import Link from "next/link";
import { Code2, Server, ArrowRight } from "lucide-react";

export const metadata = {
  title: "FastAPI REST API Reference — WebAble AI",
  description: "Stateless FastAPI REST API specifications, request models, and streaming endpoints.",
};

export default function ApiDocsPage() {
  const endpoints = [
    { method: "GET", path: "/api/v1/health", desc: "System health, Playwright Chromium status, and GenAI availability" },
    { method: "POST", path: "/api/v1/scans/run", desc: "Execute synchronous bounded accessibility audit" },
    { method: "POST", path: "/api/v1/scans/stream", desc: "Server-Sent Events (SSE) streaming progress and live findings" },
    { method: "POST", path: "/api/v1/repairs/generate", desc: "Generate grounded AST source patch for a finding" },
    { method: "POST", path: "/api/v1/reports/sarif", desc: "Export audit results into OASIS SARIF v2.1.0 schema" },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 flex flex-col gap-8">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-semibold uppercase tracking-wider mb-2">
          <Server className="w-3.5 h-3.5" />
          Feature Group 35 — FastAPI REST Architecture
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-editorial">
          FastAPI Backend <span className="italic font-normal">Endpoints</span>
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
          Stateless, request-scoped Python backend powering headless Playwright automation and Gemini AI code remediation.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col gap-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
          Base Path: `/api/v1`
        </h3>
        <div className="flex flex-col divide-y divide-slate-100 dark:divide-slate-800">
          {endpoints.map((ep) => (
            <div key={ep.path} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2.5">
                <span
                  className={`font-mono font-bold px-2 py-0.5 rounded text-[10px] ${
                    ep.method === "GET"
                      ? "bg-sky-500/10 text-sky-600 border border-sky-500/20"
                      : "bg-emerald-500/10 text-emerald-600 border border-emerald-500/20"
                  }`}
                >
                  {ep.method}
                </span>
                <code className="font-mono font-bold text-slate-800 dark:text-slate-200">
                  {ep.path}
                </code>
              </div>
              <span className="text-slate-500">{ep.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
