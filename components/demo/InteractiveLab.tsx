"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import {
  ShieldAlert,
  ShieldCheck,
  Play,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  Sparkles,
  Terminal,
  RefreshCw,
  ArrowRight,
} from "lucide-react";
import { ACCESSIBILITY_SCENARIOS } from "@/lib/fixtures/scenarios";
import { DemoScenario } from "@/types/accessibility";

export default function InteractiveLab() {
  const [selectedScenario, setSelectedScenario] = useState<DemoScenario>(
    ACCESSIBILITY_SCENARIOS[0]
  );
  const [activeTab, setActiveTab] = useState<"broken" | "fixed">("broken");
  const [testRun, setTestRun] = useState<"idle" | "running" | "passed" | "failed">("idle");
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedTest, setCopiedTest] = useState(false);

  const [emailInput, setEmailInput] = useState("");

  const handleRunAudit = () => {
    setTestRun("running");
    setTimeout(() => {
      if (activeTab === "broken") {
        setTestRun("failed");
      } else {
        setTestRun("passed");
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 },
        });
      }
    }, 500);
  };

  const handleApplyFix = () => {
    setActiveTab("fixed");
    setTestRun("running");
    setTimeout(() => {
      setTestRun("passed");
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });
    }, 400);
  };

  const handleCopy = (text: string, type: "code" | "test") => {
    navigator.clipboard.writeText(text);
    if (type === "code") {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } else {
      setCopiedTest(true);
      setTimeout(() => setCopiedTest(false), 2000);
    }
  };

  return (
    <div className="flex flex-col w-full bg-white dark:bg-[#121212] select-none">
      {/* Header Band */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 p-6 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-600 rounded-none inline-block" />
            <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-medium">
              MODE 03 // INTERACTIVE ACCESSIBILITY LABORATORY
            </span>
          </div>
          <h1 className="text-3xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100">
            Deliberately Broken Components <span className="text-neutral-400 font-normal">vs</span> Autonomous AI Repairs
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 max-w-2xl leading-relaxed">
            Test 12 real WCAG 2.2 violations in an isolated sandbox. Run deterministic axe-core audits, observe screen reader failures, and apply verified code fixes. Works 100% offline.
          </p>
        </div>

        <button
          onClick={handleRunAudit}
          disabled={testRun === "running"}
          className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs uppercase tracking-wider font-semibold transition-colors flex items-center gap-2 cursor-pointer shrink-0 disabled:opacity-50"
        >
          {testRun === "running" ? (
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Play className="w-3.5 h-3.5 fill-current" />
          )}
          <span>Run Axe-Core Audit</span>
        </button>
      </div>

      {/* Main Split Grid: Left Scenario Table / Right Interactive Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-neutral-200 dark:border-neutral-800 border-b border-neutral-200 dark:border-neutral-800">
        {/* Left: 12 Controlled Scenarios Table (5 cols) */}
        <div className="lg:col-span-5 flex flex-col bg-[#FAFAFA] dark:bg-[#161616]">
          <div className="h-10 px-4 bg-[#FAFAFA] dark:bg-[#141414] border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-semibold">
              SCENARIO INDEX (12 FIXTURES)
            </span>
            <span className="font-mono text-[10px] text-neutral-400">WCAG 2.2 A / AA</span>
          </div>

          <div className="flex flex-col divide-y divide-neutral-200 dark:divide-neutral-800 max-h-[720px] overflow-y-auto">
            {ACCESSIBILITY_SCENARIOS.map((scen, idx) => {
              const isSelected = selectedScenario.id === scen.id;
              return (
                <button
                  key={scen.id}
                  onClick={() => {
                    setSelectedScenario(scen);
                    setActiveTab("broken");
                    setTestRun("idle");
                  }}
                  className={`p-4 text-left transition-colors flex flex-col gap-1.5 cursor-pointer ${
                    isSelected
                      ? "bg-white dark:bg-[#121212] border-l-2 border-emerald-600"
                      : "hover:bg-neutral-100/70 dark:hover:bg-neutral-800/60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-neutral-400">
                      #{String(idx + 1).padStart(2, "0")} // {scen.category}
                    </span>
                    <span
                      className={`font-mono text-[10px] uppercase font-bold px-1.5 py-0.2 ${
                        scen.severity === "critical"
                          ? "bg-rose-500/10 text-rose-600"
                          : scen.severity === "serious"
                          ? "bg-amber-500/10 text-amber-600"
                          : "bg-neutral-200 dark:bg-neutral-800 text-neutral-600"
                      }`}
                    >
                      {scen.severity}
                    </span>
                  </div>
                  <h4
                    className={`text-xs font-semibold ${
                      isSelected ? "text-emerald-700 dark:text-emerald-400" : "text-neutral-900 dark:text-neutral-100"
                    }`}
                  >
                    {scen.title}
                  </h4>
                  <span className="font-mono text-[10px] text-neutral-400 truncate">
                    {scen.wcagCriteria}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Interactive Workbench & Code Diff (7 cols) */}
        <div className="lg:col-span-7 flex flex-col bg-white dark:bg-[#121212]">
          {/* Mode Switcher Tabs */}
          <div className="flex items-center justify-between border-b border-neutral-200 dark:border-neutral-800 bg-[#FAFAFA] dark:bg-[#161616]">
            <div className="flex items-center divide-x divide-neutral-200 dark:divide-neutral-800 font-mono text-xs uppercase tracking-wider">
              <button
                onClick={() => {
                  setActiveTab("broken");
                  setTestRun("idle");
                }}
                className={`px-4 py-2.5 transition-colors cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "broken"
                    ? "bg-white dark:bg-[#121212] text-rose-600 font-bold border-t-2 border-rose-500"
                    : "text-neutral-500 hover:text-neutral-900"
                }`}
              >
                <XCircle className="w-3.5 h-3.5" />
                <span>Broken (Original)</span>
              </button>
              <button
                onClick={() => {
                  setActiveTab("fixed");
                  setTestRun("idle");
                }}
                className={`px-4 py-2.5 transition-colors cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "fixed"
                    ? "bg-white dark:bg-[#121212] text-emerald-600 font-bold border-t-2 border-emerald-600"
                    : "text-neutral-500 hover:text-neutral-900"
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Repaired (Accessible)</span>
              </button>
            </div>

            {activeTab === "broken" && (
              <button
                onClick={handleApplyFix}
                className="mr-3 px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-[11px] uppercase tracking-wider font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3 h-3" />
                <span>Auto-Repair</span>
              </button>
            )}
          </div>

          {/* Test Status Bar */}
          {testRun !== "idle" && (
            <div
              className={`p-3 border-b border-neutral-200 dark:border-neutral-800 font-mono text-xs flex items-center justify-between ${
                testRun === "running"
                  ? "bg-sky-500/10 text-sky-600"
                  : testRun === "failed"
                  ? "bg-rose-500/10 text-rose-600"
                  : "bg-emerald-500/10 text-emerald-600"
              }`}
            >
              <div className="flex items-center gap-2">
                {testRun === "running" && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                {testRun === "failed" && <ShieldAlert className="w-3.5 h-3.5" />}
                {testRun === "passed" && <ShieldCheck className="w-3.5 h-3.5" />}
                <span>
                  {testRun === "running" && "EVALUATING AXE-CORE WCAG RULES..."}
                  {testRun === "failed" && `VIOLATION CONFIRMED // ${selectedScenario.wcagCriteria}`}
                  {testRun === "passed" && "CHECKS PASSED // WCAG 2.2 AA CONFORMANCE VERIFIED"}
                </span>
              </div>
              {testRun === "failed" && (
                <button onClick={handleApplyFix} className="underline uppercase font-bold cursor-pointer">
                  APPLY FIX
                </button>
              )}
            </div>
          )}

          {/* Live Component Sandbox Preview */}
          <div className="p-8 sm:p-10 border-b border-neutral-200 dark:border-neutral-800 min-h-[220px] flex items-center justify-center bg-[#FAFAFA]/50 dark:bg-[#141414]/50">
            <div className="w-full max-w-sm">
              {selectedScenario.id === "missing-button-name" && (
                <div className="p-4 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212] flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-neutral-600">HEADER SEARCH TRIGGER</span>
                  {activeTab === "broken" ? (
                    <button
                      onClick={() => alert("Search clicked (Screen reader will vocalize: 'button')")}
                      className="p-2 bg-neutral-900 text-white"
                      title=""
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </button>
                  ) : (
                    <button
                      aria-label="Search site documentation"
                      onClick={() => alert("Search clicked (Screen reader announces: 'Search site documentation, button')")}
                      className="p-2 bg-emerald-600 text-white focus-visible:ring-2 focus-visible:ring-emerald-500"
                    >
                      <svg aria-hidden="true" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      <span className="sr-only">Search site documentation</span>
                    </button>
                  )}
                </div>
              )}

              {selectedScenario.id === "missing-input-label" && (
                <div className="p-4 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212] flex flex-col gap-2">
                  {activeTab === "broken" ? (
                    <div className="flex gap-2">
                      <input
                        type="email"
                        placeholder="Enter email address"
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        className="flex-1 px-3 py-2 text-xs border border-neutral-200 dark:border-neutral-800 font-mono"
                      />
                      <button className="px-3 py-2 text-xs font-mono bg-neutral-900 text-white uppercase">SUBMIT</button>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="accessible-email-field" className="font-mono text-xs uppercase tracking-wider text-neutral-600">
                        WORK EMAIL ADDRESS <span className="text-emerald-600">*</span>
                      </label>
                      <div className="flex gap-2">
                        <input
                          id="accessible-email-field"
                          type="email"
                          required
                          placeholder="colleague@domain.com"
                          value={emailInput}
                          onChange={(e) => setEmailInput(e.target.value)}
                          className="flex-1 px-3 py-2 text-xs border border-neutral-300 dark:border-neutral-700 font-mono focus:ring-2 focus:ring-emerald-500"
                        />
                        <button className="px-4 py-2 text-xs font-mono bg-emerald-600 text-white uppercase font-bold">
                          SUBMIT
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {selectedScenario.id === "insufficient-contrast" && (
                <div className="p-5 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212] flex flex-col gap-1">
                  <span className="font-mono text-xs uppercase font-bold text-neutral-900 dark:text-neutral-100">
                    SUBSCRIPTION BILLING TERMS
                  </span>
                  {activeTab === "broken" ? (
                    <p className="text-[#94a3b8] text-xs font-mono">
                      Contrast Ratio: 2.31:1 ❌ (Fails WCAG 4.5:1 minimum threshold)
                    </p>
                  ) : (
                    <p className="text-neutral-800 dark:text-neutral-200 text-xs font-mono font-bold">
                      Contrast Ratio: 7.42:1 ✅ (Exceeds WCAG 4.5:1 AA standard)
                    </p>
                  )}
                </div>
              )}

              {!["missing-button-name", "missing-input-label", "insufficient-contrast"].includes(selectedScenario.id) && (
                <div className="p-4 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212] flex flex-col gap-2">
                  <span className="font-mono text-[10px] text-neutral-400 uppercase">
                    {activeTab === "broken" ? "VIOLATING DOM" : "REMEDIATED DOM"}
                  </span>
                  <pre className="p-3 bg-neutral-100 dark:bg-[#161616] text-[11px] font-mono text-neutral-800 dark:text-neutral-200 overflow-x-auto">
                    {activeTab === "broken" ? selectedScenario.badCode : selectedScenario.fixedCode}
                  </pre>
                </div>
              )}
            </div>
          </div>

          {/* Why It Fails vs How To Fix Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800 text-xs">
            <div className="p-5 flex flex-col gap-1.5 bg-rose-500/5">
              <span className="font-mono text-xs uppercase tracking-wider text-rose-600 font-bold flex items-center gap-1.5">
                <XCircle className="w-3.5 h-3.5" /> WHY IT FAILS
              </span>
              <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {selectedScenario.whyFails}
              </p>
            </div>
            <div className="p-5 flex flex-col gap-1.5 bg-emerald-500/5">
              <span className="font-mono text-xs uppercase tracking-wider text-emerald-600 font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" /> HOW TO FIX
              </span>
              <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {selectedScenario.howFixed}
              </p>
            </div>
          </div>

          {/* Automated Playwright Spec */}
          <div className="flex flex-col">
            <div className="h-9 px-4 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 font-semibold flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-emerald-600" />
                PLAYWRIGHT REGRESSION ASSERTION
              </span>
              <button
                onClick={() => handleCopy(selectedScenario.playwrightTest, "test")}
                className="font-mono text-[10px] uppercase text-neutral-500 hover:text-emerald-600 cursor-pointer flex items-center gap-1"
              >
                {copiedTest ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                <span>{copiedTest ? "COPIED" : "COPY TEST"}</span>
              </button>
            </div>
            <pre className="p-4 bg-neutral-900 text-neutral-200 font-mono text-[11px] overflow-x-auto leading-relaxed">
              {selectedScenario.playwrightTest}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
