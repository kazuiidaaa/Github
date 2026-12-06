// 特定技能の提出書類（認定・変更・更新 × 1号・2号）。入管庁の「提出書類一覧・確認表」の第1表（申請人）・第2表（所属機関）による。
// 原本は docs/official/tokuteiginou*.xlsx（取得 2026-12-05）、照合表は docs/official/reconciliation/tokuteiginou-2026-12-05.md。
// 第1表の○は required、△は check。第2表は、所属機関の区分が未選択なら すべて check、選ぶとその表の書類だけにする。
// 第3表は、分野が未選択なら「確認する」の1行、選ぶとその分野の書類にする（組み替えは tailorTokuteiginouRuleSet。中身は tokuteiginouSectors.ts）。
// 日本語・英語・韓国語を1か所に並べて持つ（英語・韓国語は仮訳。lib/i18n/ruleTexts.ts が TOKUTEIGINOU_TRANSLATIONS を取り込む）。
import type { ConditionKey, Need } from "../formDetails";
import type { RequirementRule, RuleSet, RuleSource, CommonProcedure } from "./rules";
import { SSW_GRADE2_SECTORS, SSW_SECTOR_ROWS, SSW_SECTOR_TEXTS, SSW_SECTORS, type SswEmployment, type SswSector } from "./tokuteiginouSectors";

/** 号。0 は、号の指定がない「特定技能」（案件の入力で号を選べないため、1号・2号の両方を示す） */
export type TokuteiginouGrade = 0 | 1 | 2;
type Grade = 1 | 2;
type Text = readonly [ja: string, en: string, ko: string];

/** 訳表（キーは日本語の原文）。下の T() で登録する */
export const TOKUTEIGINOU_TRANSLATIONS: Record<string, readonly [en: string, ko: string]> = {};
function T(ja: string, en: string, ko: string): Text {
  TOKUTEIGINOU_TRANSLATIONS[ja] = [en, ko];
  return [ja, en, ko];
}
/** 注記の文を順につなぐ（日本語・英語・韓国語を同じ順で） */
function join(parts: (Text | undefined)[]): string | undefined {
  const p = parts.filter((x): x is Text => x !== undefined);
  if (p.length === 0) return undefined;
  return T(p.map((x) => x[0]).join("。"), p.map((x) => x[1]).join(". "), p.map((x) => x[2]).join(". "))[0];
}
const t = (ja: string, en: string, ko: string): Text => [ja, en, ko];

// ---- 注記の部品 ----
const yes = (key: ConditionKey): Need => ({ key, is: "yes" });
const no = (key: ConditionKey): Need => ({ key, is: "no" });
const SIGNED = t("申請人の署名と、申請人が十分に理解できる言語での記載が必要", "Requires the applicant's signature and text in a language the applicant fully understands", "신청인의 서명과 신청인이 충분히 이해할 수 있는 언어로의 기재가 필요");
const LANGUAGE = t("申請人が十分に理解できる言語での記載が必要", "Must be written in a language the applicant fully understands", "신청인이 충분히 이해할 수 있는 언어로 기재해야 함");
const OMIT_ACCEPTED = t("同一年度内に特定技能外国人を既に受け入れている機関、又は一定の実績があり適正な受入れが見込まれる機関は省略可", "May be omitted by organizations that have already accepted Specified Skilled Workers in the same fiscal year, or that have a track record and are expected to accept them properly", "같은 연도 안에 특정기능 외국인을 이미 받아들인 기관, 또는 일정한 실적이 있어 적정한 수용이 예상되는 기관은 생략 가능");
const WAGE_RULES = t("賃金規程に基づき報酬を決定した場合は必要", "Required if the remuneration was set under wage rules", "임금 규정에 따라 보수를 정한 경우 필요");
const VARIABLE_HOURS = t("1年単位の変形労働時間制を採用している場合は必要", "Required if a one-year variable working hours system is used", "1년 단위 변형근로시간제를 채택한 경우 필요");
const MEDIATOR = t("雇用契約の成立をあっせんする者がいる場合は必要", "Required if someone mediated the employment contract", "고용계약 성립을 알선한 자가 있는 경우 필요");
const HEALTH = t("参考様式の検診項目をすべて網羅しているもの。外国語の場合は日本語訳も必要", "Must cover all examination items in the reference form. Attach a Japanese translation if in a foreign language", "참고 양식의 검진 항목을 모두 포함한 것. 외국어인 경우 일본어 번역도 필요");
const AFTER_EXAM = t("健康診断の受診後に作成", "Prepare after the health examination", "건강진단을 받은 뒤 작성");
const FULL_ENTRUST = t("支援計画の実施の全部を登録支援機関に委託する場合は必要", "Required if the whole support plan is entrusted to a registered support organization", "지원계획 실시의 전부를 등록지원기관에 위탁하는 경우 필요");
const NOT_FULL_ENTRUST = t("支援計画の実施の全部を登録支援機関に委託しない場合は必要", "Required unless the whole support plan is entrusted to a registered support organization", "지원계획 실시의 전부를 등록지원기관에 위탁하지 않는 경우 필요");
const OMIT_PAST_YEAR = t("過去1年以内の申請人の在留諸申請で提出済み（内容に変更がないものに限る）の場合は省略可", "May be omitted if submitted in the applicant's residence application within the past year (only if unchanged)", "과거 1년 이내 신청인의 체류 관련 신청에서 제출한 경우(내용 변경이 없는 것에 한함) 생략 가능");
const DEFERRAL = t("納税緩和措置（換価・納税の猶予又は納付受託）の適用が証明書に記載されていない場合は、適用に係る通知書の写しも必要", "If a tax relief measure applies but is not stated on the certificate, also attach a copy of the notice", "납세 완화 조치가 적용되는데 증명서에 기재되지 않은 경우 해당 통지서 사본도 필요");
const WITHHOLDING_3 = t("源泉徴収票が複数あり、最後の勤務先で年末調整をしていない場合は、確定申告のうえ税務署の納税証明書（その3）も必要（税目：源泉所得税及び復興特別所得税、申告所得税及び復興特別所得税、消費税及び地方消費税、相続税、贈与税）。猶予等がある場合は、その旨の記載がある納税証明書と、未納がある税目の納税証明書（その1）も必要", "If there are several withholding slips and no year-end adjustment at the last employer, file a final return and also submit tax payment certificate (No. 3) from the tax office (withholding income tax, self-assessed income tax, consumption tax, inheritance tax, gift tax). If a deferral applies, also submit a certificate stating it and certificate (No. 1) for unpaid items", "원천징수표가 여러 장이고 마지막 근무처에서 연말정산을 하지 않은 경우 확정신고 후 세무서의 납세증명서(그 3)도 필요(원천소득세, 신고소득세, 소비세, 상속세, 증여세). 유예 등이 있으면 그 기재가 있는 납세증명서와 미납 세목의 납세증명서(그 1)도 필요");
const NHI = t("申請時点で国民健康保険の被保険者の場合は必要", "Required if the applicant is insured under National Health Insurance at the time of application", "신청 시점에 국민건강보험 피보험자인 경우 필요");
const MASK_INSURANCE = t("保険者番号と被保険者等記号・番号はマスキング（黒塗り）する", "Mask the insurer number and the insured person's symbol and number", "보험자 번호와 피보험자 기호·번호는 가려야 함");
const NHI_DEFERRAL = t("納付や換価の猶予が証明書に記載されていない場合は、通知書の写しも必要", "If a payment deferral is not stated on the certificate, also attach a copy of the notice", "납부 유예 등이 증명서에 기재되지 않은 경우 통지서 사본도 필요");
const PENSION = t("申請時点で国民年金の被保険者の場合は必要", "Required if the applicant is insured under the National Pension at the time of application", "신청 시점에 국민연금 피보험자인 경우 필요");
const PENSION_OMIT = t("申請日の属する月の前々月までの24か月分の国民年金保険料領収証書の写しを出す場合は省略可", "May be omitted if copies of National Pension premium receipts for the 24 months up to two months before the application month are submitted", "신청 월의 전전월까지 24개월분 국민연금 보험료 영수증 사본을 제출하면 생략 가능");
const MASK_PENSION = t("基礎年金番号はマスキング（黒塗り）する", "Mask the basic pension number", "기초연금번호는 가려야 함");
const PREVIOUS_PLEDGE = t("前回の申請時に公的義務の履行を誓約した場合は必要。前回提出すべきだった納税証明書や通知書の写しなども必要", "Required if the applicant pledged to fulfil public obligations at the previous application; also submit the certificates and notices that should have been submitted then", "지난 신청 때 공적 의무 이행을 서약한 경우 필요. 당시 제출했어야 할 납세증명서와 통지서 사본 등도 필요");
const ARREARS = t("住民税・源泉徴収票に関する税・国民健康保険料・国民年金保険料のいずれかに滞納がある場合は必要", "Required if there are arrears in resident tax, taxes related to the withholding slip, National Health Insurance or National Pension premiums", "주민세, 원천징수표 관련 세금, 국민건강보험료, 국민연금 보험료 중 체납이 있는 경우 필요");
const TRAINEE = t("過去に技能実習の活動に従事していた場合は必要", "Required if the applicant previously engaged in technical intern training", "과거에 기능실습 활동에 종사한 경우 필요");

