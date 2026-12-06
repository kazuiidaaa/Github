import { CONDITION_KEYS } from "@/lib/formDetails";
import { describe, expect, it } from "vitest";
import { EMPTY_FORM_DETAILS, type ConditionKey, type FormDetails } from "@/lib/formDetails";
import { evaluate } from "@/lib/requirements/evaluate";
import ASKS from "@/lib/requirements/asks.json";
import { askOf } from "@/lib/requirements/conditions";
import { tailorTokuteiginouRuleSet } from "@/lib/requirements/tokuteiginouRules";
import { SSW_SECTORS } from "@/lib/requirements/tokuteiginouSectors";
import { RULE_SETS } from "@/lib/requirements/rules";
import { EMPTY_APPLICANT, EMPTY_EMPLOYMENT, type CaseRecord, type EmploymentInfo, type OrgCategory, type RequirementState } from "@/lib/types";

type Answers = Partial<Record<ConditionKey, "yes" | "no">>;

function make(
  procedureType: string,
  status: string,
  over: { category?: OrgCategory; conditions?: Answers; formDetails?: Partial<FormDetails>; employment?: Partial<EmploymentInfo>; states?: Record<string, RequirementState> } = {},
): CaseRecord {
  return {
    id: "c1", caseName: "試験", procedureType, currentStatus: status, targetStatus: status, memo: "",
    workflowStatus: "preparing", createdAt: "", updatedAt: "", applicant: { ...EMPTY_APPLICANT },
    employment: { ...EMPTY_EMPLOYMENT, category: over.category ?? "", ...over.employment },
    formDetails: { ...EMPTY_FORM_DETAILS, ...over.formDetails, conditions: over.conditions ?? {} },
    requirementStates: over.states ?? {}, customRequirements: [], acceptedDate: "", plannedApplicationDate: "", checkMemo: "", checks: [], documents: [],
  } as CaseRecord;
}

const item = (c: CaseRecord, id: string) => evaluate(c).items.find((i) => i.rule.id === id);
const effective = (c: CaseRecord, id: string) => item(c, id)?.effective;

// 台帳は規則 ID で引くため、実際の規則を取り出して確かめる。注記の確認は、どの文の規則を見ているかを固定する
const real = (setId: string, id: string, note?: RegExp) => {
  const r = RULE_SETS.find((s) => s.id === setId)?.rules.find((x) => x.id === id);
  if (!r) throw new Error(`${setId}:${id} がない`);
  if (note) expect(r.note, id).toMatch(note);
  return r;
};

describe("経営・管理の更新：登記事項証明書は、法人で行う場合だけ", () => {
  const keiei = (over: Parameters<typeof make>[2] = {}) => make("renewal", "経営・管理", { category: "3", ...over });

  it("未回答は要確認、法人なら必要、個人事業なら不要", () => {
    expect(effective(keiei(), "registry_certificate")).toBe("check");
    expect(effective(keiei({ conditions: { corporation: "yes" } }), "registry_certificate")).toBe("required");
    expect(effective(keiei({ conditions: { corporation: "no" } }), "registry_certificate")).toBe("not_required");
  });

  it("会社の名前に法人の種類があれば、未回答でも法人として必要にする。回答があれば回答を使う", () => {
    const c = keiei({ employment: { companyName: "株式会社テスト" } });
    expect(effective(c, "registry_certificate")).toBe("required");
    expect(item(c, "registry_certificate")?.reasonCode).toMatchObject({ kind: "answered", answer: "yes", from: "companyName" });
    expect(effective(keiei({ employment: { companyName: "株式会社テスト" }, conditions: { corporation: "no" } }), "registry_certificate")).toBe("not_required");
    // 法人の種類が名前から分からないときは、決めない
    expect(effective(keiei({ employment: { companyName: "Test Inc." } }), "registry_certificate")).toBe("check");
  });

  it("行政書士の上書きは、回答より優先する", () => {
    const c = keiei({ conditions: { corporation: "no" }, states: { registry_certificate: { status: "not_received", override: "required" } } });
    expect(effective(c, "registry_certificate")).toBe("required");
    expect(item(c, "registry_certificate")?.result).toBe("not_required");
  });
});

