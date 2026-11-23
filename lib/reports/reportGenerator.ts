import { ScanResult, AccessibilityFinding } from "@/types/accessibility";

export function generateJsonReport(scan: ScanResult): string {
  return JSON.stringify(scan, null, 2);
}

export function generateSarifReport(scan: ScanResult): string {
  const sarif = {
    $schema: "https://raw.githubusercontent.com/oasis-tcs/sarif-spec/master/Schemata/sarif-schema-2.1.0.json",
    version: "2.1.0",
    runs: [
      {
        tool: {
          driver: {
            name: "WebAble-AI",
            version: "2.0.0",
            informationUri: "https://github.com/abhinav28birajdar/WebAble-AI",
            rules: scan.allFindings.map((f) => ({
              id: f.ruleId,
              name: f.title,
              shortDescription: { text: f.title },
              fullDescription: { text: f.description },
              helpUri: f.helpUrl,
              defaultConfiguration: {
                level: f.impact === "critical" || f.impact === "serious" ? "error" : "warning",
              },
            })),
          },
        },
        results: scan.allFindings.map((f) => ({
          ruleId: f.ruleId,
          message: { text: f.description },
          locations: [
            {
              physicalLocation: {
                artifactLocation: { uri: f.pageUrl },
              },
              logicalLocations: [
                {
                  name: f.evidence.cssSelector,
                  kind: "element",
                },
              ],
            },
          ],
        })),
      },
    ],
  };
  return JSON.stringify(sarif, null, 2);
}

export function generateMarkdownReport(scan: ScanResult): string {
  return `# WebAble AI — Accessibility Audit Report

**Target URL:** ${scan.targetUrl}  
**Scan Timestamp:** ${scan.timestamp}  
**Engine:** axe-core ${scan.coverage.axeCoreVersion} via Chromium  
**Duration:** ${scan.durationMs}ms  

---

## Executive Summary

- **Total Violations Detected:** ${scan.summary.totalViolations}
- **Critical Issues:** ${scan.summary.criticalCount}
- **Serious Issues:** ${scan.summary.seriousCount}
- **Moderate Issues:** ${scan.summary.moderateCount}
- **Minor Issues:** ${scan.summary.minorCount}
- **Interactive UI States Explored:** ${scan.summary.statesExplored}

---

## Detailed Findings

${scan.allFindings
  .map(
    (f, idx) => `### ${idx + 1}. ${f.title} [${f.impact.toUpperCase()}]
- **Category:** ${f.category}
- **WCAG Success Criteria:** ${f.wcagCriteria.join(", ")}
- **CSS Selector:** \`${f.evidence.cssSelector}\`
- **Failure Summary:** ${f.evidence.failureSummary || f.description}
- **HTML Snippet:**
\`\`\`html
${f.evidence.htmlSnippet}
\`\`\`
- **Recommended AI Fix:** ${f.aiExplanation?.recommendedFix || "Remediate with semantic HTML or WAI-ARIA."}
`
  )
  .join("\n\n")}

---

## Limitations & Disclaimer

${scan.coverage.limitations.map((l) => `- ${l}`).join("\n")}

*Note: Automated scans detect deterministic WCAG violations. Manual accessibility testing with native screen readers (NVDA, JAWS, VoiceOver) is always required for full legal compliance.*
`;
}
