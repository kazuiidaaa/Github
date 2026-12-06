// 興行の提出書類一覧（チェックシート11点。docs/official/kogyo-*-checksheet_*.pdf、照合日 2026-12-06）。
// 認定・変更は基準の区分ごとに表が分かれる（表1〜5。表1は契約機関のカテゴリー1・2で要否が違う）。更新は1枚。
// カテゴリー1は過去に基準1号イに適合するとして認定証明書の交付を受けたことがある機関、2はそれ以外（定義は基準省令に無い。照合表を参照）。
// ○は必須。表1の△は凡例が「省略可」なので任意。表2〜5の△は凡例が無いため要確認。
import type { RequirementRule, RuleSet, RuleSource } from "./rules";

export const KOGYO_TYPES = ["i1", "i2", "ro", "ha", "n2", "n3"] as const;
export type KogyoType = (typeof KOGYO_TYPES)[number];

const doc = (id: string, name: string, rest: Partial<RequirementRule> = {}): RequirementRule => ({
  id, name, party: "applicant", categories: ["1", "2", "3", "4"], level: "required", ...rest,
});

const CAREER = "経歴書及び活動に係る経歴を証する文書";
const CONTRACT = "興行に係る契約書の写し";
const TERMS = "活動の内容、期間、地位及び報酬を証する文書";
const VENUE = "興行を行う施設の概要を明らかにする資料";
const CONTRACT_AGENCY = "契約機関の概要を明らかにする資料（登記事項証明書、直近の決算書の写し等）";
const INVITER = "招へい機関の概要を明らかにする資料（登記事項証明書、直近の決算書の写し、従業員名簿等）";

const VENUE_NOTE = "営業許可書の写し、施設の図面（間取りなど）、施設の写真（客席、控室、外観など）";
const TERMS_NOTE = "雇用契約書又は出演承諾書等の写し、若しくはこれに準ずる文書の写し";
const CONTRACT_NOTE = "興行契約書のほか、契約機関と出演施設を運営する機関との出演に関する契約書等も含む";
// 基準省令第1号イ(1)・ハ(2)(i)の経験は「外国人の興行に係る業務」。チェックシートの書類名には「外国人の」が無い
const EXPERIENCE_NOTE = "基準省令は「外国人の興行に係る業務」の経験とする";
const OMIT_NOTE = "表1の△（省略可）";
const PREVIOUS_NOTE = "前回から変更がない場合は省略可";

const reference = (name: string): RequirementRule => doc("kogyo_reference", name, { level: "check", note: "チェックシートで△の書類" });
const REFERENCE = "滞在日程表・興行日程表・興行内容を知らせる広告・チラシ等";

function table1(category1: boolean): RequirementRule[] {
  const omittable: Partial<RequirementRule> = category1 ? { level: "optional", note: OMIT_NOTE } : {};
  return [
    doc("kogyo_career", CAREER, omittable),
    doc("kogyo_contract_agency_overview", CONTRACT_AGENCY, category1 ? { note: PREVIOUS_NOTE } : {}),
    doc("kogyo_venue_statement", "興行を行う施設が風営法第2条第1項第1号から第3号までの営業を営む施設に該当しないことを申し立てる書面"),
    doc("kogyo_venue", VENUE, category1 ? { level: "optional", note: `${OMIT_NOTE}。営業許可書の写し、施設の図面、施設の写真など` } : { note: "営業許可書の写し、施設の図面、施設の写真など" }),
    doc("kogyo_contract", CONTRACT, category1 ? omittable : { note: `${CONTRACT_NOTE}。興行場法施設を利用する場合は使用承諾書等の写し` }),
    doc("kogyo_terms", TERMS, category1 ? omittable : { note: TERMS_NOTE }),
    doc("kogyo_contract_agency_staff", "契約機関の経営者（又は管理者）及び常勤の職員の名簿"),
    doc("kogyo_contract_agency_experience", "契約機関の経営者（又は管理者）が興行に係る業務を通算して3年以上経験していることを証する資料", category1
      ? { level: "optional", note: `${OMIT_NOTE}。他の提出資料で確認できる場合は不要。${EXPERIENCE_NOTE}` }
      : { note: `他の提出資料で確認できる場合は不要。${EXPERIENCE_NOTE}` }),
    doc("kogyo_contract_agency_statement", "契約機関の経営者及び常勤の職員が基準省令の欠格事由に該当しないことを申し立てる書面"),
    doc("kogyo_contract_agency_payment", "契約機関が過去3年間の契約の報酬を全額支払っていることを申し立てる書面", category1 ? { note: "チェックシートの※1（前回から変更がない場合は省略可）の対象かを確認する", verify: true } : {}),
    doc("kogyo_schedule", "滞在日程表、公演日程表、公演内容がわかる資料（広告・チラシ等）"),
  ];
}

