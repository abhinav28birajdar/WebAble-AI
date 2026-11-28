import Link from "next/link";
import Image from "next/image";

const links = [
  {
    title: "Workspace",
    items: [
      { label: "Accessibility scanner", href: "/app/scan" },
      { label: "Dashboard", href: "/app/dashboard" },
      { label: "State Explorer", href: "/app/state-explorer" },
      { label: "Repair Studio", href: "/app/repair" },
      { label: "Visual Inspector", href: "/app/visual-inspector" },
      { label: "Responsive Lab", href: "/app/responsive-lab" },
    ],
  },
  {
    title: "Resources",
    items: [
      { label: "Demo Lab", href: "/demo" },
      { label: "WCAG learning studio", href: "/learn" },
      { label: "WCAG principles", href: "/learn/wcag" },
      { label: "Keyboard navigation", href: "/learn/keyboard" },
      { label: "ARIA authoring", href: "/learn/aria" },
      { label: "Component patterns", href: "/learn/components" },
      { label: "Platform documentation", href: "/docs" },
      { label: "How it works", href: "/how-it-works" },
    ],
  },
  {
    title: "Developers",
    items: [
      { label: "API reference", href: "/developers/api" },
      { label: "Command-line tool", href: "/developers/cli" },
      { label: "GitHub Actions", href: "/developers/github" },
      { label: "Audit reports", href: "/app/reports" },
      { label: "Baseline comparison", href: "/app/compare" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-[#101412]">
      <div className="site-width grid grid-cols-2 gap-x-5 gap-y-8 py-10 sm:grid-cols-4">
        <div className="col-span-2 sm:col-span-1">
          <Link href="/" className="inline-flex items-center gap-2 font-bold">
            <Image src="/logowebableai.png" alt="" width={30} height={30} className="rounded-lg" />
            WebAble AI
          </Link>
          <p className="mt-3 max-w-[15rem] text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">Browser-based accessibility audits and WCAG learning tools.</p>
        </div>
        {links.map(({ title, items }) => (
          <div key={title}>
            <h2 className="text-sm font-semibold">{title}</h2>
            <ul className="mt-3 space-y-1 text-sm text-neutral-600 dark:text-neutral-400">
              {items.map(({ label, href }) => (
                <li key={href}><Link className="inline-flex min-h-8 items-center hover:underline" href={href}>{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="site-width flex flex-wrap justify-between gap-4 border-t border-neutral-200 py-5 text-sm text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">
        <span>© 2026 WebAble AI</span>
        <div className="flex gap-5">
          <Link href="/features" className="hover:underline">Features</Link>
          <Link href="/about" className="hover:underline">About</Link>
          <Link href="/privacy" className="hover:underline">Privacy</Link>
          <a href="https://github.com/abhinav28birajdar/WebAble-AI" className="hover:underline">GitHub</a>
        </div>
      </div>
    </footer>
  );
}
