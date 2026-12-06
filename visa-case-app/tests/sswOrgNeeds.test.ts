import { describe, expect, it } from "vitest";
import { EMPTY_FORM_DETAILS, type ConditionKey, type FormDetails } from "@/lib/formDetails";
import { evaluate } from "@/lib/requirements/evaluate";
import { EMPTY_APPLICANT, EMPTY_EMPLOYMENT, type CaseRecord } from "@/lib/types";

function make(sswOrgType: FormDetails["sswOrgType"], conditions: Partial<Record<ConditionKey, "yes" | "no">>, status = "特定技能（1号）"): CaseRecord {
  return {
    id: "c1", caseName: "試験", procedureType: "coe", currentStatus: status, targetStatus: status, memo: "",
    workflowStatus: "preparing", createdAt: "", updatedAt: "", applicant: { ...EMPTY_APPLICANT }, employment: { ...EMPTY_EMPLOYMENT },
    formDetails: { ...EMPTY_FORM_DETAILS, sswOrgType, conditions },
    requirementStates: {}, customRequirements: [], acceptedDate: "", plannedApplicationDate: "", checkMemo: "", checks: [], documents: [],
  } as CaseRecord;
}
const effective = (c: CaseRecord, id: string) => evaluate(c).items.find((i) => i.rule.id === id)?.effective;

describe("特定技能の第2表：区分を選んだ後の、複数の条件", () => {
  const cv = "ssw_org_support_manager_cv";

  it("全部の答えがそろうまでは要確認、全部満たせば必要、1つでも満たさなければ不要", () => {
    expect(effective(make("corporation", { firstSswThisYear: "yes" }), cv)).toBe("check");
    expect(effective(make("corporation", { firstSswThisYear: "yes", sswSupportEquivalent: "no", fullEntrust: "no" }), cv)).toBe("required");
    expect(effective(make("corporation", { fullEntrust: "yes" }), cv)).toBe("not_required");
    expect(effective(make("corporation", { sswSupportEquivalent: "yes" }), cv)).toBe("not_required");
  });

  it("個人事業主は、適用事業所かどうかで書類が分かれる。どちらか一方でよい書類は必要と決めない", () => {
    const c = make("soleProprietor", { firstSswThisYear: "yes", sswLaborInsured: "no", sswSocialInsured: "no" });
    expect(effective(c, "ssw_org_labor_insurance")).toBe("not_required");
    expect(effective(c, "ssw_org_private_insurance")).toBe("required");
    expect(effective(c, "ssw_org_social_insurance")).toBe("not_required");
    expect(effective(c, "ssw_org_owner_health_insurance")).toBe("required");
    expect(effective(c, "ssw_org_owner_pension_record")).toBe("check");
  });

  it("号が未指定のとき、1号だけの支援体制の書類は決めない", () => {
    expect(effective(make("corporation", { firstSswThisYear: "yes", sswSupportEquivalent: "no", fullEntrust: "no" }, "特定技能"), cv)).toBe("check");
  });
});
