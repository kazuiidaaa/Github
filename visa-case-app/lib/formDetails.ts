import { KOGYO_TYPES, type KogyoType } from "./requirements/kogyoRules";
import { normalizeExpenses, type ExpenseItem } from "./caseExpenses";
import { sanitizePointChecks } from "./hspPoints";
import { isValidDate } from "./format";
import { jaT, type T } from "./i18n/jaT";
import { SSW_ORG_TYPES, type SswOrgType } from "./requirements/tokuteiginouRules";
import { SSW_SECTORS, type SswSector } from "./requirements/tokuteiginouSectors";
import type { ProcedureType } from "./types";

// 公式の在留期間更新許可申請書（技術・人文知識・国際業務）にあって、
// 申請人情報・雇用情報の既存項目にない入力項目。項目番号は公式様式のもの。
// 根拠：docs/official-forms-research.md（更新編）

export interface Relative {
  id: string;
  /** 続柄 */
  relationship: string;
  name: string;
  dateOfBirth: string;
  nationality: string;
  /** 勤務先名称・通学先名称 */
  workplace: string;
  /** 同居の有無 */
  livesTogether: "" | "yes" | "no";
  /** 在留カード番号または特別永住者証明書番号 */
  cardNumber: string;
}

export interface WorkEntry {
  id: string;
  /** 入社（YYYY-MM または YYYY-MM-DD） */
  joinedOn: string;
  /** 退社（在職中は空） */
  leftOn: string;
  employer: string;
}

/** 特定活動の種別（在留資格が特定活動のときだけ使う。種別ごとの必要書類は #299・#300） */
export const TOKUTEI_KATSUDO_TYPES = ["tokuteiKenkyu", "tokuteiJoho", "daigakuSotsugyo", "hspParent", "hspDomesticAccompany", "hspDomesticFamily", "hspDomesticFinance", "hspDomesticSpecial", "other"] as const;
export type TokuteiKatsudoType = (typeof TOKUTEI_KATSUDO_TYPES)[number];

/** 在留資格「医療」の申請人の区分（所属機関のカテゴリーとは別。doctor＝医師・歯科医師＝入管庁の案内の「カテゴリー1」、other＝それ以外＝「カテゴリー2」。在留資格が医療のときだけ使う） */
export const MEDICAL_APPLICANT_TYPES = ["doctor", "other"] as const;
export type MedicalApplicantType = (typeof MEDICAL_APPLICANT_TYPES)[number];

/** 在留資格「日本人の配偶者等」の申請人の身分（spouse＝日本人の配偶者、child＝日本人の実子・特別養子。入管庁の案内ページが身分ごとに分かれる。在留資格が日本人の配偶者等のときだけ使う） */
export const APPLICANT_IDENTITIES = ["spouse", "child"] as const;
export type ApplicantIdentity = (typeof APPLICANT_IDENTITIES)[number];
/**
 * 在留資格「定住者」の区分（入管庁の案内ページの種類1〜5・扶養者別の8つ。取得の書類の出し分けに使う。在留資格が定住者のときだけ使う）。
 * nikkei3＝日系3世／nikkei2Spouse＝日系2世の配偶者／nikkei3Spouse＝日系3世の配偶者／childPermanent＝実子（永住者・定住者・特別永住者が扶養）／
 * childJapaneseSpouse＝実子（日本人の配偶者が扶養）／childPermanentSpouse＝実子（永住者の配偶者が扶養）／adoptedJapanese＝養子（日本人が扶養）／adoptedPermanent＝養子（永住者・定住者・特別永住者が扶養）
 */
export const TEIJUSHA_TYPES = [
  "nikkei3",
  "nikkei2Spouse",
  "nikkei3Spouse",
  "childPermanent",
  "childJapaneseSpouse",
  "childPermanentSpouse",
  "adoptedJapanese",
  "adoptedPermanent",
] as const;
export type TeijushaType = (typeof TEIJUSHA_TYPES)[number];

/**
 * 在留資格「留学」の入学先の種類（入管庁が、入学先の種類・適正校の区分ごとに提出書類一覧表を掲載している。在留資格が留学のときだけ使う）。
 * univ-approved＝大学等（適正校クラスⅠ又はⅡ）／univ-nonapproved＝大学等（適正校の通知を受けていない）／vocational-class1・2＝専修学校・各種学校等（クラスⅠ・Ⅱ）／
 * vocational-nonapproved＝専修学校・各種学校等（通知を受けていない）／japanese-nonapproved・class1・class2＝告示日本語教育機関及び認定日本語教育機関（通知を受けていない・クラスⅠ・Ⅱ）／highschool-below＝高等学校・中学校・小学校。
 * 入管庁のページは、認定・変更・更新・取得のすべてで、この9区分の一覧表を掲載している。手元に資料がある組み合わせは lib/requirements/ryugakuSheets.ts
 */
