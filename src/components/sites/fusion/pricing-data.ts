import type { Locale } from "@/lib/i18n";

export type SuiteIconKey =
  | "bot"
  | "workflow"
  | "users"
  | "book"
  | "zap"
  | "message"
  | "cpu"
  | "shield";

export type SuiteChipItem = {
  id: string;
  label: string;
  icon: SuiteIconKey;
  tag?: string;
};

export type PlanChecklistItem = {
  label: string;
  included: boolean;
  note?: string;
  tip?: string;
};

export type PricingPlanCard = {
  id: "byoc" | "saas";
  name: string;
  modeSubtitle: string;
  statusTag?: string;
  badge?: string;
  featured?: boolean;
  incoming?: boolean;
  priceLabel: string;
  priceUnit: string;
  tagline: string;
  primaryCta: string;
  primaryHref: string;
  secondaryActions: { label: string; href: string }[];
  noticeTitle: string;
  noticeText: string;
  primaryGroupTitle: string;
  primaryItems: PlanChecklistItem[];
};

export type ComparisonCellStatus = "included" | "excluded" | "incoming" | "custom";

export type ComparisonCell = {
  status: ComparisonCellStatus;
  text: string;
  badge?: string;
};

export type ComparisonRow = {
  feature: string;
  tip?: string;
  byoc: ComparisonCell;
  saas: ComparisonCell;
};

export type ComparisonGroup = {
  id: "delivery" | "suite" | "connectivity" | "governance";
  title: string;
  tag?: string;
  rows: ComparisonRow[];
};

export type ComparisonMatrix = {
  title: string;
  subtitle: string;
  featureColLabel: string;
  byocColLabel: string;
  byocColSub: string;
  saasColLabel: string;
  saasColSub: string;
  groups: ComparisonGroup[];
};

export type PrivateArchitectureBanner = {
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
};

export type OpenSourceTierCard = {
  id: "solir" | "ai-gateway";
  name: string;
  license: string;
  priceLabel: string;
  priceUnit: string;
  tagline: string;
  highlights: string[];
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  tertiaryLabel?: string;
  tertiaryHref?: string;
};

export type OpenSourcePricingSection = {
  eyebrow: string;
  title: string;
  subtitle: string;
  cards: OpenSourceTierCard[];
};

export type PricingCopy = {
  eyebrow: string;
  title: string;
  subtitle: string;
  openSource: OpenSourcePricingSection;
  enterpriseHeading: string;
  enterpriseSubtitle: string;
  suiteHeading: string;
  suitePrimaryChips: SuiteChipItem[];
  suiteSecondaryChips: SuiteChipItem[];
  plans: PricingPlanCard[];
  comparison: ComparisonMatrix;
  privateBanner: PrivateArchitectureBanner;
  footnote: string;
  overview: {
    titleLine1: string;
    titleLine2: string;
    linkLabel: string;
    items: { name: string; basis: string }[];
  };
};