const ONLY: Record<Grade, Text> = {
  1: t("特定技能1号の場合のみ", "Only for Specified Skilled Worker (i)", "특정기능 1호인 경우에만"),
  2: t("特定技能2号の場合のみ", "Only for Specified Skilled Worker (ii)", "특정기능 2호인 경우에만"),
};

type Row = {
  id: string;
  name: Text;
  level: "required" | "check";
  procedures: readonly CommonProcedure[];
  grades?: readonly Grade[];
  notes?: Text[];
  ask?: RequirementRule["ask"];
  party?: "applicant" | "organization";
};

const ALL_P: readonly CommonProcedure[] = ["coe", "change", "renewal"];
const NEW_P: readonly CommonProcedure[] = ["coe", "change"];
const STAY_P: readonly CommonProcedure[] = ["change", "renewal"];

// ---- 第1表（申請人に関する必要書類） ----
const TABLE1: Row[] = [
  { id: "ssw_return_envelope", name: t("返信用封筒（宛名・宛先を明記し、郵便切手を貼付した簡易書留）又はレターパックプラス", "Return envelope (addressed and stamped for simplified registered mail) or Letter Pack Plus", "회신용 봉투(받는 사람·주소 기재, 간이등기 우표 부착) 또는 레터팩 플러스"), level: "required", procedures: ["coe"], notes: [t("認定証明書などの返送に使用", "Used to return the result such as the certificate of eligibility", "인정증명서 등의 반송에 사용")] },
  { id: "ssw_applicant_list", ask: "simultaneous", name: t("申請人名簿", "List of applicants", "신청인 명부"), level: "check", procedures: ALL_P, notes: [t("同じ受入れ機関の複数の外国人が同時に申請する場合は必要", "Required if several foreign nationals of the same accepting organization apply at the same time", "같은 수용 기관의 여러 외국인이 동시에 신청하는 경우 필요")] },
  { id: "ssw_checklist", name: t("特定技能の提出書類一覧表（第1表〜第3表の該当するもの）", "Specified Skilled Worker document checklist (the applicable Tables 1 to 3)", "특정기능 제출서류 일람표(제1표~제3표 중 해당분)"), level: "required", procedures: ALL_P },
  { id: "ssw_remuneration", name: t("特定技能外国人の報酬に関する説明書（参考様式第1-4号）", "Explanation of the Specified Skilled Worker's remuneration (Reference Form 1-4)", "특정기능 외국인의 보수에 관한 설명서(참고 양식 제1-4호)"), level: "check", procedures: NEW_P, notes: [OMIT_ACCEPTED] },
  { id: "ssw_wage_rules", name: t("賃金規程の写し", "Copy of the wage rules", "임금 규정 사본"), level: "check", procedures: NEW_P, notes: [WAGE_RULES, OMIT_ACCEPTED] },
  { id: "ssw_contract", name: t("特定技能雇用契約書の写し（参考様式第1-5号）", "Copy of the Specified Skilled Worker employment contract (Reference Form 1-5)", "특정기능 고용계약서 사본(참고 양식 제1-5호)"), level: "required", procedures: ALL_P, notes: [SIGNED] },
  { id: "ssw_conditions", name: t("雇用条件書の写し（参考様式第1-6号）", "Copy of the statement of employment conditions (Reference Form 1-6)", "고용조건서 사본(참고 양식 제1-6호)"), level: "required", procedures: ALL_P, notes: [SIGNED] },
  { id: "ssw_wage_payment", name: t("賃金の支払の写し（参考様式第1-6号別紙）", "Copy of the wage payment sheet (attachment to Reference Form 1-6)", "임금 지급 사본(참고 양식 제1-6호 별지)"), level: "required", procedures: ALL_P, notes: [LANGUAGE] },
  { id: "ssw_calendar", name: t("申請人が十分に理解できる言語を併記した年間カレンダーの写し", "Copy of the annual calendar with a language the applicant fully understands", "신청인이 충분히 이해하는 언어를 병기한 연간 달력 사본"), level: "check", procedures: ALL_P, notes: [VARIABLE_HOURS] },
  { id: "ssw_variable_hours_agreement", ask: "variableHours", name: t("1年単位の変形労働時間制に関する協定書の写し", "Copy of the agreement on the one-year variable working hours system", "1년 단위 변형근로시간제 협정서 사본"), level: "check", procedures: ALL_P, notes: [VARIABLE_HOURS] },
  { id: "ssw_hiring_history", name: t("雇用の経緯に係る説明書（参考様式第1-16号）", "Explanation of how the employment came about (Reference Form 1-16)", "고용 경위에 관한 설명서(참고 양식 제1-16호)"), level: "check", procedures: NEW_P, notes: [OMIT_ACCEPTED, SIGNED] },
  { id: "ssw_placement_printout", name: t("職業紹介事業者に関する「人材サービス総合サイト」の画面の印刷", "Printout of the employment placement agency's page on the Ministry of Health, Labour and Welfare's HR services site", "직업소개 사업자에 관한 '인재서비스 종합 사이트' 화면 인쇄물"), level: "check", procedures: NEW_P, notes: [MEDIATOR, OMIT_ACCEPTED] },
  { id: "ssw_task_pledge", name: t("2号特定技能外国人の業務内容に関する誓約書（参考様式第1-32号）", "Pledge on the duties of the Specified Skilled Worker (ii) (Reference Form 1-32)", "2호 특정기능 외국인의 업무 내용에 관한 서약서(참고 양식 제1-32호)"), level: "required", procedures: ALL_P, grades: [2], notes: [SIGNED] },
  { id: "ssw_health_record", name: t("健康診断個人票（参考様式第1-3号）", "Individual health examination record (Reference Form 1-3)", "건강진단 개인표(참고 양식 제1-3호)"), level: "required", procedures: NEW_P, notes: [HEALTH] },
  { id: "ssw_health_declaration", name: t("受診者の申告書（参考様式第1-3号別紙）", "Examinee's declaration (attachment to Reference Form 1-3)", "수진자 신고서(참고 양식 제1-3호 별지)"), level: "required", procedures: NEW_P, notes: [AFTER_EXAM] },
  { id: "ssw_resident_tax_payment", name: t("申請人の個人住民税の納税証明書（全ての納期が経過した直近1年度分）", "Applicant's individual resident tax payment certificate (latest fiscal year for which all due dates have passed)", "신청인의 개인 주민세 납세증명서(모든 납기가 지난 최근 1개 연도분)"), level: "check", procedures: STAY_P, notes: [OMIT_PAST_YEAR, DEFERRAL] },
  { id: "ssw_resident_tax_assessment", name: t("申請人の個人住民税の課税証明書（納税証明書の賦課年度と同じ年度）", "Applicant's individual resident tax assessment certificate (same fiscal year as the payment certificate)", "신청인의 개인 주민세 과세증명서(납세증명서의 부과 연도와 같은 연도)"), level: "check", procedures: STAY_P, notes: [OMIT_PAST_YEAR] },
  { id: "ssw_withholding_slip", name: t("申請人の給与所得の源泉徴収票の写し（課税証明書と同一年のもの）", "Copy of the applicant's withholding slip for employment income (same year as the assessment certificate)", "신청인의 급여소득 원천징수표 사본(과세증명서와 같은 해)"), level: "check", procedures: STAY_P, notes: [OMIT_PAST_YEAR, WITHHOLDING_3] },
  { id: "ssw_health_insurance", name: t("申請人の医療保険の資格情報の写し（マイナポータル）又は資格確認書の写し", "Copy of the applicant's health insurance eligibility information (Mynaportal) or eligibility confirmation document", "신청인의 의료보험 자격 정보 사본(마이나포털) 또는 자격확인서 사본"), level: "check", procedures: STAY_P, notes: [NHI, OMIT_PAST_YEAR, MASK_INSURANCE] },
  { id: "ssw_nhi_payment", name: t("申請人の国民健康保険料（税）納付証明書（直近1年度分）", "Applicant's National Health Insurance premium payment certificate (latest fiscal year)", "신청인의 국민건강보험료(세) 납부증명서(최근 1개 연도분)"), level: "check", procedures: STAY_P, notes: [NHI, OMIT_PAST_YEAR, MASK_INSURANCE, NHI_DEFERRAL] },
  { id: "ssw_pension_record", name: t("申請人の被保険者記録照会回答票（国民年金）", "Applicant's insured person record inquiry response (National Pension)", "신청인의 피보험자 기록 조회 회답표(국민연금)"), level: "check", procedures: STAY_P, notes: [PENSION, PENSION_OMIT, OMIT_PAST_YEAR, MASK_PENSION] },
  { id: "ssw_pension_payment", name: t("申請人の被保険者記録照会（納付Ⅱ）又は国民年金保険料領収証書の写し（24か月分）", "Applicant's insured person record inquiry (payment II) or copies of National Pension premium receipts (24 months)", "신청인의 피보험자 기록 조회(납부 II) 또는 국민연금 보험료 영수증 사본(24개월분)"), level: "check", procedures: STAY_P, notes: [PENSION, OMIT_PAST_YEAR, MASK_PENSION] },
  { id: "ssw_previous_obligations", name: t("前回申請時に履行すべきであった公的義務に係る書類", "Documents on public obligations that should have been fulfilled at the previous application", "지난 신청 때 이행했어야 할 공적 의무에 관한 서류"), level: "check", procedures: STAY_P, notes: [PREVIOUS_PLEDGE] },
  { id: "ssw_obligation_pledge", name: t("公的義務履行に関する誓約書（参考様式第1-26号）", "Pledge to fulfil public obligations (Reference Form 1-26)", "공적 의무 이행에 관한 서약서(참고 양식 제1-26호)"), level: "check", procedures: STAY_P, notes: [ARREARS] },
  { id: "ssw_support_plan", name: t("1号特定技能外国人支援計画書（参考様式第1-17号）", "Support plan for the Specified Skilled Worker (i) (Reference Form 1-17)", "1호 특정기능 외국인 지원계획서(참고 양식 제1-17호)"), level: "required", procedures: NEW_P, grades: [1], notes: [SIGNED] },
  { id: "ssw_support_entrustment", ask: "fullEntrust", name: t("登録支援機関との支援委託契約に関する説明書（参考様式第1-25号）", "Explanation of the support entrustment contract with a registered support organization (Reference Form 1-25)", "등록지원기관과의 지원 위탁계약에 관한 설명서(참고 양식 제1-25호)"), level: "check", procedures: NEW_P, grades: [1], notes: [FULL_ENTRUST] },
  { id: "ssw_skill_transfer", ask: "formerTrainee", name: t("技能移転に係る申告書（参考様式第1-10号）", "Declaration on skills transfer (Reference Form 1-10)", "기능 이전에 관한 신고서(참고 양식 제1-10호)"), level: "check", procedures: NEW_P, grades: [2], notes: [TRAINEE, SIGNED] },
];

