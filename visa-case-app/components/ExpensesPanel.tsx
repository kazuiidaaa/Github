"use client";

import { useState } from "react";
import { Button, Field, inputClass } from "@/components/ui";
import { EXPENSE_PARTIES, EXPENSE_STATUSES, expenseTotals, yenOf, type ExpenseItem } from "@/lib/caseExpenses";
import { useT } from "@/lib/i18n/LanguageProvider";
import { logAudit, newId, updateCase } from "@/lib/store";
import type { CaseRecord } from "@/lib/types";
import { useAutoSaveForm } from "@/lib/useAutoSaveForm";

type Draft = { expenses: ExpenseItem[]; expenseBudget: string };

const amountError = (v: string) => v.trim() !== "" && yenOf(v) === null;

/** 案件の費用（書類・費目ごとの取得者・負担者・金額・状態）と、事務所経費の予算。事務所内だけの控え */
export function ExpensesPanel({ record }: { record: CaseRecord }) {
  const t = useT();
  const [draft, setDraft] = useState<Draft>({ expenses: record.formDetails.expenses, expenseBudget: record.formDetails.expenseBudget });
  const [saved, setSaved] = useState(false);
  const invalid = amountError(draft.expenseBudget) || draft.expenses.some((e) => amountError(e.estimate) || amountError(e.actual));
  const totals = expenseTotals(draft.expenses, draft.expenseBudget);
  const yen = (n: number) => t("casePage.exp_yen", { amount: n.toLocaleString("ja-JP") });

  function change(next: Partial<Draft>) {
    setSaved(false);
    setDraft((d) => ({ ...d, ...next }));
  }
  function patch(id: string, p: Partial<ExpenseItem>) {
    change({ expenses: draft.expenses.map((e) => (e.id === id ? { ...e, ...p } : e)) });
  }

  function persist(d: Draft): boolean {
    if (amountError(d.expenseBudget) || d.expenses.some((e) => amountError(e.estimate) || amountError(e.actual))) return false;
    updateCase(record.id, (c) => ({ ...c, formDetails: { ...c.formDetails, ...d } }));
    logAudit(record.id, "expenses_saved");
    setSaved(true);
    return true;
  }
  const { markSaved } = useAutoSaveForm(draft, persist);

  const partyOptions = (
    <>
      <option value="">{t("casePage.exp_undecided")}</option>
      {EXPENSE_PARTIES.map((p) => (
        <option key={p} value={p}>
          {t(`casePage.exp_party_${p}`)}
        </option>
      ))}
    </>
  );

  return (
    <div className="max-w-4xl space-y-6">
      <p className="mac-notice rounded-xl bg-amber-50 p-3 text-xs text-amber-900">{t("casePage.exp_intro")}</p>
      <section className="mac-card rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
        <h2 className="font-semibold">{t("casePage.exp_title")}</h2>
        <div className="mt-4 max-w-xs">
          <Field label={t("casePage.exp_budget")} error={amountError(draft.expenseBudget) ? t("casePage.exp_amountInvalid") : undefined}>
            <input className={inputClass} inputMode="numeric" value={draft.expenseBudget} onChange={(e) => change({ expenseBudget: e.target.value })} />
          </Field>
        </div>
        <datalist id="expense-name-suggestions">
          {(["fee", "postage", "postcard", "photo"] as const).map((k) => (
            <option key={k} value={t(`casePage.exp_suggest_${k}`)} />
          ))}
        </datalist>
        <div className="mt-4 space-y-4">
          {draft.expenses.length === 0 && <p className="text-sm text-muted">{t("casePage.exp_empty")}</p>}
          {draft.expenses.map((e) => (
            <div key={e.id} className="grid gap-3 mac-notice rounded-xl border border-slate-200 p-3 md:grid-cols-3">
              <Field label={t("casePage.exp_name")}>
                <input className={inputClass} list="expense-name-suggestions" maxLength={100} value={e.name} onChange={(ev) => patch(e.id, { name: ev.target.value })} />
              </Field>
              <Field label={t("casePage.exp_bringer")}>
                <select className={inputClass} value={e.bringer} onChange={(ev) => patch(e.id, { bringer: ev.target.value as ExpenseItem["bringer"] })}>
                  {partyOptions}
                </select>
              </Field>
              <Field label={t("casePage.exp_payer")}>
                <select className={inputClass} value={e.payer} onChange={(ev) => patch(e.id, { payer: ev.target.value as ExpenseItem["payer"] })}>
                  {partyOptions}
                </select>
              </Field>
              <Field label={t("casePage.exp_estimate")} error={amountError(e.estimate) ? t("casePage.exp_amountInvalid") : undefined}>
                <input className={inputClass} inputMode="numeric" value={e.estimate} onChange={(ev) => patch(e.id, { estimate: ev.target.value })} />
              </Field>
              <Field label={t("casePage.exp_actual")} error={amountError(e.actual) ? t("casePage.exp_amountInvalid") : undefined}>
                <input className={inputClass} inputMode="numeric" value={e.actual} onChange={(ev) => patch(e.id, { actual: ev.target.value })} />
              </Field>
              <Field label={t("casePage.exp_status")}>
                <select className={inputClass} value={e.status} onChange={(ev) => patch(e.id, { status: ev.target.value as ExpenseItem["status"] })}>
                  <option value="">{t("casePage.exp_undecided")}</option>
                  {EXPENSE_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {t(`casePage.exp_status_${s}`)}
                    </option>
                  ))}
                </select>
              </Field>
              <div className="flex items-end md:col-span-3">
                <Button variant="danger" onClick={() => change({ expenses: draft.expenses.filter((x) => x.id !== e.id) })}>
                  {t("casePage.exp_remove")}
                </Button>
              </div>
            </div>
          ))}
          <Button
            variant="secondary"
            onClick={() => change({ expenses: [...draft.expenses, { id: newId(), name: "", bringer: "", payer: "", estimate: "", actual: "", status: "" }] })}
          >
            {t("casePage.exp_add")}
          </Button>
        </div>
        <dl className="mt-6 grid gap-2 text-sm sm:grid-cols-2">
          <dt className="text-muted">{t("casePage.exp_totalEstimate")}</dt>
          <dd>{yen(totals.estimate)}</dd>
          <dt className="text-muted">{t("casePage.exp_totalActual")}</dt>
          <dd>{yen(totals.actual)}</dd>
          <dt className="text-muted">{t("casePage.exp_totalOffice")}</dt>
          <dd className="font-semibold">{yen(totals.office)}</dd>
          {totals.remaining !== null && (
            <>
              <dt className="text-muted">{t("casePage.exp_remaining")}</dt>
              <dd className={totals.remaining < 0 ? "font-semibold text-red-700" : undefined}>{yen(totals.remaining)}</dd>
            </>
          )}
        </dl>
      </section>
      <div className="flex flex-wrap items-center gap-3">
        <Button disabled={invalid} onClick={() => persist(draft) && markSaved(draft)}>
          {t("caseForm.save")}
        </Button>
        <span role="status" className="text-sm text-success">
          {saved && t("caseForm.saved")}
        </span>
      </div>
    </div>
  );
}
