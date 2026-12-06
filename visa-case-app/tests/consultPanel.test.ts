import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ConsultPanel } from "@/components/ConsultPanel";
import { EMPTY_FORM_DETAILS } from "@/lib/formDetails";
import { EMPTY_APPLICANT, EMPTY_EMPLOYMENT, type CaseRecord } from "@/lib/types";

const record = {
  id: "c1", caseName: "試験", procedureType: "renewal", currentStatus: "経営・管理", targetStatus: "経営・管理", memo: "",
  workflowStatus: "preparing", createdAt: "", updatedAt: "", applicant: { ...EMPTY_APPLICANT },
  employment: { ...EMPTY_EMPLOYMENT, category: "3" }, formDetails: { ...EMPTY_FORM_DETAILS, conditions: {} },
  requirementStates: {}, customRequirements: [{ id: "own", name: "追加の資料", party: "applicant", isRequired: true, status: "not_received" }],
  acceptedDate: "", plannedApplicationDate: "", checkMemo: "", checks: [], documents: [],
} as CaseRecord;

const show = (initialId: string) => renderToStaticMarkup(createElement(ConsultPanel, { record, initialId }));

describe("相談画面", () => {
  it("規則の書類は、判定・未回答の質問・出典を出す", () => {
    const html = show("registry_certificate");
    expect(html).toContain("要確認");
    expect(html).toContain("確認すること：");
    expect(html).toContain("法務局");
    expect(html).toContain("原文と照合した日：");
  });

  it("データに無いことは「分かりません」と出す", () => {
    expect(show("own").match(/分かりません/g)?.length).toBeGreaterThanOrEqual(3);
  });
});