// 二国間取決の対象国は、表ごとに記載が違うため、手続と号ごとに持つ
const BILATERAL_NAME = t("二国間取決で定められた遵守すべき手続に係る書類", "Documents on procedures required under a bilateral arrangement", "양국 간 협정에서 정한 준수 절차에 관한 서류");
const BILATERAL_KH_VN_OCT = t("対象の国籍：カンボジア、ベトナム（令和8年10月現在。詳細は入管庁のページを確認）", "Applies to nationals of Cambodia and Viet Nam (as of October 2026; check the Immigration Services Agency page)", "대상 국적: 캄보디아, 베트남(2026년 10월 현재. 입관청 페이지 확인)");
const BILATERAL_KH_TH_VN_OCT = t("対象の国籍：カンボジア、タイ、ベトナム（令和8年10月現在。詳細は入管庁のページを確認）", "Applies to nationals of Cambodia, Thailand and Viet Nam (as of October 2026; check the Immigration Services Agency page)", "대상 국적: 캄보디아, 태국, 베트남(2026년 10월 현재. 입관청 페이지 확인)");
const BILATERAL_KH_VN_AUG = t("対象の国籍：カンボジア、ベトナム（令和8年8月現在。詳細は入管庁のページを確認）", "Applies to nationals of Cambodia and Viet Nam (as of August 2026; check the Immigration Services Agency page)", "대상 국적: 캄보디아, 베트남(2026년 8월 현재. 입관청 페이지 확인)");
const BILATERAL: Record<"coe" | "change", Record<TokuteiginouGrade, Text>> = {
  coe: {
    1: BILATERAL_KH_VN_OCT,
    2: BILATERAL_KH_VN_AUG,
    0: t("対象の国籍：カンボジア、ベトナム（1号の表は令和8年10月、2号の表は令和8年8月現在）", "Applies to nationals of Cambodia and Viet Nam (table (i) as of October 2026, table (ii) as of August 2026)", "대상 국적: 캄보디아, 베트남(1호 표는 2026년 10월, 2호 표는 2026년 8월 현재)"),
  },
  change: {
    1: BILATERAL_KH_TH_VN_OCT,
    2: BILATERAL_KH_VN_AUG,
    0: t("対象の国籍：1号はカンボジア、タイ、ベトナム（令和8年10月現在）、2号はカンボジア、ベトナム（令和8年8月現在）", "Applies to nationals of: (i) Cambodia, Thailand, Viet Nam (October 2026); (ii) Cambodia, Viet Nam (August 2026)", "대상 국적: 1호는 캄보디아·태국·베트남(2026년 10월), 2호는 캄보디아·베트남(2026년 8월)"),
  },
};

