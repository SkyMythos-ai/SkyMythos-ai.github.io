"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import {
  ArrowRight,
  BookOpen,
  Bot,
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  Download,
  FileSpreadsheet,
  FileText,
  FolderKanban,
  Play,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { localizeHref, type Locale } from "@/lib/i18n";
import { getCapabilities } from "./content";
import { getRoleSolution, getRoleSolutions, type RoleSubgroup } from "./solutions-data";
import {
  getRolePlaybook,
  getScenarioPlaybook,
  type StarterMaterial,
} from "./solutions-playbooks";
import { SiteShell } from "./site-shell";
import site from "./site.module.css";
import styles from "./solutions.module.css";

function SubgroupBlock({
  subgroup,
  locale,
}: {
  subgroup: RoleSubgroup;
  locale: Locale;
}) {
  const [activeId, setActiveId] = useState(subgroup.scenarios[0]?.id ?? "");
  const [mode, setMode] = useState<"console" | "deliverable" | "prompt" | "materials">(
    "console",
  );
  const [activeMaterialId, setActiveMaterialId] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const zh = locale === "zh";
  const text = (z: string, e: string) => (zh ? z : e);
  const current = subgroup.scenarios.find((s) => s.id === activeId) ?? subgroup.scenarios[0];
  const scenarioPlaybook = getScenarioPlaybook(current.id, locale);
  const materials = scenarioPlaybook?.materials ?? [];
  const activeMaterial =
    materials.find((item) => item.id === activeMaterialId) ?? materials[0];

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = subgroup.scenarios.length;
    if (count <= 1) return;
    let next: number;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = (index + 1) % count;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = (index - 1 + count) % count;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = count - 1;
    } else {
      return;
    }
    event.preventDefault();
    setActiveId(subgroup.scenarios[next].id);
    tabRefs.current[next]?.focus();
  }

  async function copyText(value: string, key: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1800);
    } catch {
      setCopiedKey(null);
    }
  }

  function downloadMaterial(material: StarterMaterial) {
    const payload =
      material.format === "csv" ? `\uFEFF${material.content}` : material.content;
    const mimeType =
      material.format === "csv"
        ? "text/csv;charset=utf-8"
        : "text/markdown;charset=utf-8";
    const blob = new Blob([payload], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = material.fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <section className={styles.subgroupBlock} id={subgroup.id} aria-labelledby={`${id}-title`}>
      <header className={styles.subgroupHeader}>
        <h3 id={`${id}-title`}>{subgroup.name}</h3>
        <p>{subgroup.thesis}</p>
      </header>

      <div className={styles.workbenchGrid}>
        <div
          className={styles.verticalScenarioTabs}
          role="tablist"
          aria-label={subgroup.name}
        >
          {subgroup.scenarios.map((scene, index) => (
            <button
              key={scene.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${scene.id}`}
              aria-controls={`${id}-panel-${scene.id}`}
              aria-selected={scene.id === current.id}
              tabIndex={scene.id === current.id ? 0 : -1}
              onClick={() => setActiveId(scene.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              <span className={styles.scenarioIndex}>0{index + 1}</span>
              <span>{scene.label}</span>
            </button>
          ))}
        </div>

        <div
          id={`${id}-panel-${current.id}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${current.id}`}
          tabIndex={0}
          className={styles.workbenchPanel}
        >
          <div className={styles.workbenchTopBar}>
            <h4>{current.label}</h4>
            <div className={styles.viewSwitch} role="group" aria-label={text("切换视图", "Switch view")}>
              <button
                type="button"
                aria-pressed={mode === "console"}
                data-active={mode === "console"}
                onClick={() => setMode("console")}
              >
                {text("平台操作与使用", "Console Setup & Usage")}
              </button>
              <button
                type="button"
                aria-pressed={mode === "deliverable"}
                data-active={mode === "deliverable"}
                onClick={() => setMode("deliverable")}
              >
                {text("交付成果预览", "Deliverable")}
              </button>
              <button
                type="button"
                aria-pressed={mode === "prompt"}
                data-active={mode === "prompt"}
                onClick={() => setMode("prompt")}
              >
                {text("提问与员工指令", "Example Prompts")}
              </button>
              {materials.length > 0 ? (
                <button
                  type="button"
                  aria-pressed={mode === "materials"}
                  data-active={mode === "materials"}
                  onClick={() => setMode("materials")}
                >
                  {text(`配套示例物料 (${materials.length})`, `Starter Materials (${materials.length})`)}
                </button>
              ) : null}
            </div>
          </div>

          {scenarioPlaybook ? (
            <div className={styles.recipeStrip}>
              <div className={styles.recipeMeta}>
                <span
                  className={styles.decisionChip}
                  data-status={scenarioPlaybook.employeeDecision.status}
                >
                  {scenarioPlaybook.employeeDecision.badge}
                </span>
                <span>
                  <strong>{text("推荐入口：", "Surface: ")}</strong>
                  {scenarioPlaybook.recommendedSurface}
                </span>
                <span aria-hidden="true" className={styles.recipeSep}>·</span>
                <span>
                  <strong>{text("知识范围：", "Scope: ")}</strong>
                  {scenarioPlaybook.knowledgeScope}
                </span>
              </div>
              <Link
                href={localizeHref(scenarioPlaybook.practiceDocHref, locale)}
                className={styles.recipeDocLink}
              >
                <BookOpen size={13} aria-hidden="true" />
                <span>{scenarioPlaybook.practiceDocLabel}</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          ) : null}

          {mode === "console" && scenarioPlaybook ? (
            <div className={styles.consoleStage}>
              <div className={styles.consoleGuideGrid}>
                <article className={styles.consoleCard}>
                  <div className={styles.consoleCardHeader}>
                    <span className={styles.consoleCardTitle}>
                      <Bot size={15} aria-hidden="true" />
                      <strong>{text("是否需要创建数字员工？", "Do you need an AI Employee?")}</strong>
                    </span>
                    <span
                      className={styles.decisionChip}
                      data-status={scenarioPlaybook.employeeDecision.status}
                    >
                      {scenarioPlaybook.employeeDecision.badge}
                    </span>
                  </div>
                  <p className={styles.consoleCardBody}>
                    {scenarioPlaybook.employeeDecision.summary}
                  </p>
                </article>

                <article className={styles.consoleCard}>
                  <div className={styles.consoleCardHeader}>
                    <span className={styles.consoleCardTitle}>
                      <FolderKanban size={15} aria-hidden="true" />
                      <strong>{text("前置资料与能力入口", "Prerequisites & Knowledge Entry")}</strong>
                    </span>
                  </div>
                  <div className={styles.consolePathPill}>
                    {scenarioPlaybook.prerequisiteEntry.navPath}
                  </div>
                  <p className={styles.consoleCardBody}>
                    {scenarioPlaybook.prerequisiteEntry.details}
                  </p>
                  {materials.length > 0 ? (
                    <button
                      type="button"
                      className={styles.inlineModeBtn}
                      onClick={() => setMode("materials")}
                    >
                      <span>{text(`查看并下载配套示例物料 (${materials.length})`, `Inspect & download materials (${materials.length})`)}</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </button>
                  ) : null}
                </article>

                <article className={styles.consoleCard}>
                  <div className={styles.consoleCardHeader}>
                    <span className={styles.consoleCardTitle}>
                      <Sparkles size={15} aria-hidden="true" />
                      <strong>{scenarioPlaybook.createGuide.title}</strong>
                    </span>
                  </div>
                  <div className={styles.consolePathPill}>
                    {scenarioPlaybook.createGuide.navPath}
                  </div>
                  <dl className={styles.consoleFieldList}>
                    {scenarioPlaybook.createGuide.fields.map((field) => (
                      <div key={field.label}>
                        <dt>{field.label}</dt>
                        <dd>{field.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <button
                    type="button"
                    className={styles.inlineModeBtn}
                    onClick={() => setMode("prompt")}
                  >
                    <span>{text("查看并复制员工指令与提问示例", "View & copy prompts")}</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>
                </article>

                <article className={styles.consoleCard}>
                  <div className={styles.consoleCardHeader}>
                    <span className={styles.consoleCardTitle}>
                      <Play size={15} aria-hidden="true" />
                      <strong>{scenarioPlaybook.usageGuide.title}</strong>
                    </span>
                  </div>
                  <div className={styles.consolePathPill}>
                    {scenarioPlaybook.usageGuide.navPath}
                  </div>
                  <ol className={styles.consoleUsageSteps}>
                    {scenarioPlaybook.usageGuide.steps.map((stepText, idx) => (
                      <li key={stepText}>
                        <span className={styles.execStepNum}>0{idx + 1}</span>
                        <span>{stepText}</span>
                      </li>
                    ))}
                  </ol>
                </article>
              </div>

              <div className={styles.consoleBottomBar}>
                <p className={styles.consoleBoundary}>
                  <ShieldCheck size={16} aria-hidden="true" />
                  <span>
                    <strong>{text("人工把关：", "Human sign-off: ")}</strong>
                    {current.boundary}
                  </span>
                </p>
                <div className={styles.consoleDeliverableCue}>
                  <span>
                    <strong>{text("预期交付：", "Expected deliverable: ")}</strong>
                    {current.deliverableTitle}
                  </span>
                  <button
                    type="button"
                    className={styles.inlineModeBtn}
                    onClick={() => setMode("deliverable")}
                  >
                    <span>{text("查看交付成果预览", "View deliverable preview")}</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          ) : mode === "deliverable" ? (
            <div className={styles.workbenchBody}>
              <div>
                <dl className={styles.anatomyList}>
                  <div>
                    <dt>{text("业务痛点", "Challenge")}</dt>
                    <dd>{current.situation}</dd>
                  </div>
                  <div>
                    <dt>{text("协作方式", "How SkyMythos helps")}</dt>
                    <dd>{current.approach}</dd>
                  </div>
                </dl>
                <p className={styles.boundaryCallout}>
                  <ShieldCheck size={16} aria-hidden="true" />
                  <span>
                    <strong>{text("人工把关：", "Human sign-off: ")}</strong>
                    {current.boundary}
                  </span>
                </p>
              </div>

              <div className={styles.deliverableCardInner}>
                <div className={styles.deliverableMeta}>
                  <span>{current.deliverableTag}</span>
                  <span>{text("交付产出", "Output")}</span>
                </div>
                <div className={styles.deliverableTitleRow}>
                  <FileText size={18} aria-hidden="true" />
                  <h4>{current.deliverableTitle}</h4>
                </div>
                <ul className={styles.deliverablePoints}>
                  {current.deliverablePoints.map((point) => (
                    <li key={point}>
                      <CheckCircle2 size={15} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p className={styles.deliverableBoundaryNote}>
                  <strong>{text("依据来源：", "Cited sources: ")}</strong>
                  {current.sources.join(" · ")}
                </p>
              </div>
            </div>
          ) : mode === "prompt" ? (
            <div className={styles.promptStage}>
              <div className={styles.promptDualGrid}>
                <div className={styles.promptBox}>
                  <div className={styles.promptBoxHeader}>
                    <span className={styles.promptTag}>
                      <Sparkles size={14} aria-hidden="true" />
                      {scenarioPlaybook?.taskPromptLabel ?? current.templateRole}
                    </span>
                    <button
                      type="button"
                      className={styles.copyBtn}
                      onClick={() =>
                        copyText(
                          scenarioPlaybook?.taskPrompt ?? current.promptExample,
                          `${current.id}-task`,
                        )
                      }
                    >
                      {copiedKey === `${current.id}-task` ? (
                        <>
                          <Check size={13} aria-hidden="true" />
                          {text("已复制", "Copied")}
                        </>
                      ) : (
                        <>
                          <Copy size={13} aria-hidden="true" />
                          {text("复制任务指令", "Copy task prompt")}
                        </>
                      )}
                    </button>
                  </div>
                  {scenarioPlaybook?.taskPromptEntryHint ? (
                    <p className={styles.promptEntryHint}>
                      {scenarioPlaybook.taskPromptEntryHint}
                    </p>
                  ) : null}
                  <pre className={styles.promptPre}>
                    {scenarioPlaybook?.taskPrompt ?? current.promptExample}
                  </pre>
                </div>

                {scenarioPlaybook ? (
                  <div className={styles.promptBoxSecondary}>
                    <div className={styles.promptBoxHeader}>
                      <span className={styles.promptTag}>
                        {current.templateRole} · {scenarioPlaybook.configPromptLabel}
                      </span>
                      <button
                        type="button"
                        className={styles.copyBtn}
                        onClick={() =>
                          copyText(scenarioPlaybook.configPrompt, `${current.id}-config`)
                        }
                      >
                        {copiedKey === `${current.id}-config` ? (
                          <>
                            <Check size={13} aria-hidden="true" />
                            {text("已复制", "Copied")}
                          </>
                        ) : (
                          <>
                            <Copy size={13} aria-hidden="true" />
                            {text("复制员工配置", "Copy role prompt")}
                          </>
                        )}
                      </button>
                    </div>
                    <p className={styles.promptEntryHint}>
                      {scenarioPlaybook.configPromptEntryHint}
                    </p>
                    <p className={styles.promptScopeNote}>
                      {scenarioPlaybook.configPromptScope}
                    </p>
                    <pre className={styles.promptPre}>{scenarioPlaybook.configPrompt}</pre>
                  </div>
                ) : null}
              </div>

              {scenarioPlaybook?.followUpPrompt ? (
                <div className={styles.followUpBar}>
                  <div className={styles.followUpText}>
                    <strong>{text("多轮就地追问示例：", "In-thread follow-up: ")}</strong>
                    <span>{scenarioPlaybook.followUpPrompt}</span>
                  </div>
                  <button
                    type="button"
                    className={styles.copyBtn}
                    onClick={() =>
                      copyText(scenarioPlaybook.followUpPrompt, `${current.id}-followup`)
                    }
                  >
                    {copiedKey === `${current.id}-followup` ? (
                      <>
                        <Check size={13} aria-hidden="true" />
                        {text("已复制", "Copied")}
                      </>
                    ) : (
                      <>
                        <Copy size={13} aria-hidden="true" />
                        {text("复制追问", "Copy")}
                      </>
                    )}
                  </button>
                </div>
              ) : null}

              <div className={styles.promptMetaFoot}>
                <span>
                  <strong>{text("关联知识源：", "Connected sources: ")}</strong>
                  {current.sources.join(" · ")}
                </span>
                <span>
                  <strong>{text("产出文档：", "Deliverable: ")}</strong>
                  {current.deliverableTitle}
                </span>
              </div>
            </div>
          ) : activeMaterial ? (
            <div className={styles.materialStage}>
              {materials.length > 1 ? (
                <div
                  className={styles.materialTabs}
                  role="group"
                  aria-label={text("选择示例物料", "Select starter material")}
                >
                  {materials.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={item.id === activeMaterial.id}
                      data-active={item.id === activeMaterial.id}
                      onClick={() => setActiveMaterialId(item.id)}
                    >
                      <span className={styles.materialTabKind}>{item.kindLabel}</span>
                      <span>{item.title}</span>
                    </button>
                  ))}
                </div>
              ) : null}

              <div className={styles.materialCard}>
                <div className={styles.materialHeader}>
                  <div className={styles.materialTitleGroup}>
                    <span className={styles.materialKindBadge}>
                      {activeMaterial.format === "csv" ? (
                        <FileSpreadsheet size={13} aria-hidden="true" />
                      ) : (
                        <FileText size={13} aria-hidden="true" />
                      )}
                      {activeMaterial.kindLabel}
                    </span>
                    <code className={styles.materialFileName}>{activeMaterial.fileName}</code>
                  </div>

                  <div className={styles.materialActions}>
                    <button
                      type="button"
                      className={styles.copyBtn}
                      onClick={() => copyText(activeMaterial.content, activeMaterial.id)}
                    >
                      {copiedKey === activeMaterial.id ? (
                        <>
                          <Check size={13} aria-hidden="true" />
                          {text("已复制", "Copied")}
                        </>
                      ) : (
                        <>
                          <Copy size={13} aria-hidden="true" />
                          {text("复制内容", "Copy")}
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      className={styles.copyBtn}
                      onClick={() => downloadMaterial(activeMaterial)}
                    >
                      <Download size={13} aria-hidden="true" />
                      {text(
                        activeMaterial.format === "csv" ? "下载 CSV 样表" : "下载样板文件",
                        activeMaterial.format === "csv" ? "Download CSV" : "Download .md",
                      )}
                    </button>
                  </div>
                </div>

                <p className={styles.materialUsage}>
                  <strong>{text("平台用法：", "How to use in Console: ")}</strong>
                  {activeMaterial.usageHint}
                </p>

                <div className={styles.materialScrollWrap}>
                  <pre
                    className={
                      activeMaterial.format === "csv"
                        ? `${styles.materialPre} ${styles.materialPreCsv}`
                        : styles.materialPre
                    }
                  >
                    {activeMaterial.content}
                  </pre>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function SolutionsHubPage({ locale = "en" }: { locale?: Locale }) {
  const solutions = getRoleSolutions(locale);
  const zh = locale === "zh";
  const text = (z: string, e: string) => (zh ? z : e);

  return (
    <SiteShell>
      <main id="main-content" className={styles.page}>
        <section className={`${site.container} ${styles.hubHero}`}>
          <span className={styles.rolePill}>
            {text("岗位解决方案 · ROLE SOLUTIONS", "ROLE SOLUTIONS")}
          </span>
          <h1>
            {text(
              "按岗位职责组织，交付有据可查的工作成果。",
              "Workflows organized around real enterprise roles.",
            )}
          </h1>
          <p className={styles.heroLead}>
            {text(
              "围绕企业各部门日常工作配置数字员工、内部知识库与人工审批边界，让每次交付都有章可循，逐步沉淀团队工作方法。",
              "Configure AI employees, cited internal knowledge and clear human sign-off rules around each department's daily work.",
            )}
          </p>
        </section>

        <section
          className={`${site.container} ${styles.hubGridSection}`}
          aria-label={text("全部岗位方案", "All role solutions")}
        >
          <div className={styles.hubGrid}>
            {solutions.map((role) => (
              <Link
                key={role.slug}
                href={localizeHref(`/solutions/${role.slug}`, locale)}
                className={styles.hubCard}
              >
                <h2>{role.name}</h2>
                <p>{role.summary}</p>
                <span className={styles.hubScope}>{role.tags.join(" · ")}</span>
                <span className={styles.hubCardLink}>
                  {text("了解方案详情", "Explore solution")}
                  <ArrowRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className={site.cta}>
          <div className={site.container}>
            <h2>{text("想围绕贵司具体岗位流程开展验证？", "Have a specific team workflow to validate?")}</h2>
            <p>
              {text(
                "预约专属顾问演示，结合真实业务资料评估部署范围与预期成果。",
                "Book a walkthrough to map your internal data boundaries, deliverables and pilot scope.",
              )}
            </p>
            <div>
              <Link href={localizeHref("/poc", locale)} className={site.primaryLink}>
                {text("预约演示", "Book a Demo")}
                <ArrowRight size={15} />
              </Link>
              <Link href={localizeHref("/pricing", locale)} className={site.textLink}>
                {text("查看席位授权方案", "View pricing")}
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}

export function RoleSolutionDetailPage({
  slug,
  locale = "en",
}: {
  slug: string;
  locale?: Locale;
}) {
  const role = getRoleSolution(slug, locale);
  if (!role) notFound();
  const allRoles = getRoleSolutions(locale);
  const playbook = getRolePlaybook(role.slug, locale);
  const capabilities = getCapabilities(locale).filter((cap) =>
    role.relatedCapabilities.includes(cap.slug),
  );
  const zh = locale === "zh";
  const text = (z: string, e: string) => (zh ? z : e);

  return (
    <SiteShell>
      <main id="main-content" className={styles.page}>
        <section className={`${site.container} ${styles.detailHero}`}>
          <nav className={site.breadcrumbs} aria-label={text("面包屑", "Breadcrumb")}>
            <Link href={localizeHref("/", locale)}>{text("首页", "Home")}</Link>
            <ChevronRight size={13} />
            <Link href={localizeHref("/solutions", locale)}>{text("解决方案", "Solutions")}</Link>
            <ChevronRight size={13} />
            <span>{role.name}</span>
          </nav>

          <span className={styles.rolePill}>
            {text(`${role.name} · 企业级岗位方案`, `${role.name} · Enterprise Role Solution`)}
          </span>
          <h1>{role.tagline}</h1>
          <p className={styles.heroLead}>{role.heroDescription}</p>

          <div className={site.articleActions}>
            <Link href={localizeHref("/poc", locale)} className={site.primaryLink}>
              {text("预约演示", "Book a Demo")}
              <ArrowRight size={15} />
            </Link>
            <Link
              href={localizeHref(playbook.relatedDocs[0]?.href ?? "/docs/playbooks", locale)}
              className={styles.heroDocLink}
            >
              <BookOpen size={15} aria-hidden="true" />
              <span>{text("查看岗位落地文档", "Read setup docs")}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <nav className={styles.anchorLinks} aria-label={text("页面章节目录", "Sections on this page")}>
            <a href="#platform-guide">{text("平台入口与启用步骤", "Console entry & setup")}</a>
            {role.subgroups.map((group) => (
              <a key={group.id} href={`#${group.id}`}>
                {group.name}
              </a>
            ))}
            <a href="#starter-kit">{text("开箱清单与文档", "Starter kit & docs")}</a>
          </nav>
        </section>

        <section
          className={`${site.container} ${styles.highlightsStrip}`}
          aria-label={text("核心价值与边界", "Core value and boundaries")}
        >
          {role.highlights.map((item) => (
            <article key={item.label} className={styles.highlightItem}>
              <h2>{item.label}</h2>
              <p>{item.detail}</p>
            </article>
          ))}
        </section>

        <section
          id="platform-guide"
          className={`${site.container} ${styles.platformGuideSection}`}
          aria-labelledby="platform-guide-heading"
        >
          <header className={styles.sectionHeaderBlock}>
            <h2 id="platform-guide-heading">{playbook.guideHeading}</h2>
            <p>{playbook.guideLead}</p>
          </header>

          <ol className={styles.platformStepsGrid}>
            {playbook.steps.map((item) => (
              <li key={item.step} className={styles.platformStepCard}>
                <div className={styles.stepTopMeta}>
                  <span className={styles.stepIndex}>{item.step}</span>
                  <span className={styles.stepSurface}>{item.surface}</span>
                </div>
                <h3>{item.title}</h3>
                <div className={styles.stepEntryPath}>
                  <span>{text("操作入口：", "Console path: ")}</span>
                  <code>{item.entryPath}</code>
                </div>
                <p>{item.description}</p>
                <ul className={styles.stepCheckList}>
                  {item.checkPoints.map((point) => (
                    <li key={point}>
                      <Check size={13} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={localizeHref(item.docHref, locale)}
                  className={styles.stepDocLink}
                >
                  <span>{item.docLabel}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <section className={`${site.container} ${styles.subgroupsSection}`}>
          <header className={styles.subgroupsHeading}>
            <h2>{text(`${role.name}高频场景工作台`, `Core workflows for ${role.name}`)}</h2>
            <p>
              {text(
                "切换左侧场景，查看「是否需建数字员工、怎么创建与怎么调用」「交付成果」「提问与员工指令」及「可下载脱敏示例物料」。",
                "Select a workflow on the left to inspect Console setup & employee creation, deliverables, copy-ready prompts, and downloadable starter materials.",
              )}
            </p>
          </header>

          <div className={styles.subgroupsList}>
            {role.subgroups.map((subgroup) => (
              <SubgroupBlock key={subgroup.id} subgroup={subgroup} locale={locale} />
            ))}
          </div>
        </section>

        <section
          id="starter-kit"
          className={`${site.container} ${styles.blueprintSection}`}
          aria-labelledby="starter-kit-heading"
        >
          <header className={styles.sectionHeaderBlock}>
            <h2 id="starter-kit-heading">{playbook.blueprintHeading}</h2>
            <p>{playbook.blueprintLead}</p>
          </header>

          <div className={styles.blueprintGrid}>
            {playbook.blueprintGroups.map((group) => (
              <article key={group.title} className={styles.blueprintCard}>
                <span className={styles.blueprintCategory}>{group.category}</span>
                <h3>{group.title}</h3>
                <ul className={styles.blueprintList}>
                  {group.items.map((item) => (
                    <li key={item}>
                      <Check size={15} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className={styles.blueprintNote}>{group.note}</p>
                <Link
                  href={localizeHref(group.docHref, locale)}
                  className={styles.stepDocLink}
                >
                  <span>{group.docLabel}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          <div className={styles.docsShelf}>
            <h3>{text("配套产品文档与实战教程", "Related product docs & walkthroughs")}</h3>
            <div className={styles.docsShelfGrid}>
              {playbook.relatedDocs.map((doc) => (
                <Link
                  key={doc.href}
                  href={localizeHref(doc.href, locale)}
                  className={styles.docShelfCard}
                >
                  <span className={styles.docShelfBadge}>{doc.badge}</span>
                  <strong>{doc.title}</strong>
                  <p>{doc.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className={`${site.container} ${styles.relatedSection}`}>
          <div className={styles.relatedBlock}>
            <h3>{text("支撑该岗位的平台底座能力", "Platform capabilities behind this role")}</h3>
            <div className={styles.relatedCaps}>
              {capabilities.map((cap) => (
                <Link key={cap.slug} href={localizeHref(`/product/${cap.slug}`, locale)}>
                  <strong>{cap.name}</strong>
                  <span>{cap.summary}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className={styles.relatedBlock}>
            <h3>{text("切换其他岗位解决方案", "Switch role solutions")}</h3>
            <nav className={styles.roleSwitcher} aria-label={text("全部岗位导航", "All roles")}>
              {allRoles.map((item) => (
                <Link
                  key={item.slug}
                  href={localizeHref(`/solutions/${item.slug}`, locale)}
                  aria-current={item.slug === role.slug ? "page" : undefined}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>
        </section>

        <section className={site.cta}>
          <div className={site.container}>
            <h2>{role.ctaTitle}</h2>
            <p>{role.ctaDescription}</p>
            <div>
              <Link href={localizeHref("/poc", locale)} className={site.primaryLink}>
                {text("预约演示", "Book a Demo")}
                <ArrowRight size={15} />
              </Link>
              <Link href={localizeHref("/security", locale)} className={site.textLink}>
                {text("了解安全合规保障", "Security & Compliance")}
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
