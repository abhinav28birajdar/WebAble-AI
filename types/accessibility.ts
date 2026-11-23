export type SeverityLevel = "critical" | "serious" | "moderate" | "minor";

export type WcagPrinciple = "Perceivable" | "Operable" | "Understandable" | "Robust";

export type IssueCategory =
  | "Semantic HTML"
  | "Images & Alt Text"
  | "Forms & Inputs"
  | "Keyboard & Focus"
  | "Visual & Contrast"
  | "Dynamic Content & ARIA"
  | "Multimedia"
  | "Touch & Responsiveness";

export interface Evidence {
  htmlSnippet: string;
  cssSelector: string;
  xpath?: string;
  boundingBox?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  screenshotUrl?: string;
  computedStyles?: Record<string, string>;
  failureSummary?: string;
  targetElements?: string[];
  contrastRatio?: number;
  expectedContrast?: number;
}

export interface AIExplanation {
  title: string;
  rootCause: string;
  supportingEvidence: string;
  wcagReferences: string[];
  affectedInteraction: string;
  userImpact: string;
  recommendedFix: string;
  fixComplexity: "Low" | "Medium" | "High";
  verificationRequirements: string[];
  uncertaintyAndLimitations: string;
  language: "en" | "hi";
}

export interface RepairCandidate {
  id: string;
  findingId: string;
  candidateType: "minimal" | "semantic" | "refactor";
  title: string;
  explanation: string;
  filePath: string;
  originalCode: string;
  repairedCode: string;
  unifiedDiff: string;
  regressionTestCode: string;
  tradeoffs?: string;
  status: "suggested" | "syntax_checked" | "test_passed" | "test_failed" | "manual_review";
  validationScore?: number;
}

export interface AccessibilityFinding {
  id: string;
  ruleId: string;
  title: string;
  description: string;
  impact: SeverityLevel;
  category: IssueCategory;
  wcagCriteria: string[]; // e.g. ["1.4.3 Contrast (Minimum) (AA)", "4.1.2 Name, Role, Value (A)"]
  wcagPrinciple: WcagPrinciple;
  pageUrl: string;
  stateId?: string;
  evidence: Evidence;
  helpUrl: string;
  aiExplanation?: AIExplanation;
  repairCandidates?: RepairCandidate[];
  remediationStatus?: "unresolved" | "repaired" | "dismissed" | "requires_review";
}

export interface UIState {
  id: string;
  name: string;
  url: string;
  triggerAction: string;
  triggerElementSelector?: string;
  focusedElementSelector?: string;
  isModalOpen?: boolean;
  findingsCount: number;
  screenshotUrl?: string;
  findings: AccessibilityFinding[];
  timestamp: string;
}

export interface PageResult {
  url: string;
  title: string;
  loadTimeMs: number;
  httpStatus: number;
  findingsCount: {
    critical: number;
    serious: number;
    moderate: number;
    minor: number;
    total: number;
  };
  statesExplored: UIState[];
  findings: AccessibilityFinding[];
}

export type ScanMode = "quick" | "standard" | "deep" | "custom";

export interface ScanConfig {
  url: string;
  mode: ScanMode;
  maxPages: number;
  maxStates: number;
  viewport: "mobile" | "tablet" | "desktop" | "wide";
  wcagLevel: "A" | "AA" | "AAA";
  enableAi: boolean;
  enableScreenshots: boolean;
  enableKeyboardCheck: boolean;
  enableVisualAnalysis: boolean;
  allowlistOnly?: boolean;
}

export interface ScanResult {
  id: string;
  targetUrl: string;
  timestamp: string;
  durationMs: number;
  config: ScanConfig;
  status: "running" | "completed" | "failed" | "cancelled";
  summary: {
    pagesScanned: number;
    statesExplored: number;
    totalViolations: number;
    criticalCount: number;
    seriousCount: number;
    moderateCount: number;
    minorCount: number;
    repairedCount: number;
    verifiedRepairsCount: number;
    manualReviewCount: number;
  };
  pages: PageResult[];
  allFindings: AccessibilityFinding[];
  statesGraph: {
    nodes: Array<{
      id: string;
      label: string;
      findingsCount: number;
      action: string;
      screenshot?: string;
    }>;
    edges: Array<{
      from: string;
      to: string;
      action: string;
    }>;
  };
  coverage: {
    viewport: string;
    rulesEvaluated: number;
    axeCoreVersion: string;
    limitations: string[];
  };
}

export interface ComparisonResult {
  baselineTimestamp: string;
  currentTimestamp: string;
  newFindings: AccessibilityFinding[];
  resolvedFindings: AccessibilityFinding[];
  persistentFindings: AccessibilityFinding[];
  changedSeverityFindings: Array<{
    finding: AccessibilityFinding;
    oldSeverity: SeverityLevel;
    newSeverity: SeverityLevel;
  }>;
  summary: {
    newCount: number;
    resolvedCount: number;
    persistentCount: number;
    netChange: number;
  };
}

export interface DemoScenario {
  id: string;
  title: string;
  category: IssueCategory;
  wcagCriteria: string;
  severity: SeverityLevel;
  description: string;
  badCode: string;
  fixedCode: string;
  explanation?: string;
  whyFails: string;
  howFixed: string;
  playwrightTest: string;
  sampleDomElement: string;
}
