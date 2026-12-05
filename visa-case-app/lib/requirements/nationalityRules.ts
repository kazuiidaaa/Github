// 国籍で要否が変わる書類（入国前結核スクリーニングの結核非発病証明書・特定技能の二国間取決の書類）。
// 国籍は自由入力のため、表記のゆれを吸収して国・地域コードに直す。未入力・判別できないときは要確認のまま残す（黙って不要にしない）。
// 結核の原文は厚労省のガイドライン（令和8年9月25日改正）と Q&A（下の TB_SOURCES。照合 2026-12-06）。
// 居住国・在留期間・事業の対象外など、案件の入力にない条件で決まるため、対象国籍でも「要確認」にして条件を注記に書く。
// 変更・更新での提出は原文に定めがないため、認定だけに出す。
// 英語・韓国語は仮訳（lib/i18n/ruleTexts.ts が NATIONALITY_TRANSLATIONS を取り込む）。
import type { CaseRecord } from "../types";
import { categoryRangeOf, type RequirementRule, type RuleSet, type RuleSource } from "./rules";
import { BILATERAL_COUNTRIES } from "./tokuteiginouRules";

/** 比較用に正規化する（全角/半角・大小文字・空白と記号・末尾の「国籍」「人」を吸収） */
function normalize(value: string): string {
  return value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\s・･.,、。'’()（）「」-]/g, "")
    .replace(/(国籍|人)$/, "");
}

/** 対象国の別名（公式名・形容詞形・ISO の3文字コードなど）。国・地域名そのものは下の Intl で日英韓を引く */
const ALIASES: Record<string, string[]> = {
  PH: ["フィリピン共和国", "the philippines", "republic of the philippines", "philippine", "filipino", "filipina", "phl"],
  NP: ["ネパール連邦民主共和国", "federal democratic republic of nepal", "nepali", "nepalese", "npl"],
  VN: ["ヴェトナム", "ベトナム社会主義共和国", "viet nam", "socialist republic of viet nam", "socialist republic of vietnam", "vietnamese", "越南", "vnm"],
  ID: ["インドネシア共和国", "republic of indonesia", "indonesian", "idn"],
  KH: ["カンボジア王国", "kingdom of cambodia", "cambodian", "kampuchea", "khm"],
  TH: ["タイ王国", "kingdom of thailand", "thai", "tha"],
};

const NAME_TO_CODE: Map<string, string> = (() => {
  const map = new Map<string, string>();
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  for (const lang of ["ja", "en", "ko"]) {
    const names = new Intl.DisplayNames([lang], { type: "region", fallback: "none" });
    for (const a of letters) {
      for (const b of letters) {
        if (a + b === "ZZ") continue; // 「不明な地域」
        const name = names.of(a + b);
        if (name) map.set(normalize(name), a + b);
      }
    }
  }
  for (const [code, aliases] of Object.entries(ALIASES)) for (const alias of aliases) map.set(normalize(alias), code);
  return map;
})();

/** 国籍の自由入力から、国・地域コード（ISO 3166-1 の2文字）を返す。未入力・判別できないときは undefined */
export function countryCodeOf(nationality: string): string | undefined {
  const key = normalize(nationality);
  return key === "" ? undefined : NAME_TO_CODE.get(key);
}

/** 訳表（キーは日本語の原文） */
export const NATIONALITY_TRANSLATIONS: Record<string, readonly [en: string, ko: string]> = {};
type Text = readonly [ja: string, en: string, ko: string];
function T(ja: string, en: string, ko: string): string {
  NATIONALITY_TRANSLATIONS[ja] = [en, ko];
  return ja;
}
const joinT = (...parts: Text[]): string => T(parts.map((p) => p[0]).join("。"), parts.map((p) => p[1]).join(". "), parts.map((p) => p[2]).join(". "));

