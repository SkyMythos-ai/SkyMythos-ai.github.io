import type { Locale } from "@/lib/i18n";

export type FlagshipSlug = "solir" | "ai-gateway" | "harness";

export type ProductEditionKind = "opensource" | "enterprise";

export type ProductLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type ProductFeature = {
  title: string;
  description: string;
  tag?: string;
};

export type ArchitectureRow = {
  layer: string;
  tech: string;
  responsibility: string;
};

export type QuickStartCommand = {
  label: string;
  code: string;
};

export type BoundaryRow = {
  dimension: string;
  ossValue: string;
  enterpriseValue: string;
};

export type FlagshipProduct = {
  slug: FlagshipSlug;
  name: string;
  layerLabel: string;
  edition: ProductEditionKind;
  editionBadge: string;
  licenseLabel: string;
  shortTagline: string;
  heroTitle: string;
  heroDescription: string;
  portfolioSummary: string;
  highlights: string[];
  route: string;
  docsRoute: string;
  githubUrl?: string;
  maasUrl?: string;
  primaryCta: ProductLink;
  secondaryCta: ProductLink;
  tertiaryCta?: ProductLink;
  featuresTitle: string;
  featuresSubtitle: string;
  features: ProductFeature[];
  architectureTitle: string;
  architectureSubtitle: string;
  architectureHeaders: { layer: string; tech: string; responsibility: string };
  architectureRows: ArchitectureRow[];
  quickStartTitle: string;
  quickStartSubtitle: string;
  quickStartCommands: QuickStartCommand[];
  boundaryTitle?: string;
  boundarySubtitle?: string;
  boundaryHeaders?: { dimension: string; oss: string; enterprise: string };
  boundaryRows?: BoundaryRow[];
  upgradeNote?: {
    title: string;
    description: string;
    command: string;
  };
};

export type StackSynergyStep = {
  step: string;
  productSlug: FlagshipSlug;
  productName: string;
  badge: string;
  role: string;
  handoff: string;
  route: string;
};

export type StackSynergyCopy = {
  title: string;
  subtitle: string;
  steps: StackSynergyStep[];
};

