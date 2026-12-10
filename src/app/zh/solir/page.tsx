import { SolirProductPage } from "@/components/sites/fusion/flagship-product-page";
import { localizedMetadata } from "@/lib/i18n";

export const metadata = localizedMetadata(
  "zh",
  "/solir",
  "Solir · 开源多 Agent CLI 的 ADE",
  "Solir 是开源的多 Agent CLI 开发环境（ADE），统一编排 Claude Code、OpenAI Codex、Gemini CLI 与 Grok，覆盖 5 大原生客户端与 Web，具备零侵入隔离与抗量子 P2P 互联。",
);

export default function Page() {
  return <SolirProductPage locale="zh" />;
}
