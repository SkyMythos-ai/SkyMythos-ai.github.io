import type { Locale } from "@/lib/i18n";
import { enWhitepaperData } from "./whitepaper-publication-en";
import type { WhitepaperPublicationData } from "./whitepaper-publication-types";
import { zhWhitepaperData } from "./whitepaper-publication-zh";

export * from "./whitepaper-publication-types";

export function getWhitepaperPublicationData(locale: Locale): WhitepaperPublicationData {
  return locale === "zh" ? zhWhitepaperData : enWhitepaperData;
}
