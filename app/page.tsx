import Link from "next/link";
import { Activity, BookOpen, FileChartColumn, Globe, Layers3, ScanLine, ShieldCheck } from "lucide-react";

const tools = [
  { title: "State Explorer", description: "Review the tabs and disclosures the browser observed during an audit.", href: "/app/state-explorer", icon: Layers3 },
  { title: "Audit reports", description: "Review your findings and export them in JSON, Markdown, or SARIF.", href: "/app/reports", icon: FileChartColumn },
  { title: "WCAG learning studio", description: "Study accessibility patterns for keyboard navigation, ARIA, and common components.", href: "/learn", icon: BookOpen },
];

const workflow = [
  { title: "Open an authorized URL", description: "Load one public page in Chromium.", icon: Globe },
  { title: "Check the rendered page", description: "Run axe-core and explore observed tabs and disclosures.", icon: ScanLine },
  { title: "Review the evidence", description: "Inspect affected elements and export your findings.", icon: FileChartColumn },
];

export default function HomePage() {
  return (
    <>
      <section className="home-hero border-b border-neutral-200 dark:border-neutral-800">
        <div className="site-width grid items-center gap-10 py-12 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:py-24">
          <div>
            <p className="mb-5 flex items-center gap-2 text-sm font-semibold text-emerald-800 dark:text-emerald-300">
              <ShieldCheck size={19} aria-hidden="true" /> Web accessibility audits
            </p>
            <h1 className="max-w-[15ch] text-4xl leading-[1.03] font-semibold tracking-tight text-neutral-950 sm:text-6xl lg:text-[4.4rem] dark:text-white">
              Find barriers on the web.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
              Audit a page in a real browser, explore interactive states, and get evidence you can use to fix accessibility issues.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/app/scan" className="product-button product-primary">
                <ScanLine size={18} aria-hidden="true" /> Start an audit
              </Link>
              <Link href="/demo" className="product-button product-secondary">Try the demo lab</Link>
            </div>
            <p className="mt-6 text-sm text-neutral-600 dark:text-neutral-400">Chromium browser audits · axe-core WCAG checks</p>
          </div>

          <section aria-labelledby="workflow-title" className="rounded-3xl border border-emerald-950/15 bg-[#102c24] p-5 text-white shadow-xl shadow-emerald-950/15 sm:p-7 dark:border-emerald-300/20">
            <div className="flex items-center gap-3 border-b border-white/15 pb-5">
              <div className="grid size-10 place-items-center rounded-xl bg-emerald-300/15 text-emerald-200">
                <Activity size={21} aria-hidden="true" />
              </div>
              <h2 id="workflow-title" className="text-lg font-semibold">How an audit works</h2>
            </div>
            <ol className="mt-5 flex flex-col gap-3">
              {workflow.map(({ title, description, icon: Icon }) => (
                <li key={title} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5">
                  <Icon size={19} className="mt-0.5 shrink-0 text-emerald-200" aria-hidden="true" />
                  <div>
                    <p className="font-medium">{title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-emerald-50/75">{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </section>

      <section aria-labelledby="workspace-title" className="site-width py-12 sm:py-16">
        <h2 id="workspace-title" className="text-3xl font-semibold tracking-tight">Explore the workspace</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {tools.map(({ title, description, href, icon: Icon }) => (
            <Link key={href} href={href} className="product-panel group block p-6 transition-colors hover:border-emerald-700 dark:hover:border-emerald-400">
              <Icon size={23} aria-hidden="true" className="mb-4 text-emerald-800 dark:text-emerald-300" />
              <h3 className="text-lg font-semibold group-hover:underline group-hover:underline-offset-4">{title}</h3>
              <p className="mt-2 leading-relaxed text-neutral-600 dark:text-neutral-400">{description}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
