import Link from "next/link";
import { ShieldCheck, Lock, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Privacy & Zero-Storage Policy — WebAble AI",
  description: "WebAble AI zero database, zero file retention, and privacy-first engineering architecture.",
};

export default function PrivacyPage() {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 flex flex-col gap-8">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-semibold uppercase tracking-wider mb-2">
          <Lock className="w-3.5 h-3.5" />
          Feature Group W — Privacy &amp; Data Safety
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-editorial">
          Privacy <span className="italic font-normal">&amp;</span> Zero-Storage Architecture
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
          WebAble AI was intentionally architected from day one to operate completely without a persistent database.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col gap-6">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Our Privacy Guarantees
        </h2>
        <div className="flex flex-col gap-4 text-xs text-slate-600 dark:text-slate-300">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900 dark:text-white block mb-0.5">
                No Database Persistence
              </span>
              We do not run PostgreSQL, MongoDB, MySQL, Firebase, Supabase, Redis, or SQLite. No user accounts or scan logs are stored on our servers.
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900 dark:text-white block mb-0.5">
                Client-Owned Workspace
              </span>
              All scan datasets and findings belong exclusively to the user&apos;s browser session. You can clear your workspace with 1 click or download it as JSON.
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900 dark:text-white block mb-0.5">
                Strict SSRF &amp; Network Egress Bounds
              </span>
              The scanner enforces strict SSRF protections, preventing browser navigation into loopback addresses, metadata servers, or private corporate subnets.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
