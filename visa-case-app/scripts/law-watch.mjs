// アプリが根拠にしている法令の版が、控え（law-versions.json）から変わっていないかを e-Gov 法令API v2（鍵不要）で確かめる。
// 仕様: https://laws.e-gov.go.jp/api/2/swagger-ui （法令履歴一覧取得API）。違いがあれば終了コード 1。控えは書き換えない。
import { appendFileSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const API = "https://laws.e-gov.go.jp/api/2/law_revisions/";
// 版の ID は「法令ID_施行日_改正法令ID」。外から来た値は、この形のみ受け付ける
const REVISION_ID = /^[0-9A-Z]{15}_\d{8}_[0-9A-Z]{15}$/;

/** 応答から、現施行の版（なければ null。廃止など）と、未施行の版の一覧を取り出す */
export function pickVersions(body) {
  const revisions = body?.revisions;
  if (!Array.isArray(revisions) || revisions.length === 0) throw new Error("応答に改正履歴（revisions）がありません");
  const ids = (status) =>
    revisions
      .filter((r) => r.current_revision_status === status)
      .map((r) => {
        if (!REVISION_ID.test(r.law_revision_id)) throw new Error("law_revision_id の形が想定と違います");
        return r.law_revision_id;
      })
      .sort();
  return { current: ids("CurrentEnforced")[0] ?? null, upcoming: ids("UnEnforced") };
}

/** 控えと現在の版の違いを、1件1行の文にする */
export function diffLaw(saved, now) {
  const lines = [];
  if (saved.current !== now.current) lines.push(`現施行の版: 控え ${saved.current} → 現在 ${now.current ?? "なし（廃止などの可能性）"}`);
  for (const id of now.upcoming) if (!saved.upcoming.includes(id)) lines.push(`未施行の版が増えています: ${id}`);
  for (const id of saved.upcoming) if (!now.upcoming.includes(id)) lines.push(`控えの未施行の版が、未施行の一覧にありません: ${id}`);
  return lines;
}

/** 全法令を確かめる。1件の取得に失敗しても、残りは確かめる */
export async function check(laws, fetcher = fetch) {
  let ok = true;
  const report = ["## 法令の版の確認", ""];
  for (const law of laws) {
    let lines;
    try {
      const res = await fetcher(API + law.law_id, { signal: AbortSignal.timeout(30_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      lines = diffLaw(law, pickVersions(await res.json()));
    } catch (e) {
      lines = [`取得できず、確認できていません: ${e.message}`];
    }
    if (lines.length) ok = false;
    report.push(`### ${law.title}（${law.law_id}）: ${lines.length ? "要確認" : "控えと同じ"}`);
    report.push(...lines.map((l) => `- ${l}`), `- https://laws.e-gov.go.jp/law/${law.law_id}`, "");
  }
  if (!ok) report.push("内容を確認し、アプリへの影響を調べた後に、`visa-case-app/scripts/law-versions.json` を人が書き換えてください。");
  return { ok, report: report.join("\n") };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const laws = JSON.parse(readFileSync(new URL("./law-versions.json", import.meta.url), "utf8"));
  const { ok, report } = await check(laws);
  console.log(report);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${report}\n`);
  process.exitCode = ok ? 0 : 1;
}
