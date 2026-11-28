<p align="center">
  <img src="public/logowebableai.png" alt="WebAble AI Logo" width="100" height="100" />
</p>

<h1 align="center">WebAble AI</h1>

<p align="center">
  <strong>Version 2.0 — Advanced AI Engineering Edition</strong><br />
  <em>Making the Web Accessible, Intelligently.</em><br />
  <strong>Detect. Understand. Repair. Verify.</strong>
</p>

<p align="center">
  <a href="https://github.com/abhinav28birajdar/WebAble-AI/stargazers">
    <img src="https://img.shields.io/github/stars/abhinav28birajdar/WebAble-AI?style=for-the-badge&logo=github&color=059669" alt="GitHub Stars" />
  </a>
  <a href="https://github.com/abhinav28birajdar/WebAble-AI/blob/main/LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-059669.svg?style=for-the-badge" alt="License: MIT" />
  </a>
  <a href="https://www.w3.org/WAI/standards-guidelines/wcag/">
    <img src="https://img.shields.io/badge/WCAG-2.2%20Level%20AA-059669?style=for-the-badge&logo=w3c&logoColor=white" alt="WCAG 2.2 AA" />
  </a>
  <a href="https://github.com/abhinav28birajdar/WebAble-AI/actions">
    <img src="https://img.shields.io/badge/CI%2FCD-GitHub%20Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white" alt="CI/CD" />
  </a>
  <a href="https://github.com/abhinav28birajdar/WebAble-AI">
    <img src="https://img.shields.io/badge/Database-Zero%20(100%25%20Stateless)-purple?style=for-the-badge" alt="Zero Database" />
  </a>
</p>

---

## 🛠️ Built With & Skills

### Frontend & UI/UX
<p align="left">
  <img src="https://img.shields.io/badge/Next.js%2016-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript%205-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/GSAP_Animations-88CE02?style=for-the-badge&logo=greensock&logoColor=white" alt="GSAP" />
  <img src="https://img.shields.io/badge/Lucide_Icons-F05032?style=for-the-badge&logo=lucide&logoColor=white" alt="Lucide" />
</p>

### Backend & Automation
<p align="left">
  <img src="https://img.shields.io/badge/Python%203.12+-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python 3.12" />
  <img src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/Playwright_Chromium-2EAD33?style=for-the-badge&logo=playwright&logoColor=white" alt="Playwright" />
  <img src="https://img.shields.io/badge/axe--core%204.10-008080?style=for-the-badge&logo=w3c&logoColor=white" alt="axe-core" />
  <img src="https://img.shields.io/badge/Google_Gemini_AI-4285F4?style=for-the-badge&logo=google&logoColor=white" alt="Gemini AI" />
  <img src="https://img.shields.io/badge/Pytest-0A9EDC?style=for-the-badge&logo=pytest&logoColor=white" alt="Pytest" />
</p>

### DevOps, Standards & Cloud
<p align="left">
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" />
  <img src="https://img.shields.io/badge/Google_Cloud_Run-4285F4?style=for-the-badge&logo=googlecloud&logoColor=white" alt="Cloud Run" />
  <img src="https://img.shields.io/badge/OASIS_SARIF_v2.1-4B0082?style=for-the-badge&logo=security&logoColor=white" alt="SARIF" />
  <img src="https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white" alt="GitHub Actions" />
