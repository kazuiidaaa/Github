import { describe, expect, it } from "vitest";
import { RULE_SETS } from "@/lib/requirements/rules";
import { tokuteiginouRules } from "@/lib/requirements/tokuteiginouRules";

const ids = (...args: Parameters<typeof tokuteiginouRules>) => tokuteiginouRules(...args).map((r) => r.id);

describe("特定技能の必要書類（第1表・第2表）", () => {
  it("認定・変更・更新 × 1号・2号・号の指定なしの規則集合がある", () => {
    const sets = RULE_SETS.filter((r) => r.id.startsWith("tokuteiginou"));
    expect(sets).toHaveLength(9);
    for (const s of sets) expect(new Set(s.rules.map((r) => r.id)).size, s.id).toBe(s.rules.length);
  });

  it("支援計画書は1号だけ、業務内容の誓約書は2号だけ", () => {
    expect(ids("change", 1)).toContain("ssw_support_plan");
    expect(ids("change", 1)).not.toContain("ssw_task_pledge");
    expect(ids("change", 2)).toContain("ssw_task_pledge");
    expect(ids("change", 2)).not.toContain("ssw_support_plan");
    expect(ids("coe", 2)).not.toContain("ssw_org_accepted_list");
  });

  it("号の指定がないときは両方を出し、号に限る書類は確認扱いにする", () => {
    const rules = tokuteiginouRules("change", 0);
    for (const id of ["ssw_support_plan", "ssw_task_pledge"]) {
      expect(rules.find((r) => r.id === id)?.level).toBe("check");
    }
  });

  it("更新は第2表を出さない。第2表はすべて確認扱い", () => {
    expect(tokuteiginouRules("renewal", 1).filter((r) => r.party === "organization").map((r) => r.id)).toEqual(["ssw_sector_table3"]);
    expect(tokuteiginouRules("coe", 1).filter((r) => r.party === "organization").every((r) => r.level === "check")).toBe(true);
  });
});
