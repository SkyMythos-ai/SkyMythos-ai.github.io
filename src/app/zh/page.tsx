import { FusionHome } from "@/components/sites/fusion/home";
import { localizedMetadata } from "@/lib/i18n";

export const metadata = localizedMetadata(
  "zh",
  "/",
  "SkyMythos.ai · Solir、AI-Gateway 与企业 Agent Harness 平台",
  "SkyMythos.ai 打造 AI Agent 工程全栈产品矩阵：开源多 Agent CLI ADE（Solir）、开源大模型推理网关（AI-Gateway）与企业级 Agent Harness 平台（SkyMythos Harness）。",
);
export default function Home() {
  return <FusionHome locale="zh" />;
}
