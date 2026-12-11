"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Bot,
  Check,
  Clock3,
  Cpu,
  Database,
  FileCheck2,
  FileCode2,
  Folder,
  GitBranch,
  Inbox,
  KeyRound,
  Layers3,
  ListTodo,
  LockKeyhole,
  Play,
  Plug,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
  UserCheck,
  Users,
  Workflow,
  X,
} from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { WhitepaperFeatureId } from "./whitepaper-data";
import styles from "./whitepaper.module.css";

interface StageProps {
  featureId: WhitepaperFeatureId;
  phase: number;
  playNonce: number;
  locale: Locale;
  onSelectFeature?: (id: WhitepaperFeatureId) => void;
  onSelectPhase?: (phase: number) => void;
  onUserInteract?: () => void;
}

type T = (zh: string, en: string) => string;

interface ConsoleSceneProps {
  phase: number;
  t: T;
  onSelectFeature?: (id: WhitepaperFeatureId) => void;
  onSelectPhase?: (phase: number) => void;
  onUserInteract?: () => void;
}

function StatusPill({
  tone,
  children,
}: {
  tone: "blue" | "green" | "amber" | "danger" | "muted";
  children: ReactNode;
}) {
  return (
    <span className={styles.stagePill} data-tone={tone}>
      {children}
    </span>
  );
}

function HarnessConsoleShell({
  activeModule,
  t,
  onSelectFeature,
  onUserInteract,
  sidebar,
  children,
}: {
  activeModule: WhitepaperFeatureId;
  t: T;
  onSelectFeature?: (id: WhitepaperFeatureId) => void;
  onUserInteract?: () => void;
  sidebar: ReactNode;
  children: ReactNode;
}) {
  const navModules: {
    id: WhitepaperFeatureId;
    label: string;
    icon: ReactNode;
  }[] = [
    { id: "skybot", label: "SkyBot", icon: <Bot size={13} aria-hidden="true" /> },
    { id: "employees", label: "Employees", icon: <Users size={13} aria-hidden="true" /> },
    { id: "flows", label: "Tasks", icon: <ListTodo size={13} aria-hidden="true" /> },
    { id: "autopilot", label: "Autopilot", icon: <Workflow size={13} aria-hidden="true" /> },
    { id: "knowledge", label: "Knowledge", icon: <BookOpen size={13} aria-hidden="true" /> },
    {
      id: "vault",
      label: t("连接 · InBox", "Vault · InBox"),
      icon: <Plug size={13} aria-hidden="true" />,
    },
  ];

  return (
    <div className={styles.hcWindow}>
      <div className={styles.hcTopBar}>
        <div className={styles.hcBrand}>
          <span className={styles.hcBrandMark}>
            <Image
              src="/sites/fusion/brand/logo-mark.svg"
              width={18}
              height={18}
              alt="SkyMythos.ai"
              className={styles.lightOnlyIcon}
              unoptimized
            />
            <Image
              src="/sites/fusion/brand/logo-mark-dark.svg"
              width={18}
              height={18}
              alt="SkyMythos.ai"
              className={styles.darkOnlyIcon}
              unoptimized
            />
          </span>
          <strong>SkyMythos.ai</strong>
        </div>

        <nav
          className={styles.hcTopNav}
          aria-label={t("SkyMythos Harness Console 模块导航", "SkyMythos Harness Console Modules")}
        >
          {navModules.map((mod) => {
            const active = mod.id === activeModule;
            return (
              <button
                key={mod.id}
                type="button"
                className={styles.hcTopNavItem}
                data-active={active}
                aria-pressed={active}
                onClick={() => {
                  onUserInteract?.();
                  onSelectFeature?.(mod.id);
                }}
              >
                {mod.icon}
                <span>{mod.label}</span>
              </button>
            );
          })}
        </nav>

        <div className={styles.hcWorkspacePill}>
          <Layers3 size={12} aria-hidden="true" />
          <span>{t("产品与研发空间", "Product & Eng")}</span>
        </div>
      </div>

      <div className={styles.hcBody}>
        <aside className={styles.hcSidebar}>
          <div className={styles.hcSidebarBody}>{sidebar}</div>
          <div className={styles.hcUserRow}>
            <span className={styles.hcAvatar}>{t("林", "L")}</span>
            <span>{t("林枚 · Workspace Owner", "Lin Mei · Owner")}</span>
          </div>
        </aside>
        <div className={styles.hcMain}>{children}</div>
      </div>
    </div>
  );
}

/* 1. SkyBot Console Scene (console-overview.png) */
type SkyBotProjectId = "feedback" | "validation";
type SkyBotToolTab = "collaborate" | "workspace" | "agentsmd" | "memory" | "runtime";

