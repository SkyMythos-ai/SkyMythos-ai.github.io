import { AiGatewayProductPage } from "@/components/sites/fusion/flagship-product-page";
import { localizedMetadata } from "@/lib/i18n";

export const metadata = localizedMetadata(
  "zh",
  "/ai-gateway",
  "AI-Gateway · 开源 Rust 推理网关与 Lyra 编排引擎",
  "开源高性能 Rust 大模型推理网关、Lyra 多模型编排引擎与 Go 控制面（内嵌 React 控制台），支持多协议代理与同步幂等用量结算。",
);

export default function Page() {
  return <AiGatewayProductPage locale="zh" />;
}
