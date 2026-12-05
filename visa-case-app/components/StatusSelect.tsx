import { ChoiceGroup, type ChoiceOption } from "@/components/ChoiceGroup";
import { useTerm } from "@/lib/i18n/terms";
import { useT } from "@/lib/i18n/LanguageProvider";
import { ADVANCED_PROFESSIONAL_GRADE_2, ADVANCED_PROFESSIONAL_GRADES, ADVANCED_PROFESSIONAL_STATUS, baseResidenceStatus, PROCEDURE_TYPES, RESIDENCE_STATUSES, SPECIFIED_SKILLED_GRADES, SPECIFIED_SKILLED_STATUS } from "@/lib/types";

/** 在留資格の選択肢に添える説明文（日本語）。呼び出し元が props として渡す。表示言語に合わせるときは、useStatusHints() を使う */
export const STATUS_HINTS = {
  current: "いま持っている在留資格を、在留カードの「在留資格」欄の記載から選びます。例：技術・人文知識・国際業務",
  target: "変更後（または取得したい）在留資格を選びます。現在の在留資格とは別の欄です。例：技術・人文知識・国際業務",
  card: "在留カードの「在留資格」欄の記載どおりに選びます。",
} as const;

/** 実務で頻出する在留資格。一覧の先頭の「よく使う項目」に、この順で並べる（Issue #214） */
export const FEATURED_RESIDENCE_STATUSES: readonly string[] = [
  "技術・人文知識・国際業務",
  "経営・管理",
  "高度専門職",
  "特定技能",
  "技能実習",
  "留学",
  "家族滞在",
  "永住者",
  "定住者",
  "日本人の配偶者等",
  "永住者の配偶者等",
  "特定活動",
];

/** 「身分や地位に応じた在留資格」（入管法別表第二）。残りの在留資格は「活動内容に応じた在留資格」（別表第一） */
export const IDENTITY_RESIDENCE_STATUSES: readonly string[] = ["永住者", "日本人の配偶者等", "永住者の配偶者等", "定住者"];

export const LEGACY_GROUP = "登録済みの入力";
const ACTIVITY_GROUP = "活動内容に応じた在留資格";
const IDENTITY_GROUP = "身分や地位に応じた在留資格";

/** 選択肢の見出し・注記の文言。省略時は日本語（既存の呼び出し・テストと同じ）。在留資格名そのものは、訳さない */
export type ResidenceOptionText = { activity: string; identity: string; legacyGroup: string; legacyLabel: (value: string) => string; term?: (value: string) => string };

/** 表示言語に合わせた ResidenceOptionText。t は useT() の返り値 */
export function residenceOptionText(t: ReturnType<typeof useT>): ResidenceOptionText {
  return {
    activity: t("input.statusSelect_groupActivity"),
    identity: t("input.statusSelect_groupIdentity"),
    legacyGroup: t("input.statusSelect_groupLegacy"),
    legacyLabel: (value) => t("input.statusSelect_legacyLabel", { value }),
  };
}

/** 表示言語に合わせた、STATUS_HINTS と同じ形の説明文。呼び出し元（各画面）が hint として渡す */
export function useStatusHints(): { current: string; target: string; card: string } {
  const t = useT();
  return { current: t("input.statusSelect_hintCurrent"), target: t("input.statusSelect_hintTarget"), card: t("input.statusSelect_hintCard") };
}

/**
 * 在留資格の選択肢。「活動内容に応じた在留資格」と「身分や地位に応じた在留資格」の 2 つにまとめる。
 * よく使う項目は featured を付けて、一覧の先頭の近道にも並べる（見出しの中にも残す）。
 * 過去に自由入力で保存された値（legacy）は、選択肢として残す。
 */
export function residenceStatusOptions(legacy?: string, text?: ResidenceOptionText): ChoiceOption[] {
  const activityGroup = text?.activity ?? ACTIVITY_GROUP;
  const identityGroup = text?.identity ?? IDENTITY_GROUP;
  const legacyGroup = text?.legacyGroup ?? LEGACY_GROUP;
  const statuses = RESIDENCE_STATUSES.map((s) => ({
    value: s,
    label: text?.term?.(s) ?? s,
    group: IDENTITY_RESIDENCE_STATUSES.includes(s) ? identityGroup : activityGroup,
    ...(FEATURED_RESIDENCE_STATUSES.includes(s) ? { featured: true, featuredOrder: FEATURED_RESIDENCE_STATUSES.indexOf(s) } : {}),
  }));
  const old = legacy ? [{ value: legacy, label: text ? text.legacyLabel(legacy) : `${legacy}（登録済みの入力）`, group: legacyGroup }] : [];
  return [...old, ...statuses];
}

