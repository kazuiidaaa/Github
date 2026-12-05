"use client";

import Link from "next/link";
import { useMemo } from "react";
import { ExpiryBadge } from "@/components/ExpiryBadge";
import { WorkflowBadge } from "@/components/WorkflowBadge";
import { applyFilter, DEFAULT_FILTER, summarize, type CaseRow } from "@/lib/caseMetrics";
import { HOME_METRIC_KEYS, metricsFor } from "@/lib/dashboardMetrics";
import { urgentCases } from "@/lib/urgentCases";
import { useMetricText } from "@/lib/i18n/metrics";
import { useT } from "@/lib/i18n/LanguageProvider";
import { nextActionMessage } from "@/lib/i18n/nextActionText";
import { formatDateTime } from "@/lib/format";
import { useCan, useCases, useStoreError, useStoreLoaded } from "@/lib/store";

const LIST_SIZE = 5;
const URGENT_SIZE = 10;

// Linear を手本にした一覧の行。氏名・案件名・状態や期限の位置を、区画をまたいで揃える
const ROW = "home-row grid gap-x-4 gap-y-1 px-2 py-2.5 text-sm md:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)_minmax(0,2fr)_minmax(0,1.3fr)] md:items-center";

function Name({ row: { record: c } }: { row: Pick<CaseRow, "record"> }) {
  const t = useT();
  return (
    <>
      <span className="truncate font-bold">{c.applicant.legalName || <span className="text-slate-500">{t("home.unentered")}</span>}</span>
      <Link href={`/cases/${c.id}`} className="home-row-link truncate text-slate-600">
        {c.caseName}
      </Link>
    </>
  );
}

function SectionHead({ title, href, link }: { title: string; href?: string; link?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-slate-200 px-2 pb-2">
      <h2 className="text-sm font-bold">{title}</h2>
      {href && (
        <Link href={href} className="shrink-0 text-xs text-slate-600 hover:text-foreground hover:underline">
          {link}
        </Link>
      )}
    </div>
  );
}

export default function HomePage() {
  const t = useT();
  const cases = useCases();
  const loaded = useStoreLoaded();
  const error = useStoreError();
  const canEdit = useCan("edit");
  const metricText = useMetricText();

  const summary = useMemo(() => summarize(cases), [cases]);
  const urgentAll = useMemo(() => urgentCases(cases), [cases]);
  const urgent = urgentAll.slice(0, URGENT_SIZE);
  const recent = useMemo(() => applyFilter(cases, DEFAULT_FILTER).slice(0, LIST_SIZE), [cases]);

  return (
    <div className="plain-ui">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold md:text-mac-title1">{t("home.title")}</h1>
        <span className="flex items-center gap-3">
          <Link href="/cases" className="mac-button inline-flex min-h-[44px] items-center rounded-full border border-line-strong bg-white px-4 text-sm font-bold text-slate-700 hover:bg-slate-100 active:bg-slate-200">
            {t("home.openCases")}
          </Link>
          {canEdit && (
            // PC 版は、ツールバーに同じ「新規案件」があるため、ページ内のボタンを出さない（案件一覧と同じ。md 未満のみ残す）
            <Link href="/cases/new" className="mac-button inline-flex min-h-[44px] items-center rounded-full bg-accent px-4 text-sm font-bold text-accent-text hover:bg-accent-hover md:hidden">
              {t("home.newCase")}
            </Link>
          )}
        </span>
      </div>

      {!loaded ? (
        <p className="text-sm text-slate-500" role={error ? "alert" : "status"}>
          {error ? t("home.loadFailed") : t("common.loading")}
        </p>
      ) : (
        <>
          <section aria-label={t("home.countsAria")} className="home-beat mb-8">
            <p className="flex flex-wrap items-baseline gap-x-5 gap-y-1 px-2 text-sm text-slate-600">
              <span>{t("home.countsTitle", { total: summary.total })}</span>
              {metricsFor(HOME_METRIC_KEYS).map((m) => (
                <Link key={m.key} href={m.href} title={metricText(m.key).description} className="inline-flex min-h-[32px] items-center gap-1.5 hover:text-foreground">
                  {metricText(m.key).label}
                  <span className="font-bold tabular-nums text-foreground">{summary[m.field]}</span>
                </Link>
              ))}
            </p>
          </section>

          <section aria-label={t("home.urgentAria")} className="home-beat home-beat-2 mb-10">
            <SectionHead
              title={t("home.urgentTitle")}
              href={urgentAll.length > 0 ? "/cases?within30=1&sort=expiry" : undefined}
              link={t("home.urgentSeeAll", { count: urgentAll.length })}
            />
            {urgentAll.length === 0 ? (
              <p className="px-2 py-3 text-sm text-slate-600">{t("home.urgentNone")}</p>
            ) : (
              <ul className="plain-list divide-y divide-slate-200">
                {urgent.map((row) => (
                  <li key={row.record.id} className={ROW}>
                    <Name row={row} />
                    <span className="text-slate-600">
                      <span className="sr-only">{t("home.nextActionHeading")}</span>
                      {nextActionMessage(t, row.record)}
                    </span>
                    <span className="md:justify-self-end">
                      <ExpiryBadge date={row.record.applicant.residenceExpiryDate} />
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section aria-label={t("home.recentAria")} className="home-beat home-beat-3">
            <SectionHead title={t("home.recentTitle")} href="/cases" link={t("home.seeAll")} />
            {recent.length === 0 ? (
              <p className="px-2 py-3 text-sm text-slate-600">{canEdit ? t("home.emptyEdit") : t("home.emptyView")}</p>
            ) : (
              <ul className="plain-list divide-y divide-slate-200">
                {recent.map((row) => (
                  <li key={row.record.id} className={ROW}>
                    <Name row={row} />
                    <span className="text-xs tabular-nums text-slate-500">{t("home.lastUpdated", { date: formatDateTime(row.record.updatedAt) })}</span>
                    <span className="md:justify-self-end">
                      <WorkflowBadge status={row.record.workflowStatus} />
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <p className="mt-6 text-xs text-slate-500">
            {t("home.disclaimer")}
          </p>
        </>
      )}
    </div>
  );
}
