import StateGraph from "@/components/state-explorer/StateGraph";

export const metadata = {
  title: "UI State Explorer — WebAble AI",
  description: "Dynamic UI state graph showing interactive transitions and state-specific accessibility barriers.",
};

export default function StateExplorerPage() {
  return <StateGraph />;
}