</p>

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Operating Modes](#-operating-modes)
- [Key Engineering Pillars](#-key-engineering-pillars)
- [12 Interactive Demo Scenarios](#-12-interactive-demo-scenarios)
- [Zero-Database Stateless Architecture](#-zero-database-stateless-architecture)
- [Developer CLI Tool (`webable`)](#-developer-cli-tool-webable)
- [GitHub Actions CI Pipeline](#-github-actions-ci-pipeline)
- [Quick Start & Local Development](#-quick-start--local-development)
- [Production Docker & Cloud Run](#-production-docker--cloud-run)
- [Author & Social Links](#-author--social-links)

---

## 🌟 Overview

**WebAble AI** is an accessibility investigation workspace. Its URL audit uses a request-scoped LangGraph workflow, isolated Playwright Chromium, real axe-core results, and bounded exploration of observed same-page tabs and disclosures.

1. **Deterministic Rule Engine**: Runs axe-core against rendered pages and reports actual violations with the affected node evidence.
2. **Bounded State Exploration**: Tests observed tabs and disclosure controls without submitting forms or navigating to another site.
3. **Observable Execution**: Streams versioned server-sent events from the active run; cancellation closes the request-scoped browser.
4. **No application database**: Scan results are held in the browser's local workspace and can be exported using existing report tools.

The URL-only scanner does not inspect repository source, generate or verify repairs, create pull requests, or establish complete WCAG conformance. Gemini is optional and is used only to rank already-approved controls when configured.

---

## 🚀 Operating Modes

### Mode 1 — URL Accessibility Scanner (`/app/scan`)
- Validates the target URL and public DNS addresses, then launches a fresh headless Chromium context.
- Runs bundled axe-core 4.14.1 checks tagged WCAG 2 A/AA, WCAG 2.1 A/AA, and WCAG 2.2 AA.
- Explores the initial page and up to five observed same-page tabs/disclosures.
- Emulates one selected viewport: Desktop (1440px), Tablet (768px), or Mobile (390px).
- Does not perform multi-page crawling, form submission, keyboard testing, or repository repair.

### Mode 2 — AI Source Repair Studio (`/app/repair`)
- The current UI is a review surface only; source retrieval, patch generation, repair verification, and GitHub pull-request creation are not connected to the audit backend.

### Mode 3 — Interactive Laboratory (`/demo`)
- Provides client-side educational examples; it is not connected to the request-scoped browser agent or a source-repair verifier.

### Mode 4 — Developer CI & CLI Tool (`/developers/cli`)
- Standalone command-line package `@webable/cli` (`webable scan`, `webable fixtures test`).
- Reusable GitHub Actions workflow for pull-request gating and OASIS SARIF report uploads.

### Mode 5 — Accessibility Learning Studio (`/learn`)
- Comprehensive interactive educational guides:
  - **WCAG 2.2 POUR Principles**: Perceivable, Operable, Understandable, Robust.
  - **Component Blueprints**: W3C WAI-ARIA Authoring Practices Guide (APG).
  - **Keyboard & Focus**: Roving tabindex, focus trapping, and focus visibility rings.
  - **ARIA Rules**: `aria-label`, `aria-labelledby`, `aria-expanded`, and live regions.

---

## 🎯 Key Engineering Pillars

```mermaid
flowchart LR
    A["01. Detect\n(Chromium + axe-core)"] --> B["02. Understand\n(Grounded Gemini AI)"]
    B --> C["03. Repair\n(Unified AST Diff)"]
    C --> D["04. Verify\n(Playwright E2E Assertion)"]
```

- **Color Contrast Calculations**: Implements the W3C relative luminance formula $L = 0.2126 R + 0.7152 G + 0.0722 B$ to verify 4.5:1 (AA) and 7:1 (AAA) thresholds.
- **Visual Bounding Box Canvas**: Pins exact coordinates (`x, y, width, height`) over screenshots for spatial debugging.
- **Responsive Viewport Lab**: Tests WCAG 1.4.10 Reflow (200% text zoom without 2D scrolling) and 48×48px touch targets.
- **Baseline Comparison Engine**: Import historical JSON audits to calculate new regressions vs resolved findings with mathematical certainty.

---

## 🧪 12 Interactive Demo Scenarios

| # | Fixture Title | Category | WCAG Criterion | Severity |
| :-: | :--- | :--- | :--- | :---: |
| 1 | **Missing Accessible Button Name** | Semantic HTML | 4.1.2 Name, Role, Value (A) | Critical |
| 2 | **Missing Image Alternative Text** | Images & Alt | 1.1.1 Non-text Content (A) | Critical |
| 3 | **Missing Form Input Label** | Forms & Inputs | 3.3.2 Labels or Instructions (A) | Critical |
| 4 | **Unannounced Form Validation Error** | Forms & Inputs | 3.3.1 Error Identification (A) | Serious |
| 5 | **Keyboard-Inaccessible Dropdown** | Keyboard & Focus | 2.1.1 Keyboard (A) | Critical |
| 6 | **Dialog Missing Focus Trap & Escape** | Keyboard & Focus | 2.1.2 No Keyboard Trap (A) | Serious |
| 7 | **Missing Visible Focus Indicator** | Visual & Contrast | 2.4.7 Focus Visible (AA) | Serious |
| 8 | **Conflicting ARIA Semantic Role** | ARIA Semantics | 4.1.2 Name, Role, Value (A) | Moderate |
| 9 | **Insufficient Color Contrast Ratio** | Visual & Contrast | 1.4.3 Contrast Minimum (AA) | Serious |
| 10 | **Inaccessible Tab Navigation** | Dynamic Widgets | 2.1.1 Keyboard (A) | Moderate |
| 11 | **Missing Dynamic Live Status Region** | Dynamic Content | 4.1.3 Status Messages (AA) | Moderate |
| 12 | **Skipped Heading Hierarchy (h1 to h4)** | Semantic HTML | 1.3.1 Info and Relationships (A) | Minor |

---

## 🔒 Zero-Database Stateless Architecture

WebAble AI operates with **no persistent database**:
- **Zero Database Overhead**: No PostgreSQL, MongoDB, Redis, or SQLite required.
- **Client-Owned State**: Audit results and findings belong exclusively to the user's browser session.
- **Exportable Formats**: Raw JSON, OASIS SARIF v2.1.0, formatted Markdown, and printable PDF reports.
- **SSRF Protection**: Built-in network validation blocks access to private subnets (RFC 1918), loopback, and cloud metadata endpoints.

---

## 💻 Developer CLI Tool (`webable`)

The standalone `@webable/cli` package allows running audits in pre-commit hooks and CI pipelines:

```bash
# Execute standard scan
node packages/webable-cli/bin/webable.js scan https://example.com

# Deep scan with SARIF report output
node packages/webable-cli/bin/webable.js scan https://example.com --mode deep --output report.sarif

# Run 12 deterministic test fixtures
node packages/webable-cli/bin/webable.js fixtures test

# Compare against historical baseline
node packages/webable-cli/bin/webable.js compare baseline.json current.json
```

---

## ⚙️ GitHub Actions CI Pipeline

Add `.github/workflows/accessibility.yml` to your repository:

```yaml
name: Accessibility CI Audit

on:
  pull_request:
    branches: [main]

jobs:
  accessibility:
    name: WebAble AI Scan
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: Install & Start Preview Server
        run: |
          npm ci
          npm run build
          npm run start &
          npx wait-on http://localhost:3000

      - name: Run WebAble Accessibility Scan
        run: npx @webable/cli scan http://localhost:3000 --output report.sarif

      - name: Upload SARIF to GitHub Security Code Scanning
        uses: github/codeql-action/upload-sarif@v3
        if: always()
        with:
          sarif_file: report.sarif
```

---

## 💻 Quick Start & Local Development

### Prerequisites
- **Node.js**: v20 or higher
- **Python**: v3.12 or higher
- **Git**

### Installation

```powershell
# 1. Clone repository
git clone https://github.com/abhinav28birajdar/WebAble-AI.git
cd WebAble-AI

# 2. Configure optional environment values
Copy-Item .env.example .env

# 3. Install frontend and backend dependencies
npm ci
python -m pip install -r services/api/requirements.lock
python -m playwright install chromium

# 4. Start the API (first PowerShell terminal)
python services/api/main.py

# 5. Start Next.js (second PowerShell terminal)
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

The Next.js development server proxies `/api/v1` to the local API at `http://127.0.0.1:8000`. Configure `GEMINI_API_KEY` and `AGENT_MODEL` in `.env` only if you want model-assisted ranking; deterministic exploration works without credentials.

### Run Tests

```powershell
# Run Next.js Production Build (TypeScript & Prerender verification)
npm run build

# Run backend tests (network calls and model access are mocked)
python -m pytest services/api/tests

# Run CLI Tool Fixture Verification
node packages/webable-cli/bin/webable.js fixtures test
```

---

## 🐳 Production Docker & Cloud Run

The Vercel project uses the same container so Next.js, FastAPI, and Playwright Chromium are deployed together. Connect the GitHub repository with `master` as the production branch and use the default root directory. After deployment, check `/ready` for scanner readiness.

Build and run the unified container locally:

```bash
# Build production Docker image
docker build -t webable-ai .

# Run container on port 8080
docker run --env-file .env -p 8080:8080 webable-ai
```

The container runs the Next.js frontend and FastAPI backend together. `GET /health` and `GET /ready` are available through the frontend proxy. A running scan is request-scoped and is not recoverable after a server restart; export reports locally.

### Docker Hub releases

In the GitHub repository, set `DOCKERHUB_USERNAME` and `DOCKERHUB_TOKEN` as Actions secrets. Use a Docker Hub access token with write access to the `webable-ai` repository. Run **Docker Hub Release** on the `master` branch to build and verify the container, then publish the commit SHA and `latest` tags. To verify the container without publishing it, uncheck the publish option when starting the workflow.

```bash
docker run --rm -p 8080:8080 <dockerhub-username>/webable-ai:latest
```

Open `http://localhost:8080` to use the app or `http://localhost:8080/ready` to check scanner readiness.

---

## 👨‍💻 Author & Social Links

Created with ❤️ by **Abhinav Birajdar**.

<p align="left">
  <a href="https://github.com/abhinav28birajdar">
    <img src="https://img.shields.io/badge/GitHub-abhinav28birajdar-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Profile" />
  </a>
  <a href="https://github.com/abhinav28birajdar/WebAble-AI">
    <img src="https://img.shields.io/badge/Repository-WebAble--AI-059669?style=for-the-badge&logo=github&logoColor=white" alt="WebAble AI Repo" />
  </a>
  <a href="https://x.com">
    <img src="https://img.shields.io/badge/X-Follow-000000?style=for-the-badge&logo=x&logoColor=white" alt="X" />
  </a>
  <a href="https://instagram.com">
    <img src="https://img.shields.io/badge/Instagram-Follow-E4405F?style=for-the-badge&logo=instagram&logoColor=white" alt="Instagram" />
  </a>
  <a href="https://facebook.com">
    <img src="https://img.shields.io/badge/Facebook-Connect-1877F2?style=for-the-badge&logo=facebook&logoColor=white" alt="Facebook" />
  </a>
</p>

---

<p align="center">
  <strong>© 2026 WebAble AI. MIT Licensed. Making the Web Accessible, Intelligently.</strong>
</p>
