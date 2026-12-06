import { CONDITION_KEYS } from "@/lib/formDetails";
import { describe, expect, it } from "vitest";
import { EMPTY_FORM_DETAILS, type ConditionKey, type FormDetails } from "@/lib/formDetails";
import { evaluate } from "@/lib/requirements/evaluate";
import { askOf } from "@/lib/requirements/conditions";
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

describe("注記の文言から結ぶ条件", () => {
  const ask = (note: string, name = "書類") => askOf({ id: "x", name, party: "applicant", categories: [], level: "check", note });

  it("条件がほかに残るもの、複数の人の分をまとめて尋ねるものは partial", () => {
    expect(ask("高校に入学する場合")).toEqual({ key: "highSchool", partial: false });
    expect(ask("高校に入学する場合であって、学生交換計画を策定していない場合")).toEqual({ key: "highSchool", partial: true });
    expect(ask("日本の役所に届出している場合のみ提出する", "婚姻届出受理証明書")).toEqual({ key: "notifiedMarriage", partial: true });
    expect(ask("派遣で就労する場合のみ。派遣先の資料の説明")?.key).toBe("dispatched");
  });

  it("不要になる条件の文や、名前が違う書類には結ばない", () => {
    expect(ask("高校に入学する場合は「各種確認書」の提出は不要")).toBeUndefined();
    expect(ask("日本の役所に届出している場合のみ提出する", "養子縁組届出受理証明書")).toBeUndefined();
    expect(ask("ある場合のみ", "その他の資料")).toBeUndefined();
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
  const ask = (note: string) => askOf({ id: "x", name: "書類", party: "applicant", categories: [], level: "check", note });

  it("条件でない案内文だけが残るときは「当てはまる」で必要にできる", () => {
    expect(ask("前回の申請時に公的義務の履行を誓約した場合は必要。前回提出すべきだった納税証明書や通知書の写しなども必要")).toEqual({ key: "pledgedBefore", partial: false });
    expect(ask("特定技能2号の場合のみ。申請人の署名と、申請人が十分に理解できる言語での記載が必要")).toEqual({ key: "sswGrade2", partial: false });
    expect(ask("在留資格認定証明書交付申請の不交付処分、在留期間更新許可申請又は在留資格変更許可申請の不許可処分を受けたことがある場合")).toEqual({ key: "deniedBefore", partial: false });
  });

  it("条件がほかに残る文は partial のまま", () => {
    expect(ask("特定技能2号の場合のみ。過去に技能実習の活動に従事していた場合は必要")?.partial).toBe(true);
    expect(ask("同一年度内に特定技能外国人を既に受け入れている機関は提出不要")).toEqual({ key: "firstSswThisYear", partial: true });
    expect(ask("本国法において申請人が未成年である場合。ただし、学生交換計画を策定している場合は不要。")).toMatchObject({ partial: false, all: [{ key: "minorUnderHomeLaw", is: "yes" }, { key: "exchangePlan", is: "no" }] });
  });

  it("職種の書類は、自分の職種の質問にだけ結ぶ", () => {
    const rules = RULE_SETS.flatMap((s) => s.rules);
    const keys = new Set(rules.map((r) => askOf(r)?.key));
    for (const k of ["careerCook", "careerThaiCook", "careerSpecialSkill", "careerPilot", "careerSportsInstructor", "careerSommelier"]) expect(keys).toContain(k);
    expect(askOf(rules.find((r) => r.name.startsWith("タイ料理人の職歴"))!)?.key).toBe("careerThaiCook");
  });
});

describe("注記に条件が2つある書類", () => {
  const rule = (note: string) => ({ id: "x", name: "書類", party: "applicant" as const, categories: [], level: "check" as const, note });

  it("両方を尋ねる。「策定していない」は「当てはまらない」の答えで満たす", () => {
    expect(askOf(rule("高校に入学する場合であって、学生交換計画又はこれに準ずる国際交流計画を策定していない場合"))).toMatchObject({
      partial: false,
      all: [{ key: "highSchool", is: "yes" }, { key: "exchangePlan", is: "no" }],
    });
  });
});

describe("健康保険の被保険者証", () => {
  it("現在の健康保険の加入を尋ねる。国民健康保険の質問とは別", () => {
    const rule = (note: string) => ({ id: "x", name: "健康保険被保険者証", party: "applicant" as const, categories: [], level: "check" as const, note });
    expect(askOf(rule("現在、健康保険に加入している方は提出する"))).toMatchObject({ key: "healthInsuranceNow", partial: false });
    expect(askOf(rule("現在、国民健康保険に加入している方は提出する"))).toMatchObject({ key: "nhiNow" });
  });
});

describe("注記の文言どおりに結んだ条件", () => {
  const ask = (note: string, name = "書類") => askOf({ id: "x", name, note } as never);

  it("条件が足されている注記には結ばない", () => {
    expect(ask("旅券を提示できない場合のみ")).toMatchObject({ key: "noPassport", partial: false });
    expect(ask("医師・歯科医師以外の方が、転職後の初回の更新許可申請を行う場合のみ。チェックシートで○")?.all).toBeUndefined();
    expect(ask("滞在費を本人支弁とする場合。直近の在留期間更新許可申請時において、資格外活動許可に係る指導を受けている場合")).toMatchObject({ partial: false, all: [{ key: "payerSelf", is: "yes" }, { key: "guidedOnWork", is: "yes" }] });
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
