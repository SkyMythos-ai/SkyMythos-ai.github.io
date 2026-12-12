"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  Boxes,
  Briefcase,
  ChevronDown,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCheck2,
  GitBranch,
  Layers,
  Menu,
  Moon,
  Network,
  ShieldCheck,
  Sparkles,
  Sun,
  Terminal,
  Users,
  Workflow,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { trapDialogTab } from "@/components/ui/dialog-focus";
import { getCapabilities } from "./content";
import { getRoleSolutions, type RoleSlug } from "./solutions-data";
import { useLocale } from "@/components/locale-provider";
import { LanguageSwitch } from "@/components/language-switch";
import { localizeHref } from "@/lib/i18n";
import { FooterContactColumn } from "./footer-contact";
import styles from "./site.module.css";

type DropdownKey = "solir" | "ai-gateway" | "harness" | "solutions" | null;

const BUSINESS_ROLES: readonly RoleSlug[] = ["hr", "finance", "sales", "legal"];
const TECH_ROLES: readonly RoleSlug[] = [
  "operations",
  "product",
  "engineering",
  "it-admin",
];

function capabilityIcon(slug: string) {
  const props = { size: 15, strokeWidth: 1.75, "aria-hidden": true as const };
  switch (slug) {
    case "skybot":
      return <Bot {...props} />;
    case "employees":
      return <Users {...props} />;
    case "flows":
      return <GitBranch {...props} />;
    case "automations":
      return <Workflow {...props} />;
    case "knowledge":
      return <Database {...props} />;
    default:
      return <Cpu {...props} />;
  }
}

function roleIcon(slug: RoleSlug) {
  const props = { size: 16, strokeWidth: 1.75, "aria-hidden": true as const };
  switch (slug) {
    case "hr":
      return <Users {...props} />;
    case "finance":
      return <FileCheck2 {...props} />;
    case "sales":
      return <Briefcase {...props} />;
    case "legal":
      return <ShieldCheck {...props} />;
    case "operations":
      return <Workflow {...props} />;
    case "product":
      return <Layers {...props} />;
    case "engineering":
      return <Code2 {...props} />;
    default:
      return <Boxes {...props} />;
  }
}

function useSiteCopy() {
  const locale = useLocale();
  return {
    locale,
    t: (en: string, zh: string) => (locale === "en" ? en : zh),
    href: (path: string) => localizeHref(path, locale),
    capabilities: getCapabilities(locale),
    solutions: getRoleSolutions(locale),
  };
}

export function Brand({ compact = false }: { compact?: boolean }) {
  const file = compact ? "logo-mark" : "logo-lockup";
  return (
    <span className={compact ? styles.brandMark : styles.brandLockup}>
      <Image
        className={styles.lightAsset}
        src={`/sites/fusion/brand/${file}.svg`}
        width={compact ? 26 : 152}
        height={compact ? 31 : 39}
        alt="SkyMythos.ai"
        loading="eager"
        unoptimized
      />
      <Image
        className={styles.darkAsset}
        src={`/sites/fusion/brand/${file}-dark.svg`}
        width={compact ? 26 : 152}
        height={compact ? 31 : 39}
        alt="SkyMythos.ai"
        loading="eager"
        unoptimized
      />
    </span>
  );
}

function ThemeToggle() {
  const { t } = useSiteCopy();
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem("skymythos-theme");
      } catch {
        /* Private browsing allows in-memory theme toggling. */
      }
      if (saved !== "light" && saved !== "dark") {
        document.documentElement.dataset.theme = media.matches ? "dark" : "light";
      }
    };
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  return (
    <Button
      variant="ghost"
      size="icon"
      className={styles.themeToggle}
      aria-label={t("Toggle color theme", "切换明暗主题")}
      onClick={() => {
        const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        document.documentElement.dataset.theme = next;
        try {
          localStorage.setItem("skymythos-theme", next);
        } catch {
          /* Ignore storage write restrictions. */
        }
      }}
    >
      <Sun className={styles.darkAsset} />
      <Moon className={styles.lightAsset} />
    </Button>
  );
}

