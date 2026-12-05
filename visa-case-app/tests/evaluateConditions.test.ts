import { describe, expect, it } from "vitest";
import { EMPTY_FORM_DETAILS, normalizeFormDetails } from "@/lib/formDetails";
import { evaluate } from "@/lib/requirements/evaluate";
import type { CaseRecord } from "@/lib/types";

const kenshu = (conditions: Record<string, "yes" | "no">) =>
  evaluate({
    procedureType: "coe",
    currentStatus: "",
    targetStatus: "研修",
    applicant: { confirmationStatus: "unconfirmed" },
    employment: { category: "" },
    formDetails: { ...EMPTY_FORM_DETAILS, conditions },
    requirementStates: {},
  } as unknown as CaseRecord);

const result = (e: ReturnType<typeof kenshu>, id: string) => e.items.find((i) => i.rule.id === id)?.effective;

describe("当てはまるかの回答で、書類の要否が分かれる", () => {
  it("未回答は check のまま、「はい」で必要（不足に数える）、「いいえ」で不要", () => {
    expect(result(kenshu({}), "broker_overview")).toBe("check");
    const yes = kenshu({ broker: "yes" });
    expect(result(yes, "broker_overview")).toBe("required");
    expect(yes.missing.map((i) => i.rule.id)).toContain("broker_overview");
    expect(result(yes, "abroad_relation")).toBe("check");
    expect(result(kenshu({ broker: "no" }), "broker_overview")).toBe("not_required");
  });

  it("保存値は、知らないキーと値を捨てる", () => {
    expect(normalizeFormDetails({ conditions: { broker: "yes", myanmar: "x", other: "no" } }).conditions).toEqual({ broker: "yes" });
    expect(normalizeFormDetails({}).conditions).toEqual({});
  });
});
