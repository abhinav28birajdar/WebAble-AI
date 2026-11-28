"use client";

import React, { useState } from "react";
import {
  Sparkles,
  Layers,
  ArrowRight,
  Copy,
  Check,
  Play,
  Terminal,
} from "lucide-react";
import { useScanStore } from "@/lib/store/scanStore";
import { UIState } from "@/types/accessibility";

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
    <div className="w-full flex flex-col bg-white dark:bg-[#121212] select-none">
      {/* Header Bar */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-600 rounded-none inline-block" />
            <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-semibold">
              FEATURE GROUP C // DYNAMIC TRANSITIONS
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100">
            UI State <span className="italic font-serif font-normal">&amp;</span> Transition Graph
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 max-w-2xl leading-relaxed">
            Modern websites change state dynamically. WebAble AI tests accessibility not just on static HTML, but across interactive transitions: dialog triggers, menus, accordions, and error states.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleCopy}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            {copiedPlaywright ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedPlaywright ? "COPIED PLAYWRIGHT" : "EXPORT PLAYWRIGHT REPLAY"}</span>
          </button>
        </div>
      </div>

      {/* Horizontal Spacer Band */}
      <div className="h-10 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between px-4 sm:px-6">
        <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
          EXPLORED STATE TRANSITION SEQUENCE // {states.length} STATES MAPPED
        </span>
        <span className="font-mono text-[11px] text-emerald-600 uppercase tracking-wider font-semibold">
          ACTIVE: {selectedState.name}
        </span>
      </div>

      {/* Horizontal State Node Strip */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 bg-[#FAFAFA] dark:bg-[#161616] p-4 sm:p-6 overflow-x-auto">
        <div className="flex items-stretch gap-4 min-w-max">
          {states.map((st, idx) => {
            const isSelected = selectedState.id === st.id;
            return (
              <React.Fragment key={st.id}>
                <button
                  onClick={() => setSelectedState(st)}
                  className={`w-72 p-4 text-left border transition-colors flex flex-col justify-between gap-3 cursor-pointer ${
                    isSelected
                      ? "bg-white dark:bg-[#121212] border-emerald-600 ring-1 ring-emerald-600"
                      : "bg-white dark:bg-[#121212] border-neutral-200 dark:border-neutral-800 hover:border-neutral-400"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
                    <span className="text-neutral-400 font-bold">STATE 0{idx + 1}</span>
                    <span
                      className={`px-1.5 py-0.5 border font-semibold ${
                        st.findingsCount > 0
                          ? "border-red-300 text-red-600 bg-red-50 dark:bg-red-950/20"
                          : "border-emerald-300 text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20"
                      }`}
                    >
                      {st.findingsCount} ISSUES
                    </span>
                  </div>

                  <h4 className="font-mono text-xs uppercase tracking-wider font-semibold text-neutral-900 dark:text-neutral-100 leading-snug">
                    {st.name}
                  </h4>

                  <div className="p-2 bg-[#FAFAFA] dark:bg-[#161616] border border-neutral-200 dark:border-neutral-800 font-mono text-[11px] text-neutral-600 dark:text-neutral-300 truncate">
                    &gt; {st.triggerAction}
                  </div>

                  <div className="flex items-center justify-between font-mono text-[10px] text-neutral-400 uppercase tracking-wider pt-2 border-t border-neutral-200 dark:border-neutral-800">
                    <span>FOCUS: {st.focusedElementSelector ? "TRAPPED" : "DEFAULT"}</span>
                    <span className={isSelected ? "text-emerald-600 font-semibold" : ""}>
                      {isSelected ? "SELECTED" : "CLICK TO VIEW"}
                    </span>
                  </div>
                </button>

                {idx < states.length - 1 && (
                  <div className="flex items-center justify-center text-neutral-300 dark:text-neutral-600 px-1">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Split Workbench: Left State Details, Right Playwright Spec */}
      <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212]">
        {/* Left Column: State Inspection */}
        <div className="p-6 sm:p-8 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[10px] text-emerald-600 uppercase tracking-wider font-semibold">
              INSPECTION BENCH // {selectedState.id}
            </span>
            <h3 className="font-mono text-base uppercase tracking-wider font-semibold text-neutral-900 dark:text-neutral-100">
              {selectedState.name}
            </h3>
            <p className="text-xs font-mono text-neutral-500">
              Target URL: {selectedState.url}
            </p>
          </div>

          <div className="flex flex-col gap-4 font-mono text-xs">
            <div className="p-3 bg-[#FAFAFA] dark:bg-[#161616] border border-neutral-200 dark:border-neutral-800 flex flex-col gap-1">
              <span className="text-[10px] text-neutral-400 uppercase tracking-wider">
                TRIGGER ACTION COMMAND
              </span>
              <span className="text-emerald-600 font-semibold">
                {selectedState.triggerAction}
              </span>
            </div>

            <div className="p-3 bg-[#FAFAFA] dark:bg-[#161616] border border-neutral-200 dark:border-neutral-800 flex flex-col gap-1">
              <span className="text-[10px] text-neutral-400 uppercase tracking-wider">
                TRIGGER ELEMENT SELECTOR
              </span>
              <span className="text-neutral-800 dark:text-neutral-200">
                {selectedState.triggerElementSelector || "None (Base Page Load)"}
              </span>
            </div>

            <div className="p-3 bg-[#FAFAFA] dark:bg-[#161616] border border-neutral-200 dark:border-neutral-800 flex flex-col gap-1">
              <span className="text-[10px] text-neutral-400 uppercase tracking-wider">
                FOCUSED ELEMENT SELECTOR
              </span>
              <span className="text-neutral-800 dark:text-neutral-200">
                {selectedState.focusedElementSelector || "Document Body Focus"}
              </span>
            </div>

            <div className="p-3 bg-[#FAFAFA] dark:bg-[#161616] border border-neutral-200 dark:border-neutral-800 flex flex-col gap-1">
              <span className="text-[10px] text-neutral-400 uppercase tracking-wider">
                MODAL DIALOG OPEN
              </span>
              <span className="text-neutral-800 dark:text-neutral-200">
                {selectedState.isModalOpen ? "TRUE (Esc Trap Verification Required)" : "FALSE"}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Playwright Regression Replay Code */}
        <div className="flex flex-col">
          <div className="h-10 px-4 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between font-mono text-xs uppercase tracking-wider text-neutral-500">
            <span>PLAYWRIGHT TEST SPECIFICATION</span>
            <button
              onClick={handleCopy}
              className="hover:text-emerald-600 transition-colors cursor-pointer flex items-center gap-1"
            >
              {copiedPlaywright ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedPlaywright ? "COPIED" : "COPY CODE"}</span>
            </button>
          </div>

          <div className="p-4 sm:p-6 bg-[#161616] text-neutral-200 font-mono text-xs overflow-x-auto flex-1 min-h-[300px]">
            <pre className="text-xs leading-relaxed text-neutral-300">{replayScript}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