const enProducts: FlagshipProduct[] = [
  {
    slug: "solir",
    name: "Solir",
    layerLabel: "01 · Developer ADE",
    edition: "opensource",
    editionBadge: "Open Source · Apache-2.0",
    licenseLabel: "Apache-2.0",
    shortTagline: "Open-source multi-Agent CLI ADE & local-first workbench",
    heroTitle: "Orchestrate every Agent CLI in one local-first ADE.",
    heroDescription:
      "Solir (solird daemon, slr CLI, @solir/stave kernel) is an open-source multi-Agent CLI Agent Development Environment. Run Claude Code, OpenAI Codex, Gemini CLI, and Grok side by side with zero-intrusion config isolation, post-quantum encrypted P2P sync, and 5 native clients + Web.",
    portfolioSummary:
      "Open-source multi-Agent CLI ADE unifying Claude Code, Codex, Gemini CLI, and Grok across 5 native clients and Web with zero-cloud PQC P2P.",
    highlights: [
      "Claude Code, Codex, Gemini CLI & Grok orchestration",
      "INV-12 ephemeral isolation (never mutates ~/.claude or ~/.codex)",
      "1 Core · 5 Native Clients (macOS, Win/Linux, iOS, Android) + Web",
      "Iroh 1.x zero-cloud P2P with ML-KEM-1024 + X25519 E2EE",
    ],
    route: "/solir",
    docsRoute: "/docs/solir",
    githubUrl: "https://github.com/SkyMythos-ai/skybot",
    primaryCta: {
      label: "View on GitHub",
      href: "https://github.com/SkyMythos-ai/skybot",
      external: true,
    },
    secondaryCta: {
      label: "Quick Start Docs",
      href: "/docs/solir",
    },
    tertiaryCta: {
      label: "Open Source vs Enterprise",
      href: "/pricing",
    },
    featuresTitle: "Engineered for local speed, cryptographic rigor, and native ergonomics",
    featuresSubtitle:
      "Every architectural invariant (INV-01 through INV-13) is machine-verified across Go, Rust, and TypeScript.",
    features: [
      {
        title: "Zero-Intrusion Multi-CLI Orchestration",
        tag: "INV-12",
        description:
          "Launch Claude Code, Codex, Gemini CLI, and Grok from one unified workbench. Ephemeral per-run configs stay strictly in ~/.solir/runs/<runId>/ephemeral/, leaving your personal ~/.claude, ~/.codex, ~/.gemini, and ~/.grok untouched.",
      },
      {
        title: "Monotonic Capability Cache & Binary Bus",
        tag: "INV-05",
        description:
          "Control plane solird probes CLI flags via agent-compat.json and streams causal {epoch, seq} events over a compact [u8 kind][u32 len][payload] binary bus with 64 KiB+ attachment offloading (solir://).",
      },
      {
        title: "1 Core · 5 Native Clients + Web",
        tag: "INV-10",
        description:
          "Shared @solir/stave TypeScript kernel and React 19 canvas drive macOS (Swift 6.2 Liquid Glass), Windows/Linux (Tauri 2 + Raw Binary IPC), iOS (SwiftUI + FaceID), Android (Jetpack Compose), and Web via mPaaS NativeComponentRegistry.",
      },
      {
        title: "Post-Quantum P2P & Signed Updates",
        tag: "INV-11 · INV-13",
        description:
          "Pair desktop and mobile devices over LAN mDNS or Iroh 1.x QUIC P2P with X25519 + NIST FIPS 203 ML-KEM-1024 E2EE and zero required cloud accounts. Updates verify dual Ed25519 + ML-DSA-87 TUF signatures.",
      },
      {
        title: "Non-Optimistic Approval Gates & IM Webhooks",
        tag: "INV-09",
        description:
          "Async runs pause durably for server-signed SecuritySurface approvals rendered on high-contrast native Layer 2 sheets, with signed webhooks for Feishu, DingTalk, WeCom, and Slack.",
      },
      {
        title: "Git-Tracked Task Board & Bundle Export",
        tag: "skybot.bundle/v1",
        description:
          "Coordinate parallel agent tasks on .solir/tasks.json inside your repo, and export proven employees and confirmed skills via skybot employee export for seamless team adoption in SkyMythos Harness.",
      },
    ],
    architectureTitle: "1 Core · 5 Clients + Web Architecture",
    architectureSubtitle:
      "Zero SQLite, zero CGO in the Go control plane, paired with shared Rust native crates and a thin React 19 canvas.",
    architectureHeaders: {
      layer: "Layer",
      tech: "Technology",
      responsibility: "Core Responsibility",
    },
    architectureRows: [
      {
        layer: "Control Plane (solird / slr)",
        tech: "Go 1.26+ (zero-SQLite, zero-CGO)",
        responsibility:
          "Sharded append-only JSONL event logs, rebuildable bbolt search index, 7-day Zstd cold archive, Bearer + PQC pairing, async approval resume, signed IM webhooks, and INV-12 ephemeral isolation.",
      },
      {
        layer: "Shared Native Core (crates/)",
        tech: "Rust Workspace (5 crates)",
        responsibility:
          "redb L2 storage, iroh 1.x P2P, X25519 + ML-KEM-1024 + AES-256-GCM E2EE, Ed25519 + ML-DSA-87 TUF updater, 4 MiB zero-loss PTY handover, and zero-TCC filesystem watcher.",
      },
      {
        layer: "Client Kernel (packages/)",
        tech: "Pure TS @solir/stave + React 19",
        responsibility:
          "Framework-agnostic IntentDispatcher, per-instance ObjectGraph DI (zustand/vanilla), @hey-api/openapi-ts REST SDK, binary frame decoder, and mPaaS NativeComponentRegistry.",
      },
      {
        layer: "macOS Shell (apps/macos)",
        tech: "Swift 6.2 + SwiftUI",
        responsibility:
          "Native macOS Liquid Glass floating sidebar and top header capsules, Layer 2 INV-09 approval sheet, and 100% full-bleed WKWebView canvas with dynamic safe-area insets.",
      },
      {
        layer: "Windows / Linux (apps/desktop)",
        tech: "Tauri 2 + tauri-specta",
        responsibility:
          "Vibrancy/Mica window effects, system tray, CmdOrCtrl+Shift+S shortcut, OS Keychain, Raw Binary IPC (ArrayBuffer), solir:// protocol, and managed solird sidecar.",
      },
      {
        layer: "Mobile Shells (apps/ios, apps/android)",
        tech: "SwiftUI / Jetpack Compose",
        responsibility:
          "Thin native shells hosting @solir/stave with FaceID / BiometricPrompt Layer 2 approval gates, Keychain / AndroidKeyStore, and UniFFI bindings.",
      },
    ],
    quickStartTitle: "Build & Run Locally",
    quickStartSubtitle:
      "Requires Go 1.26+, Node.js 22+ & pnpm 9+, and Rust 1.92+ (plus Xcode for native macOS Liquid Glass).",
    quickStartCommands: [
      {
        label: "1. Install dependencies & run TypeScript/Ox quality gates",
        code: "pnpm install\npnpm check:stave",
      },
      {
        label: "2. Build Go control plane binaries (solird, slr, skybot)",
        code: "make build",
      },
      {
        label: "3. Launch native desktop or local web workbench",
        code: "# macOS native Liquid Glass\nmake run-macos-native\n\n# Cross-platform Tauri 2 desktop (Windows / Linux / macOS)\nmake run-tauri\n\n# Or run the local Web workbench directly\n./bin/solird --addr 127.0.0.1:18790",
      },
    ],
    boundaryTitle: "Open-Core Boundary: Solir vs. SkyMythos Harness",
    boundarySubtitle:
      "Solir empowers individual developers and local teams under Apache-2.0; SkyMythos Harness scales the exact same mental model to enterprise clusters.",
    boundaryHeaders: {
      dimension: "Dimension",
      oss: "Solir (Apache-2.0)",
      enterprise: "SkyMythos Harness (Commercial)",
    },
    boundaryRows: [
      {
        dimension: "Target User",
        ossValue: "Individual developers & small tech teams",
        enterpriseValue: "50–5000+ engineering & business organizations",
      },
      {
        dimension: "Execution Boundary",
        ossValue: "Local workstation process (~/.solir)",
        enterpriseValue: "Multi-cluster isolated cloud sandboxes (K8s / gVisor / E2B)",
      },
      {
        dimension: "Credential Security",
        ossValue: "User-managed local keys & OS Keychain",
        enterpriseValue: "Zero-Plaintext Vault Gateway; raw secrets never enter sandboxes",
      },
      {
        dimension: "Availability & Recovery",
        ossValue: "Active while developer workstation runs",
        enterpriseValue: "7×24 unattended durable execution across sleep & pod restarts",
      },
      {
        dimension: "Identity & Compliance",
        ossValue: "Local owner token + PQC paired devices",
        enterpriseValue: "Enterprise OIDC/SSO, multi-workspace RBAC & OTel audit log",
      },
      {
        dimension: "Knowledge & Observability",
        ossValue: "Git-tracked tasks & local session logs",
        enterpriseValue: "Permission-isolated Repository/Project Knowledge & ROI dashboards",
      },
    ],
    upgradeNote: {
      title: "Seamless Upgrade Path via skybot.bundle/v1",
      description:
        "Export confirmed skills and specialized employees crafted locally in Solir into a portable, credential-free JSON bundle (skybot.bundle/v1) and import them straight into SkyMythos Harness.",
      command: "skybot employee export <employee-id>",
    },
  },
  {
    slug: "ai-gateway",
    name: "AI-Gateway",
    layerLabel: "02 · Model Infrastructure",
    edition: "opensource",
    editionBadge: "Open Source · AGPL-3.0",
    licenseLabel: "AGPL-3.0-only",
    shortTagline: "Open-source Rust inference gateway, Lyra engine & Go control plane",
    heroTitle: "High-speed Rust LLM gateway with deterministic settlement.",
    heroDescription:
      "AI-Gateway combines a high-concurrency Rust inference proxy, the Lyra multi-model orchestration engine, and a Go control plane with an embedded React console in one repository. Serve OpenAI, Anthropic, and Gemini protocols with synchronous usage settlement.",
    portfolioSummary:
      "Open-source Rust LLM gateway, Lyra Composition/Auto engine, and Go control plane with synchronous usage settlement and FinOps console.",
    highlights: [
      "Rust proxy for OpenAI, Anthropic, Gemini & Decision protocols",
      "Lyra Engine (Composition & Auto models via lyra/<slug>)",
      "Go control plane + embedded React FinOps console",
      "Balance-gated routing & synchronous idempotent usage settlement",
    ],
    route: "/ai-gateway",
    docsRoute: "/docs/ai-gateway",
    githubUrl: "https://github.com/apigo-labs/ai-gateway",
    maasUrl: "https://apigo.ai",
    primaryCta: {
      label: "View on GitHub",
      href: "https://github.com/apigo-labs/ai-gateway",
      external: true,
    },
    secondaryCta: {
      label: "Deployment & Quick Start",
      href: "/docs/ai-gateway",
    },
    tertiaryCta: {
      label: "Managed MaaS (apigo.ai)",
      href: "https://apigo.ai",
      external: true,
    },
    featuresTitle: "Built for production inference routing and strict cost accounting",
    featuresSubtitle:
      "PostgreSQL belongs exclusively to the Go control plane while the Rust gateway reads Redis projections and settles every request synchronously.",
    features: [
      {
        title: "Unified Multi-Protocol Gateway",
        tag: "Rust",
        description:
          "Handle OpenAI Chat Completions (/v1/chat/completions), OpenAI Responses (/v1/responses), Anthropic Messages (/v1/messages), Gemini-compatible traffic, and Decision routing (/v1/decisions) with cross-protocol streaming conversion.",
      },
      {
        title: "Lyra Multi-Model Orchestration",
        tag: "crates/lyra-engine",
        description:
          "Define Composition (synthesizer + up to 4 candidates) or Auto routing models in the console and invoke them as lyra/<slug>. Every underlying call settles through standard Gateway reservations with zero double-charging.",
      },
      {
        title: "Synchronous Idempotent Settlement",
        tag: "Zero Drift",
        description:
          "The Rust gateway resolves API-key snapshots (sk-apg-...) from Redis, enforces USD spending limits, and waits for control-plane usage-report acknowledgement (up to 3 bounded retries) before marking a request complete.",
      },
      {
        title: "Procurement Balance & Catalog Sync",
        tag: "10+ Presets",
        description:
          "Configure OpenAI, Anthropic, Gemini, DeepSeek, Kimi, GLM, StepFun, SiliconFlow, OpenRouter, or custom endpoints. Fetch upstream catalogs, bind procurement pricing offers, and gate routing on positive provider balances.",
      },
      {
        title: "Embedded Console & Model Discovery",
        tag: "React + Go",
        description:
          "Serve the embedded React management console at port 18888 for members, logical models, spending limits, daily/monthly billing views, and Chat testing, while GET /v1/models projects rich modality and capability metadata.",
      },
      {
        title: "Observability & Managed Web Search",
        tag: "OTel + Prometheus",
        description:
          "Enable managed web search across OpenAI, Anthropic, and Gemini when permitted by key snapshots, export OpenTelemetry traces, and scrape isolated Prometheus metrics on a dedicated listener.",
      },
    ],
    architectureTitle: "Monorepo Component Architecture",
    architectureSubtitle:
      "Clean boundary separation between the ultra-fast Rust data plane, Lyra orchestration service, and Go control plane.",
    architectureHeaders: {
      layer: "Component",
      tech: "Stack",
      responsibility: "Role in System",
    },
    architectureRows: [
      {
        layer: "gateway/ (tclaw-gateway)",
        tech: "Rust 1.94",
        responsibility:
          "High-concurrency HTTP traffic proxy, Redis identity/routing projection reader, cross-protocol text stream conversion, USD limit checks, and synchronous usage reporting.",
      },
      {
        layer: "crates/lyra-engine/",
        tech: "Rust Workspace",
        responsibility:
          "Dedicated Lyra orchestration engine executing Composition and Auto multi-model strategies with durable report outbox replay (LYRA_REPORT_OUTBOX_DIR).",
      },
      {
        layer: "control-plane/",
        tech: "Go 1.26",
        responsibility:
          "Owns PostgreSQL schema, identity & personal API keys (sk-apg-...), provider templates, procurement balances, usage_records settlement, and Redis snapshot projection.",
      },
      {
        layer: "control-plane/console/",
        tech: "React + Vite",
        responsibility:
          "Embedded single-binary management UI for bootstrapping admins, importing upstream model catalogs, creating Lyra models, inspecting usage, and testing Chat.",
      },
      {
        layer: "deploy/ & tools/",
        tech: "Docker Compose / K8s",
        responsibility:
          "5-service Compose stack (gateway, lyra-engine, control-plane, PostgreSQL, Redis), Kubernetes manifests, and mock-llm-provider for deterministic verification.",
      },
    ],
    quickStartTitle: "Deploy with Docker Compose in 2 Commands",
    quickStartSubtitle:
      "Ports bind to loopback by default (Console on 127.0.0.1:18888, Inference Gateway on 127.0.0.1:8080).",
    quickStartCommands: [
      {
        label: "1. Initialize .env, build images, initialize PostgreSQL & verify health",
        code: "make up\nmake smoke",
      },
      {
        label: "2. Call OpenAI Chat Completions or Anthropic Messages via sk-apg-... key",
        code: "curl http://127.0.0.1:8080/v1/chat/completions \\\n  -H \"Authorization: Bearer sk-apg-...\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"model\":\"your-model\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}]}'",
      },
      {
        label: "3. Invoke a Lyra Composition or Auto model",
        code: "curl http://127.0.0.1:8080/v1/chat/completions \\\n  -H \"Authorization: Bearer sk-apg-...\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"model\":\"lyra/my-model\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}]}'",
      },
    ],
  },
  {
    slug: "harness",
    name: "SkyMythos Harness",
    layerLabel: "03 · Enterprise Platform",
    edition: "enterprise",
    editionBadge: "Enterprise · Commercial",
    licenseLabel: "BYOC License & Managed SaaS (InComing)",
    shortTagline: "Self-hosted enterprise AI-Native Agent Harness platform",
    heroTitle: "Turn enterprise goals and repos into governed, deliverable work.",
    heroDescription:
      "SkyMythos Harness is our commercial enterprise Agent engineering control plane. It organizes goals, AI employees, versioned Flows, 7×24 Autopilot Managed Agents, and source-cited Knowledge inside isolated Kubernetes/E2B sandboxes—delivering auditable diffs, artifacts, and Unit Gate proof.",
    portfolioSummary:
      "Commercial enterprise Agent Harness platform for private BYOC or SaaS deployment: SkyBot, AI Employees, Flows, Autopilot, LightRAG & Vault.",
    highlights: [
      "SkyBot projects, 8 role AI Employees & versioned Flows",
      "7×24 Autopilot Managed Agents, warm/cold Sessions & IM intake",
      "Cloud Computer, Local Connector & stateless E2B/gVisor sandboxes",
      "Zero-Plaintext Vault Gateway, RBAC & OpenTelemetry audit trail",
    ],
    route: "/harness",
    docsRoute: "/docs",
    primaryCta: {
      label: "Book a Demo / POC",
      href: "/poc",
    },
    secondaryCta: {
      label: "Pricing (BYOC & SaaS)",
      href: "/pricing",
    },
    tertiaryCta: {
      label: "Read Harness Docs",
      href: "/docs",
    },
    featuresTitle: "Six core platform modules built for enterprise accountability",
    featuresSubtitle:
      "Explore every module in detail—from quick SkyBot collaboration to 7×24 Autopilot Managed Agents and Zero-Plaintext Vault governance.",
    features: [
      {
        title: "SkyBot Workspace",
        tag: "Conversation & Projects",
        description:
          "Turn goals into organized project threads with scoped knowledge, authorized tools, and reviewable deliverables kept in one shared workspace.",
      },
      {
        title: "AI Employees",
        tag: "Reusable Roles",
        description:
          "Configure role-specific responsibilities, skills, and knowledge. Distill real task outcomes into human-reviewed improvement proposals—and import Solir bundles directly.",
      },
      {
        title: "Engineering Tasks & Flows",
        tag: "Deterministic DAG",
        description:
          "Freeze TaskSpec, model, and capability versions. Execute Understand → Code / Review → Deliver stages in isolated sandboxes with artifacts.json and Unit Gate verification.",
      },
      {
        title: "Autopilot & Managed Agents",
        tag: "7×24 Hosted",
        description:
          "Run stateful multi-turn Managed Agent Sessions (idle_warm/idle_cold resume) and event-driven Flows across Feishu, Lark, Slack, WeCom, DingTalk, and OpenAI/Anthropic OpenAPI.",
      },
      {
        title: "Enterprise Knowledge (LightRAG)",
        tag: "Source-Cited",
        description:
          "Three-tier knowledge base with dual-mode search and immutable release sets. Every retrieved claim links back to its exact source document and version.",
      },
      {
        title: "Cloud Computer & Zero-Plaintext Vault",
        tag: "K8s + E2B",
        description:
          "Combine persistent PVC/NFS Cloud Computers and Local Connectors with stateless E2B/gVisor sandboxes where secrets stay behind the egress Vault Gateway.",
      },
    ],
    architectureTitle: "Enterprise Control Plane & Sandbox Runtime",
    architectureSubtitle:
      "Separates identity, frozen TaskSpecs, and credential Vaults in the control plane from isolated execution in Kubernetes/E2B sandboxes.",
    architectureHeaders: {
      layer: "Subsystem",
      tech: "Implementation",
      responsibility: "Governance & Execution Role",
    },
    architectureRows: [
      {
        layer: "Control Plane & Console",
        tech: "Go + Protobuf / Connect + React",
        responsibility:
          "Manages enterprise OIDC/SSO, workspace RBAC, frozen TaskSpecs, CapabilityLock, Skill Marketplace, and Console workbench.",
      },
      {
        layer: "Sandbox Supervisor & DAG Runtime",
        tech: "Kubernetes Agent Sandbox + gVisor / E2B",
        responsibility:
          "Executes multi-stage ACP agent sessions per Task with artifact contracts, Unit Gates, attempt lineage, and snapshot resume.",
      },
      {
        layer: "Model & Credential Boundary",
        tech: "AI-Gateway + Zero-Plaintext Vault Gateway",
        responsibility:
          "Routes LLM inference through enterprise or self-hosted AI-Gateway while injecting proxied egress auth bounded by allowedHosts.",
      },
      {
        layer: "Knowledge & Memory",
        tech: "Native Go Agent Memory + LightRAG",
        responsibility:
          "Freezes Personal Memory at task creation and recalls versioned Repository/Project Knowledge with read-only source citations.",
      },
      {
        layer: "Autopilot & IM Intake",
        tech: "RunJournal v2 + Signed IM Connectors",
        responsibility:
          "Hosts 7×24 Managed Agents with per-caller DomainSessions, MCP Allow/Ask/Deny gates, and Cron/Webhook triggers.",
      },
    ],
    quickStartTitle: "Evaluate in Your Own Boundary",
    quickStartSubtitle:
      "Start with 1–2 scoped enterprise workflows on BYOC Kubernetes or local OrbStack evaluation.",
    quickStartCommands: [
      {
        label: "Local ACP Task Runtime Evaluation",
        code: "make run-local\n# Open http://127.0.0.1:8080 -> Settings -> LLM Gateways (connect AI-Gateway)",
      },
      {
        label: "Private Kubernetes Helm Deployment",
        code: "deploy/helm/deploy-local.sh \"$HOME/.config/fusion/helm-private.yaml\" \\\n  -f \"$HOME/.config/fusion/site.yaml\" \\\n  -f \"$HOME/.config/fusion/images.yaml\"",
      },
    ],
  },
];

