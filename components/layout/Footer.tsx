"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Globe,
  ShieldCheck,
  Sparkles,
  ExternalLink,
  Heart,
  Code2,
} from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";

// Custom SVG Icons for X, Instagram, Facebook for crisp, attractive social icons
function TwitterXIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function FacebookIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/60 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand info & Developer Profile */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-xl overflow-hidden ring-1 ring-emerald-500/30 bg-white dark:bg-slate-900 flex items-center justify-center">
                <Image
                  src="/logowebableai.png"
                  alt="WebAble AI Logo"
                  width={36}
                  height={36}
                  className="object-contain p-0.5"
                />
              </div>
              <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-white">
                WebAble<span className="text-emerald-600 dark:text-emerald-400">.AI</span>
              </span>
            </Link>

            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm leading-relaxed">
              Making the web accessible, intelligently. The premier AI-driven accessibility engineering platform for deterministic WCAG 2.2 detection, interactive UI state exploration, and automated source-code self-repair.
            </p>

            {/* Creator / Developer Badge */}
            <div className="pt-2">
              <div className="inline-flex items-center gap-3 p-2 pr-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
                <div className="relative w-10 h-10 rounded-xl overflow-hidden ring-2 ring-emerald-500/40 shrink-0">
                  <Image
                    src="/Profile image.jpg"
                    alt="Abhinav - Creator of WebAble AI"
                    width={40}
                    height={40}
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 font-medium">
                    Built with <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> by
                  </span>
                  <a
                    href="https://github.com/abhinav28birajdar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center gap-1 group"
                  >
                    <span>Abhinav (abhinav28birajdar)</span>
                    <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-emerald-500 transition-colors" />
                  </a>
                </div>
              </div>
            </div>

            {/* Find us on Social Links with Attractive Icons */}
            <div className="flex flex-col gap-2 pt-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Find us on
              </span>
              <div className="flex items-center gap-2">
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-white hover:bg-slate-900 dark:hover:bg-slate-800 transition-all hover:scale-105"
                  aria-label="Follow WebAble AI on X"
                >
                  <TwitterXIcon className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-white hover:bg-gradient-to-tr hover:from-amber-500 hover:via-rose-500 hover:to-purple-600 transition-all hover:scale-105"
                  aria-label="Follow WebAble AI on Instagram"
                >
                  <InstagramIcon className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-white hover:bg-blue-600 transition-all hover:scale-105"
                  aria-label="Follow WebAble AI on Facebook"
                >
                  <FacebookIcon className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://github.com/abhinav28birajdar/WebAble-AI"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-white hover:bg-slate-900 dark:hover:bg-slate-700 transition-all hover:scale-105"
                  aria-label="WebAble AI GitHub repository"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Product Navigation */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Platform Features
            </h4>
            <ul className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/app/scan" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  URL Accessibility Scanner
                </Link>
              </li>
              <li>
                <Link href="/demo" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Interactive Demo Lab (12 Fixtures)
                </Link>
              </li>
              <li>
                <Link href="/app/state-explorer" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  UI State & Transition Explorer
                </Link>
              </li>
              <li>
                <Link href="/app/repair" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  AI Source Repair Studio
                </Link>
              </li>
              <li>
                <Link href="/app/visual-inspector" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Visual Screenshot Inspector
                </Link>
              </li>
              <li>
                <Link href="/app/responsive-lab" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Responsive & Viewport Lab
                </Link>
              </li>
            </ul>
          </div>

          {/* Learning & WCAG */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Accessibility & WCAG
            </h4>
            <ul className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/learn" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Learning Studio Overview
                </Link>
              </li>
              <li>
                <Link href="/learn/wcag" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  WCAG 2.2 Principles & Rules
                </Link>
              </li>
              <li>
                <Link href="/learn/components" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Accessible Component Patterns
                </Link>
              </li>
              <li>
                <Link href="/learn/keyboard" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Keyboard & Focus Navigation
                </Link>
              </li>
              <li>
                <Link href="/learn/aria" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  ARIA Authoring Practices (APG)
                </Link>
              </li>
              <li>
                <Link href="/app/reports" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  PDF & SARIF Reports
                </Link>
              </li>
            </ul>
          </div>

          {/* Developer & Architecture */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Developers & CI
            </h4>
            <ul className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/developers/cli" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  webable CLI Tool
                </Link>
              </li>
              <li>
                <Link href="/developers/github" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  GitHub Actions CI Pipeline
                </Link>
              </li>
              <li>
                <Link href="/developers/api" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  FastAPI OpenAPI Spec
                </Link>
              </li>
              <li>
                <Link href="/docs" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Architecture & Docs
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Privacy & Zero-Storage Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & disclaimer */}
        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span>© 2026 WebAble AI. MIT License.</span>
            <span className="hidden sm:inline">•</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-medium">No database required. 100% Client-Owned State.</span>
          </div>
          <div className="text-[11px] text-slate-400 dark:text-slate-500 text-center sm:text-right max-w-md">
            Automated scanning detects deterministic WCAG violations. Manual review is always required for full compliance verification.
          </div>
        </div>
      </div>
    </footer>
  );
}