const zhPricing: PricingCopy = {
  eyebrow: "定价与开源授权",
  title: "开源核心永久免费自托管，企业 Harness 按需授权",
  subtitle:
    "Solir 与 AI-Gateway 遵循开源协议免费自托管；面向企业组织级协作与隔离沙箱交付的 SkyMythos Harness 提供 BYOC 私有云软件授权与全托管 SaaS（InComing）。",
  openSource: {
    eyebrow: "OPEN SOURCE · 永久免费自托管",
    title: "开源产品（Solir 与 AI-Gateway）",
    subtitle:
      "面向个人开发者、开源社区与自建基础设施团队。无节点或用户数限制，直接从 GitHub 获取完整源码部署运行。",
    cards: [
      {
        id: "solir",
        name: "Solir",
        license: "Apache-2.0",
        priceLabel: "¥0 / 永久免费",
        priceUnit: "开源自托管 · 本地优先多端工作台",
        tagline:
          "开源多 Agent CLI 的 ADE（支持 Claude Code、Codex、Gemini CLI、Grok），覆盖 macOS、Windows/Linux、iOS、Android 与 Web，支持无云 PQC P2P。",
        highlights: [
          "INV-12 零侵入临时隔离运行，不修改本机 CLI 配置",
          "Iroh 1.x 去中心化 P2P + ML-KEM-1024 抗量子端到端加密",
          "支持 skybot employee export 导出，无缝导入 Harness",
        ],
        primaryLabel: "前往 GitHub 获取源码",
        primaryHref: "https://github.com/SkyMythos-ai/skybot",
        secondaryLabel: "了解 Solir 产品详情",
        secondaryHref: "/solir",
      },
      {
        id: "ai-gateway",
        name: "AI-Gateway",
        license: "AGPL-3.0-only",
        priceLabel: "¥0 / 永久免费",
        priceUnit: "开源自托管 · Rust 网关 + Go 控制面",
        tagline:
          "集 Rust 高性能推理代理、Lyra 多模型编排引擎与 Go/React 控制台于一体的开源 LLM 网关，原生支持多协议与同步幂等用量结算。",
        highlights: [
          "OpenAI、Anthropic、Gemini 与 Decision 全协议兼容路由",
          "Lyra 引擎支持 Composition 合成与 Auto 自动选路（lyra/<slug>）",
          "Docker Compose 两条命令启动（make up && make smoke）",
        ],
        primaryLabel: "前往 GitHub 获取源码",
        primaryHref: "https://github.com/apigo-labs/ai-gateway",
        secondaryLabel: "了解 AI-Gateway 详情",
        secondaryHref: "/ai-gateway",
        tertiaryLabel: "访问云端 MaaS (apigo.ai)",
        tertiaryHref: "https://apigo.ai",
      },
    ],
  },
  enterpriseHeading: "SkyMythos Harness · 企业商业版交付模式",
  enterpriseSubtitle:
    "在开源底座之上，为企业提供 7×24 托管智能体、K8s/E2B 隔离沙箱、企业知识库与统一审计治理。",
  suiteHeading: "同一套核心底座，内置完整企业智能体套件",
  suitePrimaryChips: [
    { id: "skybot", label: "SkyBot 项目协作空间", icon: "bot" },
    { id: "flows", label: "数字员工与研发工作流", icon: "workflow" },
  ],
  suiteSecondaryChips: [
    { id: "roles", label: "8 大岗位方案", icon: "users" },
    { id: "rag", label: "双模知识检索 RAG", icon: "book" },
    { id: "auto", label: "Autopilot（托管与编排）", icon: "zap" },
    { id: "im", label: "5 大办公 IM 协同", icon: "message", tag: "多端" },
    { id: "gateway", label: "5 类 Agent 运行时与网关", icon: "cpu" },
    { id: "sandbox", label: "云电脑、E2B 与零明文 Vault", icon: "shield" },
  ],
  plans: [
    {
      id: "byoc",
      name: "BYOC 模式",
      modeSubtitle: "Bring Your Own Cloud · 客户自有云环境",
      badge: "当前开放 · 企业首选",
      featured: true,
      priceLabel: "软件授权费用",
      priceUnit: "年度软件许可 · 资源部署在客户自有环境",
      tagline:
        "将控制面、知识库与执行沙箱部署在企业自有云服务器或专有集群内，仅收取软件授权费用，底层资源与模型算力由企业自主掌控。",
      primaryCta: "获取 BYOC 授权报价",
      primaryHref: "/poc?enquiry=enterprise",
      secondaryActions: [
        { label: "申请 POC 场景验证", href: "/poc" },
        { label: "查看详细功能对比", href: "/pricing#comparison" },
      ],
      noticeTitle: "纯软件授权许可，不捆绑资源溢价",
      noticeText:
        "仅收取年度软件授权费用；云服务器、存储与企业自有大模型 / API 调用均在贵司自有账户内独立结算。",
      primaryGroupTitle: "核心交付与企业级差异",
      primaryItems: [
        {
          label: "计费模式：仅收取软件授权费用（零算力溢价）",
          included: true,
          note: "年度软件授权",
        },
        {
          label: "资源归属：控制面、存储与沙箱运行于客户自有云",
          included: true,
          tip: "支持企业自有 Kubernetes、VPC 与专有云环境，核心业务数据不出企业网络边界。",
        },
        {
          label: "智能体底座：内置完整 SkyBot、8 大岗位员工与知识库 RAG",
          included: true,
        },
        {
          label: "私有模型：支持直连企业内网自部署大模型与自有网关",
          included: true,
          tip: "兼容 OpenAI Responses / Chat、Anthropic Messages 与 Embeddings 接口。",
        },
        {
          label: "网络边界：支持内网隔离部署、私有代码仓与内部系统直连",
          included: true,
        },
        {
          label: "企业治理：OTel 审计日志导出至自有栈 + 架构师拓扑支持",
          included: true,
          note: "BYOC 独享",
        },
      ],
    },
    {
      id: "saas",
      name: "SaaS 模式",
      statusTag: "InComing",
      modeSubtitle: "Fully Managed Cloud · 资源全部托管在我们这里",
      badge: "InComing · 即将推出",
      incoming: true,
      priceLabel: "全托管服务订阅",
      priceUnit: "InComing · 计算、存储与运行资源均由我们托管",
      tagline:
        "开箱即用的云端协作平台，控制面、向量知识存储、隔离执行沙箱与底层计算资源全部托管在我们这里，团队无需自建与运维基础设施。",
      primaryCta: "登记 SaaS 上线通知（InComing）",
      primaryHref: "/poc",
      secondaryActions: [
        { label: "现阶段咨询 BYOC 交付", href: "/poc?enquiry=enterprise" },
        { label: "查看详细功能对比", href: "/pricing#comparison" },
      ],
      noticeTitle: "全部底层资源由我们统一托管维护",
      noticeText:
        "平台运行集群、弹性沙箱环境、知识存储与版本升级均由 SkyMythos 托管运维，开通即可进入工作空间（InComing）。",
      primaryGroupTitle: "核心交付与云端托管范围",
      primaryItems: [
        {
          label: "计费模式：云端底层资源与平台一体化托管订阅",
          included: true,
          note: "InComing",
        },
        {
          label: "资源归属：控制面、存储与沙箱资源全部托管在我们这里",
          included: true,
          tip: "无需采购云服务器或维护 Kubernetes 集群，底层基础设施由官方统一承载。",
        },
        {
          label: "智能体底座：内置完整 SkyBot、8 大岗位员工与知识库 RAG",
          included: true,
        },
        {
          label: "私有模型：内置官方托管模型网关（不支持内网模型直连）",
          included: false,
          tip: "支持绑定公网大模型 API Key，但不直连企业内网自部署推理服务；内网模型直连请选择 BYOC。",
        },
        {
          label: "网络边界：企业内网离线部署或私有 VPC 局域网直连",
          included: false,
          tip: "SaaS 仅支持通过公网 HTTPS API / Webhook 连接外部系统，内网直连请选择 BYOC。",
        },
        {
          label: "企业治理：OTel 导出至客户内网监控栈与专属架构师规划",
          included: false,
          tip: "SaaS 提供云端工作空间审计视图与官方托管运维，不包含内网导出与专属架构师规划。",
        },
      ],
    },
  ],
  comparison: {
    title: "BYOC 与 SaaS 详细功能点对比",
    subtitle:
      "核心智能体与知识协作底座在两种模式下保持一致，核心差异集中在资源托管边界、内网模型与系统直连、审计导出以及架构师专属支持。",
    featureColLabel: "功能与边界维度",
    byocColLabel: "BYOC 模式",
    byocColSub: "软件授权费用 · 客户自有云",
    saasColLabel: "SaaS 模式",
    saasColSub: "全托管订阅 · 资源托管在我们这里",
    groups: [
      {
        id: "delivery",
        title: "交付架构与资源托管边界",
        rows: [
          {
            feature: "当前开放状态",
            byoc: { status: "included", text: "现已开放 · 支持 POC 场景验证" },
            saas: { status: "incoming", text: "InComing · 可预约上线通知" },
          },
          {
            feature: "计费与商业模式",
            byoc: { status: "included", text: "软件授权费用（年度许可）" },
            saas: { status: "incoming", text: "全托管服务订阅（含底层资源）" },
          },
          {
            feature: "控制面与数据库驻留",
            tip: "包含项目空间元数据、任务状态与知识索引数据库的运行位置。",
            byoc: { status: "included", text: "客户自有云 VPC / 本地集群" },
            saas: { status: "included", text: "全部托管在我们这里（官方云）" },
          },
          {
            feature: "隔离沙箱算力与对象存储",
            byoc: { status: "included", text: "运行并结算在客户自有云" },
            saas: { status: "included", text: "全部托管在我们这里（弹性供给）" },
          },
          {
            feature: "基础设施运维与版本升级",
            byoc: { status: "custom", text: "客户自主管控 + 官方升级包指导" },
            saas: { status: "included", text: "官方持续托管运维、备份与升级" },
          },
        ],
      },
      {
        id: "suite",
        title: "核心智能体与知识协作套件",
        tag: "底座能力共享",
        rows: [
          {
            feature: "SkyBot 项目空间与多轮独立执行 Thread",
            byoc: { status: "included", text: "完整支持" },
            saas: { status: "included", text: "完整支持" },
          },
          {
            feature: "8 大核心岗位数字员工模板与经验记忆召回",
            byoc: { status: "included", text: "全部 8 大岗位" },
            saas: { status: "included", text: "全部 8 大岗位" },
          },
          {
            feature: "阶段化研发任务与工作流 Tasks & Flows（可核查产物）",
            byoc: { status: "included", text: "完整支持" },
            saas: { status: "included", text: "完整支持" },
          },
          {
            feature: "三级企业知识库、双模检索与 LightRAG 段落溯源",
            byoc: { status: "included", text: "完整支持（数据不出自有云）" },
            saas: { status: "included", text: "完整支持（云端托管存储）" },
          },
          {
            feature: "Autopilot（Managed Agents、有状态 Sessions、Flows 与统一用量 Trace）",
            byoc: { status: "included", text: "完整支持" },
            saas: { status: "included", text: "完整支持" },
          },
          {
            feature: "企业内部能力市场（共享 Skill / MCP / Flow）",
            byoc: { status: "included", text: "组织级跨部门共享治理" },
            saas: { status: "included", text: "工作空间内共享复用" },
          },
        ],
      },
      {
        id: "connectivity",
        title: "大模型接入与内网系统连接",
        tag: "网络与模型边界差异",
        rows: [
          {
            feature: "公网商业大模型 API 接入",
            byoc: { status: "included", text: "自带 API Key（零算力溢价）" },
            saas: { status: "included", text: "官方托管模型配额或绑定自有 Key" },
          },
          {
            feature: "企业内网自部署开源 / 私有大模型直连",
            tip: "支持在企业内网不经公网直接调用自部署 vLLM / SGLang 等推理端点。",
            byoc: {
              status: "included",
              text: "原生支持内网推理端点直连",
              badge: "BYOC 独享",
            },
            saas: { status: "excluded", text: "不支持内网模型直连" },
          },
          {
            feature: "飞书 / Lark、企业微信、钉钉与 Slack 多端协同",
            byoc: { status: "included", text: "支持企业自建应用与私有回调" },
            saas: { status: "included", text: "官方托管应用授权接入" },
          },
          {
            feature: "内网隔离部署（Air-Gapped）与私有 Git / ERP 直连",
            tip: "无需将内网代码仓、ERP 或工单系统暴露到公网即可集成。",
            byoc: {
              status: "included",
              text: "支持纯内网离线部署与内网系统直连",
              badge: "BYOC 独享",
            },
            saas: { status: "excluded", text: "仅限公网可达 API / Webhook" },
          },
        ],
      },
      {
        id: "governance",
        title: "安全治理、审计导出与架构师支持",
        tag: "企业级治理差异",
        rows: [
          {
            feature: "云电脑（含休眠/冷唤醒）、本机连接器与无状态 E2B 沙箱",
            byoc: { status: "included", text: "客户集群与零明文 Vault Gateway" },
            saas: { status: "included", text: "官方托管多租户隔离沙箱" },
          },
          {
            feature: "企业统一身份认证（OIDC / SSO）与权限分级",
            byoc: { status: "included", text: "企业内网 IdP 对接与跨部门分级 RBAC" },
            saas: { status: "included", text: "标准 OIDC / SSO 与空间成员角色" },
          },
          {
            feature: "OpenTelemetry 全链路审计导出至自有监控栈",
            tip: "将执行追踪、模型调用与工具日志实时推送至企业自有 SIEM / APM。",
            byoc: {
              status: "included",
              text: "实时导出至客户自有监控与审计平台",
              badge: "BYOC 独享",
            },
            saas: { status: "excluded", text: "仅提供云端工作空间审计视图" },
          },
          {
            feature: "解决方案架构师拓扑规划、POC 陪跑与定制集成支持",
            byoc: {
              status: "included",
              text: "专属架构师拓扑评估与升级保障",
              badge: "BYOC 独享",
            },
            saas: { status: "excluded", text: "标准在线文档与工单支持" },
          },
        ],
      },
    ],
  },
  privateBanner: {
    title: "BYOC 私有云架构评估与场景试点",
    description:
      "现阶段企业可直接通过 BYOC 模式在自有云环境落地，并支持围绕 1–2 个真实业务场景先行开展 POC 验证；解决方案架构师将与贵司技术团队逐项核对网络边界、SSO 对接与资源规划。",
    primaryLabel: "咨询 BYOC 授权与试点",
    primaryHref: "/poc?enquiry=enterprise",
    secondaryLabel: "查看私有化部署前置清单",
    secondaryHref: "/docs/private-deployment",
  },
  footnote:
    "BYOC 模式按软件授权许可计费，基础设施与模型算力归属客户自有环境；SaaS 模式（InComing）将由我们统一托管全部运行与存储资源。",
  overview: {
    titleLine1: "开源核心免费自托管，",
    titleLine2: "企业 Harness 按需授权。",
    linkLabel: "查看开源与 BYOC / SaaS 定价对比",
    items: [
      { name: "开源产品（Solir & AI-Gateway）", basis: "Apache-2.0 / AGPL-3.0 · 永久免费自托管运行" },
      { name: "SkyMythos Harness · BYOC 模式", basis: "客户自有云部署 · 仅收取软件授权费用" },
      { name: "SkyMythos Harness · SaaS（InComing）", basis: "资源全部托管在我们这里 · 免运维云端交付" },
    ],
  },
};

