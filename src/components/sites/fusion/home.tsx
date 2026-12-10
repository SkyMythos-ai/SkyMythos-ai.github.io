import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { localizeHref, type Locale } from "@/lib/i18n";
import { CapabilityExplorer } from "./capability-explorer";
import { AgentFoundationSection, SecurityJourneySection } from "./enterprise-diagrams";
import { HomeHero } from "./hero-motion";
import { PricingOverview } from "./pricing";
import { ProductPortfolioSection } from "./product-portfolio";
import { ProductShowcase } from "./product-showcase";
import { SiteMotionProvider } from "./site-motion";
import { SiteShell } from "./site-shell";
import { RoleSolutionsPreview } from "./solutions-preview";
import styles from "./site.module.css";
import homeStyles from "./home.module.css";

export function FusionHome({ locale = "en" }: { locale?: Locale }) {
  const zh = locale === "zh";
  const text = (z: string, e: string) => (zh ? z : e);

  const cycleSteps = [
    text("Solir 本地开发", "Run locally in Solir"),
    text("AI-Gateway 统一路由", "Route via AI-Gateway"),
    text("Harness 沙箱交付", "Deliver in Harness"),
    text("人工验收并复用", "Approve & reuse"),
  ];

  return (
    <SiteShell>
      <SiteMotionProvider>
        <main id="main-content" className={homeStyles.home}>
          {/* 01 公司首屏 + 三产品入口 + Harness 工作台演示 */}
          <HomeHero locale={locale}>
            <ProductShowcase />
          </HomeHero>

          <div className={styles.container}>
            <div className={homeStyles.workCycle}>
              <p>{text("从个人终端到企业私有云的工作流", "From local terminal to private cloud")}</p>
              <ol>
                {cycleSteps.map((step, index) => (
                  <li key={step}>
                    <span>{step}</span>
                    {index < cycleSteps.length - 1 && <ArrowRight size={14} aria-hidden="true" />}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* 02 三大产品 */}
          <ProductPortfolioSection locale={locale} />

          {/* 03 企业 Agent 底座与生态协同（SkyMythos Harness） */}
          <AgentFoundationSection locale={locale} />

          {/* 04 按岗位职责，组织数字员工与工作流 */}
          <RoleSolutionsPreview locale={locale} />

          {/* 05 交付成果、数字员工与企业知识深度交互 */}
          <CapabilityExplorer locale={locale} />

          {/* 06 企业级安全治理，护航规模化应用 */}
          <SecurityJourneySection locale={locale} />

          {/* 07 开源与企业授权概览 */}
          <PricingOverview locale={locale} />

          {/* 08 收口 CTA */}
          <section className={`${styles.cta} ${homeStyles.pocSection}`}>
            <div className={styles.container}>
              <h2>
                {text("从开源工具开始，", "Start with open source.")}
                <br />
                {text("按需扩展到企业私有化平台。", "Expand to private enterprise deployment.")}
              </h2>
              <p>
                {text(
                  "开发者可直接运行开源的 Solir 与 AI-Gateway；需要企业级权限、沙箱与知识库协同的团队，欢迎预约 Harness 演示。",
                  "Self-host Solir and AI-Gateway today, or book a demo to validate SkyMythos Harness inside your own VPC.",
                )}
              </p>
              <div>
                <Link href={localizeHref("/poc", locale)} className={styles.primaryLink}>
                  {text("预约演示", "Book a Demo")} <ArrowRight size={15} />
                </Link>
                <Link href={localizeHref("/solir", locale)} className={styles.secondaryLink}>
                  Solir <ArrowRight size={15} />
                </Link>
                <Link href={localizeHref("/ai-gateway", locale)} className={styles.textLink}>
                  AI-Gateway <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </section>
        </main>
      </SiteMotionProvider>
    </SiteShell>
  );
}
