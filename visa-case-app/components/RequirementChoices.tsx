"use client";

import { useId } from "react";
import type { MessageKey } from "@/lib/i18n/messages";
import { useLang, useT } from "@/lib/i18n/LanguageProvider";
import type { RequirementChoice } from "@/lib/requirements/choices";

const HEADING: Record<RequirementChoice["mode"], MessageKey> = {
  one: "caseRequirements.choiceOne",
  atLeast: "caseRequirements.choiceAtLeast",
  applicable: "caseRequirements.choiceApplicable",
  bothOrEither: "caseRequirements.choiceBothOrEither",
  unknown: "caseRequirements.choiceUnknown",
};

/** 必要書類の行の、条件・必要数・選択肢。1つを選ぶものはラジオ、複数を選べるものはチェックボックス */
export function RequirementChoices({
  choice,
  label,
  selected,
  onChange,
}: {
  choice: RequirementChoice;
  /** 読み上げ用のグループ名（書類名） */
  label: string;
  selected: string[];
  onChange: (selected: string[]) => void;
}) {
  const t = useT();
  const { lang } = useLang();
  const name = useId();
  const single = choice.mode === "one";
  const heading = single && choice.kind === "criteria" ? "caseRequirements.choiceCriteriaOne" : HEADING[choice.mode];
  function toggle(id: string, on: boolean) {
    if (single) onChange(on ? [id] : []);
    else onChange(on ? [...selected, id] : selected.filter((x) => x !== id));
  }
  return (
    <div className="mt-2 text-xs">
      {choice.condition && <p className="mb-1 text-slate-700">{t("caseRequirements.choiceCondition", { text: choice.condition[lang] })}</p>}
      <fieldset aria-label={label}>
        <legend className="font-semibold text-slate-800">{t(heading, { count: choice.min ?? 0 })}</legend>
        {choice.options.map((o) => (
          // 押しやすさのため、行の高さは 44px（Issue #392）
          <label key={o.id} className="flex min-h-[44px] cursor-pointer items-center gap-3 text-sm">
            <input
              type={single ? "radio" : "checkbox"}
              name={single ? name : undefined}
              className="size-5 shrink-0"
              checked={selected.includes(o.id)}
              onChange={(e) => toggle(o.id, e.target.checked)}
            />
            {o[lang]}
          </label>
        ))}
      </fieldset>
    </div>
  );
}
