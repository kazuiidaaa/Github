import { it } from "vitest";
import { RULE_SETS } from "@/lib/requirements/rules";
import { kogyoAllRules } from "@/lib/requirements/kogyoRules";
import { ruleText, ruleDocumentName } from "@/lib/i18n/ruleTexts";
it("miss", () => {
  const sets = RULE_SETS.filter((s) => s.id.startsWith("kogyo_"));
  const names = new Set<string>(), others = new Set<string>();
  for (const s of sets) { others.add(s.title); s.sources.forEach((x) => others.add(x.title)); }
  for (const r of [...sets.flatMap((s) => s.rules), ...kogyoAllRules()]) { names.add(r.name); if (r.note) others.add(r.note); }
  for (const n of names) if (ruleDocumentName("en", n) === n) console.log("N|" + n);
  for (const o of others) if (ruleText("en", o) === o) console.log("O|" + o);
});