export const SCHOOL_TYPES = [
  "univ-approved",
  "univ-nonapproved",
  "vocational-class1",
  "vocational-class2",
  "vocational-nonapproved",
  "japanese-nonapproved",
  "japanese-class1",
  "japanese-class2",
  "highschool-below",
] as const;
export type SchoolType = (typeof SCHOOL_TYPES)[number];

/**
 * 永住許可申請（手続種別 permanent）の、提出書類一覧表の区分（入管庁の案内ページ「永住許可申請１」の4つのチェックシート）。
 * 現在の在留資格が「日本人の配偶者等」か「永住者の配偶者等」のときだけ使う。
 * nihonjinSpouse＝日本人の配偶者／nihonjinChild＝日本人の実子（特別養子縁組を含む）／eijushaSpouse＝永住者又は特別永住者の配偶者／eijushaChild＝永住者又は特別永住者の実子
 */
export const EIJUU_TYPES = ["nihonjinSpouse", "nihonjinChild", "eijushaSpouse", "eijushaChild"] as const;
export type EijuuType = (typeof EIJUU_TYPES)[number];

/**
 * 定住者（日系3世）の在留期間更新許可申請の、更新の回数（入管庁の提出書類一覧が「初めて更新許可申請を行う場合」と「2回目以降の更新許可申請を行う場合」で別のシートのため）。
 * first＝初めての更新／second＝2回目以降の更新。在留資格が定住者・区分が日系3世の更新のときだけ使う。
 */
export const RENEWAL_TIMES = ["first", "second"] as const;
export type RenewalTimes = (typeof RENEWAL_TIMES)[number];

/** 書類の要否を分ける質問。規則の ask がこの値を指す */
export const CONDITION_KEYS = [
  "nhiNow",
  "nhiPast",
  "pensionNow",
  "dispatched",
  "jobChangeFirstRenewal",
  "corporation",
  "proxy",
  "payerSelf",
  "payerOther",
  "myanmar",
  "abroadTraining",
  "broker",
  "particleBeam",
  "simultaneous",
  "variableHours",
  "fullEntrust",
  "formerTrainee",
  "pointRoute",
  "jskipRoute",
  "hspJskip",
  "contribution",
  "withholdingExempt",
  "manages",
  "vocationalGraduate",
  "pledgedBefore",
  "arrears",
  "wageRules",
  "notifiedMarriage",
  "notifiedBirth",
  "notifiedDeath",
  "nikkeiDependent",
  "researchStudent",
  "auditStudent",
  "nightGraduate",
  "scholarship",
  "highSchool",
  "elementaryJunior",
  "exchangePlan",
  "firstSswThisYear",
  "onlineAsCategory2",
  "careerCook",
  "careerThaiCook",
  "careerSpecialSkill",
  "careerPilot",
  "careerSportsInstructor",
  "careerSommelier",
  "expertGuidance",
  "specialScholarshipStudent",
  "minorUnderHomeLaw",
  "minorLivingAlone",
  "deniedBefore",
  "recognitionCertificate",
  "wantsFiveYears",
  "cohabitant",
  "adoptionNotInRegister",
  "sswGrade2",
  "socialByCertificate",
  "sswOmitAccepted",
  "sswPensionByReceipts",
  "sswFiledTaxPayment",
  "sswFiledTaxAssessment",
  "sswFiledSlip",
  "sswFiledHealthInsurance",
  "sswFiledNhiPayment",
  "sswFiledPensionRecord",
  "sswFiledPensionPayment",
  "supportArrangementChanged",
  "partTimeOverYear",
  "notifiedMarriageAncestors",
  "notifiedDeathAncestors",
  "notifiedBirthSelf",
  // 特定技能の第2表（支援体制①②③、労働保険・社会保険の適用事業所、業務執行に関与しない役員）
  "sswSupportTrackRecord",
  "sswSupportConsultation",
  "sswSupportEquivalent",
  "sswLaborInsured",
  "sswSocialInsured",
  "sswUninvolvedOfficer",
  "japaneseStudyYear",
  "paymentSpecialRule",
  "healthInsuranceNow",
  // 注記の文言どおりの条件（conditions.ts の EXACT_NOTES・NOTE_ASKS）
  "researchTransfer",
  "noPassport",
  "agentSubmits",
  "adoptedInJapan",
  "criminalRecordNeverSubmitted",
  "professorNowPartTime",
  "notDoctorDentist",
  "careerInDispatchLetter",
  "cannotProveTaxPayment",
  "cannotProveInsurancePayment",
  "omitAs80Points",
  "employerNow",
  "jskipConfirmedYear",
  "guidedOnWork",
  "workIncomeForCosts",
  "payerInJapan",
  "newScholarship",
  "newScholarshipNotGov",
  "universityOrVocational",
  // 永住の住民税（特別徴収でない期間）と社会保険の事業主の期間。対象期間ごとに別の質問
  "taxNotWithheld1y",
  "taxNotWithheld3y",
  "taxNotWithheld5y",
  "socialEmployer1y",
  "socialEmployer2y",
  // 特定活動（高度専門職外国人の親・家事使用人）
  "hspChildUnder7",
  "hspPregnant",
  "hspRelativeEmployer",
] as const;
export type ConditionKey = (typeof CONDITION_KEYS)[number];
/** 書類が要るための条件の1つ（質問 key の答えが is のとき満たす） */
export interface Need {
  key: ConditionKey;
  is: "yes" | "no";
}

