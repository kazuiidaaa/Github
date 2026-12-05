import type { Lang } from "@/lib/documents/lang";
import type { CaseGroup, CaseRecord } from "./types";

/**
 * デモの仮データ（lib/demoSeed.ts）を、表示言語に合わせて置き換える。
 * 置き換えるのは、仮データの文言のまま変わっていない値だけ（利用者が入力・変更した値は残す）。
 */
type Texts = readonly [ja: string, en: string, ko: string];

const TEXTS: readonly Texts[] = [
  ...["A", "B", "C"].flatMap((x): Texts[] => [
    [`サンプル案件${x}`, `Sample case ${x}`, `샘플 사건 ${x}`],
    [`サンプル申請人${x}`, `Sample Applicant ${x}`, `샘플 신청인 ${x}`],
    [`サンプル株式会社${x}`, `Sample Company ${x}`, `샘플 주식회사 ${x}`],
  ]),
  ["サンプル国", "Sample Country", "샘플국"],
  ["サンプル担当者", "Sample Staff", "샘플 담당자"],
  ["サンプルグループ", "Sample Group", "샘플 그룹"],
  ["サンプルのため入力していません", "Left blank in this sample", "샘플이므로 입력하지 않았습니다"],
  [
    "デモ用の架空案件です。実在の人物・会社とは関係ありません。",
    "A fictitious case for the demo. It is not related to any real person or company.",
    "데모용 가상 사건입니다. 실제 인물·회사와는 관계가 없습니다.",
  ],
];

const INDEX: Record<Lang, 0 | 1 | 2> = { ja: 0, en: 1, ko: 2 };

function text(lang: Lang, value: string): string {
  return TEXTS.find((row) => row.includes(value))?.[INDEX[lang]] ?? value;
}

/** 文字列の値を、入れ子の中まで置き換える */
function walk<V>(value: V, lang: Lang): V {
  if (typeof value === "string") return text(lang, value) as V;
  if (Array.isArray(value)) return value.map((v) => walk(v, lang)) as V;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, walk(v, lang)])) as V;
  }
  return value;
}

export const localizeDemoCases = (cases: CaseRecord[], lang: Lang): CaseRecord[] => walk(cases, lang);
export const localizeDemoGroups = (groups: CaseGroup[], lang: Lang): CaseGroup[] => walk(groups, lang);
