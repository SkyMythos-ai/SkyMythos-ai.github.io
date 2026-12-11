import type { Locale } from "@/lib/i18n";
import { enLyraWhitepaperData } from "./lyra-whitepaper-en";
import type { LyraWhitepaperData } from "./lyra-whitepaper-types";
import { zhLyraWhitepaperData } from "./lyra-whitepaper-zh";

export * from "./lyra-whitepaper-types";

export function getLyraWhitepaperData(locale: Locale): LyraWhitepaperData {
  return locale === "zh" ? zhLyraWhitepaperData : enLyraWhitepaperData;
}
