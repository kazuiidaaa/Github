import { writeFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { askOf } from "@/lib/requirements/conditions";
import { RULE_SETS } from "@/lib/requirements/rules";

// 規則の定義上の「要確認」を数える（案件の入力による自動判定は含まない）。分類は上から順に最初に当たったもの
// 一覧の書き出し: CONDITION_COUNT_OUT=<ファイル> npx vitest run tests/conditionCoverage.test.ts
const KINDS: [string, RegExp][] = [
  ["原文照合・確認がまだ", /未確認|未入手|未照合|確認できていません|取得できて/],
  ["国籍・居住国", /国籍|国・地域|居住/],
  ["カテゴリー(所属機関の区分)", /カテゴリー/],
  ["日数・期間・年齢・日付", /歳|年以上|年未満|か月|ヶ月|日以内|以降|在留期間|直近/],
  ["〜の場合(質問にできる候補)", /場合|とき|方は|者は/],
  ["省略・代替できる", /省略|代えて|代わり|不要/],
  ["必要に応じて・審査で追加", /必要に応じ|求めることがある|することがあ/],
];

describe("要確認の件数", () => {
  it("質問に結んだ件数と、残りの内訳を出す", () => {
    let all = 0;
    let asked = 0;
    let partial = 0;
    const joined = new Map<string, number>();
    const kinds = new Map<string, Map<string, string[]>>();
    for (const s of RULE_SETS) {
      for (const r of s.rules) {
        if (r.level !== "check") continue;
        all++;
        const ask = askOf(r);
        if (ask) {
          asked++;
          if (ask.partial) partial++;
          const key = `${ask.key}${ask.partial ? " partial" : ""} | ${r.name} | ${r.note ?? ""}`;
          joined.set(key, (joined.get(key) ?? 0) + 1);
          continue;
        }
        const note = r.note ?? "";
        const kind = note ? (KINDS.find(([, re]) => re.test(note))?.[0] ?? "その他") : "注記なし";
        const rows = kinds.get(kind) ?? new Map<string, string[]>();
        const row = `${r.name} | ${note}`;
        rows.set(row, [...(rows.get(row) ?? []), `${s.id}:${r.id}`]);
        kinds.set(kind, rows);
      }
    }
    const sum = (m: Map<string, string[]>) => [...m.values()].reduce((a, b) => a + b.length, 0);
    const sorted = [...kinds].sort((a, b) => sum(b[1]) - sum(a[1]));
    const head = [
      `要確認 ${all} / 質問に結んだ ${asked}（うち partial ${partial}） / 残り ${all - asked}`,
      ...sorted.map(([k, m]) => `${k}: ${sum(m)} (文面 ${m.size} 種)`),
    ];
    console.log(head.join("\n"));
    const out = process.env.CONDITION_COUNT_OUT;
    if (out) {
      const lists = sorted.map(
        ([k, m]) => `\n## ${k}\n` + [...m].sort((a, b) => b[1].length - a[1].length).map(([row, ids]) => `${ids.length} ${row} [${ids.slice(0, 4).join(" ")}]`).join("\n"),
      );
      writeFileSync(out, [...head, ...lists, "\n## 結んだ規則", ...[...joined].sort().map(([row, n]) => `${n} ${row}`)].join("\n"));
    }
    expect(asked).toBeLessThanOrEqual(all);
  });
});
