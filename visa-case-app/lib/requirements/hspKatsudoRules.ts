// 特定活動のうち、高度専門職外国人又はその配偶者の親、高度専門職外国人（特別高度人材外国人を含む）の家事使用人の認定・変更・更新・取得の提出書類。
// 原文は docs/official/designatedactivities-hsp-parent_2026-12-06.txt・designatedactivities-hsp-domestic_2026-12-06.txt。原文に無い書類・条件は足していない。
// 原文の欠け（規則集合を作っていない）：家事使用人の認定は金融人材型だけ（入国帯同型・家庭事情型・特別高度人材型は見出しだけで本文が無い）、家事使用人の更新（共通）は本文が無い。
// 入国帯同型の変更は、原文が認めていない（他の在留資格からの変更・雇用主の変更とも）。親の URL は控えに「検索結果による推定」とある。
// 種別は案件の特定活動の種別（formDetails.tokuteiKatsudoType）。英語・韓国語は仮訳（lib/i18n/ruleTexts.ts が HSP_KATSUDO_TRANSLATIONS を取り込む）。
import type { CommonProcedure, RequirementRule, RuleSource } from "./rules";
import type { ConditionKey, TokuteiKatsudoType } from "../formDetails";

type Procedure = CommonProcedure | "acquisition";
type T = readonly [ja: string, en: string, ko: string];

const CHECKED_AT = "2026-12-06";
const TRANSLATIONS: Record<string, readonly [en: string, ko: string]> = {};
const tr = ([ja, en, ko]: T): string => {
  TRANSLATIONS[ja] = [en, ko];
  return ja;
};

interface Opt { note?: T; ask?: ConditionKey; party?: "applicant" | "organization"; verify?: boolean }
const doc = (id: string, name: T, o: Opt = {}): RequirementRule => ({
  id,
  name: tr(name),
  party: o.party ?? "applicant",
  categories: ["1", "2", "3", "4"],
  level: o.ask ? "check" : "required",
  ...(o.note ? { note: tr(o.note) } : {}),
  ...(o.ask ? { ask: o.ask } : {}),
  ...(o.verify ? { verify: true } : {}),
});

const ONE: T = ["1通", "1 copy", "1통"];
const ENVELOPE: T = ["返信用封筒（定形封筒に宛先を明記し、簡易書留用の切手を貼付したもの）", "Return envelope (standard-size, addressed, with stamps for simple registered mail)", "반송용 봉투(정형 봉투에 수취인 주소를 적고 간이 등기용 우표를 붙인 것)"];
const ENVELOPE_NOTE: T = ["申請結果（認定証明書等）の返送に使用する", "Used to return the result of the application (certificate of eligibility, etc.)", "신청 결과(인정증명서 등)의 반송에 사용한다"];
const envelope = (): RequirementRule => doc("return_envelope", ENVELOPE, { note: ENVELOPE_NOTE, party: "organization" });
const AGENT: T = ["申請人本人以外の方が申請書類を提出する場合の、提出する方の身分を証する文書（提示）", "Document proving the identity of the person submitting the application, if not the applicant (presentation)", "신청인 본인 이외의 사람이 신청 서류를 제출하는 경우, 제출하는 사람의 신분을 증명하는 문서(제시)"];
const AGENT_COMPANY: T = ["申請人本人以外の方が提出する場合のみ。会社の身分証明書等", "Only if someone other than the applicant submits. For example, a company ID card", "신청인 본인 이외의 사람이 제출하는 경우에만. 회사 신분증 등"];
const AGENT_PROXY: T = ["申請人本人以外の方が提出する場合のみ。申請取次者証明書、戸籍謄本等", "Only if someone other than the applicant submits. For example, an application agent certificate or a family register", "신청인 본인 이외의 사람이 제출하는 경우에만. 신청 대행자 증명서, 호적등본 등"];
const agent = (note: T): RequirementRule => doc("agent_identity_document", AGENT, { note, ask: "proxy" });