describe("技術・人文知識・国際業務の更新：派遣・転職後初回", () => {
  const gijinkoku = (conditions: Answers) => make("renewal", "技術・人文知識・国際業務", { category: "4", conditions });

  it("派遣で働くかで、派遣先の資料が分かれる", () => {
    expect(effective(gijinkoku({}), "dispatch_documents")).toBe("check");
    expect(effective(gijinkoku({ dispatched: "yes" }), "dispatch_documents")).toBe("required");
    expect(effective(gijinkoku({ dispatched: "no" }), "dispatch_documents")).toBe("not_required");
  });

  it("転職後初回でなければ不要。転職後初回でも、ほかの条件が残る書類は要確認のまま", () => {
    expect(effective(gijinkoku({}), "registry_certificate")).toBe("check");
    expect(effective(gijinkoku({ jobChangeFirstRenewal: "no" }), "withholding_tax_receipts")).toBe("not_required");
    const yes = gijinkoku({ jobChangeFirstRenewal: "yes" });
    expect(effective(yes, "registry_certificate")).toBe("required");
    // 「カテゴリー3は源泉徴収の資料が不要」が残るため、要確認のまま
    expect(effective(yes, "withholding_tax_receipts")).toBe("check");
    expect(item(yes, "withholding_tax_receipts")?.reasonCode).toMatchObject({ kind: "answered", partial: true });
  });
});

describe("本人以外の提出：取次者の氏名があれば当てはまる", () => {
  it("取次者の氏名から必要にし、回答で上書きできる", () => {
    const status = "技術・人文知識・国際業務";
    expect(effective(make("acquisition", status, { formDetails: { agentName: "取次 太郎" } }), "agent_identity_document")).toBe("required");
    expect(effective(make("acquisition", status, { formDetails: { agentName: "取次 太郎" }, conditions: { proxy: "no" } }), "agent_identity_document")).toBe("not_required");
    expect(effective(make("acquisition", status), "agent_identity_document")).toBe("check");
  });
});

describe("永住（定住者の方）：国民健康保険の加入", () => {
  const eijuu = (conditions: Answers) => make("permanent", "定住者", { conditions });

  it("現在加入していれば被保険者証が必要で、期間中の加入もあるとみなす。加入していた期間が無ければ納付証明書は不要", () => {
    expect(evaluate(eijuu({})).ruleSet?.id).toBe("eijuu_teijusha");
    expect(effective(eijuu({}), "eijuu_nhi_payment_certificate")).toBe("check");
    expect(effective(eijuu({ nhiNow: "yes" }), "eijuu_national_health_insurance_card")).toBe("required");
    expect(effective(eijuu({ nhiNow: "yes" }), "eijuu_nhi_payment_certificate")).toBe("required");
    expect(item(eijuu({ nhiNow: "yes" }), "eijuu_nhi_receipt")?.reasonCode).toMatchObject({ from: "nhiNow" });
    expect(effective(eijuu({ nhiNow: "no", nhiPast: "no" }), "eijuu_nhi_payment_certificate")).toBe("not_required");
    expect(effective(eijuu({ nhiNow: "no" }), "eijuu_nhi_payment_certificate")).toBe("check");
  });
});

