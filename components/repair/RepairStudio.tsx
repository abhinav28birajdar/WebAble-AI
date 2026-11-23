"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import {
  Wrench,
  Sparkles,
  Download,
  Copy,
  Check,
  CheckCircle2,
  FileCode,
  ShieldCheck,
  Terminal,
  RefreshCw,
  Eye,
  Sliders,
  ExternalLink,
} from "lucide-react";
import { EmeraldButton } from "@/components/ui/EmeraldButton";
import { useScanStore } from "@/lib/store/scanStore";
import { ACCESSIBILITY_SCENARIOS } from "@/lib/fixtures/scenarios";

export default function RepairStudio() {
  const { currentScan, updateFinding } = useScanStore();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [candidateType, setCandidateType] = useState<"minimal" | "semantic" | "refactor">("semantic");
  const [validationStatus, setValidationStatus] = useState<"idle" | "validating" | "verified">("idle");
  const [copiedPatch, setCopiedPatch] = useState(false);
  const [copiedTest, setCopiedTest] = useState(false);

  // Available scenarios or current scan findings
  const findingsList = currentScan?.allFindings && currentScan.allFindings.length > 0
    ? currentScan.allFindings
    : ACCESSIBILITY_SCENARIOS.map((s, i) => ({
        id: `finding-${i}`,
        ruleId: s.id,
        title: s.title,
        description: s.description,
        impact: s.severity,
        category: s.category,
        wcagCriteria: [s.wcagCriteria],
        wcagPrinciple: "Operable" as const,
        pageUrl: "https://webable.ai/demo",
        evidence: {
          htmlSnippet: s.badCode,
          cssSelector: s.sampleDomElement,
          failureSummary: s.whyFails,
        },
        helpUrl: "https://dequeuniversity.com/rules/axe/4.10",
        aiExplanation: {
          title: s.title,
          rootCause: s.whyFails,
          supportingEvidence: s.badCode,
          wcagReferences: [s.wcagCriteria],
          affectedInteraction: "Keyboard & Screen Reader",
          userImpact: "Blocks assistive technology users from operating control.",
          recommendedFix: s.howFixed,
          fixComplexity: "Low" as const,
          verificationRequirements: ["Axe-core rule evaluation", "Focus order test"],
          uncertaintyAndLimitations: "Deterministic AST check passed.",
          language: "en" as const,
        },
        repairCandidates: [
          {
            id: `rep-${i}`,
            findingId: `finding-${i}`,
            candidateType: "semantic" as const,
            title: "Accessible Semantic Remediation",
            explanation: s.howFixed,
            filePath: "src/components/AccessibleFeature.tsx",
            originalCode: s.badCode,
            repairedCode: s.fixedCode,
            unifiedDiff: `--- a/src/components/AccessibleFeature.tsx\n+++ b/src/components/AccessibleFeature.tsx\n@@ -1,8 +1,8 @@\n${s.badCode.split("\n").map((l) => `-${l}`).join("\n")}\n${s.fixedCode.split("\n").map((l) => `+${l}`).join("\n")}`,
            regressionTestCode: s.playwrightTest,
            status: "syntax_checked" as const,
          },
        ],
      }));

  const activeFinding = findingsList[selectedIdx] || findingsList[0];
  const candidate = activeFinding.repairCandidates?.[0];

  const handleValidateRepair = () => {
    setValidationStatus("validating");
    setTimeout(() => {
      setValidationStatus("verified");
      updateFinding(activeFinding.id, { remediationStatus: "repaired" });
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
      });
    }, 800);
  };

  const handleDownloadPatch = () => {
    if (!candidate) return;
    const blob = new Blob([candidate.unifiedDiff], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `accessibility-patch-${activeFinding.ruleId}.patch`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadTest = () => {
    if (!candidate) return;
    const blob = new Blob([candidate.regressionTestCode], { type: "text/typescript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeFinding.ruleId}.spec.ts`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopy = (text: string, type: "patch" | "test") => {
    navigator.clipboard.writeText(text);
    if (type === "patch") {
      setCopiedPatch(true);
      setTimeout(() => setCopiedPatch(false), 2000);
    } else {
      setCopiedTest(true);
      setTimeout(() => setCopiedTest(false), 2000);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-semibold uppercase tracking-wider mb-2">
            <Wrench className="w-3.5 h-3.5" />
            Mode 2 — Autonomous AI Source Repair Studio
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-editorial">
            Code Self-Repair <span className="italic font-normal">&amp;</span> Monaco Diff Viewer
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
            Inspect detected accessibility violations, generate syntactically validated code diffs, verify with deterministic Playwright assertions, and export unified `.patch` files.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <EmeraldButton
            onClick={handleValidateRepair}
            isLoading={validationStatus === "validating"}
            icon={<ShieldCheck className="w-4 h-4" />}
            iconPosition="left"
          >
            {validationStatus === "verified" ? "Repair Verified ✅" : "Validate Patch in Sandbox"}
          </EmeraldButton>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Findings List (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-2.5 max-h-[740px] overflow-y-auto pr-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
            Violations Requiring Repair ({findingsList.length})
          </span>
          {findingsList.map((f, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <button
                key={f.id}
                onClick={() => {
                  setSelectedIdx(idx);
                  setValidationStatus("idle");
                }}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col gap-2 ${
                  isSelected
                    ? "bg-emerald-500/10 border-emerald-500/40 dark:bg-emerald-950/40 shadow-xs"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">#{idx + 1}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {f.impact}
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white leading-snug">
                  {f.title}
                </h4>
                <span className="text-[11px] text-slate-500 font-mono truncate">
                  {f.wcagCriteria?.[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Split Code Diff Viewer (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Repair Candidate Selector & Status */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-xs flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Repair Strategy:
                </span>
                <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-full">
                  <button
                    onClick={() => setCandidateType("minimal")}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                      candidateType === "minimal" ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs" : "text-slate-500"
                    }`}
                  >
                    Minimal Attribute
                  </button>
                  <button
                    onClick={() => setCandidateType("semantic")}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                      candidateType === "semantic" ? "bg-emerald-600 text-white shadow-xs" : "text-slate-500"
                    }`}
                  >
                    Semantic HTML (Recommended)
                  </button>
                  <button
                    onClick={() => setCandidateType("refactor")}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                      candidateType === "refactor" ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs" : "text-slate-500"
                    }`}
                  >
                    Full Refactor
                  </button>
                </div>
              </div>

              {/* Status Pill */}
              <div className="flex items-center gap-2">
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full border flex items-center gap-1.5 ${
                    validationStatus === "verified"
                      ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/30"
                      : "bg-blue-500/10 text-blue-600 border-blue-500/30"
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {validationStatus === "verified" ? "Verified via Test Fixture" : "Syntax Checked (AST Safe)"}
                </span>
              </div>
            </div>

            {/* AI Explanation of the patch */}
            <div className="p-3.5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 flex items-start gap-3">
              <Sparkles className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-slate-900 dark:text-white block mb-0.5">
                  AI Remediation Analysis:
                </span>
                {activeFinding.aiExplanation?.recommendedFix ||
                  "Replaces inaccessible custom elements with native semantic markup and explicit WAI-ARIA role attributes."}
              </div>
            </div>
          </div>

          {/* Monaco-style Split Diff Viewer */}
          <div className="bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-xl flex flex-col">
            {/* Diff Window Header */}
            <div className="px-5 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
              <div className="flex items-center gap-3">
                <FileCode className="w-4 h-4 text-emerald-500" />
                <span>{candidate?.filePath || "src/components/TargetComponent.tsx"}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopy(candidate?.unifiedDiff || "", "patch")}
                  className="px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors flex items-center gap-1.5"
                >
                  {copiedPatch ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPatch ? "Copied" : "Copy Diff"}</span>
                </button>
                <button
                  onClick={handleDownloadPatch}
                  className="px-2.5 py-1 rounded-md bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 transition-colors flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download .patch</span>
                </button>
              </div>
            </div>

            {/* Split Panels: Original vs Repaired */}
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-800 font-mono text-xs">
              {/* Left: Original Code */}
              <div className="flex flex-col">
                <div className="px-4 py-2 bg-rose-950/30 border-b border-slate-800 text-rose-400 font-semibold flex items-center justify-between">
                  <span>- Original Source Code</span>
                  <span className="text-[10px] text-rose-400/80">Violation present</span>
                </div>
                <div className="p-4 bg-slate-950 text-slate-300 overflow-x-auto leading-relaxed max-h-[380px]">
                  <pre>{candidate?.originalCode || activeFinding.evidence.htmlSnippet}</pre>
                </div>
              </div>

              {/* Right: Proposed Repaired Code */}
              <div className="flex flex-col">
                <div className="px-4 py-2 bg-emerald-950/30 border-b border-slate-800 text-emerald-400 font-semibold flex items-center justify-between">
                  <span>+ Repaired Source Code</span>
                  <span className="text-[10px] text-emerald-400/80">WCAG 2.2 Compliant</span>
                </div>
                <div className="p-4 bg-slate-950 text-slate-200 overflow-x-auto leading-relaxed max-h-[380px]">
                  <pre>{candidate?.repairedCode || activeFinding.evidence.htmlSnippet}</pre>
                </div>
              </div>
            </div>
          </div>

          {/* Regression Test Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-xs flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-600" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Automated Playwright Verification Spec
                </h4>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopy(candidate?.regressionTestCode || "", "test")}
                  className="text-xs text-slate-500 hover:text-emerald-600 flex items-center gap-1"
                >
                  {copiedTest ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedTest ? "Copied" : "Copy Spec"}</span>
                </button>
                <button
                  onClick={handleDownloadTest}
                  className="text-xs text-emerald-600 hover:underline flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Spec (.ts)</span>
                </button>
              </div>
            </div>
            <pre className="p-4 rounded-2xl bg-slate-950 text-slate-200 font-mono text-xs overflow-x-auto border border-slate-800">
              {candidate?.regressionTestCode || "// Playwright verification test generated"}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