/** 上の注記と同じ対象国（ISO 3166-1 の2文字）。国籍で絞るのに使う（lib/requirements/nationalityRules.ts）。注記を直したら、ここも直す */
export const BILATERAL_COUNTRIES: Record<"coe" | "change", Record<Grade, string[]>> = {
  coe: { 1: ["KH", "VN"], 2: ["KH", "VN"] },
  change: { 1: ["KH", "TH", "VN"], 2: ["KH", "VN"] },
};

// ---- 第2表（所属機関に関する必要書類。認定・変更のみ） ----
const T2_1 = t("第2表の1（一定の実績があり適正な受入れが見込まれる機関）の場合", "Table 2-1 (organizations with a track record expected to accept properly)", "제2표의 1(일정한 실적이 있어 적정한 수용이 예상되는 기관)의 경우");
const T2_23 = t("第2表の2（法人）・第2表の3（個人事業主）の場合", "Table 2-2 (corporations) and Table 2-3 (sole proprietors)", "제2표의 2(법인)·제2표의 3(개인사업주)의 경우");
const T2_2 = t("第2表の2（法人）の場合", "Table 2-2 (corporations)", "제2표의 2(법인)의 경우");
const T2_3 = t("第2表の3（個人事業主）の場合", "Table 2-3 (sole proprietors)", "제2표의 3(개인사업주)의 경우");
const SAME_YEAR = t("同一年度内に特定技能外国人を既に受け入れている機関は提出不要", "Not required if the organization has already accepted Specified Skilled Workers in the same fiscal year", "같은 연도 안에 특정기능 외국인을 이미 받아들인 기관은 제출 불필요");
const T2_1_TARGET = t("過去3年間に指導勧告書の交付・改善命令処分がなく、届出を電子届出で、在留諸申請をオンラインで行う機関が対象。出せる書類がない場合は第2表の2又は3による", "For organizations with no guidance or improvement order in the past three years that file notifications electronically and apply online. If none of these documents can be submitted, use Table 2-2 or 2-3", "과거 3년간 지도권고·개선명령이 없고 신고는 전자신고, 체류 신청은 온라인으로 하는 기관이 대상. 제출할 서류가 없으면 제2표의 2 또는 3에 따른다");
const ONE_OF_FIVE = t("第2表の1の①〜⑤のうち該当するものを出す", "Submit whichever of items 1 to 5 of Table 2-1 applies", "제2표의 1의 ①~⑤ 중 해당하는 것을 제출");
const SUPPORT_1 = t("支援体制①（過去2年間の中長期在留者の受入れ・管理の実績がある）の場合", "Support system case 1 (track record of accepting and managing mid- to long-term residents in the past two years)", "지원 체제 ①(과거 2년간 중장기 체류자 수용·관리 실적이 있음)의 경우");
const SUPPORT_2 = t("支援体制②（生活相談業務の経験者を支援責任者・担当者に選任）の場合", "Support system case 2 (support officers with experience in life consultation work)", "지원 체제 ②(생활상담 업무 경험자를 지원 책임자·담당자로 선임)의 경우");
const SUPPORT_12 = t("支援体制①又は②の場合", "Support system case 1 or 2", "지원 체제 ① 또는 ②의 경우");
const SUPPORT_3 = t("支援体制③（①②と同程度に適正に支援できると認められる者を選任）の場合", "Support system case 3 (officers recognized as equally capable as in cases 1 and 2)", "지원 체제 ③(①②와 같은 정도로 적정하게 지원할 수 있다고 인정되는 자를 선임)의 경우");
const DEFERRAL_LABOR = t("納付や換価の猶予を受けている場合は、猶予許可通知書の写しも必要", "If a payment deferral applies, also attach a copy of the deferral notice", "납부 유예 등을 받은 경우 유예 허가 통지서 사본도 필요");
const MONTHS_24 = t("領収証書は申請日の属する月の前々月までの24か月分。猶予がある場合で回答票に記載がないときは通知書の写しも必要", "Receipts cover the 24 months up to two months before the application month. If a deferral is not stated on the response, also attach the notice", "영수증은 신청 월의 전전월까지 24개월분. 유예가 회답표에 기재되지 않은 경우 통지서 사본도 필요");
const NO_MY_NUMBER = t("マイナンバーの記載がなく、本籍地の記載があるもの", "Without My Number and with the registered domicile", "마이넘버 기재가 없고 본적지가 기재된 것");
const TAX_CORP = t("税目：源泉所得税及び復興特別所得税、法人税、消費税及び地方消費税。猶予等がある場合は、その旨の記載がある納税証明書と、未納がある税目の納税証明書（その1）も必要", "Tax items: withholding income tax, corporation tax, consumption tax. If a deferral applies, also submit a certificate stating it and certificate (No. 1) for unpaid items", "세목: 원천소득세, 법인세, 소비세. 유예 등이 있으면 그 기재가 있는 납세증명서와 미납 세목의 납세증명서(그 1)도 필요");
const TAX_PERSON = t("税目：源泉所得税及び復興特別所得税、申告所得税及び復興特別所得税、消費税及び地方消費税、相続税、贈与税。猶予等がある場合は、その旨の記載がある納税証明書と、未納がある税目の納税証明書（その1）も必要", "Tax items: withholding income tax, self-assessed income tax, consumption tax, inheritance tax, gift tax. If a deferral applies, also submit a certificate stating it and certificate (No. 1) for unpaid items", "세목: 원천소득세, 신고소득세, 소비세, 상속세, 증여세. 유예 등이 있으면 그 기재가 있는 납세증명서와 미납 세목의 납세증명서(그 1)도 필요");
const IF_LABOR_NOT = t("労働保険の適用事業所でない場合", "If the business is not covered by labour insurance", "노동보험 적용 사업장이 아닌 경우");
const IF_SOCIAL_NOT = t("健康保険・厚生年金保険の適用事業所でない場合", "If the business is not covered by Employees' Health Insurance and Pension", "건강보험·후생연금보험 적용 사업장이 아닌 경우");
const SOCIAL_FOR_PERSON = t("個人事業主は、健康保険・厚生年金保険の適用事業所の場合", "For sole proprietors: if covered by Employees' Health Insurance and Pension", "개인사업주는 건강보험·후생연금보험 적용 사업장인 경우");
const LABOR_FOR_PERSON = t("個人事業主は、労働保険の適用事業所の場合", "For sole proprietors: if covered by labour insurance", "개인사업주는 노동보험 적용 사업장인 경우");

