// 規則を足したあとの期待値の作り直しを機械化する。使い方は docs/ci.md を参照。
//   node scripts/refresh-fixtures.mjs [--dry-run]
// 既存テストの更新用の環境変数だけを使う（vitest -u は使わない）。
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
process.chdir(root);
const dry = process.argv.includes("--dry-run");
const FIXTURE = "tests/fixtures/ruleSetResults.json";
const LIST = "docs/official/reconciliation/conditions-unasked.json";
const bak = mkdtempSync(join(tmpdir(), "refresh-fixtures-"));
const orig = { [FIXTURE]: readFileSync(FIXTURE, "utf8"), [LIST]: readFileSync(LIST, "utf8") };
for (const f of Object.keys(orig)) copyFileSync(f, join(bak, f.replaceAll("/", "__")));
console.log(`バックアップ: ${bak}`);

const run = (cmd, args, env = {}) => spawnSync(cmd, args, { stdio: "inherit", env: { ...process.env, ...env } }).status ?? 1;
const quiet = (args, env) => spawnSync("npx", args, { stdio: "ignore", env: { ...process.env, ...env } });
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

try {
  // (a) 規則集合の期待値。全体が上書きされるので、変更のあった集合だけ元へ取り込む
  quiet(["vitest", "run", "tests/ruleSetRegression.test.ts"], { UPDATE_RULESET_FIXTURE: "1" });
  const before = JSON.parse(orig[FIXTURE]);
  const after = JSON.parse(readFileSync(FIXTURE, "utf8"));
  const changed = Object.keys(after).filter((id) => !same(before[id], after[id]));
  console.log(`\n[ruleSetResults] 変更のあった規則集合: ${changed.length} 件`);
  for (const id of changed) console.log(`  ${id in before ? "変更" : "追加"}: ${id}`);
  const merged = { ...before, ...Object.fromEntries(changed.map((id) => [id, after[id]])) };
  writeFileSync(FIXTURE, dry ? orig[FIXTURE] : `${JSON.stringify(merged, null, 2)}\n`);

  // (b) 質問に結ばない条件の一覧。分類ごとの増減を出す
  quiet(["vitest", "run", "tests/conditionCoverage.test.ts"], { UPDATE_CONDITION_LIST: "1" });
  const b = JSON.parse(orig[LIST]);
  const a = JSON.parse(readFileSync(LIST, "utf8"));
  const diffs = [];
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    for (const t of a[k] ?? []) if (!b[k]?.includes(t)) diffs.push(`  増: [${k}] ${t}`);
    for (const t of b[k] ?? []) if (!a[k]?.includes(t)) diffs.push(`  減: [${k}] ${t}`);
  }
  console.log(`\n[conditions-unasked] 差分: ${diffs.length} 件`);
  diffs.forEach((d) => console.log(d));
  if (dry) writeFileSync(LIST, orig[LIST]);
} catch (e) {
  for (const f of Object.keys(orig)) writeFileSync(f, orig[f]);
  throw e;
}

if (dry) process.exit(0);
console.log("\n通常の vitest と tsc を実行します");
process.exit(run("npx", ["vitest", "run", "--exclude", "tests/tmp/**"]) || run("npx", ["tsc", "--noEmit"]));