export interface FormDetails {
  // 申請人等作成用1
  /** 出生地（変更・認定・取得の各様式にあり、更新様式にはない） */
  placeOfBirth: string;
  maritalStatus: "" | "married" | "single";
  occupation: string;
  homeAddress: string;
  phone: string;
  mobilePhone: string;
  passportNumber: string;
  passportExpiry: string;
  periodOfStay: string;
  desiredPeriod: string;
  /** 更新の理由（更新様式の項目14。変更様式では changeReason を使う） */
  renewalReason: string;
  /** 変更の理由（変更様式の項目14） */
  changeReason: string;
  criminalRecord: "" | "none" | "yes";
  criminalDetail: string;
  relativesPresent: "" | "yes" | "no";
  relatives: Relative[];
  // 申請人等作成用2（N）
  branchName: string;
  workPhone: string;
  educationPlace: "" | "japan" | "foreign";
  educationLevel: string;
  schoolName: string;
  graduationDate: string;
  majorField: string;
  itQualification: string;
  workHistory: WorkEntry[];
  legalRepName: string;
  legalRepRelationship: string;
  legalRepAddress: string;
  legalRepPhone: string;
  agentName: string;
  agentAddress: string;
  agentAffiliation: string;
  agentPhone: string;
  // 所属機関等作成用1・2（N）
  corporateNumber: string;
  employmentInsuranceNumber: string;
  orgPhone: string;
  annualSales: string;
  foreignStaffCount: string;
  experienceYears: string;
  positionTitle: string;
  occupationCode: string;
  dispatchName: string;
  dispatchCorporateNumber: string;
  dispatchBranchName: string;
  dispatchInsuranceNumber: string;
  dispatchAddress: string;
  dispatchPhone: string;
  dispatchCapital: string;
  dispatchAnnualSales: string;
  dispatchPeriod: string;
  /** 特定活動の種別。"" は未選択（この項目がない既存の案件も ""） */
  tokuteiKatsudoType: "" | TokuteiKatsudoType;
  /** 書類の要否を分ける質問（当てはまるか）への回答。未回答の質問はキーを持たない */
  conditions: Partial<Record<ConditionKey, "yes" | "no">>;
  /** 在留資格「医療」の申請人の区分。"" は未選択（この項目がない既存の案件も ""） */
  medicalApplicantType: "" | MedicalApplicantType;
  /** 在留資格「日本人の配偶者等」の申請人の身分。"" は未選択（この項目がない既存の案件も ""） */
  applicantIdentity: "" | ApplicantIdentity;
  /** 在留資格「定住者」の区分。"" は未選択（この項目がない既存の案件も ""） */
  teijushaType: "" | TeijushaType;
  /** 在留資格「留学」の入学先の種類。"" は未選択（この項目がない既存の案件も ""） */
  schoolType: "" | SchoolType;
  /** 永住許可申請の提出書類一覧表の区分。"" は未選択（この項目がない既存の案件も ""） */
  eijuuType: "" | EijuuType;
  /** 定住者（日系3世）の更新が、初めてか2回目以降か。"" は未選択（この項目がない既存の案件も ""） */
  renewalTimes: "" | RenewalTimes;
  /** 特定技能の所属機関の区分（第2表の1・2・3）と分野（第3表）。在留資格が特定技能のときだけ使う */
  sswOrgType: "" | SswOrgType;
  sswSector: "" | SswSector;
  /** 興行の活動の区分（チェックシートの表。認定・変更だけ使う） */
  kogyoType: "" | KogyoType;
  // 在留資格取得許可申請（別記第三十六号様式）固有の項目。根拠：docs/official-forms-research.md（取得編）
  /** 11 在留資格取得の事由 */
  acquisitionCause: "" | "birth" | "nationalityLoss" | "other";
  /** 11 その他の場合の内容 */
  acquisitionCauseOther: string;
  /** 12 在留の理由 */
  stayPurpose: string;
  /** 16 在日身元保証人又は連絡先 (1) 氏名 */
  guarantorName: string;
  /** 16 (2) 本人との関係 */
  guarantorRelationship: string;
  /** 16 (3) 住所 */
  guarantorAddress: string;
  /** 16 電話番号 */
  guarantorPhone: string;
  /** 16 携帯電話番号 */
  guarantorMobilePhone: string;