type OrgRow = { id: string; name: Text; notes: Text[]; grades?: readonly Grade[] };
const TABLE2: OrgRow[] = [
  { id: "ssw_org_listed", name: t("四季報の写し又は上場を証明する文書の写し", "Copy of the Japan Company Handbook or of a document proving listing", "회사 사계보 사본 또는 상장을 증명하는 문서 사본"), notes: [T2_1, ONE_OF_FIVE, t("①日本の証券取引所の上場企業又は保険業を営む相互会社", "Item 1: company listed in Japan or mutual insurance company", "① 일본 증권거래소 상장기업 또는 보험업 상호회사"), T2_1_TARGET, SAME_YEAR] },
  { id: "ssw_org_innovation", name: t("イノベーション創出企業であることを証明する文書", "Document proving the organization is an innovation-creating company", "이노베이션 창출 기업임을 증명하는 문서"), notes: [T2_1, ONE_OF_FIVE, t("②高度専門職省令の特別加算の対象企業。補助金交付決定通知書の写しなど", "Item 2: company eligible for special points under the highly skilled professional ordinance, e.g. a copy of a subsidy grant decision", "② 고도전문직 성령의 특별 가산 대상 기업. 보조금 교부 결정 통지서 사본 등"), SAME_YEAR] },
  { id: "ssw_org_certified", name: t("一定の条件を満たす企業等であることを証明する文書", "Document proving the organization meets certain conditions", "일정한 조건을 충족하는 기업 등임을 증명하는 문서"), notes: [T2_1, ONE_OF_FIVE, t("③認定証の写しなど", "Item 3: e.g. a copy of a certification", "③ 인정서 사본 등"), SAME_YEAR] },
  { id: "ssw_org_statutory_report", name: t("前年分の職員の給与所得の源泉徴収票等の法定調書合計表の写し", "Copy of the previous year's summary table of statutory reports including withholding slips for employees", "전년분 직원 급여소득 원천징수표 등의 법정조서 합계표 사본"), notes: [T2_1, ONE_OF_FIVE, t("④源泉徴収税額が1,000万円以上の団体・個人", "Item 4: withholding tax amount of 10 million yen or more", "④ 원천징수세액이 1,000만 엔 이상인 단체·개인"), SAME_YEAR] },
  { id: "ssw_org_overview", name: t("特定技能所属機関概要書（参考様式第1-11-1号）", "Overview of the accepting organization (Reference Form 1-11-1)", "특정기능 소속기관 개요서(참고 양식 제1-11-1호)"), notes: [t("第2表の2（法人）・3（個人事業主）で必要", "Required under Tables 2-2 and 2-3", "제2표의 2·3에서 필요"), t("第2表の1では、⑤（3年間の継続した受入れ実績があり、過去3年間に債務超過のない法人）の場合のみ。決算状況以外は省略可で、過去の申請の年月日と受付番号又は在留カード番号を記載する", "Under Table 2-1 only for item 5 (corporation with three years of continuous acceptance and no insolvency); only the financial status section is needed, and the date and receipt number or residence card number of a past application are entered", "제2표의 1에서는 ⑤(3년 연속 수용 실적이 있고 과거 3년간 채무초과가 없는 법인)의 경우에만. 결산 상황 외에는 생략 가능하며 과거 신청 연월일과 접수번호 또는 재류카드 번호를 기재"), SAME_YEAR] },
  { id: "ssw_org_omission_pledge", name: t("書類省略に当たっての誓約書（参考様式第1-29号）", "Pledge for omitting documents (Reference Form 1-29)", "서류 생략에 관한 서약서(참고 양식 제1-29호)"), notes: [T2_1, SAME_YEAR] },
  { id: "ssw_org_accepted_list", name: t("受け入れた中長期在留者リスト（参考様式第1-11-2号）", "List of mid- to long-term residents accepted (Reference Form 1-11-2)", "수용한 중장기 체류자 리스트(참고 양식 제1-11-2호)"), grades: [1], notes: [T2_23, SUPPORT_1, NOT_FULL_ENTRUST, SAME_YEAR] },
  { id: "ssw_org_consultation_list", name: t("生活相談業務を行った中長期在留者リスト（参考様式第1-11-3号）", "List of mid- to long-term residents given life consultation (Reference Form 1-11-3)", "생활상담 업무를 한 중장기 체류자 리스트(참고 양식 제1-11-3호)"), grades: [1], notes: [T2_23, SUPPORT_2, NOT_FULL_ENTRUST, SAME_YEAR] },
  { id: "ssw_org_support_manager_cv", name: t("支援責任者の履歴書（参考様式第1-20号）", "Résumé of the support supervisor (Reference Form 1-20)", "지원 책임자 이력서(참고 양식 제1-20호)"), grades: [1], notes: [T2_23, SUPPORT_12, NOT_FULL_ENTRUST, SAME_YEAR] },
  { id: "ssw_org_support_staff_cv", name: t("支援担当者の履歴書（参考様式第1-22号）", "Résumé of the support officer (Reference Form 1-22)", "지원 담당자 이력서(참고 양식 제1-22호)"), grades: [1], notes: [T2_23, SUPPORT_12, NOT_FULL_ENTRUST, SAME_YEAR] },
  { id: "ssw_org_support_explanation", name: t("支援業務を同程度に適正に実施できる者であることの説明書", "Explanation that the officer can carry out support equally properly", "지원 업무를 같은 정도로 적정하게 실시할 수 있는 자임을 설명하는 문서"), grades: [1], notes: [T2_23, SUPPORT_3, NOT_FULL_ENTRUST, SAME_YEAR] },
  { id: "ssw_org_support_evidence", name: t("上記説明書の立証資料", "Evidence supporting that explanation", "위 설명서의 입증 자료"), grades: [1], notes: [T2_23, SUPPORT_3, NOT_FULL_ENTRUST, SAME_YEAR] },
  { id: "ssw_org_registry", name: t("所属機関の登記事項証明書", "Certificate of registered matters of the accepting organization", "소속기관의 등기사항증명서"), notes: [T2_2, SAME_YEAR] },
  { id: "ssw_org_officer_residence", name: t("業務執行に関与する役員の住民票の写し", "Residence certificates of officers involved in business execution", "업무 집행에 관여하는 임원의 주민표 사본"), notes: [T2_2, NO_MY_NUMBER, SAME_YEAR] },
  { id: "ssw_org_officer_pledge", name: t("特定技能所属機関の役員に関する誓約書（参考様式第1-23号）", "Pledge concerning officers of the accepting organization (Reference Form 1-23)", "특정기능 소속기관 임원에 관한 서약서(참고 양식 제1-23호)"), notes: [T2_2, t("特定技能外国人の受入れの業務執行に関与しない役員がいる場合は必要", "Required if some officers are not involved in accepting Specified Skilled Workers", "특정기능 외국인 수용 업무에 관여하지 않는 임원이 있는 경우 필요"), SAME_YEAR] },
  { id: "ssw_org_owner_residence", name: t("個人事業主の住民票の写し", "Sole proprietor's residence certificate", "개인사업주의 주민표 사본"), notes: [T2_3, NO_MY_NUMBER, SAME_YEAR] },
  { id: "ssw_org_labor_insurance", name: t("労働保険料等納付証明書（未納なし証明）", "Certificate of payment of labour insurance premiums (no arrears)", "노동보험료 등 납부증명서(미납 없음 증명)"), notes: [T2_23, LABOR_FOR_PERSON, DEFERRAL_LABOR, SAME_YEAR] },
  { id: "ssw_org_private_insurance", name: t("労災保険に代わる民間保険の加入を証明する資料", "Proof of private insurance in place of workers' accident insurance", "산재보험을 대신하는 민간보험 가입 증명 자료"), notes: [T2_3, IF_LABOR_NOT, SAME_YEAR] },
  { id: "ssw_org_social_insurance", name: t("社会保険料納入状況回答票又は健康保険・厚生年金保険料領収証書の写し", "Social insurance premium payment status response or copies of premium receipts", "사회보험료 납입 상황 회답표 또는 건강보험·후생연금 보험료 영수증 사본"), notes: [T2_23, SOCIAL_FOR_PERSON, MONTHS_24, SAME_YEAR] },
  { id: "ssw_org_owner_health_insurance", name: t("個人事業主の医療保険の資格情報の写し又は資格確認書の写し", "Copy of the sole proprietor's health insurance eligibility information or confirmation document", "개인사업주의 의료보험 자격 정보 사본 또는 자격확인서 사본"), notes: [T2_3, IF_SOCIAL_NOT, MASK_INSURANCE, SAME_YEAR] },
  { id: "ssw_org_owner_nhi", name: t("個人事業主の国民健康保険料（税）納付証明書（直近2年度分）", "Sole proprietor's National Health Insurance premium payment certificates (last two fiscal years)", "개인사업주의 국민건강보험료(세) 납부증명서(최근 2개 연도분)"), notes: [T2_3, IF_SOCIAL_NOT, MASK_INSURANCE, NHI_DEFERRAL, SAME_YEAR] },
  { id: "ssw_org_owner_pension_record", name: t("個人事業主の被保険者記録照会回答票（国民年金）", "Sole proprietor's insured person record inquiry response (National Pension)", "개인사업주의 피보험자 기록 조회 회답표(국민연금)"), notes: [T2_3, IF_SOCIAL_NOT, PENSION_OMIT, MASK_PENSION, SAME_YEAR] },
  { id: "ssw_org_owner_pension_payment", name: t("個人事業主の被保険者記録照会（納付Ⅱ）又は国民年金保険料領収証書の写し（24か月分）", "Sole proprietor's insured person record inquiry (payment II) or National Pension premium receipts (24 months)", "개인사업주의 피보험자 기록 조회(납부 II) 또는 국민연금 보험료 영수증 사본(24개월분)"), notes: [T2_3, IF_SOCIAL_NOT, MASK_PENSION, SAME_YEAR] },
  { id: "ssw_org_tax_corporation", name: t("法人の納税証明書（その3）", "Corporation's tax payment certificate (No. 3)", "법인의 납세증명서(그 3)"), notes: [T2_2, TAX_CORP, SAME_YEAR] },
  { id: "ssw_org_resident_tax_corporation", name: t("法人住民税の納税証明書（直近2年度分）", "Corporate inhabitant tax payment certificates (last two fiscal years)", "법인 주민세 납세증명서(최근 2개 연도분)"), notes: [T2_2, DEFERRAL, SAME_YEAR] },
  { id: "ssw_org_tax_owner", name: t("個人事業主の納税証明書（その3）", "Sole proprietor's tax payment certificate (No. 3)", "개인사업주의 납세증명서(그 3)"), notes: [T2_3, TAX_PERSON, SAME_YEAR] },
  { id: "ssw_org_resident_tax_owner", name: t("個人事業主の個人住民税の納税証明書（直近2年度分）", "Sole proprietor's individual resident tax payment certificates (last two fiscal years)", "개인사업주의 개인 주민세 납세증명서(최근 2개 연도분)"), notes: [T2_3, DEFERRAL, SAME_YEAR] },
];

