import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

export const metadata: Metadata = {
  title: "WebAble AI — Web Accessibility Audits",
  description:
    "Audit web accessibility in Chromium, explore interactive page states, and export evidence-backed findings.",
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
      <body className="min-h-full text-neutral-900 dark:text-neutral-100 selection:bg-emerald-600/20">
        <ThemeProvider defaultTheme="light">
          <div className="mx-auto flex min-h-screen max-w-7xl flex-col bg-white dark:bg-[#121212]">
            <a href="#main-content" className="skip-link product-button product-primary">Skip to content</a>
            <Navbar />
            <main id="main-content" tabIndex={-1} className="flex flex-1 scroll-mt-16 flex-col">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