  // 在留資格認定証明書交付申請（別記第六号の三様式）に固有の項目（Issue #85）。
  // 根拠：docs/official-forms-research.md（認定編）
  /** 9 日本における連絡先 */
  contactInJapan: string;
  /** 12 入国予定年月日 */
  plannedEntryDate: string;
  /** 13 上陸予定港 */
  portOfEntry: string;
  /** 14 滞在予定期間 */
  plannedStay: string;
  /** 15 同伴者の有無 */
  accompanied: "" | "yes" | "no";
  /** 16 査証申請予定地 */
  visaApplicationPlace: string;
  /** 17 過去の出入国歴（有無・回数・直近の出入国の年月日） */
  entryHistory: "" | "yes" | "no";
  entryHistoryCount: string;
  entryHistoryLastFrom: string;
  entryHistoryLastTo: string;
  /** 18 過去の在留資格認定証明書交付申請歴（有無・回数・うち不交付となった回数） */
  coeHistory: "" | "yes" | "no";
  coeHistoryCount: string;
  coeHistoryNonIssuedCount: string;
  /** 20 退去強制又は出国命令による出国の有無（有無・回数・直近の送還歴） */
  deportationHistory: "" | "yes" | "no";
  deportationCount: string;
  deportationLastDate: string;
  /** 高度専門職の「行う活動」（使う様式の選択に使う。lib/hspForm.ts。Issue #181） */
  hspActivity: string;
  /** 高度専門職のポイント計算表で使うシート（A＝1号イ、B＝1号ロ、C＝1号ハ）。号が未選択・2号のとき、ここで選ぶ（lib/hspPoints.ts。Issue #186） */
  hspPointSheet: string;
  /** ポイント計算表で選んだチェック欄（「シート:行」。例：「B:20」）。表の項目は lib/hspPointRows.ts */
  hspPointChecks: string[];
  /** 事務所内の費用の控え（lib/caseExpenses.ts）。公式様式・依頼者向けの出力へは出さない（withoutOfficeOnly） */
  expenses: ExpenseItem[];
  /** 案件の事務所経費の予算（円） */
  expenseBudget: string;
}

export const EMPTY_FORM_DETAILS: FormDetails = {
  placeOfBirth: "",
  maritalStatus: "",
  occupation: "",
  homeAddress: "",
  phone: "",
  mobilePhone: "",
  passportNumber: "",
  passportExpiry: "",
  periodOfStay: "",
  desiredPeriod: "",
  renewalReason: "",
  changeReason: "",
  criminalRecord: "",
  criminalDetail: "",
  relativesPresent: "",
  relatives: [],
  branchName: "",
  workPhone: "",
  educationPlace: "",
  educationLevel: "",
  schoolName: "",
  graduationDate: "",
  majorField: "",
  itQualification: "",
  workHistory: [],
  legalRepName: "",
  legalRepRelationship: "",
  legalRepAddress: "",
  legalRepPhone: "",
  agentName: "",
  agentAddress: "",
  agentAffiliation: "",
  agentPhone: "",
  corporateNumber: "",
  employmentInsuranceNumber: "",
  orgPhone: "",
  annualSales: "",
  foreignStaffCount: "",
  experienceYears: "",
  positionTitle: "",
  occupationCode: "",
  dispatchName: "",
  dispatchCorporateNumber: "",
  dispatchBranchName: "",
  dispatchInsuranceNumber: "",
  dispatchAddress: "",
  dispatchPhone: "",
  dispatchCapital: "",
  dispatchAnnualSales: "",
  dispatchPeriod: "",
  tokuteiKatsudoType: "",
  conditions: {},
  medicalApplicantType: "",
  applicantIdentity: "",
  teijushaType: "",
  schoolType: "",
  eijuuType: "",
  renewalTimes: "",
  sswOrgType: "",
  sswSector: "",
  kogyoType: "",
  acquisitionCause: "",
  acquisitionCauseOther: "",
  hspActivity: "",
  hspPointSheet: "",
  hspPointChecks: [],
  stayPurpose: "",
  guarantorName: "",
  guarantorRelationship: "",
  guarantorAddress: "",
  guarantorPhone: "",
  guarantorMobilePhone: "",

  contactInJapan: "",
  plannedEntryDate: "",
  portOfEntry: "",
  plannedStay: "",
  accompanied: "",
  visaApplicationPlace: "",
  entryHistory: "",
  entryHistoryCount: "",
  entryHistoryLastFrom: "",
  entryHistoryLastTo: "",
  coeHistory: "",
  coeHistoryCount: "",
  coeHistoryNonIssuedCount: "",
  deportationHistory: "",
  deportationCount: "",
  deportationLastDate: "",
  expenses: [],
  expenseBudget: "",
};

