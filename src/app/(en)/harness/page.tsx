import { HarnessProductPage } from "@/components/sites/fusion/flagship-product-page";
import { localizedMetadata } from "@/lib/i18n";

export const metadata = localizedMetadata(
  "en",
  "/harness",
  "SkyMythos Harness · Enterprise Agent Control Plane",
  "Enterprise AI-Native Agent Harness platform for private BYOC or SaaS deployment: SkyBot, AI Employees, versioned Flows, 7×24 Autopilot, LightRAG, and Zero-Plaintext Vault.",
);

export default function Page() {
  return <HarnessProductPage locale="en" />;
}
