import { WhitepaperPage } from "@/components/sites/fusion/whitepaper-page";
import { localizedMetadata } from "@/lib/i18n";

export const metadata = localizedMetadata(
  "zh",
  "/whitepaper",
  "企业白皮书",
  "SkyMythos 企业级 AI-Native Harness 交互式白皮书：点击六大核心功能板块，自动演示从目标冻结、研发流程到零明文沙箱治理的完整机制。",
);

export default function Page() {
  return <WhitepaperPage locale="zh" />;
}
