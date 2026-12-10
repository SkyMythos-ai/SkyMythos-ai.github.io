import { FusionHome } from "@/components/sites/fusion/home";
import { localizedMetadata } from "@/lib/i18n";

export const metadata = localizedMetadata(
  "en",
  "/",
  "SkyMythos.ai · Solir, AI-Gateway & Enterprise Agent Harness",
  "SkyMythos.ai builds the full-stack AI agent engineering suite: open-source multi-Agent CLI ADE (Solir), open-source LLM proxy (AI-Gateway), and enterprise SkyMythos Harness.",
);
export default function Home() {
  return <FusionHome locale="en" />;
}