describe("質問に結ぶ書類（注記の文言から）", () => {
  it("特定技能の国民健康保険・国民年金は、加入していて省略を選ばなければ必要", () => {
    const rule = RULE_SETS.flatMap((r) => r.rules).find((r) => r.id === "ssw_pension_record");
    expect(rule && askOf(rule)).toMatchObject({
      partial: false,
      all: [{ key: "pensionNow", is: "yes" }, { key: "sswFiledPensionRecord", is: "no" }, { key: "sswPensionByReceipts", is: "no" }],
    });
  });

  it("留学の滞在費の送金証明書は、区切り行と備考の両方の条件を尋ねる", () => {
    const rule = RULE_SETS.flatMap((r) => r.rules).find((r) => r.id === "ryugaku_remit");
    expect(rule && askOf(rule)).toMatchObject({ key: "payerOther", partial: false, all: [{ key: "payerOther", is: "yes" }, { key: "guidedOnWork", is: "yes" }] });
  });

  it("範囲の条件を持つ書類は、質問に結ぶか、原文で意味を確かめられないため結ばない一覧にある", () => {
    // 原文で意味・範囲を確かめられない、又は書類の要否ではなく出し方の違いのため、要確認のまま残すもの
    const notAutomated = new Set([
      "resignation_certificate", // 「転職した場合」の期間（いつの転職か）が原文に無い
      "resident_tax_certificates", // 同上
      "profit_loss_statement", // 自ら経営する活動の条件（転職の項に記載があるだけ）
      "activity_proof_document", // 常勤から非常勤になった場合（転職の質問とは別の条件）
      "language_ability", // 業務内容の条件（転職そのものではない）
      "eijuu_health_insurance_card_child", // 健康保険（国民健康保険ではない）
      "eijuu_health_insurance_card_spouse",
      "bunka_expense_capacity", // 支弁者ごとに出す資料が違うだけで、書類は必要
      "eijuu_pension_record_child", // 書類は必要。国民年金の文は追加の画面の案内
      "eijuu_pension_record_spouse",
      "business_description", // 経営・管理：書類は必要。法人の登記前は登記事項証明書に代えて定款等を出すだけ（#548 の注記）
    ]);
    const scope = /国民健康保険に加入|国民健康保険の被保険者|国民年金の被保険者|派遣契約|派遣形態|転職|法人において|本人以外|滞在費を/;
    const missing = RULE_SETS.flatMap((s) => s.rules)
      .filter((r) => r.level !== "optional" && scope.test(r.note ?? "") && !askOf(r) && !notAutomated.has(r.id))
      .map((r) => r.id);
    expect(missing).toEqual([]);
  });
});

describe("台帳で結ぶ条件", () => {
  it("条件がほかに残るもの、複数の人の分をまとめて尋ねるものは partial", () => {
    expect(askOf(real("ryugaku_acquisition", "ryugaku_lastSchool_2", /^高校に入学する場合$/))).toEqual({ key: "highSchool", partial: false });
    expect(askOf(real("tokuteiginou_change", "ssw_skill_transfer", /技能実習/))).toEqual({ key: "formerTrainee", partial: true });
    expect(askOf(real("teijusha_coe", "teijusha_marriage_notification", /届出している場合のみ/))).toEqual({ key: "notifiedMarriage", partial: true });
    expect(askOf(real("gijinkoku_change", "dispatch_contract_documents", /^派遣形態で就労する場合のみ。/))?.key).toBe("dispatched");
  });

  it("不要になる条件の文や、名前が違う書類には結ばない", () => {
    expect(askOf(real("ryugaku_acquisition", "ryugaku_checklist_5", /提出は不要/))).toBeUndefined();
    const rules = RULE_SETS.flatMap((s) => s.rules);
    for (const r of rules.filter((x) => x.name.startsWith("養子縁組届出受理証明書"))) expect(askOf(r)?.key ?? "", r.id).not.toMatch(/^notified/);
    for (const r of rules.filter((x) => askOf(x)?.key === "contribution")) expect(r.name, r.id).toMatch(/我が国への貢献|高度専門職ポイント|ポイント/);
  });

  it("台帳の鍵は実在の規則を指し、値は定義済みの質問だけ", () => {
    const sets = [...RULE_SETS, ...RULE_SETS.flatMap((s) => SSW_SECTORS.map((sswSector) => tailorTokuteiginouRuleSet(s, { sswSector })))];
    const known = new Set(sets.flatMap((s) => s.rules.flatMap((r) => [r.id, `${s.id}:${r.id}`])));
    for (const [key, spec] of Object.entries(ASKS)) {
      expect(known, key).toContain(key);
      for (const q of spec.replace(/\?$/, "").split("&").filter(Boolean)) expect(CONDITION_KEYS, key).toContain(q.replace(/^!/, ""));
    }
  });
});