// ---- 親 ----
const KINSHIP_NOTE: T = [
  "次のいずれか。ア戸籍謄本／イ婚姻届出受理証明書／ウ結婚証明書（写し）／エ出生証明書（写し）／オ上記アからエまでに準ずる文書",
  "Any one of: (a) family register transcript; (b) marriage notification acceptance certificate; (c) marriage certificate (copy); (d) birth certificate (copy); (e) a document equivalent to (a) to (d)",
  "다음 중 하나. 가) 호적등본 나) 혼인신고 수리증명서 다) 결혼증명서(사본) 라) 출생증명서(사본) 마) 가)~라)에 준하는 문서",
];
const P_INCOME: T = ["高度専門職外国人の世帯年収（予定）を証する文書", "Document proving the (expected) household annual income of the Highly Skilled Professional", "고도전문직 외국인의 세대 연수입(예정)을 증명하는 문서"];
const P_REL_CHILD: T = ["申請人と高度専門職外国人又はその配偶者と身分関係、及び養育しようとする者が高度専門職外国人又はその配偶者の7歳未満の子であることを証する文書", "Document proving the family relationship between the applicant and the Highly Skilled Professional or the spouse, and that the child to be cared for is under 7 and is a child of the Highly Skilled Professional or the spouse", "신청인과 고도전문직 외국인 또는 그 배우자의 신분관계, 및 양육하려는 아이가 고도전문직 외국인 또는 그 배우자의 7세 미만 자녀임을 증명하는 문서"];
const P_CARDS_CHILD: T = ["高度専門職外国人、高度専門職外国人の配偶者及びその7歳未満の子の在留カード又はパスポートの写し", "Copy of the residence cards or passports of the Highly Skilled Professional, the spouse and their child under 7", "고도전문직 외국인, 그 배우자 및 7세 미만 자녀의 재류카드 또는 여권 사본"];
const P_CARDS_CHILD_RENEWAL: T = ["高度専門職外国人、高度専門職外国人の配偶者及びその7歳未満の子の在留カードの写し", "Copy of the residence cards of the Highly Skilled Professional, the spouse and their child under 7", "고도전문직 외국인, 그 배우자 및 7세 미만 자녀의 재류카드 사본"];
const P_REL_PREG: T = ["申請人と高度専門職外国人又はその配偶者との身分関係を証する文書", "Document proving the family relationship between the applicant and the Highly Skilled Professional or the spouse", "신청인과 고도전문직 외국인 또는 그 배우자의 신분관계를 증명하는 문서"];
const P_PREG_PROOF: T = ["高度専門職外国人又はその配偶者が妊娠中であることを証する文書", "Document proving that the Highly Skilled Professional or the spouse is pregnant", "고도전문직 외국인 또는 그 배우자가 임신 중임을 증명하는 문서"];
const P_PREG_NOTE: T = ["診断書、母子健康手帳の写し等", "A medical certificate, a copy of the maternal and child health handbook, etc.", "진단서, 모자건강수첩 사본 등"];
const P_CARDS_PREG: T = ["高度専門職外国人及び高度専門職外国人の配偶者の在留カード又はパスポートの写し", "Copy of the residence cards or passports of the Highly Skilled Professional and the spouse", "고도전문직 외국인 및 그 배우자의 재류카드 또는 여권 사본"];
const P_COHAB: T = ["高度専門職外国人と同居することを明らかにする資料", "Material showing that the applicant lives with the Highly Skilled Professional", "고도전문직 외국인과 동거함을 밝히는 자료"];
const P_COHAB_CHANGE: T = ["高度専門職外国人の在留カードの写しを提出しており、その居住地が申請人と同一の場合は提出不要", "Not required if a copy of the Highly Skilled Professional's residence card is submitted and the residence is the same as the applicant's", "고도전문직 외국인의 재류카드 사본을 제출하며 그 거주지가 신청인과 같은 경우에는 제출 불필요"];
const P_COHAB_RENEWAL: T = ["高度専門職外国人の居住地が申請人と同一の場合は提出不要", "Not required if the residence of the Highly Skilled Professional is the same as the applicant's", "고도전문직 외국인의 거주지가 신청인과 같은 경우에는 제출 불필요"];
const P_CONFIRM: T = ["高度人材外国人にかかる確認書", "Confirmation form concerning the highly skilled foreign professional", "고도인재 외국인에 관한 확인서"];
const P_RENEWAL_VERIFY: T = ["原文は条件を付けていない。妊娠中の支援のみの場合の扱いは未確認", "The source states no condition. How it applies when only supporting a pregnancy is not confirmed", "원문에 조건이 없다. 임신 중 지원만 하는 경우의 취급은 미확인"];

