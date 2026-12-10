import { createElement } from "react";
import { defineDocs } from "fumadocs-mdx/macro";
import { loader } from "fumadocs-core/source";
import { Layers, Network, Terminal } from "lucide-react";
import type { Locale } from "./i18n";

const english = defineDocs({ dir: "content/docs/en" });
const chinese = defineDocs({ dir: "content/docs/zh" });

function resolveDocIcon(icon?: string) {
  switch (icon) {
    case "Terminal":
      return createElement(Terminal);
    case "Network":
      return createElement(Network);
    case "Layers":
      return createElement(Layers);
    default:
      return undefined;
  }
}

export const docsSource = loader({
  baseUrl: "/docs",
  source: english.toFumadocsSource(),
  icon: resolveDocIcon,
});

const chineseDocsSource = loader({
  baseUrl: "/zh/docs",
  source: chinese.toFumadocsSource(),
  icon: resolveDocIcon,
});

export function getDocsSource(locale: Locale) {
  return locale === "zh" ? chineseDocsSource : docsSource;
}