describe("画面：当てはまるかの確認", () => {
  it("この案件の書類が尋ねる質問だけを出し、入力から決めたときは理由を添える", async () => {
    const { renderToStaticMarkup } = await import("react-dom/server");
    const { createElement } = await import("react");
    const { RequirementsPanel } = await import("@/components/RequirementsPanel");
    const record = make("renewal", "経営・管理", { category: "3", employment: { companyName: "株式会社テスト" } });
    const html = renderToStaticMarkup(createElement(RequirementsPanel, { record, onGoEmployment: () => {}, onGoDocuments: () => {} }));
    expect(html).toContain("事業を法人において行う場合（個人事業は当てはまらない）");
    expect(html).toContain("会社の名前から");
    expect(html).not.toContain("派遣契約に基づいて就労する（被派遣者である）場合");
  });
});

describe("永住の住民税・社会保険（事業主）", () => {
  const rules = RULE_SETS.filter((s) => s.id.startsWith("eijuu_")).flatMap((s) => s.rules);

  it("対象期間が違えば、別の質問になる", () => {
    const keys = new Set(rules.map((r) => askOf(r)?.key).filter((k) => /^(taxNotWithheld|socialEmployer)/.test(k ?? "")));
    expect([...keys].sort()).toEqual(["socialEmployer1y", "socialEmployer2y", "taxNotWithheld1y", "taxNotWithheld3y", "taxNotWithheld5y"]);
  });

  it("対象期間ごとの質問に結ぶ。事業主の2書類は、出す方を尋ねて片方だけ必要", () => {
    const target = rules.filter((r) => /eijuu_(resident_tax_timely|social_insurance_(receipt|certificate))/.test(r.id));
    expect(target.length).toBeGreaterThan(0);
    for (const r of target) {
      const employer = r.id.includes("social_insurance");
      // 高度人材（点数で期間が違う）は、長い方で尋ねるため partial
      expect(askOf(r)?.partial, r.id).toBe(r.name.includes("80点以上"));
      if (employer) {
        expect(r.note, r.id).toMatch(/いずれか/);
        expect(askOf(r)?.all?.[1], r.id).toEqual({ key: "socialByCertificate", is: r.id.includes("certificate") ? "yes" : "no" });
      }
      expect(CONDITION_KEYS, r.id).toContain(askOf(r)?.key);
    }
  });
});

describe("原文の見出し・注記から足した質問", () => {
  it("条件でない案内文だけが残るときは「当てはまる」で必要にできる", () => {
    expect(askOf(real("tokuteiginou1_renewal", "ssw_previous_obligations", /なども必要/))).toEqual({ key: "pledgedBefore", partial: false });
    expect(askOf(real("tokuteiginou_renewal", "ssw_task_pledge", /^特定技能2号の場合のみ。申請人の署名/))).toEqual({ key: "sswGrade2", partial: false });
    expect(askOf(real("ryugaku_acquisition", "ryugaku_denial", /不許可処分を受けたことがある場合$/))).toEqual({ key: "deniedBefore", partial: false });
  });

  it("条件がほかに残る文は partial のまま", () => {
    expect(askOf(real("tokuteiginou_change", "ssw_skill_transfer", /^特定技能2号の場合のみ。過去に技能実習/))?.partial).toBe(true);
    expect(askOf(real("tokuteiginou1_change", "ssw_org_listed", /同一年度内に特定技能外国人を既に受け入れている機関は提出不要/))).toEqual({ key: "firstSswThisYear", partial: true });
    expect(askOf(real("ryugaku_acquisition", "ryugaku_parentConsent", /^本国法において/))).toMatchObject({ partial: false, all: [{ key: "minorUnderHomeLaw", is: "yes" }, { key: "exchangePlan", is: "no" }] });
  });

  it("職種の書類は、自分の職種の質問にだけ結ぶ", () => {
    const rules = RULE_SETS.flatMap((s) => s.rules);
    const keys = new Set(rules.map((r) => askOf(r)?.key));
    for (const k of ["careerCook", "careerThaiCook", "careerSpecialSkill", "careerPilot", "careerSportsInstructor", "careerSommelier"]) expect(keys).toContain(k);
    expect(askOf(rules.find((r) => r.name.startsWith("タイ料理人の職歴"))!)?.key).toBe("careerThaiCook");
  });
});

