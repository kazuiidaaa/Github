import { readFileSync, writeFileSync } from "node:fs";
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

// 質問だけでは決まらない理由。残りと partial の両方を、上から順に最初に当たったものに数える（文言による機械分類）
const REASONS: [string, RegExp][] = [
  ["原文があいまい・原文どうしが食い違う", /要確認|記載がない|記載なし|記載は無い|記載が無い|記載はない|凡例|未確認|本人判断|に無し/],
  ["所属機関の区分(第2表・カテゴリー)との組合せ", /第2表|カテゴリー/],
  ["国籍・国や地域の入力が無い", /国籍|国・地域/],
  ["日付・期間・年齢の入力が無い", /直近|過去1年|過去１年|歳|年以上|か月|以降|申請時点|申請時に/],
  ["別の表・一覧を見て決める", /第3表|詳細は|各種確認書|一覧/],
  ["事務所の判断が要る(審査・適宜・提出が困難など)", /審査|適宜|必要に応じ|困難|できない|希望する|明らかにならない|従事することが/],
];
const OTHER = "条件が複数ある、又は質問をまだ作っていない";

describe("要確認の件数", () => {
  it("質問に結んだ件数と、残りの内訳を出す", () => {
    let all = 0;
    let asked = 0;
    let partial = 0;
    const joined = new Map<string, number>();
    const kinds = new Map<string, Map<string, string[]>>();
    const reasons = new Map<string, number>();
    for (const s of RULE_SETS) {
      for (const r of s.rules) {
        if (r.level !== "check") continue;
        all++;
        const ask = askOf(r);
        if (!ask || ask.partial) {
          const reason = REASONS.find(([, re]) => re.test(r.note ?? ""))?.[0] ?? OTHER;
          reasons.set(reason, (reasons.get(reason) ?? 0) + 1);
        }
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
      `決まらない理由（残り＋partial ${all - asked + partial}）`,
      ...[...reasons].sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k}: ${n}`),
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

// 条件のある行（要確認の行と、注記に条件の語がある行）は、質問に結ぶか、結ばない理由の一覧に載せる。
// 一覧の作り直し: UPDATE_CONDITION_LIST=1 npx vitest run tests/conditionCoverage.test.ts（増えた行は、結べないかを確かめてから残す）
// 理由は上の REASONS による文言の機械分類で、1件ずつ原文を確かめた分類ではない
const LIST = "docs/official/reconciliation/conditions-unasked.json";

describe("条件のある行の扱い", () => {
  it("質問に結んでいない行は、理由の一覧と一致する", () => {
    const now: Record<string, string[]> = {};
    const rows = RULE_SETS.flatMap((s) => s.rules).filter((r) => !askOf(r) && (r.level === "check" || /場合|とき|方は|者は/.test(r.note ?? "")));
    for (const text of [...new Set(rows.map((r) => `${r.name} | ${r.note ?? ""}`))].sort()) {
      const reason = REASONS.find(([, re]) => re.test(text.slice(text.indexOf(" | "))))?.[0] ?? OTHER;
      (now[reason] ??= []).push(text);
    }
    if (process.env.UPDATE_CONDITION_LIST) writeFileSync(LIST, `${JSON.stringify(now, null, 1)}\n`);
    expect(now).toEqual(JSON.parse(readFileSync(LIST, "utf8")));
  });
});
