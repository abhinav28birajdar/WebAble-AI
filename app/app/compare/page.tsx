import BaselineComparison from "@/components/comparison/BaselineComparison";

export const metadata = {
  title: "Baseline Comparison — WebAble AI",
  description: "Compare accessibility audit runs against historical baselines to track regressions and fixes.",
};

export default function ComparePage() {
  return <BaselineComparison />;
}
