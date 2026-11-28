import { PricingPage } from "@/components/sites/fusion/pricing";
import { localizedMetadata } from "@/lib/i18n";

export const metadata = localizedMetadata(
  "zh",
  "/pricing",
  "定价与交付模式",
  "对比 SkyMythos BYOC 软件授权模式（客户自有云部署）与全托管 SaaS 云服务模式（InComing）。",
);

export default function Page() {
  return <PricingPage locale="zh" />;
}
