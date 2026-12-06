import { it } from "vitest";
import { RULE_SETS } from "@/lib/requirements/rules";
it("dump", () => { for (const s of RULE_SETS.filter((s) => s.id.startsWith("kazokutaizai_") && s.procedureType !== "acquisition")) console.log(s.id, s.sources.length, JSON.stringify(s.rules.map((r) => [r.id, r.level, r.name, r.note ?? ""]), null, 1)); });
