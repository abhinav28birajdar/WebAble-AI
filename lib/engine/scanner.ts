import { ScanConfig, ScanResult } from "@/types/accessibility";

export interface ScanProgressUpdate {
  stage:
    | "validating_url"
    | "launching_browser"
    | "loading_page"
    | "analyzing_dom"
    | "running_axecore"
    | "exploring_states"
    | "collecting_evidence"
    | "generating_ai_insights"
    | "building_report"
    | "completed"
    | "failed";
  progressPercentage: number;
  message: string;
  currentUrl?: string;
  findingsFound?: number;
  statesExplored?: number;
}

interface AgentEvent {
  version: string;
  run_id: string;
  event_id: string;
  timestamp: string;
  type: string;
  phase: string;
  message: string;
  payload: Record<string, unknown>;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export function validateTargetUrl(rawUrl: string): {
  isValid: boolean;
  error?: string;
  cleanUrl?: string;
} {
  try {
    const formatted = /^https?:\/\//i.test(rawUrl.trim())
      ? rawUrl.trim()
      : `https://${rawUrl.trim()}`;
    const parsed = new URL(formatted);

    if (!["http:", "https:"].includes(parsed.protocol)) {
      return { isValid: false, error: "Only http and https protocols are supported." };
    }
    if (parsed.username || parsed.password) {
      return { isValid: false, error: "URLs containing credentials are not allowed." };
    }
    if (parsed.port && !["80", "443"].includes(parsed.port)) {
      return { isValid: false, error: "Only the standard HTTP and HTTPS ports are supported." };
    }

    const hostname = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, "");
    if (
      hostname === "localhost" ||
      hostname.endsWith(".localhost") ||
      hostname.endsWith(".internal") ||
      hostname === "metadata.google.internal"
    ) {
      return { isValid: false, error: "Local, internal, and metadata hosts are blocked." };
    }

    const octets = hostname.split(".").map(Number);
    if (octets.length === 4 && octets.every((octet) => Number.isInteger(octet) && octet >= 0 && octet <= 255)) {
      const [first, second] = octets;
      const isPrivate =
        first === 0 ||
        first === 10 ||
        first === 127 ||
        (first === 169 && second === 254) ||
        (first === 172 && second >= 16 && second <= 31) ||
        (first === 192 && second === 168) ||
        first >= 224;
      if (isPrivate) {
        return { isValid: false, error: "Private, reserved, and local IP addresses are blocked." };
      }
    }

    if (hostname === "::1" || hostname.startsWith("fc") || hostname.startsWith("fd") || hostname.startsWith("fe80:")) {
      return { isValid: false, error: "Private and local IP addresses are blocked." };
    }

    return { isValid: true, cleanUrl: parsed.href };
  } catch {
    return { isValid: false, error: "Invalid URL format provided." };
  }
}

function isAgentEvent(value: unknown): value is AgentEvent {
  if (!value || typeof value !== "object") return false;
  const event = value as Record<string, unknown>;
  return (
    typeof event.type === "string" &&
    typeof event.message === "string" &&
    typeof event.phase === "string" &&
    typeof event.payload === "object" &&
    event.payload !== null
  );
}

function isScanResult(value: unknown): value is ScanResult {
  if (!value || typeof value !== "object") return false;
  const report = value as Record<string, unknown>;
  return (
    typeof report.id === "string" &&
    typeof report.targetUrl === "string" &&
    Array.isArray(report.allFindings) &&
    typeof report.summary === "object" &&
    report.summary !== null &&
    Array.isArray(report.pages)
  );
}

