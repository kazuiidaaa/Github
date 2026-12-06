import { it } from "vitest";
import { RULE_SETS } from "@/lib/requirements/rules";
it("c", () => console.log("C", RULE_SETS.flatMap((s) => s.rules).length, RULE_SETS.length));
