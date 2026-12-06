import { it } from "vitest";
import { writeFileSync } from "node:fs";
import { RULE_SETS, hspEvidenceRule } from "@/lib/requirements/rules";
import { HSP_EVIDENCE } from "@/lib/hspPoints";
import { tokuteiginouAllSectorRules } from "@/lib/requirements/tokuteiginouRules";
import { kogyoAllRules } from "@/lib/requirements/kogyoRules";
import { TB_SOURCES, allNationalityRuleNotes } from "@/lib/requirements/nationalityRules";
import { RULE_TEXT_TRANSLATIONS } from "@/lib/i18n/ruleTexts";
it("unused", () => {
  const used = new Set<string>(["結核非発病証明書（入国前結核スクリーニング）", ...allNationalityRuleNotes(), ...TB_SOURCES.map((x) => x.title)]);
  for (const s of RULE_SETS) { used.add(s.title); s.sources.forEach((x) => used.add(x.title)); Object.values(s.categoryDefinition ?? {}).forEach((x) => used.add(x as string)); }
  for (const r of [...RULE_SETS.flatMap((s) => s.rules), ...Object.keys(HSP_EVIDENCE).map(hspEvidenceRule), ...tokuteiginouAllSectorRules(), ...kogyoAllRules()]) { used.add(r.name); if (r.note) used.add(r.note); }
  writeFileSync("tests/tmp/unused.json", JSON.stringify(Object.keys(RULE_TEXT_TRANSLATIONS).filter((k) => !used.has(k))));
});