// ---- 第3表（分野に関する必要書類） ----
const TABLE3_NAME = t("分野別の書類を第3表で確認", "Check the sector-specific documents in Table 3", "분야별 서류를 제3표에서 확인");
const TABLE3_NOTES: Record<"new" | "renewal", Record<TokuteiginouGrade, Text>> = {
  new: {
    1: t("特定産業分野ごとの第3表（1号は18分野）を確認して提出する", "Check and submit the documents in Table 3 for the sector (18 sectors for (i))", "특정산업분야별 제3표(1호는 18개 분야)를 확인해 제출"),
    2: t("特定産業分野ごとの第3表（2号は11分野）を確認して提出する", "Check and submit the documents in Table 3 for the sector (11 sectors for (ii))", "특정산업분야별 제3표(2호는 11개 분야)를 확인해 제출"),
    0: t("特定産業分野ごとの第3表（1号は18分野、2号は11分野）を確認して提出する", "Check and submit the documents in Table 3 for the sector (18 sectors for (i), 11 for (ii))", "특정산업분야별 제3표(1호 18개, 2호 11개 분야)를 확인해 제출"),
  },
  renewal: {
    1: t("第3表の1（農業・漁業以外の全分野）・2（農業）・3（漁業）のうち、分野に当たるものを確認する", "Check Table 3-1 (all sectors except agriculture and fisheries), 3-2 (agriculture) or 3-3 (fisheries)", "제3표의 1(농업·어업 외 전 분야)·2(농업)·3(어업) 중 해당 분야를 확인"),
    2: t("第3表の1（農業・漁業以外の全分野）・2（農業）・3（漁業）のうち、分野に当たるものを確認する", "Check Table 3-1 (all sectors except agriculture and fisheries), 3-2 (agriculture) or 3-3 (fisheries)", "제3표의 1(농업·어업 외 전 분야)·2(농업)·3(어업) 중 해당 분야를 확인"),
    0: t("第3表の1（農業・漁業以外の全分野）・2（農業）・3（漁業）のうち、分野に当たるものを確認する", "Check Table 3-1 (all sectors except agriculture and fisheries), 3-2 (agriculture) or 3-3 (fisheries)", "제3표의 1(농업·어업 외 전 분야)·2(농업)·3(어업) 중 해당 분야를 확인"),
  },
};

const ALL_CATEGORIES: RequirementRule["categories"] = ["1", "2", "3", "4"];

function rule(id: string, name: Text, party: RequirementRule["party"], level: "required" | "check", notes: (Text | undefined)[]): RequirementRule {
  T(...name);
  const note = join(notes);
  return { id, name: name[0], party, categories: ALL_CATEGORIES, level, ...(note ? { note } : {}) };
}

const FILED: Record<string, ConditionKey> = {
  ssw_resident_tax_payment: "sswFiledTaxPayment",
  ssw_resident_tax_assessment: "sswFiledTaxAssessment",
  ssw_withholding_slip: "sswFiledSlip",
  ssw_health_insurance: "sswFiledHealthInsurance",
  ssw_nhi_payment: "sswFiledNhiPayment",
  ssw_pension_record: "sswFiledPensionRecord",
  ssw_pension_payment: "sswFiledPensionPayment",
};
/** 「省略可」がある書類は、前提の条件に当てはまり、省略を選ばなければ必要。省略するかは事務所が選ぶ */
function omissionNeeds({ id, notes = [] }: Row): Need[] | undefined {
  const has = (t: Text) => notes.includes(t);
  if (!has(OMIT_ACCEPTED) && !has(OMIT_PAST_YEAR)) return undefined;
  const premise = ([[WAGE_RULES, "wageRules"], [MEDIATOR, "broker"], [NHI, "nhiNow"], [PENSION, "pensionNow"]] as const).filter(([t]) => has(t)).map(([, key]) => yes(key));
  const omit: ConditionKey[] = [...(has(OMIT_ACCEPTED) ? ["sswOmitAccepted" as const] : []), ...(has(OMIT_PAST_YEAR) ? [FILED[id]] : []), ...(has(PENSION_OMIT) ? ["sswPensionByReceipts" as const] : [])];
  return [...premise, ...omit.map(no)];
}

