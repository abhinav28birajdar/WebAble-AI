import Link from "next/link";
import { ShieldCheck, Lock, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Privacy & Zero-Storage Policy — WebAble AI",
  description: "WebAble AI zero database, zero file retention, and privacy-first engineering architecture.",
};

export default function PrivacyPage() {
  const guarantees = [
    {
      title: "No Database Persistence",
      desc: "We do not run PostgreSQL, MongoDB, MySQL, Firebase, Supabase, Redis, or SQLite. No user accounts or scan logs are stored on our servers.",
    },
    {
      title: "Client-Owned Workspace",
      desc: "All scan datasets and findings belong exclusively to the user's browser session. You can clear your workspace with 1 click or download it as JSON.",
    },
    {
      title: "Strict SSRF & Network Egress Bounds",
      desc: "The scanner enforces strict SSRF protections, preventing browser navigation into loopback addresses, metadata servers, or private corporate subnets.",
    },
  ];

  return (
    <div className="w-full flex flex-col bg-white dark:bg-[#121212] select-none">
      {/* Header Bar */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 p-8 sm:p-14 flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-600 rounded-none inline-block" />
          <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-semibold">
            FEATURE GROUP W // PRIVACY &amp; DATA SAFETY
          </span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
          Privacy <span className="italic font-serif font-normal">&amp;</span> Zero-Storage Architecture
        </h1>
        <p className="text-sm sm:text-base text-neutral-500 max-w-2xl leading-relaxed">
          WebAble AI was intentionally architected from day one to operate completely without a persistent database.
        </p>
      </div>

      {/* Horizontal Spacer Band */}
      <div className="h-10 bg-[#FAFAFA] dark:bg-[#161616] border-b border-neutral-200 dark:border-neutral-800 flex items-center px-4 sm:px-6 font-mono text-[11px] text-neutral-400 uppercase tracking-wider">
        CORE PRIVACY GUARANTEES // ZERO LOG RETENTION
      </div>

      {/* Guarantees List in Architectural Grid */}
      <div className="flex flex-col divide-y divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212]">
        {guarantees.map((g, idx) => (
          <div
            key={g.title}
            className="p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 hover:bg-neutral-50/50 dark:hover:bg-neutral-850/50 transition-colors"
          >
            <div className="flex items-start gap-4">
              <span className="font-mono text-xs text-emerald-600 font-semibold">
                0{idx + 1}
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-mono text-xs uppercase tracking-wider font-semibold text-neutral-900 dark:text-white">
                  {g.title}
                </h3>
                <p className="text-xs text-neutral-500 max-w-2xl leading-relaxed font-sans">
                  {g.desc}
                </p>
              </div>
            </div>

            <span className="font-mono text-[10px] text-emerald-600 uppercase tracking-wider font-semibold px-2 py-0.5 border border-emerald-300 bg-emerald-50 dark:bg-emerald-950/20 shrink-0">
              VERIFIED COMPLIANT
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