function SkyBotConsoleScene({
  phase,
  t,
  onSelectFeature,
  onUserInteract,
}: ConsoleSceneProps) {
  const [selectedProject, setSelectedProject] =
    useState<SkyBotProjectId>("feedback");
  const [manualTab, setManualTab] = useState<SkyBotToolTab | null>(null);
  const [smartApproval, setSmartApproval] = useState<boolean>(true);
  const [followUpSent, setFollowUpSent] = useState<boolean>(false);

  const autoTab: SkyBotToolTab =
    phase === 0
      ? "collaborate"
      : phase === 1
        ? "memory"
        : phase === 2
          ? "runtime"
          : "workspace";
  const activeTab = manualTab ?? autoTab;

  const projectTitle =
    selectedProject === "feedback"
      ? t("客户反馈归因专项", "Customer Feedback Triage")
      : t("配置接口校验加固", "Config Validation Hardening");

  function handleTabClick(nextTab: SkyBotToolTab) {
    onUserInteract?.();
    setManualTab(nextTab);
  }

  function handleProjectClick(nextProj: SkyBotProjectId) {
    onUserInteract?.();
    setSelectedProject(nextProj);
  }

  function handleSendFollowUp() {
    onUserInteract?.();
    setFollowUpSent(true);
    setManualTab("collaborate");
  }

  const sidebar = (
    <>
      <div className={styles.hcSegToggle}>
        <button
          type="button"
          className={styles.hcSegBtn}
          data-active="true"
          onClick={() => handleTabClick("collaborate")}
        >
          {t("对话", "Chats")}
        </button>
        <button
          type="button"
          className={styles.hcSegBtn}
          data-active="false"
          onClick={() => {
            onUserInteract?.();
            onSelectFeature?.("flows");
          }}
        >
          {t("任务", "Tasks")}
        </button>
      </div>

      <span className={styles.hcSidebarGroupLabel}>Quick Chat</span>
      <div className={styles.hcSidebarStaticItem}>
        <Bot size={12} aria-hidden="true" />
        <span>{t("OAuth 回调路径...", "OAuth callback...")}</span>
      </div>

      <span className={styles.hcSidebarGroupLabel}>Projects</span>
      <button
        type="button"
        className={styles.hcSidebarBtn}
        data-active={selectedProject === "feedback"}
        onClick={() => handleProjectClick("feedback")}
      >
        <Folder size={12} aria-hidden="true" />
        <span>{t("客户反馈归因专项", "Feedback Triage")}</span>
      </button>
      <button
        type="button"
        className={styles.hcSidebarBtn}
        data-active={selectedProject === "validation"}
        onClick={() => handleProjectClick("validation")}
      >
        <Folder size={12} aria-hidden="true" />
        <span>{t("配置接口校验加固", "Config Hardening")}</span>
      </button>
    </>
  );

  return (
    <HarnessConsoleShell
      activeModule="skybot"
      t={t}
      onSelectFeature={onSelectFeature}
      onUserInteract={onUserInteract}
      sidebar={sidebar}
    >
      <div className={styles.hcPaneHeader}>
        <div className={styles.hcBreadcrumb}>
          <span className={styles.hcOnlineDot} aria-hidden="true" />
          <strong>Agent {t("会话", "Session")} · {projectTitle}</strong>
        </div>

        <div className={styles.hcToolTabRow}>
          {(
            [
              { id: "collaborate", label: t("协作", "Collaborate") },
              { id: "workspace", label: t("工作区", "Workspace") },
              { id: "agentsmd", label: "AGENTS.md" },
              { id: "memory", label: t("项目记忆", "Memory") },
              { id: "runtime", label: t("● 运行实况 1", "● Runtime 1") },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              className={styles.hcMiniTab}
              data-active={activeTab === item.id}
              aria-pressed={activeTab === item.id}
              onClick={() => handleTabClick(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.hcWorkspaceBody}>
        {activeTab === "collaborate" && (
          <div className={styles.hcChatStream}>
            <div className={styles.hcChatUserWrap}>
              <div className={styles.hcChatMeta}>
                <span>{t("你 · 林枚", "You · Lin Mei")}</span>
                <span>17:30</span>
              </div>
              <div className={styles.hcChatUserBubble}>
                {selectedProject === "feedback"
                  ? t(
                      "请结合《产品规范与接入指南》知识库，梳理本周客户反馈中的 3 项优先改进建议，并标注需要人工确认的边界。",
                      "Using the published Product Spec KB, summarize the top 3 customer feedback priorities and mark owner sign-off boundaries.",
                    )
                  : t(
                      "请核对配置保存接口的空名称边界校验，先梳理待核查分支与影响面，不要直接修改主干配置。",
                      "Audit empty-name validation on the config save API; list impacted paths for review without modifying main.",
                    )}
              </div>
            </div>

            <div className={styles.hcChatBotWrap}>
              <div className={styles.hcChatMeta}>
                <span className={styles.hcBotTag}>SkyBot</span>
                <span>17:30 · TaskSpec v2</span>
              </div>
              <div className={styles.hcChatBotCard}>
                <p>
                  {t(
                    "已检索已发布知识库《产品规范与接入指南》(v2.1 · Release #14)，整理如下：",
                    "Retrieved published KB Product Spec & Onboarding Guide (v2.1 · Release #14):",
                  )}
                </p>
                <ol>
                  <li>
                    <strong>{t("首单四要素提示模板：", "TaskSpec starter template:")}</strong>{" "}
                    {t(
                      "建议在新建页面补充一键代入的结构化目标与验收模板。",
                      "Add one-click frozen goal & gate criteria template at task start.",
                    )}
                  </li>
                  <li>
                    <strong>{t("知识发布与索引区分：", "Published vs. draft state:")}</strong>{" "}
                    {t(
                      "明确区分“保存草稿”“发布新版本”与“可检索”状态。",
                      "Separate Draft, Published Release, and Indexed status clearly.",
                    )}
                  </li>
                  <li>
                    <strong>{t("待人工确认边界：", "Human gate boundary:")}</strong>{" "}
                    {t(
                      "以上 3 项建议尚未创建外部工单，请负责人确认优先级后再排期。",
                      "No external tickets created yet; awaiting owner sign-off.",
                    )}
                  </li>
                </ol>
              </div>
            </div>

            {followUpSent && (
              <div className={styles.hcChatBotWrap}>
                <div className={styles.hcChatMeta}>
                  <span className={styles.hcBotTag}>SkyBot · Trace #F-209</span>
                  <span>17:31</span>
                </div>
                <div className={styles.hcChatBotCard}>
                  <p>
                    {t(
                      "已附带 3 条原文出处引用：[1] §2.1 首次接入检查清单 · [2] §3.4 知识库 Release 不可变规则。审批模式保持「",
                      "Attached 3 source citations: [1] §2.1 Onboarding Checklist · [2] §3.4 Immutable Knowledge Release. Approval mode: ",
                    )}
                    {smartApproval ? t("智能审批", "Smart Approval") : t("每次确认", "Always Ask")}
                    {t("」。", ".")}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "workspace" && (
          <div className={styles.hcPanelSection}>
            <div className={styles.hcSectionTopRow}>
              <strong>{t("工作区产出与交付状态", "Workspace Artifacts & Handoff")}</strong>
              <StatusPill tone="amber">
                <Clock3 size={11} aria-hidden="true" />
                {t("等待负责人确认", "Awaiting Owner")}
              </StatusPill>
            </div>
            <div className={styles.hcCardGridTwo}>
              <div className={styles.hcSubCard}>
                <div className={styles.hcSubCardTitle}>
                  <FileCheck2 size={14} aria-hidden="true" />
                  <code>customer-feedback-plan.md</code>
                </div>
                <p>
                  {t(
                    "附带 3 条原文出处引用 · 尚未触发外部发送",
                    "3 source citations attached · No external send",
                  )}
                </p>
              </div>
              <div className={styles.hcSubCard}>
                <div className={styles.hcSubCardTitle}>
                  <FileCode2 size={14} aria-hidden="true" />
                  <code>artifacts.json</code>
                </div>
                <p>spec_v2 · Release #14 · caller OIDC isolated</p>
              </div>
            </div>
            <div className={styles.boundaryBanner} data-visible="true">
              <ShieldCheck size={13} aria-hidden="true" />
              <span>
                {t(
                  "AI 完成整理 ≠ 业务已验收发布（须负责人确认后流转）",
                  "Execution complete ≠ Business accepted",
                )}
              </span>
            </div>
          </div>
        )}

        {activeTab === "agentsmd" && (
          <div className={styles.hcPanelSection}>
            <div className={styles.hcSectionTopRow}>
              <strong>AGENTS.md · {t("项目冻结契约", "Project Rules Lock")}</strong>
              <StatusPill tone="blue">CapabilityLock</StatusPill>
            </div>
            <pre className={styles.hcCodeBlock}>
{`# Project Rules (spec_v2)
- knowledge_release: "Release #14 (immutable)"
- external_writes: "REQUIRE_OWNER_APPROVAL"
- secrets_injection: "vault_proxy_only (0 plaintext)"
- handoff_contract: ["artifacts.json", "cited_plan.md"]`}
            </pre>
          </div>
        )}

        {activeTab === "memory" && (
          <div className={styles.hcPanelSection}>
            <div className={styles.hcSectionTopRow}>
              <strong>{t("操作者授权上下文与项目记忆", "Caller-Scoped Memory & Context")}</strong>
              <StatusPill tone="green">{t("已挂载 · OIDC", "Attached · OIDC")}</StatusPill>
            </div>
            <div className={styles.sceneListCompact}>
              <div className={styles.sceneMiniItem} data-on="true">
                <Database size={13} aria-hidden="true" />
                <span>{t("项目知识库 Release #14（不可变快照）", "Project Knowledge Release #14 (immutable)")}</span>
              </div>
              <div className={styles.sceneMiniItem} data-on="true">
                <UserCheck size={13} aria-hidden="true" />
                <span>{t("当前操作者 OIDC 权限作用域（不借用他人密钥）", "Caller OIDC scope (zero shared creator keys)")}</span>
              </div>
              <div className={styles.sceneMiniItem} data-on="true">
                <LockKeyhole size={13} aria-hidden="true" />
                <span>{t("TaskSpec 冻结：仅限分析与草案整理", "TaskSpec locked: read-only & draft outputs")}</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "runtime" && (
          <div className={styles.hcPanelSection}>
            <div className={styles.hcSectionTopRow}>
              <strong>{t("当前轮次工具调用轨迹", "Runtime Trace · Run #1")}</strong>
              <StatusPill tone="blue">3/3 Done</StatusPill>
            </div>
            <div className={styles.traceRows}>
              <div className={styles.traceRow} data-state="done">
                <span className={styles.traceDot}><Check size={11} aria-hidden="true" /></span>
                <code className={styles.traceCode}>knowledge.search</code>
                <span className={styles.traceDesc}>{t("检索《产品规范与接入指南 v2.1》", "Search Product Spec Guide v2.1")}</span>
              </div>
              <div className={styles.traceRow} data-state="done">
                <span className={styles.traceDot}><Check size={11} aria-hidden="true" /></span>
                <code className={styles.traceCode}>policy.cross_check</code>
                <span className={styles.traceDesc}>{t("核对权限边界与验收条款（3 项匹配）", "Cross-check permission rules (3 hits)")}</span>
              </div>
              <div className={styles.traceRow} data-state="done">
                <span className={styles.traceDot}><Check size={11} aria-hidden="true" /></span>
                <code className={styles.traceCode}>artifact.draft</code>
                <span className={styles.traceDesc}>{t("生成带原文角标的交付草案", "Draft source-cited deliverable")}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className={styles.hcComposer}>
        <div className={styles.hcComposerInputRow}>
          <span className={styles.hcComposerPlaceholder}>
            {t("描述你想完成的目标，输入 / 引用 Skill 或 MCP...", "Describe your goal, type / to reference Skill or MCP...")}
          </span>
          <button
            type="button"
            className={styles.hcQuickPromptBtn}
            onClick={handleSendFollowUp}
          >
            <Sparkles size={11} aria-hidden="true" />
            <span>{t("追问：核对原文引用", "Ask: Verify Citations")}</span>
          </button>
        </div>
        <div className={styles.hcComposerFooter}>
          <div className={styles.hcComposerControls}>
            <button
              type="button"
              className={styles.hcMetaChipBtn}
              aria-pressed={smartApproval}
              onClick={() => {
                onUserInteract?.();
                setSmartApproval((prev) => !prev);
              }}
            >
              <ShieldCheck size={12} aria-hidden="true" />
              <span>{smartApproval ? t("智能审批", "Smart Approval") : t("每次确认", "Always Ask")}</span>
            </button>
            <span className={styles.hcMetaTag}>Claude Sonnet 4</span>
            <span className={styles.hcMetaTag}>● {t("云端工作站 · 4C8G", "Cloud Sandbox · 4C8G")}</span>
          </div>
          <button
            type="button"
            className={styles.hcSendBtn}
            aria-label={t("发送追问示例", "Send example follow-up")}
            onClick={handleSendFollowUp}
          >
            <ArrowUp size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </HarnessConsoleShell>
  );
}

/* 2. AI Employees Console Scene (employees-config.png) */
function EmployeesConsoleScene({
  phase,
  t,
  onSelectFeature,
  onSelectPhase,
  onUserInteract,
}: ConsoleSceneProps) {
  const [selectedEmp, setSelectedEmp] = useState<"triage" | "api">("triage");
  const [manualStep, setManualStep] = useState<number | null>(null);
  const [approvedV13, setApprovedV13] = useState<boolean>(false);

  const activeStep = manualStep ?? Math.max(0, Math.min(3, phase));
  const versionLabel = approvedV13 || phase >= 3 ? "v1.3" : "v1.2";

  const wizardSteps = [
    { num: "1", title: t("教它做事", "Instructions"), sub: t("Prompt、Skills 与模型", "Prompt, Skills & Model") },
    { num: "2", title: t("接入系统", "Integrations"), sub: t("从 Marketplace 引入工具", "Marketplace Tools & ACL") },
    { num: "3", title: t("训练", "Train"), sub: t("根据反馈与经验改进", "Distill from Traces") },
    { num: "4", title: t("验收", "Verify"), sub: t("用具体任务检验效果", "Verify & Export") },
  ];

  function pickWizardStep(idx: number) {
    onUserInteract?.();
    setManualStep(idx);
    onSelectPhase?.(idx);
  }

  const sidebar = (
    <>
      <div className={styles.hcSegToggle}>
        <button type="button" className={styles.hcSegBtn} data-active="true">
          {t("已雇佣", "Hired")}
        </button>
        <button type="button" className={styles.hcSegBtn} data-active="false">
          {t("员工市场", "Catalog")}
        </button>
      </div>

      <span className={styles.hcSidebarGroupLabel}>Master Agent</span>
      <button
        type="button"
        className={styles.hcSidebarBtn}
        data-active="false"
        onClick={() => {
          onUserInteract?.();
          onSelectFeature?.("skybot");
        }}
      >
        <Bot size={12} aria-hidden="true" />
        <span>SkyBot</span>
      </button>

      <span className={styles.hcSidebarGroupLabel}>{t("协作员工", "Specialists")}</span>
      <button
        type="button"
        className={styles.hcSidebarBtn}
        data-active={selectedEmp === "triage"}
        onClick={() => {
          onUserInteract?.();
          setSelectedEmp("triage");
        }}
      >
        <Users size={12} aria-hidden="true" />
        <span>{t("客户反馈归因专员", "Feedback Specialist")}</span>
      </button>
      <button
        type="button"
        className={styles.hcSidebarBtn}
        data-active={selectedEmp === "api"}
        onClick={() => {
          onUserInteract?.();
          setSelectedEmp("api");
        }}
      >
        <Users size={12} aria-hidden="true" />
        <span>{t("接口规范审查专员", "API Spec Reviewer")}</span>
      </button>
    </>
  );

  return (
    <HarnessConsoleShell
      activeModule="employees"
      t={t}
      onSelectFeature={onSelectFeature}
      onUserInteract={onUserInteract}
      sidebar={sidebar}
    >
      <div className={styles.hcPaneHeader}>
        <div className={styles.hcEmpTitleGroup}>
          <strong>
            {selectedEmp === "triage"
              ? t("客户反馈归因专员", "Customer Feedback Triage Specialist")
              : t("接口规范审查专员", "API Spec Review Specialist")}
          </strong>
          <StatusPill tone="green">● {t("已就绪", "Ready")}</StatusPill>
          <StatusPill tone="blue">{versionLabel}</StatusPill>
        </div>

        <button
          type="button"
          className={styles.hcPrimaryActionBtn}
          onClick={() => {
            onUserInteract?.();
            onSelectFeature?.("skybot");
          }}
        >
          <span>{t("开始协作", "Start Collaborating")}</span>
          <ArrowRight size={12} aria-hidden="true" />
        </button>
      </div>

      <div className={styles.hcWizardBar}>
        {wizardSteps.map((step, idx) => (
          <button
            key={step.num}
            type="button"
            className={styles.hcWizardStep}
            data-active={activeStep === idx}
            aria-current={activeStep === idx ? "step" : undefined}
            onClick={() => pickWizardStep(idx)}
          >
            <span className={styles.hcWizardNum}>{step.num}</span>
            <div>
              <strong>{step.title}</strong>
              <small>{step.sub}</small>
            </div>
          </button>
        ))}
      </div>

      <div className={styles.hcWorkspaceBody}>
        {activeStep === 0 && (
          <div className={styles.hcPanelSection}>
            <div className={styles.hcSectionTopRow}>
              <strong>{t("职责指令与规范约束", "Role Charter & Boundaries")}</strong>
              <span className={styles.hcMutedMeta}>{t("版本", "Rev")}: {versionLabel}</span>
            </div>
            <div className={styles.hcRuleTextarea}>
              <p>1. {t("先检索工作空间已发布的产品规范知识库。", "Query the published workspace Product Spec KB first.")}</p>
              <p>2. {t("按缺陷、需求缺失、引导不清三类归纳客户反馈。", "Classify feedback into defects, missing features, and UX gaps.")}</p>
              <p>3. {t("每条结论附来源版本号与原文链接，不自动修改外部工单。", "Attach immutable Release Hash citations; never write external tickets.")}</p>
            </div>
            <div className={styles.hcSkillBar}>
              <span className={styles.hcSkillChip}>knowledge-citation-audit</span>
              <span className={styles.hcSkillChip}>feedback-triage-sop</span>
            </div>
          </div>
        )}

        {activeStep === 1 && (
          <div className={styles.hcPanelSection}>
            <div className={styles.hcSectionTopRow}>
              <strong>{t("接入系统与只读授权边界", "Mounted Systems & Scoped ACL")}</strong>
              <StatusPill tone="green">{t("零共享创建者密钥", "Zero Creator Secrets")}</StatusPill>
            </div>
            <div className={styles.sceneListCompact}>
              <div className={styles.sceneMiniItem} data-on="true">
                <BookOpen size={13} aria-hidden="true" />
                <span>{t("已发布知识库：《产品规范与接入指南》 Release #14", "Published KB: Product Spec Guide Release #14")}</span>
              </div>
              <div className={styles.sceneMiniItem} data-on="true">
                <LockKeyhole size={13} aria-hidden="true" />
                <span>{t("MCP 工具作用域：仅限 Read-Only 检索与摘要起草", "MCP scope: Read-Only recall & draft artifacts")}</span>
              </div>
            </div>
          </div>
        )}

        {activeStep === 2 && (
          <div className={styles.hcPanelSection}>
            <div className={styles.hcSectionTopRow}>
              <strong>{t("从真实轨迹提炼改进提案", "Distilled Proposal from Trace #T-408")}</strong>
              <StatusPill tone={approvedV13 ? "green" : "amber"}>
                {approvedV13 ? t("已核准 v1.3", "Approved v1.3") : t("待人工审阅", "Pending Review")}
              </StatusPill>
            </div>
            <div className={styles.diffCard} data-on="true">
              <div className={styles.diffLineAdd}>
                <span>+</span>
                <span>
                  {t(
                    "skill/rfp-check: 引用白皮书与规范条款须锁定不可变 Release Hash",
                    "skill/rfp-check: Pin specification citations to immutable Release Hash",
                  )}
                </span>
              </div>
            </div>
            <div className={styles.hcApprovalActions}>
              <button
                type="button"
                className={styles.hcApproveBtn}
                disabled={approvedV13}
                onClick={() => {
                  onUserInteract?.();
                  setApprovedV13(true);
                }}
              >
                <Check size={12} aria-hidden="true" />
                <span>{t("核准升级至 v1.3", "Approve Upgrade to v1.3")}</span>
              </button>
              {approvedV13 && (
                <button
                  type="button"
                  className={styles.hcSecondaryBtn}
                  onClick={() => {
                    onUserInteract?.();
                    setApprovedV13(false);
                  }}
                >
                  <RotateCcw size={12} aria-hidden="true" />
                  <span>{t("退回草案", "Revert Draft")}</span>
                </button>
              )}
              <span className={styles.hcMutedMeta}>
                {t("仅更新技能版本号 · 不改模型权重", "Updates skill version only · No model fine-tuning")}
              </span>
            </div>
          </div>
        )}

        {activeStep === 3 && (
          <div className={styles.hcPanelSection}>
            <div className={styles.hcSectionTopRow}>
              <strong>{t("资产包导出与跨工作空间复用", "Bundle Export & Reuse Verification")}</strong>
              <StatusPill tone="green">skybot.bundle/v1</StatusPill>
            </div>
            <div className={styles.deliverableBox} data-ready="true">
              <p className={styles.deliverableTitle}>
                {versionLabel} {t("已发布至团队数字员工目录", "published to Workspace Employee Catalog")}
              </p>
              <p className={styles.deliverableMeta}>
                <code>skybot employee export feedback-triage</code> ·{" "}
                {t("0 明文密钥，可直接跨环境部署", "0 plaintext secrets, ready for cross-env import")}
              </p>
            </div>
          </div>
        )}
      </div>
    </HarnessConsoleShell>
  );
}

/* 3. Tasks & Flow Editor Console Scene (tasks-list.png + task-flow-editor.png) */
type TasksViewMode = "flow" | "list";
type TaskId = "api-val" | "oauth-audit";

function TasksFlowsConsoleScene({
  phase,
  t,
  onSelectFeature,
  onUserInteract,
}: ConsoleSceneProps) {
  const [manualView, setManualView] = useState<TasksViewMode | null>(null);
  const [selectedDagIdx, setSelectedDagIdx] = useState<number>(0);
  const [selectedTaskId, setSelectedTaskId] = useState<TaskId>("api-val");
  const [launchedNewTask, setLaunchedNewTask] = useState<boolean>(false);

  const autoView: TasksViewMode = phase <= 1 ? "flow" : "list";
  const activeView = manualView ?? autoView;

  const dagNodes = [
    {
      label: t("需求理解", "Understand"),
      code: "WorkNode 01",
      contract: t("冻结 TaskSpec · 绑定仓库基线与 CapabilityLock", "Lock TaskSpec, baseline commit & CapabilityLock"),
    },
    {
      label: t("编码实现", "Code"),
      code: "WorkNode 02",
      contract: t("一任务一隔离 Sandbox · 写入 +142/-28 Patch Diff", "Isolated per-task Sandbox · +142/-28 Patch Diff"),
    },
    {
      label: t("单测门禁", "Unit Gate"),
      code: "WorkNode 03",
      contract: t("执行 eslint / tsc --noEmit / 18 项单测确定性门禁", "Deterministic eslint, tsc & 18/18 unit_gate checks"),
    },
  ];

  const activeDagNode = dagNodes[selectedDagIdx] ?? dagNodes[0];

  const sidebar = (
    <>
      <div className={styles.hcSegToggle}>
        <button
          type="button"
          className={styles.hcSegBtn}
          data-active="false"
          onClick={() => {
            onUserInteract?.();
            onSelectFeature?.("skybot");
          }}
        >
          {t("对话", "Chats")}
        </button>
        <button
          type="button"
          className={styles.hcSegBtn}
          data-active="true"
          onClick={() => {
            onUserInteract?.();
            setManualView("list");
          }}
        >
          {t("任务", "Tasks")}
        </button>
      </div>

      <span className={styles.hcSidebarGroupLabel}>{t("研发交付", "Engineering")}</span>
      <button
        type="button"
        className={styles.hcSidebarBtn}
        data-active={activeView === "list"}
        onClick={() => {
          onUserInteract?.();
          setManualView("list");
        }}
      >
        <ListTodo size={12} aria-hidden="true" />
        <span>{t("任务列表", "Tasks List")}</span>
      </button>
      <button
        type="button"
        className={styles.hcSidebarBtn}
        data-active={activeView === "flow"}
        onClick={() => {
          onUserInteract?.();
          setManualView("flow");
        }}
      >
        <GitBranch size={12} aria-hidden="true" />
        <span>Task Flow</span>
      </button>
    </>
  );

  return (
    <HarnessConsoleShell
      activeModule="flows"
      t={t}
      onSelectFeature={onSelectFeature}
      onUserInteract={onUserInteract}
      sidebar={sidebar}
    >
      <div className={styles.hcPaneHeader}>
        <div className={styles.hcEmpTitleGroup}>
          <strong>{activeView === "flow" ? "Task Flow" : t("任务列表", "Engineering Tasks")}</strong>
          <span className={styles.hcMutedMeta}>
            {activeView === "flow"
              ? t("编排 Task Node，定义确定性交付流程", "Compose WorkNodes for deterministic delivery")
              : t("查看正式 Task 进度、门禁与交付产物", "Inspect Tasks, Unit Gates & artifacts.json")}
          </span>
        </div>

        <button
          type="button"
          className={styles.hcPrimaryActionBtn}
          onClick={() => {
            onUserInteract?.();
            setLaunchedNewTask(true);
            setSelectedTaskId("api-val");
            setManualView("list");
          }}
        >
          <Play size={11} aria-hidden="true" />
          <span>{t("发起研发任务", "Launch Task")}</span>
        </button>
      </div>

      <div className={styles.hcWorkspaceBody}>
        {activeView === "flow" ? (
          <div className={styles.hcPanelSection}>
            <div className={styles.hcFlowCard}>
              <div className={styles.hcSectionTopRow}>
                <div>
                  <strong>{t("标准研发交付流程", "Standard Engineering Delivery Flow")}</strong>
                  <div className={styles.sceneChipGroup}>
                    <span className={styles.sceneCodeChip}>v1.2.0</span>
                    <span className={styles.sceneCodeChip}>{t("3 个 WorkNode", "3 WorkNodes")}</span>
                    <span className={styles.sceneCodeChip}>commit: 9f4c2a1</span>
                  </div>
                </div>
                <button
                  type="button"
                  className={styles.inlineDemoBtn}
                  onClick={() => {
                    onUserInteract?.();
                    setLaunchedNewTask(true);
                    setSelectedTaskId("api-val");
                    setManualView("list");
                  }}
                >
                  <Play size={11} aria-hidden="true" />
                  <span>{t("按此 Flow 发起任务", "Run This Flow")}</span>
                </button>
              </div>

              <div className={styles.dagTrack}>
                {dagNodes.map((node, idx) => (
                  <div key={node.code} className={styles.dagItem}>
                    <button
                      type="button"
                      className={styles.hcDagBtn}
                      data-state={selectedDagIdx === idx ? "active" : "done"}
                      aria-pressed={selectedDagIdx === idx}
                      onClick={() => {
                        onUserInteract?.();
                        setSelectedDagIdx(idx);
                      }}
                    >
                      <span>{node.label}</span>
                      <small>{node.code}</small>
                    </button>
                    {idx < dagNodes.length - 1 && (
                      <div className={styles.dagArrow} data-lit="true">
                        <ArrowRight size={13} aria-hidden="true" />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className={styles.hcDagInspector}>
                <strong>{activeDagNode.code} · {activeDagNode.label}</strong>
                <p>{activeDagNode.contract}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className={styles.hcPanelSection}>
            {launchedNewTask && (
              <div className={styles.hcToastBanner}>
                <Check size={13} aria-hidden="true" />
                <span>
                  {t(
                    "已基于 standard-engineering v1.2.0 锁定 TaskSpec 与独立沙箱执行。",
                    "TaskSpec & isolated Sandbox queued from standard-engineering v1.2.0.",
                  )}
                </span>
              </div>
            )}
            <div className={styles.hcTableWrap}>
              <table className={styles.hcTable}>
                <thead>
                  <tr>
                    <th>{t("状态", "Status")}</th>
                    <th>{t("任务", "Task")}</th>
                    <th>{t("执行 / 门禁", "Gate & Progress")}</th>
                    <th>{t("关联分支", "Branch")}</th>
                    <th>{t("操作", "Inspect")}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    data-selected={selectedTaskId === "api-val"}
                    onClick={() => {
                      onUserInteract?.();
                      setSelectedTaskId("api-val");
                    }}
                  >
                    <td>
                      <StatusPill tone="green">● {t("已完成", "Passed")}</StatusPill>
                    </td>
                    <td>
                      <strong>{t("配置保存接口空名称校验", "API Empty-Name Validation")}</strong>
                      <small>task-api-validation</small>
                    </td>
                    <td>v1.2.0 · Unit Gate 100%</td>
                    <td><code>main → fusion/task-api-validation</code></td>
                    <td>
                      <span className={styles.hcLinkText}>{t("查看产物", "Artifacts")}</span>
                    </td>
                  </tr>
                  <tr
                    data-selected={selectedTaskId === "oauth-audit"}
                    onClick={() => {
                      onUserInteract?.();
                      setSelectedTaskId("oauth-audit");
                    }}
                  >
                    <td>
                      <StatusPill tone="blue">● {t("运行中", "Running")}</StatusPill>
                    </td>
                    <td>
                      <strong>{t("核对飞书回调状态校验边界", "Audit Lark OAuth Callback State")}</strong>
                      <small>task-oauth-audit</small>
                    </td>
                    <td>v1.0.3 · {t("安全审查", "Security Audit")} 50%</td>
                    <td><code>dev → fusion/task-oauth-audit</code></td>
                    <td>
                      <span className={styles.hcLinkText}>{t("实时查看", "Inspect")}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className={styles.hcSubCard}>
              <div className={styles.hcSectionTopRow}>
                <strong>
                  {selectedTaskId === "api-val"
                    ? "task-api-validation · Unit Gate & artifacts.json"
                    : "task-oauth-audit · WorkNode 02 Coding"}
                </strong>
                <StatusPill tone={selectedTaskId === "api-val" ? "green" : "blue"}>
                  {selectedTaskId === "api-val" ? "18 / 18 Unit Gate" : "Sandbox Running"}
                </StatusPill>
              </div>
              <p className={styles.hcCompactDesc}>
                {selectedTaskId === "api-val"
                  ? t(
                      "+3 files · +142 / -28 lines · eslint & tsc 通过 · PR #214 Draft 待团队评审合入（门禁通过 ≠ 自动合入）。",
                      "+3 files · +142 / -28 lines · eslint & tsc clean · PR #214 Draft ready for team merge.",
                    )
                  : t(
                      "正在隔离沙箱内验证 OAuth state replay 防护单测，完成后将生成 artifacts.json 提交审批。",
                      "Validating OAuth state replay guard in isolated Sandbox; will emit artifacts.json for PR review.",
                    )}
              </p>
            </div>
          </div>
        )}
      </div>
    </HarnessConsoleShell>
  );
}

/* 4. Autopilot Session & MCP Ask Gate Scene (autopilot-session-detail.png) */
type AutopilotTab = "events" | "trace" | "json";
type ApprovalDecision = "pending" | "approved" | "rejected";

function AutopilotConsoleScene({
  phase,
  t,
  onSelectFeature,
  onUserInteract,
}: ConsoleSceneProps) {
  const [decision, setDecision] = useState<ApprovalDecision>("pending");
  const [manualTab, setManualTab] = useState<AutopilotTab | null>(null);

  const autoTab: AutopilotTab = phase >= 3 ? "trace" : "events";
  const activeTab = manualTab ?? autoTab;

  const effectiveDecision: ApprovalDecision =
    decision !== "pending" ? decision : phase >= 3 ? "approved" : "pending";

  const sidebar = (
    <>
      <span className={styles.hcSidebarGroupLabel}>Managed Agents</span>
      <button
        type="button"
        className={styles.hcSidebarBtn}
        data-active="false"
        onClick={() => {
          onUserInteract?.();
          setManualTab("events");
        }}
      >
        <Bot size={12} aria-hidden="true" />
        <span>Managed Agents</span>
      </button>
      <button
        type="button"
        className={styles.hcSidebarBtn}
        data-active={activeTab === "events"}
        onClick={() => {
          onUserInteract?.();
          setManualTab("events");
        }}
      >
        <Workflow size={12} aria-hidden="true" />
        <span>Sessions</span>
      </button>

      <span className={styles.hcSidebarGroupLabel}>{t("可观测", "Observability")}</span>
      <button
        type="button"
        className={styles.hcSidebarBtn}
        data-active={activeTab === "trace"}
        onClick={() => {
          onUserInteract?.();
          setManualTab("trace");
        }}
      >
        <Activity size={12} aria-hidden="true" />
        <span>{t("Trace 轨迹", "Traces")}</span>
      </button>
      <button
        type="button"
        className={styles.hcSidebarBtn}
        data-active={activeTab === "json"}
        onClick={() => {
          onUserInteract?.();
          setManualTab("json");
        }}
      >
        <Terminal size={12} aria-hidden="true" />
        <span>{t("原始 JSON", "Event JSON")}</span>
      </button>
    </>
  );

  return (
    <HarnessConsoleShell
      activeModule="autopilot"
      t={t}
      onSelectFeature={onSelectFeature}
      onUserInteract={onUserInteract}
      sidebar={sidebar}
    >
      <div className={styles.hcPaneHeader}>
        <div className={styles.hcEmpTitleGroup}>
          <strong>Session · sess_pay_4821</strong>
          <StatusPill
            tone={
              effectiveDecision === "approved"
                ? "green"
                : effectiveDecision === "rejected"
                  ? "danger"
                  : "amber"
            }
          >
            {effectiveDecision === "approved"
              ? t("active · 已放行恢复", "active · Resumed")
              : effectiveDecision === "rejected"
                ? t("blocked · 已拒绝调用", "blocked · Tool Denied")
                : t("paused_mcp_ask · 等待审批", "paused_mcp_ask")}
          </StatusPill>
        </div>
        <span className={styles.hcMutedMeta}>caller: chen_ops · 4,120 tokens</span>
      </div>

      <div className={styles.hcWorkspaceBody}>
        {/* Top MCP Ask Approval Panel (matches autopilot-session-detail.png) */}
        <div
          className={styles.hcApprovalCard}
          data-decision={effectiveDecision}
        >
          <div className={styles.hcSectionTopRow}>
            <div>
              <strong>{t("待审批工具门禁（MCP Ask Policy）", "Pending MCP Ask Gate")}</strong>
              <p className={styles.hcCompactDesc}>
                {t(
                  "MCP 工具命中 Ask 策略，沙箱已暂停外写计算并等待负责人审批后无缝恢复。",
                  "MCP tool matched Ask policy; Sandbox paused pending owner sign-off.",
                )}
              </p>
            </div>
            <code>appr-sentry-01</code>
          </div>

          <div className={styles.hcApprovalMetaGrid}>
            <div>
              <span>{t("工具名称", "Tool")}</span>
              <code>sentry.issue.resolve</code>
            </div>
            <div>
              <span>{t("调用参数", "Arguments")}</span>
              <code>{`{"issueId":"PAY-4821","status":"resolved"}`}</code>
            </div>
          </div>

          <div className={styles.hcApprovalActions}>
            <button
              type="button"
              className={styles.hcApproveBtn}
              onClick={() => {
                onUserInteract?.();
                setDecision("approved");
              }}
            >
              <ShieldCheck size={12} aria-hidden="true" />
              <span>{t("批准放行", "Approve & Resume")}</span>
            </button>
            <button
              type="button"
              className={styles.hcRejectBtn}
              onClick={() => {
                onUserInteract?.();
                setDecision("rejected");
              }}
            >
              <X size={12} aria-hidden="true" />
              <span>{t("拒绝调用", "Deny Call")}</span>
            </button>
            {decision !== "pending" && (
              <button
                type="button"
                className={styles.hcSecondaryBtn}
                onClick={() => {
                  onUserInteract?.();
                  setDecision("pending");
                }}
              >
                <RotateCcw size={12} aria-hidden="true" />
                <span>{t("重置审批", "Reset")}</span>
              </button>
            )}
          </div>
        </div>

        {/* Bottom 3-Tab Session Inspector */}
        <div className={styles.hcTabStrip}>
          {(
            [
              { id: "events", label: t("对话与工具", "Events & Tools") },
              { id: "trace", label: t("Trace 瀑布图", "Trace Waterfall") },
              { id: "json", label: t("原始事件 JSON", "Raw Event JSON") },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={styles.hcTabLineItem}
              data-active={activeTab === tab.id}
              aria-pressed={activeTab === tab.id}
              onClick={() => {
                onUserInteract?.();
                setManualTab(tab.id);
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "events" && (
          <div className={styles.traceRows}>
            <div className={styles.traceRow} data-state="done">
              <span className={styles.traceDot}>1</span>
              <code className={styles.traceCode}>user.message</code>
              <span className={styles.traceDesc}>
                {t("支付网关出现 502 波动，只读排查最近变更与 Sentry 日志。", "Payment gateway 502 spike: inspect read-only logs & Sentry.")}
              </span>
            </div>
            <div className={styles.traceRow} data-state="done">
              <span className={styles.traceDot}>2</span>
              <code className={styles.traceCode}>tool.call (ALLOW)</code>
              <span className={styles.traceDesc}>
                sentry.issues.search(project=&quot;payment-gateway&quot;) → ISSUE PAY-4821
              </span>
            </div>
            <div
              className={styles.traceRow}
              data-state={
                effectiveDecision === "approved"
                  ? "done"
                  : effectiveDecision === "rejected"
                    ? "warn"
                    : "active"
              }
            >
              <span className={styles.traceDot}>3</span>
              <code className={styles.traceCode}>mcp.ask.gate</code>
              <span className={styles.traceDesc}>
                {effectiveDecision === "approved"
                  ? t("已放行 sentry.issue.resolve · RunJournal v2 自动恢复执行完成", "Approved sentry.issue.resolve · Resumed RunJournal v2")
                  : effectiveDecision === "rejected"
                    ? t("负责人已拒绝外写工具调用 · 沙箱保持只读保护", "Denied external write · Sandbox stayed read-only")
                    : t("挂起等待负责人点击上方「批准放行」或「拒绝调用」", "Paused awaiting Approve or Deny decision above")}
              </span>
            </div>
          </div>
        )}

        {activeTab === "trace" && (
          <div className={styles.waterfall} data-on="true">
            <div className={styles.waterfallRow}>
              <span>session.resume</span>
              <div className={styles.waterfallBar}><i style={{ width: "30%" }} /></div>
              <span>210ms</span>
            </div>
            <div className={styles.waterfallRow}>
              <span>mcp.sentry.search</span>
              <div className={styles.waterfallBar}><i style={{ width: "48%", marginLeft: "18%" }} /></div>
              <span>640ms</span>
            </div>
            <div className={styles.waterfallRow}>
              <span>mcp.ask.resolve</span>
              <div className={styles.waterfallBar}><i style={{ width: "38%", marginLeft: "54%" }} /></div>
              <span>{effectiveDecision === "approved" ? "990ms" : effectiveDecision === "rejected" ? "DENIED" : "PAUSED"}</span>
            </div>
          </div>
        )}

        {activeTab === "json" && (
          <pre className={styles.hcCodeBlock}>
{JSON.stringify(
  {
    sessionId: "sess_pay_4821",
    caller: "chen_ops",
    keepPerUserHistory: true,
    approvalId: "appr-sentry-01",
    tool: "sentry.issue.resolve",
    decision: effectiveDecision,
    runJournalVersion: 2,
  },
  null,
  2,
)}
          </pre>
        )}
      </div>
    </HarnessConsoleShell>
  );
}

/* 5. Enterprise Knowledge & Cited Recall Scene (knowledge-base.png) */
type KbScope = "all" | "workspace" | "public";

function KnowledgeConsoleScene({
  phase,
  t,
  onSelectFeature,
  onUserInteract,
}: ConsoleSceneProps) {
  const [scope, setScope] = useState<KbScope>("all");
  const [query, setQuery] = useState<string>("");
  const [manualCite, setManualCite] = useState<1 | 2 | null>(null);

  const activeCite = manualCite ?? (phase >= 3 ? 2 : 1);

  const kbRows = [
    {
      id: "spec-kb",
      name: t("产品规范与接入指南", "Product Spec & Onboarding Guide"),
      purpose: t("保存已发布的产品功能边界、接入清单与客户反馈分级标准。", "Published spec boundaries, onboarding checklist & feedback triage rules."),
      scope: "workspace" as const,
      scopeLabel: t("工作区", "Workspace"),
      date: "11/26",
      terms: "首次配置 onboarding allowedHosts 规范 feedback",
    },
    {
      id: "sec-kb",
      name: t("研发接口与安全基线库", "Eng API & Security Baseline KB"),
      purpose: t("公开至全组织共享的错误码规范、单元测试要求与沙箱隔离标准。", "Org-wide error codes, Unit Gate rules & allowedHosts egress baseline."),
      scope: "public" as const,
      scopeLabel: t("组织公开", "Org Public"),
      date: "11/26",
      terms: "allowedHosts 私有部署 安全 沙箱 Vault Gateway",
    },
  ];

  const normalized = query.trim().toLowerCase();
  const filteredRows = kbRows.filter((row) => {
    if (scope !== "all" && row.scope !== scope) return false;
    if (!normalized) return true;
    return `${row.name} ${row.purpose} ${row.terms}`.toLowerCase().includes(normalized);
  });

  const sidebar = (
    <>
      <span className={styles.hcSidebarGroupLabel}>{t("知识范围", "Scope")}</span>
      {(
        [
          { id: "all", label: t("全部知识库", "All Bases") },
          { id: "workspace", label: t("工作区", "Workspace") },
          { id: "public", label: t("组织公开", "Org Public") },
        ] as const
      ).map((item) => (
        <button
          key={item.id}
          type="button"
          className={styles.hcSidebarBtn}
          data-active={scope === item.id}
          onClick={() => {
            onUserInteract?.();
            setScope(item.id);
          }}
        >
          <BookOpen size={12} aria-hidden="true" />
          <span>{item.label}</span>
        </button>
      ))}
      <span className={styles.hcSidebarGroupLabel}>{t("质量分析", "Quality")}</span>
      <div className={styles.hcSidebarStaticItem}>
        <Database size={12} aria-hidden="true" />
        <span>#RS-2026.12</span>
      </div>
    </>
  );

  return (
    <HarnessConsoleShell
      activeModule="knowledge"
      t={t}
      onSelectFeature={onSelectFeature}
      onUserInteract={onUserInteract}
      sidebar={sidebar}
    >
      <div className={styles.hcPaneHeader}>
        <div className={styles.hcEmpTitleGroup}>
          <strong>Knowledge · {t("双模检索与同源核对", "LightRAG & Source Verification")}</strong>
          <StatusPill tone="blue">#RS-2026.12</StatusPill>
        </div>
        <span className={styles.hcMutedMeta}>{filteredRows.length} {t("个已发布知识库", "Published KBs")}</span>
      </div>

      <div className={styles.hcWorkspaceBody}>
        <div className={styles.hcSearchRow}>
          <div className={styles.hcSearchInputWrap}>
            <Search size={13} aria-hidden="true" />
            <input
              type="text"
              value={query}
              placeholder={t("检索知识内容，例如 allowedHosts、私有部署、首次配置", "Filter KBs: allowedHosts, private, onboarding...")}
              onChange={(event) => {
                onUserInteract?.();
                setQuery(event.target.value);
              }}
            />
          </div>
          <div className={styles.hcQuickQueries}>
            {["allowedHosts", t("私有部署", "private"), ""].map((preset) => (
              <button
                key={preset || "all"}
                type="button"
                className={styles.hcMetaChipBtn}
                data-active={query === preset}
                onClick={() => {
                  onUserInteract?.();
                  setQuery(preset);
                }}
              >
                {preset || t("全部重置", "Reset")}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.hcTableWrap}>
          <table className={styles.hcTable}>
            <thead>
              <tr>
                <th>{t("知识库名称", "Name")}</th>
                <th>{t("用途", "Purpose")}</th>
                <th>{t("权限范围", "Scope")}</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row) => (
                <tr key={row.id}>
                  <td><strong>{row.name}</strong></td>
                  <td>{row.purpose}</td>
                  <td><StatusPill tone="muted">{row.scopeLabel}</StatusPill></td>
                </tr>
              ))}
              {filteredRows.length === 0 && (
                <tr>
                  <td colSpan={3} className={styles.hcMutedMeta}>
                    {t("无匹配知识库，点击「全部重置」恢复显示。", "No matching KB. Click Reset.")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className={styles.hcDualPane}>
          <div className={styles.hcSubCard}>
            <div className={styles.hcSectionTopRow}>
              <strong>{t("带编号角标结论（点击角标切换原文）", "Cited Synthesis (Click [1] / [2])")}</strong>
              <StatusPill tone="green">{t("双模召回", "Graph+Vector")}</StatusPill>
            </div>
            <p className={styles.citedParagraph} data-on="true">
              {t("私有部署控制面位于企业内网", "Private deployment keeps the control plane inside your VPC")}{" "}
              <button
                type="button"
                className={styles.hcCiteBtn}
                data-active={activeCite === 1}
                aria-pressed={activeCite === 1}
                onClick={() => {
                  onUserInteract?.();
                  setManualCite(1);
                }}
              >
                [1]
              </button>
              {t("，但接入外部模型网关或三方连接器时须在", ", while external LLM Gateways and connectors require")}{" "}
              <code className={styles.inlineCode}>allowedHosts</code>{" "}
              {t("逐项登记核定。", "allowlisting per egress path.")}{" "}
              <button
                type="button"
                className={styles.hcCiteBtn}
                data-active={activeCite === 2}
                aria-pressed={activeCite === 2}
                onClick={() => {
                  onUserInteract?.();
                  setManualCite(2);
                }}
              >
                [2]
              </button>
            </p>
          </div>

          <div className={styles.sourceQuoteBox} data-on="true">
            <div className={styles.sourceQuoteHead}>
              <span>
                {activeCite === 1
                  ? t("[1] 私有部署架构规范 · §2.1", "[1] Private Topology Spec · §2.1")
                  : t("[2] 安全与外发边界手册 v4 · §3.2", "[2] Security & Egress Guide v4 · §3.2")}
              </span>
              <code>{activeCite === 1 ? "sha256:9c12…f04" : "sha256:4b8e…a19"}</code>
            </div>
            <p>
              {activeCite === 1
                ? t(
                    "“控制面组件、审计数据库与本地 Knowledge 索引全量部署于企业 VPC 内网，不回传原始代码或文档正文。”",
                    "\"Control plane services, audit ledger and Knowledge index run inside your VPC without transmitting raw documents.\"",
                  )
                : t(
                    "“私有部署不等同于零数据出境；所有外部 LLM Gateway 与连接器出站域名均须由管理员列入 allowedHosts 并留存审计。”",
                    "\"Private deployment is not zero egress by default; every external LLM Gateway and connector host must be explicitly allowlisted.\"",
                  )}
            </p>
          </div>
        </div>
      </div>
    </HarnessConsoleShell>
  );
}

/* 6. Vault Governance, Egress Firewall & InBox Scene (connectors-auth.png + inbox-management.png) */
type VaultViewMode = "connectors" | "sandbox" | "inbox";

interface AuditEntry {
  code: string;
  target: string;
  verdict: string;
  actor: string;
}

function VaultInboxConsoleScene({
  phase,
  t,
  onSelectFeature,
  onUserInteract,
}: ConsoleSceneProps) {
  const [manualView, setManualView] = useState<VaultViewMode | null>(null);
  const [extraAudits, setExtraAudits] = useState<AuditEntry[]>([]);
  const [resolvedInbox, setResolvedInbox] = useState<Record<string, boolean>>({});

  const autoView: VaultViewMode =
    phase === 0 ? "connectors" : phase <= 2 ? "sandbox" : "inbox";
  const activeView = manualView ?? autoView;

  const baseAudits: AuditEntry[] = [
    {
      code: "[EGRESS_DENY]",
      target: "evil-exfil.example",
      verdict: "policy: not_in_allowedHosts",
      actor: "task_runner_09",
    },
    {
      code: "[VAULT_PROXY]",
      target: "api.github.com/repos/...",
      verdict: "secret: gh_app_token (redacted)",
      actor: "200 OK",
    },
  ];
  const allAudits = [...extraAudits, ...baseAudits];

  const inboxItems = [
    {
      id: "inb-1",
      title: t("交付待验收：配置保存接口空名称校验与单测", "Review: Config Empty-Name Validation"),
      detail: t("Task · 14 项单元测试门禁已通过 · Git Diff 待审查", "Task · 14 unit tests passed · PR Diff ready"),
      tag: t("待验收", "Sign-off"),
    },
    {
      id: "inb-2",
      title: t("ActionProposal：发布《产品规范与接入指南 v2.2》", "ActionProposal: Publish Spec Guide v2.2"),
      detail: t("Knowledge · 经管理员确认后更新工作区可检索快照", "Knowledge · Requires admin sign-off"),
      tag: t("待授权", "Authorize"),
    },
    {
      id: "inb-3",
      title: t("待确认：是否将灰度客户样本纳入周报统计？", "Confirm: Include canary cohort in report?"),
      detail: t("SkyBot · 执行前询问统计口径边界", "SkyBot · Clarifying scope before aggregation"),
      tag: t("待回答", "Answer"),
    },
  ];

  const pendingInboxCount = inboxItems.filter((item) => !resolvedInbox[item.id]).length;

  function triggerEgressTest(kind: "allow" | "block") {
    onUserInteract?.();
    const entry: AuditEntry =
      kind === "allow"
        ? {
            code: "[VAULT_PROXY]",
            target: "api.github.com/pulls/214",
            verdict: "injected outside sandbox (0 plaintext)",
            actor: "200 OK",
          }
        : {
            code: "[EGRESS_DENY]",
            target: "evil-exfil.example/dump",
            verdict: "blocked by allowedHosts",
            actor: "403 BLOCKED",
          };
    setExtraAudits((prev) => [entry, ...prev].slice(0, 4));
  }

  const sidebar = (
    <>
      <span className={styles.hcSidebarGroupLabel}>{t("安全与治理", "Security & Gates")}</span>
      <button
        type="button"
        className={styles.hcSidebarBtn}
        data-active={activeView === "connectors"}
        onClick={() => {
          onUserInteract?.();
          setManualView("connectors");
        }}
      >
        <Plug size={12} aria-hidden="true" />
        <span>{t("连接与授权", "Connectors")}</span>
      </button>
      <button
        type="button"
        className={styles.hcSidebarBtn}
        data-active={activeView === "sandbox"}
        onClick={() => {
          onUserInteract?.();
          setManualView("sandbox");
        }}
      >
        <ShieldAlert size={12} aria-hidden="true" />
        <span>{t("沙箱出站测试", "Egress & Vault")}</span>
      </button>
      <button
        type="button"
        className={styles.hcSidebarBtn}
        data-active={activeView === "inbox"}
        onClick={() => {
          onUserInteract?.();
          setManualView("inbox");
        }}
      >
        <Inbox size={12} aria-hidden="true" />
        <span>{t("InBox 待我处理", "InBox")} ({pendingInboxCount})</span>
      </button>
    </>
  );

  return (
    <HarnessConsoleShell
      activeModule="vault"
      t={t}
      onSelectFeature={onSelectFeature}
      onUserInteract={onUserInteract}
      sidebar={sidebar}
    >
      <div className={styles.hcPaneHeader}>
        <div className={styles.hcEmpTitleGroup}>
          <strong>
            {activeView === "connectors"
              ? t("连接与授权 · 零明文 Vault 托管", "Connectors · Zero-Plaintext Vault")
              : activeView === "sandbox"
                ? t("gVisor / E2B 沙箱出站与代理模拟", "Sandbox Egress Firewall & Vault Proxy")
                : t("InBox · 待人工决策与验收队列", "InBox · Human Decision Queue")}
          </strong>
          <StatusPill tone="green">0 Sandbox Secrets</StatusPill>
        </div>
        <span className={styles.hcMutedMeta}>trace_id: 7a9f3e...c31</span>
      </div>

      <div className={styles.hcWorkspaceBody}>
        {activeView === "connectors" && (
          <div className={styles.hcPanelSection}>
            <div className={styles.hcConnectorList}>
              <div className={styles.hcConnectorRow}>
                <div>
                  <strong>{t("企业统一 LLM Gateway", "Enterprise LLM Gateway")}</strong>
                  <small>Claude Sonnet 4 · AI-Gateway · Vault Key Proxy</small>
                </div>
                <StatusPill tone="green">● {t("已连接", "Connected")}</StatusPill>
              </div>
              <div className={styles.hcConnectorRow}>
                <div>
                  <strong>GitHub Enterprise</strong>
                  <small>github.internal.skymythos.ai · OAuth Scoped</small>
                </div>
                <StatusPill tone="green">● {t("已授权", "Authorized")}</StatusPill>
              </div>
              <div className={styles.hcConnectorRow}>
                <div>
                  <strong>{t("飞书 / Lark 企业连接", "Lark / Feishu Connector")}</strong>
                  <small>keepPerUserHistory=true · 1:1 Caller Identity</small>
                </div>
                <StatusPill tone="green">● {t("已授权", "Authorized")}</StatusPill>
              </div>
            </div>
            <div className={styles.boundaryBanner} data-visible="true">
              <KeyRound size={13} aria-hidden="true" />
              <span>
                {t(
                  "沙箱环境变量无任何 API Key：上游 Token 仅在出口代理 Vault Gateway 注入",
                  "Sandbox env holds zero secrets; tokens inject only inside Vault Gateway",
                )}
              </span>
            </div>
          </div>
        )}

        {activeView === "sandbox" && (
          <div className={styles.hcPanelSection}>
            <div className={styles.hcCardGridTwo}>
              <div className={styles.hcSubCard}>
                <div className={styles.hcSubCardTitle}>
                  <Cpu size={13} aria-hidden="true" />
                  <strong>{t("沙箱环境检查", "Sandbox Env Inspection")}</strong>
                </div>
                <div className={styles.secretCheckList}>
                  <div><code>ENV_API_KEY</code><span>none</span></div>
                  <div><code>~/.netrc</code><span>empty</span></div>
                  <div><code>fs_scope</code><span>/workspace</span></div>
                </div>
              </div>

              <div className={styles.hcSubCard}>
                <div className={styles.hcSubCardTitle}>
                  <ShieldAlert size={13} aria-hidden="true" />
                  <strong>{t("交互式出站探针", "Interactive Egress Probe")}</strong>
                </div>
                <div className={styles.hcEgressTestRow}>
                  <button
                    type="button"
                    className={styles.hcApproveBtn}
                    onClick={() => triggerEgressTest("allow")}
                  >
                    <Check size={12} aria-hidden="true" />
                    <span>{t("模拟请求 api.github.com", "Test api.github.com")}</span>
                  </button>
                  <button
                    type="button"
                    className={styles.hcRejectBtn}
                    onClick={() => triggerEgressTest("block")}
                  >
                    <ShieldAlert size={12} aria-hidden="true" />
                    <span>{t("模拟外泄 evil-exfil.example", "Test evil-exfil.example")}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className={styles.auditTable}>
              {allAudits.map((row, idx) => (
                <div key={`${row.code}-${row.target}-${idx}`} data-on="true">
                  <code>{row.code}</code>
                  <span>{row.target}</span>
                  <span>{row.verdict}</span>
                  <span>{row.actor}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeView === "inbox" && (
          <div className={styles.hcPanelSection}>
            <div className={styles.hcConnectorList}>
              {inboxItems.map((item) => {
                const done = Boolean(resolvedInbox[item.id]);
                return (
                  <div key={item.id} className={styles.hcInboxRow} data-done={done}>
                    <div>
                      <strong>{item.title}</strong>
                      <small>{item.detail}</small>
                    </div>
                    <button
                      type="button"
                      className={done ? styles.hcSecondaryBtn : styles.hcApproveBtn}
                      aria-pressed={done}
                      onClick={() => {
                        onUserInteract?.();
                        setResolvedInbox((prev) => ({ ...prev, [item.id]: !prev[item.id] }));
                      }}
                    >
                      <Check size={12} aria-hidden="true" />
                      <span>{done ? t("已签收", "Signed Off") : item.tag}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </HarnessConsoleShell>
  );
}

export function WhitepaperFeatureStage({
  featureId,
  phase,
  playNonce,
  locale,
  onSelectFeature,
  onSelectPhase,
  onUserInteract,
}: StageProps) {
  const t: T = (zh, en) => (locale === "zh" ? zh : en);

  return (
    <div key={`${featureId}-${playNonce}`} className={styles.stageViewport}>
      {featureId === "skybot" && (
        <SkyBotConsoleScene
          phase={phase}
          t={t}
          onSelectFeature={onSelectFeature}
          onSelectPhase={onSelectPhase}
          onUserInteract={onUserInteract}
        />
      )}
      {featureId === "employees" && (
        <EmployeesConsoleScene
          phase={phase}
          t={t}
          onSelectFeature={onSelectFeature}
          onSelectPhase={onSelectPhase}
          onUserInteract={onUserInteract}
        />
      )}
      {featureId === "flows" && (
        <TasksFlowsConsoleScene
          phase={phase}
          t={t}
          onSelectFeature={onSelectFeature}
          onSelectPhase={onSelectPhase}
          onUserInteract={onUserInteract}
        />
      )}
      {featureId === "autopilot" && (
        <AutopilotConsoleScene
          phase={phase}
          t={t}
          onSelectFeature={onSelectFeature}
          onSelectPhase={onSelectPhase}
          onUserInteract={onUserInteract}
        />
      )}
      {featureId === "knowledge" && (
        <KnowledgeConsoleScene
          phase={phase}
          t={t}
          onSelectFeature={onSelectFeature}
          onSelectPhase={onSelectPhase}
          onUserInteract={onUserInteract}
        />
      )}
      {featureId === "vault" && (
        <VaultInboxConsoleScene
          phase={phase}
          t={t}
          onSelectFeature={onSelectFeature}
          onSelectPhase={onSelectPhase}
          onUserInteract={onUserInteract}
        />
      )}
    </div>
  );
}
