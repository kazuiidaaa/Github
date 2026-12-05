"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { scrollBehavior } from "@/lib/motion";
import type { Summary } from "@/lib/caseMetrics";
import { useT } from "@/lib/i18n/LanguageProvider";
import { useMetricText } from "@/lib/i18n/metrics";
import { HOME_METRIC_KEYS, metricsFor, type CardKey, type MetricDefinition } from "@/lib/dashboardMetrics";

export type { CardKey };

// hover は Tailwind v4 が @media (hover: hover) で囲む（タッチで固着しない）。浮く動きは動きを減らす設定では付けない。押した瞬間は active: で即時に示す
const CARD_BASE = "mac-metric rounded-2xl border bg-white motion-safe:hover:-translate-y-0.5 hover:shadow-raised md:hover:shadow-mac-raised active:bg-slate-100";

/**
 * 説明文は操作できる要素の外に置く（タップで誤って絞り込まれないようにする）。
 * 狭い幅（md 未満）では説明文を隠し、情報ボタンで共通の説明欄に表示する。
 */
function CardShell({
  metric,
  summary,
  descId,
  className,
  infoOpen,
  onInfo,
  compact,
  children,
}: {
  metric: MetricDefinition;
  summary: Summary;
  descId: string;
  className: string;
  infoOpen: boolean;
  onInfo: () => void;
  /** PC 版の案件一覧用：説明を見えない位置へ置き（読み上げには残す）、カードを低くする */
  compact?: boolean;
  children: (body: React.ReactNode) => React.ReactNode;
}) {
  const t = useT();
  const { label, description } = useMetricText()(metric.key);
  return (
    <div className={`${className} ${compact ? "mac-metric-compact" : ""} relative w-36 shrink-0 snap-start md:w-auto`} title={description}>
      {children(
        <>
          <span className="mac-metric-label block pr-7 text-xs text-slate-500 md:pr-0">{label}</span>
          <span className="mac-metric-value mt-1 block text-2xl font-semibold">{summary[metric.field]}</span>
        </>,
      )}
      <button
        type="button"
        onClick={onInfo}
        aria-expanded={infoOpen}
        aria-label={t(infoOpen ? "display.metricInfoHide" : "display.metricInfoShow", { label })}
        className="absolute right-1 top-1 flex h-9 w-9 items-center justify-center rounded-full text-slate-500 md:hidden"
      >
        <span aria-hidden="true" className="flex h-5 w-5 items-center justify-center rounded-full border border-current text-xs font-bold leading-none">
          i
        </span>
      </button>
      <p id={descId} className={`hidden px-4 pb-4 text-xs leading-relaxed text-slate-500 md:block md:sr-only`}>
        {description}
      </p>
    </div>
  );
}

/** 狭い幅では1段の横スクロール（スナップ付き）、md 以上は従来の格子。 */
function MetricRow({
  gridClass,
  metrics,
  activeKey,
  renderCard,
  footer,
  className = "",
}: {
  gridClass: string;
  metrics: MetricDefinition[];
  activeKey?: CardKey | null;
  renderCard: (m: MetricDefinition, info: { open: boolean; toggle: () => void }) => React.ReactNode;
  className?: string;
  /** PC 版：カードの下に出す 1 行（選択中のカードの説明） */
  footer?: React.ReactNode;
}) {
  const t = useT();
  const metricText = useMetricText();
  const [infoKey, setInfoKey] = useState<CardKey | null>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = rowRef.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
    el?.parentElement?.scrollIntoView?.({ inline: "center", block: "nearest", behavior: scrollBehavior() });
  }, [activeKey]);
  const shown = metrics.find((m) => m.key === infoKey);
  const shownText = shown ? metricText(shown.key) : null;
  return (
    <div className={className}>
      <div
        ref={rowRef}
        className={`mac-metric-row anim-stagger flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 py-1 md:snap-none md:overflow-visible md:p-0 ${gridClass}`}
      >
        {metrics.map((m) => renderCard(m, { open: infoKey === m.key, toggle: () => setInfoKey(infoKey === m.key ? null : m.key) }))}
      </div>
      {footer}
      {shown && shownText && (
        <p role="status" className="mt-2 mac-notice rounded-xl border border-line-strong px-3 py-2 text-xs leading-relaxed text-slate-600 md:hidden">
          <span className="font-bold">{shownText.label}</span>{t("display.metricLabelDescJoin")}{shownText.description}
        </p>
      )}
    </div>
  );
}

/** 案件一覧の指標カード（押すと絞り込む）。 */
export function DashboardCards({
  summary,
  active,
  onSelect,
}: {
  summary: Summary;
  active: CardKey | null;
  onSelect: (key: CardKey) => void;
}) {
  const uid = useId();
  const metricText = useMetricText();
  const activeText = active ? metricText(active) : null;
  return (
    <MetricRow
      className="mb-6"
      footer={
        activeText && (
          <p className="mt-2 hidden text-mac-footnote text-slate-600 md:block">
            <span className="font-bold">{activeText.label}</span>
            {" — "}
            {activeText.description}
          </p>
        )
      }
      gridClass="md:grid md:grid-cols-[repeat(auto-fill,minmax(min(100%,8rem),1fr))]"
      metrics={metricsFor()}
      activeKey={active}
      renderCard={(m, info) => {
        const descId = `${uid}-${m.key}`;
        return (
          <CardShell
            key={m.key}
            metric={m}
            summary={summary}
            descId={descId}
            infoOpen={info.open}
            onInfo={info.toggle}
            compact
            className={`${CARD_BASE} hover:bg-slate-50 ${active === m.key ? "border-accent ring-2 ring-accent" : "border-slate-200"}`}
          >
            {(body) => (
              <button onClick={() => onSelect(m.key)} aria-pressed={active === m.key} aria-describedby={descId} className="block w-full rounded-t-2xl p-3 pb-2 text-left md:p-4 md:pb-3">
                {body}
              </button>
            )}
          </CardShell>
        );
      }}
    />
  );
}

/** ホームの指標カード（押すと案件一覧の対応する絞り込みへ移動する）。 */
export function HomeMetricCards({ summary }: { summary: Summary }) {
  const uid = useId();
  return (
    <MetricRow
      gridClass="md:grid md:grid-cols-[repeat(auto-fill,minmax(min(100%,9.5rem),1fr))]"
      metrics={metricsFor(HOME_METRIC_KEYS)}
      renderCard={(m, info) => {
        const descId = `${uid}-${m.key}`;
        return (
          <CardShell key={m.key} metric={m} summary={summary} descId={descId} infoOpen={info.open} onInfo={info.toggle} className={`${CARD_BASE} border-slate-200 hover:bg-slate-50`}>
            {(body) => (
              <Link href={m.href} aria-describedby={descId} className="block rounded-t-2xl p-3 pb-2 md:p-4 md:pb-2">
                {body}
              </Link>
            )}
          </CardShell>
        );
      }}
    />
  );
}