function parentRules(p: Procedure): RequirementRule[] {
  const child = (): RequirementRule[] => [
    doc("hsp_parent_relationship_child", P_REL_CHILD, { note: KINSHIP_NOTE, ask: "hspChildUnder7" }),
    doc("hsp_parent_cards_child", P_CARDS_CHILD, { note: ONE, ask: "hspChildUnder7" }),
  ];
  const preg = (cards: boolean): RequirementRule[] => [
    doc("hsp_parent_relationship_pregnancy", P_REL_PREG, { note: KINSHIP_NOTE, ask: "hspPregnant" }),
    doc("hsp_parent_pregnancy_proof", P_PREG_PROOF, { note: P_PREG_NOTE, ask: "hspPregnant" }),
    ...(cards ? [doc("hsp_parent_cards_pregnancy", P_CARDS_PREG, { note: ONE, ask: "hspPregnant" })] : []),
  ];
  const income = doc("hsp_parent_income", P_INCOME, { note: ONE });
  const confirm = doc("hsp_parent_confirmation", P_CONFIRM);
  if (p === "renewal") {
    return [
      income,
      doc("hsp_parent_cohabitation", P_COHAB, { note: ONE }),
      doc("hsp_parent_cards_child", P_CARDS_CHILD_RENEWAL, { note: P_RENEWAL_VERIFY, verify: true }),
      doc("hsp_parent_pregnancy_proof", P_PREG_PROOF, { note: P_PREG_NOTE, ask: "hspPregnant" }),
      agent(AGENT_COMPANY),
    ];
  }
  return [
    ...(p === "coe" ? [envelope()] : []),
    income,
    ...(p === "change" ? [doc("hsp_parent_cohabitation", P_COHAB, { note: P_COHAB_CHANGE })] : []),
    ...child(),
    ...preg(p !== "coe"),
    confirm,
    ...(p === "acquisition" ? [] : [agent(AGENT_COMPANY)]),
  ];
}

// ---- 家事使用人 ----
export type DomesticType = "Accompany" | "Family" | "Finance" | "Special";
const WHO = {
  hsp: ["高度専門職外国人", "Highly Skilled Professional", "고도전문직 외국인"],
  special: ["特別高度外国人", "Special Highly Skilled Professional", "특별고도 외국인"],
} as const;
const whoOf = (type: DomesticType) => (type === "Special" ? WHO.special : WHO.hsp);

