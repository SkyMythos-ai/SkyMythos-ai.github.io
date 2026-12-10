import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Layers, Network, Terminal } from "lucide-react";
import { localizeHref, type Locale } from "@/lib/i18n";
import {
  getFlagshipProducts,
  getStackSynergy,
  type FlagshipSlug,
} from "./products-data";
import site from "./site.module.css";
import styles from "./product-portfolio.module.css";

function ProductIcon({ slug }: { slug: FlagshipSlug }) {
  const props = { size: 19, strokeWidth: 1.8, "aria-hidden": true as const };
  switch (slug) {
    case "solir":
      return <Terminal {...props} />;
    case "ai-gateway":
      return <Network {...props} />;
    default:
      return <Layers {...props} />;
  }
}

export function ProductPortfolioSection({ locale = "en" }: { locale?: Locale }) {
  const zh = locale === "zh";
  const text = (z: string, e: string) => (zh ? z : e);
  const products = getFlagshipProducts(locale);
  const synergy = getStackSynergy(locale);

  return (
    <section
      id="products"
      className={styles.portfolioSection}
      aria-labelledby="products-heading"
    >
      <div className={site.container}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>
            {text("三大核心产品 · 开源生态与企业级平台", "THREE PRODUCTS · OPEN SOURCE + ENTERPRISE")}
          </span>
          <h2 id="products-heading">
            {text(
              "从本地多 Agent CLI ADE、推理网关，到企业级 Agent Harness",
              "From open-source Agent ADE and LLM Gateway to Enterprise Agent Harness.",
            )}
          </h2>
          <p>
            {text(
              "SkyMythos 围绕软件与业务工程智能体打造三款相互协同的核心产品：前两款核心组件（Solir、AI-Gateway）全面开源，第三款（SkyMythos Harness）面向企业提供私有化 BYOC 与云端托管服务。",
              "SkyMythos builds three tightly integrated products across the AI agent stack: two open-source foundations (Solir and AI-Gateway) and our commercial enterprise platform (SkyMythos Harness).",
            )}
          </p>
        </header>

        <div className={styles.grid}>
          {products.map((product) => {
            const isOss = product.edition === "opensource";
            return (
              <article
                key={product.slug}
                className={`${styles.card} ${!isOss ? styles.cardEnterprise : ""}`}
              >
                <header className={styles.cardHeader}>
                  <div className={styles.cardMeta}>
                    <span className={styles.layerTag}>{product.layerLabel}</span>
                    <span className={isOss ? styles.badgeOss : styles.badgeEnterprise}>
                      {product.editionBadge}
                    </span>
                  </div>
                  <div className={styles.titleRow}>
                    <span
                      className={`${styles.iconBox} ${isOss ? styles.iconBoxOss : ""}`}
                      aria-hidden="true"
                    >
                      <ProductIcon slug={product.slug} />
                    </span>
                    <h3>{product.name}</h3>
                  </div>
                </header>

                <p className={styles.summary}>{product.portfolioSummary}</p>

                <ul className={styles.highlights}>
                  {product.highlights.map((item) => (
                    <li key={item}>
                      <Check size={14} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <footer className={styles.cardFooter}>
                  <Link
                    href={localizeHref(product.route, locale)}
                    className={styles.primaryCardLink}
                  >
                    <span>
                      {text("了解详情", "Explore")}
                      <span className={styles.visuallyHidden}> {product.name}</span>
                    </span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>

                  {product.githubUrl ? (
                    <a
                      href={product.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.secondaryCardLink}
                    >
                      <span>GitHub</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={localizeHref("/poc", locale)}
                      className={styles.secondaryCardLink}
                    >
                      <span>{text("预约演示", "Book a Demo")}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  )}
                </footer>
              </article>
            );
          })}
        </div>

        <div className={styles.synergyBox}>
          <div className={styles.synergyHeader}>
            <div>
              <h3>{synergy.title}</h3>
              <p>{synergy.subtitle}</p>
            </div>
            <Link href={localizeHref("/pricing", locale)} className={site.textLink}>
              {text("查看开源与企业版授权对比", "Compare Open Source & Enterprise")}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.synergyFlow}>
            {synergy.steps.map((step) => (
              <Link
                key={step.step}
                href={localizeHref(step.route, locale)}
                className={styles.synergyStep}
              >
                <div className={styles.synergyTop}>
                  <span className={styles.synergyNum}>{step.step}</span>
                  <span className={styles.synergyRole}>{step.role}</span>
                </div>
                <strong>
                  <span>{step.productName}</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </strong>
                <span className={styles.synergyHandoff}>{step.handoff}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