export function SiteHeader() {
  const { t, href, capabilities, solutions } = useSiteCopy();
  const pathname = usePathname() || "/";
  const base = pathname.replace(/^\/zh(?=\/|$)/, "") || "/";
  const [openMenu, setOpenMenu] = useState<DropdownKey>(null);
  const openMenuRef = useRef<DropdownKey>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const hoverOpenedRef = useRef<{ key: DropdownKey; at: number }>({
    key: null,
    at: 0,
  });
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const header = useRef<HTMLElement>(null);
  const mobile = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  const isHome = base === "/";
  const isSolirActive = base.startsWith("/solir");
  const isGatewayActive = base.startsWith("/ai-gateway");
  const isHarnessActive = base.startsWith("/harness") || base.startsWith("/product");
  const isPricingActive = base.startsWith("/pricing");
  const isSolutionsActive = base.startsWith("/solutions");
  const isSecurityActive = base.startsWith("/security");
  const isDocsActive = base.startsWith("/docs");

  const businessSolutions = solutions.filter((r) =>
    BUSINESS_ROLES.includes(r.slug),
  );
  const techSolutions = solutions.filter((r) => TECH_ROLES.includes(r.slug));

  const harnessShortModules = [
    {
      slug: "skybot",
      title: "SkyBot",
      desc: t("Conversations, tasks & deliverables in one workspace", "在一个工作区推进对话、任务与交付"),
    },
    {
      slug: "employees",
      title: t("AI Employee", "数字员工"),
      desc: t("Reusable role responsibilities, skills & memory", "可复用的岗位职责、技能与经验配置"),
    },
    {
      slug: "flows",
      title: t("Tasks & Flows", "研发任务流程"),
      desc: t("Turn specs into verified code diffs and artifacts", "将需求推进为可审查的代码变更与产物"),
    },
    {
      slug: "automations",
      title: "Autopilot",
      desc: t("24/7 hosted agents, sessions & event automation", "7×24 托管智能体与定时、事件自动化"),
    },
    {
      slug: "knowledge",
      title: t("Knowledge", "企业知识库"),
      desc: t("Permissioned search with exact source citations", "按权限检索，每条结论回溯原文"),
    },
    {
      slug: "environments",
      title: t("Sandboxes & Vault", "云电脑与沙箱"),
      desc: t("Isolated runtimes with zero-plaintext credentials", "独立执行环境，凭据不落地明文"),
    },
  ];

  const setMenuState = (next: DropdownKey) => {
    openMenuRef.current = next;
    setOpenMenu(next);
  };

  const cancelClose = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimerRef.current = setTimeout(() => {
      setMenuState(null);
    }, 140);
  };

  const openDropdown = (key: Exclude<DropdownKey, null>) => {
    cancelClose();
    if (openMenuRef.current !== key) {
      hoverOpenedRef.current = { key, at: performance.now() };
    }
    setMenuState(key);
  };

  const toggleMenu = (key: Exclude<DropdownKey, null>) => {
    cancelClose();
    if (
      hoverOpenedRef.current.key === key &&
      performance.now() - hoverOpenedRef.current.at < 350
    ) {
      hoverOpenedRef.current = { key: null, at: 0 };
      return;
    }
    setMenuState(openMenuRef.current === key ? null : key);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        header.current &&
        !header.current.contains(event.target)
      ) {
        setMenuState(null);
      }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuState(null);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      cancelClose();
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  useEffect(() => {
    const dialog = mobile.current;
    if (!mobileOpen || !dialog || dialog.open) return;
    dialog.showModal();
  }, [mobileOpen]);

  const closeMobile = () => mobile.current?.close();

  const renderRoleColumn = (
    items: ReturnType<typeof getRoleSolutions>,
    colTitle: string,
    hasDivider: boolean,
  ) => (
    <div className={hasDivider ? styles.domainColDivider : undefined}>
      <p className={styles.megaColHeader}>{colTitle}</p>
      <div className={styles.domainList}>
        {items.map((role) => (
          <Link
            key={role.slug}
            href={href(`/solutions/${role.slug}`)}
            className={styles.menuRowLink}
            onClick={() => setMenuState(null)}
          >
            <span className={styles.menuIcon}>{roleIcon(role.slug)}</span>
            <span className={styles.menuRowBody}>
              <span className={styles.menuRowTitle}>
                <strong>{role.name}</strong>
                <ArrowRight size={13} className={styles.menuRowArrow} />
              </span>
              <span className={styles.menuRowDesc}>{role.tagline}</span>
              <span className={styles.tagStrip}>
                {role.tags.slice(0, 2).map((tag) => (
                  <span key={tag} className={styles.tagChip}>
                    {tag}
                  </span>
                ))}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );

  return (
    <>
      {openMenu && (
        <div
          className={styles.headerScrim}
          aria-hidden="true"
          onClick={() => setOpenMenu(null)}
        />
      )}
      <header
        className={styles.header}
        ref={header}
        data-solid={!isHome || scrolled || Boolean(openMenu)}
        data-elevated={scrolled || Boolean(openMenu)}
        data-menu-open={Boolean(openMenu)}
        onMouseEnter={cancelClose}
        onMouseLeave={scheduleClose}
      >
        <div className={styles.headerInner}>
          <div className={styles.headerLeft}>
            <Link
              href={href("/")}
              className={styles.brandGroup}
              aria-label={t("SkyMythos home", "SkyMythos 首页")}
            >
              <Brand />
            </Link>
            <span className={styles.brandDivider} aria-hidden="true" />

            <nav aria-label={t("Main navigation", "主导航")} className={styles.desktopNav}>
              <div
                className={styles.navDropdownHost}
                onMouseEnter={() => openDropdown("solir")}
              >
                <button
                  type="button"
                  className={`${styles.navItem} ${
                    openMenu === "solir" ? styles.triggerOpen : ""
                  }`}
                  data-active={isSolirActive || openMenu === "solir"}
                  aria-expanded={openMenu === "solir"}
                  aria-controls="menu-solir"
                  onClick={() => toggleMenu("solir")}
                >
                  Solir
                  <ChevronDown
                    size={13}
                    strokeWidth={1.75}
                    className={styles.navChevron}
                    aria-hidden="true"
                  />
                </button>

                {openMenu === "solir" && (
                  <div
                    id="menu-solir"
                    className={styles.anchoredMenu}
                    role="region"
                    aria-label={t("Solir menu", "Solir 菜单")}
                  >
                    <div className={styles.megaStackList}>
                      <Link
                        href={href("/solir")}
                        className={styles.menuRowLink}
                        onClick={() => setMenuState(null)}
                      >
                        <span className={styles.menuIcon}>
                          <Terminal size={17} strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <span className={styles.menuRowBody}>
                          <span className={styles.menuRowTitle}>
                            <span className={styles.menuTitleMeta}>
                              <strong>{t("Solir Overview", "Solir")}</strong>
                              <span className={styles.productBadgeOss}>
                                {t("Open Source", "开源")}
                              </span>
                            </span>
                            <ArrowRight size={13} className={styles.menuRowArrow} />
                          </span>
                          <span className={styles.menuRowDesc}>
                            {t(
                              "Local workbench for Claude Code, Codex, and Gemini CLI.",
                              "多 Agent CLI 本地工作台，统一使用 Claude Code、Codex 与 Gemini CLI。",
                            )}
                          </span>
                        </span>
                      </Link>

                      <Link
                        href={href("/solir#solir-arch-heading")}
                        className={styles.menuRowLink}
                        onClick={() => setMenuState(null)}
                      >
                        <span className={styles.menuIcon}>
                          <Cpu size={17} strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <span className={styles.menuRowBody}>
                          <span className={styles.menuRowTitle}>
                            <strong>{t("Native Across Platforms", "多端原生体验")}</strong>
                            <ArrowRight size={13} className={styles.menuRowArrow} />
                          </span>
                          <span className={styles.menuRowDesc}>
                            {t(
                              "macOS, Windows, Linux, iOS, Android, and local encrypted P2P sync.",
                              "支持 macOS、Windows、Linux、iOS、Android 与局域网加密同步。",
                            )}
                          </span>
                        </span>
                      </Link>

                      <Link
                        href={href("/solir#solir-boundary-heading")}
                        className={styles.menuRowLink}
                        onClick={() => setMenuState(null)}
                      >
                        <span className={styles.menuIcon}>
                          <GitBranch size={17} strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <span className={styles.menuRowBody}>
                          <span className={styles.menuRowTitle}>
                            <strong>{t("Open Source vs Enterprise", "开源与企业版区别")}</strong>
                            <ArrowRight size={13} className={styles.menuRowArrow} />
                          </span>
                          <span className={styles.menuRowDesc}>
                            {t(
                              "Export local skills and workflows into team Harness.",
                              "本地沉淀的技能与员工配置可导出到团队 Harness。",
                            )}
                          </span>
                        </span>
                      </Link>
                    </div>

                    <div className={styles.anchoredFooterBar}>
                      <div className={styles.anchoredFooterLinks}>
                        <Link
                          href={href("/docs/solir")}
                          className={styles.popoverFooterLink}
                          onClick={() => setMenuState(null)}
                        >
                          <span>{t("Docs", "使用文档")}</span>
                          <ArrowRight size={13} aria-hidden="true" />
                        </Link>
                      </div>
                      <a
                        href="https://github.com/SkyMythos-ai/skybot"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.popoverFooterLink}
                        onClick={() => setMenuState(null)}
                      >
                        <span>GitHub</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div
                className={styles.navDropdownHost}
                onMouseEnter={() => openDropdown("ai-gateway")}
              >
                <button
                  type="button"
                  className={`${styles.navItem} ${
                    openMenu === "ai-gateway" ? styles.triggerOpen : ""
                  }`}
                  data-active={isGatewayActive || openMenu === "ai-gateway"}
                  aria-expanded={openMenu === "ai-gateway"}
                  aria-controls="menu-ai-gateway"
                  onClick={() => toggleMenu("ai-gateway")}
                >
                  AI-Gateway
                  <ChevronDown
                    size={13}
                    strokeWidth={1.75}
                    className={styles.navChevron}
                    aria-hidden="true"
                  />
                </button>

                {openMenu === "ai-gateway" && (
                  <div
                    id="menu-ai-gateway"
                    className={styles.anchoredMenu}
                    role="region"
                    aria-label={t("AI-Gateway menu", "AI-Gateway 菜单")}
                  >
                    <div className={styles.megaStackList}>
                      <Link
                        href={href("/ai-gateway")}
                        className={styles.menuRowLink}
                        onClick={() => setMenuState(null)}
                      >
                        <span className={styles.menuIcon}>
                          <Network size={17} strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <span className={styles.menuRowBody}>
                          <span className={styles.menuRowTitle}>
                            <span className={styles.menuTitleMeta}>
                              <strong>AI-Gateway</strong>
                              <span className={styles.productBadgeOss}>
                                {t("Open Source", "开源")}
                              </span>
                            </span>
                            <ArrowRight size={13} className={styles.menuRowArrow} />
                          </span>
                          <span className={styles.menuRowDesc}>
                            {t(
                              "Unified proxy for OpenAI, Anthropic, and Gemini with usage accounting.",
                              "统一代理 OpenAI、Anthropic 与 Gemini，内置额度控制与用量结算。",
                            )}
                          </span>
                        </span>
                      </Link>

                      <Link
                        href={href("/ai-gateway#gw-routing")}
                        className={styles.menuRowLink}
                        onClick={() => setMenuState(null)}
                      >
                        <span className={styles.menuIcon}>
                          <Sparkles size={17} strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <span className={styles.menuRowBody}>
                          <span className={styles.menuRowTitle}>
                            <strong>{t("Lyra Orchestration", "Lyra 模型编排")}</strong>
                            <ArrowRight size={13} className={styles.menuRowArrow} />
                          </span>
                          <span className={styles.menuRowDesc}>
                            {t(
                              "Automatic model routing and multi-model composition behind one API.",
                              "多模型自动选路与结果合成，一个接口统一调用。",
                            )}
                          </span>
                        </span>
                      </Link>

                      <Link
                        href={href("/ai-gateway#gw-finops")}
                        className={styles.menuRowLink}
                        onClick={() => setMenuState(null)}
                      >
                        <span className={styles.menuIcon}>
                          <FileCheck2 size={17} strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <span className={styles.menuRowBody}>
                          <span className={styles.menuRowTitle}>
                            <strong>{t("Token FinOps & Editions", "Token FinOps 与版本边界")}</strong>
                            <ArrowRight size={13} className={styles.menuRowArrow} />
                          </span>
                          <span className={styles.menuRowDesc}>
                            {t(
                              "USD spend caps, synchronous settlement, and Open Source vs Cloud boundaries.",
                              "成员预算限额、同步结算及开源、云平台与企业私有化对比。",
                            )}
                          </span>
                        </span>
                      </Link>

                      <div className={styles.menuDivider} role="separator" />

                      <a
                        href="https://apigo.ai"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${styles.menuRowLink} ${styles.maasHighlightLink}`}
                        onClick={() => setMenuState(null)}
                      >
                        <span className={styles.menuIcon}>
                          <Cloud size={17} strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <span className={styles.menuRowBody}>
                          <span className={styles.menuRowTitle}>
                            <span className={styles.menuTitleMeta}>
                              <strong>{t("Enterprise MaaS", "企业版 MaaS")}</strong>
                              <span className={styles.productBadgeEnt}>apigo.ai</span>
                            </span>
                            <ArrowUpRight size={14} className={styles.menuRowArrowVisible} aria-hidden="true" />
                          </span>
                          <span className={styles.menuRowDesc}>
                            {t(
                              "Managed cloud model service—ready out of the box with zero ops.",
                              "托管云端模型服务，免部署直接调用主流大模型。",
                            )}
                          </span>
                        </span>
                      </a>
                    </div>

                    <div className={styles.anchoredFooterBar}>
                      <div className={styles.anchoredFooterLinks}>
                        <Link
                          href={href("/docs/lyra")}
                          className={styles.popoverFooterLink}
                          onClick={() => setMenuState(null)}
                        >
                          <span>{t("Docs", "使用文档")}</span>
                          <ArrowRight size={13} aria-hidden="true" />
                        </Link>
                        <Link
                          href={href("/ai-gateway/whitepaper")}
                          className={styles.popoverFooterLink}
                          onClick={() => setMenuState(null)}
                        >
                          <span>{t("Product Whitepaper (PDF)", "产品白皮书 (PDF)")}</span>
                          <ArrowRight size={13} aria-hidden="true" />
                        </Link>
                      </div>
                      <a
                        href="https://github.com/apigo-labs/ai-gateway"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.popoverFooterLink}
                        onClick={() => setMenuState(null)}
                      >
                        <span>GitHub</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div
                className={styles.navDropdownHost}
                onMouseEnter={() => openDropdown("harness")}
              >
                <button
                  type="button"
                  className={`${styles.navItem} ${
                    openMenu === "harness" ? styles.triggerOpen : ""
                  }`}
                  data-active={isHarnessActive || openMenu === "harness"}
                  aria-expanded={openMenu === "harness"}
                  aria-controls="fusion-products"
                  onClick={() => toggleMenu("harness")}
                >
                  Harness
                  <ChevronDown
                    size={13}
                    strokeWidth={1.75}
                    className={styles.navChevron}
                    aria-hidden="true"
                  />
                </button>

                {openMenu === "harness" && (
                  <div
                    id="fusion-products"
                    className={`${styles.anchoredMenu} ${styles.anchoredMenuWide}`}
                    role="region"
                    aria-label={t("SkyMythos Harness menu", "SkyMythos Harness 菜单")}
                  >
                    <div className={styles.menuPanelHeader}>
                      <div className={styles.menuPanelHeaderLeft}>
                        <strong>SkyMythos Harness</strong>
                        <span className={styles.productBadgeEnt}>
                          {t("Enterprise", "企业版")}
                        </span>
                      </div>
                      <Link
                        href={href("/harness")}
                        className={styles.menuPanelHeaderLink}
                        onClick={() => setMenuState(null)}
                      >
                        <span>{t("Platform overview", "平台总览")}</span>
                        <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    </div>

                    <div className={styles.capGrid2}>
                      {harnessShortModules.map((mod) => (
                        <Link
                          key={mod.slug}
                          href={href(`/product/${mod.slug}`)}
                          className={styles.menuRowLink}
                          onClick={() => setMenuState(null)}
                        >
                          <span className={styles.menuIcon}>
                            {capabilityIcon(mod.slug)}
                          </span>
                          <span className={styles.menuRowBody}>
                            <span className={styles.menuRowTitle}>
                              <strong>{mod.title}</strong>
                              <ArrowRight
                                size={13}
                                className={styles.menuRowArrow}
                              />
                            </span>
                            <span className={styles.menuRowDesc}>
                              {mod.desc}
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>

                    <div className={styles.anchoredFooterBar}>
                      <div className={styles.anchoredFooterLinks}>
                        <Link
                          href={href("/docs")}
                          className={styles.popoverFooterLink}
                          onClick={() => setMenuState(null)}
                        >
                          <span>{t("Docs", "使用文档")}</span>
                          <ArrowRight size={13} aria-hidden="true" />
                        </Link>
                        <Link
                          href={href("/docs/architecture")}
                          className={styles.popoverFooterLink}
                          onClick={() => setMenuState(null)}
                        >
                          <span>{t("Architecture", "系统架构")}</span>
                          <ArrowRight size={13} aria-hidden="true" />
                        </Link>
                        <Link
                          href={href("/docs/getting-started")}
                          className={styles.popoverFooterLink}
                          onClick={() => setMenuState(null)}
                        >
                          <span>{t("Quickstart", "快速入门")}</span>
                          <ArrowRight size={13} aria-hidden="true" />
                        </Link>
                        <Link
                          href={href("/whitepaper")}
                          className={styles.popoverFooterLink}
                          onClick={() => setMenuState(null)}
                        >
                          <span>{t("Whitepaper", "产品白皮书")}</span>
                          <ArrowRight size={13} aria-hidden="true" />
                        </Link>
                      </div>
                      <Link
                        href={href("/poc")}
                        className={styles.menuPanelHeaderLink}
                        onClick={() => setMenuState(null)}
                      >
                        <span>{t("Book a Demo", "预约演示")}</span>
                        <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                className={`${styles.navItem} ${
                  openMenu === "solutions" ? styles.triggerOpen : ""
                }`}
                data-active={isSolutionsActive || openMenu === "solutions"}
                aria-expanded={openMenu === "solutions"}
                aria-controls="fusion-solutions-menu"
                onMouseEnter={() => openDropdown("solutions")}
                onClick={() => toggleMenu("solutions")}
              >
                {t("Solutions", "解决方案")}
                <ChevronDown
                  size={13}
                  strokeWidth={1.75}
                  className={styles.navChevron}
                  aria-hidden="true"
                />
              </button>

              <Link
                href={href("/pricing")}
                className={styles.navItem}
                data-active={isPricingActive}
                onMouseEnter={scheduleClose}
              >
                {t("Pricing", "定价")}
              </Link>

              <Link
                href={href("/security")}
                className={styles.navItem}
                data-active={isSecurityActive}
                onMouseEnter={scheduleClose}
              >
                {t("Security", "安全合规")}
              </Link>
            </nav>
          </div>

          <div className={styles.headerActions}>
            <div className={styles.utilityCapsule}>
              <LanguageSwitch />
              <span className={styles.capsuleDivider} aria-hidden="true" />
              <ThemeToggle />
            </div>
            <span className={styles.clusterDivider} aria-hidden="true" />
            <Link
              href={href("/docs")}
              className={styles.docsNavLink}
              data-active={isDocsActive}
              onMouseEnter={scheduleClose}
            >
              <BookOpen size={14} strokeWidth={1.75} aria-hidden="true" />
              {t("Docs", "产品文档")}
            </Link>
            <Link
              className={styles.headerCta}
              href={href("/poc")}
              onMouseEnter={scheduleClose}
            >
              {t("Book a Demo", "预约演示")}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className={styles.mobileToggle}
              ref={trigger}
              aria-label={t("Open navigation", "打开导航")}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={20} />
            </Button>
          </div>
        </div>

        {openMenu === "solutions" && (
          <div
            className={styles.popoverPositioner}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
          >
            <div className={styles.popoverInnerFrame}>
              <div
                id="fusion-solutions-menu"
                className={styles.popoverSurface}
                role="region"
                aria-label={t("Solutions menu", "解决方案菜单")}
              >
                <div>
                  <div className={styles.domainCols}>
                    {renderRoleColumn(
                      businessSolutions,
                      t("Business & Operations", "业务与职能协同"),
                      false,
                    )}
                    {renderRoleColumn(
                      techSolutions,
                      t("Product, Engineering & IT", "产研与技术治理"),
                      true,
                    )}
                  </div>

                  <div className={styles.popoverFooterBar}>
                    <Link
                      href={href("/solutions")}
                      className={styles.popoverFooterLink}
                      onClick={() => setMenuState(null)}
                    >
                      <span>
                        {t(
                          "Explore all 8 enterprise role solutions",
                          "浏览全部 8 大企业岗位解决方案总览",
                        )}
                      </span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    <Link
                      href={href("/poc?enquiry=enterprise#main-content")}
                      className={styles.popoverFooterLink}
                      onClick={() => setMenuState(null)}
                    >
                      <span>
                        {t("Request scoped enterprise POC", "咨询企业试点方案")}
                      </span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {mobileOpen && (
          <dialog
            ref={mobile}
            className={styles.mobileDialog}
            aria-label={t("Site navigation", "网站导航")}
            onKeyDown={trapDialogTab}
            onClose={() => {
              setMobileOpen(false);
              trigger.current?.focus();
            }}
          >
            <div className={styles.mobileDialogHeader}>
              <Link href={href("/")} onClick={closeMobile}>
                <Brand />
              </Link>
              <Button
                variant="ghost"
                size="icon"
                aria-label={t("Close navigation", "关闭导航")}
                onClick={closeMobile}
                autoFocus
              >
                <X />
              </Button>
            </div>
            <nav aria-label={t("Mobile navigation", "移动导航")}>
              <p>{t("Our Products", "产品")}</p>
              <Link href={href("/solir")} className={styles.mobileProductRow} onClick={closeMobile}>
                <span className={styles.mobileProductLeft}>
                  <span>Solir</span>
                  <span className={styles.productBadgeOss}>{t("Open Source", "开源")}</span>
                </span>
                <ArrowRight size={18} />
              </Link>
              <Link href={href("/ai-gateway")} className={styles.mobileProductRow} onClick={closeMobile}>
                <span className={styles.mobileProductLeft}>
                  <span>AI-Gateway</span>
                  <span className={styles.productBadgeOss}>{t("Open Source", "开源")}</span>
                </span>
                <ArrowRight size={18} />
              </Link>
              <a
                href="https://apigo.ai"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mobileProductRow}
                onClick={closeMobile}
              >
                <span className={styles.mobileProductLeft}>
                  <span>{t("Enterprise MaaS", "企业版 MaaS")}</span>
                  <span className={styles.productBadgeEnt}>apigo.ai</span>
                </span>
                <ArrowUpRight size={18} />
              </a>
              <Link href={href("/harness")} className={styles.mobileProductRow} onClick={closeMobile}>
                <span className={styles.mobileProductLeft}>
                  <span>SkyMythos Harness</span>
                  <span className={styles.productBadgeEnt}>{t("Enterprise", "企业版")}</span>
                </span>
                <ArrowRight size={18} />
              </Link>

              <p className={styles.mobileSectionLabel}>
                {t("Solutions by role", "按角色解决方案")}
              </p>
              {solutions.map((role) => (
                <Link
                  key={role.slug}
                  href={href(`/solutions/${role.slug}`)}
                  onClick={closeMobile}
                >
                  {role.name}
                  <ArrowRight size={18} />
                </Link>
              ))}
              <div className={styles.mobileOther}>
                <Link href={href("/")} onClick={closeMobile}>
                  {t("Home", "官网首页")}
                </Link>
                <Link href={href("/solutions")} onClick={closeMobile}>
                  {t("All role solutions", "全部角色解决方案")}
                </Link>
                <Link href={href("/pricing")} onClick={closeMobile}>
                  {t("Pricing & licensing", "定价与开源对比")}
                </Link>
                <Link href={href("/security")} onClick={closeMobile}>
                  {t("Privacy & security", "安全合规")}
                </Link>
                <Link href={href("/docs")} onClick={closeMobile}>
                  {t("Documentation", "产品文档")}
                </Link>
                <Link href={href("/whitepaper")} onClick={closeMobile}>
                  {t("Whitepaper (PDF)", "产品白皮书（PDF 视图）")}
                </Link>
                <Link href={href("/ai-gateway/whitepaper")} onClick={closeMobile}>
                  {t("Lyra Gateway Whitepaper (PDF)", "Lyra Gateway 白皮书（PDF 视图）")}
                </Link>
                {capabilities.map((item) => (
                  <Link
                    key={item.slug}
                    href={href(`/product/${item.slug}`)}
                    onClick={closeMobile}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <Link
                className={styles.primaryLink}
                href={href("/poc")}
                onClick={closeMobile}
              >
                {t("Book a Demo", "预约演示")} <ArrowRight size={16} />
              </Link>
            </nav>
          </dialog>
        )}
      </header>
    </>
  );
}

export function SiteFooter() {
  const { t, href, capabilities } = useSiteCopy();
  return (
    <footer className={styles.footer}>
      <div className={styles.footerGrid}>
        <div className={styles.footerIdentity}>
          <Link href={href("/")} aria-label={t("SkyMythos home", "SkyMythos 首页")}>
            <Brand />
          </Link>
          <p>
            {t(
              "Solir, AI-Gateway, and SkyMythos Harness — from local developer workbenches to enterprise agent platforms.",
              "Solir、AI-Gateway 与 SkyMythos Harness，覆盖从个人终端到企业级部署的 Agent 工具与平台。",
            )}
          </p>
        </div>
        <div>
          <h3>{t("Products", "产品")}</h3>
          <Link href={href("/solir")}>{t("Solir (Open Source)", "Solir（开源 ADE）")}</Link>
          <Link href={href("/ai-gateway")}>{t("AI-Gateway (Open Source)", "AI-Gateway（开源网关）")}</Link>
          <a href="https://apigo.ai" target="_blank" rel="noopener noreferrer">
            {t("Enterprise MaaS (apigo.ai)", "企业版 MaaS（apigo.ai）")}
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
          <Link href={href("/harness")}>SkyMythos Harness</Link>
          {capabilities.slice(0, 3).map((item) => (
            <Link href={href(`/product/${item.slug}`)} key={item.slug}>
              {item.name}
            </Link>
          ))}
        </div>
        <div>
          <h3>{t("Solutions & Governance", "方案与安全")}</h3>
          <Link href={href("/solutions")}>{t("All Role Solutions", "全部岗位方案")}</Link>
          <Link href={href("/solutions/engineering")}>{t("Engineering & R&D", "产研工程")}</Link>
          <Link href={href("/solutions/hr")}>{t("Human Resources", "HR 协同")}</Link>
          <Link href={href("/solutions/finance")}>{t("Finance & Audit", "财务审计")}</Link>
          <Link href={href("/security")}>{t("Privacy & Security", "安全合规")}</Link>
          <Link href={href("/pricing")}>{t("Pricing & Licensing", "定价说明")}</Link>
        </div>
        <div>
          <h3>{t("Resources & Open Source", "文档与开源")}</h3>
          <Link href={href("/docs/solir")}>{t("Solir Docs", "Solir 文档")}</Link>
          <Link href={href("/docs/lyra")}>{t("Lyra (AI-Gateway) Docs", "Lyra（网关）文档")}</Link>
          <Link href={href("/docs")}>{t("Harness Docs", "Harness 文档")}</Link>
          <Link href={href("/whitepaper")}>
            {t("Enterprise Whitepaper (PDF)", "产品白皮书（PDF 视图）")}
          </Link>
          <Link href={href("/ai-gateway/whitepaper")}>
            {t("Lyra Gateway Whitepaper (PDF)", "Lyra Gateway 白皮书（PDF 视图）")}
          </Link>
          <a
            href="https://github.com/SkyMythos-ai/skybot"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("Solir on GitHub", "Solir GitHub")}
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
          <a
            href="https://github.com/apigo-labs/ai-gateway"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("AI-Gateway on GitHub", "AI-Gateway GitHub")}
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
          <Link href={href("/poc")}>{t("Book a Demo / POC", "预约演示 / 申请试点")}</Link>
          <Link href={href("/privacy")}>{t("Privacy Notice", "隐私说明")}</Link>
        </div>
        <FooterContactColumn />
      </div>
      <div className={styles.footerBottom}>
        <span>© 2026 SkyMythos.ai</span>
      </div>
    </footer>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const { t } = useSiteCopy();
  return (
    <div className={styles.fusionSite}>
      <a href="#main-content" className={styles.skipLink}>
        {t("Skip to main content", "跳至主要内容")}
      </a>
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}
