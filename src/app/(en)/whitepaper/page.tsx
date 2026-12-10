import { WhitepaperPage } from "@/components/sites/fusion/whitepaper-page";
import { localizedMetadata } from "@/lib/i18n";

export const metadata = localizedMetadata(
  "en",
  "/whitepaper",
  "Enterprise Whitepaper",
  "Interactive enterprise whitepaper for SkyMythos AI-Native Harness: click any capability to watch its architecture and governance workflow in motion.",
);

export default function Page() {
  return <WhitepaperPage locale="en" />;
}
