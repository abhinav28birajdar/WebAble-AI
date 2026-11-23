"use client";

import { useState, useEffect } from "react";
import { ScanResult, AccessibilityFinding, RepairCandidate, ScanConfig } from "@/types/accessibility";

const STORAGE_KEY = "webable_active_scan";
const BASELINE_KEY = "webable_baseline_scan";

export function useScanStore() {
  const [currentScan, setCurrentScan] = useState<ScanResult | null>(null);
  const [baselineScan, setBaselineScan] = useState<ScanResult | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setCurrentScan(JSON.parse(stored));
      }
      const baseline = localStorage.getItem(BASELINE_KEY);
      if (baseline) {
        setBaselineScan(JSON.parse(baseline));
      }
    } catch {
      // ignore
    }
    setIsLoaded(true);
  }, []);

  const saveScan = (scan: ScanResult) => {
    setCurrentScan(scan);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(scan));
    } catch {
      // ignore
    }
  };

  const saveBaseline = (scan: ScanResult) => {
    setBaselineScan(scan);
    try {
      localStorage.setItem(BASELINE_KEY, JSON.stringify(scan));
    } catch {
      // ignore
    }
  };

  const updateFinding = (findingId: string, updates: Partial<AccessibilityFinding>) => {
    if (!currentScan) return;
    const updatedFindings = currentScan.allFindings.map((f) =>
      f.id === findingId ? { ...f, ...updates } : f
    );
    const updatedScan: ScanResult = {
      ...currentScan,
      allFindings: updatedFindings,
      summary: {
        ...currentScan.summary,
        repairedCount: updatedFindings.filter((f) => f.remediationStatus === "repaired").length,
      },
    };
    saveScan(updatedScan);
  };

  const clearWorkspace = () => {
    setCurrentScan(null);
    setBaselineScan(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(BASELINE_KEY);
    } catch {
      // ignore
    }
  };

  return {
    currentScan,
    baselineScan,
    isLoaded,
    saveScan,
    saveBaseline,
    updateFinding,
    clearWorkspace,
  };
}