const D_ACT: T = ["申請人の活動の内容、期間、地位及び報酬を証する文書", "Document proving the applicant's activities, period, position and remuneration", "신청인의 활동 내용, 기간, 지위 및 보수를 증명하는 문서"];
const D_CONTRACT: T = ["雇用契約書（写し）及び労働条件を理解したことを証する文書", "Copy of the employment contract and a document proving understanding of the working conditions", "고용계약서(사본) 및 근로조건을 이해했음을 증명하는 문서"];
const D_CONTRACT_NOTE: T = ["1通。高度外国人材に対するポイント制による出入国管理上の優遇制度における優遇措置用の雇用契約書を使用する", "1 copy. Use the employment contract form for the preferential treatment of the points-based system for highly skilled foreign professionals", "1통. 고도외국인재 포인트제 출입국관리상 우대제도의 우대조치용 고용계약서를 사용한다"];
const D_CHILD13: T = ["高度専門職外国人が13歳未満の子又は病気等により日常の家事に従事することができない配偶者を有することを証する文書", "Document proving that the Highly Skilled Professional has a child under 13 or a spouse unable to do daily housework due to illness, etc.", "고도전문직 외국인에게 13세 미만 자녀 또는 질병 등으로 일상 가사에 종사할 수 없는 배우자가 있음을 증명하는 문서"];
const D_FIN_REG: T = ["雇用主である高度専門職外国人の所属機関の金融商品取引法第28条第2項に規定する第二種金融商品取引業、同条第3項に規定する投資助言・代理業又は同条第4項に規定する投資運用業に係る登録済通知書写し等", "Copy of the registration notice, etc. of the employer's organization for Type II financial instruments business, investment advisory/agency business or investment management business under Article 28 of the Financial Instruments and Exchange Act", "고용주인 고도전문직 외국인 소속 기관의 금융상품거래법 제28조 제2항의 제2종 금융상품거래업, 제3항의 투자조언·대리업 또는 제4항의 투자운용업에 관한 등록완료 통지서 사본 등"];
const D_FIN_EXPL: T = ["雇用主が上記10のいずれかの業務に従事することを説明する資料（参考様式）", "Material explaining that the employer engages in one of the businesses in item 10 above (reference form)", "고용주가 위 10의 업무 중 하나에 종사함을 설명하는 자료(참고 양식)"];
const D_PLEDGE: T = ["高度専門職外国人が出国する場合は、その者の負担により共に出国することが予定されていることを誓約する文書", "Written pledge that, when the Highly Skilled Professional leaves Japan, the applicant is expected to leave together at the employer's expense", "고도전문직 외국인이 출국하는 경우 그의 부담으로 함께 출국할 예정임을 서약하는 문서"];
const D_PLEDGE_NOTE: T = ["1通。雇用契約書に当該条項がある場合は不要", "1 copy. Not required if the employment contract has such a clause", "1통. 고용계약서에 해당 조항이 있는 경우에는 불필요"];
const D_ONE_YEAR: T = ["上陸申請を行う直前までに継続して1年以上雇用されていることを明らかにする資料", "Material showing continuous employment for at least 1 year until just before the landing application", "상륙 신청 직전까지 계속하여 1년 이상 고용되어 있음을 밝히는 자료"];
const D_ONE_YEAR_NOTE: T = ["雇用契約書の写し等　1通", "Copy of the employment contract, etc. (1 copy)", "고용계약서 사본 등 1통"];
const RELATIVE_RULES: [string, T][] = [
  ["hsp_domestic_relative_year", ["高度専門職外国人が本邦に入国するまで継続して1年以上雇用されていたことを明らかにする資料", "Material showing that the applicant was employed continuously for at least 1 year until the Highly Skilled Professional entered Japan", "고도전문직 외국인이 일본에 입국할 때까지 계속하여 1년 이상 고용되어 있었음을 밝히는 자료"]],
  ["hsp_domestic_relative_current", ["高度専門職外国人が本邦へ入国した後、上陸申請を行う直前まで引き続き親族に雇用されていることを明らかにする資料", "Material showing that the applicant continued to be employed by the relative after the Highly Skilled Professional entered Japan, until just before the landing application", "고도전문직 외국인이 일본에 입국한 후 상륙 신청 직전까지 계속 친족에게 고용되어 있음을 밝히는 자료"]],
  ["hsp_domestic_relative_kinship", ["高度専門職外国人と親族との親族関係を立証する資料", "Material proving the family relationship between the Highly Skilled Professional and the relative", "고도전문직 외국인과 친족의 친족관계를 입증하는 자료"]],
  ["hsp_domestic_relative_cohabitation", ["高度専門職外国人と親族との同居事実を立証する資料", "Material proving that the Highly Skilled Professional lived with the relative", "고도전문직 외국인과 친족의 동거 사실을 입증하는 자료"]],
];
const RELATIVE_NOTE: T = ["高度専門職外国人が先に本邦に入国した後、引き続き当該高度専門職外国人が本邦へ入国する前に同居していた親族に雇用されている場合のみ", "Only if, after the Highly Skilled Professional entered Japan first, the applicant continues to be employed by a relative the Highly Skilled Professional lived with before entering Japan", "고도전문직 외국인이 먼저 일본에 입국한 후 계속하여 입국 전에 동거하던 친족에게 고용되어 있는 경우에만"];

