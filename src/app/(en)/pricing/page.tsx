import { PricingPage } from "@/components/sites/fusion/pricing";
import { localizedMetadata } from "@/lib/i18n";

export const metadata = localizedMetadata(
  "en",
  "/pricing",
  "Pricing & Delivery Models",
  "Compare SkyMythos BYOC software licensing (deployed in your own cloud) and fully hosted SaaS cloud (InComing).",
);

export default function Page() {
  return <PricingPage locale="en" />;
}