describe("注記に条件が2つある書類", () => {
  it("両方を尋ねる。「策定していない」は「当てはまらない」の答えで満たす", () => {
    expect(askOf(real("ryugaku_acquisition", "ryugaku_deposit_3", /策定していない場合$/))).toMatchObject({
      partial: false,
      all: [{ key: "highSchool", is: "yes" }, { key: "exchangePlan", is: "no" }],
    });
  });
});

describe("健康保険の被保険者証", () => {
  it("現在の健康保険の加入を尋ねる。国民健康保険の質問とは別", () => {
    expect(askOf(real("eijuu_teijusha", "eijuu_health_insurance_card", /健康保険に加入している/))).toMatchObject({ key: "healthInsuranceNow", partial: false });
    expect(askOf(real("eijuu_teijusha", "eijuu_national_health_insurance_card", /国民健康保険に加入している/))).toMatchObject({ key: "nhiNow" });
  });
});

describe("注記の文言どおりに結んだ条件", () => {
  it("条件が足されている注記には結ばない", () => {
    expect(askOf(real("acquisition_by_cause", "passport_reason_statement", /^旅券を提示できない場合のみ$/))).toMatchObject({ key: "noPassport", partial: false });
    expect(askOf(real("iryo_renewal", "medical_license_other", /チェックシートで○/))?.all).toBeUndefined();
    expect(askOf(real("ryugaku_renewal", "ryugaku_homeIncome", /^滞在費を本人支弁とする場合。/))).toMatchObject({ partial: false, all: [{ key: "payerSelf", is: "yes" }, { key: "guidedOnWork", is: "yes" }] });
  });
});

describe("答えれば要否が決まるように足した質問", () => {
  const all = RULE_SETS.flatMap((s) => s.rules);
  const needs = (id: string) => askOf(all.find((r) => r.id === id)!);
  const keys = (id: string) => needs(id)?.all?.map((n) => `${n.key}=${n.is}`);

  it("特定技能の省略可の書類は、省略を選ばなければ必要", () => {
    expect(keys("ssw_wage_rules")).toEqual(["wageRules=yes", "sswOmitAccepted=no"]);
    expect(keys("ssw_resident_tax_payment")).toEqual(["sswFiledTaxPayment=no"]);
  });

  it("届出は誰のものかで別の質問にし、アルバイトの期間は書類の名前で分ける", () => {
    expect(needs("teijusha_marriage_notification_grandparents")).toMatchObject({ key: "notifiedMarriageAncestors", partial: false });
    expect(needs("teijusha_birth_notification_applicant")).toMatchObject({ key: "notifiedBirthSelf", partial: false });
    expect(keys("ryugaku_selfTax")).toContain("partTimeOverYear=yes");
    expect(keys("ryugaku_selfPayslip")).toContain("partTimeOverYear=no");
  });
});

describe("高度専門職の J-Skip", () => {
  it("ポイント計算表は「当てはまらない」で必要のまま、代わりの資料は「当てはまる」で必要。取得も同じ", () => {
    const of = (set: string, id: string) => askOf(RULE_SETS.find((s) => s.id === set)!.rules.find((r) => r.id === id)!);
    expect(of("hsp_coe", "hsp_point_table")?.all).toEqual([{ key: "hspJskip", is: "no" }]);
    expect(of("hsp_renewal", "hsp_jskip_materials")).toMatchObject({ key: "hspJskip", partial: false });
    expect(of("hsp_acquisition", "hsp_point_table")?.all).toEqual([{ key: "hspJskip", is: "no" }]);
  });
});
