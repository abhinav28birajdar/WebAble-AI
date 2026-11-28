import Link from "next/link";
import { Server, ArrowRight } from "lucide-react";

export const metadata = {
  title: "FastAPI REST API Reference — WebAble AI",
  description: "Stateless FastAPI REST API specifications, request models, and streaming endpoints.",
};

export default function ApiDocsPage() {
  const endpoints = [
    { method: "GET", path: "/api/v1/health", desc: "System health, Playwright Chromium status, and GenAI model availability" },
    { method: "POST", path: "/api/v1/scans/run", desc: "Execute synchronous bounded accessibility audit" },
    { method: "POST", path: "/api/v1/scans/stream", desc: "Server-Sent Events (SSE) streaming progress and live findings" },
    { method: "POST", path: "/api/v1/repairs/generate", desc: "Generate grounded AST source patch for a finding" },
    { method: "POST", path: "/api/v1/reports/sarif", desc: "Export audit results into OASIS SARIF v2.1.0 schema" },
  ];

  return (
    <div className="w-full flex flex-col bg-white dark:bg-[#121212] select-none">
      {/* Header Bar */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 p-8 sm:p-14 flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-600 rounded-none inline-block" />
          <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-semibold">
            FEATURE GROUP 35 // FASTAPI REST ARCHITECTURE
          </span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
          FastAPI Backend <span className="italic font-serif font-normal">Endpoints</span>
        </h1>
        <p className="text-sm sm:text-base text-neutral-500 max-w-2xl leading-relaxed">
          Stateless, request-scoped Python backend powering headless Playwright automation and Gemini AI code remediation.
        </p>
      </div>

      {/* Horizontal Spacer Band */}
      <div className="h-10 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center px-4 sm:px-6 font-mono text-[11px] text-neutral-400 uppercase tracking-wider">
        BASE PATH: /api/v1 // OPENAPI SPECIFICATION
      </div>

      {/* Endpoints Table in Architectural Grid */}
      <div className="flex flex-col divide-y divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212]">
        {endpoints.map((ep) => (
          <div
            key={ep.path}
            className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-neutral-50/50 dark:hover:bg-neutral-850/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <span
                className={`font-mono text-xs font-bold uppercase tracking-wider px-2 py-0.5 border ${
                  ep.method === "GET"
                    ? "border-sky-300 text-sky-600 bg-sky-50 dark:bg-sky-950/20"
                    : "border-emerald-300 text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20"
                }`}
              >
                {ep.method}
              </span>
              <code className="font-mono text-xs font-semibold text-neutral-900 dark:text-white">
                {ep.path}
              </code>
            </div>

            <p className="text-xs text-neutral-500 font-sans max-w-md">
              {ep.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