export const EDUCATION_LEVELS = [
  "大学院（博士）",
  "大学院（修士）",
  "大学",
  "短期大学",
  "専門学校",
  "高等学校",
  "中学校",
  "その他",
] as const;

/** 保存済みの値（古い形式・欠けた項目を含む）を、現行の形式へ補う */
export function normalizeFormDetails(raw: unknown): FormDetails {
  const r = (raw && typeof raw === "object" ? raw : {}) as Partial<FormDetails>;
  const merged = { ...EMPTY_FORM_DETAILS, ...r };
  return {
    ...merged,
    relatives: Array.isArray(r.relatives) ? r.relatives : [],
    workHistory: Array.isArray(r.workHistory) ? r.workHistory : [],
    hspPointChecks: sanitizePointChecks(r.hspPointChecks),
    conditions: Object.fromEntries(
      CONDITION_KEYS.flatMap((k) => {
        const v = r.conditions?.[k];
        return v === "yes" || v === "no" ? [[k, v]] : [];
      }),
    ),
    tokuteiKatsudoType: (TOKUTEI_KATSUDO_TYPES as readonly unknown[]).includes(r.tokuteiKatsudoType) ? (r.tokuteiKatsudoType as TokuteiKatsudoType) : "",
    medicalApplicantType: (MEDICAL_APPLICANT_TYPES as readonly unknown[]).includes(r.medicalApplicantType) ? (r.medicalApplicantType as MedicalApplicantType) : "",
    applicantIdentity: (APPLICANT_IDENTITIES as readonly unknown[]).includes(r.applicantIdentity) ? (r.applicantIdentity as ApplicantIdentity) : "",
    teijushaType: (TEIJUSHA_TYPES as readonly unknown[]).includes(r.teijushaType) ? (r.teijushaType as TeijushaType) : "",
    schoolType: (SCHOOL_TYPES as readonly unknown[]).includes(r.schoolType) ? (r.schoolType as SchoolType) : "",
    eijuuType: (EIJUU_TYPES as readonly unknown[]).includes(r.eijuuType) ? (r.eijuuType as EijuuType) : "",
    renewalTimes: (RENEWAL_TIMES as readonly unknown[]).includes(r.renewalTimes) ? (r.renewalTimes as RenewalTimes) : "",
    sswOrgType: (SSW_ORG_TYPES as readonly unknown[]).includes(r.sswOrgType) ? (r.sswOrgType as SswOrgType) : "",
    sswSector: (SSW_SECTORS as readonly unknown[]).includes(r.sswSector) ? (r.sswSector as SswSector) : "",
    kogyoType: (KOGYO_TYPES as readonly unknown[]).includes(r.kogyoType) ? (r.kogyoType as KogyoType) : "",
    expenses: normalizeExpenses(r.expenses),
    expenseBudget: typeof r.expenseBudget === "string" ? r.expenseBudget : "",
  };
}

/** 事務所内だけの項目（費用・予算）を空にした写し。公式様式の差し込み・生成文書の入力の控えに使う */
export function withoutOfficeOnly(f: FormDetails): FormDetails {
  return { ...f, expenses: [], expenseBudget: "" };
}

export type FormDetailsErrors = Partial<Record<keyof FormDetails, string>>;

// ---------------------------------------------------------------------------
// 手続種別ごとの項目番号表（Issue #83 で新設）
//
// 公式様式は手続種別ごとに項目番号・項目名が異なる（例：変更様式は項目5に「出生地」があり、
// 以降が更新様式より1つ繰り下がる）。画面（FormDetailsForm）は、番号・名称を直接書かず、
// ここの FormLayout から取得する。FormLayout に項目名がないフィールドは、その手続では表示しない。
//
// 新しい様式は、FORM_LAYOUTS に自分の手続種別の1エントリを追加するだけでよい（取得は #87 で追加）。
// 追加の手順は docs/official-forms-research.md（変更編） の「項目番号表の仕組み」。
// ---------------------------------------------------------------------------

export type FormFieldKey = keyof FormDetails;

/** 画面の区切り（見出し）。様式ごとに項番の範囲が異なりうるため、表で持つ */
export type FormSectionKey = "applicant1" | "relatives" | "applicant2" | "workHistory" | "organization";

// 様式にない項目・セクションを表示しない仕組み（認定・取得が使う）:
// - labels に項目名がないフィールドは描画しない。
// - sectionTitles に見出しがないセクションは、セクションごと描画しない。
// - 学歴の区分（educationLevel）は、labels に項目名がなければ描画しない。

