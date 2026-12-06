import { expect, it } from "vitest";
import { ruleDocumentName } from "@/lib/i18n/ruleTexts";
import { kogyoAllRules } from "@/lib/requirements/kogyoRules";
import { RULE_SETS } from "@/lib/requirements/rules";
import { tokuteiginouAllSectorRules } from "@/lib/requirements/tokuteiginouRules";

// 書類の台帳へ移行する前の、規則の書類名と訳の控え。移行で表示の文字が変わらないことを確かめる。
// 意図して名称・訳を変えたときだけ、npx vitest run tests/documentNameSnapshot.test.ts -u で作り直す
it("規則の書類名と英語・韓国語の表示は、控えと一致する", async () => {
  const rules = [...RULE_SETS.flatMap((s) => s.rules), ...tokuteiginouAllSectorRules(), ...kogyoAllRules()];
  const rows = [...new Set(rules.map((r) => r.name))].sort().map((n) => JSON.stringify([n, ruleDocumentName("en", n), ruleDocumentName("ko", n)]));
  await expect(rows.join("\n") + "\n").toMatchFileSnapshot("./fixtures/document-names.jsonl");
});
