"use client";

import { useState } from "react";
import { inputClass } from "@/components/ui";
import { sourceHintText } from "@/lib/documents/clientGuideText";
import { NO_SOURCE, sourceHintOf } from "@/lib/documents/clientGuide";
import { noRuleMessage } from "@/lib/i18n/caseNew";
import { reasonText, requirementName, requirementNote } from "@/lib/i18n/caseRequirements";
import { useLang, useT } from "@/lib/i18n/LanguageProvider";
import { ruleText } from "@/lib/i18n/ruleTexts";
import { evaluate } from "@/lib/requirements/evaluate";
import { answerOf, needsOf } from "@/lib/requirements/conditions";
import { ruleSetComparedAt } from "@/lib/requirements/rules";
import type { CaseRecord } from "@/lib/types";

const RESULT_KEY = {
  required: "caseRequirements.resultRequired",
  not_required: "caseRequirements.resultNotRequired",
  check: "caseRequirements.resultCheck",
  optional: "caseRequirements.resultOptional",
} as const;

/** 事務所の人向けの相談画面。アプリの判定結果と既存のデータだけを表示し、無い項目は「分かりません」と出す（AI は使わない） */
export function ConsultPanel({ record, initialId = "" }: { record: CaseRecord; initialId?: string }) {
  const t = useT();
  const { lang } = useLang();
  const [id, setId] = useState(initialId);
  const ev = evaluate(record);
  const documents = [
    ...ev.items.map((i) => ({ id: i.rule.id, name: requirementName(t, lang, i.rule), rawName: i.rule.name, party: i.rule.party, item: i, custom: undefined })),
    ...record.customRequirements.map((r) => ({ id: r.id, name: r.name, rawName: r.name, party: r.party, item: undefined, custom: r })),
  ];
  const doc = documents.find((d) => d.id === id);
  const unknown = t("caseRequirements.consultUnknown");
  const where = doc ? sourceHintOf(doc.rawName) : NO_SOURCE;
  const note = doc?.item ? doc.item.rule.note : doc?.custom?.note;
  const ask = doc?.item?.ask;
  const override = doc?.item?.state.override;

  if (documents.length === 0) return <p className="rounded-xl bg-slate-100 p-4 text-sm text-slate-700">{noRuleMessage(t)}</p>;

  return (
    <div className="space-y-4 break-words">
      <p className="text-xs leading-relaxed text-slate-600">{t("caseRequirements.consultIntro")}</p>
      <label className="block text-sm font-bold">
        {t("caseRequirements.consultSelect")}
        <select className={`${inputClass} mt-1 min-h-[44px] w-full`} value={doc ? id : ""} onChange={(e) => setId(e.target.value)}>
          <option value="">{t("caseRequirements.consultPlaceholder")}</option>
          {documents.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>
      </label>

      {doc && (
        <dl className="mac-card space-y-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm [&_dt]:font-bold">
          <div>
            <dt>{doc.name}</dt>
            <dd className="text-slate-600">{t(doc.party === "applicant" ? "caseRequirements.partyApplicant" : "caseRequirements.partyOrganization")}</dd>
          </div>
          <div>
            <dt>{t("caseRequirements.consultWhy")}</dt>
            <dd className="font-medium">{t(RESULT_KEY[doc.item ? doc.item.effective : doc.custom.isRequired ? "required" : "not_required"])}</dd>
            {override && <dd>{t("caseRequirements.consultOverride")}</dd>}
            <dd>
              {override && `${t("caseRequirements.consultRuleResult", { result: t(RESULT_KEY[doc.item!.result]) })} `}
              {doc.item ? reasonText(t, doc.item.reasonCode, (n) => requirementNote(lang, n)) : unknown}
            </dd>
            {ask && needsOf(ask).filter((n) => !answerOf(record, n.key)).map((n) => <dd key={n.key}>{t("caseRequirements.consultAsk", { question: t(`caseRequirements.condition_${n.key}`) })}</dd>)}
            {note && <dd className="mt-1 text-slate-600">{t("caseRequirements.consultNote", { note: requirementNote(lang, note) })}</dd>}
          </div>
          <div>
            <dt>{t("caseRequirements.consultWhere")}</dt>
            <dd>{where === NO_SOURCE ? unknown : sourceHintText(where, lang)}</dd>
            {where !== NO_SOURCE && <dd className="text-xs text-slate-600">{t("caseRequirements.consultWhereCaveat")}</dd>}
          </div>
          <div>
            <dt>{t("caseRequirements.consultSources")}</dt>
            {doc.item && ev.ruleSet ? (
              <>
                <dd className="text-xs text-slate-600">{t("caseRequirements.consultSourcesCaveat")}</dd>
                <dd>{t("caseRequirements.consultCheckedAt", { date: ruleSetComparedAt(ev.ruleSet) ?? ev.ruleSet.checkedAt })}</dd>
                <dd>
                  <ul className="list-disc pl-5">
                    {ev.ruleSet.sources.map((s) => (
                      <li key={s.url}>
                        <a href={s.url} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center text-blue-700 underline">
                          {ruleText(lang, s.title)}
                        </a>
                        <span className="block text-xs text-slate-600">{t("caseRequirements.consultComparedAt", { date: s.comparedAt ?? unknown })}</span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </>
            ) : (
              <dd>{unknown}</dd>
            )}
          </div>
        </dl>
      )}
    </div>
  );
}
