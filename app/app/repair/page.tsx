import RepairStudio from "@/components/repair/RepairStudio";

export const metadata = {
  title: "AI Source Repair Studio — WebAble AI",
  description: "Monaco-style split diff viewer and autonomous AST code patches for detected accessibility failures.",
};

export default function RepairPage() {
  return <RepairStudio />;
}
