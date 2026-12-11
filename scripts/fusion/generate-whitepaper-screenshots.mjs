#!/usr/bin/env node
/**
 * Generate 6 ZH + 6 EN high-DPI (1440x900 @2x) screenshots faithful to the actual
 * https://harness.dev.skymythos.ai Web Console UI, populated with cohesive enterprise demo data
 * for the static HTML-PDF Enterprise Whitepaper.
 */
import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, "../..");
const outRoot = path.join(repoRoot, "public/sites/fusion/whitepaper");

const { chromium } = await import(
  process.env.PLAYWRIGHT_MODULE || "/Users/chuntao.liao/lemo-opuscar/node_modules/playwright-core/index.mjs"
);

const LOGO_SVG = `<svg width="20" height="24" viewBox="0 0 256 306" aria-hidden="true"><path fill="#2563eb" d="M202 1Q211 -3 211 8V56Q211 61 206 64L60 128L104 148Q108 150 108 154V197Q108 204 101 201L5 158Q0 156 0 150V99Q0 93 7 90ZM165 106L249 147Q255 149 255 156V207Q255 212 249 215L46 304Q35 309 35 297V250Q35 244 42 241L202 175L161 156Q157 155 157 150V110Q157 102 165 106Z"/></svg>`;

const BASE_CSS = `
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    width: 1440px;
    height: 900px;
    overflow: hidden;
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Noto Sans SC", "Segoe UI", sans-serif;
    background: #ffffff;
    color: #111827;
    -webkit-font-smoothing: antialiased;
  }
  .shell {
    display: grid;
    grid-template-columns: 178px 206px minmax(0, 1fr) 316px;
    width: 1440px;
    height: 900px;
  }
  .shell-no-sub {
    grid-template-columns: 178px minmax(0, 1fr) 326px;
  }
  .rail {
    background: #fafafa;
    border-right: 1px solid #eceef2;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 14px 10px 12px;
  }
  .brand-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 2px 6px 12px;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14.5px;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: #111827;
  }
  .ws-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 6px 8px;
    margin-bottom: 10px;
    border-radius: 7px;
    font-size: 12.5px;
    font-weight: 600;
    color: #1f2937;
    background: #f3f4f6;
  }
  .ws-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .nav-group-label {
    margin: 14px 8px 6px;
    font-size: 11px;
    font-weight: 600;
    color: #9ca3af;
  }
  .nav-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 7px 9px;
    border-radius: 7px;
    font-size: 12.5px;
    font-weight: 500;
    color: #4b5563;
    margin-bottom: 2px;
  }
  .nav-item.active {
    background: #eef2ff;
    color: #111827;
    font-weight: 600;
  }
  .nav-left {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .nav-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #9ca3af;
  }
  .nav-item.active .nav-dot { background: #111827; }
  .health-tag {
    font-size: 11px;
    font-weight: 600;
    color: #16a34a;
  }
  .count-pill {
    font-size: 10.5px;
    font-weight: 600;
    padding: 1px 6px;
    border-radius: 999px;
    background: #dbeafe;
    color: #1d4ed8;
  }
  .rail-footer {
    border-top: 1px solid #eceef2;
    padding-top: 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12px;
    font-weight: 600;
    color: #111827;
  }
  .avatar {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: #111827;
    color: #ffffff;
    font-size: 11px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin-right: 7px;
  }
  .subrail {
    background: #ffffff;
    border-right: 1px solid #eceef2;
    padding: 14px 12px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .sub-head strong {
    display: block;
    font-size: 13.5px;
    font-weight: 600;
    color: #111827;
  }
  .sub-head small {
    display: block;
    margin-top: 2px;
    font-size: 11.5px;
    color: #6b7280;
  }
  .seg {
    display: grid;
    grid-template-columns: 1fr 1fr;
    padding: 3px;
    border-radius: 8px;
    background: #f3f4f6;
    gap: 2px;
  }
  .seg span {
    text-align: center;
    padding: 5px 6px;
    font-size: 12px;
    font-weight: 500;
    color: #6b7280;
    border-radius: 6px;
  }
  .seg span.active {
    background: #ffffff;
    color: #2563eb;
    font-weight: 600;
    box-shadow: 0 1px 2px rgba(0,0,0,0.06);
  }
  .btn-outline-full {
    border: 1px solid #e5e7eb;
    border-radius: 7px;
    padding: 6px 10px;
    font-size: 12px;
    font-weight: 500;
    color: #111827;
    background: #ffffff;
  }
  .sub-label {
    margin-top: 6px;
    font-size: 11px;
    font-weight: 600;
    color: #9ca3af;
  }
  .sub-item {
    padding: 7px 9px;
    border-radius: 7px;
    font-size: 12.5px;
    color: #4b5563;
  }
  .sub-item.active {
    background: #eef2ff;
    color: #2563eb;
    font-weight: 600;
  }
  .sub-item small {
    display: block;
    margin-top: 2px;
    font-size: 11px;
    color: #6b7280;
    font-weight: 400;
  }
  .main {
    background: #ffffff;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-width: 0;
  }
  .main-topbar {
    height: 54px;
    padding: 0 20px;
    border-bottom: 1px solid #eceef2;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .main-title-group {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }
  .main-title-row {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .main-title-row strong {
    font-size: 14px;
    font-weight: 600;
    color: #111827;
  }
  .main-subline {
    font-size: 11.5px;
    color: #6b7280;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 2px 8px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 600;
  }
  .pill.green { background: #ecfdf5; color: #15803d; }
  .pill.blue { background: #eff6ff; color: #1d4ed8; }
  .pill.amber { background: #fef3c7; color: #b45309; }
  .pill.red { background: #fee2e2; color: #b91c1c; }
  .pill.gray { background: #f3f4f6; color: #4b5563; }
  .topbar-actions {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .chip-btn {
    border: 1px solid #e5e7eb;
    background: #ffffff;
    border-radius: 7px;
    padding: 5px 10px;
    font-size: 12px;
    font-weight: 500;
    color: #374151;
  }
  .primary-btn {
    border: 0;
    background: #2563eb;
    color: #ffffff;
    border-radius: 7px;
    padding: 5px 12px;
    font-size: 12px;
    font-weight: 600;
  }
  .danger-btn {
    border: 0;
    background: #dc2626;
    color: #ffffff;
    border-radius: 7px;
    padding: 5px 12px;
    font-size: 12px;
    font-weight: 600;
  }
  .main-substrip {
    height: 38px;
    padding: 0 20px;
    border-bottom: 1px solid #f1f5f9;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12px;
    color: #4b5563;
  }
  .main-body {
    flex: 1;
    padding: 20px 26px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    overflow: hidden;
  }
  .user-bubble-wrap {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 5px;
  }
  .msg-meta {
    font-size: 11px;
    color: #9ca3af;
  }
  .user-bubble {
    max-width: 78%;
    padding: 12px 15px;
    border-radius: 12px;
    background: #e9eefb;
    color: #1e293b;
    font-size: 13px;
    line-height: 1.65;
  }
  .activity-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 6px 2px;
    border-bottom: 1px solid #f1f5f9;
    font-size: 12px;
    color: #6b7280;
  }
  .activity-link {
    color: #2563eb;
    font-weight: 500;
  }
  .bot-row {
    display: flex;
    align-items: flex-start;
    gap: 10px;
  }
  .bot-icon {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: #111827;
    color: #ffffff;
    font-size: 11px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    margin-top: 2px;
  }
  .bot-content {
    flex: 1;
    font-size: 13px;
    line-height: 1.68;
    color: #1f2937;
  }
  .bot-content ol {
    margin: 8px 0 0;
    padding-left: 18px;
  }
  .bot-content li { margin-bottom: 5px; }
  .cite-tag {
    display: inline-block;
    padding: 0 5px;
    border-radius: 4px;
    background: #eff6ff;
    color: #2563eb;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 11px;
    font-weight: 600;
  }
  .composer-wrap {
    padding: 0 26px 16px;
  }
  .composer {
    border: 1px solid #d1d5db;
    border-radius: 12px;
    padding: 12px 14px 10px;
    background: #ffffff;
    box-shadow: 0 2px 10px rgba(15,23,42,0.03);
  }
  .composer-placeholder {
    font-size: 13px;
    color: #9ca3af;
    margin-bottom: 18px;
  }
  .composer-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12px;
    color: #4b5563;
  }
  .composer-left {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .composer-right {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .send-circle {
    width: 26px;
    height: 26px;
    border-radius: 7px;
    background: #e5e7eb;
    color: #374151;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
  }
  .inspector {
    background: #fcfcfd;
    border-left: 1px solid #eceef2;
    padding: 14px 14px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .insp-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 13px;
    font-weight: 600;
    color: #111827;
  }
  .insp-card {
    border: 1px solid #e5e7eb;
    border-radius: 10px;
    background: #ffffff;
    padding: 12px;
  }
  .insp-card-title {
    font-size: 11.5px;
    font-weight: 600;
    color: #6b7280;
    margin-bottom: 6px;
  }
  .dag-box {
    margin-top: 8px;
    padding: 14px 10px;
    border-radius: 8px;
    border: 1px solid #f1f5f9;
    background-image: radial-gradient(#e5e7eb 1px, transparent 1px);
    background-size: 10px 10px;
    display: flex;
    flex-direction: column;
    gap: 7px;
    align-items: center;
  }
  .dag-node-pill {
    width: 88%;
    padding: 7px 10px;
    border-radius: 8px;
    background: #18181b;
    color: #ffffff;
    font-size: 11.5px;
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .detail-kv {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    padding: 5px 0;
    border-bottom: 1px solid #f1f5f9;
  }
  .detail-kv:last-child { border-bottom: 0; }
  .detail-kv span { color: #6b7280; }
  .detail-kv code {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 11.5px;
    color: #111827;
  }
  .table-card {
    border: 1px solid #e5e7eb;
    border-radius: 9px;
    overflow: hidden;
  }
  .data-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 12px;
    text-align: left;
  }
  .data-table th {
    padding: 9px 12px;
    background: #f9fafb;
    border-bottom: 1px solid #e5e7eb;
    font-weight: 600;
    color: #4b5563;
  }
  .data-table td {
    padding: 10px 12px;
    border-bottom: 1px solid #f1f5f9;
    vertical-align: middle;
  }
  .data-table tr:last-child td { border-bottom: 0; }
  .approval-panel {
    border: 1px solid #fcd34d;
    background: #fffbeb;
    border-radius: 10px;
    padding: 14px 16px;
  }
  .wizard-strip {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    border: 1px solid #e5e7eb;
    border-radius: 9px;
    overflow: hidden;
    background: #f9fafb;
  }
  .wizard-step {
    padding: 9px 10px;
    border-right: 1px solid #e5e7eb;
    font-size: 12px;
  }
  .wizard-step:last-child { border-right: 0; }
  .wizard-step.active {
    background: #ffffff;
    border-bottom: 2px solid #2563eb;
  }
  .code-box {
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    background: #f8fafc;
    padding: 11px 13px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 11.5px;
    line-height: 1.55;
    color: #0f172a;
  }
  .waterfall-row {
    display: grid;
    grid-template-columns: 118px 1fr 48px;
    align-items: center;
    gap: 8px;
    font-size: 11.5px;
    margin-bottom: 7px;
  }
  .wf-bar-track {
    height: 7px;
    border-radius: 999px;
    background: #f1f5f9;
    overflow: hidden;
  }
  .wf-bar-fill {
    height: 100%;
    border-radius: 999px;
    background: #2563eb;
  }
`;

