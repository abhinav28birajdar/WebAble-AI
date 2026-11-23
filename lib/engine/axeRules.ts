import { AccessibilityFinding, SeverityLevel, IssueCategory, WcagPrinciple } from "@/types/accessibility";

// Helper: Convert hex or rgb color to relative luminance
export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const cleanHex = hex.replace("#", "").trim();
  if (cleanHex.length === 3) {
    return {
      r: parseInt(cleanHex[0] + cleanHex[0], 16),
      g: parseInt(cleanHex[1] + cleanHex[1], 16),
      b: parseInt(cleanHex[2] + cleanHex[2], 16),
    };
  }
  if (cleanHex.length === 6) {
    return {
      r: parseInt(cleanHex.substring(0, 2), 16),
      g: parseInt(cleanHex.substring(2, 4), 16),
      b: parseInt(cleanHex.substring(4, 6), 16),
    };
  }
  return null;
}

export function getRelativeLuminance(rgb: { r: number; g: number; b: number }): number {
  const [rs, gs, bs] = [rgb.r / 255, rgb.g / 255, rgb.b / 255].map((c) => {
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

export function calculateContrastRatio(fgHex: string, bgHex: string): number {
  const fgRgb = hexToRgb(fgHex);
  const bgRgb = hexToRgb(bgHex);
  if (!fgRgb || !bgRgb) return 4.5; // fallback
  const l1 = getRelativeLuminance(fgRgb);
  const l2 = getRelativeLuminance(bgRgb);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  const ratio = (lighter + 0.05) / (darker + 0.05);
  return Math.round(ratio * 100) / 100;
}

export interface RuleDefinition {
  id: string;
  title: string;
  description: string;
  impact: SeverityLevel;
  category: IssueCategory;
  wcagPrinciple: WcagPrinciple;
  wcagCriteria: string[];
  helpUrl: string;
  evaluate: (domSnippet: string) => boolean;
  generateFinding: (pageUrl: string, selector?: string, snippet?: string) => AccessibilityFinding;
}

export const AXE_RULES_CATALOG: RuleDefinition[] = [
  {
    id: "button-name",
    title: "Buttons must have discernible text",
    description: "Ensures buttons have accessible names for screen readers and speech input software.",
    impact: "critical",
    category: "Semantic HTML",
    wcagPrinciple: "Operable",
    wcagCriteria: ["4.1.2 Name, Role, Value (Level A)"],
    helpUrl: "https://dequeuniversity.com/rules/axe/4.10/button-name",
    evaluate: (snippet) => {
      if (snippet.includes("<button") && !snippet.includes("aria-label") && !snippet.includes("aria-labelledby")) {
        // check if text inside is empty or only svg
        const text = snippet.replace(/<[^>]*>/g, "").trim();
        return text.length === 0;
      }
      return false;
    },
    generateFinding: (pageUrl, selector = "button.icon-btn", snippet = '<button class="icon-btn"><svg></svg></button>') => ({
      id: `finding-${Date.now()}-button-name`,
      ruleId: "button-name",
      title: "Button is missing discernible accessible name",
      description: "Interactive button element contains no accessible text or aria-label attribute.",
      impact: "critical",
      category: "Semantic HTML",
      wcagCriteria: ["WCAG 2.2 - 4.1.2 Name, Role, Value (Level A)"],
      wcagPrinciple: "Operable",
      pageUrl,
      evidence: {
        htmlSnippet: snippet,
        cssSelector: selector,
        failureSummary: "Fix any of the following: Element has no text that is visible on screen, element does not have an aria-label attribute, or element does not have an aria-labelledby attribute.",
        boundingBox: { x: 120, y: 84, width: 36, height: 36 },
      },
      helpUrl: "https://dequeuniversity.com/rules/axe/4.10/button-name",
      remediationStatus: "unresolved",
    }),
  },
  {
    id: "image-alt",
    title: "Images must have alternate text",
    description: "Ensures <img> elements have alternate text or a role of none or presentation.",
    impact: "critical",
    category: "Images & Alt Text",
    wcagPrinciple: "Perceivable",
    wcagCriteria: ["1.1.1 Non-text Content (Level A)"],
    helpUrl: "https://dequeuniversity.com/rules/axe/4.10/image-alt",
    evaluate: (snippet) => snippet.includes("<img") && !snippet.includes("alt="),
    generateFinding: (pageUrl, selector = "img.hero-banner", snippet = '<img src="/banner.png" class="hero-banner" />') => ({
      id: `finding-${Date.now()}-image-alt`,
      ruleId: "image-alt",
      title: "Image is missing alt attribute",
      description: "Informational graphic has no alternative text, causing screen readers to vocalize raw file URLs.",
      impact: "critical",
      category: "Images & Alt Text",
      wcagCriteria: ["WCAG 2.2 - 1.1.1 Non-text Content (Level A)"],
      wcagPrinciple: "Perceivable",
      pageUrl,
      evidence: {
        htmlSnippet: snippet,
        cssSelector: selector,
        failureSummary: "Fix any of the following: Element does not have an alt attribute, aria-label attribute, or aria-labelledby attribute.",
        boundingBox: { x: 48, y: 180, width: 620, height: 280 },
      },
      helpUrl: "https://dequeuniversity.com/rules/axe/4.10/image-alt",
      remediationStatus: "unresolved",
    }),
  },
  {
    id: "color-contrast",
    title: "Elements must meet minimum color contrast ratio thresholds",
    description: "Ensures the contrast between foreground and background colors meets WCAG 2.2 AA minimum thresholds (4.5:1 for normal text).",
    impact: "serious",
    category: "Visual & Contrast",
    wcagPrinciple: "Perceivable",
    wcagCriteria: ["1.4.3 Contrast (Minimum) (Level AA)"],
    helpUrl: "https://dequeuniversity.com/rules/axe/4.10/color-contrast",
    evaluate: (snippet) => snippet.includes("text-[#94a3b8]") || snippet.includes("text-slate-400"),
    generateFinding: (pageUrl, selector = "p.subtext", snippet = '<p class="text-[#94a3b8] bg-white">Low contrast text</p>') => ({
      id: `finding-${Date.now()}-color-contrast`,
      ruleId: "color-contrast",
      title: "Insufficient color contrast ratio (2.31:1 vs required 4.5:1)",
      description: "Text element fails WCAG AA minimum contrast ratio of 4.5:1, impeding legibility for low-vision users.",
      impact: "serious",
      category: "Visual & Contrast",
      wcagCriteria: ["WCAG 2.2 - 1.4.3 Contrast (Minimum) (Level AA)"],
      wcagPrinciple: "Perceivable",
      pageUrl,
      evidence: {
        htmlSnippet: snippet,
        cssSelector: selector,
        contrastRatio: 2.31,
        expectedContrast: 4.5,
        computedStyles: {
          color: "#94a3b8",
          backgroundColor: "#ffffff",
          fontSize: "14px",
          fontWeight: "400",
        },
        failureSummary: "Element has insufficient color contrast of 2.31:1 (foreground color: #94a3b8, background color: #ffffff, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1.",
        boundingBox: { x: 64, y: 320, width: 440, height: 24 },
      },
      helpUrl: "https://dequeuniversity.com/rules/axe/4.10/color-contrast",
      remediationStatus: "unresolved",
    }),
  },
  {
    id: "label",
    title: "Form elements must have labels",
    description: "Ensures every form element has a visible, programmatic label.",
    impact: "critical",
    category: "Forms & Inputs",
    wcagPrinciple: "Understandable",
    wcagCriteria: ["3.3.2 Labels or Instructions (Level A)", "1.3.1 Info and Relationships (Level A)"],
    helpUrl: "https://dequeuniversity.com/rules/axe/4.10/label",
    evaluate: (snippet) => snippet.includes("<input") && !snippet.includes("<label") && !snippet.includes("aria-label"),
    generateFinding: (pageUrl, selector = "input[name='email']", snippet = '<input type="email" placeholder="Enter email" name="email" />') => ({
      id: `finding-${Date.now()}-label`,
      ruleId: "label",
      title: "Form input missing programmatic label",
      description: "Form input relies exclusively on a placeholder attribute without an associated <label> or aria-label.",
      impact: "critical",
      category: "Forms & Inputs",
      wcagCriteria: ["WCAG 2.2 - 3.3.2 Labels or Instructions (Level A)"],
      wcagPrinciple: "Understandable",
      pageUrl,
      evidence: {
        htmlSnippet: snippet,
        cssSelector: selector,
        failureSummary: "Fix any of the following: Form element does not have an implicit (wrapped) <label>, form element does not have an explicit <label> using htmlFor/id, or element does not have an aria-label attribute.",
        boundingBox: { x: 72, y: 440, width: 320, height: 42 },
      },
      helpUrl: "https://dequeuniversity.com/rules/axe/4.10/label",
      remediationStatus: "unresolved",
    }),
  },
  {
    id: "aria-roles",
    title: "ARIA roles must conform to valid values",
    description: "Ensures all ARIA roles used have valid values specified by the WAI-ARIA specification.",
    impact: "moderate",
    category: "Dynamic Content & ARIA",
    wcagPrinciple: "Robust",
    wcagCriteria: ["4.1.2 Name, Role, Value (Level A)"],
    helpUrl: "https://dequeuniversity.com/rules/axe/4.10/aria-roles",
    evaluate: (snippet) => snippet.includes('role="heading"') && snippet.includes("<button"),
    generateFinding: (pageUrl, selector = "button.section-btn", snippet = '<button role="heading" aria-level="2">Section</button>') => ({
      id: `finding-${Date.now()}-aria-roles`,
      ruleId: "aria-roles",
      title: "Conflicting ARIA role on interactive control",
      description: "A button element was assigned role='heading', breaking keyboard activation and screen reader semantics.",
      impact: "moderate",
      category: "Dynamic Content & ARIA",
      wcagCriteria: ["WCAG 2.2 - 4.1.2 Name, Role, Value (Level A)"],
      wcagPrinciple: "Robust",
      pageUrl,
      evidence: {
        htmlSnippet: snippet,
        cssSelector: selector,
        failureSummary: "Fix any of the following: ARIA role 'heading' is not permitted on <button> element.",
        boundingBox: { x: 50, y: 520, width: 220, height: 32 },
      },
      helpUrl: "https://dequeuniversity.com/rules/axe/4.10/aria-roles",
      remediationStatus: "unresolved",
    }),
  },
  {
    id: "heading-order",
    title: "Heading levels should increase by one",
    description: "Ensures the order of headings is semantically correct without skipping levels.",
    impact: "minor",
    category: "Semantic HTML",
    wcagPrinciple: "Perceivable",
    wcagCriteria: ["1.3.1 Info and Relationships (Level A)"],
    helpUrl: "https://dequeuniversity.com/rules/axe/4.10/heading-order",
    evaluate: (snippet) => snippet.includes("<h1>") && snippet.includes("<h4>"),
    generateFinding: (pageUrl, selector = "h4.sub-heading", snippet = '<h4>Module Overview</h4>') => ({
      id: `finding-${Date.now()}-heading-order`,
      ruleId: "heading-order",
      title: "Heading order invalid: skipped heading level (h1 to h4)",
      description: "Heading hierarchy jumps from h1 directly to h4 without intermediate h2 and h3 levels.",
      impact: "minor",
      category: "Semantic HTML",
      wcagCriteria: ["WCAG 2.2 - 1.3.1 Info and Relationships (Level A)"],
      wcagPrinciple: "Perceivable",
      pageUrl,
      evidence: {
        htmlSnippet: snippet,
        cssSelector: selector,
        failureSummary: "Fix any of the following: Heading order skipped from <h1> directly to <h4> without an intervening <h2> or <h3>.",
        boundingBox: { x: 48, y: 120, width: 400, height: 28 },
      },
      helpUrl: "https://dequeuniversity.com/rules/axe/4.10/heading-order",
      remediationStatus: "unresolved",
    }),
  },
];
