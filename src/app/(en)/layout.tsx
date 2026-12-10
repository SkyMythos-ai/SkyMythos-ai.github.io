import type { Metadata } from "next";
import { AppDocument } from "@/components/app-document";

export const metadata: Metadata = {
  metadataBase: new URL("https://skymythos.ai"),
  title: {
    default: "SkyMythos.ai · Solir, AI-Gateway & Enterprise Agent Harness",
    template: "%s · SkyMythos.ai",
  },
  description:
    "SkyMythos.ai builds the full-stack AI agent engineering suite: open-source multi-Agent CLI ADE (Solir), open-source LLM proxy & Lyra engine (AI-Gateway), and enterprise SkyMythos Harness.",
  robots: { index: process.env.NODE_ENV === "production", follow: process.env.NODE_ENV === "production" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <AppDocument locale="en">{children}</AppDocument>;
}
