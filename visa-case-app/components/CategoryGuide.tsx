"use client";

import { requirementName } from "@/lib/i18n/caseRequirements";
import { useLang, useT } from "@/lib/i18n/LanguageProvider";
import { categoryCriteria, categorySpecificRules } from "@/lib/requirements/categoryCriteria";
import { categoryRangeOf, type RuleSet } from "@/lib/requirements/rules";
import type { OrgCategory } from "@/lib/types";

/** 所属機関のカテゴリーの選択の下に出す、各区分の判定基準（原文）と、その区分で加わる書類 */
export function CategoryGuide({ ruleSet, value }: { ruleSet: RuleSet | null; value: OrgCategory }) {
  const t = useT();
  const { lang } = useLang();
  const criteria = categoryCriteria(ruleSet);
  if (!ruleSet || !criteria) return null;
  return (
    <section className="mt-3 text-xs">
      <h3 className="mb-2 font-semibold text-slate-800">{t("employment.categoryGuideHeading")}</h3>
      <div className="grid gap-3 md:grid-cols-2">
        {categoryRangeOf(ruleSet).map((c) => {
          const names = [...new Set(categorySpecificRules(ruleSet, c).map((r) => requirementName(t, lang, r)))];
          const selected = value === c;
          return (
            <div key={c} className={`rounded-xl border p-3 ${selected ? "border-slate-800 bg-slate-50" : "border-slate-200"}`}>
              <p className="font-semibold">
                {t("employment.categoryGuideName", { n: c })}
                {selected && <span className="ml-2 font-normal text-muted">{t("employment.categoryGuideSelected")}</span>}
              </p>
              <ul className="mt-1 list-inside list-disc text-slate-700">
                {criteria[c].map((x) => (
                  <li key={x.ja}>{x[lang]}</li>
                ))}
              </ul>
              {names.length > 0 ? (
                // 選択中の区分は開いておく。ほかの区分も開けば、何が加わるかを比べられる
                <details open={selected} className="mt-2">
                  <summary className="min-h-[44px] cursor-pointer py-3 text-slate-800">{t("employment.categoryGuideAdds", { count: names.length })}</summary>
                  <ul className="list-inside list-disc text-slate-700">
                    {names.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </details>
              ) : (
                <p className="mt-2 text-slate-800">{t("employment.categoryGuideNoAdds")}</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
