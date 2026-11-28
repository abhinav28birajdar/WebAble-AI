import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

export const metadata: Metadata = {
  title: "WebAble AI — Architectural Accessibility Engineering",
  description:
    "Architectural grid AI web accessibility testing, intelligent UI state investigation, and source-code self-repair platform. Detect. Understand. Repair. Verify.",
  icons: {
    icon: [
      { url: "/logowebableai.png", type: "image/png" },
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    shortcut: "/logowebableai.png",
    apple: "/logowebableai.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full antialiased">
      <head>
        <link rel="icon" href="/logowebableai.png" type="image/png" />
        <link rel="shortcut icon" href="/logowebableai.png" type="image/png" />
        <link rel="apple-touch-icon" href="/logowebableai.png" />
      </head>
      {/* Outer Canvas: bg-[#FAFAFA] dark:bg-[#0A0A0A] */}
      <body className="min-h-full bg-[#FAFAFA] dark:bg-[#0A0A0A] text-neutral-900 dark:text-neutral-100 selection:bg-emerald-600/20 selection:text-emerald-700">
        <ThemeProvider defaultTheme="light">
          {/* Centered Main Container bounded by crisp 1px vertical borders */}
          <div className="max-w-6xl mx-auto min-h-screen border-x border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212] flex flex-col shadow-none rounded-none">
            <Navbar />
            <main className="flex-1 flex flex-col">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