/** 高度専門職の号の選択肢。2号は、許可されるとき（または保存済みのとき）だけ加える */
export function gradeOptions(withGrade2: boolean, term: (value: string) => string = (v) => v): ChoiceOption[] {
  const grades: readonly string[] = withGrade2 ? [...ADVANCED_PROFESSIONAL_GRADES, ADVANCED_PROFESSIONAL_GRADE_2] : ADVANCED_PROFESSIONAL_GRADES;
  return grades.map((g) => ({ value: g, label: term(g) }));
}

/** 号を続けて選ぶ在留資格（高度専門職・特定技能）の、号の欄の内容。それ以外は null */
export function gradeField(value: string, withGrade2: boolean, term: (value: string) => string = (v) => v) {
  const base = baseResidenceStatus(value);
  if (base === ADVANCED_PROFESSIONAL_STATUS) {
    // 2号が保存済みの案件は、手続を変えても値を失わないよう、選択肢に残す
    const options = gradeOptions(withGrade2 || value === ADVANCED_PROFESSIONAL_GRADE_2, term);
    return { base, options, legend: "input.statusSelect_gradeLegend", hint: "input.statusSelect_gradeHint" } as const;
  }
  if (base === SPECIFIED_SKILLED_STATUS) {
    const options: ChoiceOption[] = SPECIFIED_SKILLED_GRADES.map((g) => ({ value: g, label: term(g) }));
    return { base, options, legend: "input.statusSelect_sswGradeLegend", hint: "input.statusSelect_sswGradeHint" } as const;
  }
  return null;
}

/** 手続種別の選択肢（横並びのボタン）。説明文は、選択後に呼び出し側が ChoiceGroup の hint として出す */
export const PROCEDURE_OPTIONS: ChoiceOption[] = PROCEDURE_TYPES.map((p) => ({ value: p.value, label: p.label }));

/** 手続種別の説明文（未選択は undefined） */
export function procedureDescription(value: string): string | undefined {
  return PROCEDURE_TYPES.find((p) => p.value === value)?.description;
}

export function StatusSelect({
  id,
  value,
  onChange,
  disabled,
  withGrade,
  allowGrade2,
  legend,
  required,
  hint,
  error,
}: {
  /** 最初の選択欄に付ける id（外からフォーカスを移すため） */
  id?: string;
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
  /** 希望する（変更後の）在留資格の欄だけ true。高度専門職を選ぶと、号（イ・ロ・ハ。変更では2号も）の選択を表示する */
  withGrade?: boolean;
  /** 在留資格変更許可申請のときだけ true。号の選択に「高度専門職（2号）」を加える */
  allowGrade2?: boolean;
  /** 欄の名前（画面に表示する）。未指定は「在留資格」（表示言語に合わせて訳す） */
  legend?: string;
  required?: boolean;
  hint?: string;
  error?: string;
}) {
  const t = useT();
  const term = useTerm();
  const base = withGrade ? baseResidenceStatus(value) : value;
  // 過去に自由入力で保存した値も、選択肢として残して表示する
  const legacy = base && !(RESIDENCE_STATUSES as readonly string[]).includes(base) ? base : undefined;
  const name = legend ?? t("input.statusSelect_legend");
  const optionText = { ...residenceOptionText(t), term };
  const main = (
    // id は、外から該当の欄へフォーカスを移すための目印（フォーカスは、中の選択済み・先頭の項目へ入る）
    <div id={id}>
    <ChoiceGroup
      legend={name}
      options={residenceStatusOptions(legacy, optionText)}
      value={base}
      onChange={onChange}
      disabled={disabled}
      required={required}
      hint={hint}
      error={error}
      variant="list"
      featuredInGroups
    />
    </div>
  );
  const grade = withGrade ? gradeField(value, !!allowGrade2, term) : null;
  if (!grade) return main;
  return (
    <div className="space-y-3">
      {main}
      <ChoiceGroup
        legend={t(grade.legend)}
        options={grade.options}
        value={value === grade.base ? "" : value}
        onChange={onChange}
        disabled={disabled}
        hint={t(grade.hint)}
        variant="segment"
        // 号なしの値へ戻す。保存される値は、号を選ぶ前と同じ
        onClear={() => onChange(grade.base)}
        clearLabel={t("input.statusSelect_gradeClear")}
      />
    </div>
  );
}
