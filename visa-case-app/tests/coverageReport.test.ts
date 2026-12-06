import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { it } from "vitest";
import checkPoints from "../lib/requirements/checkPoints.json";
import { RULE_TEXT_TRANSLATIONS } from "../lib/i18n/ruleTexts";
import { RULE_SETS } from "../lib/requirements/rules";

// 規則集合ごとに、確認先・発行機関・訳が付いている書類の件数を出す。COVERAGE_REPORT=1 npx vitest run tests/coverageReport.test.ts
const dir = join(__dirname, "../lib/requirements/issuers");
const issuers: Record<string, unknown> = {};
try { for (const f of readdirSync(dir)) Object.assign(issuers, JSON.parse(readFileSync(join(dir, f), "utf8"))); } catch {}
const cp = checkPoints as Record<string, unknown[]>;
const tr = RULE_TEXT_TRANSLATIONS as Record<string, { en?: string; ko?: string } | string[]>;
const pick = (n: string, i: 0 | 1) => { const v = tr[n]; return Array.isArray(v) ? !!v[i] : !!v?.[i ? "ko" : "en"]; };

it.runIf(process.env.COVERAGE_REPORT)("網羅状況", () => {
  const rows = RULE_SETS.map((s) => {
    const k = (r: { id: string }) => `${s.id}:${r.id}`;
    const n = s.rules.length;
    return { set: s.id, 書類: n, 確認先: s.rules.filter((r) => cp[k(r)]?.length).length, 未特定: s.rules.filter((r) => cp[k(r)] && !cp[k(r)].length).length, 発行機関: s.rules.filter((r) => k(r) in issuers).length, 英: s.rules.filter((r) => pick(r.name, 0)).length, 韓: s.rules.filter((r) => pick(r.name, 1)).length };
  });
  console.table(rows);
  console.log(JSON.stringify(rows.reduce((a, r) => ({ ...a, 書類: a.書類 + r.書類, 確認先: a.確認先 + r.確認先, 発行機関: a.発行機関 + r.発行機関, 英: a.英 + r.英, 韓: a.韓 + r.韓 }), { 書類: 0, 確認先: 0, 発行機関: 0, 英: 0, 韓: 0 })));
});
