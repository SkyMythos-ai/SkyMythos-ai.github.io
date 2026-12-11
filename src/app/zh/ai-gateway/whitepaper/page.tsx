import { LyraWhitepaperPage } from "@/components/sites/fusion/lyra-whitepaper-page";
import { localizedMetadata } from "@/lib/i18n";

export const metadata = localizedMetadata(
  "zh",
  "/ai-gateway/whitepaper",
  "Lyra Gateway 开源模型网关产品白皮书",
  "由 SkyMythos.ai 维护的开源项目 Lyra Gateway（AGPL-3.0-only）16 页产品白皮书：涵盖统一多模型访问、Lyra 复合智能编排、实时同步结算与美元硬上限控制、企业 SSO 及落地场景实践。",
);

export default function Page() {
  return <LyraWhitepaperPage locale="zh" />;
}
