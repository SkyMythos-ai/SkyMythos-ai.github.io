import type { Metadata } from "next";
import { AppDocument } from "@/components/app-document";

export const metadata: Metadata = {
  metadataBase: new URL("https://skymythos.ai"),
  title: {
    default: "SkyMythos.ai · Solir、AI-Gateway 与企业 Agent Harness 平台",
    template: "%s · SkyMythos.ai",
  },
  description:
    "SkyMythos.ai 打造 AI Agent 工程全栈产品矩阵：开源多 Agent CLI ADE（Solir）、开源大模型推理网关（AI-Gateway）与企业级 Agent Harness 平台（SkyMythos Harness）。",
  robots: { index: process.env.NODE_ENV === "production", follow: process.env.NODE_ENV === "production" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <AppDocument locale="zh">{children}</AppDocument>;
}