const TABLES: Record<KogyoType, RequirementRule[]> = {
  i1: table1(true),
  i2: table1(false),
  ro: [
    doc("kogyo_career", CAREER),
    doc("kogyo_inviter_overview", INVITER),
    doc("kogyo_venue", VENUE, { note: VENUE_NOTE }),
    doc("kogyo_contract", CONTRACT, { note: `${CONTRACT_NOTE}。招へい機関が興行を請け負っているときは請負契約書の写し、興行場法施設を利用する場合は使用承諾書等の写し` }),
    doc("kogyo_terms", TERMS, { note: TERMS_NOTE }),
    reference(REFERENCE),
  ],
  ha: [
    doc("kogyo_career", CAREER),
    doc("kogyo_contract_agency_overview", CONTRACT_AGENCY),
    doc("kogyo_venue", VENUE, { note: VENUE_NOTE }),
    doc("kogyo_contract", CONTRACT, { note: CONTRACT_NOTE }),
    doc("kogyo_terms", TERMS, { note: "報酬の支払時期と支払方法、報酬から控除される費用や受領後に支払う費用の額と算定根拠を明示する" }),
    doc("kogyo_contract_agency_staff", "契約機関の経営者（又は管理者）及び常勤の職員の名簿", { note: "興行契約に基づく場合。常勤の職員を5名以上雇用していることが必要" }),
    doc("kogyo_contract_agency_experience", "契約機関の経営者（又は管理者）が興行に係る業務を通算して3年以上経験していることを証する資料", { note: `興行契約に基づく場合。${EXPERIENCE_NOTE}` }),
    doc("kogyo_contract_agency_statement", "契約機関の経営者及び常勤の職員が基準省令の欠格事由に該当しないことを申し立てる書面", { note: "興行契約に基づく場合" }),
    doc("kogyo_contract_agency_payment", "契約機関が過去3年間の興行契約の報酬を全額支払っていることを証する文書", { note: "興行契約に基づく場合。契約書の写し、領収書・振込記録の写し、給与台帳等、所得税徴収高計算書等、決算書及び法人税申告書の写しのいずれか" }),
    doc("kogyo_operator_overview", "出演施設を運営する機関の概要を明らかにする資料（登記事項証明書、直近の決算書の写し等）"),
    // チェックシートは「常勤の職員を5名以上」、基準省令第1号ハ(3)(v)は「当該施設の従業員の数が5名以上」。食い違うため要確認
    doc("kogyo_operator_staff", "運営機関の経営者及び出演施設の業務に従事する常勤の職員の名簿", { note: "常勤の職員を5名以上雇用していることが必要（チェックシート）。基準省令は「施設の従業員が5名以上」とし、当該施設に興行の在留資格の人が申請人以外にいないときは、この人数の要件を適用しない", verify: true }),
    doc("kogyo_operator_statement", "運営機関の経営者及び常勤の職員が基準省令の欠格事由に該当しないことを申し立てる書面"),
    reference("滞在日程表・公演日程表・公演内容を知らせる広告・チラシ等"),
  ],
  n2: [
    doc("kogyo_career", CAREER),
    doc("kogyo_inviter_overview", "招へい機関の概要を明らかにする資料（登記事項証明書、直近の決算書の写し、従業員名簿）"),
    doc("kogyo_venue", VENUE, { note: "営業許可書の写し、施設の図面、施設の写真、従業員名簿、登記事項証明書、直近の決算書の写し" }),
    doc("kogyo_subcontract", "請負契約書の写し", { level: "check", note: "招へい機関が興行を請け負っているとき" }),
    doc("kogyo_terms", TERMS, { note: "雇用契約書の写し、出演承諾書の写し、又はこれらに準ずる文書のいずれか" }),
    reference(REFERENCE),
  ],
  n3: [
    doc("kogyo_achievements", "芸能活動上の実績を証する資料", { note: "所属機関の資格証明書又は経歴証明書、CDジャケット、ポスター、雑誌、新聞の切り抜き等" }),
    doc("kogyo_terms", TERMS, { note: "雇用契約書の写し、出演承諾書の写し、又はこれらに準ずる文書のいずれか" }),
    doc("kogyo_host_overview", "受入れ機関の概要を明らかにする資料（登記事項証明書、直近の決算書の写し、従業員名簿、案内書等）", { level: "check", note: "チェックシートで△の書類" }),
    reference("滞在日程表・活動日程表・活動内容を知らせる広告・チラシ等"),
  ],
};

