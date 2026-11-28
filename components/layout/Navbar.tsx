"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Sun,
  Moon,
  Menu,
  X,
  ChevronDown,
  Globe,
  Sliders,
  Wrench,
  Sparkles,
} from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { useTheme } from "@/components/theme/ThemeProvider";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Scanner", href: "/app/scan" },
  { name: "Demo Lab", href: "/demo" },
  { name: "State Explorer", href: "/app/state-explorer" },
  { name: "Repair Studio", href: "/app/repair" },
  { name: "Docs ↗", href: "/docs", external: true },
  { name: "Learn", href: "/learn" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, setTheme, isDark } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-[#121212]/95 backdrop-blur-xs border-b border-neutral-200 dark:border-neutral-800">
      <div className="h-14 px-4 sm:px-6 flex items-center justify-between">
        {/* Brand: Logo + Monospace Uppercase Text */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-neutral-900 dark:text-white group select-none py-1"
          aria-label="WebAble AI Home"
        >
          <div className="relative w-6 h-6 flex items-center justify-center shrink-0">
            <Image
              src="/logowebableai.png"
              alt="WebAble AI Logo"
              width={24}
              height={24}
              className="object-contain grayscale group-hover:grayscale-0 transition-all duration-200"
              priority
            />
          </div>
          <span className="font-mono text-xs uppercase tracking-wider font-semibold text-neutral-900 dark:text-neutral-100 group-hover:text-emerald-600 transition-colors">
            WEBABLE<span className="text-emerald-600">.AI</span>
          </span>
        </Link>

        {/* Center Links: Strict Uppercase Monospace font-mono text-xs uppercase tracking-wider */}
        <nav
          className="hidden md:flex items-center space-x-6 text-neutral-600 dark:text-neutral-300 font-mono text-xs uppercase tracking-wider"
          aria-label="Main Navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href || pathname?.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "hover:text-emerald-600 transition-colors py-1 flex items-center gap-0.5",
                  isActive
                    ? "text-emerald-600 font-semibold"
                    : "text-neutral-600 dark:text-neutral-400"
                )}
              >
                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Action Controls: Bordered Ghost Button + Solid Emerald-600 Button */}
        <div className="flex items-center gap-2.5">
          {/* GitHub / Log In button: Bordered Ghost */}
          <a
            href="https://github.com/abhinav28birajdar/WebAble-AI"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono text-xs uppercase tracking-wider rounded-md hover:bg-neutral-50 dark:hover:bg-neutral-850 hover:text-emerald-600 hover:border-emerald-600/40 transition-colors"
            aria-label="GitHub Repository"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>

          {/* Theme Switcher */}
          <button
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="p-1.5 text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer border border-transparent hover:border-neutral-200 dark:hover:border-neutral-800 rounded-md"
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-neutral-600" />}
          </button>

          {/* Solid Emerald-600 Primary Button */}
          <Link
            href="/app/scan"
            className="inline-flex items-center justify-center px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs uppercase tracking-wider rounded-md font-medium transition-colors shadow-none"
          >
            Sign Up
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 focus-visible:outline-none"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212] p-4 flex flex-col gap-2 font-mono text-xs uppercase tracking-wider">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="py-2 px-3 border border-transparent hover:border-neutral-200 dark:hover:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-200"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-2 border-t border-neutral-200 dark:border-neutral-800 flex flex-col gap-2">
            <a
              href="https://github.com/abhinav28birajdar/WebAble-AI"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 px-3 border border-neutral-200 dark:border-neutral-800 text-center text-neutral-700 dark:text-neutral-300 flex items-center justify-center gap-2"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub Repository</span>
            </a>
            <Link
              href="/app/scan"
              className="py-2.5 px-3 bg-emerald-600 text-white text-center font-medium"
            >
              Sign Up / Start Scan
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