const enPricing: PricingCopy = {
  eyebrow: "PRICING & OPEN-SOURCE LICENSING",
  title: "Free open-source foundations. Flexible enterprise licensing.",
  subtitle:
    "Self-host Solir and AI-Gateway free under open-source licenses. Scale into SkyMythos Harness with BYOC software licensing in your cloud or upcoming managed SaaS (InComing).",
  openSource: {
    eyebrow: "OPEN SOURCE · FREE TO SELF-HOST",
    title: "Open-Source Products (Solir & AI-Gateway)",
    subtitle:
      "Built for developers, open-source teams, and self-hosted infrastructure—zero seat fees or token markups.",
    cards: [
      {
        id: "solir",
        name: "Solir",
        license: "Apache-2.0",
        priceLabel: "$0 / Free Forever",
        priceUnit: "Open Source · Local-First Multi-Agent CLI ADE",
        tagline:
          "Orchestrate Claude Code, Codex, Gemini CLI, and Grok across macOS, Windows/Linux, iOS, Android, and Web with zero-cloud PQC P2P.",
        highlights: [
          "INV-12 ephemeral isolation keeps personal CLI configs untouched",
          "Iroh 1.x zero-cloud P2P + ML-KEM-1024 post-quantum E2EE",
          "Export proven employees via skybot.bundle/v1 into Harness",
        ],
        primaryLabel: "View on GitHub",
        primaryHref: "https://github.com/SkyMythos-ai/skybot",
        secondaryLabel: "Explore Solir",
        secondaryHref: "/solir",
      },
      {
        id: "ai-gateway",
        name: "AI-Gateway",
        license: "AGPL-3.0-only",
        priceLabel: "$0 / Free Forever",
        priceUnit: "Open Source · Rust Proxy + Go Control Plane",
        tagline:
          "High-performance Rust LLM inference gateway, Lyra orchestration engine, and Go/React FinOps console with synchronous usage settlement.",
        highlights: [
          "OpenAI, Anthropic, Gemini & Decision protocol routing",
          "Lyra Composition & Auto routing exposed as lyra/<slug>",
          "2-command Docker Compose deployment (make up && make smoke)",
        ],
        primaryLabel: "View on GitHub",
        primaryHref: "https://github.com/apigo-labs/ai-gateway",
        secondaryLabel: "Explore AI-Gateway",
        secondaryHref: "/ai-gateway",
        tertiaryLabel: "Cloud MaaS (apigo.ai)",
        tertiaryHref: "https://apigo.ai",
      },
    ],
  },
  enterpriseHeading: "SkyMythos Harness · Enterprise Editions",
  enterpriseSubtitle:
    "Add 7×24 Managed Agents, K8s/E2B isolated sandboxes, LightRAG enterprise knowledge, and OIDC/OTel governance.",
  suiteHeading: "One unified platform, the complete enterprise AI suite",
  suitePrimaryChips: [
    { id: "skybot", label: "SkyBot Workspace", icon: "bot" },
    { id: "flows", label: "AI Employees & Flows", icon: "workflow" },
  ],
  suiteSecondaryChips: [
    { id: "roles", label: "8 Role Templates", icon: "users" },
    { id: "rag", label: "Dual-Mode RAG", icon: "book" },
    { id: "auto", label: "Autopilot (Agents & Flows)", icon: "zap" },
    { id: "im", label: "5 Enterprise IM Channels", icon: "message", tag: "Multi-IM" },
    { id: "gateway", label: "5 Runtimes & Gateway", icon: "cpu" },
    { id: "sandbox", label: "Cloud Computer & Vault", icon: "shield" },
  ],
  plans: [
    {
      id: "byoc",
      name: "BYOC Mode",
      modeSubtitle: "Bring Your Own Cloud · Customer-Hosted",
      badge: "Available Now · Recommended",
      featured: true,
      priceLabel: "Software License Fee",
      priceUnit: "Annual software license · Hosted in your cloud",
      tagline:
        "Deploy the control plane, knowledge store and sandboxes inside your own VPC or cluster. Pay strictly for the software license while keeping infrastructure and LLM compute on your own cloud accounts.",
      primaryCta: "Request BYOC License Quote",
      primaryHref: "/poc?enquiry=enterprise",
      secondaryActions: [
        { label: "Request a Scoped POC", href: "/poc" },
        { label: "Compare All Features", href: "/pricing#comparison" },
      ],
      noticeTitle: "Software License Only, Zero Compute Markup",
      noticeText:
        "Billed strictly as an annual software license. Cloud servers, storage and LLM token usage remain directly on your own infrastructure accounts.",
      primaryGroupTitle: "Core Delivery & Enterprise Differentiators",
      primaryItems: [
        {
          label: "Billing: software license fee only (zero compute markup)",
          included: true,
          note: "Annual license",
        },
        {
          label: "Resources: control plane, storage & sandboxes in your cloud",
          included: true,
          tip: "Runs on customer-owned Kubernetes and private clouds so core business data never leaves your boundary.",
        },
        {
          label: "Core suite: full SkyBot, 8 role AI employees & LightRAG",
          included: true,
        },
        {
          label: "Private LLMs: direct connection to intranet self-hosted models",
          included: true,
          tip: "Compatible with OpenAI Responses / Chat, Anthropic Messages and Embeddings APIs.",
        },
        {
          label: "Network: air-gapped deployment & direct intranet Git / ERP access",
          included: true,
        },
        {
          label: "Governance: OTel audit export to your stack + architect support",
          included: true,
          note: "BYOC exclusive",
        },
      ],
    },
    {
      id: "saas",
      name: "SaaS Mode",
      statusTag: "InComing",
      modeSubtitle: "Fully Managed Cloud · All Resources Hosted by Us",
      badge: "InComing",
      incoming: true,
      priceLabel: "Managed Subscription",
      priceUnit: "InComing · Compute, storage & runtime hosted by us",
      tagline:
        "Turnkey cloud workspaces where the control plane, vector knowledge storage, isolated sandboxes and underlying compute resources are all hosted and operated by us.",
      primaryCta: "Register for SaaS Updates (InComing)",
      primaryHref: "/poc",
      secondaryActions: [
        { label: "Deploy Now via BYOC", href: "/poc?enquiry=enterprise" },
        { label: "Compare All Features", href: "/pricing#comparison" },
      ],
      noticeTitle: "End-to-End Infrastructure Hosted by Us",
      noticeText:
        "SkyMythos hosts and maintains the runtime clusters, elastic sandboxes, knowledge storage and platform upgrades—no infrastructure to manage (InComing).",
      primaryGroupTitle: "Core Delivery & Cloud Hosting Scope",
      primaryItems: [
        {
          label: "Billing: unified cloud resource & platform subscription",
          included: true,
          note: "InComing",
        },
        {
          label: "Resources: control plane, storage & sandboxes all hosted by us",
          included: true,
          tip: "No cloud servers to provision or Kubernetes clusters to operate—all runtime infrastructure runs in our managed cloud.",
        },
        {
          label: "Core suite: full SkyBot, 8 role AI employees & LightRAG",
          included: true,
        },
        {
          label: "Private LLMs: managed cloud gateway (no intranet LLM direct link)",
          included: false,
          tip: "Supports public LLM API keys, while direct links to intranet self-hosted models require BYOC.",
        },
        {
          label: "Network: air-gapped deployment or private VPC intranet link",
          included: false,
          tip: "SaaS connects via public HTTPS APIs and webhooks; intranet connectivity requires BYOC.",
        },
        {
          label: "Governance: OTel export to internal SIEM & dedicated architect review",
          included: false,
          tip: "SaaS provides built-in cloud audit views and managed platform operations.",
        },
      ],
    },
  ],
  comparison: {
    title: "BYOC vs. SaaS Feature & Boundary Comparison",
    subtitle:
      "Both models share the same core AI agent and knowledge suite, differing in resource hosting ownership, intranet LLM & system connectivity, OTel audit exports and architect support.",
    featureColLabel: "Capability & Boundary",
    byocColLabel: "BYOC Mode",
    byocColSub: "Software license · Your cloud",
    saasColLabel: "SaaS Mode",
    saasColSub: "Managed subscription · Hosted by us",
    groups: [
      {
        id: "delivery",
        title: "Delivery Architecture & Resource Hosting",
        rows: [
          {
            feature: "Availability",
            byoc: { status: "included", text: "Available now · Supports scoped POC" },
            saas: { status: "incoming", text: "InComing · Early interest registration" },
          },
          {
            feature: "Pricing & Licensing Model",
            byoc: { status: "included", text: "Software license fee (annual)" },
            saas: { status: "incoming", text: "Managed subscription (resources included)" },
          },
          {
            feature: "Control Plane & Database Residency",
            tip: "Where workspace metadata, task state and knowledge indexes reside.",
            byoc: { status: "included", text: "Customer VPC / on-premises cluster" },
            saas: { status: "included", text: "All hosted by us (managed cloud)" },
          },
          {
            feature: "Isolated Sandbox Compute & Object Storage",
            byoc: { status: "included", text: "Runs & billed in your own cloud" },
            saas: { status: "included", text: "All hosted by us (elastic provisioning)" },
          },
          {
            feature: "Infrastructure Ops & Platform Upgrades",
            byoc: { status: "custom", text: "Customer-operated + release guidance" },
            saas: { status: "included", text: "Continuously operated, backed up & upgraded by us" },
          },
        ],
      },
      {
        id: "suite",
        title: "Core AI Agent & Knowledge Suite",
        tag: "Shared Core Suite",
        rows: [
          {
            feature: "SkyBot Project Spaces & Isolated Execution Threads",
            byoc: { status: "included", text: "Full support" },
            saas: { status: "included", text: "Full support" },
          },
          {
            feature: "8 Role-Based AI Employee Templates & Memory Recall",
            byoc: { status: "included", text: "All 8 roles" },
            saas: { status: "included", text: "All 8 roles" },
          },
          {
            feature: "Staged Tasks & Flows with Reviewable Artifacts",
            byoc: { status: "included", text: "Full support" },
            saas: { status: "included", text: "Full support" },
          },
          {
            feature: "3-Tier Knowledge Base, Dual-Mode Search & LightRAG Citations",
            byoc: { status: "included", text: "Full support (stays in your cloud)" },
            saas: { status: "included", text: "Full support (hosted cloud storage)" },
          },
          {
            feature: "Autopilot (Managed Agents, Stateful Sessions, Flows & Unified Usage)",
            byoc: { status: "included", text: "Full support" },
            saas: { status: "included", text: "Full support" },
          },
          {
            feature: "Internal Skill, MCP & Flow Marketplace",
            byoc: { status: "included", text: "Organization-wide cross-team governance" },
            saas: { status: "included", text: "Workspace-scoped sharing & reuse" },
          },
        ],
      },
      {
        id: "connectivity",
        title: "Model Connectivity & Intranet Integration",
        tag: "Network & Model Boundary",
        rows: [
          {
            feature: "Commercial Cloud LLM APIs",
            byoc: { status: "included", text: "BYO API key (zero token markup)" },
            saas: { status: "included", text: "Hosted model quota or BYO API key" },
          },
          {
            feature: "Intranet Self-Hosted Open-Weight / Private LLMs",
            tip: "Connect directly to internal vLLM / SGLang endpoints without traversing public internet.",
            byoc: {
              status: "included",
              text: "Native direct link to intranet inference",
              badge: "BYOC only",
            },
            saas: { status: "excluded", text: "No intranet model direct link" },
          },
          {
            feature: "Lark / Feishu, WeCom, DingTalk & Slack Collaboration",
            byoc: { status: "included", text: "Self-hosted app & private callbacks" },
            saas: { status: "included", text: "Official hosted app OAuth connection" },
          },
          {
            feature: "Air-Gapped Deployment & Intranet Git / ERP Direct Access",
            tip: "Integrate internal Git repos, ERP and ticketing without exposing them publicly.",
            byoc: {
              status: "included",
              text: "Air-gapped & direct intranet system access",
              badge: "BYOC only",
            },
            saas: { status: "excluded", text: "Public HTTPS APIs & webhooks only" },
          },
        ],
      },
      {
        id: "governance",
        title: "Security Governance, Audit & Architect Support",
        tag: "Enterprise Governance",
        rows: [
          {
            feature: "Cloud Computer, Local Connector & Stateless E2B Sandboxes",
            byoc: { status: "included", text: "Your cluster + Zero-Plaintext Vault Gateway" },
            saas: { status: "included", text: "Managed multi-tenant isolated sandboxes" },
          },
          {
            feature: "Enterprise OIDC / SSO & Tiered Access Control",
            byoc: { status: "included", text: "Internal IdP sync & cross-department RBAC" },
            saas: { status: "included", text: "Standard OIDC / SSO & workspace roles" },
          },
          {
            feature: "OpenTelemetry Trace & Audit Export to Your SIEM / APM",
            tip: "Stream execution traces, model usage and tool logs to your internal observability stack.",
            byoc: {
              status: "included",
              text: "Real-time export to customer observability stack",
              badge: "BYOC only",
            },
            saas: { status: "excluded", text: "Cloud workspace audit views only" },
          },
          {
            feature: "Solutions Architect Topology Review & Custom Integration",
            byoc: {
              status: "included",
              text: "Dedicated architect review & upgrade support",
              badge: "BYOC only",
            },
            saas: { status: "excluded", text: "Standard docs & ticket support" },
          },
        ],
      },
    ],
  },
  privateBanner: {
    title: "BYOC Cloud Architecture Review & Scoped POC",
    description:
      "Deploy immediately in your own cloud under BYOC licensing, or start with a 1–2 workflow POC. Work directly with our solutions architects to align on VPC boundaries, OIDC / SSO integration and resource sizing.",
    primaryLabel: "Discuss BYOC & POC",
    primaryHref: "/poc?enquiry=enterprise",
    secondaryLabel: "Private deployment checklist",
    secondaryHref: "/docs/private-deployment",
  },
  footnote:
    "BYOC Mode covers software licensing only while infrastructure and model compute stay in your cloud; SaaS Mode (InComing) hosts all runtime and storage resources on our managed infrastructure.",
  overview: {
    titleLine1: "Free open-source stack,",
    titleLine2: "or enterprise Harness.",
    linkLabel: "Compare open source, BYOC & SaaS",
    items: [
      { name: "Open Source (Solir & AI-Gateway)", basis: "Apache-2.0 / AGPL-3.0 · Free self-hosted forever" },
      { name: "SkyMythos Harness · BYOC", basis: "Deployed in your cloud · Software license fee only" },
      { name: "SkyMythos Harness · SaaS (InComing)", basis: "All resources hosted by us · Zero ops to manage" },
    ],
  },
};

export function getPricingCopy(locale: Locale = "en"): PricingCopy {
  return locale === "zh" ? zhPricing : enPricing;
}