export interface FormLayout {
  /** 様式名（画面の説明文に表示） */
  formName: string;
  /** 様式の識別（出典・調査報告との対応用） */
  formId: string;
  /** 見出し。ここにないセクションは、この手続の画面に表示しない（職歴・所属機関等を持たない様式など） */
  sectionTitles: Partial<Record<FormSectionKey, string>>;
  /** 項目名（番号付き）。ここにないフィールドは、この手続の画面に表示しない */
  labels: Partial<Record<FormFieldKey, string>>;
  /**
   * 「希望する在留資格」のように、案件情報（CaseRecord.targetStatus）を表示のみする項目の名称。
   * 指定した手続では、入力欄を設けず、案件情報の値を表示する（二重入力を避ける）
   */
  desiredStatusLabel?: string;
  /** desiredStatusLabel の項目が参照する、案件情報の入力欄の名称（ヒント文に表示）。省略時は「希望する在留資格」 */
  desiredStatusCaseLabel?: string;
  /** 在日親族・同居者の「同居の有無」の列名。様式により「同居予定の有無」となる。省略時は「同居の有無」 */
  livesTogetherLabel?: string;
}

/**
 * 番号を含まない項目名。どの様式でも項目名が同じ（所属機関等作成用の「3 (x)」は様式間で共通の番号）。
 * 番号が様式ごとに異なる項目は、ここではなく、各様式の FormLayout.labels に書く。
 */
const UNNUMBERED_LABELS: Partial<Record<FormFieldKey, string>> = {
  agentName: "取次者 氏名",
  agentAddress: "取次者 住所",
  agentAffiliation: "取次者 所属機関等",
  agentPhone: "取次者 電話番号",
  corporateNumber: "3 (2) 法人番号（13桁）",
  employmentInsuranceNumber: "3 (4) 雇用保険適用事業所番号（11桁）",
  orgPhone: "3 (6) 電話番号",
  annualSales: "3 (8) 年間売上高（直近年度）",
  foreignStaffCount: "3 (9) 外国人職員数",
};

/** 更新・変更で番号・名称が共通の項目（項目10以降、および所属機関等作成用・申請人等作成用2）。認定は番号が異なるため使わない */
const COMMON_LABELS: Partial<Record<FormFieldKey, string>> = {
  ...UNNUMBERED_LABELS,
  passportNumber: "10 (1) 旅券番号",
  passportExpiry: "10 (2) 旅券の有効期限",
  periodOfStay: "11 現に有する在留期間",
  desiredPeriod: "13 希望する在留期間",
  criminalRecord: "15 犯罪を理由とする処分を受けたことの有無",
  criminalDetail: "15 具体的内容",
  branchName: "17 勤務先 支店・事業所名",
  workPhone: "17 (3) 勤務先 電話番号",
  educationPlace: "18 (1) 最終学歴の所在",
  educationLevel: "18 (2) 学歴の区分",
  schoolName: "18 (3) 学校名",
  graduationDate: "18 (4) 卒業年月日",
  majorField: "19 専攻・専門分野",
  itQualification: "20 情報処理技術者資格又は試験合格",
  legalRepName: "22 代理人 氏名（法定代理人による申請の場合）",
  legalRepRelationship: "22 本人との関係",
  legalRepAddress: "22 代理人 住所",
  legalRepPhone: "22 代理人 電話番号",
  experienceYears: "7 実務経験年数",
  positionTitle: "8 職務上の地位（役職名）",
  occupationCode: "9 職種（別紙「職種一覧」の番号）",
  dispatchName: "11 派遣先等 (1) 名称",
  dispatchCorporateNumber: "11 (2) 法人番号",
  dispatchBranchName: "11 (3) 支店・事業所名",
  dispatchInsuranceNumber: "11 (4) 雇用保険適用事業所番号",
  dispatchAddress: "11 (6) 所在地",
  dispatchPhone: "11 (6) 電話番号",
  dispatchCapital: "11 (7) 資本金",
  dispatchAnnualSales: "11 (8) 年間売上高",
  dispatchPeriod: "11 (9) 派遣予定期間",
};

const COMMON_SECTION_TITLES = {
  relatives: "16 在日親族及び同居者",
  applicant2: "申請人等作成用2（N）（項番17〜22）",
  workHistory: "21 職歴（外国におけるものを含む）",
  organization: "所属機関等作成用1・2（N）",
} as const;

const RENEWAL_LAYOUT: FormLayout = {
  formName: "在留期間更新許可申請書",
  formId: "930004094/930004095",
  sectionTitles: { ...COMMON_SECTION_TITLES, applicant1: "申請人等作成用1（項番5〜15）" },
  labels: {
    ...COMMON_LABELS,
    maritalStatus: "5 配偶者の有無",
    occupation: "6 職業",
    homeAddress: "7 本国における居住地",
    phone: "9 電話番号",
    mobilePhone: "9 携帯電話番号",
    renewalReason: "14 更新の理由",
  },
};