// ---- 入国前結核スクリーニング ----
const TB_CHECKED_AT = "2026-12-06";
/** 提出義務の開始日（申請日で判断する。Q&A の Q6・Q21）。ミャンマー・中国は開始日未定のため入れない */
const TB_START: Record<string, string> = { PH: "2025-06-23", NP: "2025-06-23", VN: "2025-09-01", ID: "2027-01-04" };
const TB_NAME = T("結核非発病証明書（入国前結核スクリーニング）", "Certificate of no active tuberculosis (pre-entry TB screening)", "결핵 비발병 증명서(입국 전 결핵 검진)");
/** 認定の規則集合でも出さないもの。特定技能は当面対象外、公用は中長期在留者に当たらない（ガイドライン3） */
const TB_EXCLUDED_RULE_SET = /^(tokuteiginou[12]?_coe|koyo_coe)$/;
export const TB_SOURCES: RuleSource[] = [
  { title: T("入国前結核スクリーニングの実施に関するガイドライン（厚生労働省）", "Guidelines on pre-entry tuberculosis screening (Ministry of Health, Labour and Welfare)", "입국 전 결핵 검진 실시에 관한 가이드라인(후생노동성)"), url: "https://www.mhlw.go.jp/content/001469332.pdf", kind: "pdf", comparedAt: TB_CHECKED_AT },
  { title: T("入国前結核スクリーニング Q&A（厚生労働省）", "Pre-entry tuberculosis screening Q&A (Ministry of Health, Labour and Welfare)", "입국 전 결핵 검진 Q&A(후생노동성)"), url: "https://www.mhlw.go.jp/content/001469359.pdf", kind: "pdf", comparedAt: TB_CHECKED_AT },
];

const TB_COUNTRY_TEXT: Record<string, Text> = {
  PH: ["フィリピン国籍のため対象", "Applies as the applicant is a national of the Philippines", "필리핀 국적이므로 대상"],
  NP: ["ネパール国籍のため対象", "Applies as the applicant is a national of Nepal", "네팔 국적이므로 대상"],
  VN: ["ベトナム国籍のため対象", "Applies as the applicant is a national of Viet Nam", "베트남 국적이므로 대상"],
  ID: ["インドネシア国籍のため対象", "Applies as the applicant is a national of Indonesia", "인도네시아 국적이므로 대상"],
};
const TB_ID_PENDING: Text = ["インドネシア国籍は、申請日が2027年1月4日以降（予定）の場合に対象。それより前の認定申請で交付を受けた場合は不要", "For nationals of Indonesia, applies if the application is filed on or after January 4, 2027 (planned). Not required if the certificate of eligibility was issued on an application filed before then", "인도네시아 국적은 신청일이 2027년 1월 4일 이후(예정)인 경우 대상. 그 전의 인정 신청으로 교부받았다면 불필요"];
const TB_UNKNOWN: Text = ["国籍を判別できないため要確認。対象はフィリピン・ネパール（2025年6月23日以降の申請）、ベトナム（2025年9月1日以降）、インドネシア（2027年1月4日以降の予定）の国籍の人。ミャンマー・中国は開始日未定", "Check, as the nationality could not be identified. Applies to nationals of the Philippines and Nepal (applications on or after June 23, 2025), Viet Nam (on or after September 1, 2025) and Indonesia (planned from January 4, 2027). Start dates for Myanmar and China are undecided", "국적을 판별할 수 없어 확인 필요. 대상은 필리핀·네팔(2025년 6월 23일 이후 신청), 베트남(2025년 9월 1일 이후), 인도네시아(2027년 1월 4일 이후 예정) 국적자. 미얀마·중국은 시작일 미정"];
const TB_CONDITIONS: Text = [
  "対象国以外の国・地域に居住している人、在留期間が3月以下となる人、再入国許可を持つ人、JETプログラム参加者・JICA研修員・大使館推薦の国費留学生・EPAの看護師・介護福祉士候補者など当面対象外とされる人は不要。指定健診医療機関が発行したもので、胸部X線の撮影日から原則180日以内（写しも可）",
  "Not required for those living outside the target countries, those whose period of stay will be 3 months or less, re-entry permit holders, or those currently exempted (e.g. JET Programme participants, JICA trainees, embassy-recommended government-sponsored students, EPA nurse and care worker candidates). Must be issued by a designated medical institution, in principle within 180 days of the chest X-ray (a copy is acceptable)",
  "대상국 이외의 국가·지역에 거주하는 사람, 재류기간이 3개월 이하가 되는 사람, 재입국 허가를 가진 사람, JET 프로그램 참가자·JICA 연수원·대사관 추천 국비 유학생·EPA 간호사·개호복지사 후보자 등 당분간 대상 외인 사람은 불필요. 지정 검진 의료기관이 발행한 것으로, 흉부 X선 촬영일로부터 원칙적으로 180일 이내(사본도 가능)",
];

