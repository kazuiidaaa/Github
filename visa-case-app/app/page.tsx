"use client";

import Link from "next/link";
import { useMemo } from "react";
import { HomeMetricCards } from "@/components/DashboardCards";
import { ExpiryBadge } from "@/components/ExpiryBadge";
import { WorkflowBadge } from "@/components/WorkflowBadge";
import { applyFilter, DEFAULT_FILTER, summarize, type CaseRow } from "@/lib/caseMetrics";
import { urgentCases } from "@/lib/urgentCases";
import { useT } from "@/lib/i18n/LanguageProvider";
import { nextActionMessage } from "@/lib/i18n/nextActionText";
import { formatDateTime } from "@/lib/format";
import { useCan, useCases, useStoreError, useStoreLoaded } from "@/lib/store";

const LIST_SIZE = 5;
const URGENT_SIZE = 10;

function CaseList({ rows, empty }: { rows: CaseRow[]; empty: string }) {
  const t = useT();
  if (rows.length === 0) {
    return <p className="mac-card rounded-2xl border border-slate-200 bg-white px-4 py-8 text-center text-sm text-slate-500">{empty}</p>;
  }
  return (
    <ul className="plain-list anim-stagger space-y-3">
      {rows.map(({ record: c }) => (
        <li key={c.id} className="mac-card rounded-2xl border border-slate-200 bg-white p-4 text-sm md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,2fr)_minmax(0,1.5fr)_minmax(0,1.5fr)] md:items-center md:gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2 md:contents">
            <Link href={`/cases/${c.id}`} className="font-bold text-blue-700 hover:underline">
              {c.caseName}
            </Link>
            <span className="md:order-1">
              <WorkflowBadge status={c.workflowStatus} />
            </span>
          </div>
          <p className="mt-1 text-slate-600 md:mt-0">{c.applicant.legalName || <span className="text-slate-400">{t("home.unentered")}</span>}</p>
          <p className="mt-2 text-xs text-slate-500 md:order-2 md:mt-0 md:text-right">{t("home.lastUpdated", { date: formatDateTime(c.updatedAt) })}</p>
        </li>
      ))}
    </ul>
  );
}

export default function HomePage() {
  const t = useT();
  const cases = useCases();
  const loaded = useStoreLoaded();
  const error = useStoreError();
  const canEdit = useCan("edit");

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
          <section aria-label={t("home.urgentAria")} className="mb-8">
            <div className="mb-3 flex items-baseline justify-between gap-3">
              <h2 className="text-lg md:text-mac-title3">{t("home.urgentTitle")}</h2>
              {urgentAll.length > 0 && (
                <Link href="/cases?within30=1&sort=expiry" className="shrink-0 text-sm font-bold text-blue-700 hover:underline">
                  {t("home.urgentSeeAll", { count: urgentAll.length })}
                </Link>
              )}
            </div>
            {urgentAll.length === 0 ? (
              <p className="mac-card rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">{t("home.urgentNone")}</p>
            ) : (
              <ul className="plain-list anim-stagger space-y-3">
                {urgent.map(({ record: c }) => (
                  <li key={c.id} className="rounded-2xl border border-line-strong bg-white p-4 text-sm md:rounded-mac-group">
                    <div className="grid gap-3 md:grid-cols-[minmax(0,2fr)_minmax(0,2fr)_minmax(0,3fr)]">
                      <div className="md:contents">
                       <div>
                        <Link href={`/cases/${c.id}`} className="font-bold text-blue-700 hover:underline">
                          {c.caseName}
                        </Link>
                        <p className="mt-1 text-slate-600">{c.applicant.legalName || <span className="text-slate-400">{t("home.unentered")}</span>}</p>
                       </div>
                        <div className="mt-2 md:mt-0">
                          <ExpiryBadge date={c.applicant.residenceExpiryDate} />
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-600">{t("home.nextActionHeading")}</p>
                        <p className="mt-1 text-slate-800">{nextActionMessage(t, c)}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section aria-label={t("home.countsAria")} className="home-counts mb-8">
            <h2 className="mb-3 text-sm text-slate-600 md:mb-1 md:text-mac-title3 md:text-foreground">{t("home.countsTitle", { total: summary.total })}</h2>
            <HomeMetricCards summary={summary} />
          </section>

          <div>
            <section aria-label={t("home.recentAria")}>
              <div className="mb-3 flex items-baseline justify-between">
                <h2 className="text-lg md:text-mac-title3">{t("home.recentTitle")}</h2>
                <Link href="/cases" className="text-sm font-bold text-blue-700 hover:underline">
                  {t("home.seeAll")}
                </Link>
              </div>
              <CaseList
                rows={recent}
                empty={canEdit ? t("home.emptyEdit") : t("home.emptyView")}
              />
            </section>
          </div>

          <p className="mt-6 text-xs text-slate-500">
            {t("home.disclaimer")}
          </p>
        </>
      )}
    </div>
  );
}
