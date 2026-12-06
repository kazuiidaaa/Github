"use client";

import type { MessageKey } from "@/lib/i18n/messages";
import { DateField } from "@/components/DateField";
import { useState } from "react";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { ChoiceGroup, type ChoiceOption } from "@/components/ChoiceGroup";
import { Badge, Button, inputClass } from "@/components/ui";
import { CustomRequirementForm, type CustomRequirementInput } from "@/components/CustomRequirementForm";
import { RequirementChoices } from "@/components/RequirementChoices";
import { findDocumentOfType } from "@/lib/documentKinds";
import { formatDateTime, todayString } from "@/lib/format";
import { noRuleMessage } from "@/lib/i18n/caseNew";
import { applicantTypeNotice, identityNotice, reasonText, schoolTypeNotice, requirementName, requirementNote, selectionNotices, teijushaTypeNotice, eijuuTypeNotice, renewalTimesNotice } from "@/lib/i18n/caseRequirements";
import { useLang, useT } from "@/lib/i18n/LanguageProvider";
import { useLabels } from "@/lib/i18n/labels";
import { ruleDocumentName, ruleText } from "@/lib/i18n/ruleTexts";
import { keptStates } from "@/lib/requirements/carryover";
import { evaluate, type EvaluatedItem, type Result } from "@/lib/requirements/evaluate";
import { answerOf, needsOf } from "@/lib/requirements/conditions";
import { ruleSetComparedAt } from "@/lib/requirements/rules";
import { choiceOf, selectedOptions, withSelection, type RequirementChoice } from "@/lib/requirements/choices";
import { isOverdue, progressOf } from "@/lib/requirements/progress";
import { sswFields } from "@/lib/sswOptions";
import { CONDITION_KEYS, type ConditionKey } from "@/lib/formDetails";
import { logAudit, newId, updateCase } from "@/lib/store";
import { useAutoSave } from "@/lib/useAutoSave";
import checkPoints from "@/lib/requirements/checkPoints.json";
import issuerSsw from "@/lib/requirements/issuers/ssw.json";
import issuerStatus from "@/lib/requirements/issuers/status.json";
import issuerWork from "@/lib/requirements/issuers/work.json";
import {
  REQUIREMENT_STATUSES,
  type CaseRecord,
  type CustomRequirement,
  type DocumentRecord,
  type RequirementState,
  type RequirementStatus,
} from "@/lib/types";

const RESULT_KEY = {
  required: "caseRequirements.resultRequired",
  not_required: "caseRequirements.resultNotRequired",
  check: "caseRequirements.resultCheck",
  optional: "caseRequirements.resultOptional",
} as const satisfies Record<Result, string>;
const RESULT_TONE: Record<Result, "red" | "gray" | "yellow"> = { required: "red", not_required: "gray", check: "yellow", optional: "gray" };
/**
 * 判定の表示の文言。check（条件付き）は、条件の注記（note）があれば「該当する場合のみ」、なければ「状況により必要」。
 * どれか1つを出す選択肢の書類は「いずれか」。質問が残っていないのに原文だけでは決まらない行は「担当者判断」。
 * 表示のみで、判定（evaluate）の結果は変えない。
 */
export function resultLabelKey(result: Result, note?: string, row: { either?: boolean; judge?: boolean } = {}): MessageKey {
  if (row.either && (result === "required" || result === "check")) return "caseRequirements.resultEither";
  if (row.judge && result === "check") return "caseRequirements.resultJudge";
  if (result === "check") return note ? "caseRequirements.resultCheckConditional" : "caseRequirements.resultCheckSituational";
  return RESULT_KEY[result];
}
const PARTY_KEY = { applicant: "caseRequirements.partyApplicant", organization: "caseRequirements.partyOrganization" } as const;

