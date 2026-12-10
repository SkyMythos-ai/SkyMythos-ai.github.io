"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Bot,
  Layers3,
  Network,
  Pause,
  Play,
  Terminal,
  Users,
  Wrench,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { localizeHref, type Locale } from "@/lib/i18n";
import { useSiteMotion } from "./site-motion";
import site from "./site.module.css";
import home from "./home.module.css";
import motion from "./hero-motion.module.css";

const words = [
  { zh: "完成工作", en: "deliver work.", href: "/harness", Icon: Bot },
  { zh: "编排多端 CLI", en: "orchestrate CLIs.", href: "/solir", Icon: Terminal },
  { zh: "路由大模型", en: "route models.", href: "/ai-gateway", Icon: Network },
];

/** 词带按时间推进，工作台按滚动展开；二者不截获访客的原生滚轮。 */
export function HomeHero({ locale, children }: { locale: Locale; children: ReactNode }) {
  const { enabled, running, reducedMotion, paused, togglePaused } = useSiteMotion();
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const text = (zh: string, en: string) => (locale === "zh" ? zh : en);
  const selected = enabled ? active : 0;

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running || !inView || hovered || focused) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % words.length), 2800);
    return () => window.clearInterval(timer);
  }, [running, inView, hovered, focused]);

  useEffect(() => {
    const section = sectionRef.current;
    const camera = cameraRef.current;
    if (!enabled || !section || !camera) return;
    let frame = 0;
    const render = () => {
      frame = 0;
      const rect = camera.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (window.innerHeight * 0.9 - rect.top) / (window.innerHeight * 0.6)));
      const spread = Math.max(0, Math.min(1, -section.getBoundingClientRect().top / 600));
      camera.style.setProperty("--camera-progress", String(progress));
      section.style.setProperty("--hero-spread", String(spread));
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(render);
    };
    render();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      camera.style.removeProperty("--camera-progress");
      section.style.removeProperty("--hero-spread");
    };
  }, [enabled]);

  return (
    <section className={`${home.hero} ${motion.hero}`} ref={sectionRef} aria-labelledby="home-title" data-hero-playing={running && inView}>
      <div className={motion.field} aria-hidden="true">
        <div className={`${motion.nodePosition} ${motion.tools}`}><span><Wrench />{text("多 Agent CLI", "Agent CLIs")}</span></div>
        <div className={`${motion.nodePosition} ${motion.knowledge}`}><span><BookOpen />{text("企业知识", "Knowledge")}</span></div>
        <div className={`${motion.nodePosition} ${motion.flows}`}><span><Layers3 />{text("推理网关", "AI-Gateway")}</span></div>
        <div className={`${motion.nodePosition} ${motion.employees}`}><span><Users />{text("数字员工", "AI employees")}</span></div>
        <svg className={motion.connections} viewBox="0 0 1440 600" fill="none" preserveAspectRatio="none">
          <path d="M160 160C320 160 330 440 580 540M1280 120C1110 120 1110 450 860 540M120 390C300 390 350 520 580 540M1320 400C1130 400 1100 520 860 540" />
        </svg>
      </div>
      <div className={`${site.container} ${home.heroContent}`} ref={contentRef}>
        <nav className={home.productSuiteStrip} aria-label={text("三大产品快速入口", "Product suite quick links")}>
          <Link href={localizeHref("/solir", locale)} className={home.suiteChipLink}>
            <span className={home.suiteDotOss} aria-hidden="true" />
            <span>Solir</span>
            <span className={home.suiteTag}>{text("开源 ADE", "OSS ADE")}</span>
          </Link>
          <Link href={localizeHref("/ai-gateway", locale)} className={home.suiteChipLink}>
            <span className={home.suiteDotOss} aria-hidden="true" />
            <span>AI-Gateway</span>
            <span className={home.suiteTag}>{text("开源网关", "OSS Gateway")}</span>
          </Link>
          <Link href={localizeHref("/harness", locale)} className={home.suiteChipLink}>
            <span className={home.suiteDotEnt} aria-hidden="true" />
            <span>SkyMythos Harness</span>
            <span className={home.suiteTag}>{text("企业平台", "Enterprise")}</span>
          </Link>
        </nav>

        <h1 id="home-title" aria-label={text("让 AI 完成工作，让能力留在企业。", "Let AI do the work. Keep the capability.")}>
          <span className={home.titleLine}>
            {text("让 AI", "Let AI")}{" "}
            <span
              className={motion.wordReel}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              onFocusCapture={() => setFocused(true)}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
              }}
            >
              {words.map(({ zh, en, Icon }) => (
                <span key={zh} className={`${home.taskPill} ${motion.wordSizer}`} aria-hidden="true">
                  <Icon />
                  {text(zh, en)}
                </span>
              ))}
              {words.map(({ zh, en, href, Icon }, index) => {
                const delta = (index - selected + words.length) % words.length;
                const offset = delta === 2 ? -1 : delta;
                return (
                  <Link
                    key={zh}
                    href={localizeHref(href, locale)}
                    className={`${home.taskPill} ${motion.reelWord}`}
                    data-offset={offset}
                    aria-hidden={offset !== 0}
                    tabIndex={offset === 0 ? 0 : -1}
                    aria-label={text(`了解${zh}`, `Explore: ${en}`)}
                  >
                    <Icon aria-hidden="true" />
                    {text(zh, en)}
                  </Link>
                );
              })}
            </span>
          </span>
          <span className={home.titleLine}>{text("让能力留在企业。", "Keep the capability.")}</span>
        </h1>
        <p className={home.heroDescription}>
          {text(
            "SkyMythos 打造从开发者终端到企业云端的 AI Agent 全栈产品体系：开源多 Agent CLI ADE（Solir）、开源高性能推理网关（AI-Gateway），以及面向企业私有化部署的 Agent Harness 平台（SkyMythos Harness）。",
            "SkyMythos builds the full-stack AI agent engineering ecosystem: open-source multi-Agent CLI ADE (Solir), open-source LLM gateway (AI-Gateway), and our enterprise Agent Harness platform (SkyMythos Harness).",
          )}
        </p>
        <div className={home.heroActions}>
          <a href="#products" className={site.primaryLink}>
            {text("探索三大产品", "Explore Our Products")}
            <ArrowRight size={16} />
          </a>
          <Link href={localizeHref("/poc", locale)} className={site.secondaryLink}>
            {text("预约企业演示", "Book a Demo")}
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
      <div className={`${home.heroProduct} ${motion.cameraAnchor}`} id="product-demo" ref={cameraRef}>
        <div className={home.showcaseCaptionBar}>
          <span>
            <strong>SkyMythos Harness</strong> ·{" "}
            {text("企业级 AI-Native 工作台实时推演", "Interactive enterprise workbench preview")}
          </span>
          <span className={home.showcaseCaptionLinks}>
            <Link href={localizeHref("/solir", locale)}>
              {text("开源 Solir ADE", "Solir OSS ADE")} <ArrowRight size={12} aria-hidden="true" />
            </Link>
            <Link href={localizeHref("/ai-gateway", locale)}>
              {text("开源 AI-Gateway", "AI-Gateway OSS")} <ArrowRight size={12} aria-hidden="true" />
            </Link>
          </span>
        </div>
        <div className={motion.controls}>
          <button type="button" onClick={togglePaused} disabled={reducedMotion} aria-pressed={paused}>
            {paused ? <Play size={13} /> : <Pause size={13} />}
            {reducedMotion ? text("已减少动态效果", "Reduced motion") : paused ? text("播放页面动效", "Play page motion") : text("暂停页面动效", "Pause page motion")}
          </button>
        </div>
        <div className={motion.cameraFrame}>{children}</div>
      </div>
    </section>
  );
}
