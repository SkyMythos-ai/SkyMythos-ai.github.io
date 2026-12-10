import { SolirProductPage } from "@/components/sites/fusion/flagship-product-page";
import { localizedMetadata } from "@/lib/i18n";

export const metadata = localizedMetadata(
  "en",
  "/solir",
  "Solir · Open-Source Multi-Agent CLI ADE",
  "Solir is an open-source multi-Agent CLI ADE unifying Claude Code, OpenAI Codex, Gemini CLI, and Grok across 5 native clients and Web with zero-intrusion isolation and post-quantum P2P.",
);

export default function Page() {
  return <SolirProductPage locale="en" />;
}
