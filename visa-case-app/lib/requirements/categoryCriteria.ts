import type { Lang } from "@/lib/documents/lang";
import { categoryRangeOf, type Category, type RequirementRule, type RuleSet } from "./rules";

type Texts = Record<Lang, string>;
const T = (ja: string, en: string, ko: string): Texts => ({ ja, en, ko });

/**
 * 所属機関のカテゴリーの判定基準（案内ページの区分の表の原文どおり。訳は行政書士の確認前の下書き）。
 * 原文: docs/official/gijinkoku_2026-10-18.txt 86〜101行・researcher_2026-10-18.txt・intracompanytransferee_2026-10-18.txt・
 * skilledlabor-{other,cook}_2026-10-18.txt（4つとも同じ表）、businessmanager_2026-10-18.txt 59〜71行（カテゴリー2にオンライン申出の行が無い）。
 * 「留学」からの変更の a〜c は、技人国（gijinkoku 191〜194行）と研究（researcher 156〜159行）の変更の表だけにある。
 */
const CAT1: Texts[] = [
  T("日本の証券取引所に上場している企業", "Companies listed on a Japanese stock exchange", "일본 증권거래소에 상장된 기업"),
  T("保険業を営む相互会社", "Mutual companies engaged in insurance", "보험업을 영위하는 상호회사"),
  T("日本又は外国の国・地方公共団体", "National or local governments of Japan or other countries", "일본 또는 외국의 국가·지방공공단체"),
  T("独立行政法人", "Incorporated administrative agencies", "독립행정법인"),
  T("特殊法人・認可法人", "Special corporations and authorized corporations", "특수법인·인가법인"),
  T("日本の国・地方公共団体認可の公益法人", "Public interest corporations authorized by Japanese national or local governments", "일본 국가·지방공공단체 인가 공익법인"),
  T("法人税法別表第1に掲げる公共法人", "Public corporations listed in Appended Table 1 of the Corporation Tax Act", "법인세법 별표 제1에 게재된 공공법인"),
  T("高度専門職省令の特別加算の対象企業（イノベーション創出企業）", "Companies eligible for the special bonus under the HSP ordinance (innovation-creating companies)", "고도전문직 성령의 특별가산 대상 기업(이노베이션 창출 기업)"),
  T("一定の条件を満たす企業等", "Companies meeting certain conditions", "일정 조건을 충족하는 기업 등"),
];
const CAT2_TAX = T(
  "前年分の給与所得の源泉徴収票等の法定調書合計表中、給与所得の源泉徴収合計表の源泉徴収税額が1,000万円以上ある団体・個人",
  "Organizations or individuals whose withholding tax on employment income in the previous year's statutory report summary is 10 million yen or more",
  "전년분 급여소득 원천징수표 등의 법정조서합계표 중 급여소득 원천징수합계표의 원천징수세액이 1,000만 엔 이상인 단체·개인",
);
const CAT2_ONLINE = T(
  "カテゴリー2と同様の添付資料で申請することを希望し、カテゴリー審査の資料を提出した上で、在留申請オンラインシステムの利用申出が承認された機関",
  "Organizations that asked to apply with Category 2 documents, submitted the category review documents, and had their online residence application system use approved",
  "카테고리 2와 같은 첨부자료로 신청하기를 희망하여 카테고리 심사 자료를 제출한 후 재류신청 온라인시스템 이용 신청이 승인된 기관",
);
const CAT2_RYUGAKU = T(
  "「留学」からの変更で次のいずれかに該当する者：a.本邦の大学院・大学・短大卒業（予定）者／b.海外の優秀大学卒業者（3つの世界ランキング中2つ以上で上位300位）／c.「留学」から就労資格に変更し、その後当該機関で在留期間を更新した者を現に受け入れている機関で就労する者",
  "Change from Student status and one of: a. graduate (or expected) of a Japanese graduate school, university or junior college / b. graduate of a top overseas university (top 300 in 2 of 3 world rankings) / c. working for an organization that currently employs someone who changed from Student to a work status and then renewed there",
  "'유학'에서 변경하는 경우로 다음 중 하나에 해당하는 자: a. 일본 대학원·대학·단기대학 졸업(예정)자 / b. 해외 우수대학 졸업자(3개 세계 랭킹 중 2개 이상에서 상위 300위) / c. '유학'에서 취업 자격으로 변경 후 해당 기관에서 재류기간을 갱신한 자를 현재 받아들이고 있는 기관에서 취업하는 자",
);
const CAT3 = T(
  "前年分の職員の給与所得の源泉徴収票等の法定調書合計表が提出された団体・個人（カテゴリー2を除く）",
  "Organizations or individuals that submitted the previous year's statutory report summary (excluding Category 2)",
  "전년분 직원 급여소득 원천징수표 등의 법정조서합계표를 제출한 단체·개인(카테고리 2 제외)",
);
const CAT4 = T("上記のいずれにも該当しない団体・個人", "Organizations or individuals not falling under any of the above", "위의 어느 것에도 해당하지 않는 단체·개인");

const SAME_TABLE = ["技術・人文知識・国際業務", "研究", "企業内転勤", "技能"];

/** 規則集合のカテゴリー1〜4の判定基準。原文で確かめた在留資格だけ返し、ほかは null（画面は基準を出さない） */
export function categoryCriteria(ruleSet: Pick<RuleSet, "residenceStatus" | "procedureType" | "categoryDefinition"> | null): Record<Category, Texts[]> | null {
  if (!ruleSet || ruleSet.categoryDefinition) return null;
  const s = ruleSet.residenceStatus;
  if (s !== "経営・管理" && !SAME_TABLE.includes(s)) return null;
  const cat2 = [CAT2_TAX];
  if (s !== "経営・管理") cat2.push(CAT2_ONLINE);
  if (ruleSet.procedureType === "change" && (s === "技術・人文知識・国際業務" || s === "研究")) cat2.push(CAT2_RYUGAKU);
  return { "1": CAT1, "2": cat2, "3": [CAT3], "4": [CAT4] };
}

/**
 * カテゴリーで要否が変わる書類（規則の categories が一部のカテゴリーだけのもの）のうち、カテゴリー c で出すもの。
 * 規則の本文から求めるので、原文と照合済みの規則の割り当てと同じになる。任意（optional）は数えない。
 */
export function categorySpecificRules(ruleSet: Pick<RuleSet, "rules" | "categoryDefinition">, c: Category): RequirementRule[] {
  const range = categoryRangeOf(ruleSet);
  return ruleSet.rules.filter(
    (r) => r.level !== "optional" && r.categories !== undefined && r.categories.includes(c) && !range.every((k) => r.categories!.includes(k)),
  );
}
