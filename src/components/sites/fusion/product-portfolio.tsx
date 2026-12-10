import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Layers, Network, Terminal } from "lucide-react";
import { localizeHref, type Locale } from "@/lib/i18n";
import { getFlagshipProducts, type FlagshipSlug } from "./products-data";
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

  return (
    <section
      id="products"
      className={styles.portfolioSection}
      aria-labelledby="products-heading"
    >
      <div className={site.container}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>
            {text("三大产品", "PRODUCTS")}
          </span>
          <h2 id="products-heading">
            {text(
              "两款开源基础工具，一套企业级 Agent 平台",
              "Two open-source building blocks and one enterprise platform.",
            )}
          </h2>
          <p>
            {text(
              "Solir 与 AI-Gateway 开源发布，个人与团队可免费自部署；SkyMythos Harness 面向企业提供私有云授权与全托管服务。",
              "Solir and AI-Gateway are open source and free to self-host. SkyMythos Harness brings team-wide sandboxes, knowledge, and governance to enterprises.",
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
                  <div className={styles.titleRow}>
                    <span
                      className={`${styles.iconBox} ${isOss ? styles.iconBoxOss : ""}`}
                      aria-hidden="true"
                    >
                      <ProductIcon slug={product.slug} />
                    </span>
                    <div className={styles.titleMeta}>
                      <h3>{product.name}</h3>
                      <span className={isOss ? styles.badgeOss : styles.badgeEnterprise}>
                        {product.editionBadge}
                      </span>
                    </div>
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
      </div>
    </section>
  );
}
