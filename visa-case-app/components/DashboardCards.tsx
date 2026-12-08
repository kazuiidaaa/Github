"use client";

import { useId } from "react";
import type { Summary } from "@/lib/caseMetrics";
import { useMetricText } from "@/lib/i18n/metrics";
import { metricsFor, type CardKey } from "@/lib/dashboardMetrics";

export type { CardKey };

/** 案件一覧の件数の行（ホームと同じ形）。押すと絞り込む。選択中は下線と太字で示し、説明を下に出す。 */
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
  const activeText = active && active !== "total" ? metricText(active) : null;
  return (
    <div className="home-beat mb-6">
      <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1 px-2 text-sm text-slate-600">
        {metricsFor().map((m) => {
          const { label, description } = metricText(m.key);
          const descId = `${uid}-${m.key}`;
          return (
            <span key={m.key}>
              <button
                type="button"
                onClick={() => onSelect(m.key)}
                aria-pressed={active === m.key}
                aria-describedby={descId}
                title={description}
                className="inline-flex min-h-[44px] items-center gap-1.5 border-b-2 border-transparent hover:text-foreground aria-pressed:border-accent aria-pressed:font-bold aria-pressed:text-foreground"
              >
                {label}
                <span className="font-bold tabular-nums text-foreground">{summary[m.field]}</span>
              </button>
              <span id={descId} className="sr-only">
                {description}
              </span>
            </span>
          );
        })}
      </div>
      {activeText && (
        <p className="mt-2 px-2 text-xs text-slate-600">
          <span className="font-bold">{activeText.label}</span>
          {" — "}
          {activeText.description}
        </p>
      )}
    </div>
  );
}
