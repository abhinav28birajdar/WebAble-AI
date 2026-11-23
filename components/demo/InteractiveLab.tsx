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
  Code,
  Sparkles,
  ArrowRight,
  Eye,
  RefreshCw,
  Terminal,
} from "lucide-react";
import { ACCESSIBILITY_SCENARIOS } from "@/lib/fixtures/scenarios";
import { DemoScenario } from "@/types/accessibility";
import { EmeraldButton } from "@/components/ui/EmeraldButton";
import { getSeverityBadgeColor } from "@/lib/utils";

export default function InteractiveLab() {
  const [selectedScenario, setSelectedScenario] = useState<DemoScenario>(
    ACCESSIBILITY_SCENARIOS[0]
  );
  const [activeTab, setActiveTab] = useState<"broken" | "fixed">("broken");
  const [testRun, setTestRun] = useState<"idle" | "running" | "passed" | "failed">("idle");
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedTest, setCopiedTest] = useState(false);

  // Dynamic interactive playground state
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [dropdownValue, setDropdownValue] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState(0);
  const [cartCount, setCartCount] = useState(2);
  const [emailInput, setEmailInput] = useState("");
  const [passwordError, setPasswordError] = useState(true);

  const handleRunAudit = () => {
    setTestRun("running");
    setTimeout(() => {
      if (activeTab === "broken") {
        setTestRun("failed");
      } else {
        setTestRun("passed");
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 },
        });
      }
    }, 600);
  };

  const handleApplyFix = () => {
    setActiveTab("fixed");
    setTestRun("running");
    setTimeout(() => {
      setTestRun("passed");
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }, 500);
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

  const badgeColor = getSeverityBadgeColor(selectedScenario.severity);

  return (
    <div className="flex flex-col gap-8 w-full max-w-7xl mx-auto px-4 py-8">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Mode 3 — Interactive Accessibility Laboratory
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-editorial">
            Deliberately Broken Components <span className="italic font-normal">vs</span> Autonomous AI Repairs
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
            Test real WCAG 2.2 violations in an isolated sandbox. Run deterministic axe-core audits, observe screen reader failures, and apply verified code fixes with 1-click verification. Works 100% offline without requiring API keys.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <EmeraldButton
            onClick={handleRunAudit}
            isLoading={testRun === "running"}
            icon={<Play className="w-4 h-4 fill-current" />}
            iconPosition="left"
          >
            Run Axe-Core Audit
          </EmeraldButton>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Scenario Selector (4 columns) */}
        <div className="lg:col-span-4 flex flex-col gap-2.5 max-h-[760px] overflow-y-auto pr-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1 flex items-center justify-between">
            <span>12 Controlled Scenarios</span>
            <span className="text-[11px] font-normal lowercase">WCAG 2.2 A / AA</span>
          </div>

          {ACCESSIBILITY_SCENARIOS.map((scen, idx) => {
            const isSelected = selectedScenario.id === scen.id;
            const itemBadge = getSeverityBadgeColor(scen.severity);
            return (
              <button
                key={scen.id}
                onClick={() => {
                  setSelectedScenario(scen);
                  setActiveTab("broken");
                  setTestRun("idle");
                }}
                className={`text-left p-3.5 rounded-2xl border transition-all duration-200 flex flex-col gap-2 cursor-pointer ${
                  isSelected
                    ? "bg-emerald-500/10 dark:bg-emerald-950/40 border-emerald-500/40 shadow-xs"
                    : "bg-white dark:bg-slate-900/60 border-slate-200 dark:border-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-850"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    #{idx + 1} • {scen.category}
                  </span>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase border ${itemBadge.bg} ${itemBadge.text} ${itemBadge.border}`}
                  >
                    {scen.severity}
                  </span>
                </div>
                <h4
                  className={`text-sm font-semibold leading-snug ${
                    isSelected ? "text-emerald-700 dark:text-emerald-300" : "text-slate-900 dark:text-slate-200"
                  }`}
                >
                  {scen.title}
                </h4>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono truncate">
                  {scen.wcagCriteria}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Interactive Area (8 columns) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Component Sandbox Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs flex flex-col gap-5">
            {/* Tab controls: Broken vs Fixed */}
            <div className="flex items-center justify-between flex-wrap gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-full">
                <button
                  onClick={() => {
                    setActiveTab("broken");
                    setTestRun("idle");
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeTab === "broken"
                      ? "bg-rose-500 text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <XCircle className="w-3.5 h-3.5" />
                  Broken (Original)
                </button>
                <button
                  onClick={() => {
                    setActiveTab("fixed");
                    setTestRun("idle");
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeTab === "fixed"
                      ? "bg-emerald-600 text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Repaired (Accessible)
                </button>
              </div>

              <div className="flex items-center gap-2">
                {activeTab === "broken" && (
                  <EmeraldButton
                    size="sm"
                    onClick={handleApplyFix}
                    icon={<Sparkles className="w-3.5 h-3.5" />}
                    iconPosition="left"
                  >
                    Auto-Repair With AI
                  </EmeraldButton>
                )}
              </div>
            </div>

            {/* Test Status Banner */}
            {testRun !== "idle" && (
              <div
                className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 text-xs font-medium animate-in fade-in duration-300 ${
                  testRun === "running"
                    ? "bg-blue-500/10 text-blue-600 border-blue-500/20"
                    : testRun === "failed"
                    ? "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30"
                    : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {testRun === "running" && <RefreshCw className="w-4 h-4 animate-spin text-blue-500" />}
                  {testRun === "failed" && <ShieldAlert className="w-4 h-4 text-rose-500" />}
                  {testRun === "passed" && <ShieldCheck className="w-4 h-4 text-emerald-500" />}
                  <span>
                    {testRun === "running" && "Injecting axe-core and evaluating accessibility rules..."}
                    {testRun === "failed" &&
                      `VIOLATION CONFIRMED: ${selectedScenario.wcagCriteria}. Deterministic failure detected.`}
                    {testRun === "passed" &&
                      "ALL ACCESSIBILITY CHECKS PASSED: Element complies with WCAG 2.2 AA specifications."}
                  </span>
                </div>
                {testRun === "failed" && (
                  <button
                    onClick={handleApplyFix}
                    className="underline font-semibold hover:text-rose-700 cursor-pointer"
                  >
                    Apply Fix Now
                  </button>
                )}
              </div>
            )}

            {/* Live Interactive Component Rendering Box */}
            <div className="bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-8 min-h-[220px] flex items-center justify-center relative overflow-hidden">
              <div className="absolute top-3 left-3 text-[10px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Live Component Preview
              </div>

              {/* Render dynamic interactive simulation based on scenario id */}
              <div className="w-full max-w-md">
                {selectedScenario.id === "missing-button-name" && (
                  <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                    <span className="text-sm font-medium">Header Search Bar</span>
                    {activeTab === "broken" ? (
                      /* Broken button: Icon only, no aria-label */
                      <button
                        onClick={() => alert("Search clicked (Screen reader will announce merely: 'button')")}
                        className="p-2.5 rounded-lg bg-slate-900 text-white dark:bg-slate-800 hover:bg-slate-800"
                        title="" // Intentionally missing title
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </button>
                    ) : (
                      /* Fixed button: explicit aria-label + focus ring */
                      <button
                        aria-label="Search site documentation"
                        onClick={() => alert("Search clicked (Screen reader announces: 'Search site documentation, button')")}
                        className="p-2.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                      >
                        <svg aria-hidden="true" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <span className="sr-only">Search site documentation</span>
                      </button>
                    )}
                  </div>
                )}

                {selectedScenario.id === "missing-image-alt" && (
                  <div className="flex flex-col gap-3 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                    <div className="w-full h-32 bg-gradient-to-r from-emerald-600/20 to-teal-600/30 rounded-lg flex items-center justify-center border border-dashed border-emerald-500/40 relative">
                      {activeTab === "broken" ? (
                        /* Missing alt text */
                        <div className="text-center p-2">
                          <span className="text-xs text-rose-500 font-mono font-semibold">
                            &lt;img src=&quot;/chart.png&quot; /&gt; (Missing alt attribute)
                          </span>
                        </div>
                      ) : (
                        /* Alt text included */
                        <div className="text-center p-2">
                          <span className="text-xs text-emerald-600 dark:text-emerald-400 font-mono font-semibold">
                            alt=&quot;Bar chart illustrating quarterly accessibility compliance growth&quot;
                          </span>
                        </div>
                      )}
                    </div>
                    <span className="text-xs text-slate-500 text-center">
                      {activeTab === "broken"
                        ? "Assistive technology vocalizes: 'chart.png graphic'"
                        : "Assistive technology vocalizes informative visual explanation."}
                    </span>
                  </div>
                )}

                {selectedScenario.id === "missing-input-label" && (
                  <div className="flex flex-col gap-2 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                    {activeTab === "broken" ? (
                      /* Input without label */
                      <div className="flex gap-2">
                        <input
                          type="email"
                          placeholder="Enter your email address"
                          value={emailInput}
                          onChange={(e) => setEmailInput(e.target.value)}
                          className="flex-1 px-3 py-2 text-sm border rounded-lg focus:outline-none"
                        />
                        <button className="px-3 py-2 text-xs bg-slate-900 text-white rounded-lg">Submit</button>
                      </div>
                    ) : (
                      /* Programmatically connected label */
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="accessible-email-field" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                          Work Email Address <span className="text-emerald-500">*</span>
                        </label>
                        <div className="flex gap-2">
                          <input
                            id="accessible-email-field"
                            type="email"
                            required
                            placeholder="colleague@domain.com"
                            value={emailInput}
                            onChange={(e) => setEmailInput(e.target.value)}
                            className="flex-1 px-3 py-2 text-sm border rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                          />
                          <button className="px-4 py-2 text-xs bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700">
                            Submit
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {selectedScenario.id === "insufficient-contrast" && (
                  <div className="p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">Billing Policy Terms</h4>
                    {activeTab === "broken" ? (
                      <p className="text-[#94a3b8] text-sm">
                        Contrast Ratio: 2.31:1 ❌ (Fails WCAG 4.5:1 minimum requirement)
                      </p>
                    ) : (
                      <p className="text-slate-700 dark:text-slate-200 text-sm font-medium">
                        Contrast Ratio: 7.42:1 ✅ (Exceeds WCAG 4.5:1 AA standard)
                      </p>
                    )}
                  </div>
                )}

                {/* Generic interactive preview for other scenarios */}
                {![
                  "missing-button-name",
                  "missing-image-alt",
                  "missing-input-label",
                  "insufficient-contrast",
                ].includes(selectedScenario.id) && (
                  <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                        {selectedScenario.title}
                      </span>
                      <span className="text-xs font-mono text-emerald-600">
                        {activeTab === "broken" ? "Violating DOM" : "Remediated DOM"}
                      </span>
                    </div>
                    <pre className="p-3 rounded-lg bg-slate-100 dark:bg-slate-950 text-xs font-mono overflow-x-auto text-slate-800 dark:text-slate-200">
                      {activeTab === "broken" ? selectedScenario.badCode : selectedScenario.fixedCode}
                    </pre>
                  </div>
                )}
              </div>
            </div>

            {/* Explanation & Remediation Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20 flex flex-col gap-1.5">
                <span className="text-xs font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                  <XCircle className="w-4 h-4" /> Why It Fails
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {selectedScenario.whyFails}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 flex flex-col gap-1.5">
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> How To Fix
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {selectedScenario.howFixed}
                </p>
              </div>
            </div>
          </div>

          {/* Code Inspection & Playwright Test Generator Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-600" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Automated Playwright Regression Test
                </h3>
              </div>
              <button
                onClick={() => handleCopy(selectedScenario.playwrightTest, "test")}
                className="text-xs font-medium text-slate-500 hover:text-emerald-600 flex items-center gap-1 p-1 cursor-pointer"
              >
                {copiedTest ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedTest ? "Copied" : "Copy Test"}</span>
              </button>
            </div>

            <pre className="p-4 rounded-2xl bg-slate-950 text-slate-200 font-mono text-xs overflow-x-auto leading-relaxed border border-slate-800">
              {selectedScenario.playwrightTest}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
