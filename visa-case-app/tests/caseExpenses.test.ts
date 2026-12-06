import { describe, expect, it } from "vitest";
import { expenseTotals, normalizeExpenses, yenOf } from "../lib/caseExpenses";
import { EMPTY_FORM_DETAILS, normalizeFormDetails } from "../lib/formDetails";
import { officialFormInputOf } from "../lib/documents/officialForms";
import type { CaseRecord } from "../lib/types";

const item = { id: "a", name: "写真代", bringer: "applicant", payer: "office", estimate: "1,000", actual: "", status: "unpaid" } as const;

describe("案件の費用", () => {
  it("保存した form_details から読み戻せ、古い案件・不正な値は空・未定になる", () => {
    const back = normalizeFormDetails(JSON.parse(JSON.stringify({ ...EMPTY_FORM_DETAILS, expenses: [item], expenseBudget: "5000" })));
    expect(back.expenses).toEqual([item]);
    expect(back.expenseBudget).toBe("5000");
    expect(normalizeFormDetails({}).expenses).toEqual([]);
    expect(normalizeExpenses([{ id: "b", payer: "boss", estimate: 3 }, null, { name: "no id" }])).toEqual([
      { id: "b", name: "", bringer: "", payer: "", estimate: "", actual: "", status: "" },
    ]);
  });

  it("金額は数字だけ受け付け、事務所負担は実費を優先して合計する", () => {
    expect(yenOf("１，２００円")).toBe(1200);
    expect(yenOf("abc")).toBeNull();
    const t = expenseTotals(
      [item, { ...item, id: "b", estimate: "4000", actual: "3500" }, { ...item, id: "c", payer: "", estimate: "900" }],
      "5000",
    );
    expect(t).toEqual({ estimate: 5900, actual: 3500, office: 4500, remaining: 500 });
    expect(expenseTotals([], "").remaining).toBeNull();
  });

  it("公式様式・生成文書の入力の写しに、費用と予算を含めない", () => {
    const c = { applicant: {}, employment: {}, currentStatus: "", targetStatus: "", formDetails: { ...EMPTY_FORM_DETAILS, expenses: [item], expenseBudget: "5000" } } as unknown as CaseRecord;
    const input = officialFormInputOf(c);
    expect(input.formDetails.expenses).toEqual([]);
    expect(input.formDetails.expenseBudget).toBe("");
  });
});