function domesticRules(type: DomesticType, p: Procedure): RequirementRule[] {
  const [ja, en, ko] = whoOf(type);
  const income: T = [`雇用主である${ja}の世帯年収（予定）を証する文書`, `Document proving the (expected) household annual income of the employer, the ${en}`, `고용주인 ${ko}의 세대 연수입(예정)을 증명하는 문서`];
  const lang: T = [`雇用主である${ja}が日常生活において使用する言語について会話力を有することを明らかにする資料`, `Material showing that the applicant can converse in the language the employer, the ${en}, uses in daily life`, `고용주인 ${ko}가 일상생활에서 사용하는 언어로 대화할 수 있음을 밝히는 자료`];
  const cardOnly: T = [`雇用主である${ja}の在留カード又はパスポートの写し`, `Copy of the residence card or passport of the employer, the ${en}`, `고용주인 ${ko}의 재류카드 또는 여권 사본`];
  const cardEither: T = [`雇用主である${ja}に係る次のいずれかの資料`, `Either of the following materials on the employer, the ${en}`, `고용주인 ${ko}에 관한 다음 중 하나의 자료`];
  const cardEitherNote: T = [
    `(1)${ja}の在留カード又はパスポートの写し (2)当該${ja}と共に入国する場合は、当該${ja}に係る在留資格認定証明書交付申請の申請受付票写し又は在留資格認定証明書写し。${ja}と同時に申請する場合は不要。各1通`,
    `(1) Copy of the residence card or passport of the ${en}. (2) If entering together, a copy of the receipt of the ${en}'s certificate of eligibility application or of the certificate itself. Not required if applying at the same time as the ${en}. 1 copy each`,
    `(1) ${ko}의 재류카드 또는 여권 사본. (2) 함께 입국하는 경우 해당 ${ko}의 사증발급인정서 교부 신청 접수표 사본 또는 인정증명서 사본. ${ko}와 동시에 신청하는 경우에는 불필요. 각 1통`,
  ];
  const acqAccompany: T = ["雇用主である高度専門職外国人の在留資格認定証明書交付申請の申請受付票、在留資格認定証明書又は在留カードいずれかの写し", "Copy of any one of the receipt of the employer's certificate of eligibility application, the certificate, or the residence card", "고용주인 고도전문직 외국인의 사증발급인정서 교부 신청 접수표, 인정증명서 또는 재류카드 중 하나의 사본"];
  const acqAccompanyNote: T = ["1通。高度専門職外国人と同時に申請する場合は不要", "1 copy. Not required if applying at the same time as the Highly Skilled Professional", "1통. 고도전문직 외국인과 동시에 신청하는 경우에는 불필요"];
  const none: T = [`雇用主である${ja}が申請人以外に家事使用人を雇用していない旨を記載した文書`, `Document stating that the employer, the ${en}, employs no domestic worker other than the applicant`, `고용주인 ${ko}가 신청인 이외의 가사사용인을 고용하고 있지 않다는 취지를 기재한 문서`];
  const noneOrOne: T = [`雇用主である${ja}が申請人以外に家事使用人を雇用していない又は雇用主である${ja}の世帯年収（予定）が3,000万円以上の場合において、申請人以外に雇用している家事使用人の数が1人である旨を記載した文書`, `Document stating that the employer, the ${en}, employs no domestic worker other than the applicant, or, if the household income is 30 million yen or more, employs one other domestic worker`, `고용주인 ${ko}가 신청인 이외의 가사사용인을 고용하고 있지 않거나, 세대 연수입(예정)이 3,000만 엔 이상인 경우 신청인 이외에 고용 중인 가사사용인이 1명이라는 취지를 기재한 문서`];
  const noneRule = doc("hsp_domestic_no_other_employee", type === "Finance" || type === "Special" ? noneOrOne : none, { note: ONE });
  const employer = p === "change" ? doc("hsp_domestic_employer_card", cardOnly, { note: ONE }) : type === "Accompany" ? doc("hsp_domestic_employer_card", acqAccompany, { note: acqAccompanyNote }) : doc("hsp_domestic_employer_card", cardEither, { note: cardEitherNote });
  const out: RequirementRule[] = [
    ...(p === "coe" ? [envelope()] : []),
    doc("hsp_domestic_activity", D_ACT, { note: ONE }),
    employer,
    doc("hsp_domestic_income", income, { note: ONE }),
    noneRule,
    doc("hsp_domestic_language", lang, { note: ONE }),
    doc("hsp_domestic_contract", D_CONTRACT, { note: D_CONTRACT_NOTE }),
  ];
  if (type === "Accompany") {
    out.push(doc("hsp_domestic_pledge", D_PLEDGE, { note: D_PLEDGE_NOTE }), doc("hsp_domestic_one_year", D_ONE_YEAR, { note: D_ONE_YEAR_NOTE }));
    for (const [id, name] of RELATIVE_RULES) out.push(doc(id, name, { note: RELATIVE_NOTE, ask: "hspRelativeEmployer" }));
  }
  if (type === "Family") out.push(doc("hsp_domestic_child13", D_CHILD13, { note: ONE }));
  if (type === "Finance") out.push(doc("hsp_domestic_finance_registration", D_FIN_REG, { note: ONE }), doc("hsp_domestic_finance_explanation", D_FIN_EXPL, { note: ONE }));
  if (p !== "acquisition") out.push(agent(p === "coe" ? AGENT_COMPANY : AGENT_PROXY));
  return out;
}