function renderRail({ locale, active }) {
  const zh = locale === "zh";
  const t = (z, e) => (zh ? z : e);
  const items = [
    { key: "inbox", label: t("收件箱", "Inbox"), badge: "3" },
    { key: "skybot", label: "SkyBot" },
    { key: "employees", label: t("数字员工", "Employees") },
    { key: "autopilot", label: t("托管代理", "Autopilot") },
    { key: "automations", label: t("自动化", "Automations") },
    { key: "knowledge", label: t("知识库", "Knowledge") },
    { key: "marketplace", label: "Marketplace" },
  ];
  const envs = [
    { key: "dev", label: t("云电脑", "Cloud Machine"), right: t("● 健康", "● Healthy") },
    { key: "hosted", label: t("托管环境", "Environments") },
    { key: "connectors", label: t("连接器", "Connectors") },
  ];
  const admin = [
    { key: "obs", label: t("观测", "Observability") },
    { key: "team", label: t("团队", "Team") },
    { key: "platform", label: t("平台", "Platform") },
  ];

  return `
    <aside class="rail">
      <div>
        <div class="brand-row">
          <div class="brand">${LOGO_SVG}<span>SkyMythos.ai</span></div>
          <span style="color:#9ca3af;font-size:12px;">◧</span>
        </div>
        <div class="ws-row">
          <span class="ws-badge"><strong>${zh ? "默" : "W"}</strong> ${t("产品与研发空间", "Product & Eng")}</span>
          <span style="color:#9ca3af;">⌄</span>
        </div>
        ${items
          .map(
            (i) => `
          <div class="nav-item ${active === i.key ? "active" : ""}">
            <span class="nav-left"><span class="nav-dot"></span><span>${i.label}</span></span>
            ${i.badge ? `<span class="count-pill">${i.badge}</span>` : ""}
          </div>`,
          )
          .join("")}
        <div class="nav-group-label">${t("环境", "Runtime")}</div>
        ${envs
          .map(
            (i) => `
          <div class="nav-item ${active === i.key ? "active" : ""}">
            <span class="nav-left"><span class="nav-dot"></span><span>${i.label}</span></span>
            ${i.right ? `<span class="health-tag">${i.right}</span>` : ""}
          </div>`,
          )
          .join("")}
        <div class="nav-group-label">${t("管理", "Manage")}</div>
        ${admin
          .map(
            (i) => `
          <div class="nav-item">
            <span class="nav-left"><span class="nav-dot"></span><span>${i.label}</span></span>
          </div>`,
          )
          .join("")}
      </div>
      <div class="rail-footer">
        <span><span class="avatar">H</span>harness-admin</span>
        <span style="color:#9ca3af;">›</span>
      </div>
    </aside>
  `;
}