// 狭い画面幅（md 未満）では、表の行をカード状に縦積みして表示する。
// 同じ要素を表示用に2重に描画すると、入力欄の状態（理由の自動保存）が二重になるため、
// 1つの表を CSS だけで切り替える。md 以上は従来の表形式のまま。
// カードでは、書類名を見出しとして太字にし、「提出者」「判定」は2列に並べて縦の長さを抑える（Issue #392 PR-8）。
const TABLE_CLASS = "block w-full text-left text-sm md:table";
const THEAD_CLASS = "hidden bg-slate-50 text-slate-600 md:table-header-group";
const TBODY_CLASS = "block md:table-row-group";
const TR_CLASS =
  "grid grid-cols-2 gap-x-4 border-t border-slate-100 px-4 py-4 first:border-t-0 md:table-row md:p-0 md:align-top md:first:border-t";
const TD_CLASS = "col-span-2 block py-1.5 md:table-cell md:px-4 md:py-3";
/** 状態の選択（4 つのボタン）のセル。PC の表では 2×2 に収まる幅を確保し、1 行が縦に 4 段（約 225px）にならないようにする（Issue #456） */
const TD_STATUS_CLASS = `${TD_CLASS} md:min-w-[14rem]`;
/** カードで2列に並べる、短い値のセル（提出者・判定・必須か任意か） */
const TD_HALF_CLASS = "block py-1.5 md:table-cell md:whitespace-nowrap md:px-4 md:py-3";
/** カードの見出しになる、書類名のセル */
const NAME_CLASS = "font-bold md:font-normal";

/** 狭い画面幅でのみ表示する、項目名のラベル */
function CellLabel({ children }: { children: string }) {
  return <span className="mb-1 block text-xs text-muted md:hidden">{children}</span>;
}

/** 文中のリンク型ボタン。押しやすさのため高さ 44px（Issue #392） */
const linkButtonClass = "inline-flex min-h-[44px] items-center text-blue-700 underline active:opacity-70";

function StatusSelect({ label, value, onChange }: { label: string; value: RequirementStatus; onChange: (v: RequirementStatus) => void }) {
  const t = useT();
  const labels = useLabels();
  const options: ChoiceOption[] = REQUIREMENT_STATUSES.map((st) => ({ value: st, label: labels.requirementStatus(st) }));
  return <ChoiceGroup legend={t("caseRequirements.statusAria", { label })} hideLegend options={options} value={value} onChange={(v) => onChange(v as RequirementStatus)} />;
}

function DueInput({ label, value, overdue, onChange }: { label: string; value?: string; overdue: boolean; onChange: (v: string) => void }) {
  const t = useT();
  return (
    <div>
      {/* 入力欄は共通の inputClass（16px・高さ 44px）。期限切れの色は、inputClass の枠・背景より優先する（!） */}
      <DateField
        aria-label={t("caseRequirements.dueAria", { label })}
        className={`${inputClass} md:w-40 ${overdue ? "border-danger! bg-danger-soft!" : ""}`}
        value={value ?? ""}
        onChange={onChange}
      />
      {overdue && <p className="mt-1 text-xs font-bold text-danger-text">{t("caseRequirements.overdue")}</p>}
    </div>
  );
}

