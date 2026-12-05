import type { Lang } from "@/lib/documents/lang";
import type { RequirementState } from "@/lib/types";
import data from "./choices.json";

/**
 * 必要書類の選択肢（原文の「次のいずれかの資料」など）。規則の本文（rules.ts）は変えず、規則集合 id と規則 id で引く。
 * 分類と原文の確認の一覧は docs/requirement-choices.md。
 * - one: 次のうち1つ（ラジオ）／atLeast: min 点以上／applicable: 該当するものすべて（チェックボックス）
 * - bothOrEither: 原則は両方。1通に両方の記載があれば一方でよい（住民税の証明書）
 * - unknown: 原文に数が無い・読み取れない（「必要な数は原文で未確認」と出す。勝手に決めない）
 */
export type ChoiceMode = "one" | "atLeast" | "applicable" | "bothOrEither" | "unknown";
type Texts = Record<Lang, string>;
export interface RequirementChoice {
  ruleId: string;
  sets: string[];
  /** document: 書類を選ぶ／criteria: 該当する場合を選ぶ（選んだもので出す書類が決まる） */
  kind: "document" | "criteria";
  mode: ChoiceMode;
  min?: number;
  /** その書類が要る条件（注記の要約） */
  condition?: Texts;
  options: ({ id: string } & Texts)[];
  /** 根拠の原文（docs/official/…） */
  source: string;
}

const BY_KEY = new Map<string, RequirementChoice>();
for (const c of data as RequirementChoice[]) for (const s of c.sets) BY_KEY.set(`${s}/${c.ruleId}`, c);

export function choiceOf(ruleSetId: string, ruleId: string): RequirementChoice | undefined {
  return BY_KEY.get(`${ruleSetId}/${ruleId}`);
}

/**
 * 選んだ選択肢は、DB を変えずに既存の requirementStates（requirement_states.requirement_id は自由な文字列）へ
 * 「choice:規則id:選択肢id」の行として持つ。行があれば選択済み。規則の行（規則 id）とは重ならない。
 */
const PREFIX = "choice:";
export function choiceStateKey(ruleId: string, optionId: string): string {
  return `${PREFIX}${ruleId}:${optionId}`;
}

export function selectedOptions(states: Record<string, RequirementState>, ruleId: string): string[] {
  const head = `${PREFIX}${ruleId}:`;
  return Object.keys(states)
    .filter((k) => k.startsWith(head))
    .map((k) => k.slice(head.length));
}

/** 規則 ruleId の選択を selected に置き換えた requirementStates を返す */
export function withSelection(states: Record<string, RequirementState>, ruleId: string, selected: string[]): Record<string, RequirementState> {
  const head = `${PREFIX}${ruleId}:`;
  const out = Object.fromEntries(Object.entries(states).filter(([k]) => !k.startsWith(head)));
  for (const id of selected) out[choiceStateKey(ruleId, id)] = { status: "not_received" };
  return out;
}