function wrapHtml(bodyHtml) {
  return `<!doctype html><html><head><meta charset="utf-8" /><style>${BASE_CSS}</style></head><body>${bodyHtml}</body></html>`;
}

function buildScreens(locale) {
  const zh = locale === "zh";
  const t = (z, e) => (zh ? z : e);

  // 1. SkyBot Project Workspace
  const skybot = wrapHtml(`
    <div class="shell">
      ${renderRail({ locale, active: "skybot" })}
      <aside class="subrail">
        <div class="sub-head">
          <strong>● SkyBot</strong>
          <small>${t("交代目标，协作完成工作", "Deliver goals with scoped context")}</small>
        </div>
        <div class="seg"><span class="active">${t("对话", "Chats")}</span><span>${t("任务", "Tasks")}</span></div>
        <div class="btn-outline-full">+ ${t("新建会话", "New Session")}</div>
        <div class="sub-label">Quick Chat</div>
        <div class="sub-item">${t("OAuth 回调边界核查...", "OAuth callback boundary...")}</div>
        <div class="sub-label">Projects</div>
        <div class="sub-item active">Q4 ${t("企业私有化交付规范", "Enterprise Rollout Spec")}<small>Release #14 · AGENTS.md</small></div>
        <div class="sub-item">${t("结算接口幂等校验专项", "Billing Idempotency")}</div>
      </aside>
      <main class="main">
        <div>
          <div class="main-topbar">
            <div class="main-title-group">
              <div class="main-title-row">
                <strong>Q4 ${t("企业私有化交付规范重构", "Enterprise Private Rollout Spec")}</strong>
                <span class="pill blue">${t("Spec 已冻结", "TaskSpec Locked")}</span>
              </div>
              <div class="main-subline">project-rollout-q4 · OIDC Caller: lin.mei · AGENTS.md v2</div>
            </div>
            <div class="topbar-actions">
              <span class="chip-btn">${t("协作", "Collaborate")}</span>
              <span class="chip-btn">${t("工作区", "Workspace")}</span>
              <span class="chip-btn">${t("项目记忆", "Memory")}</span>
            </div>
          </div>
          <div class="main-substrip">
            <span><strong>● ${t("运行实况", "Runtime")}</strong> · ${t("已挂载项目知识库 Release #14（只读授权）", "Mounted Project KB Release #14 (Read-Only OIDC)")}</span>
            <span class="pill green">${t("无外部发送", "No External Egress")}</span>
          </div>
          <div class="main-body">
            <div class="user-bubble-wrap">
              <div class="msg-meta">${t("你", "You")} 17:30</div>
              <div class="user-bubble">
                ${t("结合已发布的《私有化安全与交付规范 v2.1》，梳理 Q4 金融客户部署前置检查清单，要求逐条附原文出处，并在完成前不向外部发通知。", "Using the published Private Delivery Spec v2.1, draft the Q4 enterprise rollout checklist with verbatim citations and hold all external notifications.")}
              </div>
            </div>
            <div class="activity-row">
              <span>✎ ${t("3 项工具活动：knowledge.search · policy.cross_check · artifact.draft", "3 tool calls: knowledge.search · policy.cross_check · artifact.draft")}</span>
              <span class="activity-link">${t("执行详情 ›", "Trace details ›")}</span>
            </div>
            <div class="bot-row">
              <span class="bot-icon">S</span>
              <div class="bot-content">
                <strong>SkyBot</strong> <span class="msg-meta">17:31</span>
                <div style="margin-top:4px;">${t("已按 Release #14 完成对比核验，产出《Q4 私有化交付检查清单_v1.md》：", "Verified against Release #14 and drafted rollout-checklist-v1.md:")}</div>
                <ol>
                  <li><strong>${t("网络与出站基线：", "Egress Firewall Baseline:")}</strong> ${t("启用集群 NetworkPolicy，所有外部 LLM 与 Git 请求经 Vault Gateway 校验", "Enforce NetworkPolicy and mediate upstream hosts via Vault Gateway")} <span class="cite-tag">[1] §3.2</span></li>
                  <li><strong>${t("凭据隔离验证：", "Zero-Plaintext Verification:")}</strong> ${t("核查沙箱 ENV 无任何明文上游密钥，个人云电脑与任务沙箱分开挂载", "Confirm zero plaintext keys in sandbox env and isolate from Dev Machines")} <span class="cite-tag">[2] §4.1</span></li>
                  <li><strong>${t("待人工签收状态：", "Awaiting Owner Sign-off:")}</strong> ${t("交付物已保存至工作区，尚未触发任何外部工单或邮件发送，请负责人确认。", "Saved to workspace only; external dispatch blocked until owner review.")}</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
        <div class="composer-wrap">
          <div class="composer">
            <div class="composer-placeholder">${t("输入补充约束或审批要求（如 /引用 知识库或数字员工）...", "Add constraints or reference KB releases / AI Employees...")}</div>
            <div class="composer-bar">
              <div class="composer-left"><span>+</span><span>✓ ${t("智能审批 ⌄", "Smart Approval ⌄")}</span><span>${t("冻结上下文", "Locked Context")}</span></div>
              <div class="composer-right"><span>&gt;_ Pi / claude-sonnet-4</span><span>○ ${t("上下文 14%", "Context 14%")}</span><span class="send-circle">↑</span></div>
            </div>
          </div>
        </div>
      </main>
      <aside class="inspector">
        <div class="insp-head"><span>${t("项目工作上下文", "Project Context")}</span><span style="color:#9ca3af;">◫</span></div>
        <div class="insp-card">
          <div class="insp-card-title">${t("当前绑定上下文（Caller Scoped）", "Mounted Context (Caller Scoped)")}</div>
          <div class="detail-kv"><span>${t("知识发布集", "KB Release")}</span><code>#RS-2026.12</code></div>
          <div class="detail-kv"><span>${t("规则基线", "Rules Spec")}</span><code>AGENTS.md v2</code></div>
          <div class="detail-kv"><span>${t("操作者身份", "Caller Grant")}</span><code>lin.mei (OIDC)</code></div>
        </div>
        <div class="insp-card">
          <div class="insp-card-title">${t("工作区交付物", "Workspace Deliverables")}</div>
          <div class="detail-kv"><span>rollout-checklist.md</span><span class="pill amber">${t("待确认", "Pending")}</span></div>
          <div class="detail-kv"><span>artifacts.json</span><span class="pill green">${t("已校验", "Verified")}</span></div>
        </div>
        <div class="insp-card" style="background:#fffbeb;border-color:#fde68a;">
          <strong style="font-size:12px;color:#92400e;">${t("执行完成 ≠ 业务验收", "Run Done ≠ Accepted")}</strong>
          <p style="margin:4px 0 0;font-size:11.5px;color:#78350f;line-height:1.5;">${t("交付草案需经负责人勾选确认后，方可执行外发或并入规范库。", "Requires owner sign-off before external send or KB promotion.")}</p>
        </div>
      </aside>
    </div>
  `);

  // 2. Tasks Execution DAG
  const tasks = wrapHtml(`
    <div class="shell">
      ${renderRail({ locale, active: "skybot" })}
      <aside class="subrail">
        <div class="sub-head">
          <strong>● SkyBot</strong>
          <small>${t("交代目标，协作完成工作", "Deterministic task execution")}</small>
        </div>
        <div class="seg"><span>${t("对话", "Chats")}</span><span class="active">${t("任务", "Tasks")}</span></div>
        <div class="btn-outline-full">+ ${t("新建研发任务", "New Task")}</div>
        <div class="sub-label">${t("研发交付", "Engineering")}</div>
        <div class="sub-item active">${t("任务列表", "Tasks List")}</div>
        <div class="sub-item">Task Flow</div>
        <div class="sub-label">${t("近期任务", "Recent Tasks")}</div>
        <div class="sub-item active">${t("结算幂等校验增强", "Billing Idempotency")}<small>3/3 Node · 100%</small></div>
        <div class="sub-item">${t("OAuth 回调状态校验", "OAuth State Guard")}<small>Unit Gate · 50%</small></div>
      </aside>
      <main class="main">
        <div>
          <div class="main-topbar">
            <div class="main-title-group">
              <div class="main-title-row">
                <strong>← ${t("结算服务幂等校验增强", "Billing API Idempotency Validation")}</strong>
                <span class="pill green">● ${t("门禁已通过", "Unit Gate Passed")}</span>
              </div>
              <div class="main-subline">3/3 ${t("节点", "Nodes")} · ${t("执行代 1", "Gen 1")} · main → fusion/task-billing-idempotency</div>
            </div>
            <div class="topbar-actions">
              <span class="chip-btn">⟳ ${t("从快照恢复", "Resume Snapshot")}</span>
              <span class="chip-btn">PR #214 Draft</span>
            </div>
          </div>
          <div class="main-body">
            <div class="user-bubble-wrap">
              <div class="msg-meta">${t("TaskSpec 冻结正文", "Frozen TaskSpec")} 19:22</div>
              <div class="user-bubble">
                ${t("目标：为 POST /v1/billing/settle 补充 Idempotency-Key 空值与重放冲突校验，非法请求返回 409。产物：代码 Diff、Unit Gate 全量单测退出码 0 日志与 artifacts.json。红线：禁止跳过检查或自动合入主干。", "Goal: Validate Idempotency-Key conflicts on POST /v1/billing/settle (HTTP 409). Output: Patch diff, exit-0 Unit Gate logs, and artifacts.json. Redline: Never skip tests or auto-merge.")}
              </div>
            </div>
            <div class="activity-row">
              <span>✎ ${t("3 项工具活动：git.checkout · cargo/jest unit_gate · artifacts.emit", "3 tool calls: git.checkout · unit_gate · artifacts.emit")}</span>
              <span class="activity-link">${t("查看沙箱日志 ›", "Sandbox logs ›")}</span>
            </div>
            <div class="bot-row">
              <span class="bot-icon">S</span>
              <div class="bot-content">
                <strong>WorkNode 03 · Unit Gate ${t("交付摘要", "Handoff Summary")}</strong>
                <div class="code-box" style="margin-top:8px;">
+ 4 files changed, 142 insertions(+), 28 deletions(-)<br/>
✓ eslint --max-warnings=0 .......... passed (0 errors)<br/>
✓ tsc --noEmit ..................... passed (strict)<br/>
✓ unit_gate billing-idempotency .... 24/24 passed (exit code 0)<br/>
📦 artifacts.json emitted · MR Draft ready for human review
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="composer-wrap">
          <div class="composer">
            <div class="composer-placeholder">${t("针对当前 WorkNode 补充说明或触发 Fusion Resume 定向重跑...", "Send instructions or trigger targeted Fusion Resume...")}</div>
            <div class="composer-bar">
              <div class="composer-left"><span>+</span><span>CapabilityLock v1.2</span><span>E2B / gVisor Sandbox</span></div>
              <div class="composer-right"><span>&gt;_ Codex / gpt-5</span><span>○ ${t("等待人工评审", "Awaiting PR Review")}</span></div>
            </div>
          </div>
        </div>
      </main>
      <aside class="inspector">
        <div class="insp-head"><span>${t("工作流 · 任务执行上下文", "Flow · Execution Context")}</span><span style="color:#9ca3af;">◫</span></div>
        <div class="insp-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:13px;">3 / 3 ${t("个 Node 完成", "Nodes Done")}</strong>
            <span class="pill green">100%</span>
          </div>
          <div class="dag-box">
            <div class="dag-node-pill"><span>✓ 01 ${t("需求与基线锁定", "Understand & Lock")}</span><span>9ms</span></div>
            <div class="dag-node-pill"><span>✓ 02 ${t("隔离沙箱编码实现", "Sandbox Coding")}</span><span>18s</span></div>
            <div class="dag-node-pill" style="background:#2563eb;"><span>✓ 03 Unit Gate ${t("单测门禁", "Verification")}</span><span>12s</span></div>
          </div>
        </div>
        <div class="insp-card">
          <div class="insp-card-title">${t("契约产物（artifacts.json）", "Typed Artifacts")}</div>
          <div class="detail-kv"><span>Patch Diff</span><code>+142 / -28 lines</code></div>
          <div class="detail-kv"><span>Unit Gate</span><code>24/24 (exit 0)</code></div>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:10px;">
            <span class="primary-btn" style="text-align:center;">${t("Diff 变更", "Diff")}</span>
            <span class="chip-btn" style="text-align:center;">Trace</span>
            <span class="chip-btn" style="text-align:center;">Resume</span>
          </div>
        </div>
      </aside>
    </div>
  `);

  // 3. Autopilot MCP Ask Approval
  const autopilot = wrapHtml(`
    <div class="shell">
      ${renderRail({ locale, active: "autopilot" })}
      <aside class="subrail">
        <div class="sub-head">
          <strong>Autopilot</strong>
          <small>${t("托管智能体与有状态会话", "Managed Agents & Sessions")}</small>
        </div>
        <div class="sub-label">Managed Agents</div>
        <div class="sub-item">Managed Agents (6)</div>
        <div class="sub-item active">Sessions (12)<small>${t("2 个待审批", "2 pending ask")}</small></div>
        <div class="sub-label">${t("调度与观测", "Ops & Usage")}</div>
        <div class="sub-item">Automations (Flows)</div>
        <div class="sub-item">${t("执行轨迹 Traces", "Run Traces")}</div>
        <div class="sub-item">${t("统一用量账本", "Token Ledger")}</div>
        <div class="sub-item">${t("共享运行环境", "Environments")}</div>
      </aside>
      <main class="main">
        <div>
          <div class="main-topbar">
            <div class="main-title-group">
              <div class="main-title-row">
                <strong>Session · sess_pay_4821 (${t("支付网关 502 值守", "Payment 502 On-Call")})</strong>
                <span class="pill amber">waiting_approval</span>
              </div>
              <div class="main-subline">IM: Feishu Ops Group · caller: chen_ops · Wait Revision: 2</div>
            </div>
            <div class="topbar-actions">
              <span class="chip-btn">idle_warm → suspended</span>
            </div>
          </div>
          <div class="main-body">
            <div class="approval-panel">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
                <div>
                  <strong style="font-size:13.5px;color:#92400e;">${t("待审批工具门禁（MCP Tool Policy = Ask）", "Pending MCP Ask Tool Gate")}</strong>
                  <p style="margin:4px 0 8px;font-size:12px;color:#78350f;">${t("MCP 工具命中 Ask 策略，控制面已释放沙箱计算等待值守负责人批准：", "Matched Ask policy; compute released until owner approves or denies:")}</p>
                </div>
                <span class="pill gray">appr-sentry-01</span>
              </div>
              <div class="code-box" style="background:#ffffff;">
tool_name: sentry.issue.resolve<br/>
arguments: {"issueId": "PAY-4821", "environment": "prod-gateway", "status": "resolved"}
              </div>
              <div style="display:flex;align-items:center;gap:8px;margin-top:10px;">
                <span class="primary-btn">✓ ${t("批准放行并沿断点恢复", "Approve & Resume")}</span>
                <span class="danger-btn">✕ ${t("拒绝外写调用", "Deny Call")}</span>
                <span style="font-size:11.5px;color:#78350f;margin-left:auto;">RunJournal v2 ${t("防重入锁保护", "Concurrency Safe")}</span>
              </div>
            </div>
            <div class="main-substrip" style="padding:0;border-bottom:1px solid #e5e7eb;">
              <div style="display:flex;gap:16px;">
                <strong style="color:#2563eb;border-bottom:2px solid #2563eb;padding-bottom:8px;">${t("对话与工具事件", "Conversation & Tools")}</strong>
                <span>${t("Trace 瀑布图", "Trace Waterfall")}</span>
                <span>${t("原始 RunJournal JSON", "Raw Event JSON")}</span>
              </div>
            </div>
            <div class="table-card">
              <table class="data-table">
                <tbody>
                  <tr>
                    <td><span class="pill gray">#1 user</span></td>
                    <td>${t("支付网关近 10 分钟出现 502 波动，只读排查最近两次变更与 Sentry 日志。", "502 spike on payment-gateway: inspect read-only logs & Sentry issues.")}</td>
                  </tr>
                  <tr>
                    <td><span class="pill green">#2 ALLOW</span></td>
                    <td><code>sentry.issues.search(project="payment-gateway")</code> → <strong>ISSUE PAY-4821</strong></td>
                  </tr>
                  <tr>
                    <td><span class="pill amber">#3 ASK</span></td>
                    <td><code>sentry.issue.resolve</code> · ${t("挂起释放沙箱算力，等待人工放行", "Suspended awaiting human approval")}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div class="composer-wrap">
          <div class="composer" style="padding:9px 14px;">
            <span style="font-size:12px;color:#6b7280;">${t("审批决定提交后，RunJournal v2 自动唤醒环境镜像 runtime-ops-v2.4 并续发剩余步骤。", "Once approved, RunJournal v2 wakes runtime-ops-v2.4 automatically.")}</span>
          </div>
        </div>
      </main>
      <aside class="inspector">
        <div class="insp-head"><span>OTel Trace & ${t("统一账本", "Usage")}</span></div>
        <div class="insp-card">
          <div class="insp-card-title">${t("阶段耗时瀑布图", "Span Waterfall")}</div>
          <div class="waterfall-row"><span>session.wake</span><div class="wf-bar-track"><div class="wf-bar-fill" style="width:28%;"></div></div><span>180ms</span></div>
          <div class="waterfall-row"><span>logs.query</span><div class="wf-bar-track"><div class="wf-bar-fill" style="width:52%;"></div></div><span>610ms</span></div>
          <div class="waterfall-row"><span>ask.suspend</span><div class="wf-bar-track"><div class="wf-bar-fill" style="width:74%;background:#f59e0b;"></div></div><span>Paused</span></div>
        </div>
        <div class="insp-card">
          <div class="insp-card-title">${t("会话绑定与成本", "Session Bindings")}</div>
          <div class="detail-kv"><span>${t("镜像", "Image")}</span><code>ops-v2.4 (pinned)</code></div>
          <div class="detail-kv"><span>${t("委托身份", "Identity")}</span><code>OBO chen_ops</code></div>
          <div class="detail-kv"><span>Tokens</span><code>4,120 tok ($0.018)</code></div>
        </div>
      </aside>
    </div>
  `);

  // 4. AI Employees Skill Upgrade
  const employees = wrapHtml(`
    <div class="shell">
      ${renderRail({ locale, active: "employees" })}
      <aside class="subrail">
        <div class="sub-head">
          <strong>Employees</strong>
          <small>${t("SkyBot 统筹，数字员工各展所长", "Curated specialists per domain")}</small>
        </div>
        <div class="seg"><span class="active">${t("已雇佣", "Hired")}</span><span>${t("员工市场", "Catalog")}</span></div>
        <div class="sub-label">Master Agent</div>
        <div class="sub-item">SkyBot</div>
        <div class="sub-label">${t("协作数字员工", "Specialists")}</div>
        <div class="sub-item active">${t("客户反馈归因专员", "Feedback Triage Pro")}<small>v1.2 → v1.3 · ${t("待核准", "Review")}</small></div>
        <div class="sub-item">${t("接口规范审查专员", "API Spec Reviewer")}<small>v1.0 · ${t("已就绪", "Ready")}</small></div>
      </aside>
      <main class="main">
        <div>
          <div class="main-topbar">
            <div class="main-title-group">
              <div class="main-title-row">
                <strong>${t("客户反馈归因专员", "Customer Feedback Triage Specialist")}</strong>
                <span class="pill green">● ${t("已就绪", "Ready")}</span>
                <span class="pill blue">v1.2 → v1.3</span>
              </div>
              <div class="main-subline">${t("对照已发布产品规范对客户反馈归因分级并保留原文引用", "Classifies customer feedback against published specs with citations")}</div>
            </div>
            <div class="topbar-actions">
              <span class="primary-btn">${t("开始协作", "Start Chat")}</span>
            </div>
          </div>
          <div class="main-body">
            <div class="wizard-strip">
              <div class="wizard-step"><strong>1 ${t("教它做事", "Instructions")}</strong><div style="font-size:11px;color:#6b7280;">SOP & Skills</div></div>
              <div class="wizard-step"><strong>2 ${t("接入系统", "Integrations")}</strong><div style="font-size:11px;color:#6b7280;">${t("只读 MCP 边界", "Read-only ACL")}</div></div>
              <div class="wizard-step active"><strong>3 ${t("训练与提案", "Train & Propose")}</strong><div style="font-size:11px;color:#2563eb;">Trace #T-408</div></div>
              <div class="wizard-step"><strong>4 ${t("验收与导出", "Verify & Export")}</strong><div style="font-size:11px;color:#6b7280;">skybot.bundle/v1</div></div>
            </div>
            <div class="insp-card">
              <div class="insp-card-title">${t("岗位职责 SOP 与规范红线", "Role Charter & Guardrails")}</div>
              <div style="font-size:12.5px;line-height:1.65;color:#1f2937;">
                1. ${t("先检索工作空间已发布的《产品规范与接入指南》(Release #14)。", "Query published Product Spec Guide (Release #14) before synthesis.")}<br/>
                2. ${t("按「工程缺陷 / 能力缺失 / 引导不清」三类归因客户反馈。", "Classify feedback into defect, capability gap, or onboarding clarity.")}<br/>
                3. ${t("每条结论必须附来源版本号与原文链接，严禁自动修改外部工单。", "Pin Release Hash citations on every claim; never write external tickets.")}
              </div>
            </div>
            <div class="insp-card" style="border-color:#93c5fd;background:#eff6ff;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong style="font-size:12.5px;color:#1e40af;">${t("来自真实任务轨迹 Trace #T-408 的技能升级提案", "Distilled Skill Upgrade Proposal (Trace #T-408)")}</strong>
                <span class="pill amber">${t("待负责人审核", "Owner Review")}</span>
              </div>
              <div class="code-box" style="margin-top:8px;background:#ffffff;color:#15803d;">
+ skill/rfp-check: 引用产品规范与白皮书条款须显式锁定 Release Hash<br/>
+ boundary: 未覆盖功能需求一律标为「待产品负责人排期确认」
              </div>
              <div style="display:flex;align-items:center;gap:8px;margin-top:9px;">
                <span class="primary-btn">✓ ${t("核准升级至 v1.3", "Approve v1.3")}</span>
                <span class="chip-btn">${t("退回草案", "Reject")}</span>
                <span style="font-size:11.5px;color:#475569;margin-left:auto;">${t("仅升级 Skill 版本 · 不微调模型权重", "Updates Skills/SOP only · Zero weight fine-tuning")}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="composer-wrap">
          <div class="composer" style="padding:9px 14px;">
            <span style="font-size:12px;color:#6b7280;">${t("资产包导出：skybot employee export feedback-triage --clean（不含创建者个人密钥）", "Export bundle: skybot employee export feedback-triage --clean (zero creator secrets)")}</span>
          </div>
        </div>
      </main>
      <aside class="inspector">
        <div class="insp-head"><span>${t("权限与资产边界", "Capabilities & ACL")}</span></div>
        <div class="insp-card">
          <div class="insp-card-title">${t("挂载 Skills 与知识域", "Mounted Skills & KBs")}</div>
          <div class="detail-kv"><span>knowledge-citation-audit</span><span class="pill green">Active</span></div>
          <div class="detail-kv"><span>feedback-triage-sop</span><span class="pill green">Active</span></div>
          <div class="detail-kv"><span>${t("个人密钥捆绑", "Creator Keys")}</span><span class="pill green">0 Shared</span></div>
        </div>
        <div class="insp-card">
          <div class="insp-card-title">${t("跨团队导出包规范", "Portable Bundle")}</div>
          <div class="detail-kv"><span>${t("包规范", "Schema")}</span><code>skybot.bundle/v1</code></div>
          <div class="detail-kv"><span>${t("适用作用域", "Runtime")}</span><code>Caller OIDC</code></div>
        </div>
      </aside>
    </div>
  `);

  // 5. Enterprise Knowledge LightRAG & Cited Source
  const knowledge = wrapHtml(`
    <div class="shell">
      ${renderRail({ locale, active: "knowledge" })}
      <aside class="subrail">
        <div class="sub-head">
          <strong>Knowledge</strong>
          <small>${t("企业知识库与同源原文核验", "Versioned KB & Source Recall")}</small>
        </div>
        <div class="sub-label">${t("知识范围", "Scope")}</div>
        <div class="sub-item active">${t("全部知识库 (4)", "All Knowledge (4)")}</div>
        <div class="sub-item">${t("部门隔离工作区 (2)", "Department Only (2)")}</div>
        <div class="sub-item">${t("全组织公开 (2)", "Org Public (2)")}</div>
        <div class="sub-label">${t("同步与质量", "Sync & Quality")}</div>
        <div class="sub-item">${t("飞书 / Lark 定向同步", "Lark Targeted Sync")}<small>Docx -> Markdown</small></div>
        <div class="sub-item">${t("不可变发布集", "Release Snapshot")}<small>#RS-2026.12</small></div>
      </aside>
      <main class="main">
        <div>
          <div class="main-topbar">
            <div class="main-title-group">
              <div class="main-title-row">
                <strong>Knowledge · ${t("双模检索与引用溯源工作台", "LightRAG Dual-Mode Retrieval")}</strong>
                <span class="pill blue">${t("权限由控制面实时裁决", "Live Control-Plane ACL")}</span>
              </div>
              <div class="main-subline">Query: "私有部署 allowedHosts 外部网关出站审计" · Release #RS-2026.12</div>
            </div>
            <div class="topbar-actions">
              <span class="primary-btn">+ ${t("发布新版本", "Publish Release")}</span>
            </div>
          </div>
          <div class="main-body">
            <div class="table-card">
              <table class="data-table">
                <thead>
                  <tr><th>${t("知识库名称", "Knowledge Base")}</th><th>${t("可见范围", "Visibility")}</th><th>${t("已发布版本", "Release")}</th><th>${t("状态", "State")}</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>${t("研发接口与安全基线库", "Eng API & Security Baseline")}</strong></td>
                    <td>${t("组织公开", "Org Public")}</td>
                    <td><code>Release #14</code></td>
                    <td><span class="pill green">${t("可检索", "Indexed")}</span></td>
                  </tr>
                  <tr>
                    <td><strong>${t("HR 与法务合规制度库", "HR & Legal Compliance KB")}</strong></td>
                    <td>${t("部门隔离（仅限 HR/法务）", "Dept Scoped")}</td>
                    <td><code>Release #09</code></td>
                    <td><span class="pill green">${t("可检索", "Indexed")}</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="insp-card">
              <div class="insp-card-title">${t("LightRAG 图谱 + 向量双模召回与引文生成", "LightRAG Graph + Vector Recall Synthesis")}</div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
                <span class="pill blue">${t("实体：Vault Gateway", "Entity: Vault Gateway")}</span>
                <span class="pill blue">${t("约束：allowedHosts", "Rule: allowedHosts")}</span>
                <span class="pill gray">${t("命中切片：§2.1 · §3.2", "Chunks: §2.1 · §3.2")}</span>
              </div>
              <div style="font-size:13px;line-height:1.72;color:#111827;">
                ${t("私有化部署将控制面、审计数据库与 LightRAG 索引全量部署于企业内网 VPC", "Private deployment places Control Plane, Audit DB, and LightRAG indexes inside your VPC")} <span class="cite-tag">[1]</span>${t("；当 Sandbox 内的 Agent 需访问外部模型网关或 Git 托管时，必须登记进", "; external gateways and Git hosts require allowlisting in")} <code>allowedHosts</code> ${t("并经由 Vault Gateway 代理出站审计。", "and egress audit via Vault Gateway.")} <span class="cite-tag">[2]</span>
              </div>
            </div>
          </div>
        </div>
        <div class="composer-wrap">
          <div class="composer" style="padding:9px 14px;">
            <span style="font-size:12px;color:#6b7280;">${t("权限说明：检索结果严格基于当前成员 Subject ACL 动态过滤，绝不预打包进静态沙箱镜像。", "ACL Note: Control Plane filters queries dynamically per caller; zero static KB baked in.")}</span>
          </div>
        </div>
      </main>
      <aside class="inspector">
        <div class="insp-head"><span>${t("同源原文并排核对", "Source Passage Verify")}</span></div>
        <div class="insp-card" style="border-color:#93c5fd;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span class="cite-tag">[2] §3.2</span>
            <code style="font-size:10.5px;color:#6b7280;">sha256:4b8e…a19</code>
          </div>
          <strong style="font-size:12.5px;">${t("《安全与外发边界手册 v4》", "Security & Egress Guide v4")}</strong>
          <p style="margin:6px 0 0;font-size:12px;line-height:1.62;color:#374151;background:#eff6ff;padding:8px 10px;border-radius:7px;border-left:3px solid #2563eb;">
            ${t("“私有部署不等同于零数据出境；所有外部 LLM Gateway 与连接器出站域名均须由管理员列入 allowedHosts 白名单并留存审计轨迹。”", "\"Private deployment does not mean zero egress; every external gateway and connector host must be allowlisted in allowedHosts and audited.\"")}
          </p>
        </div>
        <div class="insp-card">
          <div class="insp-card-title">${t("来源文档元数据", "Source Metadata")}</div>
          <div class="detail-kv"><span>${t("发布快照", "Release")}</span><code>#RS-2026.12</code></div>
          <div class="detail-kv"><span>${t("飞书原文", "Sync Src")}</span><code>Lark Docx (Read)</code></div>
        </div>
      </aside>
    </div>
  `);

  // 6. Vault Zero-Plaintext Governance & InBox
  const vault = wrapHtml(`
    <div class="shell shell-no-sub">
      ${renderRail({ locale, active: "inbox" })}
      <main class="main">
        <div>
          <div class="main-topbar">
            <div class="main-title-group">
              <div class="main-title-row">
                <strong>InBox · ${t("人工验收与 Vault 零明文防线", "Human Sign-off & Zero-Plaintext Vault")}</strong>
                <span class="pill green">0 Sandbox Plaintext Secrets</span>
              </div>
              <div class="main-subline">${t("集中处理交付验收、知识发布审批与 Vault 出站策略审计", "Review deliverables, knowledge promotions, and Vault egress decisions")}</div>
            </div>
            <div class="topbar-actions">
              <span class="chip-btn">${t("待我处理 (3)", "Action Needed (3)")}</span>
            </div>
          </div>
          <div class="main-body">
            <div class="table-card">
              <table class="data-table">
                <thead>
                  <tr><th>${t("类型", "Type")}</th><th>${t("待人工决策事项", "Pending Human Decision")}</th><th>${t("来源与证据", "Evidence")}</th><th>${t("操作", "Action")}</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <td><span class="pill blue">${t("交付验收", "Sign-off")}</span></td>
                    <td><strong>${t("结算接口幂等校验 Diff 与单测", "Billing Idempotency PR Diff")}</strong></td>
                    <td>24/24 Unit Gate · <code>PR #214</code></td>
                    <td><span class="primary-btn">${t("审阅验收", "Review")}</span></td>
                  </tr>
                  <tr>
                    <td><span class="pill amber">${t("发布授权", "Publish")}</span></td>
                    <td><strong>${t("发布《安全与外发边界手册 v4.1》", "Publish Security Guide v4.1")}</strong></td>
                    <td>ActionProposal · <code>Release #15</code></td>
                    <td><span class="chip-btn">${t("核准发布", "Approve")}</span></td>
                  </tr>
                  <tr>
                    <td><span class="pill green">${t("已连接", "Vault")}</span></td>
                    <td><strong>Enterprise LLM Gateway / GitHub / Lark</strong></td>
                    <td>Vault Gateway · <code>allowedHosts</code></td>
                    <td><span class="pill green">${t("出口代签", "Proxied")}</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="insp-card">
              <div class="insp-card-title">${t("不可篡改出站审计流水（Vault Gateway + NetworkPolicy）", "Immutable Egress Audit Log")}</div>
              <div class="code-box">
<span style="color:#dc2626;font-weight:700;">[EGRESS_DENY]</span>  host=evil-exfil.example   policy=not_in_allowedHosts   status=403 BLOCKED<br/>
<span style="color:#16a34a;font-weight:700;">[VAULT_PROXY]</span>  host=api.github.com       secret=gh_app_token(redacted) status=200 OK
              </div>
            </div>
          </div>
        </div>
        <div class="composer-wrap">
          <div class="composer" style="padding:9px 14px;">
            <span style="font-size:12px;color:#6b7280;">${t("五态严格分离：进程完成 ≠ 门禁通过 ≠ 人工验收 ≠ 代码合入 ≠ 生产发布。", "Five distinct states: Exit ≠ Gate Pass ≠ Human Accept ≠ Merge ≠ Prod Release.")}</span>
          </div>
        </div>
      </main>
      <aside class="inspector">
        <div class="insp-head"><span>gVisor / E2B ${t("沙箱环境检测", "Sandbox Check")}</span></div>
        <div class="insp-card">
          <div class="insp-card-title">${t("沙箱环境变量隔离检查", "Container Env Audit")}</div>
          <div class="detail-kv"><code>OPENAI_API_KEY</code><span class="pill green">none (0)</span></div>
          <div class="detail-kv"><code>GITHUB_TOKEN</code><span class="pill green">none (0)</span></div>
          <div class="detail-kv"><code>~/.netrc</code><span class="pill green">empty</span></div>
          <div class="detail-kv"><code>fs_scope</code><code>/workspace</code></div>
        </div>
        <div class="insp-card">
          <div class="insp-card-title">${t("allowedHosts 出站策略", "Egress Allowlist")}</div>
          <div class="detail-kv"><code>api.github.com</code><span class="pill green">ALLOWED</span></div>
          <div class="detail-kv"><code>lyra.internal</code><span class="pill green">ALLOWED</span></div>
          <div class="detail-kv"><code>* (default egress)</code><span class="pill red">DENY</span></div>
        </div>
      </aside>
    </div>
  `);

  return [
    { file: "skybot-project-workspace.png", html: skybot },
    { file: "tasks-execution-dag.png", html: tasks },
    { file: "autopilot-mcp-approval.png", html: autopilot },
    { file: "employees-skill-upgrade.png", html: employees },
    { file: "knowledge-lightrag-citation.png", html: knowledge },
    { file: "vault-inbox-governance.png", html: vault },
  ];
}

const chromePath = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const browser = await chromium.launch({
  headless: true,
  ...(existsSync(chromePath) ? { executablePath: chromePath } : {}),
});

try {
  for (const locale of ["zh", "en"]) {
    const dir = path.join(outRoot, locale);
    await mkdir(dir, { recursive: true });
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    for (const item of buildScreens(locale)) {
      await page.setContent(item.html, { waitUntil: "load" });
      const targetPath = path.join(dir, item.file);
      await page.screenshot({ path: targetPath });
      console.log(`Generated ${locale}/${item.file}`);
    }
    await context.close();
  }
} finally {
  await browser.close();
}
