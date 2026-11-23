import ReportViewer from "@/components/reports/ReportViewer";

export const metadata = {
  title: "Accessibility Reports — WebAble AI",
  description: "Export audit results in JSON, SARIF, and Markdown formats.",
};

export default function ReportsPage() {
  return <ReportViewer />;
}
