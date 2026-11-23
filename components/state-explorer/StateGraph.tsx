"use client";

import React, { useState } from "react";
import {
  Sparkles,
  Layers,
  ArrowRight,
  ShieldAlert,
  Play,
  CheckCircle2,
  Terminal,
  MousePointer,
  Maximize2,
  Copy,
  Check,
} from "lucide-react";
import { useScanStore } from "@/lib/store/scanStore";
import { UIState } from "@/types/accessibility";
import { EmeraldButton } from "@/components/ui/EmeraldButton";

export default function StateGraph() {
  const { currentScan } = useScanStore();
  const [copiedPlaywright, setCopiedPlaywright] = useState(false);

  // Fallback states if no scan active
  const defaultStates: UIState[] = [
    {
      id: "state-1",
      name: "Default Landing Page",
      url: "https://example.com",
      triggerAction: "Initial Page Load",
      findingsCount: 4,
      findings: [],
      timestamp: "2026-11-23T12:00:00Z",
    },
    {
      id: "state-2",
      name: "Mobile Navigation Menu Expanded",
      url: "https://example.com#menu",
      triggerAction: "click('button.menu-toggle')",
      triggerElementSelector: "button.menu-toggle",
      focusedElementSelector: "nav.menu-drawer a:first-child",
      findingsCount: 2,
      findings: [],
      timestamp: "2026-11-23T12:00:00Z",
    },
    {
      id: "state-3",
      name: "Interactive Modal Dialog Opened",
      url: "https://example.com#modal",
      triggerAction: "click('button.open-dialog')",
      triggerElementSelector: "button.open-dialog",
      focusedElementSelector: "div[role='dialog'] button.close-btn",
      isModalOpen: true,
      findingsCount: 1,
      findings: [],
      timestamp: "2026-11-23T12:00:00Z",
    },
    {
      id: "state-4",
      name: "Form Validation Error Triggered",
      url: "https://example.com#form-error",
      triggerAction: "click('button[type=\"submit\"]')",
      triggerElementSelector: "button[type='submit']",
      focusedElementSelector: "input:invalid",
      findingsCount: 1,
      findings: [],
      timestamp: "2026-11-23T12:00:00Z",
    },
  ];

  const states = currentScan?.pages?.[0]?.statesExplored?.length
    ? currentScan.pages[0].statesExplored
    : defaultStates;

  const [selectedState, setSelectedState] = useState<UIState>(states[0]);

  const replayScript = `import { test, expect } from '@playwright/test';

test('Replay state flow and verify accessibility across transitions', async ({ page }) => {
  // 1. Initial State
  await page.goto('${selectedState.url}');
  
  // 2. Action Transition
  ${selectedState.triggerElementSelector ? `await page.click('${selectedState.triggerElementSelector}');` : `// Base state initial load`}
  
  // 3. Verification of Focus
  ${selectedState.focusedElementSelector ? `await expect(page.locator('${selectedState.focusedElementSelector}')).toBeFocused();` : `// Normal page focus`}
  
  // 4. Assert dialog accessibility if applicable
  ${selectedState.isModalOpen ? `const dialog = page.locator('[role="dialog"]');\n  await expect(dialog).toBeVisible();\n  await page.keyboard.press('Escape');\n  await expect(dialog).toBeHidden();` : `// Validated deterministic state`}
});`;

  const handleCopy = () => {
    navigator.clipboard.writeText(replayScript);
    setCopiedPlaywright(true);
    setTimeout(() => setCopiedPlaywright(false), 2000);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Feature Group C — Dynamic UI State Explorer
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-editorial">
            Interactive UI State <span className="italic font-normal">&amp;</span> Transition Graph
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
            Modern websites change state dynamically. WebAble AI tests accessibility not just on static HTML, but across interactive transitions: dialog triggers, menus, accordions, and validation states.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <EmeraldButton onClick={handleCopy} icon={<Copy className="w-4 h-4" />}>
            {copiedPlaywright ? "Copied Replay Script" : "Export Playwright Replay"}
          </EmeraldButton>
        </div>
      </div>

      {/* Visual State Graph Canvas */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-500" />
            Explored State Transition Flow
          </span>
          <span className="text-xs text-slate-400 font-mono">
            {states.length} Interactive States Mapped
          </span>
        </div>

        {/* Horizontal Node & Edge Flow Diagram */}
        <div className="flex items-center gap-4 overflow-x-auto py-6 px-2">
          {states.map((st, idx) => {
            const isSelected = selectedState.id === st.id;
            return (
              <React.Fragment key={st.id}>
                {/* State Node */}
                <button
                  onClick={() => setSelectedState(st)}
                  className={`shrink-0 w-72 p-5 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex flex-col gap-3 relative ${
                    isSelected
                      ? "bg-emerald-950/60 border-emerald-500 shadow-lg shadow-emerald-950/40 scale-105"
                      : "bg-slate-950/80 border-slate-800 hover:border-slate-700 hover:bg-slate-850"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-slate-400 font-bold">
                      State 0{idx + 1}
                    </span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        st.findingsCount > 0
                          ? "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                          : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                      }`}
                    >
                      {st.findingsCount} Violations
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-white leading-snug">
                    {st.name}
                  </h4>

                  <div className="text-[11px] font-mono text-emerald-400/90 truncate bg-slate-900 p-2 rounded-lg border border-slate-800">
                    Action: {st.triggerAction}
                  </div>

                  <div className="text-[10px] text-slate-400 flex items-center justify-between">
                    <span>Focus: {st.focusedElementSelector ? "Trapped" : "Default"}</span>
                    <span>{isSelected ? "Active Inspecting" : "Click to view"}</span>
                  </div>
                </button>

                {/* Transition Arrow (Edge) */}
                {idx < states.length - 1 && (
                  <div className="shrink-0 flex flex-col items-center gap-1 text-slate-600">
                    <div className="w-8 h-0.5 bg-slate-700" />
                    <ArrowRight className="w-4 h-4 text-emerald-500" />
                    <div className="w-8 h-0.5 bg-slate-700" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Selected State Inspector Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Inspecting: {selectedState.name}
            </h3>
            <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              {selectedState.id}
            </span>
          </div>

          <div className="flex flex-col gap-3 text-xs text-slate-600 dark:text-slate-300">
            <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
              <span className="font-semibold text-slate-500">Target URL:</span>
              <span className="font-mono">{selectedState.url}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
              <span className="font-semibold text-slate-500">Trigger Interaction:</span>
              <span className="font-mono text-emerald-600">{selectedState.triggerAction}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
              <span className="font-semibold text-slate-500">Focused Element:</span>
              <span className="font-mono">{selectedState.focusedElementSelector || "body / document"}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
              <span className="font-semibold text-slate-500">Modal Focus Trapped:</span>
              <span>{selectedState.isModalOpen ? "Yes (role=dialog)" : "No"}</span>
            </div>
          </div>
        </div>

        {/* Playwright Replay Spec */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-emerald-600" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Playwright Path Replay Script
              </h3>
            </div>
            <button
              onClick={handleCopy}
              className="text-xs text-slate-500 hover:text-emerald-600 flex items-center gap-1"
            >
              {copiedPlaywright ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedPlaywright ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <pre className="p-4 rounded-2xl bg-slate-950 text-slate-200 font-mono text-xs overflow-x-auto leading-relaxed border border-slate-800">
            {replayScript}
          </pre>
        </div>
      </div>
    </div>
  );
}