export const KOGYO_UNSELECTED_RULE = doc("kogyo_type_select", "活動の区分ごとの提出書類（基準1号イ・ロ・ハ、2号、3号）", {
  level: "check",
  note: "案件の「興行の活動の区分」を選ぶと、区分ごとの書類に置き換わる",
});

export const KOGYO_RENEWAL_RULES: RequirementRule[] = [
  doc("kogyo_activity_period", "活動の内容及び期間を証する文書", { note: "在職証明書、雇用契約書の写し、又はこれらに準ずる文書のいずれか" }),
  doc("kogyo_contract", CONTRACT, { note: CONTRACT_NOTE }),
  doc("kogyo_income_tax", "住民税の課税（又は非課税）証明書及び納税証明書", {
    note: "1年間の総所得と納税状況の両方が載る証明書なら一方でよい。非居住者は、国内源泉所得の納税証明と収入を証する文書",
  }),
  doc("kogyo_venue_change", "変更後の出演施設等の概要を明らかにする資料", { level: "check", note: "前回の申請時から出演施設等に変更が生じた場合" }),
  doc("kogyo_schedule", "活動日程表"),
];

const TABLE_LABELS = [["i", "基準1号イ・表1"], ["ro", "基準1号ロ・表2"], ["ha", "基準1号ハ・表3"], ["n2", "基準2号・表4"], ["n3", "基準3号・表5"]] as const;
const CHECKSHEET_IDS = {
  coe: { i: "001406735", ro: "001404145", ha: "001404146", n2: "001404147", n3: "001404148" },
  change: { i: "001425805", ro: "001425865", ha: "001425851", n2: "001425874", n3: "001425884" },
};
const source = (label: string, id: string): RuleSource => ({
  title: `「興行」提出書類一覧（${label}。出入国在留管理庁）`,
  url: `https://www.moj.go.jp/isa/content/${id}.pdf`,
  kind: "pdf",
  comparedAt: "2026-12-06",
});
export const kogyoSources = (procedure: "coe" | "change" | "renewal"): RuleSource[] =>
  procedure === "renewal"
    ? [source("在留期間更新許可申請用", "001399945")]
    : TABLE_LABELS.map(([key, label]) => source(`${procedure === "coe" ? "在留資格認定証明書交付申請用" : "在留資格変更許可申請用"}・${label}`, CHECKSHEET_IDS[procedure][key]));

/** 訳の確認の試験用 */
export const kogyoAllRules = (): RequirementRule[] => Object.values(TABLES).flat();

/** 興行の認定・変更は、選んだ区分の書類に組み替える。ほかの規則集合と未選択は、そのまま返す */
export function tailorKogyoRuleSet(ruleSet: RuleSet, input: { kogyoType?: KogyoType | "" }): RuleSet {
  if (!/^kogyo_(coe|change)$/.test(ruleSet.id) || !input.kogyoType) return ruleSet;
  const type = input.kogyoType;
  return { ...ruleSet, rules: ruleSet.rules.flatMap((r) => (r.id === KOGYO_UNSELECTED_RULE.id ? TABLES[type] : [r])) };
}
