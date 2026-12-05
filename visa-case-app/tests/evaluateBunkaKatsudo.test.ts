import { describe, expect, it } from "vitest";
import { EMPTY_FORM_DETAILS } from "@/lib/formDetails";
import { evaluate } from "@/lib/requirements/evaluate";
import { EMPTY_APPLICANT, EMPTY_EMPLOYMENT, type CaseRecord } from "@/lib/types";

// 照合表 docs/official/reconciliation/bunkakatsudo-2026-12-05.md
const run = (procedureType: string) =>
  evaluate({ procedureType, currentStatus: "文化活動", targetStatus: "文化活動", applicant: { ...EMPTY_APPLICANT }, employment: { ...EMPTY_EMPLOYMENT }, formDetails: { ...EMPTY_FORM_DETAILS }, requirementStates: {} } as unknown as CaseRecord);
const result = (procedureType: string, id: string) => run(procedureType).items.find((i) => i.rule.id === id)?.result;

describe("文化活動の認定・変更・更新", () => {
  it("区分が未入力でも、活動と経費の書類を必須で出す", () => {
    for (const p of ["coe", "change", "renewal"]) {
      expect(run(p).ruleSet?.id).toBe(`bunka_katsudo_${p}`);
      expect(result(p, "bunka_activity_documents")).toBe("required");
      expect(result(p, "bunka_expense_capacity")).toBe("required");
      expect(result(p, "agent_identity_document")).toBe("check");
    }
  });
  it("業績と専門家の資料は認定・変更だけ。返信用封筒は認定だけ", () => {
    for (const p of ["coe", "change"]) {
      expect(result(p, "bunka_achievements")).toBe("required");
      expect(result(p, "bunka_expert_career")).toBe("check");
    }
    expect(result("renewal", "bunka_achievements")).toBeUndefined();
    expect(result("renewal", "bunka_expert_career")).toBeUndefined();
    expect(result("coe", "return_envelope")).toBe("required");
    expect(result("change", "return_envelope")).toBeUndefined();
  });
});
