import Link from "next/link";
import Image from "next/image";
import { ExternalLink, Heart, ShieldCheck } from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { EmeraldButton } from "@/components/ui/EmeraldButton";

export const metadata = {
  title: "About WebAble AI — Built by Abhinav",
  description: "Learn about the mission of WebAble AI and its creator, Abhinav Birajdar.",
};

export default function AboutPage() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-16 flex flex-col gap-12">
      <div className="flex flex-col items-center text-center gap-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          Mission &amp; Creator
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white font-editorial">
          Building a Web <span className="italic font-normal">Everyone Can Use</span>
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-400 max-w-xl">
          Making accessibility engineering intuitive, automated, and mathematically verifiable for developers worldwide.
        </p>
      </div>

      {/* Creator Profile Card */}
      <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col sm:flex-row items-center gap-8">
        <div className="relative w-28 h-28 rounded-2xl overflow-hidden ring-4 ring-emerald-500/30 shrink-0">
          <Image
            src="/Profile image.jpg"
            alt="Abhinav Birajdar"
            width={112}
            height={112}
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-3 text-center sm:text-left">
          <div className="flex flex-col">
            <span className="text-xs text-slate-400 font-medium flex items-center justify-center sm:justify-start gap-1">
              Architect &amp; Lead Engineer
            </span>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              Abhinav Birajdar
            </h3>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-lg">
            Software engineer passionate about AI systems, browser automation, and digital accessibility. Created WebAble AI to eliminate the gap between automated testing and source code remediation.
          </p>

          <div className="flex items-center justify-center sm:justify-start gap-3 pt-1">
            <a
              href="https://github.com/abhinav28birajdar/WebAble-AI"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-white hover:text-emerald-600 bg-slate-100 dark:bg-slate-800 px-3.5 py-1.5 rounded-full transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub: abhinav28birajdar/WebAble-AI</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-60" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
