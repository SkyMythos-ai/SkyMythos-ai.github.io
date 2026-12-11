import { LyraWhitepaperPage } from "@/components/sites/fusion/lyra-whitepaper-page";
import { localizedMetadata } from "@/lib/i18n";

export const metadata = localizedMetadata(
  "en",
  "/ai-gateway/whitepaper",
  "Lyra Gateway Product Whitepaper",
  "16-page Product Whitepaper for open-source Lyra Gateway (AGPL-3.0-only, maintained by SkyMythos.ai): unified multi-model routing, Lyra Composition & Auto orchestration, synchronous USD budget governance, enterprise SSO, and deployment paths.",
);

export default function Page() {
  return <LyraWhitepaperPage locale="en" />;
}
