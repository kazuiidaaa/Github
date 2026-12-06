import type { ConditionKey, Need } from "../formDetails";
import type { CaseRecord } from "../types";
import ASKS from "./asks.json";
import { RULE_SETS, type RequirementRule } from "./rules";
import { tailorTokuteiginouRuleSet } from "./tokuteiginouRules";
import { SSW_SECTORS } from "./tokuteiginouSectors";

/** 書類が尋ねる条件。partial は、条件がほかにも残る（「当てはまらない」なら不要だが、「当てはまる」だけでは必要と決まらない） */
export interface Ask {
  key: ConditionKey;
  partial: boolean;
  /** 条件が複数のとき、その全部（key は先頭）。1つでも満たさなければ不要、全部満たせば（partial でなければ）必要 */
  all?: readonly Need[];
}

/** 書類が尋ねる質問と、満たす答え */
export const needsOf = (ask: Ask): readonly Need[] => ask.all ?? [{ key: ask.key, is: "yes" }];

/**
 * 書類と質問を結ぶ台帳（asks.json）。注記の文言には依らないため、結ぶ条件を変えるときは台帳を直す。
 * 条件は docs/official の原文で確かめたものだけを置く（根拠は docs/official/reconciliation/conditions-2026-12-06.md）。
 * 鍵は規則 ID。同じ ID で結果が違う規則は「規則集合 ID:規則 ID」。
 * 値は質問の ID（「当てはまる」で必要）。条件の組は「&質問&!質問」（! は「当てはまらない」で満たす）。末尾の ? は partial
 */
const LEDGER: Partial<Record<string, string>> = ASKS;

let setIds: Map<RequirementRule, string[]> | undefined;
/** 規則が属する規則集合の ID。分野ごとの書類は、組み替えた後の集合にだけある */
function setIdsOf(rule: RequirementRule): string[] {
  if (!setIds) {
    setIds = new Map();
    for (const set of [...RULE_SETS, ...RULE_SETS.flatMap((s) => SSW_SECTORS.map((sswSector) => tailorTokuteiginouRuleSet(s, { sswSector })))]) {
      for (const r of set.rules) setIds.set(r, [...(setIds.get(r) ?? []), set.id]);
    }
  }
  return setIds.get(rule) ?? [];
}

/** 規則が尋ねる条件。規則に ask があればそれ（「当てはまる」で必要）、なければ台帳から引く */
export function askOf(rule: RequirementRule): Ask | undefined {
  if (rule.asks) return { key: rule.asks[0].key, partial: rule.asksPartial ?? false, all: rule.asks };
  if (rule.ask) return { key: rule.ask, partial: false };
  const spec = setIdsOf(rule).map((id) => LEDGER[`${id}:${rule.id}`]).find(Boolean) ?? LEDGER[rule.id];
  if (!spec) return undefined;
  const partial = spec.endsWith("?");
  const body = partial ? spec.slice(0, -1) : spec;
  if (!body.startsWith("&")) return { key: body as ConditionKey, partial };
  const all = body.slice(1).split("&").map((c): Need => (c.startsWith("!") ? { key: c.slice(1) as ConditionKey, is: "no" } : { key: c as ConditionKey, is: "yes" }));
  return { key: all[0].key, partial, all };
}

/** 回答。未回答なら、入力済みの項目から言えるときだけ「当てはまる」とする（入力から「当てはまらない」とは決めない） */
export function answerOf(c: CaseRecord, key: ConditionKey): { answer: "yes" | "no"; from?: "agentName" | "companyName" | "nhiNow" } | undefined {
  const given = c.formDetails.conditions[key];
  if (given) return { answer: given };
  // 申請書の取次者欄に氏名があれば、本人以外（申請取次者）が提出する
  if (key === "proxy" && c.formDetails.agentName.trim()) return { answer: "yes", from: "agentName" };
  // 会社の名前に法人の種類があれば、事業は法人で行う（外国法人の名前などは言えないため、未回答のまま）
  if (key === "corporation" && /株式会社|有限会社|合同会社|合名会社|合資会社|法人/.test(c.employment.companyName)) return { answer: "yes", from: "companyName" };
  // 今、国民健康保険に加入していれば、直近の期間にも加入していた期間がある
  if (key === "nhiPast" && c.formDetails.conditions.nhiNow === "yes") return { answer: "yes", from: "nhiNow" };
  return undefined;
}