/** 共通書類（申請書・写真・旅券）を除く、特定技能の規則 */
export function tokuteiginouRules(procedure: CommonProcedure, grade: TokuteiginouGrade): RequirementRule[] {
  const applies = (grades?: readonly Grade[]) => !grades || grade === 0 || grades.includes(grade);
  const onlyNote = (grades?: readonly Grade[]) => (grade === 0 && grades?.length === 1 ? ONLY[grades[0]] : undefined);
  const rules = TABLE1.filter((r) => r.procedures.includes(procedure) && applies(r.grades)).map((r) => {
    const only = onlyNote(r.grades);
    const built = rule(r.id, r.name, "applicant", only ? "check" : r.level, [only, ...(r.notes ?? [])]);
    // 号が未指定で片方の号だけの行は、質問の答えだけでは要否が決まらないため結ばない
    if (only) return built;
    const asks = omissionNeeds(r);
    return asks ? { ...built, asks } : r.ask ? { ...built, ask: r.ask } : built;
  });
  if (procedure !== "renewal") {
    rules.push(rule("ssw_bilateral", BILATERAL_NAME, "applicant", "check", [BILATERAL[procedure][grade]]));
    for (const r of TABLE2) {
      if (applies(r.grades)) rules.push(rule(r.id, r.name, "organization", "check", [onlyNote(r.grades), ...r.notes]));
    }
  }
  rules.push(rule("ssw_sector_table3", TABLE3_NAME, "organization", "check", [TABLE3_NOTES[procedure === "renewal" ? "renewal" : "new"][grade]]));
  return rules;
}

// ---- 出典 ----
const COMPARED_AT = "2026-12-05";
/** 第1表・第2表の1〜3 の掲載番号。更新は第2表が不要 */
const SOURCE_IDS: Record<CommonProcedure, Record<Grade, string[]>> = {
  coe: { 1: ["001472567", "001446501", "001468651", "001468652"], 2: ["001468670", "001446502", "001459982", "001459983"] },
  change: { 1: ["001472570", "001446575", "001468653", "001468654"], 2: ["001468671", "001446576", "001459984", "001459985"] },
  renewal: { 1: ["001472573"], 2: ["001468674"] },
};
const PROCEDURE_TEXT: Record<CommonProcedure, Text> = {
  coe: t("在留資格認定証明書交付申請", "Certificate of Eligibility application", "재류자격인정증명서 교부 신청"),
  change: t("在留資格変更許可申請", "Change of status application", "재류자격 변경허가 신청"),
  renewal: t("在留期間更新許可申請", "Period of stay extension application", "재류기간 갱신허가 신청"),
};
const TABLE_LABELS: Text[] = [
  t("第1表", "Table 1", "제1표"),
  t("第2表の1", "Table 2-1", "제2표의 1"),
  t("第2表の2", "Table 2-2", "제2표의 2"),
  t("第2表の3", "Table 2-3", "제2표의 3"),
];

function sourcesOf(procedure: CommonProcedure, grade: TokuteiginouGrade): RuleSource[] {
  const page = T("在留資格「特定技能」（出入国在留管理庁）", 'Status of residence "Specified Skilled Worker" (Immigration Services Agency)', "재류자격 '특정기능'(출입국재류관리청)");
  const grades: Grade[] = grade === 0 ? [1, 2] : [grade];
  const p = PROCEDURE_TEXT[procedure];
  return [
    { title: page[0], url: "https://www.moj.go.jp/isa/applications/status/specifiedskilledworker.html", kind: "page", comparedAt: COMPARED_AT },
    ...grades.flatMap((g) =>
      SOURCE_IDS[procedure][g].map((id, i): RuleSource => {
        const label = TABLE_LABELS[i];
        const title = T(`特定技能${g}号 提出書類一覧表 ${label[0]}（${p[0]}）`, `Specified Skilled Worker (${g === 1 ? "i" : "ii"}) document list, ${label[1]} (${p[1]})`, `특정기능 ${g}호 제출서류 일람표 ${label[2]}(${p[2]})`);
        return { title: title[0], url: `https://www.moj.go.jp/isa/content/${id}.xlsx`, kind: "form", comparedAt: COMPARED_AT };
      }),
    ),
  ];
}

const GRADE_TITLE: Record<TokuteiginouGrade, Text> = {
  0: t("特定技能（号の指定なし）", "Specified Skilled Worker (grade not specified)", "특정기능(호 미지정)"),
  1: t("特定技能1号", "Specified Skilled Worker (i)", "특정기능 1호"),
  2: t("特定技能2号", "Specified Skilled Worker (ii)", "특정기능 2호"),
};
const GRADE_STATUS: Record<TokuteiginouGrade, string> = { 0: "特定技能", 1: "特定技能（1号）", 2: "特定技能（2号）" };

export function tokuteiginouRuleSet(procedure: CommonProcedure, grade: TokuteiginouGrade, commonRules: RequirementRule[]): RuleSet {
  const g = GRADE_TITLE[grade];
  const p = PROCEDURE_TEXT[procedure];
  return {
    id: `tokuteiginou${grade || ""}_${procedure}`,
    title: T(`${g[0]} ${p[0]}`, `${g[1]}: ${p[1]}`, `${g[2]} ${p[2]}`)[0],
    procedureType: procedure,
    residenceStatus: GRADE_STATUS[grade],
    checkedAt: COMPARED_AT,
    sources: sourcesOf(procedure, grade),
    rules: [...commonRules, ...tokuteiginouRules(procedure, grade)],
  };
}

// ---- 入力（所属機関の区分・分野）による組み替え ----

/** 所属機関の区分（第2表の1・2・3） */
export const SSW_ORG_TYPES = ["trackRecord", "corporation", "soleProprietor"] as const;
export type SswOrgType = (typeof SSW_ORG_TYPES)[number];

/** 区分ごとに出す第2表の書類。値が true の書類は、原本が○（どちらか一方でよい組を除く）のため required にする */
const ORG_TABLE: Record<SswOrgType, Record<string, boolean>> = {
  trackRecord: {
    ssw_org_listed: false,
    ssw_org_innovation: false,
    ssw_org_certified: false,
    ssw_org_statutory_report: false,
    ssw_org_overview: false,
    ssw_org_omission_pledge: true,
  },
  corporation: {
    ssw_org_overview: true,
    ssw_org_accepted_list: false,
    ssw_org_consultation_list: false,
    ssw_org_support_manager_cv: false,
    ssw_org_support_staff_cv: false,
    ssw_org_support_explanation: false,
    ssw_org_support_evidence: false,
    ssw_org_registry: true,
    ssw_org_officer_residence: true,
    ssw_org_officer_pledge: false,
    ssw_org_labor_insurance: true,
    ssw_org_social_insurance: true,
    ssw_org_tax_corporation: true,
    ssw_org_resident_tax_corporation: true,
  },
  soleProprietor: {
    ssw_org_overview: true,
    ssw_org_accepted_list: false,
    ssw_org_consultation_list: false,
    ssw_org_support_manager_cv: false,
    ssw_org_support_staff_cv: false,
    ssw_org_support_explanation: false,
    ssw_org_support_evidence: false,
    ssw_org_owner_residence: true,
    ssw_org_labor_insurance: false,
    ssw_org_private_insurance: false,
    ssw_org_social_insurance: false,
    ssw_org_owner_health_insurance: false,
    ssw_org_owner_nhi: false,
    ssw_org_owner_pension_record: false,
    ssw_org_owner_pension_payment: false,
    ssw_org_tax_owner: true,
    ssw_org_resident_tax_owner: true,
  },
};

