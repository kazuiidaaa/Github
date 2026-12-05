import { describe, expect, it } from "vitest";
import { applyCaseEdit, draftFromRecord, isDraftDirty } from "@/lib/caseEditDraft";
import { EMPTY_FORM_DETAILS, normalizeFormDetails, type FormDetails } from "@/lib/formDetails";
import { evaluate } from "@/lib/requirements/evaluate";
import { SSW_SECTORS } from "@/lib/requirements/tokuteiginouSectors";
import { baseResidenceStatus, EMPTY_APPLICANT, EMPTY_EMPLOYMENT, type CaseRecord } from "@/lib/types";

function makeCase(status: string, details: Partial<FormDetails> = {}, procedureType: CaseRecord["procedureType"] = "coe"): CaseRecord {
  return {
    id: "c1", caseName: "試験", procedureType, currentStatus: procedureType === "renewal" ? status : "", targetStatus: procedureType === "renewal" ? "" : status, memo: "",
    workflowStatus: "preparing", createdAt: "", updatedAt: "", applicant: { ...EMPTY_APPLICANT }, employment: { ...EMPTY_EMPLOYMENT },
    formDetails: { ...EMPTY_FORM_DETAILS, ...details }, requirementStates: {}, customRequirements: [], acceptedDate: "", plannedApplicationDate: "",
    checkMemo: "", checks: [], documents: [],
  };
}
const ids = (c: CaseRecord) => evaluate(c).items.map((i) => i.rule.id);
const level = (c: CaseRecord, id: string) => evaluate(c).items.find((i) => i.rule.id === id)?.rule.level;

describe("特定技能の入力", () => {
  it("号つきの値は、基本の在留資格が特定技能になる", () => {
    expect(baseResidenceStatus("特定技能（1号）")).toBe("特定技能");
    expect(baseResidenceStatus("特定技能（2号）")).toBe("特定技能");
  });

  it("所属機関の区分で、第2表の書類を絞る", () => {
    const none = makeCase("特定技能（1号）");
    expect(ids(none)).toEqual(expect.arrayContaining(["ssw_org_listed", "ssw_org_registry", "ssw_org_owner_residence"]));
    expect(level(none, "ssw_org_registry")).toBe("check");
    const corp = makeCase("特定技能（1号）", { sswOrgType: "corporation" });
    expect(ids(corp)).not.toContain("ssw_org_listed");
    expect(ids(corp)).not.toContain("ssw_org_owner_residence");
    expect(level(corp, "ssw_org_registry")).toBe("required");
    const sole = makeCase("特定技能（2号）", { sswOrgType: "soleProprietor" });
    expect(ids(sole)).not.toContain("ssw_org_registry");
    expect(level(sole, "ssw_org_labor_insurance")).toBe("check");
    const record = makeCase("特定技能（1号）", { sswOrgType: "trackRecord" });
    expect(ids(record).filter((x) => x.startsWith("ssw_org_"))).toHaveLength(6);
  });

  it("第2表の書類は、いずれかの区分に必ず含まれる", () => {
    const org = (c: CaseRecord) => ids(c).filter((x) => x.startsWith("ssw_org_"));
    const union = new Set((["trackRecord", "corporation", "soleProprietor"] as const).flatMap((sswOrgType) => org(makeCase("特定技能（1号）", { sswOrgType }))));
    expect([...union].sort()).toEqual(org(makeCase("特定技能（1号）")).sort());
  });

  it("分野を選ぶと、第3表の1行が分野の書類に置き換わる", () => {
    for (const procedure of ["coe", "change", "renewal"] as const) {
      for (const sswSector of SSW_SECTORS) {
        const c = makeCase("特定技能（1号）", { sswSector }, procedure);
        const list = ids(c);
        expect(list, `${procedure} ${sswSector}`).not.toContain("ssw_sector_table3");
        expect(list.some((x) => x.startsWith(`ssw_t3_${sswSector}_`))).toBe(true);
        expect(new Set(list).size).toBe(list.length);
      }
    }
    // 2号にない分野（介護）は、確認の1行のまま
    expect(ids(makeCase("特定技能（2号）", { sswSector: "nursingCare" }))).toContain("ssw_sector_table3");
  });

  it("特定技能でない案件は、保存済みの値があっても変わらない", () => {
    const status = "技術・人文知識・国際業務";
    expect(ids(makeCase(status, { sswOrgType: "corporation", sswSector: "construction" }))).toEqual(ids(makeCase(status)));
  });

  it("保存値の読み込みと、/m の編集で、区分と分野を保つ", () => {
    expect(normalizeFormDetails({ sswOrgType: "x", sswSector: "y" })).toMatchObject({ sswOrgType: "", sswSector: "" });
    expect(normalizeFormDetails({ sswOrgType: "corporation", sswSector: "fishery" })).toMatchObject({ sswOrgType: "corporation", sswSector: "fishery" });
    const c = makeCase("特定技能（1号）", { phone: "000" });
    const initial = draftFromRecord(c);
    const draft = { ...initial, sswSector: "railway" as const };
    expect(isDraftDirty(initial, draft)).toBe(true);
    expect(applyCaseEdit(c, draft).formDetails).toMatchObject({ sswSector: "railway", phone: "000" });
  });
});