const zhProducts: FlagshipProduct[] = [
  {
    slug: "solir",
    name: "Solir",
    layerLabel: "01 · 开发者 ADE",
    edition: "opensource",
    editionBadge: "开源 · Apache-2.0",
    licenseLabel: "Apache-2.0",
    shortTagline: "开源多 Agent CLI 的 ADE 与本地优先多端工作台",
    heroTitle: "在一个本地优先的 ADE 中，统一编排多款 Agent CLI。",
    heroDescription:
      "Solir（solird 守护进程、slr CLI、@solir/stave 内核）是开源的多 Agent CLI 开发环境（ADE）。将 Claude Code、OpenAI Codex、Gemini CLI 与 Grok 纳入同一工作台，提供零侵入环境隔离、抗量子加密 P2P 同步与 5 大原生客户端 + Web 体验。",
    portfolioSummary:
      "开源多 Agent CLI 的 ADE，统一编排 Claude Code、Codex、Gemini CLI 与 Grok，覆盖 5 端原生应用与 Web，支持无云 PQC P2P 协同。",
    highlights: [
      "统一编排 Claude Code、Codex、Gemini CLI 与 Grok",
      "INV-12 零侵入隔离（绝不污染 ~/.claude 与 ~/.codex）",
      "1 核心 · 5 原生端（macOS / Win / Linux / iOS / Android）+ Web",
      "Iroh 1.x 无云 P2P + ML-KEM-1024 抗量子端到端加密",
    ],
    route: "/solir",
    docsRoute: "/docs/solir",
    githubUrl: "https://github.com/SkyMythos-ai/skybot",
    primaryCta: {
      label: "前往 GitHub 仓库",
      href: "https://github.com/SkyMythos-ai/skybot",
      external: true,
    },
    secondaryCta: {
      label: "查看快速开始文档",
      href: "/docs/solir",
    },
    tertiaryCta: {
      label: "对比开源版与企业版",
      href: "/pricing",
    },
    featuresTitle: "为本地极速响应、密码学严密性与原生手感而造",
    featuresSubtitle:
      "全仓 13 项架构不变量（INV-01 至 INV-13）跨 Go、Rust 与 TypeScript 自动化校验。",
    features: [
      {
        title: "零侵入多 Agent CLI 统一编排",
        tag: "INV-12",
        description:
          "同一工作台调起 Claude Code、Codex、Gemini CLI 与 Grok。每次运行的临时配置严格隔离于 ~/.solir/runs/<runId>/ephemeral/，绝不改写本机 ~/.claude、~/.codex、~/.gemini 或 ~/.grok。",
      },
      {
        title: "单调能力缓存与紧凑二进制总线",
        tag: "INV-05",
        description:
          "solird 控制面通过 agent-compat.json 探测与收敛 CLI 参数能力，经由 [u8 kind][u32 len][payload] 二进制帧分发因果事件，超过 64 KiB 载荷自动卸载至内容寻址 solir:// 句柄。",
      },
      {
        title: "1 套内核 · 5 大原生端 + Web",
        tag: "INV-10",
        description:
          "共享 @solir/stave TS 内核与 React 19 画布，通过 mPaaS 风格 NativeComponentRegistry 驱动 macOS（Swift 6.2 Liquid Glass）、Windows/Linux（Tauri 2）、iOS（FaceID）、Android 与 Web。",
      },
      {
        title: "抗量子 P2P 互联与双签安全更新",
        tag: "INV-11 · INV-13",
        description:
          "基于局域网 mDNS 与 Iroh 1.x QUIC 实现无官方云 P2P 直连，采用 X25519 + NIST FIPS 203 ML-KEM-1024 混合加密；客户端更新强制校验 Ed25519 + ML-DSA-87 双签名。",
      },
      {
        title: "服务端签章审批与 IM 签名回调",
        tag: "INV-09",
        description:
          "高风险操作异步挂起，通过原生高对比 Layer 2 SecuritySurface 获取服务端签章放行（绝不乐观解锁），并内置飞书、钉钉、企业微信与 Slack 签名 Webhook 接入。",
      },
      {
        title: "Git 托管任务板与一键升级企业版",
        tag: "skybot.bundle/v1",
        description:
          "通过仓库内 .solir/tasks.json MCP 任务板协同推进开发任务；本地沉淀的数字员工与技能可通过 skybot employee export 导出为脱敏包，平滑导入 SkyMythos Harness。",
      },
    ],
    architectureTitle: "1 核心 · 5 原生端 + Web 架构全景",
    architectureSubtitle:
      "Go 控制面零 SQLite、零 CGO，结合 Rust 共享原生底座与轻量 React 19 画布。",
    architectureHeaders: {
      layer: "架构层级",
      tech: "核心技术栈",
      responsibility: "核心职责",
    },
    architectureRows: [
      {
        layer: "控制面 (solird / slr)",
        tech: "Go 1.26+（零 SQLite / 零 CGO）",
        responsibility:
          "分片追加写 JSONL 事件日志、可重建 bbolt 检索索引、7 天 Zstd 冷归档、Bearer + PQC 配对、异步审批恢复、签名 IM 回调与 INV-12 隔离。",
      },
      {
        layer: "共享原生底座 (crates/)",
        tech: "Rust Workspace（5 个 Crate）",
        responsibility:
          "redb 二级存储、iroh 1.x 去中心化 P2P、X25519 + ML-KEM-1024 + AES-256-GCM 混合 E2EE、Ed25519 + ML-DSA-87 TUF 更新、4 MiB 零丢包 PTY 与零 TCC 文件监听。",
      },
      {
        layer: "客户端内核 (packages/)",
        tech: "纯 TS @solir/stave + React 19",
        responsibility:
          "框架无关 IntentDispatcher、多实例 ObjectGraph DI（zustand/vanilla）、@hey-api/openapi-ts SDK、二进制帧解码与 NativeComponentRegistry。",
      },
      {
        layer: "macOS 原生壳 (apps/macos)",
        tech: "Swift 6.2 + SwiftUI",
        responsibility:
          "原生 Liquid Glass 悬浮侧栏与顶部胶囊栏、Layer 2 INV-09 安全审批面板，以及动态安全区适配的 100% 全铺 WKWebView 画布。",
      },
      {
        layer: "Windows / Linux (apps/desktop)",
        tech: "Tauri 2 + tauri-specta",
        responsibility:
          "Vibrancy/Mica 窗体质感、系统托盘、全局快捷键 CmdOrCtrl+Shift+S、系统钥匙串、Raw Binary IPC、solir:// 协议与托管 solird 边车。",
      },
      {
        layer: "移动端原生壳 (iOS / Android)",
        tech: "SwiftUI / Jetpack Compose",
        responsibility:
          "轻薄原生外壳承载 @solir/stave 画布，集成 FaceID / BiometricPrompt 生物识别审批门禁、系统安全存储与 UniFFI 绑定。",
      },
    ],
    quickStartTitle: "本地构建与启动",
    quickStartSubtitle:
      "需准备 Go 1.26+、Node.js 22+ 与 pnpm 9+、Rust 1.92+（编译 macOS 原生应用需 Xcode）。",
    quickStartCommands: [
      {
        label: "1. 安装依赖并运行 TypeScript / Ox 全量门禁",
        code: "pnpm install\npnpm check:stave",
      },
      {
        label: "2. 编译 Go 控制面二进制（solird, slr, skybot）",
        code: "make build",
      },
      {
        label: "3. 启动原生桌面端或本地 Web 工作台",
        code: "# 启动原生 macOS Liquid Glass 应用\nmake run-macos-native\n\n# 启动 Tauri 2 跨平台桌面端（Windows / Linux / macOS）\nmake run-tauri\n\n# 或直接启动本地 Web 工作台\n./bin/solird --addr 127.0.0.1:18790",
      },
    ],
    boundaryTitle: "Open-Core 边界：Solir（开源）与 SkyMythos Harness（企业商业版）",
    boundarySubtitle:
      "Solir 服务个人开发者与小型技术团队的本地极速开发；SkyMythos Harness 将同一套协作心智扩展至企业级云集群。",
    boundaryHeaders: {
      dimension: "能力维度",
      oss: "Solir（Apache-2.0 开源）",
      enterprise: "SkyMythos Harness（企业商业版）",
    },
    boundaryRows: [
      {
        dimension: "适用对象",
        ossValue: "个人开发者与敏捷技术小团队",
        enterpriseValue: "50–5000+ 规模的企业产研与业务组织",
      },
      {
        dimension: "运行边界",
        ossValue: "本机工作站进程（~/.solir）",
        enterpriseValue: "多集群隔离云端沙箱（K8s / gVisor / E2B）",
      },
      {
        dimension: "凭据安全",
        ossValue: "本地环境变量与操作系统钥匙串",
        enterpriseValue: "零明文 Vault Gateway；上游密钥绝不进入沙箱",
      },
      {
        dimension: "可用性与恢复",
        ossValue: "随开发者工作站开机运行",
        enterpriseValue: "7×24 无人值守持久化运行，支持休眠与故障恢复",
      },
      {
        dimension: "身份与合规",
        ossValue: "本机 Bearer Token 与 PQC 配对设备",
        enterpriseValue: "企业 OIDC/SSO、多空间分级 RBAC 与全链路审计",
      },
      {
        dimension: "知识与可观测性",
        ossValue: "Git 仓库任务板与本地会话日志",
        enterpriseValue: "按权隔离的企业/项目知识库（LightRAG）与 ROI 看板",
      },
    ],
    upgradeNote: {
      title: "通过 skybot.bundle/v1 平滑演进至企业版",
      description:
        "在 Solir 本地沉淀成熟的数字员工配置与技能，可通过一行命令导出为不含敏感密钥的标准化 JSON 资产包（skybot.bundle/v1），直接导入团队的 SkyMythos Harness 共享复用。",
      command: "skybot employee export <employee-id>",
    },
  },
  {
    slug: "ai-gateway",
    name: "AI-Gateway",
    layerLabel: "02 · 模型基础设施",
    edition: "opensource",
    editionBadge: "开源 · AGPL-3.0",
    licenseLabel: "AGPL-3.0-only",
    shortTagline: "开源 Rust 推理网关、Lyra 编排引擎与 Go 控制面",
    heroTitle: "高性能 Rust 大模型推理网关与同步结算控制面。",
    heroDescription:
      "AI-Gateway 将高并发 Rust 推理网关、Lyra 多模型编排引擎、Go 控制面与内嵌 React 控制台整合于同一开源仓库。原生支持 OpenAI、Anthropic 与 Gemini 协议转发，并以同步幂等结算确保每一笔用量账目准确无误。",
    portfolioSummary:
      "开源 Rust 高性能模型网关、Lyra 多模型编排引擎与 Go FinOps 控制面，实现多协议代理、额度控制与同步精准结算。",
    highlights: [
      "Rust 网关原生支持 OpenAI / Anthropic / Gemini / Decision 协议",
      "Lyra 引擎支持 Composition 合成与 Auto 智能路由（lyra/<slug>）",
      "Go 控制面 + 内嵌 React 控制台与供应商模板",
      "余额门控选路、美元消费上限与同步幂等用量结算",
    ],
    route: "/ai-gateway",
    docsRoute: "/docs/ai-gateway",
    githubUrl: "https://github.com/apigo-labs/ai-gateway",
    maasUrl: "https://apigo.ai",
    primaryCta: {
      label: "前往 GitHub 仓库",
      href: "https://github.com/apigo-labs/ai-gateway",
      external: true,
    },
    secondaryCta: {
      label: "查看部署与入门文档",
      href: "/docs/ai-gateway",
    },
    tertiaryCta: {
      label: "访问 APIGO 云端 MaaS",
      href: "https://apigo.ai",
      external: true,
    },
    featuresTitle: "专为生产级模型路由、成本归属与确定性结算而设计",
    featuresSubtitle:
      "PostgreSQL 归控制面独享，Rust 网关直接读取 Redis 快照投影，并在返回成功前完成同步用量回报确认。",
    features: [
      {
        title: "全协议统一推理网关",
        tag: "Rust",
        description:
          "支持 OpenAI Chat Completions (/v1/chat/completions)、Responses (/v1/responses)、Anthropic Messages (/v1/messages)、Gemini 兼容协议与 Decision 路由，内置跨协议流式文本转换。",
      },
      {
        title: "Lyra 多模型智能编排引擎",
        tag: "crates/lyra-engine",
        description:
          "管理员可在控制台创建 Composition（合成器 + 最多 4 个候选模型）或 Auto 自动路由模型，通过 lyra/<slug> 统一调用，底层每次尝试均走标准配额结算，绝不重复计费。",
      },
      {
        title: "同步幂等用量结算保障",
        tag: "账目确定性",
        description:
          "网关从 Redis 读取 API Key 快照（sk-apg-...）并实时校验美元花费上限；每个完成请求均等待控制面结算接口返回确认（最多 3 次有限退避重试）后才标记成功。",
      },
      {
        title: "供应商采购余额与目录导入",
        tag: "10+ 预置模板",
        description:
          "内置 OpenAI、Anthropic、Gemini、DeepSeek、Kimi、GLM、StepFun、SiliconFlow、OpenRouter 与自定义地址模板；拉取上游目录绑定报价，仅余额大于零的供给参与选路。",
      },
      {
        title: "单二进制内嵌 React 控制台",
        tag: "React + Go",
        description:
          "18888 端口开箱即用提供管理控制台：无默认密码安全初始化、成员管理、全局逻辑模型绑定、日月账单与 Chat 调试，GET /v1/models 自动投影模态与能力元数据。",
      },
      {
        title: "托管联网检索与全栈可观测",
        tag: "OTel + Prometheus",
        description:
          "支持由权限快照控制的三协议托管 Web Search，内置 OpenTelemetry 链路追踪，并在独立监听端口提供安全隔离的 Prometheus /metrics 指标采集。",
      },
    ],
    architectureTitle: "单仓组件边界与数据流",
    architectureSubtitle:
      "超高性能 Rust 数据面、独立 Lyra 编排引擎与 Go 控制面职责清晰分离。",
    architectureHeaders: {
      layer: "核心组件",
      tech: "技术栈",
      responsibility: "系统职责",
    },
    architectureRows: [
      {
        layer: "gateway/ (tclaw-gateway)",
        tech: "Rust 1.94",
        responsibility:
          "高并发推理流量代理、读取 Redis 身份与路由投影、跨协议流式转换、消费上限拦截与同步用量回报。",
      },
      {
        layer: "crates/lyra-engine/",
        tech: "Rust Workspace",
        responsibility:
          "独立运行的 Lyra 编排引擎，执行 Composition 与 Auto 策略，并通过持久化 Outbox（LYRA_REPORT_OUTBOX_DIR）保障执行报告不丢失。",
      },
      {
        layer: "control-plane/",
        tech: "Go 1.26",
        responsibility:
          "托管 PostgreSQL 主库、成员身份与个人 API Key（sk-apg-...）、供应商采购资金、usage_records 结算与 Redis 快照刷新。",
      },
      {
        layer: "control-plane/console/",
        tech: "React + Vite",
        responsibility:
          "编译嵌入 Go 二进制的管理控制台，完成管理员初始化、模型导入、Lyra 编排配置、用量审计与在线对话验证。",
      },
      {
        layer: "deploy/ & tools/",
        tech: "Docker Compose / K8s",
        responsibility:
          "五服务一键 Compose 部署栈、Kubernetes 部署指南与用于协议与结算测试的 mock-llm-provider 上游模拟器。",
      },
    ],
    quickStartTitle: "两条命令完成 Docker Compose 快速部署",
    quickStartSubtitle:
      "默认绑定回环地址，控制台位于 127.0.0.1:18888，推理网关位于 127.0.0.1:8080。",
    quickStartCommands: [
      {
        label: "1. 生成密钥配置、构建镜像、初始化数据库并完成冒烟验证",
        code: "make up\nmake smoke",
      },
      {
        label: "2. 使用个人 API Key 调用 OpenAI 或 Anthropic 兼容接口",
        code: "curl http://127.0.0.1:8080/v1/chat/completions \\\n  -H \"Authorization: Bearer sk-apg-...\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"model\":\"your-model\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}]}'",
      },
      {
        label: "3. 调用 Lyra 组合或自动路由模型",
        code: "curl http://127.0.0.1:8080/v1/chat/completions \\\n  -H \"Authorization: Bearer sk-apg-...\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"model\":\"lyra/my-model\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}]}'",
      },
    ],
  },
  {
    slug: "harness",
    name: "SkyMythos Harness",
    layerLabel: "03 · 企业商业版平台",
    edition: "enterprise",
    editionBadge: "企业商业版 · BYOC / SaaS",
    licenseLabel: "BYOC 软件授权 · SaaS 全托管（InComing）",
    shortTagline: "面向企业私有化部署的自主 Agent 工程控制面",
    heroTitle: "让企业需求、知识与代码库，走向可治理、可交付的工程结果。",
    heroDescription:
      "SkyMythos Harness 是面向企业私有化部署的商业级 AI-Native Agent Harness 平台。通过版本化 Flows、岗位数字员工、7×24 Autopilot 托管智能体与可溯源企业知识库，在隔离沙箱中稳定产出可审查的代码变更、Artifact 与 Unit Gate 验证证据。",
    portfolioSummary:
      "企业商业级 Agent Harness 平台，支持 BYOC 私有云与 SaaS 模式：涵盖 SkyBot、数字员工、Flows、Autopilot、LightRAG 与零明文 Vault。",
    highlights: [
      "SkyBot 项目协作、8 大岗位数字员工与分阶段研发 Flows",
      "7×24 Autopilot 托管智能体、有状态 Sessions 与办公 IM 协同",
      "个人云电脑、本机连接器与 Kubernetes / E2B 隔离沙箱",
      "零明文 Vault Gateway、RBAC 与 OpenTelemetry 审计链路",
    ],
    route: "/harness",
    docsRoute: "/docs",
    primaryCta: {
      label: "预约演示 / 申请 POC",
      href: "/poc",
    },
    secondaryCta: {
      label: "查看 BYOC 与 SaaS 定价",
      href: "/pricing",
    },
    tertiaryCta: {
      label: "阅读 Harness 文档",
      href: "/docs",
    },
    featuresTitle: "六大企业核心模块，覆盖从对话协同到无人值守托管",
    featuresSubtitle:
      "每个模块均可按企业权限治理并独立展开——点击任意能力查看完整功能说明与文档指南。",
    features: [
      {
        title: "SkyBot 项目工作空间",
        tag: "对话与项目",
        description:
          "将自然语言目标转化为带上下文的项目工作空间，把对话、知识引用、工具调用与交付物沉淀在同一协作线程中。",
      },
      {
        title: "数字员工（AI Employee）",
        tag: "能力复利",
        description:
          "按岗位职责配置可复用的员工技能、知识与工具；既可从历史交付提炼待审阅改进方案，也可直接导入来自 Solir 的经验资产包。",
      },
      {
        title: "研发任务与流程（Tasks & Flows）",
        tag: "确定性 DAG",
        description:
          "启动时冻结 TaskSpec、模型与能力版本，在隔离沙箱按 Understand → Code / Review → Deliver 阶段协作，以 artifacts.json 与 Unit Gate 完成交接。",
      },
      {
        title: "Autopilot 托管与自动化",
        tag: "7×24 云端托管",
        description:
          "统一运行 7×24 Managed Agents 与有状态多轮 Sessions（支持热/冷休眠续接与 MCP 人工审批），对接飞书、Lark、Slack、企业微信、钉钉与标准 OpenAPI。",
      },
      {
        title: "企业知识库（LightRAG）",
        tag: "原文可溯源",
        description:
          "三级知识库配合双模检索与版本发布集，确保每一次引用都能精准回溯至原始文档与发布版本。",
      },
      {
        title: "云电脑、沙箱与零明文 Vault",
        tag: "K8s + E2B",
        description:
          "打通持久化云电脑、本机连接器与无状态 E2B/gVisor 沙箱；密钥托管在出站 Vault Gateway 后方不在沙箱落地明文。",
      },
    ],
    architectureTitle: "企业控制面与隔离执行运行时",
    architectureSubtitle:
      "控制面统管身份、冻结规格与凭据边界，沙箱内 Supervisor 负责 DAG 调度、Attempt 谱系与 Artifact 契约。",
    architectureHeaders: {
      layer: "系统分层",
      tech: "核心技术",
      responsibility: "治理与执行职责",
    },
    architectureRows: [
      {
        layer: "控制面与工作台 Console",
        tech: "Go + Protobuf / Connect + React",
        responsibility:
          "管理企业 OIDC/SSO、多空间 RBAC、冻结 TaskSpec、CapabilityLock、能力市场与统一工作台入口。",
      },
      {
        layer: "沙箱 Supervisor 与 DAG 运行时",
        tech: "Kubernetes Agent Sandbox + gVisor / E2B",
        responsibility:
          "一 Task 一隔离沙箱，调度多阶段 ACP Agent Session，执行 Artifact 契约校验、Unit Gate 与断点续跑。",
      },
      {
        layer: "模型路由与出站凭据边界",
        tech: "AI-Gateway + 零明文 Vault Gateway",
        responsibility:
          "通过自建或企业 AI-Gateway 统一接入大模型供给与预算控制，并由 Vault Gateway 按 allowedHosts 白名单代理出站鉴权。",
      },
      {
        layer: "企业知识与长期记忆",
        tech: "原生 Go Agent Memory + LightRAG",
        responsibility:
          "在 Task 创建时冻结个人工作记忆，以只读版本化召回方式向沙箱注入经过审阅的仓库与项目知识。",
      },
      {
        layer: "Autopilot 与企业 IM 协同",
        tech: "RunJournal v2 + 签名企业连接器",
        responsibility:
          "承载 7×24 托管智能体、按调用方隔离的 DomainSession、MCP Allow/Ask/Deny 门禁以及定时与事件流。",
      },
    ],
    quickStartTitle: "在企业自有边界内启动评估",
    quickStartSubtitle:
      "支持本地 OrbStack 纵向验证或 Helm 私有化部署至企业 Kubernetes 集群，并可围绕 1–2 个真实场景开展 POC。",
    quickStartCommands: [
      {
        label: "本地运行真实 ACP Task Runtime 验证",
        code: "make run-local\n# 打开 http://127.0.0.1:8080 -> Settings -> LLM Gateways（接入 AI-Gateway）",
      },
      {
        label: "部署至企业 Kubernetes 集群（Helm）",
        code: "deploy/helm/deploy-local.sh \"$HOME/.config/fusion/helm-private.yaml\" \\\n  -f \"$HOME/.config/fusion/site.yaml\" \\\n  -f \"$HOME/.config/fusion/images.yaml\"",
      },
    ],
  },
];