// ---- 規則集合の定義 ----
const PROCEDURE_TITLES: Record<Procedure, T> = {
  coe: ["在留資格認定証明書交付申請", "certificate of eligibility", "사증발급인정서 교부 신청"],
  change: ["在留資格変更許可申請", "change of status of residence", "체류자격 변경 허가 신청"],
  renewal: ["在留期間更新許可申請", "extension of the period of stay", "체류기간 연장 허가 신청"],
  acquisition: ["在留資格取得許可申請", "acquisition of status of residence", "체류자격 취득 허가 신청"],
};
const KIND_TITLES: Record<"Parent" | DomesticType, T> = {
  Parent: ["特定活動（高度専門職外国人又はその配偶者の親）", "Designated Activities (parent of a Highly Skilled Professional or spouse)", "특정활동(고도전문직 외국인 또는 그 배우자의 부모)"],
  Accompany: ["特定活動（高度専門職外国人の家事使用人・入国帯同型）", "Designated Activities (domestic worker of a Highly Skilled Professional, accompanying type)", "특정활동(고도전문직 외국인의 가사사용인·입국 동반형)"],
  Family: ["特定活動（高度専門職外国人の家事使用人・家庭事情型）", "Designated Activities (domestic worker of a Highly Skilled Professional, family circumstances type)", "특정활동(고도전문직 외국인의 가사사용인·가정 사정형)"],
  Finance: ["特定活動（高度専門職外国人の家事使用人・金融人材型）", "Designated Activities (domestic worker of a Highly Skilled Professional, financial professional type)", "특정활동(고도전문직 외국인의 가사사용인·금융 인재형)"],
  Special: ["特定活動（特別高度人材外国人の家事使用人・特別高度人材型）", "Designated Activities (domestic worker of a Special Highly Skilled Professional)", "특정활동(특별고도인재 외국인의 가사사용인·특별고도인재형)"],
};
const PAGE_BASE = "https://www.moj.go.jp/isa/applications/status/";
const PARENT_SOURCE: T = ["在留資格「特定活動」（高度専門職外国人又はその配偶者の親・特別高度人材外国人又はその配偶者の親）（出入国在留管理庁）", "Status of residence \"Designated Activities\" (parent of a Highly Skilled Professional or Special Highly Skilled Professional, or of the spouse; Immigration Services Agency)", "체류자격 \"특정활동\"(고도전문직 외국인·특별고도인재 외국인 또는 그 배우자의 부모. 출입국재류관리청)"];
const DOMESTIC_SOURCE: T = ["在留資格「特定活動」（高度専門職外国人の家事使用人・特別高度人材外国人の家事使用人）（出入国在留管理庁）", "Status of residence \"Designated Activities\" (domestic worker of a Highly Skilled Professional or Special Highly Skilled Professional; Immigration Services Agency)", "체류자격 \"특정활동\"(고도전문직 외국인·특별고도인재 외국인의 가사사용인. 출입국재류관리청)"];
const source = (name: T, file: string): RuleSource => ({ title: tr(name), url: `${PAGE_BASE}${file}`, kind: "page", comparedAt: CHECKED_AT });

export interface HspKatsudoDef {
  id: string;
  title: string;
  procedureType: Procedure;
  subtype: TokuteiKatsudoType;
  sources: RuleSource[];
  /** 申請書・写真・旅券（取得は事由別の共通書類）を除いた規則 */
  rules: RequirementRule[];
  /** checkPoints.json の確認先の URL（ページ） */
  url: string;
}

const def = (kind: "Parent" | DomesticType, p: Procedure): HspKatsudoDef => {
  const parent = kind === "Parent";
  const page = parent ? "designatedactivities02_00002.html" : "designatedactivities01_00002.html";
  const [kja, ken, kko] = KIND_TITLES[kind];
  const [pja, pen, pko] = PROCEDURE_TITLES[p];
  return {
    id: `${parent ? "hsp_parent" : `hsp_domestic_${kind.toLowerCase()}`}_${p}`,
    title: tr([`${kja} ${pja}`, `${ken}: ${pen}`, `${kko}: ${pko}`]),
    procedureType: p,
    subtype: parent ? "hspParent" : (`hspDomestic${kind}` as TokuteiKatsudoType),
    sources: [source(parent ? PARENT_SOURCE : DOMESTIC_SOURCE, page)],
    rules: parent ? parentRules(p) : domesticRules(kind as DomesticType, p),
    url: PAGE_BASE + page,
  };
};

/** 原文に本文がある手続だけ（上の注を参照） */
export const HSP_KATSUDO_DEFS: HspKatsudoDef[] = [
  ...(["renewal", "change", "coe", "acquisition"] as const).map((p) => def("Parent", p)),
  def("Accompany", "acquisition"),
  def("Family", "change"),
  def("Family", "acquisition"),
  def("Finance", "coe"),
  def("Finance", "change"),
  def("Finance", "acquisition"),
  def("Special", "change"),
  def("Special", "acquisition"),
];

export const HSP_KATSUDO_TRANSLATIONS = TRANSLATIONS;
