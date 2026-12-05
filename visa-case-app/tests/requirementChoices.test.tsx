import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CategoryGuide } from "../components/CategoryGuide";
import { RequirementsPanel } from "../components/RequirementsPanel";
import { EMPTY_FORM_DETAILS } from "../lib/formDetails";
import { categoryCriteria, categorySpecificRules } from "../lib/requirements/categoryCriteria";
import data from "../lib/requirements/choices.json";
import { choiceOf, selectedOptions, withSelection } from "../lib/requirements/choices";
import { GIJINKOKU_CHANGE, GIJINKOKU_COE, RULE_SETS } from "../lib/requirements/rules";
import { EMPTY_APPLICANT, EMPTY_EMPLOYMENT, type CaseRecord } from "../lib/types";

describe("必要書類の選択肢（choices.json）", () => {
  it("どのキーも、実在する規則集合と規則を指す", () => {
    for (const c of data) for (const s of c.sets) expect(RULE_SETS.find((r) => r.id === s)?.rules.some((r) => r.id === c.ruleId), `${s}/${c.ruleId}`).toBe(true);
  });

  it("「いずれか」を含む規則は、すべて分類の一覧（docs/requirement-choices.md）にある", () => {
    const doc = readFileSync(path.join(__dirname, "../docs/requirement-choices.md"), "utf8");
    for (const rs of RULE_SETS)
      for (const r of rs.rules) if (/いずれか/.test(r.name + (r.note ?? ""))) expect(doc, `${rs.id}/${r.id}`).toContain(`| ${rs.id} | ${r.id} |`);
  });

  it("技人国の源泉徴収の資料は、原文の「次のいずれかの資料」どおり2つから1つ", () => {
    const c = choiceOf("gijinkoku_coe", "withholding_tax_receipts");
    expect(c?.mode).toBe("one");
    expect(c?.options.map((o) => o.id)).toEqual(["tax_receipts", "special_approval"]);
  });

  it("経営・管理の事務所用施設は、原文に数が無いため未確認", () => {
    expect(choiceOf("keiei_kanri_coe", "office_facility_documents")?.mode).toBe("unknown");
  });

  it("選んだ内容は requirementStates の別の行に持ち、規則の行は変えない", () => {
    const before = { photo: { status: "received" as const } };
    const s1 = withSelection(before, "career_documents", ["graduation"]);
    expect(selectedOptions(s1, "career_documents")).toEqual(["graduation"]);
    expect(s1.photo).toEqual({ status: "received" });
    const s2 = withSelection(s1, "career_documents", ["employment_record"]);
    expect(selectedOptions(s2, "career_documents")).toEqual(["employment_record"]);
    expect(selectedOptions(withSelection(s2, "career_documents", []), "career_documents")).toEqual([]);
  });
});

function make(category: CaseRecord["employment"]["category"]): CaseRecord {
  return {
    id: "c1", caseName: "試験", procedureType: "coe", currentStatus: "", targetStatus: "技術・人文知識・国際業務", memo: "", workflowStatus: "preparing",
    createdAt: "", updatedAt: "", applicant: { ...EMPTY_APPLICANT }, employment: { ...EMPTY_EMPLOYMENT, category }, formDetails: { ...EMPTY_FORM_DETAILS },
    requirementStates: withSelection({}, "withholding_tax_receipts", ["special_approval"]), customRequirements: [],
    acceptedDate: "", plannedApplicationDate: "", checkMemo: "", checks: [], documents: [],
  };
}

describe("必要書類の画面", () => {
  it("1つを選ぶものはラジオで、見出しに必要数を書き、選んだものに印が付く", () => {
    const html = renderToStaticMarkup(<RequirementsPanel record={make("4")} onGoEmployment={() => {}} onGoDocuments={() => {}} />);
    expect(html).toContain("次のうち1つを提出（1つだけ選ぶ）");
    expect(html).toMatch(/<input type="radio"[^>]*checked=""/);
    expect(html).toContain("注記の全文");
  });
});

describe("所属機関のカテゴリーの基準", () => {
  it("技人国の変更は、カテゴリー2に「留学」からの変更の区分を含む。経営・管理はオンライン申出の行が無い", () => {
    expect(categoryCriteria(GIJINKOKU_CHANGE)?.["2"]).toHaveLength(3);
    expect(categoryCriteria(GIJINKOKU_COE)?.["2"]).toHaveLength(2);
    expect(categoryCriteria(RULE_SETS.find((r) => r.id === "keiei_kanri_coe")!)?.["2"]).toHaveLength(1);
    expect(categoryCriteria(RULE_SETS.find((r) => r.id === "kyoju_renewal") ?? null)).toBeNull();
  });

  it("カテゴリーで加わる書類は、規則の割り当てから求める（カテゴリー4に源泉徴収の資料）", () => {
    expect(categorySpecificRules(GIJINKOKU_COE, "4").map((r) => r.id)).toContain("withholding_tax_receipts");
    expect(categorySpecificRules(GIJINKOKU_COE, "1").map((r) => r.id)).not.toContain("withholding_tax_receipts");
    const html = renderToStaticMarkup(<CategoryGuide ruleSet={GIJINKOKU_COE} value="2" />);
    expect(html).toContain("1,000万円以上");
  });
});