const enSynergy: StackSynergyCopy = {
  title: "One cohesive AI Agent Engineering Stack — from developer terminal to enterprise cloud",
  subtitle:
    "Adopt each product standalone or connect all three: craft skills locally in Solir, route & settle every model call through AI-Gateway, and scale governed delivery in SkyMythos Harness.",
  steps: [
    {
      step: "01",
      productSlug: "solir",
      productName: "Solir",
      badge: "Open Source · Apache-2.0",
      role: "Developer CLI ADE",
      handoff: "Exports vetted skills via skybot.bundle/v1",
      route: "/solir",
    },
    {
      step: "02",
      productSlug: "ai-gateway",
      productName: "AI-Gateway",
      badge: "Open Source · AGPL-3.0",
      role: "Model Routing & FinOps",
      handoff: "Unified OpenAI / Anthropic / Lyra endpoint & settlement",
      route: "/ai-gateway",
    },
    {
      step: "03",
      productSlug: "harness",
      productName: "SkyMythos Harness",
      badge: "Enterprise · Commercial",
      role: "7×24 Enterprise Agent Control Plane",
      handoff: "Isolated sandboxes, Knowledge & team delivery",
      route: "/harness",
    },
  ],
};

const zhSynergy: StackSynergyCopy = {
  title: "从开发者终端到企业私有云，三款产品贯通协同",
  subtitle:
    "每一款产品都可独立启用，亦可无缝串联：在 Solir 本地沉淀多 Agent 工程技能，经由 AI-Gateway 统一调度模型与核算成本，最终在 SkyMythos Harness 完成企业级规模化交付。",
  steps: [
    {
      step: "01",
      productSlug: "solir",
      productName: "Solir",
      badge: "开源 · Apache-2.0",
      role: "开发者多 Agent CLI ADE",
      handoff: "通过 skybot.bundle/v1 导出成熟技能资产",
      route: "/solir",
    },
    {
      step: "02",
      productSlug: "ai-gateway",
      productName: "AI-Gateway",
      badge: "开源 · AGPL-3.0",
      role: "统一模型路由与成本结算",
      handoff: "提供 OpenAI / Anthropic / Lyra 兼容网关与额度管控",
      route: "/ai-gateway",
    },
    {
      step: "03",
      productSlug: "harness",
      productName: "SkyMythos Harness",
      badge: "企业商业版 · BYOC / SaaS",
      role: "7×24 企业级 Agent 控制面",
      handoff: "以隔离沙箱、企业知识与审计门禁稳定交付结果",
      route: "/harness",
    },
  ],
};

export function getFlagshipProducts(locale: Locale = "en"): FlagshipProduct[] {
  return locale === "zh" ? zhProducts : enProducts;
}

export function getFlagshipProduct(slug: FlagshipSlug, locale: Locale = "en"): FlagshipProduct {
  const list = getFlagshipProducts(locale);
  return list.find((item) => item.slug === slug) ?? list[0];
}

export function getStackSynergy(locale: Locale = "en"): StackSynergyCopy {
  return locale === "zh" ? zhSynergy : enSynergy;
}
