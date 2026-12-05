import { describe, expect, it } from "vitest";
import { RULE_SETS } from "@/lib/requirements/rules";

const ids = (id: string) => RULE_SETS.find((r) => r.id === id)?.rules.map((r) => r.id) ?? [];

describe("技能実習・研修・公用の認定・変更・更新（Issue #504・#442）", () => {
  it("技能実習の計画の写しは認定・変更にあり、更新には無い（原文どおり）", () => {
    expect(ids("ginou_jisshu_coe")).toContain("ginou_jisshu_plan_certificate");
    expect(ids("ginou_jisshu_change")).toContain("ginou_jisshu_plan_certificate");
    expect(ids("ginou_jisshu_renewal")).not.toContain("ginou_jisshu_plan_certificate");
  });

  it("研修は認定と更新だけ（原文に変更・取得の項が無い）", () => {
    expect(RULE_SETS.filter((r) => r.residenceStatus === "研修").map((r) => r.procedureType)).toEqual(["coe", "renewal"]);
  });

  it("公用の変更・更新は写真が無く、更新の提示は旅券だけ", () => {
    expect(ids("koyo_change")).toEqual(["application_form", "passport_card", "koyo_diplomatic_note"]);
    expect(ids("koyo_renewal")).toEqual(["application_form", "passport_presentation", "koyo_diplomatic_note"]);
  });
});
