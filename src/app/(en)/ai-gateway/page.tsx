import { AiGatewayProductPage } from "@/components/sites/fusion/flagship-product-page";
import { localizedMetadata } from "@/lib/i18n";

export const metadata = localizedMetadata(
  "en",
  "/ai-gateway",
  "AI-Gateway · Open-Source Rust LLM Gateway & Lyra Engine",
  "Open-source Rust inference gateway, Lyra multi-model orchestration engine, and Go control plane with embedded React console and synchronous idempotent usage settlement.",
);

export default function Page() {
  return <AiGatewayProductPage locale="en" />;
}