/** 別記第三十号様式。項目5に「出生地」があり、配偶者の有無以降が1つ繰り下がる。電話番号は項目9（住居地）の欄内 */
const CHANGE_LAYOUT: FormLayout = {
  formName: "在留資格変更許可申請書",
  formId: "930004065",
  sectionTitles: { ...COMMON_SECTION_TITLES, applicant1: "申請人等作成用1（項番5〜15）" },
  labels: {
    ...COMMON_LABELS,
    placeOfBirth: "5 出生地",
    maritalStatus: "6 配偶者の有無",
    occupation: "7 職業",
    homeAddress: "8 本国における居住地",
    phone: "9 電話番号（住居地の欄）",
    mobilePhone: "9 携帯電話番号（住居地の欄）",
    changeReason: "14 変更の理由",
  },
  desiredStatusLabel: "13 希望する在留資格",
  desiredStatusCaseLabel: "変更後の在留資格",
};

/**
 * 別記第六号の三様式（Issue #85）。海外から呼び寄せる申請のため、更新・変更と項番が大きく異なる
 * （申請人等作成用2は22〜27、所属機関等作成用の実務経験年数以降は8・9・10・12）。
 * COMMON_LABELS は展開せず、原本（docs/official/coe-application-form_930004030.xlsx）の項番を直接書く。
 */
const COE_LAYOUT: FormLayout = {
  formName: "在留資格認定証明書交付申請書",
  formId: "930004030",
  sectionTitles: {
    applicant1: "申請人等作成用1（項番5〜20）",
    relatives: "21 在日親族（父・母・配偶者・子・兄弟姉妹・祖父母・叔(伯)父・叔(伯)母など）及び同居者",
    applicant2: "申請人等作成用2（N）（項番22〜27）",
    workHistory: "26 職歴（外国におけるものを含む）",
    organization: "所属機関等作成用1・2（N）",
  },
  labels: {
    ...UNNUMBERED_LABELS,
    placeOfBirth: "5 出生地",
    maritalStatus: "6 配偶者の有無",
    occupation: "7 職業",
    homeAddress: "8 本国における居住地",
    contactInJapan: "9 日本における連絡先",
    phone: "9 電話番号（連絡先の欄）",
    mobilePhone: "9 携帯電話番号（連絡先の欄）",
    passportNumber: "10 (1) 旅券番号",
    passportExpiry: "10 (2) 旅券の有効期限",
    plannedEntryDate: "12 入国予定年月日",
    portOfEntry: "13 上陸予定港",
    plannedStay: "14 滞在予定期間",
    accompanied: "15 同伴者の有無",
    visaApplicationPlace: "16 査証申請予定地",
    entryHistory: "17 過去の出入国歴",
    entryHistoryCount: "17 回数",
    entryHistoryLastFrom: "17 直近の出入国歴（入国年月日）",
    entryHistoryLastTo: "17 直近の出入国歴（出国年月日）",
    coeHistory: "18 過去の在留資格認定証明書交付申請歴",
    coeHistoryCount: "18 回数",
    coeHistoryNonIssuedCount: "18 うち不交付となった回数",
    criminalRecord: "19 犯罪を理由とする処分を受けたことの有無",
    criminalDetail: "19 具体的内容",
    deportationHistory: "20 退去強制又は出国命令による出国の有無",
    deportationCount: "20 回数",
    deportationLastDate: "20 直近の送還歴（年月日）",
    branchName: "22 勤務先 支店・事業所名",
    workPhone: "22 (3) 勤務先 電話番号",
    educationPlace: "23 (1) 最終学歴の所在",
    educationLevel: "23 (2) 学歴の区分",
    schoolName: "23 (3) 学校名",
    graduationDate: "23 (4) 卒業年月日",
    majorField: "24 専攻・専門分野",
    itQualification: "25 情報処理技術者資格又は試験合格",
    legalRepName: "27 申請人、法定代理人、法第7条の2第2項に規定する代理人 (1) 氏名",
    legalRepRelationship: "27 (2) 本人との関係",
    legalRepAddress: "27 (3) 住所",
    legalRepPhone: "27 電話番号",
    experienceYears: "8 実務経験年数",
    positionTitle: "9 職務上の地位（役職名）",
    occupationCode: "10 職種（別紙「職種一覧」の番号）",
    dispatchName: "12 派遣先等 (1) 名称",
    dispatchCorporateNumber: "12 (2) 法人番号",
    dispatchBranchName: "12 (3) 支店・事業所名",
    dispatchInsuranceNumber: "12 (4) 雇用保険適用事業所番号",
    dispatchAddress: "12 (6) 所在地",
    dispatchPhone: "12 (6) 電話番号",
    dispatchCapital: "12 (7) 資本金",
    dispatchAnnualSales: "12 (8) 年間売上高",
    dispatchPeriod: "12 (9) 派遣予定期間",
  },
  desiredStatusLabel: "11 入国目的",
  livesTogetherLabel: "同居予定の有無",
};

