import ScannerView from "@/components/scanner/ScannerView";

export const metadata = {
  title: "Accessibility Scanner — WebAble AI",
  description: "Scan any public website with Chromium, explore dynamic UI states, and detect WCAG 2.2 violations.",
};

export default function ScanPage() {
  return <ScannerView />;
}
