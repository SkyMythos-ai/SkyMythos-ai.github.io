"use client";

import Link from "next/link";
import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  Pause,
  Play,
  Printer,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { localizeHref, type Locale } from "@/lib/i18n";
import { SiteMotionProvider } from "./site-motion";
import { SiteShell } from "./site-shell";
import { WhitepaperFeatureStage } from "./whitepaper-animations";
import {
  getWhitepaperData,
  type WhitepaperChapterId,
  type WhitepaperFeatureId,
  type WhitepaperStackLayer,
} from "./whitepaper-data";
import site from "./site.module.css";
import styles from "./whitepaper.module.css";

function subscribeMotionPreference(listener: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

function readMotionPreference() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribePageVisibility(listener: () => void) {
  document.addEventListener("visibilitychange", listener);
  return () => document.removeEventListener("visibilitychange", listener);
}

function readPageVisibility() {
  return document.visibilityState !== "hidden";
}

export function WhitepaperPage({ locale = "en" }: { locale?: Locale }) {
  const data = getWhitepaperData(locale);
  const href = (path: string) => localizeHref(path, locale);
  const theatreTabsId = useId();
  const stackTabsId = useId();

  const [activeChapter, setActiveChapter] =
    useState<WhitepaperChapterId>("overview");
  const [activeFeatureId, setActiveFeatureId] =
    useState<WhitepaperFeatureId>("skybot");
  const [phase, setPhase] = useState<number>(0);
  const [manualStepPicked, setManualStepPicked] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isInView, setIsInView] = useState<boolean>(true);
  const [playNonce, setPlayNonce] = useState<number>(0);
  const [activeLayerId, setActiveLayerId] =
    useState<WhitepaperStackLayer["id"]>("harness");

  const progressFillRef = useRef<HTMLDivElement>(null);
  const theatreRef = useRef<HTMLDivElement>(null);
  const featureTabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stackTabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const reducedMotion = useSyncExternalStore(
    subscribeMotionPreference,
    readMotionPreference,
    () => true,
  );

  const pageVisible = useSyncExternalStore(
    subscribePageVisibility,
    readPageVisibility,
    () => true,
  );

  const currentFeature =
    data.theatreSection.features.find((item) => item.id === activeFeatureId) ??
    data.theatreSection.features[0];

  const effectivePhase =
    reducedMotion && !manualStepPicked
      ? currentFeature.phases.length - 1
      : phase;
  const currentPhase =
    currentFeature.phases[effectivePhase] ?? currentFeature.phases[0];

  const currentLayer =
    data.architectureSection.layers.find((item) => item.id === activeLayerId) ??
    data.architectureSection.layers[2];

  const activeRun = isPlaying && isInView && pageVisible && !reducedMotion;

  // Fallback scroll progress listener for browsers without CSS scroll-driven animation support.
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (CSS.supports("animation-timeline", "scroll()")) return;

    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progressFillRef.current?.style.setProperty(
        "--wp-scroll-progress",
        String(ratio),
      );
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  // Track active section for sticky chapter navigation.
  useEffect(() => {
    const ids: WhitepaperChapterId[] = [
      "overview",
      "challenges",
      "interactive-capabilities",
      "architecture",
      "governance",
      "adoption",
    ];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveChapter(visible[0].target.id as WhitepaperChapterId);
        }
      },
      { rootMargin: "-140px 0px -45% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Pause animated stage when scrolled out of viewport.
  useEffect(() => {
    const element = theatreRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Auto-advance animation phases while playing and visible.
  useEffect(() => {
    if (!activeRun) return;
    const duration =
      currentFeature.phases[phase]?.durationMs ?? 2800;
    const timer = window.setTimeout(() => {
      setPhase((prev) => (prev + 1) % currentFeature.phases.length);
    }, duration);
    return () => window.clearTimeout(timer);
  }, [activeRun, activeFeatureId, phase, currentFeature.phases]);

  function selectFeature(id: WhitepaperFeatureId, shouldScroll = false) {
    setActiveFeatureId(id);
    setManualStepPicked(false);
    setPhase(reducedMotion ? currentFeature.phases.length - 1 : 0);
    setIsPlaying(!reducedMotion);
    setPlayNonce((n) => n + 1);

    const idx = data.theatreSection.features.findIndex((f) => f.id === id);
    if (idx >= 0) {
      featureTabRefs.current[idx]?.scrollIntoView({
        block: "nearest",
        inline: "nearest",
      });
    }

    if (shouldScroll) {
      document
        .getElementById("interactive-capabilities")
        ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  }

  function handleFeatureTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const list = data.theatreSection.features;
    let nextIndex = -1;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % list.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + list.length) % list.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = list.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const target = list[nextIndex];
    selectFeature(target.id);
    featureTabRefs.current[nextIndex]?.focus();
  }

  function handleStackTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const list = data.architectureSection.layers;
    let nextIndex = -1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % list.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + list.length) % list.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = list.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    setActiveLayerId(list[nextIndex].id);
    stackTabRefs.current[nextIndex]?.focus();
  }

  function handleTogglePlayback() {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    setManualStepPicked(false);
    setIsPlaying(true);
    setPlayNonce((n) => n + 1);
  }

  function handleReplay() {
    setManualStepPicked(false);
    setPhase(0);
    setIsPlaying(!reducedMotion);
    setPlayNonce((n) => n + 1);
  }

  function handlePickPhase(stepIndex: number) {
    setManualStepPicked(true);
    setPhase(stepIndex);
    setIsPlaying(false);
  }

  return (
    <SiteShell>
      <SiteMotionProvider>
        <main id="main-content" className={styles.whitepaperPage}>
          {/* Reading Progress Indicator */}
          <div className={styles.progressTrack} aria-hidden="true">
            <div ref={progressFillRef} className={styles.progressFill} />
          </div>

          {/* Sticky Chapter Navigation */}
          <div className={styles.chapterNavWrap}>
            <div className={`${site.container} ${styles.chapterNavInner}`}>
              <nav
                className={styles.chapterNavList}
                aria-label={
                  locale === "zh" ? "白皮书章节目录" : "Whitepaper chapters"
                }
              >
                {data.navItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={styles.chapterNavLink}
                    data-active={activeChapter === item.id}
                  >
                    <span className={styles.chapterNavCode}>{item.code}</span>
                    <span>{item.label}</span>
                  </a>
                ))}
              </nav>

              <button
                type="button"
                className={styles.printButton}
                onClick={() => window.print()}
              >
                <Printer size={14} aria-hidden="true" />
                <span>{data.masthead.printLabel}</span>
              </button>
            </div>
          </div>

          {/* Overview Masthead */}
          <section id="overview" className={styles.masthead}>
            <div className={site.container}>
              <span className={styles.editionBadge}>
                <Sparkles size={14} aria-hidden="true" />
                {data.masthead.editionBadge}
              </span>
              <h1 className={styles.mastheadTitle}>{data.masthead.title}</h1>
              <p className={styles.mastheadLead}>{data.masthead.lead}</p>

              <div className={styles.mastheadActions}>
                <a
                  href="#interactive-capabilities"
                  className={styles.primaryBtn}
                  onClick={(event) => {
                    event.preventDefault();
                    selectFeature(activeFeatureId, true);
                  }}
                >
                  <Play size={15} aria-hidden="true" />
                  <span>{data.masthead.primaryCta}</span>
                </a>
                <Link
                  href={href("/poc?enquiry=enterprise")}
                  className={styles.secondaryBtn}
                >
                  <span>{data.masthead.secondaryCta}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>

              <div className={styles.metaFactsGrid}>
                {data.masthead.metaFacts.map((fact) => (
                  <div key={fact.label} className={styles.metaFactCard}>
                    <span>{fact.label}</span>
                    <p>{fact.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Chapter 01: Six Structural Challenges */}
          <section
            id="challenges"
            className={`${styles.sectionBlock} ${styles.sectionAlt}`}
          >
            <div className={site.container}>
              <div className={styles.sectionHeader}>
                <p className={styles.eyebrow}>{data.challengesSection.eyebrow}</p>
                <h2 className={styles.sectionTitle}>
                  {data.challengesSection.title}
                </h2>
                <p className={styles.sectionLead}>
                  {data.challengesSection.lead}
                </p>
              </div>

              <div className={styles.challengesGrid}>
                {data.challengesSection.items.map((item) => (
                  <article key={item.id} className={styles.challengeCard}>
                    <div>
                      <div className={styles.challengeTop}>
                        <span className={styles.challengeIndex}>
                          {item.index}
                        </span>
                      </div>
                      <h3>{item.title}</h3>
                      <p className={styles.challengePain}>{item.pain}</p>
                    </div>

                    <div>
                      <div className={styles.challengeSolution}>
                        <strong>{item.solutionTitle}</strong>
                        <p>{item.solutionDetail}</p>
                      </div>
                      <button
                        type="button"
                        className={styles.challengeActionBtn}
                        style={{ marginTop: 14 }}
                        onClick={() => selectFeature(item.targetFeatureId, true)}
                      >
                        <Play size={12} aria-hidden="true" />
                        <span>{item.actionLabel}</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Chapter 02: Interactive Feature Animation Theatre */}
          <section
            id="interactive-capabilities"
            ref={theatreRef}
            className={styles.sectionBlock}
          >
            <div className={site.container}>
              <div className={styles.sectionHeader}>
                <p className={styles.eyebrow}>{data.theatreSection.eyebrow}</p>
                <h2 className={styles.sectionTitle}>
                  {data.theatreSection.title}
                </h2>
                <p className={styles.sectionLead}>{data.theatreSection.lead}</p>
              </div>

              <div className={styles.theatreLayout}>
                {/* Left Feature Selector Tabs */}
                <div
                  className={styles.featureTablist}
                  role="tablist"
                  aria-label={data.theatreSection.tablistLabel}
                >
                  {data.theatreSection.features.map((feature, index) => {
                    const selected = feature.id === activeFeatureId;
                    return (
                      <button
                        key={feature.id}
                        ref={(el) => {
                          featureTabRefs.current[index] = el;
                        }}
                        type="button"
                        role="tab"
                        id={`${theatreTabsId}-tab-${feature.id}`}
                        aria-selected={selected}
                        tabIndex={selected ? 0 : -1}
                        className={styles.featureTab}
                        onClick={() => selectFeature(feature.id)}
                        onKeyDown={(event) => handleFeatureTabKeyDown(event, index)}
                      >
                        <div className={styles.featureTabHead}>
                          <span className={styles.featureTabCode}>
                            {feature.index}
                          </span>
                          <span className={styles.featureTabTag}>
                            {feature.shortTag}
                          </span>
                        </div>
                        <span className={styles.featureTabName}>
                          {feature.name}
                        </span>
                        {selected && (
                          <span
                            className={styles.featureTabProgress}
                            aria-hidden="true"
                          >
                            <span
                              className={styles.featureTabProgressBar}
                              style={{
                                transform: `scaleX(${(effectivePhase + 1) / feature.phases.length})`,
                                transition: "transform 280ms ease",
                              }}
                            />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Right Interactive Stage Shell */}
                <div
                  role="tabpanel"
                  id={`${theatreTabsId}-panel-${currentFeature.id}`}
                  aria-labelledby={`${theatreTabsId}-tab-${currentFeature.id}`}
                  className={styles.stageShell}
                >
                  <div className={styles.stageTopBar}>
                    <div className={styles.stageIdentity}>
                      <span className={styles.stageDemoBadge}>
                        <span
                          className={styles.stageLiveDot}
                          data-playing={activeRun}
                        />
                        {data.theatreSection.demoTag}
                      </span>
                      <h3 className={styles.stageTitle}>
                        {currentFeature.index} · {currentFeature.name}
                      </h3>
                    </div>

                    <div className={styles.stageControls}>
                      <button
                        type="button"
                        className={styles.controlBtn}
                        onClick={handleTogglePlayback}
                      >
                        {isPlaying && !reducedMotion ? (
                          <>
                            <Pause size={13} aria-hidden="true" />
                            <span>{data.theatreSection.pauseLabel}</span>
                          </>
                        ) : (
                          <>
                            <Play size={13} aria-hidden="true" />
                            <span>{data.theatreSection.playLabel}</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        className={styles.controlBtn}
                        onClick={handleReplay}
                      >
                        <RotateCcw size={13} aria-hidden="true" />
                        <span>{data.theatreSection.replayLabel}</span>
                      </button>
                    </div>
                  </div>

                  <div className={styles.stageLeadWrap}>
                    <h4 className={styles.stageHeadline}>
                      {currentFeature.headline}
                    </h4>
                    <p className={styles.stageSummary}>
                      {currentFeature.summary}
                    </p>
                  </div>

                  {/* Animated Mechanism Canvas */}
                  <div className={styles.stageCanvasWrap}>
                    <WhitepaperFeatureStage
                      featureId={currentFeature.id}
                      phase={effectivePhase}
                      playNonce={playNonce}
                      locale={locale}
                    />
                  </div>

                  {/* 4-Step Phase Timeline Scrubber */}
                  <div className={styles.timelineBar}>
                    {currentFeature.phases.map((step, idx) => {
                      const isCurrent = idx === effectivePhase;
                      return (
                        <button
                          key={step.id}
                          type="button"
                          className={styles.phaseStepBtn}
                          aria-current={isCurrent ? "step" : undefined}
                          onClick={() => handlePickPhase(idx)}
                        >
                          <span className={styles.phaseStepNum}>
                            {step.step}
                          </span>
                          <span className={styles.phaseStepLabel}>
                            {step.label}
                          </span>
                          <span className={styles.phaseStepBar} aria-hidden="true">
                            {isCurrent && (
                              <span
                                key={`${currentFeature.id}-${idx}-${playNonce}-${activeRun}`}
                                className={styles.phaseStepFill}
                                data-animating={activeRun}
                                style={
                                  {
                                    "--phase-duration": `${step.durationMs}ms`,
                                    transform: activeRun ? undefined : "scaleX(1)",
                                  } as React.CSSProperties
                                }
                              />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Live Phase Caption */}
                  <div className={styles.phaseNarration} aria-live="polite">
                    <span className={styles.phaseNarrationBadge}>
                      {data.theatreSection.phaseIndicatorPrefix} {currentPhase.step}
                    </span>
                    <span>{currentPhase.caption}</span>
                  </div>

                  {/* Architectural Takeaways & Links */}
                  <div className={styles.stageTakeaways}>
                    <p className={styles.takeawaysLabel}>
                      {data.theatreSection.takeawaysHeading}
                    </p>
                    <div className={styles.takeawaysGrid}>
                      {currentFeature.takeaways.map((takeaway) => (
                        <div key={takeaway.label} className={styles.takeawayItem}>
                          <strong>{takeaway.label}</strong>
                          <p>{takeaway.detail}</p>
                        </div>
                      ))}
                    </div>

                    <div className={styles.stageLinksBar}>
                      <Link
                        href={href(currentFeature.productHref)}
                        className={styles.inlineTextLink}
                      >
                        <span>{currentFeature.productLabel}</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                      <Link
                        href={href(currentFeature.docsHref)}
                        className={styles.inlineTextLink}
                      >
                        <BookOpen size={14} aria-hidden="true" />
                        <span>{currentFeature.docsLabel}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Chapter 03: Three-Layer Full Stack Architecture */}
          <section
            id="architecture"
            className={`${styles.sectionBlock} ${styles.sectionAlt}`}
          >
            <div className={site.container}>
              <div className={styles.sectionHeader}>
                <p className={styles.eyebrow}>
                  {data.architectureSection.eyebrow}
                </p>
                <h2 className={styles.sectionTitle}>
                  {data.architectureSection.title}
                </h2>
                <p className={styles.sectionLead}>
                  {data.architectureSection.lead}
                </p>
              </div>

              <div
                className={styles.stackSwitcher}
                role="tablist"
                aria-label={data.architectureSection.tablistLabel}
              >
                {data.architectureSection.layers.map((layer, index) => {
                  const selected = layer.id === activeLayerId;
                  return (
                    <button
                      key={layer.id}
                      ref={(el) => {
                        stackTabRefs.current[index] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`${stackTabsId}-tab-${layer.id}`}
                      aria-selected={selected}
                      tabIndex={selected ? 0 : -1}
                      className={styles.stackTab}
                      onClick={() => setActiveLayerId(layer.id)}
                      onKeyDown={(event) => handleStackTabKeyDown(event, index)}
                    >
                      <div className={styles.stackTabTop}>
                        <span className={styles.stackStep}>{layer.step}</span>
                        <span
                          className={styles.stackBadge}
                          data-edition={layer.editionType}
                        >
                          {layer.badge}
                        </span>
                      </div>
                      <h3>{layer.name}</h3>
                      <p>{layer.role}</p>
                    </button>
                  );
                })}
              </div>

              <div
                role="tabpanel"
                id={`${stackTabsId}-panel-${currentLayer.id}`}
                aria-labelledby={`${stackTabsId}-tab-${currentLayer.id}`}
                className={styles.stackDetailCard}
              >
                <div>
                  <h4>{currentLayer.name}</h4>
                  <p className={styles.stackSummary}>{currentLayer.summary}</p>
                  <ul className={styles.stackBulletList}>
                    {currentLayer.stackItems.map((bullet) => (
                      <li key={bullet}>
                        <Check size={15} aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.stackHandoffBox}>
                  <span>{currentLayer.handoffLabel}</span>
                  <p>{currentLayer.handoffDetail}</p>
                  <div className={styles.stageLinksBar} style={{ marginTop: 0, paddingTop: 12 }}>
                    <Link
                      href={href(currentLayer.productHref)}
                      className={styles.inlineTextLink}
                    >
                      <span>{currentLayer.productLabel}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    <Link
                      href={href(currentLayer.docsHref)}
                      className={styles.inlineTextLink}
                    >
                      <BookOpen size={14} aria-hidden="true" />
                      <span>{currentLayer.docsLabel}</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Chapter 04: Dark Governance Band & Comparison Matrix */}
          <section id="governance" className={styles.governanceBand}>
            <div className={site.container}>
              <div className={styles.sectionHeader}>
                <p className={styles.eyebrow}>
                  {data.governanceSection.eyebrow}
                </p>
                <h2 className={styles.sectionTitle}>
                  {data.governanceSection.title}
                </h2>
                <p className={styles.sectionLead}>
                  {data.governanceSection.lead}
                </p>
              </div>

              <h3 className={styles.subSectionTitle}>
                {data.governanceSection.boundariesTitle}
              </h3>
              <div className={styles.boundariesGrid}>
                {data.governanceSection.boundaries.map((boundary) => (
                  <article key={boundary.id} className={styles.boundaryCard}>
                    <span className={styles.boundaryBadge}>
                      {boundary.badge}
                    </span>
                    <h4>{boundary.title}</h4>
                    <p>{boundary.detail}</p>
                  </article>
                ))}
              </div>

              <h3 className={styles.subSectionTitle}>
                {data.governanceSection.comparisonTitle}
              </h3>
              <div className={styles.comparisonTableWrap}>
                <table className={styles.comparisonTable}>
                  <thead>
                    <tr>
                      <th scope="col">
                        {data.governanceSection.comparisonHeaders.dimension}
                      </th>
                      <th scope="col">
                        {data.governanceSection.comparisonHeaders.traditional}
                      </th>
                      <th scope="col">
                        {data.governanceSection.comparisonHeaders.harness}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.governanceSection.comparisonRows.map((row) => (
                      <tr key={row.dimension}>
                        <td className={styles.comparisonDim}>
                          {row.dimension}
                        </td>
                        <td className={styles.comparisonTrad}>
                          {row.traditional}
                        </td>
                        <td className={styles.comparisonHarness}>
                          {row.harness}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Chapter 05: Enterprise Adoption & Closing CTA */}
          <section id="adoption" className={styles.sectionBlock}>
            <div className={site.container}>
              <div className={styles.sectionHeader}>
                <p className={styles.eyebrow}>{data.adoptionSection.eyebrow}</p>
                <h2 className={styles.sectionTitle}>
                  {data.adoptionSection.title}
                </h2>
                <p className={styles.sectionLead}>
                  {data.adoptionSection.lead}
                </p>
              </div>

              <div className={styles.roadmapGrid}>
                {data.adoptionSection.steps.map((step) => (
                  <article key={step.step} className={styles.roadmapCard}>
                    <span className={styles.roadmapStep}>{step.step}</span>
                    <h3>{step.title}</h3>
                    <p>{step.summary}</p>
                    <ul>
                      {step.deliverables.map((item) => (
                        <li key={item}>
                          <Check size={14} aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              <div className={styles.closingCtaCard}>
                <div className={styles.closingCtaCopy}>
                  <h3>{data.adoptionSection.ctaTitle}</h3>
                  <p>{data.adoptionSection.ctaLead}</p>
                </div>
                <div className={styles.closingCtaActions}>
                  <Link
                    href={href("/poc?enquiry=enterprise")}
                    className={styles.primaryBtn}
                  >
                    <span>{data.adoptionSection.primaryCta}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                  <Link href={href("/security")} className={styles.secondaryBtn}>
                    <span>{data.adoptionSection.secondaryCta}</span>
                  </Link>
                  <Link
                    href={href("/docs/whitepaper")}
                    className={styles.inlineTextLink}
                  >
                    <BookOpen size={14} aria-hidden="true" />
                    <span>{data.adoptionSection.tertiaryCta}</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>
      </SiteMotionProvider>
    </SiteShell>
  );
}