/**
 * 別記第三十六号様式（Issue #87）。用紙は1枚で、職歴・所属機関等・学歴の欄はない（sectionTitles に書かず、表示しない）。
 * 項番は更新・変更と異なる（出生地5、取得の事由11、在留の理由12、身元保証人16、代理人17）。
 * COMMON_LABELS は展開せず、原本（docs/official/acquisition-application-form_930004121.xlsx）の項番を直接書く。
 * 代理人（17）の携帯電話番号は、項目を追加しない（docs/official-forms-research.md（取得編） の3章）。
 */
const ACQUISITION_LAYOUT: FormLayout = {
  formName: "在留資格取得許可申請書",
  formId: "930004121",
  sectionTitles: {
    applicant1: "申請人等作成用（項番5〜14）",
    relatives: "15 在日親族及び同居者",
    applicant2: "申請人等作成用（項番16・17、取次者）",
  },
  labels: {
    ...UNNUMBERED_LABELS,
    placeOfBirth: "5 出生地",
    maritalStatus: "6 配偶者の有無",
    occupation: "7 職業",
    homeAddress: "8 本国における居住地",
    phone: "9 電話番号（住居地の欄）",
    mobilePhone: "9 携帯電話番号（住居地の欄）",
    passportNumber: "10 (1) 旅券番号",
    passportExpiry: "10 (2) 旅券の有効期限",
    acquisitionCause: "11 在留資格取得の事由",
    acquisitionCauseOther: "11 その他の内容",
    stayPurpose: "12 在留の理由",
    desiredPeriod: "13 在留期間（希望する在留資格に対する期間）",
    criminalRecord: "14 犯罪を理由とする処分を受けたことの有無",
    criminalDetail: "14 具体的内容",
    guarantorName: "16 (1) 在日身元保証人又は連絡先 氏名",
    guarantorRelationship: "16 (2) 本人との関係",
    guarantorAddress: "16 (3) 住所",
    guarantorPhone: "16 電話番号",
    guarantorMobilePhone: "16 携帯電話番号",
    legalRepName: "17 (1) 代理人 氏名（法定代理人による申請の場合）",
    legalRepRelationship: "17 (2) 本人との関係",
    legalRepAddress: "17 (3) 代理人 住所",
    legalRepPhone: "17 電話番号",
  },
  desiredStatusLabel: "13 希望する在留資格",
};

/** 手続種別ごとの項目番号表。未対応の手続種別（その他）は、従来どおり更新様式の表記で表示する */
export const FORM_LAYOUTS: Partial<Record<ProcedureType, FormLayout>> = {
  renewal: RENEWAL_LAYOUT,
  change: CHANGE_LAYOUT,
  coe: COE_LAYOUT,
  acquisition: ACQUISITION_LAYOUT,
};

export function getFormLayout(procedureType: ProcedureType): FormLayout {
  return FORM_LAYOUTS[procedureType] ?? RENEWAL_LAYOUT;
}

/** 日付の形式を確認する項目。入力エラーの要約には、画面と同じ様式別の項目名（FormLayout.labels）を使う */
export const DATE_FIELD_KEYS = [
  "passportExpiry",
  "graduationDate",
  "plannedEntryDate",
  "entryHistoryLastFrom",
  "entryHistoryLastTo",
  "deportationLastDate",
] as const satisfies readonly FormFieldKey[];


/**
 * 日付の形式のみ確認する（公式様式の項目は、確定の前提としない）。
 * layout を渡すと、その様式で表示しない項目（labels にないもの）は確認しない
 * （画面にない項目の誤りで、保存できなくなることを避ける）。
 */
export function validateFormDetails(f: FormDetails, layout?: FormLayout, t: T = jaT): FormDetailsErrors {
  const errors: FormDetailsErrors = {};
  for (const k of DATE_FIELD_KEYS) {
    if (layout && !layout.labels[k]) continue;
    if (f[k] && !isValidDate(f[k])) errors[k] = t("caseForm.dateInvalid");
  }
  return errors;
}

/**
 * 保存は妨げないが、確認を促す注意（エラーではない）。
 * 直近の出入国歴で、入国年月日が出国年月日より後になっている場合。
 */
export function getFormDetailsWarnings(f: FormDetails, t: T = jaT): string[] {
  const warnings: string[] = [];
  const { entryHistoryLastFrom: from, entryHistoryLastTo: to } = f;
  if (from && to && isValidDate(from) && isValidDate(to) && from > to) {
    warnings.push(t("caseForm.warnEntryDates"));
  }
  return warnings;
}

export function isYearMonthOrDate(v: string): boolean {
  return v === "" || /^\d{4}-(0[1-9]|1[0-2])$/.test(v) || isValidDate(v);
}