// 支援体制の書類（第2表の注記: 支援体制①②③の場合で、全部を委託しない場合）。③でなければ①か②
const SUPPORT_NEEDS: Record<string, Need[]> = {
  ssw_org_accepted_list: [yes("sswSupportTrackRecord"), no("fullEntrust")],
  ssw_org_consultation_list: [yes("sswSupportConsultation"), no("fullEntrust")],
  ssw_org_support_manager_cv: [no("sswSupportEquivalent"), no("fullEntrust")],
  ssw_org_support_staff_cv: [no("sswSupportEquivalent"), no("fullEntrust")],
  ssw_org_support_explanation: [yes("sswSupportEquivalent"), no("fullEntrust")],
  ssw_org_support_evidence: [yes("sswSupportEquivalent"), no("fullEntrust")],
};
type OrgNeed = { needs: Need[]; partial?: boolean };
const entries = (needs: Record<string, Need[]>) => Object.fromEntries(Object.entries(needs).map(([id, n]): [string, OrgNeed] => [id, { needs: n }]));
const firstOnly = (...names: string[]) => Object.fromEntries(names.map((name): [string, OrgNeed] => [`ssw_org_${name}`, { needs: [] }]));
/** 区分を選んだ後に、書類ごとに残る条件。partial は、答えがそろっても必要と決めない（どちらか一方・省略できる場合がある） */
const ORG_NEEDS: Record<SswOrgType, Record<string, OrgNeed>> = {
  trackRecord: firstOnly("omission_pledge"),
  corporation: {
    ...entries(SUPPORT_NEEDS),
    ...firstOnly("overview", "registry", "officer_residence", "labor_insurance", "social_insurance", "tax_corporation", "resident_tax_corporation"),
    ssw_org_officer_pledge: { needs: [yes("sswUninvolvedOfficer")] },
  },
  soleProprietor: {
    ...entries(SUPPORT_NEEDS),
    ...firstOnly("overview", "owner_residence", "tax_owner", "resident_tax_owner"),
    ssw_org_labor_insurance: { needs: [yes("sswLaborInsured")] },
    ssw_org_private_insurance: { needs: [no("sswLaborInsured")] },
    ssw_org_social_insurance: { needs: [yes("sswSocialInsured")] },
    ssw_org_owner_health_insurance: { needs: [no("sswSocialInsured")] },
    ssw_org_owner_nhi: { needs: [no("sswSocialInsured")], partial: true },
    ssw_org_owner_pension_record: { needs: [no("sswSocialInsured")], partial: true },
    ssw_org_owner_pension_payment: { needs: [no("sswSocialInsured")], partial: true },
  },
};
/** 第2表の書類は「同一年度内に既に受け入れている機関は提出不要」が前提。号が未指定の支援体制の書類（1号だけ）は結ばない */
function withNeeds(r: RequirementRule, orgType: SswOrgType, grade: TokuteiginouGrade): RequirementRule {
  const own = ORG_NEEDS[orgType][r.id];
  if (!own || (grade === 0 && r.id in SUPPORT_NEEDS)) return r;
  return { ...r, asks: [yes("firstSswThisYear"), ...own.needs], ...(own.partial ? { asksPartial: true } : {}) };
}

const SECTOR_NOTE = t("条件や省略できる場合は、第3表の留意事項を確認", "See the remarks in Table 3 for conditions and omissions", "조건과 생략 가능한 경우는 제3표의 유의사항을 확인");
const FARM_NOTE = t("雇用形態（直接雇用・派遣）で要否が変わる", "Requirement depends on the employment type (direct or dispatch)", "고용 형태(직접고용·파견)에 따라 필요 여부가 달라짐");
const EMPLOYMENT_NOTE: Record<Exclude<SswEmployment, "">, Text> = {
  d: t("派遣雇用の場合", "For dispatch employment", "파견고용의 경우"),
  dc: t("法人派遣雇用の場合", "For dispatch employment by a corporation", "법인 파견고용의 경우"),
  ds: t("個人事業主派遣雇用の場合", "For dispatch employment by a sole proprietor", "개인사업주 파견고용의 경우"),
};

function sectorRules(group: "apply" | "renewal", grade: TokuteiginouGrade, sector: SswSector): RequirementRule[] {
  const grades: Grade[] = (grade === 0 ? [1, 2] : [grade]).filter((g): g is Grade => g === 1 || SSW_GRADE2_SECTORS.includes(sector));
  const found = new Map<string, { employment: SswEmployment; texts: readonly number[]; section: readonly number[]; required: boolean; grades: Grade[] }>();
  for (const g of grades) {
    for (const [employment, texts, mark, section = []] of SSW_SECTOR_ROWS[`${group}${g}.${sector}`] ?? []) {
      const id = `ssw_t3_${sector}_${texts.join("_")}`;
      const row = found.get(id);
      if (row) row.grades.push(g);
      else found.set(id, { employment, texts, section, required: mark === 1, grades: [g] });
    }
  }
  const farm = sector === "agriculture" || sector === "fishery";
  return [...found].map(([id, row]) => {
    const headings = [...row.section, ...row.texts.slice(0, -1)].map((i) => SSW_SECTOR_TEXTS[i]);
    const only = grade === 0 && row.grades.length === 1 ? ONLY[row.grades[0]] : undefined;
    // 場合分け・雇用形態・号で要否が変わる書類は、原本が○でも「確認」にする
    const required = row.required && !farm && !only && headings.length === 0 && row.employment === "";
    return rule(id, SSW_SECTOR_TEXTS[row.texts[row.texts.length - 1]], "organization", required ? "required" : "check", [
      only,
      ...headings,
      row.employment ? EMPLOYMENT_NOTE[row.employment] : farm ? FARM_NOTE : undefined,
      SECTOR_NOTE,
    ]);
  });
}

// 訳は読み込み時に登録する必要があるため、全分野ぶんを先に組み立てる
const SECTOR_RULES = new Map<string, RequirementRule[]>();
for (const group of ["apply", "renewal"] as const) {
  for (const grade of [0, 1, 2] as const) {
    for (const sector of SSW_SECTORS) {
      const rules = sectorRules(group, grade, sector);
      if (rules.length > 0) SECTOR_RULES.set(`${group}${grade}.${sector}`, rules);
    }
  }
}

/** 分野の書類の全規則（訳の確認の試験用） */
export const tokuteiginouAllSectorRules = (): RequirementRule[] => [...SECTOR_RULES.values()].flat();

/**
 * 特定技能の規則集合を、所属機関の区分と分野の入力に合わせて組み替える。
 * 特定技能以外の規則集合と、どちらも未選択の場合は、そのまま返す。
 */
export function tailorTokuteiginouRuleSet(ruleSet: RuleSet, input: { sswOrgType?: SswOrgType | ""; sswSector?: SswSector | "" }): RuleSet {
  const m = /^tokuteiginou([12]?)_(coe|change|renewal)$/.exec(ruleSet.id);
  if (!m) return ruleSet;
  const grade = Number(m[1] || 0) as TokuteiginouGrade;
  const group = m[2] === "renewal" ? "renewal" : "apply";
  const org = input.sswOrgType ? ORG_TABLE[input.sswOrgType] : undefined;
  const sector = input.sswSector ? SECTOR_RULES.get(`${group}${grade}.${input.sswSector}`) : undefined;
  if (!org && !sector) return ruleSet;
  const rules = ruleSet.rules.flatMap((r): RequirementRule[] => {
    if (r.id === "ssw_sector_table3") return sector ?? [r];
    if (!org || !r.id.startsWith("ssw_org_")) return [r];
    if (!(r.id in org)) return [];
    const built: RequirementRule = org[r.id] ? { ...r, level: "required" } : r;
    return [withNeeds(built, input.sswOrgType as SswOrgType, grade)];
  });
  return { ...ruleSet, rules };
}
