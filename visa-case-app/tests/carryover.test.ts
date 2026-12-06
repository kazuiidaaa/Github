import { describe, expect, it } from "vitest";
import { buildDemoSeedCases } from "../lib/demoSeed";
import { buildClientGuide } from "../lib/documents/clientGuide";
import { carryOverStates, keptStates } from "../lib/requirements/carryover";
import { evaluate } from "../lib/requirements/evaluate";
import type { CaseRecord } from "../lib/types";

const base = (): CaseRecord => ({
  ...buildDemoSeedCases()[0],
  procedureType: "renewal",
  currentStatus: "技術・人文知識・国際業務",
  targetStatus: "",
  requirementStates: { application_form: { status: "received", note: "控えあり" } },
});
const toChange = (c: CaseRecord): CaseRecord => ({ ...c, procedureType: "change", targetStatus: "技術・人文知識・国際業務" });
const appForm = (c: CaseRecord) => evaluate(c).items.find((i) => i.rule.id === "application_form")!;

describe("手続を変えたときの書類の状態", () => {
  it("中身が違う書類には引き継がず、記録は残し、戻すと戻る", () => {
    const before = base();
    const changed = carryOverStates(before, toChange(before));
    expect(appForm(changed).state.status).toBe("not_received");
    expect(keptStates(changed.requirementStates).map((k) => k.state.note)).toEqual(["控えあり"]);

    const back = carryOverStates(changed, { ...changed, procedureType: "renewal", targetStatus: "" });
    expect(back.requirementStates).toEqual(before.requirementStates);
  });

  it("中身が変わらない変更では、そのまま", () => {
    const before = base();
    const after = { ...before, memo: "x" };
    expect(carryOverStates(before, after)).toBe(after);
  });
});

describe("ご案内書類の確認中の書類", () => {
  it("要確認は items と分け、名称と提出者だけを持つ", () => {
    // 要確認の書類がある入力を、規則から探す
    const found = buildDemoSeedCases()
      .flatMap((d) => [d, { ...d, employment: { ...d.employment, category: "3" as const } }])
      .find((d) => evaluate(d).toCheck.length > 0)!;
    const g = buildClientGuide(found);
    expect(g.checking!.length).toBeGreaterThan(0);
    for (const i of g.checking!) {
      expect(Object.keys(i)).toEqual(["id", "name", "party"]);
      expect(g.items.map((x) => x.id)).not.toContain(i.id);
    }
  });
});

describe("質問の意味が変わる変更", () => {
  const answered = (): CaseRecord => {
    const c = base();
    return { ...c, procedureType: "permanent", currentStatus: "高度専門職", requirementStates: {}, formDetails: { ...c.formDetails, conditions: { taxNotWithheld1y: "no", nhiPast: "no" } } };
  };

  it("在留資格を変えると回答を消す", () => {
    const before = answered();
    expect(carryOverStates(before, { ...before, currentStatus: "技能" }).formDetails.conditions).toEqual({});
    expect(carryOverStates(before, { ...before, memo: "x" }).formDetails.conditions).toEqual(before.formDetails.conditions);
  });

  it("高度人材は、1年の「いいえ」だけでは住民税の書類を不要にしない", () => {
    const doc = evaluate(answered()).items.find((i) => i.rule.id === "eijuu_resident_tax_timely")!;
    expect(doc.ask).toEqual({ key: "taxNotWithheld3y", partial: true });
    expect(doc.effective).toBe("check");
  });
});
