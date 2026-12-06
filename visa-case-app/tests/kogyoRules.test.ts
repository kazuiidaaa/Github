import { describe, expect, it } from "vitest";
import { EMPTY_FORM_DETAILS, type FormDetails } from "@/lib/formDetails";
import { evaluate } from "@/lib/requirements/evaluate";
import { EMPTY_APPLICANT, EMPTY_EMPLOYMENT, type CaseRecord } from "@/lib/types";

function levels(kogyoType: FormDetails["kogyoType"]) {
  const c = {
    id: "c1", caseName: "試験", procedureType: "coe", currentStatus: "興行", targetStatus: "興行", memo: "",
    workflowStatus: "preparing", createdAt: "", updatedAt: "", applicant: { ...EMPTY_APPLICANT }, employment: { ...EMPTY_EMPLOYMENT },
    formDetails: { ...EMPTY_FORM_DETAILS, kogyoType },
    requirementStates: {}, customRequirements: [], acceptedDate: "", plannedApplicationDate: "", checkMemo: "", checks: [], documents: [],
  } as CaseRecord;
  return Object.fromEntries(evaluate(c).items.map((i) => [i.rule.id, i.effective]));
}

describe("興行の区分", () => {
  it("未選択なら、区分を選ぶ行だけを要確認で出す", () => {
    expect(levels("").kogyo_type_select).toBe("check");
    expect(levels("").kogyo_career).toBeUndefined();
  });

  it("表1の△はカテゴリー1だけ省略可。表5は経歴書ではなく実績の資料", () => {
    expect(levels("i1").kogyo_career).not.toBe("required");
    expect(levels("i2").kogyo_career).toBe("required");
    expect(levels("ha").kogyo_operator_overview).toBe("required");
    expect(levels("n3").kogyo_achievements).toBe("required");
    expect(levels("n3").kogyo_career).toBeUndefined();
    expect(levels("n3").kogyo_type_select).toBeUndefined();
  });
});
