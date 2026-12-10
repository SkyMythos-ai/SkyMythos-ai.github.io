"use client";

import type { ReactNode } from "react";
import {
  Activity,
  ArrowRight,
  Bot,
  Check,
  Clock3,
  Cpu,
  Database,
  FileCheck2,
  FileCode2,
  FileText,
  GitBranch,
  GitCommitHorizontal,
  KeyRound,
  Layers3,
  LockKeyhole,
  MessageSquare,
  Network,
  PackageCheck,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
  UserCheck,
  Users,
  Workflow,
} from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { WhitepaperFeatureId } from "./whitepaper-data";
import styles from "./whitepaper.module.css";

interface StageProps {
  featureId: WhitepaperFeatureId;
  phase: number;
  playNonce: number;
  locale: Locale;
}

type T = (zh: string, en: string) => string;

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

function SkyBotScene({ phase, t }: { phase: number; t: T }) {
  const tools = [
    {
      name: "knowledge.search",
      target: t("检索《2026 企业交付与准入规范》", "Search Delivery & Access Spec"),
      doneAt: 2,
    },
    {
      name: "policy.cross_check",
      target: t("比对权限与合规条款（3 项匹配）", "Cross-check permission rules (3 hits)"),
      doneAt: 2,
    },
    {
      name: "artifact.draft",
      target: t("生成带原文角标的项目交付草案", "Draft source-cited deliverable"),
      doneAt: 3,
    },
  ];

  return (
    <div className={styles.sceneGrid}>
      <div className={styles.sceneRowTwo}>
        <div
          className={styles.scenePanel}
          data-active={phase >= 0}
          data-focus={phase === 0}
        >
          <div className={styles.scenePanelHead}>
            <span className={styles.scenePanelTitle}>
              <LockKeyhole size={14} aria-hidden="true" />
              {t("TaskSpec 目标冻结", "Frozen TaskSpec")}
            </span>
            <StatusPill tone="blue">
              <Check size={11} aria-hidden="true" />
              {t("已锁定", "Locked")}
            </StatusPill>
          </div>
          <p className={styles.scenePanelMain}>
            {t(
              "目标：梳理新客户私有化交付检查清单与权限边界说明",
              "Goal: Assemble private rollout checklist & permission boundaries",
            )}
          </p>
          <div className={styles.sceneChipGroup}>
            <span className={styles.sceneCodeChip}>spec_v2</span>
            <span className={styles.sceneCodeChip}>
              {t("验收：人工签收后外发", "Gate: Owner sign-off")}
            </span>
          </div>
        </div>

        <div
          className={styles.scenePanel}
          data-active={phase >= 1}
          data-focus={phase === 1}
        >
          <div className={styles.scenePanelHead}>
            <span className={styles.scenePanelTitle}>
              <KeyRound size={14} aria-hidden="true" />
              {t("操作者授权上下文", "Caller-Scoped Context")}
            </span>
            <StatusPill tone={phase >= 1 ? "green" : "muted"}>
              {phase >= 1 ? t("已挂载", "Attached") : t("待挂载", "Pending")}
            </StatusPill>
          </div>
          <div className={styles.sceneListCompact}>
            <div className={styles.sceneMiniItem} data-on={phase >= 1}>
              <Database size={13} aria-hidden="true" />
              <span>{t("项目知识库 Release #14", "Project Knowledge Release #14")}</span>
            </div>
            <div className={styles.sceneMiniItem} data-on={phase >= 1}>
              <UserCheck size={13} aria-hidden="true" />
              <span>{t("当前操作者 OIDC 权限（不借用他人密钥）", "Caller OIDC scope (no shared secrets)")}</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.flowConnectorRow} aria-hidden="true">
        <svg viewBox="0 0 600 28" className={styles.flowSvg} preserveAspectRatio="none">
          <path d="M 150 0 L 150 14 L 300 14 L 300 28" className={styles.flowTrack} />
          <path d="M 450 0 L 450 14 L 300 14" className={styles.flowTrack} />
          <path
            d="M 150 0 L 150 14 L 300 14 L 300 28"
            className={styles.flowPulse}
            data-flowing={phase >= 1}
          />
          <path
            d="M 450 0 L 450 14 L 300 14"
            className={styles.flowPulse}
            data-flowing={phase >= 1}
          />
        </svg>
      </div>

      <div className={styles.sceneRowTwo}>
        <div
          className={styles.scenePanel}
          data-active={phase >= 2}
          data-focus={phase === 2}
        >
          <div className={styles.scenePanelHead}>
            <span className={styles.scenePanelTitle}>
              <Terminal size={14} aria-hidden="true" />
              {t("工具调用留痕", "Traced Tool Execution")}
            </span>
            <StatusPill tone={phase >= 2 ? "blue" : "muted"}>
              {phase === 2 ? t("执行中", "Running") : phase > 2 ? t("3/3 完成", "3/3 Done") : t("队列中", "Queued")}
            </StatusPill>
          </div>
          <div className={styles.traceRows}>
            {tools.map((item, idx) => {
              const done = phase >= item.doneAt;
              const running = phase === 2 && idx === 2;
              return (
                <div
                  key={item.name}
                  className={styles.traceRow}
                  data-state={done ? "done" : running ? "active" : "idle"}
                >
                  <span className={styles.traceDot}>
                    {done ? <Check size={11} aria-hidden="true" /> : <span>{idx + 1}</span>}
                  </span>
                  <code className={styles.traceCode}>{item.name}</code>
                  <span className={styles.traceDesc}>{item.target}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div
          className={styles.scenePanel}
          data-active={phase >= 3}
          data-focus={phase === 3}
        >
          <div className={styles.scenePanelHead}>
            <span className={styles.scenePanelTitle}>
              <FileCheck2 size={14} aria-hidden="true" />
              {t("交付产物与验收关口", "Deliverable & Sign-Off Gate")}
            </span>
            <StatusPill tone={phase >= 3 ? "amber" : "muted"}>
              <Clock3 size={11} aria-hidden="true" />
              {phase >= 3 ? t("等待负责人确认", "Awaiting Owner") : t("待生成", "Pending")}
            </StatusPill>
          </div>
          <div className={styles.deliverableBox} data-ready={phase >= 3}>
            <p className={styles.deliverableTitle}>
              {t("交付清单与边界说明_v1.md", "rollout-checklist-v1.md")}
            </p>
            <p className={styles.deliverableMeta}>
              {t("附带 3 条原文出处引用 · 未触发外部发送", "3 source citations attached · No external send")}
            </p>
            <div className={styles.boundaryBanner} data-visible={phase >= 3}>
              <ShieldCheck size={13} aria-hidden="true" />
              <span>{t("AI 完成整理 ≠ 业务已验收发布", "Execution complete ≠ Business accepted")}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function EmployeeScene({ phase, t }: { phase: number; t: T }) {
  return (
    <div className={styles.sceneGrid}>
      <div className={styles.sceneRowTwo}>
        <div className={styles.scenePanel} data-active={phase >= 0} data-focus={phase === 0}>
          <div className={styles.scenePanelHead}>
            <span className={styles.scenePanelTitle}>
              <Users size={14} aria-hidden="true" />
              {t("数字员工资产卡片", "AI Employee Profile")}
            </span>
            <StatusPill tone={phase >= 3 ? "green" : "blue"}>
              {phase >= 3 ? "v1.3" : "v1.2"}
            </StatusPill>
          </div>
          <p className={styles.scenePanelMain}>
            {t("售前方案评审助手 · 企业级配置", "Presales Spec Reviewer · Enterprise")}
          </p>
          <div className={styles.sceneChipGroup}>
            <span className={styles.sceneCodeChip}>{t("角色职责 SOP", "Role Charter")}</span>
            <span className={styles.sceneCodeChip}>{t("核准白皮书库", "Approved Knowledge")}</span>
            <span className={styles.sceneCodeChip}>{t("只读工具 ACL", "Read-Only ACL")}</span>
          </div>
        </div>

        <div className={styles.scenePanel} data-active={phase >= 1} data-focus={phase === 1}>
          <div className={styles.scenePanelHead}>
            <span className={styles.scenePanelTitle}>
              <Activity size={14} aria-hidden="true" />
              {t("真实任务轨迹提炼", "Trace Distillation")}
            </span>
            <StatusPill tone={phase >= 1 ? "blue" : "muted"}>
              {phase >= 1 ? "Trace #T-408" : t("等待轨迹", "Waiting")}
            </StatusPill>
          </div>
          <div className={styles.sceneListCompact}>
            <div className={styles.sceneMiniItem} data-on={phase >= 1}>
              <Search size={13} aria-hidden="true" />
              <span>{t("提取有效规则：未覆盖条款必须标为“偏离/待研发确认”", "Extracted rule: mark uncovered specs as Deviation")}</span>
            </div>
            <div className={styles.sceneMiniItem} data-on={phase >= 1}>
              <FileText size={13} aria-hidden="true" />
              <span>{t("关联本次运行证据链与适用前提条件", "Linked source task run & applicability scope")}</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.flowConnectorRow} aria-hidden="true">
        <svg viewBox="0 0 600 28" className={styles.flowSvg} preserveAspectRatio="none">
          <path d="M 300 0 L 300 28" className={styles.flowTrack} />
          <path d="M 300 0 L 300 28" className={styles.flowPulse} data-flowing={phase >= 2} />
        </svg>
      </div>

      <div className={styles.sceneRowTwo}>
        <div className={styles.scenePanel} data-active={phase >= 2} data-focus={phase === 2}>
          <div className={styles.scenePanelHead}>
            <span className={styles.scenePanelTitle}>
              <Sparkles size={14} aria-hidden="true" />
              {t("待人工审核改进提案", "Human-Reviewed Proposal")}
            </span>
            <StatusPill tone={phase >= 3 ? "green" : phase === 2 ? "amber" : "muted"}>
              {phase >= 3 ? t("已核准", "Approved") : phase === 2 ? t("待审阅", "Pending Review") : t("未生成", "Idle")}
            </StatusPill>
          </div>
          <div className={styles.diffCard} data-on={phase >= 2}>
            <div className={styles.diffLineAdd}>
              <span>+</span>
              <span>
                {t(
                  "skill/rfp-check: 引用白皮书版本须锁定 Release Hash",
                  "skill/rfp-check: Pin citation to immutable Release Hash",
                )}
              </span>
            </div>
            <div className={styles.boundaryBanner} data-visible={phase >= 2}>
              <ShieldCheck size={13} aria-hidden="true" />
              <span>{t("仅更新技能/口径版本 · 不修改底层模型权重", "Updates skill/SOP version only · No LLM weight training")}</span>
            </div>
          </div>
        </div>

        <div className={styles.scenePanel} data-active={phase >= 3} data-focus={phase === 3}>
          <div className={styles.scenePanelHead}>
            <span className={styles.scenePanelTitle}>
              <PackageCheck size={14} aria-hidden="true" />
              {t("版本升级与跨端导出", "Release & Bundle Export")}
            </span>
            <StatusPill tone={phase >= 3 ? "green" : "muted"}>skybot.bundle/v1</StatusPill>
          </div>
          <div className={styles.deliverableBox} data-ready={phase >= 3}>
            <p className={styles.deliverableTitle}>
              {t("v1.2 → v1.3 已发布至团队目录", "v1.2 → v1.3 published to workspace catalog")}
            </p>
            <p className={styles.deliverableMeta}>
              <code>skybot employee export presales-reviewer</code> ·{" "}
              {t("0 明文密钥，可直接导入 Harness", "0 plaintext secrets, portable to Harness")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function FlowsScene({ phase, t }: { phase: number; t: T }) {
  const nodes = [
    { key: "understand", label: "Understand", desc: t("拆解约束", "Spec"), activeAt: 1, doneAt: 2 },
    { key: "code", label: "Code", desc: t("沙箱实现", "Patch"), activeAt: 1, doneAt: 2 },
    { key: "review", label: "Review", desc: t("自动复核", "Audit"), activeAt: 2, doneAt: 3 },
    { key: "deliver", label: "Deliver", desc: t("产物交接", "Bundle"), activeAt: 3, doneAt: 3 },
  ];

  const gates = [
    { name: "eslint / lint", detail: t("0 errors · 0 warnings", "0 errors · 0 warnings") },
    { name: "tsc --noEmit", detail: t("Strict TS passed", "Strict TS passed") },
    { name: "unit_gate", detail: t("18 / 18 specs passed", "18 / 18 specs passed") },
  ];

  return (
    <div className={styles.sceneGrid}>
      <div className={styles.scenePanel} data-active={phase >= 0} data-focus={phase === 0}>
        <div className={styles.scenePanelHead}>
          <span className={styles.scenePanelTitle}>
            <GitCommitHorizontal size={14} aria-hidden="true" />
            {t("TaskSpec 冻结与 DAG WorkNode 推进", "Frozen TaskSpec & Stage DAG")}
          </span>
          <div className={styles.sceneChipGroup}>
            <span className={styles.sceneCodeChip}>commit: 9f4c2a1</span>
            <span className={styles.sceneCodeChip}>CapabilityLock</span>
          </div>
        </div>
        <div className={styles.dagTrack}>
          {nodes.map((node, index) => {
            const done = phase >= node.doneAt;
            const current = phase >= node.activeAt && !done;
            return (
              <div key={node.key} className={styles.dagItem}>
                <div
                  className={styles.dagNode}
                  data-state={done ? "done" : current ? "active" : "idle"}
                >
                  <div className={styles.dagNodeTop}>
                    <span>{node.label}</span>
                    {done && <Check size={12} aria-hidden="true" />}
                  </div>
                  <small>{node.desc}</small>
                </div>
                {index < nodes.length - 1 && (
                  <div className={styles.dagArrow} data-lit={phase >= node.activeAt}>
                    <ArrowRight size={14} aria-hidden="true" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className={styles.sceneRowTwo}>
        <div className={styles.scenePanel} data-active={phase >= 2} data-focus={phase === 2}>
          <div className={styles.scenePanelHead}>
            <span className={styles.scenePanelTitle}>
              <ShieldCheck size={14} aria-hidden="true" />
              {t("沙箱确定性 Unit Gate", "Sandbox Unit Gates")}
            </span>
            <StatusPill tone={phase >= 2 ? "green" : "muted"}>
              {phase >= 2 ? t("全部通过", "Passed") : t("待执行", "Pending")}
            </StatusPill>
          </div>
          <div className={styles.traceRows}>
            {gates.map((gate) => (
              <div
                key={gate.name}
                className={styles.traceRow}
                data-state={phase >= 2 ? "done" : "idle"}
              >
                <span className={styles.traceDot}>
                  <Check size={11} aria-hidden="true" />
                </span>
                <code className={styles.traceCode}>{gate.name}</code>
                <span className={styles.traceDesc}>{gate.detail}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.scenePanel} data-active={phase >= 3} data-focus={phase === 3}>
          <div className={styles.scenePanelHead}>
            <span className={styles.scenePanelTitle}>
              <FileCode2 size={14} aria-hidden="true" />
              {t("artifacts.json 与合入边界", "artifacts.json & Merge Boundary")}
            </span>
            <StatusPill tone={phase >= 3 ? "blue" : "muted"}>PR #214 Draft</StatusPill>
          </div>
          <div className={styles.deliverableBox} data-ready={phase >= 3}>
            <p className={styles.deliverableTitle}>
              +3 files · +142 / -28 lines · artifacts.json
            </p>
            <p className={styles.deliverableMeta}>
              {t("保留完整 Patch Diff 与测试日志，交由团队 PR 评审", "Patch diff & gate logs ready for team PR review")}
            </p>
            <div className={styles.boundaryBanner} data-visible={phase >= 3}>
              <GitBranch size={13} aria-hidden="true" />
              <span>{t("检查通过 ≠ 已合并代码或生产发布", "Checks passed ≠ merged or deployed")}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AutopilotScene({ phase, t }: { phase: number; t: T }) {
  const channels = ["Feishu / Lark", "Slack", "DingTalk", "OpenAPI"];
  return (
    <div className={styles.sceneGrid}>
      <div className={styles.sceneRowTwo}>
        <div className={styles.scenePanel} data-active={phase >= 0} data-focus={phase === 0}>
          <div className={styles.scenePanelHead}>
            <span className={styles.scenePanelTitle}>
              <MessageSquare size={14} aria-hidden="true" />
              {t("多通道接入 → DomainSession", "Multi-Channel → DomainSession")}
            </span>
            <StatusPill tone="blue">caller: chen_ops</StatusPill>
          </div>
          <div className={styles.sceneChipGroup}>
            {channels.map((ch, idx) => (
              <span
                key={ch}
                className={styles.sceneCodeChip}
                data-highlighted={idx === 0 && phase >= 0}
              >
                {ch}
              </span>
            ))}
          </div>
          <p className={styles.sceneSubNote}>
            {t("keepPerUserHistory=true · 不同调用方历史严格隔离", "keepPerUserHistory=true · Isolated per caller")}
          </p>
        </div>

        <div className={styles.scenePanel} data-active={phase >= 1} data-focus={phase === 1}>
          <div className={styles.scenePanelHead}>
            <span className={styles.scenePanelTitle}>
              <Workflow size={14} aria-hidden="true" />
              {t("有状态会话热/冷唤醒", "Warm / Cold Session Resume")}
            </span>
            <StatusPill tone={phase >= 1 ? "green" : "muted"}>
              {phase >= 1 ? "active" : "idle_cold"}
            </StatusPill>
          </div>
          <div className={styles.stateMeter}>
            <span className={styles.stateStep} data-on={phase >= 0}>idle_cold</span>
            <ArrowRight size={12} aria-hidden="true" />
            <span className={styles.stateStep} data-on={phase >= 1}>waking</span>
            <ArrowRight size={12} aria-hidden="true" />
            <span className={styles.stateStep} data-on={phase >= 1}>active (RunJournal v2)</span>
          </div>
        </div>
      </div>

      <div className={styles.sceneRowTwo}>
        <div className={styles.scenePanel} data-active={phase >= 2} data-focus={phase === 2}>
          <div className={styles.scenePanelHead}>
            <span className={styles.scenePanelTitle}>
              <LockKeyhole size={14} aria-hidden="true" />
              {t("MCP 工具策略审批门禁", "MCP Allow / Ask Gate")}
            </span>
            <StatusPill tone={phase === 2 ? "amber" : phase >= 3 ? "green" : "muted"}>
              {phase === 2 ? t("挂起等待放行", "Paused: MCP Ask") : phase >= 3 ? t("人工已放行", "Approved") : t("待调用", "Ready")}
            </StatusPill>
          </div>
          <div className={styles.traceRows}>
            <div className={styles.traceRow} data-state={phase >= 2 ? "done" : "idle"}>
              <span className={styles.traceDot}><Check size={11} aria-hidden="true" /></span>
              <code className={styles.traceCode}>logs.query</code>
              <span className={styles.traceDesc}>ALLOW · {t("只读日志自动执行", "Read-only auto-allowed")}</span>
            </div>
            <div
              className={styles.traceRow}
              data-state={phase >= 3 ? "done" : phase === 2 ? "warn" : "idle"}
            >
              <span className={styles.traceDot}>
                {phase >= 3 ? <Check size={11} aria-hidden="true" /> : <Clock3 size={11} aria-hidden="true" />}
              </span>
              <code className={styles.traceCode}>ticket.escalate</code>
              <span className={styles.traceDesc}>
                {phase >= 3
                  ? t("ASK → 负责人签章放行", "ASK → Signed owner approval")
                  : t("ASK · 未放行前禁止外写", "ASK · Blocked pending sign-off")}
              </span>
            </div>
          </div>
        </div>

        <div className={styles.scenePanel} data-active={phase >= 3} data-focus={phase === 3}>
          <div className={styles.scenePanelHead}>
            <span className={styles.scenePanelTitle}>
              <Activity size={14} aria-hidden="true" />
              {t("OTel Trace 与用量看板", "OTel Trace & Usage Ledger")}
            </span>
            <StatusPill tone={phase >= 3 ? "blue" : "muted"}>4,120 tokens</StatusPill>
          </div>
          <div className={styles.waterfall} data-on={phase >= 3}>
            <div className={styles.waterfallRow}>
              <span>session.resume</span>
              <div className={styles.waterfallBar}><i style={{ width: "34%" }} /></div>
              <span>210ms</span>
            </div>
            <div className={styles.waterfallRow}>
              <span>mcp.logs.query</span>
              <div className={styles.waterfallBar}><i style={{ width: "52%", marginLeft: "18%" }} /></div>
              <span>640ms</span>
            </div>
            <div className={styles.waterfallRow}>
              <span>mcp.ask.resume</span>
              <div className={styles.waterfallBar}><i style={{ width: "44%", marginLeft: "50%" }} /></div>
              <span>990ms</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function KnowledgeScene({ phase, t }: { phase: number; t: T }) {
  return (
    <div className={styles.sceneGrid}>
      <div className={styles.sceneRowTwo}>
        <div className={styles.scenePanel} data-active={phase >= 0} data-focus={phase === 0}>
          <div className={styles.scenePanelHead}>
            <span className={styles.scenePanelTitle}>
              <Database size={14} aria-hidden="true" />
              {t("不可变发布集 Release Set", "Immutable Release Set")}
            </span>
            <StatusPill tone="blue">#RS-2026.12</StatusPill>
          </div>
          <div className={styles.sceneListCompact}>
            <div className={styles.sceneMiniItem} data-on={phase >= 0}>
              <FileText size={13} aria-hidden="true" />
              <span>{t("飞书 Docx：《安全与外发边界手册 v4》", "Lark Docx: Security & Egress Guide v4")}</span>
            </div>
            <div className={styles.sceneMiniItem} data-on={phase >= 0}>
              <Layers3 size={13} aria-hidden="true" />
              <span>{t("权限域：仅限企业合规组与授权项目检索", "ACL: Compliance & Scoped Projects only")}</span>
            </div>
          </div>
        </div>

        <div className={styles.scenePanel} data-active={phase >= 1} data-focus={phase === 1}>
          <div className={styles.scenePanelHead}>
            <span className={styles.scenePanelTitle}>
              <Network size={14} aria-hidden="true" />
              {t("LightRAG 图谱 + 向量双模召回", "LightRAG Graph + Vector Recall")}
            </span>
            <StatusPill tone={phase >= 1 ? "green" : "muted"}>
              {phase >= 1 ? t("双路命中", "Dual Match") : t("待检索", "Idle")}
            </StatusPill>
          </div>
          <div className={styles.ragPills}>
            <span className={styles.ragNode} data-on={phase >= 1}>{t("实体：Vault Gateway", "Entity: Vault Gateway")}</span>
            <span className={styles.ragLink} data-on={phase >= 1}>→</span>
            <span className={styles.ragNode} data-on={phase >= 1}>{t("约束：allowedHosts", "Rule: allowedHosts")}</span>
            <span className={styles.ragLink} data-on={phase >= 1}>+</span>
            <span className={styles.ragNode} data-on={phase >= 1}>{t("切片：§3.2 出站清单", "Chunk: §3.2 Egress")}</span>
          </div>
        </div>
      </div>

      <div className={styles.sceneRowTwo}>
        <div className={styles.scenePanel} data-active={phase >= 2} data-focus={phase === 2}>
          <div className={styles.scenePanelHead}>
            <span className={styles.scenePanelTitle}>
              <Bot size={14} aria-hidden="true" />
              {t("带编号角标结论", "Cited Synthesis")}
            </span>
            <StatusPill tone={phase >= 2 ? "blue" : "muted"}>2 Citations</StatusPill>
          </div>
          <p className={styles.citedParagraph} data-on={phase >= 2}>
            {t("私有部署控制面位于企业内网", "Private deployment keeps the control plane in your VPC")}{" "}
            <span className={styles.citeBadge} data-lit={phase >= 3}>[1]</span>
            {t("，但接入外部模型网关或三方连接器时须在", ", while external gateways and connectors require")}{" "}
            <code className={styles.inlineCode}>allowedHosts</code>{" "}
            {t("逐项登记核定。", "allowlisting per egress path.")}{" "}
            <span className={styles.citeBadge} data-lit={phase >= 3}>[2]</span>
          </p>
        </div>

        <div className={styles.scenePanel} data-active={phase >= 3} data-focus={phase === 3}>
          <div className={styles.scenePanelHead}>
            <span className={styles.scenePanelTitle}>
              <FileCheck2 size={14} aria-hidden="true" />
              {t("同源原文并排核对", "Source Passage Verification")}
            </span>
            <StatusPill tone={phase >= 3 ? "green" : "muted"}>
              {phase >= 3 ? t("原文已对齐", "Verified") : t("待展开", "Collapsed")}
            </StatusPill>
          </div>
          <div className={styles.sourceQuoteBox} data-on={phase >= 3}>
            <div className={styles.sourceQuoteHead}>
              <span>[1][2] {t("安全与外发边界手册 v4 · §3.2", "Security & Egress Guide v4 · §3.2")}</span>
              <code>sha256:4b8e…a19</code>
            </div>
            <p>
              {t(
                "“私有部署不等同于零数据出境；所有外部 LLM Gateway 与连接器出站域名均须由管理员列入 allowedHosts 并留存审计。”",
                "\"Private deployment is not zero egress by default; every external LLM Gateway and connector host must be explicitly allowlisted.\"",
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function VaultScene({ phase, t }: { phase: number; t: T }) {
  return (
    <div className={styles.sceneGrid}>
      <div className={styles.sceneRowThree}>
        <div className={styles.scenePanel} data-active={phase >= 0} data-focus={phase === 0}>
          <div className={styles.scenePanelHead}>
            <span className={styles.scenePanelTitle}>
              <Cpu size={14} aria-hidden="true" />
              {t("gVisor / E2B 隔离沙箱", "gVisor / E2B Sandbox")}
            </span>
            <StatusPill tone="green">0 Secrets</StatusPill>
          </div>
          <div className={styles.secretCheckList}>
            <div><code>ENV_API_KEY</code><span>none</span></div>
            <div><code>~/.netrc</code><span>empty</span></div>
            <div><code>fs_scope</code><span>/workspace</span></div>
          </div>
        </div>

        <div className={styles.scenePanel} data-active={phase >= 1} data-focus={phase === 1}>
          <div className={styles.scenePanelHead}>
            <span className={styles.scenePanelTitle}>
              <ShieldAlert size={14} aria-hidden="true" />
              {t("allowedHosts 出站校验", "allowedHosts Firewall")}
            </span>
            <StatusPill tone={phase >= 1 ? "blue" : "muted"}>Egress Policy</StatusPill>
          </div>
          <div className={styles.firewallRows}>
            <div className={styles.firewallRow} data-verdict="blocked" data-on={phase >= 1}>
              <code>evil-exfil.example</code>
              <span>BLOCKED</span>
            </div>
            <div className={styles.firewallRow} data-verdict="allowed" data-on={phase >= 1}>
              <code>api.github.com</code>
              <span>ALLOWED</span>
            </div>
          </div>
        </div>

        <div className={styles.scenePanel} data-active={phase >= 2} data-focus={phase === 2}>
          <div className={styles.scenePanelHead}>
            <span className={styles.scenePanelTitle}>
              <KeyRound size={14} aria-hidden="true" />
              {t("Vault Gateway 代理注入", "Vault Proxied Auth")}
            </span>
            <StatusPill tone={phase >= 2 ? "green" : "muted"}>
              {phase >= 2 ? t("出口代签", "Injected") : t("待代理", "Standby")}
            </StatusPill>
          </div>
          <p className={styles.scenePanelMain}>
            {t(
              "控制面在沙箱之外注入上游凭据，沙箱内存与提示词全程不可见明文。",
              "Control plane injects upstream tokens outside the sandbox; raw secrets stay invisible.",
            )}
          </p>
          <div className={styles.sceneChipGroup}>
            <span className={styles.sceneCodeChip}>OpenAPI Key Scoped</span>
          </div>
        </div>
      </div>

      <div className={styles.scenePanel} data-active={phase >= 3} data-focus={phase === 3}>
        <div className={styles.scenePanelHead}>
          <span className={styles.scenePanelTitle}>
            <Activity size={14} aria-hidden="true" />
            {t("不可篡改审计与 Trace 记录", "Immutable Audit & Trace Ledger")}
          </span>
          <StatusPill tone={phase >= 3 ? "green" : "muted"}>
            {phase >= 3 ? "trace_id: 7a9f3e...c31" : t("等待落盘", "Pending")}
          </StatusPill>
        </div>
        <div className={styles.auditTable}>
          <div data-on={phase >= 3}>
            <code>[EGRESS_DENY]</code>
            <span>evil-exfil.example</span>
            <span>policy: not_in_allowedHosts</span>
            <span>actor: task_runner_09</span>
          </div>
          <div data-on={phase >= 3}>
            <code>[VAULT_PROXY]</code>
            <span>api.github.com/repos/...</span>
            <span>secret: gh_app_token (redacted)</span>
            <span>status: 200 OK</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function WhitepaperFeatureStage({
  featureId,
  phase,
  playNonce,
  locale,
}: StageProps) {
  const t: T = (zh, en) => (locale === "zh" ? zh : en);

  return (
    <div key={`${featureId}-${playNonce}`} className={styles.stageViewport}>
      {featureId === "skybot" && <SkyBotScene phase={phase} t={t} />}
      {featureId === "employees" && <EmployeeScene phase={phase} t={t} />}
      {featureId === "flows" && <FlowsScene phase={phase} t={t} />}
      {featureId === "autopilot" && <AutopilotScene phase={phase} t={t} />}
      {featureId === "knowledge" && <KnowledgeScene phase={phase} t={t} />}
      {featureId === "vault" && <VaultScene phase={phase} t={t} />}
    </div>
  );
}
