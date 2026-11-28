"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { useTheme } from "@/components/theme/ThemeProvider";

const navigation = [
  { label: "Scanner", href: "/app/scan" },
  { label: "Dashboard", href: "/app/dashboard" },
  { label: "Demo Lab", href: "/demo" },
  { label: "Learn", href: "/learn" },
  { label: "Docs", href: "/docs" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { isDark, setTheme } = useTheme();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const menuOpen = openPath === pathname;

  const links = navigation.map(({ label, href }) => (
    <Link
      key={href}
      href={href}
      aria-current={pathname === href ? "page" : undefined}
      onClick={() => setOpenPath(null)}
      className="nav-link"
    >
      {label}
    </Link>
  ));

  return (
    <header
      className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur-md dark:border-neutral-800 dark:bg-[#121212]/95"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setOpenPath(null);
          menuToggle.current?.focus();
        }
      }}
    >
      <div className="site-width flex min-h-16 items-center justify-between gap-3">
        <Link href="/" onClick={() => setOpenPath(null)} className="flex shrink-0 items-center gap-2.5 text-lg font-bold tracking-tight" aria-label="WebAble AI home">
          <Image src="/logowebableai.png" alt="" width={33} height={33} className="rounded-lg" priority />
          <span>WebAble <span className="text-emerald-800 dark:text-emerald-300">AI</span></span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {links}
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <a href="https://github.com/abhinav28birajdar/WebAble-AI" className="nav-icon hidden sm:grid" aria-label="WebAble AI on GitHub">
            <GithubIcon className="size-5" />
          </a>
          <button type="button" onClick={() => setTheme(isDark ? "light" : "dark")} className="nav-icon" aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}>
            {isDark ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
          </button>
          <Link href="/app/scan" className="product-button product-primary hidden sm:inline-flex">Start an audit</Link>
          <button
            ref={menuToggle}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setOpenPath(menuOpen ? null : pathname)}
            className="nav-icon lg:hidden"
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <div id="mobile-navigation" hidden={!menuOpen} className="border-t border-neutral-200 dark:border-neutral-800 lg:hidden">
        <nav aria-label="Mobile navigation" className="site-width grid gap-1 py-3">{links}</nav>
      </div>
    </header>
  );
}
