import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

export const metadata: Metadata = {
  title: "WebAble AI — Making the Web Accessible, Intelligently",
  description:
    "AI-Powered Web Accessibility Testing, Intelligent UI State Investigation, and Source-Code Self-Repair Platform. Detect. Understand. Repair. Verify.",
  icons: {
    icon: "/logowebableai.png",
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
      </head>
      <body className="min-h-full flex flex-col bg-[#fbfcfd] dark:bg-[#080d19] text-slate-900 dark:text-slate-100 selection:bg-emerald-500/20 selection:text-emerald-500">
        <ThemeProvider defaultTheme="dark">
          <Navbar />
          <main className="flex-1 pt-16 flex flex-col">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
