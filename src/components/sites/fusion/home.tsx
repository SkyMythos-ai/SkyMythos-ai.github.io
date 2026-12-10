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
    text("Solir 本地多 CLI 编排", "Orchestrate locally in Solir"),
    text("AI-Gateway 统一模型路由", "Route & settle via AI-Gateway"),
    text("Harness 隔离沙箱交付", "Deliver in Harness sandboxes"),
    text("人工验收并沉淀复用", "Approve & compound capability"),
  ];

  return (
    <SiteShell>
      <SiteMotionProvider>
        <main id="main-content" className={homeStyles.home}>
          {/* 01 公司首屏 + 三产品入口 + Harness 工作台推演 */}
          <HomeHero locale={locale}>
            <ProductShowcase />
          </HomeHero>

          <div className={styles.container}>
            <div className={homeStyles.workCycle}>
              <p>{text("三款产品如何串联工程与业务交付", "How the three-product stack connects work")}</p>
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

          {/* 02 公司三大核心产品矩阵（Solir + AI-Gateway + SkyMythos Harness） */}
          <ProductPortfolioSection locale={locale} />

          {/* 03 企业 Agent 底座与生态协同（SkyMythos Harness） */}
          <AgentFoundationSection locale={locale} />

          {/* 04 按岗位职责，组织数字员工与工作流 */}
          <RoleSolutionsPreview locale={locale} />

          {/* 05 交付成果、数字员工与企业知识深度交互 */}
          <CapabilityExplorer locale={locale} />

          {/* 06 企业级安全治理，护航规模化应用 */}
          <SecurityJourneySection locale={locale} />

          {/* 07 开源免费与企业私有化授权概览 */}
          <PricingOverview locale={locale} />

          {/* 08 简洁收口 CTA */}
          <section className={`${styles.cta} ${homeStyles.pocSection}`}>
            <div className={styles.container}>
              <h2>
                {text("开源即可上手，", "Start with open source today.")}
                <br />
                {text("企业级场景随时平滑演进。", "Scale into Harness inside your boundary.")}
              </h2>
              <p>
                {text(
                  "个人与开发团队可直接部署开源的 Solir 与 AI-Gateway；企业客户欢迎预约专属顾问演示，规划 SkyMythos Harness 私有化试点方案。",
                  "Developers can self-host Solir and AI-Gateway under Apache-2.0 and AGPL-3.0, or book a tailored walkthrough to validate SkyMythos Harness in your VPC.",
                )}
              </p>
              <div>
                <Link href={localizeHref("/poc", locale)} className={styles.primaryLink}>
                  {text("预约演示", "Book a Demo")} <ArrowRight size={15} />
                </Link>
                <Link href={localizeHref("/solir", locale)} className={styles.secondaryLink}>
                  {text("了解开源 Solir", "Explore Solir (OSS)")} <ArrowRight size={15} />
                </Link>
                <Link href={localizeHref("/ai-gateway", locale)} className={styles.textLink}>
                  {text("了解 AI-Gateway", "Explore AI-Gateway")} <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </section>
        </main>
      </SiteMotionProvider>
    </SiteShell>
  );
}
