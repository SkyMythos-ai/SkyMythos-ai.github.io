import { HarnessProductPage } from "@/components/sites/fusion/flagship-product-page";
import { localizedMetadata } from "@/lib/i18n";

export const metadata = localizedMetadata(
  "zh",
  "/harness",
  "SkyMythos Harness · 企业级 Agent Harness 平台",
  "面向企业私有化部署的商业级 AI-Native Agent Harness 平台：涵盖 SkyBot、数字员工、研发 Flows、7×24 Autopilot、企业知识库与零明文 Vault 沙箱治理。",
);

export default function Page() {
  return <HarnessProductPage locale="zh" />;
}