// 注記は読み込み時に組み立てて訳表に載せる（ruleTexts.ts が取り込む前に揃える）
const TB_NOTES = {
  unknown: joinT(TB_UNKNOWN, TB_CONDITIONS),
  idPending: joinT(TB_ID_PENDING, TB_CONDITIONS),
  country: Object.fromEntries(Object.entries(TB_COUNTRY_TEXT).map(([code, text]) => [code, joinT(text, TB_CONDITIONS)])),
};

/** 試験・訳表の確認用に、出しうる結核の注記をすべて返す */
export function allNationalityRuleNotes(): string[] {
  return [TB_NOTES.unknown, TB_NOTES.idPending, ...Object.values(TB_NOTES.country)];
}

function tbRule(ruleSet: RuleSet, note: string): RequirementRule {
  return { id: "tb_non_onset_certificate", name: TB_NAME, party: "applicant", categories: categoryRangeOf(ruleSet), level: "check", note };
}

/** 結核非発病証明書の規則。出さないとき（認定以外・対象外の在留資格・対象国以外の国籍・開始前の申請日）は undefined */
function tbRuleFor(ruleSet: RuleSet, c: Pick<CaseRecord, "applicant" | "plannedApplicationDate">): RequirementRule | undefined {
  if (ruleSet.procedureType !== "coe" || TB_EXCLUDED_RULE_SET.test(ruleSet.id)) return undefined;
  const code = countryCodeOf(c.applicant.nationality);
  if (code === undefined) return tbRule(ruleSet, TB_NOTES.unknown);
  const start = TB_START[code];
  if (!start) return undefined;
  const planned = c.plannedApplicationDate;
  if (planned !== "" && planned < start) return undefined;
  // 申請予定日が未定で開始日が照合日より後なら、開始後の申請か分からない（開始前の申請日なら上で外す）
  if (planned === "" && start > TB_CHECKED_AT) return tbRule(ruleSet, TB_NOTES.idPending);
  return tbRule(ruleSet, TB_NOTES.country[code]);
}

/**
 * 国籍で要否が変わる書類を、規則集合に足す・絞る。
 * - 認定：結核非発病証明書を足す（上の tbRuleFor）。
 * - 特定技能の二国間取決の書類：国籍が判別でき、対象国なら必要、対象外なら外す。号の指定がなく一方の号だけの対象国、または判別できないときは要確認のまま。
 */
export function tailorByNationality(ruleSet: RuleSet, c: Pick<CaseRecord, "applicant" | "plannedApplicationDate">): RuleSet {
  const tb = tbRuleFor(ruleSet, c);
  const m = /^tokuteiginou([12]?)_(coe|change)$/.exec(ruleSet.id);
  const code = countryCodeOf(c.applicant.nationality);
  if (!tb && !(m && code)) return ruleSet;
  let rules = ruleSet.rules;
  if (m && code) {
    const table = BILATERAL_COUNTRIES[m[2] as "coe" | "change"];
    const grades = m[1] ? [Number(m[1]) as 1 | 2] : ([1, 2] as const);
    const hits = grades.filter((g) => table[g].includes(code)).length;
    rules = rules.flatMap((r) => (r.id !== "ssw_bilateral" ? [r] : hits === 0 ? [] : hits === grades.length ? [{ ...r, level: "required" as const }] : [r]));
  }
  return tb ? { ...ruleSet, rules: [...rules, tb], sources: [...ruleSet.sources, ...TB_SOURCES] } : { ...ruleSet, rules };
}