export function RequirementsPanel({
  record,
  onGoEmployment,
  onGoDocuments,
  onGoFormDetails,
}: {
  record: CaseRecord;
  onGoEmployment: () => void;
  onGoDocuments: () => void;
  onGoFormDetails?: () => void;
}) {
  const t = useT();
  const { lang } = useLang();
  const labels = useLabels();
  const ev = evaluate(record);
  const ruleSetId = ev.ruleSet?.id ?? "";
  const ssw = sswFields(record, lang, t);
  // 区分（カテゴリー）・取得の事由が未選択のときの案内。両方が未選択の技人国の取得は、1つの文にまとめる（Issue #402）
  const notices = selectionNotices(ev);
  const applicantNotice = applicantTypeNotice(ev) ?? teijushaTypeNotice(ev) ?? eijuuTypeNotice(ev);
  const renewalTimesNoticeKey = renewalTimesNotice(ev);
  const identityNoticeKey = identityNotice(ev);
  const schoolNoticeKey = schoolTypeNotice(ev);
  const today = todayString();
  const progress = progressOf(ev, record.customRequirements, today);
  // 事務所が作る申請書は、依頼者へ伝える一覧に入れない
  const checking = ev.toCheck.filter((i) => i.rule.id !== "application_form");
  const kept = keptStates(record.requirementStates);
  const [copied, setCopied] = useState(false);
  const [adding, setAdding] = useState(false);
  const [removing, setRemoving] = useState<CustomRequirement | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  // この案件の書類が尋ねる条件だけを出す
  const asked = CONDITION_KEYS.filter((k) => ev.items.some((i) => i.ask && needsOf(i.ask).some((n) => n.key === k)));

  function answer(key: ConditionKey, value: "" | "yes" | "no") {
    updateCase(record.id, (c) => {
      const conditions = { ...c.formDetails.conditions };
      if (value) conditions[key] = value;
      else delete conditions[key];
      return { ...c, formDetails: { ...c.formDetails, conditions } };
    });
    logAudit(record.id, "form_details_saved", { condition: key, answer: value });
  }

  function patchCustom(id: string, change: Partial<CustomRequirement>, action: string) {
    updateCase(record.id, (c) => ({
      ...c,
      customRequirements: c.customRequirements.map((r) => (r.id === id ? { ...r, ...change } : r)),
    }));
    logAudit(record.id, action, { requirementId: id, ...change });
  }

  function addCustom(v: CustomRequirementInput) {
    const item: CustomRequirement = { id: newId(), status: "not_received", ...v };
    updateCase(record.id, (c) => ({ ...c, customRequirements: [...c.customRequirements, item] }));
    logAudit(record.id, "custom_requirement_added", { requirementId: item.id, name: item.name });
    setAdding(false);
  }

  function editCustom(id: string, v: CustomRequirementInput) {
    patchCustom(id, v, "custom_requirement_updated");
    setEditingId(null);
  }

  function removeCustom(r: CustomRequirement) {
    setRemoving(null);
    updateCase(record.id, (c) => ({ ...c, customRequirements: c.customRequirements.filter((x) => x.id !== r.id) }));
    logAudit(record.id, "custom_requirement_deleted", { requirementId: r.id, name: r.name });
  }

  function patch(id: string, change: Partial<RequirementState>, action: string) {
    updateCase(record.id, (c) => {
      const prev = c.requirementStates[id] ?? { status: "not_received" as const };
      return { ...c, requirementStates: { ...c.requirementStates, [id]: { ...prev, ...change } } };
    });
    logAudit(record.id, action, { requirementId: id, ...change });
  }

  function choose(id: string, selected: string[]) {
    updateCase(record.id, (c) => ({ ...c, requirementStates: withSelection(c.requirementStates, id, selected) }));
    logAudit(record.id, "requirement_choice_changed", { requirementId: id, selected });
  }

  /** 進捗の項目（規則の書類、または追加した書類）の表示名。規則の書類は訳し、追加した書類は入力のまま */
  function nameOf(i: { key: string; name: string }): string {
    const item = ev.items.find((x) => x.rule.id === i.key);
    return item ? requirementName(t, lang, item.rule) : i.name;
  }

  async function copyMissing() {
    const lines = progress.missing.map((i) => `・${nameOf(i)}${i.dueDate ? t("caseRequirements.dueSuffix", { date: i.dueDate }) : ""}`);
    const text = [
      ...(lines.length > 0 ? [t("caseRequirements.copyHeader"), ...lines] : []),
      ...(checking.length > 0 ? [t("caseRequirements.copyCheckingHeader"), ...checking.map((i) => `・${requirementName(t, lang, i.rule)}`)] : []),
    ];
    try {
      await navigator.clipboard.writeText(text.join("\n"));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="mac-notice rounded-xl bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
        <p className="font-medium">
          {t("caseRequirements.candidateNotice")}
        </p>
        {ev.ruleSet && (
          <>
            <p className="mt-2">
              {t("caseRequirements.ruleSetHeading", { title: ruleText(lang, ev.ruleSet.title), date: ruleSetComparedAt(ev.ruleSet) ?? ev.ruleSet.checkedAt })}
            </p>
            <p className="mt-1">
              {t("caseRequirements.referenceNotice")}
            </p>
            <ul className="mt-1 list-disc pl-5">
              {ev.ruleSet.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noreferrer" className={linkButtonClass}>
                    {ruleText(lang, s.title)}
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      {!ev.ruleSet && <p className="mac-notice rounded-xl bg-slate-100 p-4 text-sm text-slate-700">{noRuleMessage(t)}</p>}

      {ev.needsSubtype && (
        <p className="mac-notice rounded-xl bg-blue-50 p-4 text-sm text-blue-900">
          {t("caseRequirements.needsSubtype")}
        </p>
      )}

      {ssw && (
        <p className="mac-notice rounded-xl bg-blue-50 p-4 text-sm text-blue-900">
          {t("caseRequirements.sswInputNotice")}
          {onGoFormDetails && (
            <button type="button" onClick={onGoFormDetails} className="ml-2 inline-flex min-h-[44px] items-center underline active:opacity-70">
              {t("caseRequirements.sswInputAction")}
            </button>
          )}
        </p>
      )}

      {notices.category && (
        <p className="mac-notice rounded-xl bg-blue-50 p-4 text-sm text-blue-900">
          {t(notices.category)}
          <button type="button" onClick={onGoEmployment} className="ml-2 inline-flex min-h-[44px] items-center underline active:opacity-70">
            {t("caseRequirements.needsCategoryAction")}
          </button>
        </p>
      )}

      {applicantNotice && (
        <p className="mac-notice rounded-xl bg-blue-50 p-4 text-sm text-blue-900">
          {t(applicantNotice)}
        </p>
      )}

      {renewalTimesNoticeKey && (
        <p className="mac-notice rounded-xl bg-blue-50 p-4 text-sm text-blue-900">
          {t(renewalTimesNoticeKey)}
        </p>
      )}

      {identityNoticeKey && (
        <p className="mac-notice rounded-xl bg-blue-50 p-4 text-sm text-blue-900">
          {t(identityNoticeKey)}
        </p>
      )}

      {schoolNoticeKey && (
        <p className="mac-notice rounded-xl bg-blue-50 p-4 text-sm text-blue-900">
          {t(schoolNoticeKey)}
        </p>
      )}

      {notices.cause && (
        <p className="mac-notice rounded-xl bg-blue-50 p-4 text-sm text-blue-900">
          {t("caseRequirements.needsCause")}
        </p>
      )}

      {asked.length > 0 && (
        <section className="mac-card space-y-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm">
          <h3 className="font-bold">{t("caseRequirements.conditionsTitle")}</h3>
          <p className="text-xs text-muted">{t("caseRequirements.conditionsHint")}</p>
          {asked.map((k) => {
            const derived = answerOf(record, k);
            return (
              <ChoiceGroup
                key={k}
                legend={t(`caseRequirements.condition_${k}`)}
                variant="segment"
                options={[
                  { value: "yes", label: t("caseRequirements.answerYes") },
                  { value: "no", label: t("caseRequirements.answerNo") },
                ]}
                value={record.formDetails.conditions[k] ?? ""}
                onChange={(v) => answer(k, v as "yes" | "no")}
                onClear={() => answer(k, "")}
                hint={derived?.from ? t("caseRequirements.answerDerived", { from: t(`caseRequirements.answerFrom_${derived.from}`) }) : undefined}
              />
            );
          })}
        </section>
      )}

      <section className="mac-card rounded-2xl border border-slate-200 bg-white p-4 text-sm">
        <p>
          {t("caseRequirements.summaryRequired", { count: progress.requiredCount })}
          {t("caseRequirements.summaryReceived", { count: progress.receivedCount })}
          <span className={progress.missing.length > 0 ? "font-semibold text-red-700" : "text-green-700"}>{t("caseRequirements.summaryMissing", { count: progress.missing.length })}</span>
          {progress.overdue.length > 0 && <span className="ml-2 font-semibold text-red-700">{t("caseRequirements.summaryOverdue", { count: progress.overdue.length })}</span>}
          {ev.toCheck.length > 0 && <span className="ml-2 text-yellow-800">{t("caseRequirements.summaryToCheck", { count: ev.toCheck.length })}</span>}
        </p>
        {progress.missing.length > 0 && (
          <div className="mt-3">
            <ul className="list-inside list-disc text-slate-700">
              {progress.missing.map((i) => (
                <li key={i.key}>
                  {nameOf(i)}
                  {i.dueDate && <span className="ml-1 text-xs text-muted">{t("caseRequirements.dueSuffix", { date: i.dueDate })}</span>}
                </li>
              ))}
            </ul>
          </div>
        )}
        {checking.length > 0 && (
          <div className="mt-3">
            <p className="font-semibold text-yellow-800">{t("caseRequirements.checkingHeading")}</p>
            <ul className="list-inside list-disc text-slate-700">
              {checking.map((i) => (
                <li key={i.rule.id}>{requirementName(t, lang, i.rule)}</li>
              ))}
            </ul>
          </div>
        )}
        {(progress.missing.length > 0 || checking.length > 0) && (
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Button variant="secondary" onClick={() => void copyMissing()}>
              {t("caseRequirements.copyMissing")}
            </Button>
            <span role="status" className="text-success">
              {copied ? t("caseRequirements.copied") : ""}
            </span>
          </div>
        )}
      </section>

      {ev.ruleSet && /acquisition|^eijuu_|permanent/.test(ev.ruleSet.id) && (
        <p className="mb-2 text-xs text-muted">{t(/acquisition/.test(ev.ruleSet.id) ? "caseRequirements.submitToAcquisition" : "caseRequirements.submitTo")}</p>
      )}
      {ev.ruleSet && (
        <div className="overflow-hidden mac-card rounded-2xl border border-slate-200 bg-white md:overflow-x-auto">
          <table className={TABLE_CLASS}>
            <thead className={THEAD_CLASS}>
              <tr>
                <th className="px-4 py-3">{t("caseRequirements.colDocument")}</th>
                <th className="px-4 py-3">{t("caseRequirements.colParty")}</th>
                <th className="px-4 py-3">{t("caseRequirements.colResult")}</th>
                <th className="px-4 py-3">{t("caseRequirements.colStatus")}</th>
                <th className="px-4 py-3">{t("caseRequirements.colDue")}</th>
                <th className="px-4 py-3">{t("caseRequirements.colJudgment")}</th>
              </tr>
            </thead>
            <tbody className={TBODY_CLASS}>
              {ev.items.map((i) => (
                <Row
                  key={i.rule.id}
                  item={i}
                  today={today}
                  onPatch={patch}
                  choice={choiceOf(ruleSetId, i.rule.id)}
                  refs={CHECK_POINTS[`${ruleSetId}:${i.rule.id}`]}
                  issuer={ISSUERS[`${ruleSetId}:${i.rule.id}`]?.from}
                  extra={i.rule.id === "activity_materials" && record.formDetails.hspActivity ? t("caseRequirements.hspActivityChosen", { activity: record.formDetails.hspActivity }) : undefined}
                  selected={selectedOptions(record.requirementStates, i.rule.id)}
                  onChoose={choose}
                  photo={i.rule.id === "photo" ? findDocumentOfType(record.documents, "photo") : undefined}
                  onGoDocuments={onGoDocuments}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}

      {kept.length > 0 && (
        <section className="mac-card rounded-2xl border border-slate-200 bg-white p-4 text-sm">
          <h3 className="font-semibold">{t("caseRequirements.keptHeading")}</h3>
          <p className="mt-1 text-xs text-muted">{t("caseRequirements.keptNote")}</p>
          <ul className="mt-2 list-inside list-disc text-slate-700">
            {kept.map((k) => (
              <li key={k.id} className="break-words">
                {ruleDocumentName(lang, k.name)}：{labels.requirementStatus(k.state.status)}
                {k.state.dueDate && <span className="ml-1">{t("caseRequirements.dueSuffix", { date: k.state.dueDate })}</span>}
                {k.state.override && <span className="ml-1">（{t(k.state.override === "required" ? "caseRequirements.resultRequired" : "caseRequirements.resultNotRequired")}）</span>}
                {k.state.note && <span className="ml-1 text-muted">{k.state.note}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold">{t("caseRequirements.customHeading")}</h3>
          {!adding && (
            <Button variant="secondary" onClick={() => setAdding(true)}>
              {t("caseRequirements.addDocument")}
            </Button>
          )}
        </div>
        {adding && <CustomRequirementForm onSubmit={addCustom} onCancel={() => setAdding(false)} />}
        {record.customRequirements.length === 0 && !adding && (
          <p className="text-sm text-muted">{t("caseRequirements.customEmpty")}</p>
        )}
        {record.customRequirements.length > 0 && (
          <div className="overflow-hidden mac-card rounded-2xl border border-slate-200 bg-white md:overflow-x-auto">
            <table className={TABLE_CLASS}>
              <thead className={THEAD_CLASS}>
                <tr>
                  <th className="px-4 py-3">{t("caseRequirements.colDocument")}</th>
                  <th className="px-4 py-3">{t("caseRequirements.colParty")}</th>
                  <th className="px-4 py-3">{t("caseRequirements.colRequired")}</th>
                  <th className="px-4 py-3">{t("caseRequirements.colStatus")}</th>
                  <th className="px-4 py-3">{t("caseRequirements.colDue")}</th>
                  <th className="px-4 py-3">{t("caseRequirements.colActions")}</th>
                </tr>
              </thead>
              <tbody className={TBODY_CLASS}>
                {record.customRequirements.map((r) =>
                  editingId === r.id ? (
                    <tr key={r.id} className={TR_CLASS}>
                      <td colSpan={6} className={TD_CLASS}>
                        <CustomRequirementForm initial={r} onSubmit={(v) => editCustom(r.id, v)} onCancel={() => setEditingId(null)} />
                      </td>
                    </tr>
                  ) : (
                    <tr key={r.id} className={TR_CLASS}>
                      <td className={TD_CLASS}>
                        <p className={NAME_CLASS}>{r.name}</p>
                        {r.note && <p className="mt-1 text-xs text-muted">{r.note}</p>}
                      </td>
                      <td className={TD_HALF_CLASS}>
                        <CellLabel>{t("caseRequirements.colParty")}</CellLabel>
                        {t(PARTY_KEY[r.party])}
                      </td>
                      <td className={TD_HALF_CLASS}>
                        <CellLabel>{t("caseRequirements.colRequired")}</CellLabel>
                        {r.isRequired ? t("caseRequirements.isRequired") : t("caseRequirements.isOptional")}
                      </td>
                      <td className={TD_CLASS}>
                        <CellLabel>{t("caseRequirements.colStatus")}</CellLabel>
                        <StatusSelect label={r.name} value={r.status} onChange={(v) => patchCustom(r.id, { status: v }, "requirement_status_changed")} />
                      </td>
                      <td className={TD_CLASS}>
                        <CellLabel>{t("caseRequirements.colDue")}</CellLabel>
                        <DueInput
                          label={r.name}
                          value={r.dueDate}
                          overdue={isOverdue(r.status, r.dueDate, today)}
                          onChange={(v) => patchCustom(r.id, { dueDate: v || undefined }, "requirement_due_changed")}
                        />
                      </td>
                      <td className={`${TD_CLASS} md:whitespace-nowrap`}>
                        <CellLabel>{t("caseRequirements.colActions")}</CellLabel>
                        <div className="flex flex-wrap gap-x-4 md:flex-nowrap">
                          <button type="button" onClick={() => setEditingId(r.id)} className={linkButtonClass}>
                            {t("caseRequirements.edit")}
                          </button>
                          <button type="button" onClick={() => setRemoving(r)} className="inline-flex min-h-[44px] items-center text-danger-text underline active:opacity-70">
                            {t("caseRequirements.delete")}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {removing && (
        <ConfirmDialog
          title={t("caseRequirements.removeTitle")}
          message={t("caseRequirements.removeMessage", { name: removing.name })}
          note={t("caseRequirements.removeNote")}
          confirmLabel={t("caseRequirements.removeConfirm")}
          tone="caution"
          onCancel={() => setRemoving(null)}
          onConfirm={() => removeCustom(removing)}
        />
      )}
    </div>
  );
}

type CheckPoint = { where: string; quote: string; present: boolean; url?: string };
/** 要否が原文だけでは決まらない行の確認先（「規則集合:規則」）。空の配列は未特定 */
const CHECK_POINTS: Record<string, CheckPoint[]> = checkPoints;
/** 入管庁の案内ページに書かれた書類の発行元（「規則集合:規則」→原文の記載） */
const ISSUERS: Record<string, { from: string }> = { ...issuerSsw, ...issuerWork, ...issuerStatus };

export function Row({
  item,
  today,
  onPatch,
  choice,
  refs,
  issuer,
  extra,
  selected = [],
  onChoose,
  photo,
  onGoDocuments,
}: {
  item: EvaluatedItem;
  today: string;
  onPatch: (id: string, change: Partial<RequirementState>, action: string) => void;
  refs?: CheckPoint[];
  /** 発行元（入管庁の案内ページの記載） */
  issuer?: string;
  /** 案件の入力から足す、この行の補足 */
  extra?: string;
  /** 原文の選択肢（lib/requirements/choices.ts）。あれば、条件・必要数・選択肢を分けて出し、注記の全文は畳む */
  choice?: RequirementChoice;
  selected?: string[];
  onChoose?: (id: string, selected: string[]) => void;
  /** 「書類」タブに登録済みの証明写真（写真の行のみ） */
  photo?: DocumentRecord;
  onGoDocuments: () => void;
}) {
  const { rule, state } = item;
  // 質問に答える前（ask があるのに回答の理由でない）は、担当者判断にしない
  const shown = {
    // 条件の質問に答える前は、「いずれか」で条件を隠さない
    either: choice?.kind === "document" && choice.mode === "one" && (item.result === "required" || !item.ask),
    judge: !!refs && (!item.ask || item.reasonCode.kind === "answered"),
  };
  const t = useT();
  const { lang } = useLang();
  const ruleName = requirementName(t, lang, rule);
  const [note, setNote] = useState(state.note ?? "");
  const flushNote = useAutoSave(note, state.note ?? "", (v) => onPatch(rule.id, { note: v }, "requirement_note"));
  return (
    <tr className={TR_CLASS}>
      <td className={TD_CLASS}>
        <p className={`${NAME_CLASS} ${item.effective === "not_required" ? "text-muted" : ""}`}>{ruleName}</p>
        <p className="mt-1 text-xs text-muted">
          {rule.note && !choice
            ? t("caseRequirements.reasonWithNote", {
                reason: reasonText(t, item.reasonCode, (n) => requirementNote(lang, n)),
                note: requirementNote(lang, rule.note),
              })
            : reasonText(t, item.reasonCode, (n) => requirementNote(lang, n))}
        </p>
        {issuer && <p className="mt-1 text-xs text-muted">{t("caseRequirements.issuer", { from: issuer })}</p>}
        {extra && <p className="mt-1 text-xs font-bold">{extra}</p>}
        {choice && onChoose && (
          <>
            <RequirementChoices choice={choice} label={ruleName} selected={selected} onChange={(v) => onChoose(rule.id, v)} />
            {rule.note && (
              <details className="mt-1 text-xs text-muted">
                <summary className="min-h-[44px] cursor-pointer py-3">{t("caseRequirements.choiceNoteFull")}</summary>
                <p>{requirementNote(lang, rule.note)}</p>
              </details>
            )}
          </>
        )}
        {refs && (
          <details className="mt-1 text-xs text-muted">
            <summary className="min-h-[44px] cursor-pointer py-3">{t(refs.length ? "caseRequirements.checkPoints" : "caseRequirements.checkPointsNone")}</summary>
            <ul className="list-disc pl-4">
              {refs.map((r) => (
                <li key={r.where + r.quote}>
                  {r.url ? <a href={r.url} target="_blank" rel="noreferrer" className="underline">{r.where}</a> : r.where}
                  {" "}({t(r.present ? "caseRequirements.checkPointPresent" : "caseRequirements.checkPointAbsent")}) 「{r.quote}」
                </li>
              ))}
            </ul>
          </details>
        )}
        {rule.verify && <Badge tone="blue">{t("caseRequirements.verifyBadge")}</Badge>}
        {rule.id === "photo" && (
          <div className="mt-2 text-xs">
            {photo ? (
              <p className="break-all text-success">
                {t("caseRequirements.photoRegistered", { file: photo.fileName, at: formatDateTime(photo.uploadedAt) })}
              </p>
            ) : (
              <p className="text-muted">{t("caseRequirements.photoNotRegistered")}</p>
            )}
            <button type="button" onClick={onGoDocuments} className={linkButtonClass}>
              {t("caseRequirements.photoGoDocuments")}
            </button>
          </div>
        )}
      </td>
      <td className={TD_HALF_CLASS}>
        <CellLabel>{t("caseRequirements.colParty")}</CellLabel>
        {t(PARTY_KEY[rule.party])}
      </td>
      <td className={TD_HALF_CLASS}>
        <CellLabel>{t("caseRequirements.colResult")}</CellLabel>
        <Badge tone={RESULT_TONE[item.result]}>{t(resultLabelKey(item.result, rule.note, shown))}</Badge>
        {state.override && (
          <p className="mt-1 text-xs text-muted">{t("caseRequirements.overrideNote", { result: t(resultLabelKey(item.effective, rule.note)) })}</p>
        )}
      </td>
      <td className={TD_STATUS_CLASS}>
        <CellLabel>{t("caseRequirements.colStatus")}</CellLabel>
        <StatusSelect label={ruleName} value={state.status} onChange={(v) => onPatch(rule.id, { status: v }, "requirement_status_changed")} />
      </td>
      <td className={TD_CLASS}>
        <CellLabel>{t("caseRequirements.colDue")}</CellLabel>
        <DueInput
          label={ruleName}
          value={state.dueDate}
          overdue={(item.effective === "required" || item.effective === "check") && isOverdue(state.status, state.dueDate, today)}
          onChange={(v) => onPatch(rule.id, { dueDate: v || undefined }, "requirement_due_changed")}
        />
      </td>
      <td className={TD_CLASS}>
        <CellLabel>{t("caseRequirements.colJudgment")}</CellLabel>
        <ChoiceGroup
          legend={t("caseRequirements.judgmentAria", { label: ruleName })}
          hideLegend
          options={[
            { value: "default", label: t("caseRequirements.overrideDefault") },
            { value: "required", label: t("caseRequirements.overrideRequired") },
            { value: "not_required", label: t("caseRequirements.overrideNotRequired") },
          ]}
          value={state.override ?? "default"}
          onChange={(v) =>
            onPatch(rule.id, { override: (v === "default" ? undefined : v) as RequirementState["override"] }, "requirement_overridden")
          }
        />
        {state.override && (
          <input
            className={`${inputClass} mt-2`}
            placeholder={t("caseRequirements.reasonPlaceholder")}
            aria-label={t("caseRequirements.reasonPlaceholder")}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            onBlur={flushNote}
          />
        )}
      </td>
    </tr>
  );
}
