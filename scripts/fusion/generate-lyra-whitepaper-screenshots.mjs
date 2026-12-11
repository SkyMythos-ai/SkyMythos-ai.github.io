#!/usr/bin/env node
/**
 * Generate 6 ZH + 6 EN high-DPI (1440x900 @2x) screenshots for the
 * Lyra Gateway Web Console (maintained by SkyMythos.ai), populated with realistic enterprise data
 * for the standalone 16-Page Lyra Gateway Product Whitepaper.
 */
import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, "../..");
const outRoot = path.join(repoRoot, "public/sites/fusion/lyra-whitepaper");

const { chromium } = await import(
  process.env.PLAYWRIGHT_MODULE || "/Users/chuntao.liao/lemo-opuscar/node_modules/playwright-core/index.mjs"
);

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
    color: #0f172a;
    -webkit-font-smoothing: antialiased;
  }
  .topbar {
    height: 54px;
    padding: 0 24px;
    border-bottom: 1px solid #eef0f4;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #ffffff;
  }
  .brand-wrap {
    display: inline-flex;
    align-items: center;
    gap: 9px;
  }
  .brand-mark {
    width: 24px;
    height: 24px;
    border-radius: 7px;
    background: linear-gradient(135deg, #6d28d9 0%, #4f46e5 100%);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
    font-weight: 800;
    font-size: 13px;
    letter-spacing: -0.02em;
  }
  .brand {
    font-size: 17px;
    font-weight: 700;
    letter-spacing: -0.025em;
    color: #0f172a;
  }
  .brand-by {
    font-size: 11px;
    font-weight: 600;
    color: #6d28d9;
    background: #f3e8ff;
    border: 1px solid #ddd6fe;
    padding: 2px 7px;
    border-radius: 999px;
  }
  .top-actions {
    display: flex;
    align-items: center;
    gap: 18px;
    font-size: 12.5px;
    color: #475569;
  }
  .avatar {
    width: 28px;
    height: 28px;
    border-radius: 999px;
    background: linear-gradient(135deg, #6d28d9, #db2777);
    color: #ffffff;
    font-size: 11px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .layout {
    display: grid;
    grid-template-columns: 224px minmax(0, 1fr);
    height: 846px;
  }
  .sidebar {
    border-right: 1px solid #eef0f4;
    background: #fcfcfd;
    padding: 14px 12px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    overflow: hidden;
  }
  .nav-group-label {
    font-size: 11px;
    font-weight: 600;
    color: #94a3b8;
    padding: 0 10px 4px;
  }
  .nav-item {
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 7px 10px;
    border-radius: 8px;
    font-size: 13px;
    color: #334155;
    font-weight: 500;
  }
  .nav-item.active {
    background: #f3e8ff;
    color: #6d28d9;
    font-weight: 600;
  }
  .nav-dot {
    width: 6px;
    height: 6px;
    border-radius: 999px;
    background: currentColor;
    opacity: 0.5;
  }
  .nav-item.active .nav-dot {
    opacity: 1;
  }
  .main {
    padding: 26px 34px;
    background: #ffffff;
    overflow: hidden;
  }
  .page-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
  }
  .page-title {
    margin: 0;
    font-size: 26px;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: #0f172a;
  }
  .page-sub {
    margin: 4px 0 0;
    font-size: 13px;
    color: #64748b;
  }
  .head-btns {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .btn-ghost {
    padding: 7px 13px;
    border-radius: 8px;
    border: 1px solid #e2e8f0;
    background: #ffffff;
    font-size: 12.5px;
    font-weight: 500;
    color: #334155;
  }
  .btn-primary {
    padding: 7px 14px;
    border-radius: 8px;
    border: 0;
    background: #7c3aed;
    color: #ffffff;
    font-size: 12.5px;
    font-weight: 600;
  }
  .card {
    border: 1px solid #e8ecf2;
    border-radius: 12px;
    background: #ffffff;
  }
  .kpi-row {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    border: 1px solid #e8ecf2;
    border-radius: 12px;
    margin-bottom: 18px;
    overflow: hidden;
  }
  .kpi-cell {
    padding: 18px 22px;
    border-right: 1px solid #eef0f4;
  }
  .kpi-cell:last-child { border-right: 0; }
  .kpi-label {
    font-size: 12px;
    color: #64748b;
    margin-bottom: 6px;
  }
  .kpi-val {
    font-size: 28px;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: #0f172a;
  }
  .kpi-foot {
    margin-top: 4px;
    font-size: 11.5px;
    color: #94a3b8;
  }
  .grid-2 {
    display: grid;
    grid-template-columns: 1.55fr 1fr;
    border: 1px solid #e8ecf2;
    border-radius: 12px;
    margin-bottom: 18px;
  }
  .panel-pad {
    padding: 18px 22px;
  }
  .panel-left {
    border-right: 1px solid #eef0f4;
  }
  .panel-title-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
  }
  .panel-title {
    font-size: 13.5px;
    font-weight: 600;
    color: #0f172a;
  }
  .panel-meta {
    font-size: 11.5px;
    color: #94a3b8;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  .bar-track {
    height: 7px;
    border-radius: 999px;
    background: #f1f5f9;
    overflow: hidden;
    margin-top: 5px;
  }
  .bar-fill {
    height: 100%;
    border-radius: 999px;
    background: linear-gradient(90deg, #7c3aed, #6d28d9);
  }
  .filter-bar {
    padding: 12px 16px;
    border: 1px solid #e8ecf2;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 16px;
  }
  .search-input {
    flex: 1;
    padding: 7px 12px;
    border-radius: 8px;
    border: 1px solid #e2e8f0;
    font-size: 12.5px;
    color: #64748b;
    background: #fafafa;
  }
  .tbl-wrap {
    border: 1px solid #e8ecf2;
    border-radius: 12px;
    overflow: hidden;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
    font-size: 12.5px;
  }
  th {
    padding: 11px 16px;
    font-weight: 600;
    font-size: 11.5px;
    color: #64748b;
    background: #f8fafc;
    border-bottom: 1px solid #eef0f4;
  }
  td {
    padding: 12px 16px;
    border-bottom: 1px solid #f1f5f9;
    color: #1e293b;
    vertical-align: middle;
  }
  tr:last-child td { border-bottom: 0; }
  .mono {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 11.5px;
  }
  .pill {
    display: inline-flex;
    align-items: center;
    padding: 2px 8px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 600;
  }
  .pill-purple { background: #f3e8ff; color: #6d28d9; border: 1px solid #ddd6fe; }
  .pill-green { background: #dcfce7; color: #15803d; border: 1px solid #bbf7d0; }
  .pill-gray { background: #f1f5f9; color: #475569; border: 1px solid #e2e8f0; }
  .pill-blue { background: #eff6ff; color: #1d4ed8; border: 1px solid #bfdbfe; }
  .toggle {
    display: inline-block;
    width: 34px;
    height: 19px;
    border-radius: 999px;
    background: #7c3aed;
    position: relative;
  }
  .toggle::after {
    content: "";
    position: absolute;
    top: 2.5px;
    right: 2.5px;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #ffffff;
  }
  .catalog-grid {
    display: grid;
    grid-template-columns: 204px minmax(0, 1fr);
    gap: 20px;
  }
  .facet-group {
    margin-bottom: 16px;
  }
  .facet-label {
    font-size: 11.5px;
    font-weight: 600;
    color: #64748b;
    margin-bottom: 7px;
  }
  .facet-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .chip {
    padding: 4px 9px;
    border-radius: 7px;
    border: 1px solid #e2e8f0;
    font-size: 11.5px;
    color: #334155;
    background: #ffffff;
  }
  .chip.active {
    background: #f3e8ff;
    color: #6d28d9;
    border-color: #c4b5fd;
    font-weight: 600;
  }
  .lyra-meta-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 14px;
    margin: 16px 0;
  }
  .meta-box {
    padding: 12px 14px;
    border-radius: 10px;
    border: 1px solid #e8ecf2;
    background: #fafbfd;
  }
  .meta-box span {
    display: block;
    font-size: 11px;
    color: #64748b;
    margin-bottom: 4px;
  }
  .meta-box strong {
    font-size: 14px;
    color: #0f172a;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  }
`;

function renderShell({ locale, activeKey, pageTitle, pageSub, headButtons = "", bodyHtml }) {
  const zh = locale === "zh";
  const t = (z, e) => (zh ? z : e);

  const navGroups = [
    {
      label: null,
      items: [{ key: "overview", label: t("总览", "Overview") }],
    },
    {
      label: t("工作区", "Workspace"),
      items: [
        { key: "chat", label: t("对话", "Chat") },
        { key: "models", label: t("模型列表", "Model List") },
        { key: "lyra", label: t("Lyra 执行记录", "Lyra Executions") },
        { key: "keys", label: t("API 密钥", "API Keys") },
      ],
    },
    {
      label: t("监控", "Monitoring"),
      items: [
        { key: "health", label: t("接口健康", "API Health") },
        { key: "logs", label: t("调用日志", "Call Logs") },
        { key: "audit", label: t("操作记录", "Audit Log") },
      ],
    },
    {
      label: t("供应", "Supply"),
      items: [
        { key: "providers", label: t("供应商管理", "Providers") },
        { key: "global-models", label: t("模型管理", "Global Models") },
        { key: "ledger", label: t("供应商账本", "Provider Ledger") },
      ],
    },
    {
      label: t("管理", "Admin"),
      items: [
        { key: "members", label: t("成员管理", "Members") },
        { key: "projects", label: t("项目管理", "Projects") },
        { key: "billing", label: t("消费账单", "Usage Billing") },
      ],
    },
    {
      label: t("个人", "Personal"),
      items: [{ key: "profile", label: t("个人信息", "Profile") }],
    },
  ];

  const navHtml = navGroups
    .map(
      (grp) => `
      <div>
        ${grp.label ? `<div class="nav-group-label">${grp.label}</div>` : ""}
        ${grp.items
          .map(
            (it) =>
              `<div class="nav-item ${it.key === activeKey ? "active" : ""}"><span class="nav-dot"></span><span>${it.label}</span></div>`,
          )
          .join("")}
      </div>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="${zh ? "zh-CN" : "en"}">
<head><meta charset="utf-8"><style>${BASE_CSS}</style></head>
<body>
  <header class="topbar">
    <div class="brand-wrap">
      <span class="brand-mark">L</span>
      <span class="brand">Lyra Gateway</span>
      <span class="brand-by">by SkyMythos.ai</span>
    </div>
    <div class="top-actions">
      <span>${t("官网 ↗", "Website ↗")}</span>
      <span>${t("文档 ↗", "Docs ↗")}</span>
      <span>☀</span>
      <span>${zh ? "中" : "EN"}</span>
      <span class="avatar">OP</span>
    </div>
  </header>
  <div class="layout">
    <aside class="sidebar">${navHtml}</aside>
    <main class="main">
      <div class="page-head">
        <div>
          <h1 class="page-title">${pageTitle}</h1>
          ${pageSub ? `<p class="page-sub">${pageSub}</p>` : ""}
        </div>
        ${headButtons ? `<div class="head-btns">${headButtons}</div>` : ""}
      </div>
      ${bodyHtml}
    </main>
  </div>
</body>
</html>`;
}

function buildScreens(locale) {
  const zh = locale === "zh";
  const t = (z, e) => (zh ? z : e);

  // 1. Overview
  const overviewHtml = renderShell({
    locale,
    activeKey: "overview",
    pageTitle: t("总览", "Overview"),
    bodyHtml: `
      <div class="kpi-row">
        <div class="kpi-cell">
          <div class="kpi-label">${t("本月已结算消费（同步入账）", "Monthly Settled Spend (Sync)")}</div>
          <div class="kpi-val">$4,826.40</div>
          <div class="kpi-foot">${t("Asia/Shanghai · 零异步丢数", "Asia/Shanghai · Zero async drop")}</div>
        </div>
        <div class="kpi-cell">
          <div class="kpi-label">${t("可用 API Key", "Active API Keys")}</div>
          <div class="kpi-val">42 / 44</div>
          <div class="kpi-foot">${t("含 6 个项目集成 Key", "Includes 6 project integration keys")}</div>
        </div>
        <div class="kpi-cell">
          <div class="kpi-label">${t("受管平台成员", "Managed Members")}</div>
          <div class="kpi-val">38</div>
          <div class="kpi-foot">${t("OIDC PKCE S256 绑定 34 人", "34 bound via OIDC PKCE S256")}</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="panel-pad panel-left">
          <div class="panel-title-row">
            <span class="panel-title">${t("近 24 小时同步结算请求量", "24h Synchronously Settled Requests")}</span>
            <span class="panel-meta">184,290 reqs · Asia/Shanghai</span>
          </div>
          <svg width="100%" height="155" viewBox="0 0 640 155">
            <line x1="28" y1="20" x2="624" y2="20" stroke="#f1f5f9" />
            <line x1="28" y1="75" x2="624" y2="75" stroke="#f1f5f9" />
            <line x1="28" y1="130" x2="624" y2="130" stroke="#e2e8f0" />
            <path d="M 32 122 C 90 116, 120 96, 170 88 C 220 79, 255 48, 310 42 C 365 36, 405 64, 460 32 C 515 18, 560 46, 616 28"
                  fill="none" stroke="#7c3aed" stroke-width="3" stroke-linecap="round"/>
            <text x="4" y="25" font-size="10" fill="#94a3b8">12k</text>
            <text x="8" y="80" font-size="10" fill="#94a3b8">6k</text>
            <text x="14" y="133" font-size="10" fill="#94a3b8">0</text>
            <text x="32" y="148" font-size="10" fill="#94a3b8">00:00</text>
            <text x="180" y="148" font-size="10" fill="#94a3b8">06:00</text>
            <text x="330" y="148" font-size="10" fill="#94a3b8">12:00</text>
            <text x="475" y="148" font-size="10" fill="#94a3b8">18:00</text>
            <text x="595" y="148" font-size="10" fill="#94a3b8">23:59</text>
          </svg>
        </div>
        <div class="panel-pad">
          <div class="panel-title-row">
            <span class="panel-title">${t("模型成本 Top 4", "Top 4 Model Spend")}</span>
            <span class="panel-meta">$4,826.40</span>
          </div>
          ${[
            ["claude-sonnet-4-5", "$1,940.10", "40%"],
            ["lyra/code-review-pro", "$1,284.50", "27%"],
            ["gpt-5.2", "$982.30", "20%"],
            ["deepseek-chat", "$619.50", "13%"],
          ]
            .map(
              ([name, cost, pct]) => `
            <div style="margin-bottom: 10px;">
              <div style="display:flex;justify-content:space-between;font-size:12px;">
                <span class="mono" style="font-weight:600;">${name}</span>
                <span style="color:#475569;">${cost} · ${pct}</span>
              </div>
              <div class="bar-track"><div class="bar-fill" style="width:${pct};"></div></div>
            </div>`,
            )
            .join("")}
        </div>
      </div>

      <div class="card panel-pad">
        <div class="panel-title-row">
          <span class="panel-title">${t("成员 & 集成项目开销分布", "Top Member & Integration Spend")}</span>
          <span class="panel-meta" style="color:#6d28d9;">${t("查看全部 →", "View all →")}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;">
          ${[
            [t("研发工程团队（Harness 集成项目）", "Core R&D (Harness Project)"), "$2,190.00 · 45%", "45%"],
            [t("平台 SRE（Autopilot 值班项目）", "Platform SRE (Autopilot Project)"), "$1,120.40 · 23%", "23%"],
            [t("林牧 · 架构师 (sk-lyra-3d1e...88a2)", "Lin Mu · Architect (sk-lyra-3d1e...88a2)"), "$612.80 · 13%", "13%"],
            [t("合规与法务审阅工作空间", "Legal & Compliance Workspace"), "$440.10 · 9%", "9%"],
          ]
            .map(
              ([who, amt, w]) => `
            <div>
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:3px;">
                <span style="font-weight:600;">${who}</span>
                <span style="color:#64748b;">${amt}</span>
              </div>
              <div class="bar-track"><div class="bar-fill" style="width:${w};"></div></div>
            </div>`,
            )
            .join("")}
        </div>
      </div>
    `,
  });

  // 2. Providers & Ledger
  const providersHtml = renderShell({
    locale,
    activeKey: "providers",
    pageTitle: t("供应商管理与采购账本", "Providers & Procurement Ledger"),
    pageSub: t(
      "单供应商支持同时绑定 OpenAI / Anthropic / Gemini 协议族 Base URL（共享 1 把上游 Key），仅正余额供应商参与路由。",
      "Each provider supports per-family OpenAI / Anthropic / Gemini Base URLs under one upstream key; only positive-balance providers join routing.",
    ),
    headButtons: `
      <span class="btn-ghost">${t("充值采购额度", "Top Up Funds")}</span>
      <span class="btn-ghost">${t("导入模型", "Import Models")}</span>
      <span class="btn-primary">${t("+ 新建供应商", "+ New Provider")}</span>
    `,
    bodyHtml: `
      <div class="filter-bar">
        <div class="search-input">${t("搜索供应商名称、协议族端点或标识...", "Search provider name, endpoint URL, or protocol family...")}</div>
        <span class="btn-ghost">${t("协议族: 全部 ▾", "Protocol: All ▾")}</span>
        <span class="btn-ghost">${t("状态: 正余额运行中", "Status: Active > $0")}</span>
      </div>
      <div class="tbl-wrap">
        <table>
          <thead>
            <tr>
              <th>${t("供应商名称", "Provider")}</th>
              <th>${t("已配置协议族（SupplyProtocolsForBaseURLs）", "Configured Protocol Families")}</th>
              <th>${t("导入报价数", "Offers")}</th>
              <th>${t("采购账本余额 (USD)", "Procurement Balance")}</th>
              <th>${t("启用状态", "Status")}</th>
              <th>${t("操作", "Actions")}</th>
            </tr>
          </thead>
          <tbody>
            ${[
              ["Anthropic Enterprise", ["Anthropic"], "6", "$3,420.50", true],
              ["OpenAI Direct", ["OpenAI", "Responses"], "8", "$2,890.00", true],
              ["DeepSeek Official", ["OpenAI", "Anthropic"], "4", "$1,240.80", true],
              ["Google Gemini", ["Gemini"], "4", "$960.00", true],
              ["Moonshot Kimi", ["OpenAI", "Anthropic"], "3", "$580.00", true],
              ["Volcengine Ark (ark.cn-beijing)", ["OpenAI", "Anthropic"], "5", "$415.20", true],
            ]
              .map(
                ([name, protos, cnt, bal, on]) => `
              <tr>
                <td>
                  <div style="font-weight:600;color:#0f172a;">${name}</div>
                  <div style="font-size:11px;color:#94a3b8;">${t("上游余额同步已确认 · 非消费钱包", "Upstream balance synced · internal ops ledger")}</div>
                </td>
                <td>${protos.map((p) => `<span class="pill pill-purple" style="margin-right:4px;">${p}</span>`).join("")}</td>
                <td class="mono">${cnt}</td>
                <td class="mono" style="font-weight:700;color:#15803d;">${bal}</td>
                <td><span class="toggle" style="opacity:${on ? "1" : "0.35"};"></span></td>
                <td style="color:#6d28d9;font-weight:500;">${t("编辑 · 充值 · 导入", "Edit · Top up · Import")}</td>
              </tr>`,
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `,
  });

  // 3. Model Catalog v1
  const catalogHtml = renderShell({
    locale,
    activeKey: "models",
    pageTitle: t("模型列表（ai-gateway.v1）", "Model Catalog (ai-gateway.v1)"),
    headButtons: `
      <span class="pill pill-purple">catalog_version: "ai-gateway.v1"</span>
      <span class="btn-primary">${t("+ 添加逻辑模型", "+ Add Logical Model")}</span>
    `,
    bodyHtml: `
      <div class="catalog-grid">
        <div class="card" style="padding:14px;">
          <div class="facet-group">
            <div class="facet-label">${t("采购供应商", "Provider")}</div>
            <div class="facet-chips">
              <span class="chip active">${t("全部 (18)", "All (18)")}</span>
              <span class="chip">Anthropic</span>
              <span class="chip">OpenAI</span>
              <span class="chip">DeepSeek</span>
              <span class="chip">Gemini</span>
            </div>
          </div>
          <div class="facet-group">
            <div class="facet-label">${t("API 协议能力", "Protocol Capabilities")}</div>
            <div class="facet-chips">
              <span class="chip active">chat.completions</span>
              <span class="chip">responses</span>
              <span class="chip">messages</span>
              <span class="chip">decisions</span>
            </div>
          </div>
          <div class="facet-group">
            <div class="facet-label">${t("上下文窗口", "Context Window")}</div>
            <div class="facet-chips">
              <span class="chip active">${t("不限", "Any")}</span>
              <span class="chip">128K+</span>
              <span class="chip">256K+</span>
              <span class="chip">1M+</span>
            </div>
          </div>
          <div style="margin-top:16px;padding:10px;border-radius:8px;background:#f8fafc;border:1px solid #e2e8f0;font-size:11px;line-height:1.5;color:#475569;">
            ${t(
              "owned_by 优先显示模型原始厂商而非采购渠道；展示元数据绝不扩大 Key 授权。",
              "owned_by names model manufacturer—never procurement provider; display metadata never expands key auth.",
            )}
          </div>
        </div>
        <div>
          <div class="filter-bar">
            <div class="search-input">${t("搜索模型 ID、owned_by 厂商或转换路由...", "Filter by model ID, owned_by manufacturer, or exposed_protocols...")}</div>
            <span class="btn-ghost">${t("按 1M Token 计价 (per_1m_tokens)", "Unit: per_1m_tokens")}</span>
          </div>
          <div class="tbl-wrap">
            <table>
              <thead>
                <tr>
                  <th>${t("模型 ID & owned_by", "Model ID & owned_by")}</th>
                  <th>${t("暴露协议 / 转译", "Exposed Protocols")}</th>
                  <th>${t("上下文", "Context")}</th>
                  <th>${t("输入 / 输出 ($/1M)", "In / Out ($/1M)")}</th>
                  <th>${t("缓存写入分档", "Cache Write Tiers")}</th>
                </tr>
              </thead>
              <tbody>
                ${[
                  ["claude-sonnet-4-5", "anthropic", ["messages", "responses→msg"], "200K", "$3.00 / $15.00", "5m $3.75 · 1h $6.00"],
                  ["gpt-5.2", "openai", ["responses", "chat", "decisions"], "256K", "$2.50 / $10.00", "30m $0.625 · 12h $1.25"],
                  ["lyra/code-review-pro", "lyra-engine", ["chat", "responses", "messages"], "200K", t("按子调用实结", "Per-attempt"), "Composition v4"],
                  ["lyra/smart-router", "lyra-engine", ["chat", "responses"], "128K", t("按命中所选实结", "Per-route"), "Auto Schema v5"],
                  ["gemini-2.5-pro", "google", ["gemini (native)"], "1M", "$1.25 / $5.00", t("原生透传", "Native only")],
                  ["deepseek-chat", "deepseek", ["chat", "messages"], "128K", "$0.27 / $1.10", "5m $0.27"],
                ]
                  .map(
                    ([id, owned, protos, ctx, io, cache]) => `
                  <tr>
                    <td>
                      <div class="mono" style="font-weight:700;color:#0f172a;">${id}</div>
                      <div style="font-size:11px;color:#64748b;">owned_by: <span class="mono">${owned}</span></div>
                    </td>
                    <td>${protos.map((p) => `<span class="pill pill-purple" style="margin:2px 3px 2px 0;">${p}</span>`).join("")}</td>
                    <td class="mono">${ctx}</td>
                    <td class="mono">${io}</td>
                    <td class="mono" style="font-size:11px;color:#475569;">${cache}</td>
                  </tr>`,
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `,
  });

  // 4. Lyra Orchestration Execution Detail
  const lyraHtml = renderShell({
    locale,
    activeKey: "lyra",
    pageTitle: t("Lyra 执行记录详情", "Lyra Execution Detail"),
    pageSub: t(
      "独立 Lyra 编排报告持久化投递至控制面；每次底层模型调用已单独完成同步结算，编排过程绝不二次收费。",
      "Standalone Lyra orchestration audit report; every underlying model call settles once normally—orchestration adds zero double-billing.",
    ),
    headButtons: `
      <span class="btn-ghost">${t("← 返回执行列表", "← Back to Executions")}</span>
      <span class="pill pill-green">${t("状态: 已完成 · 账实一致", "Status: Completed · Reconciled")}</span>
    `,
    bodyHtml: `
      <div class="mono" style="font-size:16px;font-weight:700;color:#0f172a;margin-bottom:4px;">
        exec_01jf9a8c-44b2-7d3e-9a10-6c8f2b14e901
      </div>
      <div class="lyra-meta-grid">
        <div class="meta-box">
          <span>${t("逻辑模型 / 定义版本", "Logical Model / Definition")}</span>
          <strong>lyra/code-review-pro (rev #14)</strong>
        </div>
        <div class="meta-box">
          <span>${t("编排模式", "Orchestration Mode")}</span>
          <strong>composition_v1 (1 Synth + 3 Cand)</strong>
        </div>
        <div class="meta-box">
          <span>${t("关联底层已结算总额 (USD)", "Linked Settled Total (USD)")}</span>
          <strong style="color:#15803d;">$0.041820 (Zero double-bill)</strong>
        </div>
      </div>

      <div class="tbl-wrap" style="margin-bottom:16px;">
        <table>
          <thead>
            <tr>
              <th>${t("编排阶段", "Stage")}</th>
              <th>${t("目标模型 & 协议", "Model & Protocol")}</th>
              <th>${t("采购渠道", "Provider Channel")}</th>
              <th>${t("Input / Output Token", "In / Out Tokens")}</th>
              <th>${t("耗时 / 结算状态", "Latency / Settlement")}</th>
              <th>${t("关联已结算 ($)", "Settled Cost")}</th>
            </tr>
          </thead>
          <tbody>
            ${[
              [t("候选 01 (并发)", "Candidate 01 (Parallel)"), "gpt-5.2 (/v1/responses)", "OpenAI Direct", "3,420 / 680", "1,420 ms · recorded=true", "$0.015350"],
              [t("候选 02 (并发)", "Candidate 02 (Parallel)"), "deepseek-r1 (/v1/chat/completions)", "DeepSeek Official", "3,420 / 910", "1,890 ms · recorded=true", "$0.002940"],
              [t("候选 03 (并发)", "Candidate 03 (Parallel)"), "gemini-2.5-pro (/v1beta)", "Google Gemini", "3,420 / 610", "1,310 ms · recorded=true", "$0.007325"],
              [t("综合融合 (Synthesizer)", "Synthesizer Fusion"), "claude-sonnet-4-5 (/v1/messages)", "Anthropic Enterprise", "2,850 / 510", "1,640 ms · recorded=true", "$0.016205"],
            ]
              .map(
                ([st, mod, ch, tok, stat, usd]) => `
              <tr>
                <td><span class="pill pill-purple">${st}</span></td>
                <td class="mono" style="font-weight:600;">${mod}</td>
                <td>${ch}</td>
                <td class="mono">${tok}</td>
                <td class="mono" style="color:#475569;">${stat}</td>
                <td class="mono" style="font-weight:700;color:#0f172a;">${usd}</td>
              </tr>`,
              )
              .join("")}
          </tbody>
        </table>
      </div>

      <div class="card" style="padding:14px 18px;background:#faf5ff;border-color:#e9d5ff;display:flex;justify-content:space-between;align-items:center;">
        <div style="font-size:12.5px;color:#4c1d95;">
          <strong>${t("编排报告与预算风控：", "Audit & Budget Guard:")}</strong>
          ${t(
            "执行明细报告已持久化留存，且严格沿用平台统一的成员/项目美元上限（拒绝客户端参数私自越权覆写）。",
            "Execution trace durably archived; budget enforcement stays strictly governed by admin member/project USD caps.",
          )}
        </div>
        <span class="mono" style="font-size:11.5px;color:#6d28d9;">Auto Mode · 3/3 Healthy</span>
      </div>
    `,
  });

  // 5. API Keys & Hard USD Quotas
  const keysHtml = renderShell({
    locale,
    activeKey: "keys",
    pageTitle: t("API 密钥与美元消费上限", "API Keys & Hard USD Spend Limits"),
    headButtons: `
      <span class="btn-ghost">${t("⚙ 默认成员上限策略", "⚙ Default Spend Caps")}</span>
      <span class="btn-primary">${t("+ 新建项目 Key", "+ Create Project Key")}</span>
    `,
    bodyHtml: `
      <div class="filter-bar">
        <div class="search-input">${t("按成员名称、Project 或 sk-lyra-... 前缀过滤...", "Search by member, Project, or sk-lyra-... key prefix...")}</div>
        <span class="btn-ghost">${t("来源: 含 Harness SSO 自动配发密钥", "Includes Harness SSO-provisioned keys")}</span>
      </div>
      <div class="tbl-wrap">
        <table>
          <thead>
            <tr>
              <th>API Key</th>
              <th>${t("类型", "Scope")}</th>
              <th>${t("归属成员 / 安装实例", "Owner / Installation")}</th>
              <th>${t("日用量 / 上限", "Daily / Cap")}</th>
              <th>${t("30 日累计 / 硬上限", "30d / Hard Cap")}</th>
              <th>${t("状态", "Status")}</th>
              <th>${t("凭据属性", "Security")}</th>
            </tr>
          </thead>
          <tbody>
            ${[
              ["sk-lyra-9f2a...48c1", t("项目", "Project"), t("SkyMythos Harness 主安装", "SkyMythos Harness Prod"), "$142.80 / $300", "$2,190.00 / $5,000", true, "installation-scoped"],
              ["sk-lyra-7b4c...19f0", t("项目", "Project"), t("SRE Autopilot 值班通道", "SRE Autopilot On-Call"), "$48.20 / $100", "$1,120.40 / $2,000", true, "project-bound"],
              ["sk-lyra-3d1e...88a2", t("个人", "Personal"), t("林牧 · 架构师 (OIDC)", "Lin Mu · Architect (OIDC)"), "$24.50 / $50", "$612.80 / $1,000", true, "sso-bound"],
              ["sk-lyra-5e8b...21d4", t("个人", "Personal"), t("陈默 · 研发负责人 (OIDC)", "Chen Mo · R&D Lead (OIDC)"), "$18.90 / $50", "$486.20 / $1,000", true, "sso-bound"],
              ["sk-lyra-2a6d...90c3", t("个人", "Personal"), t("周敏 · 财务内审专员", "Zhou Min · Finance Audit"), "$9.40 / $30", "$214.60 / $500", true, "user-default"],
            ]
              .map(
                ([key, typ, own, d, m, on, sec]) => `
              <tr>
                <td>
                  <div class="mono" style="font-weight:700;color:#0f172a;">${key}</div>
                </td>
                <td><span class="pill ${typ === "项目" || typ === "Project" ? "pill-blue" : "pill-gray"}">${typ}</span></td>
                <td>${own}</td>
                <td class="mono">${d}</td>
                <td class="mono" style="font-weight:600;">${m}</td>
                <td><span class="pill pill-green">${on ? t("启用", "Active") : t("停用", "Disabled")}</span></td>
                <td class="mono" style="font-size:11px;color:#64748b;">${sec}</td>
              </tr>`,
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `,
  });

  // 6. Billing & Synchronous Settlement Health
  const billingHtml = renderShell({
    locale,
    activeKey: "billing",
    pageTitle: t("消费账单与同步结算监控", "Usage Billing & Sync Settlement"),
    headButtons: `
      <span class="btn-ghost">GET /api/v1/billing/records</span>
      <span class="btn-primary">${t("按月 / 按日聚合 (Asia/Shanghai)", "Day / Month IANA Tz")}</span>
    `,
    bodyHtml: `
      <div class="filter-bar">
        <div>
          <span style="font-size:13px;font-weight:600;color:#0f172a;">${t("按平台 IANA 时区聚合：", "Aggregated by Platform IANA Timezone:")}</span>
          <span class="mono" style="margin-left:6px;color:#6d28d9;font-weight:600;">Asia/Shanghai</span>
        </div>
        <div class="head-btns">
          <span class="pill pill-purple">${t("按日 · 2026-12-01 ~ 12-11", "Daily · 2026-12-01 ~ 12-11")}</span>
          <span class="btn-ghost">${t("权限范围：全平台汇总（Admin）", "Scope: Platform-Wide (Admin)")}</span>
        </div>
      </div>

      <div class="tbl-wrap" style="margin-bottom:18px;">
        <table>
          <thead>
            <tr>
              <th>${t("统计周期（period_start ~ end）", "Period (start ~ end)")}</th>
              <th>${t("总请求数", "Requests")}</th>
              <th>${t("输入 Token", "Input Tokens")}</th>
              <th>${t("输出 Token", "Output Tokens")}</th>
              <th>${t("十进制结算金额 (USD)", "Settled amount_usd")}</th>
            </tr>
          </thead>
          <tbody>
            ${[
              ["2026-12-11 ~ 2026-12-11", "184,290", "91,420,800", "24,185,400", "$612.482910"],
              ["2026-12-10 ~ 2026-12-10", "176,840", "88,104,200", "22,940,120", "$584.129400"],
              ["2026-12-09 ~ 2026-12-09", "169,310", "82,450,900", "21,610,080", "$549.884210"],
              ["2026-12-08 ~ 2026-12-08", "158,920", "77,910,300", "19,840,550", "$518.640150"],
              ["2026-12-07 ~ 2026-12-07", "112,480", "54,290,100", "14,120,900", "$362.910480"],
            ]
              .map(
                ([p, r, i, o, a]) => `
              <tr>
                <td class="mono" style="font-weight:600;">${p}</td>
                <td class="mono">${r}</td>
                <td class="mono">${i}</td>
                <td class="mono">${o}</td>
                <td class="mono" style="font-weight:700;color:#15803d;">${a}</td>
              </tr>`,
              )
              .join("")}
          </tbody>
        </table>
      </div>

      <div class="kpi-row">
        <div class="kpi-cell">
          <div class="kpi-label">${t("同步用量落账确认率", "Sync Billing Ack Rate")}</div>
          <div class="kpi-val" style="font-size:21px;">100% / Sync</div>
          <div class="kpi-foot">${t("非流式与流式均等待确认入账后完结请求", "Awaits authoritative commit before success")}</div>
        </div>
        <div class="kpi-cell">
          <div class="kpi-label">${t("成员与项目预算硬拦截", "Hard USD Budget Guard")}</div>
          <div class="kpi-val" style="font-size:21px;">Active</div>
          <div class="kpi-foot">${t("超支在发起上游推理前即时拦截，防账单失控", "Blocks overspend prior to upstream routing")}</div>
        </div>
        <div class="kpi-cell">
          <div class="kpi-label">${t("权限与路由配置同步状态", "Routing & Policy Sync")}</div>
          <div class="kpi-val" style="font-size:21px;">Synced / Healthy</div>
          <div class="kpi-foot">${t("数据与配置隔离，保障高并发路由毫秒级生效", "Clean isolation with millisecond propagation")}</div>
        </div>
      </div>
    `,
  });

  return [
    { file: "console-overview.png", html: overviewHtml },
    { file: "providers-ledger.png", html: providersHtml },
    { file: "model-catalog-v1.png", html: catalogHtml },
    { file: "lyra-orchestration-detail.png", html: lyraHtml },
    { file: "api-keys-quotas.png", html: keysHtml },
    { file: "billing-audit-health.png", html: billingHtml },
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
      console.log(`Generated lyra-whitepaper/${locale}/${item.file}`);
    }
    await context.close();
  }
} finally {
  await browser.close();
}
