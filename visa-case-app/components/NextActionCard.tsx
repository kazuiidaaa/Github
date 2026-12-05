"use client";

import Link from "next/link";
import { Button } from "@/components/ui";
import { useT } from "@/lib/i18n/LanguageProvider";
import { decideNextAction, type NextActionTarget } from "@/lib/nextAction";
import type { CaseRecord } from "@/lib/types";

/** 概要タブの「次に行うこと」。進み具合は文字と図形で示し、色だけに頼らない。 */
export function NextActionCard({
  record,
  canEdit,
  onGoTab,
}: {
  record: CaseRecord;
  canEdit: boolean;
  onGoTab: (target: Exclude<NextActionTarget, "generate">) => void;
}) {
  const t = useT();
  const a = decideNextAction(record, t);
  // リンク型のボタンも、Button と同じ高さ 44px（人の決定。Issue #392）
  const buttonClass =
    "mac-button inline-flex min-h-[44px] items-center rounded-full bg-accent px-5 py-2 text-sm font-bold text-accent-text hover:bg-accent-hover active:opacity-80";
  return (
    <section
      aria-label={t("dialog.nextAction_aria")}
      className="next-action mac-notice rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-bold">
            {t("dialog.nextAction_progress", { total: a.total, step: a.step })}
          </p>
          <p>{t("dialog.nextAction_prefix", { message: a.message })}</p>
        </div>
        {canEdit &&
          (a.target === "generate" ? (
            <Link href={`/cases/${record.id}/documents`} className={buttonClass}>
              {a.buttonLabel}
            </Link>
          ) : (
            <Button type="button" onClick={() => onGoTab(a.target as Exclude<NextActionTarget, "generate">)}>
              {a.buttonLabel}
            </Button>
          ))}
      </div>
      <ol className="mt-3 flex gap-1 md:max-w-xs" aria-hidden="true">
        {Array.from({ length: a.total }, (_, i) => (
          <li
            key={i}
            className={`h-2 flex-1 md:h-1 rounded-full ${i < a.step ? "bg-accent" : "border border-line-strong bg-white"}`}
          />
        ))}
      </ol>
    </section>
  );
}
