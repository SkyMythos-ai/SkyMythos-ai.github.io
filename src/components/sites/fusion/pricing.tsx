import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  Check,
  Clock3,
  Cpu,
  Info,
  Layers3,
  MessageSquare,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  Workflow,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { localizeHref, type Locale } from "@/lib/i18n";
import {
  getPricingCopy,
  type ComparisonCell,
  type ComparisonGroup,
  type SuiteIconKey,
} from "./pricing-data";
import { SiteShell } from "./site-shell";
import site from "./site.module.css";
import styles from "./pricing.module.css";

const suiteIcons: Record<SuiteIconKey, LucideIcon> = {
  bot: Bot,
  workflow: Workflow,
  users: Users,
  book: BookOpen,
  zap: Zap,
  message: MessageSquare,
  cpu: Cpu,
  shield: ShieldCheck,
};

const comparisonGroupIcons: Record<ComparisonGroup["id"], LucideIcon> = {
  delivery: Layers3,
  suite: Bot,
  connectivity: Cpu,
  governance: ShieldCheck,
};

export function PricingOverview({ locale = "en" }: { locale?: Locale }) {
  const copy = getPricingCopy(locale).overview;
  return (
    <section
      className={`${site.container} ${styles.overview}`}
      aria-labelledby="pricing-overview-title"
    >
      <div className={styles.overviewLead}>
        <h2 id="pricing-overview-title">
          {copy.titleLine1}
          <br />
          {copy.titleLine2}
        </h2>
        <Link href={localizeHref("/pricing", locale)} className={site.textLink}>
          {copy.linkLabel} <ArrowRight size={15} />
        </Link>
      </div>
      <dl className={styles.overviewOptions}>
        {copy.items.map((item) => (
          <div key={item.name}>
            <dt>{item.name}</dt>
            <dd>{item.basis}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function ChecklistRow({
  label,
  included,
  note,
  tip,
}: {
  label: string;
  included: boolean;
  note?: string;
  tip?: string;
}) {
  return (
    <li className={included ? styles.itemIncluded : styles.itemMuted}>
      {included ? (
        <Check size={16} className={styles.checkIcon} aria-hidden="true" />
      ) : (
        <X size={16} className={styles.crossIcon} aria-hidden="true" />
      )}
      <span className={styles.itemText}>
        {tip ? (
          <span className={styles.tipAnchor} tabIndex={0}>
            <span className={styles.tipLabel}>{label}</span>
            <span role="tooltip" className={styles.tipBubble}>
              {tip}
            </span>
          </span>
        ) : (
          <span>{label}</span>
        )}
        {note && <span className={styles.itemNote}>{note}</span>}
      </span>
    </li>
  );
}

function ComparisonCellView({ cell }: { cell: ComparisonCell }) {
  const icon =
    cell.status === "included" ? (
      <Check size={15} className={styles.checkIcon} aria-hidden="true" />
    ) : cell.status === "excluded" ? (
      <X size={15} className={styles.crossIcon} aria-hidden="true" />
    ) : cell.status === "incoming" ? (
      <Clock3 size={15} className={styles.incomingIcon} aria-hidden="true" />
    ) : (
      <SlidersHorizontal size={15} className={styles.customIcon} aria-hidden="true" />
    );

  return (
    <div
      className={`${styles.cellInner} ${
        cell.status === "excluded" ? styles.cellExcluded : styles.cellActive
      }`}
    >
      {icon}
      <span className={styles.cellText}>
        <span>{cell.text}</span>
        {cell.badge && <span className={styles.cellBadge}>{cell.badge}</span>}
      </span>
    </div>
  );
}

export function PricingPage({ locale = "en" }: { locale?: Locale }) {
  const copy = getPricingCopy(locale);

  return (
    <SiteShell>
      <main id="main-content" className={styles.page}>
        <section className={styles.heroBand} aria-labelledby="pricing-page-title">
          <div className={site.container}>
            <header className={styles.heading}>
              <span className={styles.eyebrowPill}>{copy.eyebrow}</span>
              <h1 id="pricing-page-title">{copy.title}</h1>
              <p>{copy.subtitle}</p>
            </header>

            <div className={styles.suiteSection}>
              <h2 id="pricing-suite-heading">{copy.suiteHeading}</h2>
              <div className={styles.chipsPrimary}>
                {copy.suitePrimaryChips.map((chip) => {
                  const Icon = suiteIcons[chip.icon];
                  return (
                    <span key={chip.id} className={`${styles.suiteChip} ${styles.suiteChipLarge}`}>
                      <Icon size={17} aria-hidden="true" />
                      <span>{chip.label}</span>
                    </span>
                  );
                })}
              </div>
              <div className={styles.chipsSecondary}>
                {copy.suiteSecondaryChips.map((chip) => {
                  const Icon = suiteIcons[chip.icon];
                  return (
                    <span key={chip.id} className={styles.suiteChip}>
                      <Icon size={15} aria-hidden="true" />
                      <span>{chip.label}</span>
                      {chip.tag && <span className={styles.chipTag}>{chip.tag}</span>}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <div className={site.container}>
          <section className={styles.ossSection} aria-labelledby="oss-pricing-title">
            <header className={styles.sectionDividerHead}>
              <span className={styles.ossPill}>{copy.openSource.eyebrow}</span>
              <h2 id="oss-pricing-title">{copy.openSource.title}</h2>
              <p>{copy.openSource.subtitle}</p>
            </header>

            <div className={styles.plansGrid}>
              {copy.openSource.cards.map((card) => (
                <article key={card.id} className={styles.ossCard}>
                  <div>
                    <div className={styles.planTitleRow}>
                      <h3>{card.name}</h3>
                      <span className={styles.ossLicenseBadge}>{card.license}</span>
                    </div>
                    <div className={styles.priceRow}>
                      <span className={styles.priceLabel}>{card.priceLabel}</span>
                      <span className={styles.priceUnit}>{card.priceUnit}</span>
                    </div>
                    <p className={styles.tagline}>{card.tagline}</p>

                    <ul className={styles.ossHighlights}>
                      {card.highlights.map((item) => (
                        <li key={item}>
                          <Check size={15} aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <footer className={styles.ossActions}>
                    <a
                      href={card.primaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.ossPrimaryBtn}
                    >
                      <span>{card.primaryLabel}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                    <Link
                      href={localizeHref(card.secondaryHref, locale)}
                      className={styles.ossSecondaryLink}
                    >
                      <span>{card.secondaryLabel}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    {card.tertiaryLabel && card.tertiaryHref && (
                      <a
                        href={card.tertiaryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.ossSecondaryLink}
                      >
                        <span>{card.tertiaryLabel}</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                  </footer>
                </article>
              ))}
            </div>
          </section>

          <header className={styles.sectionDividerHead}>
            <h2>{copy.enterpriseHeading}</h2>
            <p>{copy.enterpriseSubtitle}</p>
          </header>

          <div className={styles.plansGrid}>
            {copy.plans.map((plan) => (
              <section
                key={plan.id}
                className={`${styles.planCard} ${plan.featured ? styles.featuredPlanCard : ""} ${plan.incoming ? styles.incomingPlanCard : ""}`}
                aria-labelledby={`plan-${plan.id}-title`}
              >
                {plan.badge && (
                  <span className={plan.incoming ? styles.incomingBadge : styles.floatingBadge}>
                    {plan.incoming && <Clock3 size={12} aria-hidden="true" />}
                    <span>{plan.badge}</span>
                  </span>
                )}

                <div className={styles.planTop}>
                  <p className={styles.modeSubtitle}>{plan.modeSubtitle}</p>
                  <div className={styles.planTitleRow}>
                    <h2 id={`plan-${plan.id}-title`}>{plan.name}</h2>
                    {plan.statusTag && <span className={styles.statusTag}>{plan.statusTag}</span>}
                  </div>
                  <div className={styles.priceRow}>
                    <span className={styles.priceLabel}>{plan.priceLabel}</span>
                    <span className={styles.priceUnit}>{plan.priceUnit}</span>
                  </div>
                  <p className={styles.tagline}>{plan.tagline}</p>

                  <Link
                    href={localizeHref(plan.primaryHref, locale)}
                    className={`${styles.primaryCta} ${
                      plan.featured
                        ? styles.primaryCtaFeatured
                        : plan.incoming
                          ? styles.primaryCtaIncoming
                          : ""
                    }`}
                  >
                    <span>{plan.primaryCta}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>

                  <div className={styles.secondaryRow}>
                    {plan.secondaryActions.map((action) => (
                      <Link
                        key={action.label}
                        href={localizeHref(action.href, locale)}
                        className={styles.secondaryAction}
                      >
                        {action.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className={`${styles.noticeBox} ${plan.incoming ? styles.noticeBoxIncoming : ""}`}>
                  <div className={styles.noticeHead}>
                    <Info size={15} aria-hidden="true" />
                    <strong>{plan.noticeTitle}</strong>
                  </div>
                  <p>{plan.noticeText}</p>
                </div>

                <div className={styles.planBody}>
                  <div className={styles.primaryGroupHeader}>
                    <span className={styles.groupLogoMark} aria-hidden="true">
                      <Layers3 size={16} />
                    </span>
                    <h3>{plan.primaryGroupTitle}</h3>
                  </div>

                  <ul className={styles.checklist}>
                    {plan.primaryItems.map((item) => (
                      <ChecklistRow key={item.label} {...item} />
                    ))}
                  </ul>
                </div>
              </section>
            ))}
          </div>

          <section
            id="comparison"
            className={styles.comparisonSection}
            aria-labelledby="pricing-comparison-title"
          >
            <header className={styles.comparisonHeader}>
              <h2 id="pricing-comparison-title">{copy.comparison.title}</h2>
              <p>{copy.comparison.subtitle}</p>
            </header>

            <div className={styles.comparisonCard}>
              <div className={styles.comparisonScroll}>
                <table className={styles.comparisonTable}>
                  <thead>
                    <tr>
                      <th scope="col" className={styles.colFeature}>
                        {copy.comparison.featureColLabel}
                      </th>
                      <th scope="col" className={styles.colByoc}>
                        <span className={styles.colHeadTitle}>{copy.comparison.byocColLabel}</span>
                        <span className={styles.colHeadSub}>{copy.comparison.byocColSub}</span>
                      </th>
                      <th scope="col" className={styles.colSaas}>
                        <span className={styles.colHeadRow}>
                          <span className={styles.colHeadTitle}>{copy.comparison.saasColLabel}</span>
                          <span className={styles.statusTag}>InComing</span>
                        </span>
                        <span className={styles.colHeadSub}>{copy.comparison.saasColSub}</span>
                      </th>
                    </tr>
                  </thead>

                  {copy.comparison.groups.map((group) => {
                    const GroupIcon = comparisonGroupIcons[group.id];
                    return (
                      <tbody key={group.id}>
                        <tr className={styles.groupRow}>
                          <th colSpan={3} scope="colgroup">
                            <span className={styles.groupRowInner}>
                              <GroupIcon size={15} aria-hidden="true" />
                              <span>{group.title}</span>
                              {group.tag && <span className={styles.groupTag}>{group.tag}</span>}
                            </span>
                          </th>
                        </tr>
                        {group.rows.map((row) => (
                          <tr key={row.feature} className={styles.featureRow}>
                            <th scope="row" className={styles.featureCell}>
                              {row.tip ? (
                                <span className={styles.tipAnchor} tabIndex={0}>
                                  <span className={styles.tipLabel}>{row.feature}</span>
                                  <span role="tooltip" className={styles.tipBubble}>
                                    {row.tip}
                                  </span>
                                </span>
                              ) : (
                                <span>{row.feature}</span>
                              )}
                            </th>
                            <td className={styles.cellByoc}>
                              <ComparisonCellView cell={row.byoc} />
                            </td>
                            <td className={styles.cellSaas}>
                              <ComparisonCellView cell={row.saas} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    );
                  })}
                </table>
              </div>
            </div>
          </section>

          <section
            id="private"
            className={styles.privateBanner}
            aria-labelledby="private-banner-heading"
          >
            <div className={styles.privateCopy}>
              <h2 id="private-banner-heading">{copy.privateBanner.title}</h2>
              <p>{copy.privateBanner.description}</p>
              <div className={styles.privateActions}>
                <Link
                  href={localizeHref(copy.privateBanner.primaryHref, locale)}
                  className={site.primaryLink}
                >
                  {copy.privateBanner.primaryLabel}
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link
                  href={localizeHref(copy.privateBanner.secondaryHref, locale)}
                  className={site.textLink}
                >
                  {copy.privateBanner.secondaryLabel}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className={styles.privateVisual} aria-hidden="true">
              <svg viewBox="0 0 320 180" fill="none">
                <rect
                  x="16"
                  y="24"
                  width="288"
                  height="132"
                  rx="16"
                  stroke="currentColor"
                  strokeOpacity="0.16"
                  strokeDasharray="4 4"
                />
                <rect
                  x="42"
                  y="46"
                  width="96"
                  height="88"
                  rx="12"
                  fill="var(--f-surface)"
                  stroke="currentColor"
                  strokeOpacity="0.22"
                />
                <rect
                  x="182"
                  y="46"
                  width="96"
                  height="88"
                  rx="12"
                  fill="var(--f-surface)"
                  stroke="currentColor"
                  strokeOpacity="0.22"
                />
                <path
                  d="M138 90H182"
                  stroke="var(--f-accent)"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                <circle cx="160" cy="90" r="14" fill="var(--f-accent-soft)" stroke="var(--f-accent)" />
                <path
                  d="M155 90L158.5 93.5L165.5 86.5"
                  stroke="var(--f-accent)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect x="58" y="64" width="64" height="10" rx="5" fill="var(--f-accent-soft)" />
                <rect x="58" y="84" width="48" height="8" rx="4" fill="currentColor" fillOpacity="0.14" />
                <rect x="58" y="100" width="56" height="8" rx="4" fill="currentColor" fillOpacity="0.1" />
                <rect x="198" y="64" width="64" height="10" rx="5" fill="var(--f-accent-soft)" />
                <rect x="198" y="84" width="52" height="8" rx="4" fill="currentColor" fillOpacity="0.14" />
                <rect x="198" y="100" width="44" height="8" rx="4" fill="currentColor" fillOpacity="0.1" />
              </svg>
            </div>
          </section>

          <p className={styles.footnote}>{copy.footnote}</p>
        </div>
      </main>
    </SiteShell>
  );
}