function progressForEvent(event: AgentEvent): ScanProgressUpdate | null {
  const currentUrl = typeof event.payload.url === "string" ? event.payload.url : undefined;
  switch (event.type) {
    case "run_started":
      return { stage: "validating_url", progressPercentage: 5, message: event.message, currentUrl };
    case "scope_validated":
      return { stage: "launching_browser", progressPercentage: 15, message: event.message, currentUrl };
    case "browser_started":
      return { stage: "loading_page", progressPercentage: 25, message: event.message, currentUrl };
    case "page_loaded":
      return { stage: "analyzing_dom", progressPercentage: 40, message: event.message, currentUrl };
    case "plan_created":
    case "plan_updated":
      return { stage: "exploring_states", progressPercentage: 52, message: event.message, currentUrl };
    case "tool_started":
      return { stage: "exploring_states", progressPercentage: 62, message: event.message, currentUrl };
    case "tool_completed":
      return { stage: "running_axecore", progressPercentage: 74, message: event.message, currentUrl };
    case "state_discovered":
      return {
        stage: "collecting_evidence",
        progressPercentage: 82,
        message: event.message,
        currentUrl,
        statesExplored: typeof event.payload.states_explored === "number"
          ? event.payload.states_explored
          : undefined,
      };
    case "finding_discovered":
      return {
        stage: "running_axecore",
        progressPercentage: 88,
        message: event.message,
        currentUrl,
        findingsFound: Array.isArray(event.payload.finding_ids)
          ? event.payload.finding_ids.length
          : undefined,
      };
    case "investigation_updated":
      return { stage: "collecting_evidence", progressPercentage: 92, message: event.message, currentUrl };
    case "report_ready":
      return { stage: "building_report", progressPercentage: 97, message: event.message, currentUrl };
    case "run_completed":
      const report = event.payload.report;
      const summary =
        typeof report === "object" && report !== null
          ? (report as Record<string, unknown>).summary
          : null;
      return {
        stage: "completed",
        progressPercentage: 100,
        message: event.message,
        currentUrl,
        findingsFound:
          typeof summary === "object" && summary !== null &&
          typeof (summary as Record<string, unknown>).totalViolations === "number"
            ? (summary as Record<string, number>).totalViolations
            : undefined,
      };
    default:
      return null;
  }
}

export async function runAccessibilityScan(
  config: ScanConfig,
  onProgress?: (update: ScanProgressUpdate) => void,
  signal?: AbortSignal
): Promise<ScanResult> {
  const validation = validateTargetUrl(config.url);
  if (!validation.isValid || !validation.cleanUrl) {
    throw new Error(validation.error || "URL validation failed.");
  }

  const response = await fetch(`${API_BASE_URL}/api/v1/runs/stream`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "text/event-stream" },
    body: JSON.stringify({
      url: validation.cleanUrl,
      mode: config.mode,
      viewport: config.viewport === "wide" ? "desktop" : config.viewport,
      wcag_level: config.wcagLevel,
      max_states: config.maxStates,
    }),
    signal,
    cache: "no-store",
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(detail || `The scan API returned HTTP ${response.status}.`);
  }
  if (!response.body) {
    throw new Error("The scan API did not provide an event stream.");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let report: ScanResult | null = null;
  let failedMessage: string | null = null;

  const consumeEvent = (block: string) => {
    const data = block
      .split(/\r?\n/)
      .filter((line) => line.startsWith("data:"))
      .map((line) => line.slice(5).trimStart())
      .join("\n");
    if (!data) return;

    let parsed: unknown;
    try {
      parsed = JSON.parse(data);
    } catch {
      throw new Error("The scan API emitted malformed event data.");
    }
    if (!isAgentEvent(parsed)) {
      throw new Error("The scan API emitted an event with an invalid schema.");
    }

    const update = progressForEvent(parsed);
    if (update) onProgress?.(update);
    if (parsed.type === "run_failed" || parsed.type === "run_cancelled") {
      failedMessage = parsed.message || "The accessibility run did not complete.";
    }
    if (parsed.type === "run_completed") {
      const value = parsed.payload.report;
      if (!isScanResult(value)) {
        throw new Error("The scan API completed without a valid report.");
      }
      report = value;
    }
  };

  try {
    while (true) {
      const { value, done } = await reader.read();
      buffer += decoder.decode(value, { stream: !done });
      buffer = buffer.replace(/\r\n/g, "\n");
      let boundary = buffer.indexOf("\n\n");
      while (boundary >= 0) {
        consumeEvent(buffer.slice(0, boundary));
        buffer = buffer.slice(boundary + 2);
        boundary = buffer.indexOf("\n\n");
      }
      if (done) break;
    }
  } finally {
    reader.releaseLock();
  }

  if (failedMessage) throw new Error(failedMessage);
  if (!report) throw new Error("The scan event stream ended before a final report was received.");
  return report;
}
