// 永住許可申請の、日本人の配偶者等・永住者の配偶者等以外の区分（定住者／就労関係／家族滞在／高度専門職）。
// 照合表は docs/official/reconciliation/eijuu-other-2026-12-05.md。規則の文と仮訳（en・ko）を、ここにまとめて持つ。
// 入力欄が無い条件（高度人材のポイント、特別高度人材の確認の有無）は、推測せず要確認（check）にする。
// rules.ts からは型だけを読み込む（循環参照を避けるため）
import type { RequirementRule, RuleSet, RuleSource } from "./rules";

const COMPARED_AT = "2026-12-05";

type Tr = [ja: string, en: string, ko: string];

/** 日本語の原文 → [en, ko]（仮訳）。ruleTexts.ts が取り込む */
export const EIJUU_OTHER_TEXTS: Record<string, [string, string]> = {};
const t = ([ja, en, ko]: Tr): string => {
  EIJUU_OTHER_TEXTS[ja] = [en, ko];
  return ja;
};

const rule = (id: string, level: RequirementRule["level"], name: Tr, note?: Tr): RequirementRule => ({
  id,
  name: t(name),
  party: "applicant",
  level,
  ...(note ? { note: t(note) } : {}),
});

type Kind = "teijusha" | "work" | "kazoku" | "koudo";

/** 一覧表の「誰の分を用意するか」の列 */
const WHO: Record<Kind, Tr> = {
  teijusha: ["申請人及び申請人を扶養する方の分。", "For the applicant and the person supporting the applicant. ", "신청인 및 신청인을 부양하는 사람의 서류. "],
  kazoku: ["申請人及び申請人を扶養する方の分。", "For the applicant and the person supporting the applicant. ", "신청인 및 신청인을 부양하는 사람의 서류. "],
  work: ["申請人の分。", "For the applicant. ", "신청인의 서류. "],
  // 案内ページ（eijuu4-1a・4-1i-2a-2i・5）は所得・納税と年金・保険に扶養する方を含む。チェックシート(xlsx)には記載が無い
  koudo: ["申請人の分。扶養を受けている場合は、扶養する方の分も。", "For the applicant, and also for the person supporting the applicant, if any. ", "신청인의 서류. 부양을 받고 있는 경우에는 부양하는 사람의 서류도. "],
};

const join = (...parts: Tr[]): Tr => [parts.map((p) => p[0]).join(""), parts.map((p) => p[1]).join(""), parts.map((p) => p[2]).join("")];

/**
 * 年数の言い方。tax は住民税、ins は年金・医療保険。
 * 住民税と年金・保険で年数が違うのは、案内ページの原文のとおり（食い違いではない）。書類ごとの年数をそろえる直しはしない
 */
interface Period {
  tax: Tr;
  ins: Tr;
}
const GENERAL_PERIOD: Period = { tax: ["直近5年", "the most recent 5 years", "최근 5년"], ins: ["直近2年", "the most recent 2 years", "최근 2년"] };
const KOUDO_PERIOD: Period = {
  tax: [
    "直近1年（80点以上・特別高度人材）又は3年（70点以上）",
    "the most recent 1 year (80 points or more, or J-Skip) or 3 years (70 points or more)",
    "최근 1년(80점 이상·특별고도인재) 또는 3년(70점 이상)",
  ],
  ins: [
    "直近1年（80点以上・特別高度人材）又は2年（70点以上）",
    "the most recent 1 year (80 points or more, or J-Skip) or 2 years (70 points or more)",
    "최근 1년(80점 이상·특별고도인재) 또는 2년(70점 이상)",
  ],
};

const CERT: Tr = ["日本で発行される証明書は、発行日から3か月以内のもの", "Certificates issued in Japan must have been issued within 3 months", "일본에서 발급된 증명서는 발급일로부터 3개월 이내의 것"];
const UNPAID: Tr = ["未納・遅延納付がないことを確認する。", "Confirm that there are no unpaid or late payments. ", "미납·지연 납부가 없는지 확인한다. "];
const MASK: Tr = ["保険者番号及び被保険者等記号・番号を黒塗りする。", "Black out the insurer number and the insured person's symbol and number. ", "보험자 번호와 피보험자 등 기호·번호를 검게 가린다. "];
const REASON_IF_UNABLE: Tr = [
  "提出が困難な場合は、その理由を記載した理由書（任意の様式に作成者と作成年月日を記載）を提出する。",
  "If it is difficult to submit, submit a written explanation of the reason (any format, stating the author and date). ",
  "제출이 어려운 경우에는 그 이유를 적은 이유서(임의 양식에 작성자와 작성 연월일 기재)를 제출한다. ",
];

/** 高度人材のポイントで申請する場合の案内（在留資格が高度専門職でない区分に足す） */
const POINT_ROUTE: Tr = [
  "ポイント計算で70点以上又は80点以上を有する「高度人材外国人」として申請する場合のみ。このときは、住民税・年金等の対象期間が短くなる（80点以上：1年、70点以上：住民税3年・年金等2年）ため、案内ページの4の一覧表を確認する。所得・納税と年金・医療保険の資料は、扶養する方の分も（案内ページ）",
  "Only when applying as a highly skilled professional with 70 or 80 points or more. In that case the periods for resident tax and pension etc. are shorter (80 points or more: 1 year; 70 points or more: 3 years for resident tax and 2 years for pension etc.), so check the list for category 4 on the official page. Income, tax, pension and health insurance documents are also needed for the person supporting the applicant (official page)",
  "포인트 계산에서 70점 이상 또는 80점 이상인 '고도인재 외국인'으로 신청하는 경우에만. 이 경우 주민세·연금 등의 대상 기간이 짧아지므로(80점 이상: 1년, 70점 이상: 주민세 3년·연금 등 2년), 안내 페이지 4의 일람표를 확인한다. 소득·납세 및 연금·의료보험 자료는 부양하는 사람의 것도 필요(안내 페이지)",
];

function body(kind: Kind): RequirementRule[] {
  const who = WHO[kind];
  const { tax, ins } = kind === "koudo" ? KOUDO_PERIOD : GENERAL_PERIOD;
  const supported = kind !== "koudo";
  return [
    rule(
      "eijuu_occupation",
      "required",
      supported
        ? ["申請人又は申請人を扶養する方の職業を証明するいずれかの資料", "Any one of the documents proving the occupation of the applicant or the person supporting the applicant", "신청인 또는 신청인을 부양하는 사람의 직업을 증명하는 어느 한 자료"]
        : ["申請人の職業を証明するいずれかの資料", "Any one of the documents proving the applicant's occupation", "신청인의 직업을 증명하는 어느 한 자료"],
      supported
        ? [
            "(1)会社等に勤務している場合：在職証明書／(2)自営業等の場合：確定申告書控えの写し、営業許可書の写し（ある場合）／(3)その他の場合：職業に係る説明書（書式自由）及びその立証資料",
            "(1) Employed: certificate of employment / (2) Self-employed: copy of the tax return and of the business license (if any) / (3) Other: written explanation of occupation (any format) and supporting materials",
            "(1) 회사 등에 근무: 재직증명서 / (2) 자영업 등: 확정신고서 사본, 영업허가서 사본(있는 경우) / (3) 기타: 직업에 관한 설명서(자유 양식) 및 입증 자료",
          ]
        : [
            "(1)会社等に勤務している場合：在職証明書／(2)自営業等の場合：確定申告書控えの写し又は法人の登記事項証明書、営業許可書の写し（ある場合）／(3)その他の場合：職業に係る説明書（書式自由）及びその立証資料",
            "(1) Employed: certificate of employment / (2) Self-employed: copy of the tax return or certificate of registered matters of the corporation, and copy of the business license (if any) / (3) Other: written explanation of occupation (any format) and supporting materials",
            "(1) 회사 등에 근무: 재직증명서 / (2) 자영업 등: 확정신고서 사본 또는 법인 등기사항증명서, 영업허가서 사본(있는 경우) / (3) 기타: 직업에 관한 설명서(자유 양식) 및 입증 자료",
          ],
    ),
    rule(
      "eijuu_resident_tax_certificate",
      "required",
      [`${tax[0]}分の住民税の課税（又は非課税）証明書`, `Resident tax taxation (or tax exemption) certificates for ${tax[1]}`, `${tax[2]}분의 주민세 과세(또는 비과세) 증명서`],
      join(who, [
        "1年間の総所得及び納税状況の両方が記載された証明書であれば、いずれか一方でよい。市区町村から全期間分が発行されない場合などは、一覧表の留意事項を確認する。",
        "A certificate stating both total income and tax payment status for one year is sufficient on its own. If the municipality cannot issue it for the whole period, check the notes on the official list. ",
        "1년간의 총소득과 납세 상황이 모두 기재된 증명서라면 어느 한쪽이어도 된다. 시구정촌에서 전 기간분이 발급되지 않는 경우 등은 일람표의 유의사항을 확인한다. ",
      ], UNPAID, CERT),
    ),
    rule(
      "eijuu_resident_tax_payment",
      "required",
      [`${tax[0]}分の住民税の納税証明書`, `Resident tax payment certificates for ${tax[1]}`, `${tax[2]}분의 주민세 납세증명서`],
      join(who, CERT),
    ),
    rule(
      "eijuu_resident_tax_timely",
      "check",
      [`${tax[0]}間において住民税を適正な時期に納めていることを証明する資料（通帳の写し、領収証書等）`, `Materials proving that resident tax was paid on time during ${tax[1]} (copy of bankbook, receipts, etc.)`, `${tax[2]}간 주민세를 적정한 시기에 납부했음을 증명하는 자료(통장 사본, 영수증 등)`],
      join(who, [
        "住民税が特別徴収（給与から天引き）されていない期間がある場合に、その期間分を提出する。全期間が特別徴収なら不要。",
        "Submit for any period in which resident tax was not withheld from salary. Not required if it was withheld for the whole period. ",
        "주민세가 특별징수(급여 공제)되지 않은 기간이 있는 경우 그 기간분을 제출한다. 전 기간이 특별징수라면 불필요. ",
      ], REASON_IF_UNABLE, UNPAID),
    ),
    rule(
      "eijuu_national_tax_certificate",
      "required",
      [
        "源泉所得税及び復興特別所得税、申告所得税及び復興特別所得税、消費税及び地方消費税、相続税、贈与税に係る納税証明書（その３）",
        "Tax payment certificate (No. 3) for withholding income tax and special reconstruction income tax, self-assessed income tax and special reconstruction income tax, consumption tax and local consumption tax, inheritance tax and gift tax",
        "원천소득세 및 부흥특별소득세, 신고소득세 및 부흥특별소득세, 소비세 및 지방소비세, 상속세, 증여세에 관한 납세증명서(그 3)",
      ],
      join(who, [
        "税務署で発行される。対象期間の指定は不要。5税目全てを提出する。未納がないことを確認する。",
        "Issued by the tax office. No period needs to be specified. Submit for all five taxes. Confirm that nothing is unpaid. ",
        "세무서에서 발급한다. 대상 기간 지정은 불필요. 5개 세목 모두 제출한다. 미납이 없는지 확인한다. ",
      ], CERT),
    ),
    rule(
      "eijuu_pension_record",
      "required",
      [
        "年金事務所発行の「被保険者記録照会回答票」、「被保険者記録照会（納付Ⅰ）」及び「被保険者記録照会（納付Ⅱ）」",
        "Insured person record inquiry response sheet and insured person record inquiries (Payment I and II) issued by the pension office",
        "연금사무소가 발행한 '피보험자 기록 조회 회답표', '피보험자 기록 조회(납부 I)' 및 '피보험자 기록 조회(납부 II)'",
      ],
      join(who, [`対象は${ins[0]}間。`, `The period covered is ${ins[1]}. `, `대상은 ${ins[2]}간. `], [
        "ねんきん定期便（全期間の記録があるもの）、ねんきんネットの「各月の年金記録」の印刷画面、国民年金保険料領収証書（写し）でもよい（基礎年金番号は黒塗り）。国民年金に加入していた期間がある場合の追加資料は、一覧表の留意事項を確認する。",
        "A Nenkin Teikibin showing the whole period, the printed monthly pension record from Nenkin Net, or copies of National Pension premium receipts may also be used (black out the basic pension number). For additional materials if you were in the National Pension, check the notes on the official list. ",
        "전 기간 기록이 있는 넨킨 정기편, 넨킨넷의 '월별 연금 기록' 인쇄 화면, 국민연금 보험료 영수증(사본)도 가능(기초연금번호는 가린다). 국민연금 가입 기간이 있는 경우의 추가 자료는 일람표의 유의사항을 확인한다. ",
      ], REASON_IF_UNABLE, UNPAID),
    ),
    rule(
      "eijuu_health_insurance_card",
      "check",
      ["世帯全員分の健康保険被保険者証（写し）", "Health insurance cards of all household members (copies)", "세대원 전원의 건강보험 피보험자증(사본)"],
      join(MASK, [
        `現在、健康保険に加入している場合に提出する。${ins[0]}間の全期間で健康保険に加入している場合、国民健康保険の3資料は不要。保険証が使えない場合は、マイナポータルの資格取得年月日が分かる画面の写し又は資格確認書の写しなど、一覧表の案内を確認する`,
        `Submit if currently enrolled in health insurance. If enrolled for the whole of ${ins[1]}, the three National Health Insurance materials are not required. If the card can no longer be used, check the official guidance (such as a copy of the My Number Portal screen showing the date of enrollment, or of the eligibility confirmation document)`,
        `현재 건강보험에 가입한 경우 제출한다. ${ins[2]}간 전 기간 건강보험에 가입했다면 국민건강보험 자료 3종은 불필요. 보험증을 쓸 수 없는 경우에는 마이나포털의 자격 취득일 화면 사본 또는 자격확인서 사본 등 일람표의 안내를 확인한다`,
      ]),
    ),
    rule(
      "eijuu_national_health_insurance_card",
      "check",
      ["世帯全員分の国民健康保険被保険者証（写し）", "National Health Insurance cards of all household members (copies)", "세대원 전원의 국민건강보험 피보험자증(사본)"],
      join(MASK, ["現在、国民健康保険に加入している場合に提出する", "Submit if currently enrolled in National Health Insurance", "현재 국민건강보험에 가입한 경우 제출한다"]),
    ),
    rule(
      "eijuu_nhi_payment_certificate",
      "check",
      [`${ins[0]}間の国民健康保険料（税）納付証明書`, `National Health Insurance premium (tax) payment certificate for ${ins[1]}`, `${ins[2]}간의 국민건강보험료(세) 납부증명서`],
      join(who, MASK, ["この期間に国民健康保険に加入していた期間がある場合に提出する。", "Submit if enrolled in National Health Insurance at any time during the period. ", "이 기간에 국민건강보험 가입 기간이 있으면 제출한다. "], UNPAID, CERT),
    ),
    rule(
      "eijuu_nhi_receipt",
      "check",
      [`${ins[0]}間の国民健康保険料（税）領収証書（写し）`, `National Health Insurance premium (tax) receipts for ${ins[1]} (copies)`, `${ins[2]}간의 국민건강보험료(세) 영수증(사본)`],
      join(who, MASK, ["この期間に加入していた期間がある場合、当該期間分を全て提出する。", "If enrolled at any time during the period, submit all receipts for that time. ", "이 기간에 가입 기간이 있으면 해당 기간분을 모두 제출한다. "], REASON_IF_UNABLE, UNPAID),
    ),
    rule(
      "eijuu_social_insurance_receipt",
      "check",
      [`${ins[0]}間の健康保険・厚生年金保険料領収証書（写し）`, `Health insurance and Employees' Pension premium receipts for ${ins[1]} (copies)`, `${ins[2]}간의 건강보험·후생연금 보험료 영수증(사본)`],
      join(who, [
        "この期間に社会保険適用事業所の事業主である期間がある場合、この資料か社会保険料納入証明書等のいずれかを提出する。",
        "If you were the employer of a business covered by social insurance during the period, submit either this or the social insurance premium payment certificate etc. ",
        "이 기간에 사회보험 적용 사업소의 사업주였던 기간이 있으면 이 자료 또는 사회보험료 납입증명서 등 중 하나를 제출한다. ",
      ], UNPAID),
    ),
    rule(
      "eijuu_social_insurance_certificate",
      "check",
      [`${ins[0]}間の社会保険料納入証明書又は社会保険料納入確認（申請）書`, `Social insurance premium payment certificate or payment confirmation (application) form for ${ins[1]}`, `${ins[2]}간의 사회보험료 납입증명서 또는 사회보험료 납입확인(신청)서`],
      join(who, [
        "社会保険適用事業所の事業主である期間がある場合、前の行の領収証書（写し）かこの資料のいずれかを提出する（いずれも未納の有無を証明・確認する場合）",
        "If you were the employer of a business covered by social insurance, submit either the receipts above or this (when it proves or confirms whether anything is unpaid)",
        "사회보험 적용 사업소의 사업주였던 기간이 있으면 앞 항목의 영수증(사본) 또는 이 자료 중 하나를 제출한다(미납 여부를 증명·확인하는 경우)",
      ]),
    ),
  ];
}

const assets = (supported: boolean, level: RequirementRule["level"], note?: Tr): RequirementRule =>
  rule(
    "eijuu_assets",
    level,
    supported
      ? ["申請人又は申請人を扶養する方の資産を証明するいずれかの資料", "Any one of the documents proving the assets of the applicant or the person supporting the applicant", "신청인 또는 신청인을 부양하는 사람의 자산을 증명하는 어느 한 자료"]
      : ["申請人の資産を証明するいずれかの資料", "Any one of the documents proving the applicant's assets", "신청인의 자산을 증명하는 어느 한 자료"],
    join(...(note ? [note] : []), [
      "(1)預貯金通帳の写し（Web通帳の画面の写し等でもよい）／(2)不動産の登記事項証明書／(3)(1)(2)に準ずるもの",
      "(1) Copy of bankbook (a copy of an online bankbook screen is acceptable) / (2) Certificate of registered matters of real estate / (3) Equivalent of (1) or (2)",
      "(1) 예금통장 사본(웹 통장 화면 사본 등도 가능) / (2) 부동산 등기사항증명서 / (3) (1)(2)에 준하는 것",
    ]),
  );

const REASON_STATEMENT = rule(
  "eijuu_reason_statement",
  "required",
  ["理由書（永住許可を必要とする理由）", "Statement of reasons (why permanent residence is needed)", "이유서(영주 허가가 필요한 이유)"],
  [
    "自由な形式で書く。日本語以外で書く場合は翻訳文が必要。定住者・高度人材の一覧表は、任意の様式に作成者と作成年月日を記載するとしている",
    "Free format. A Japanese translation is required if written in another language. The lists for Long-Term Residents and highly skilled professionals ask for the author and date of preparation",
    "자유 형식. 일본어 외의 언어로 작성하면 번역문이 필요. 정주자·고도인재 일람표는 작성자와 작성 연월일을 기재하도록 한다",
  ],
);

const IDENTITY_PROOF = rule(
  "eijuu_identity_proof",
  "required",
  ["身分関係を証明する次のいずれかの資料", "Any one of the documents proving family relationship", "신분 관계를 증명하는 다음 중 어느 한 자료"],
  [
    "(1)戸籍謄本（全部事項証明書）／(2)出生証明書／(3)婚姻証明書／(4)認知届の記載事項証明書／(5)(1)～(4)に準ずるもの。外国語のものは訳文（日本語）を添付する",
    "(1) Family register (certificate of all matters) / (2) Birth certificate / (3) Marriage certificate / (4) Certificate of matters stated in the notification of acknowledgment / (5) Equivalent of (1) to (4). Attach a Japanese translation of documents in a foreign language",
    "(1) 호적등본(전부사항증명서) / (2) 출생증명서 / (3) 혼인증명서 / (4) 인지신고 기재사항증명서 / (5) (1)~(4)에 준하는 것. 외국어 서류는 일본어 번역문을 첨부한다",
  ],
);

const GUARANTEE = rule(
  "eijuu_identity_guarantee",
  "required",
  ["身元保証書", "Letter of guarantee", "신원보증서"],
  [
    "身元保証人には、通常、日本に居住する日本人、永住者又は特別永住者の方になっていただく",
    "The guarantor is normally a Japanese national, Permanent Resident or Special Permanent Resident living in Japan",
    "신원보증인은 통상 일본에 거주하는 일본인, 영주자 또는 특별영주자로 한다",
  ],
);

const CONTRIBUTION = rule(
  "eijuu_contribution",
  "check",
  ["我が国への貢献に係る資料", "Materials on contribution to Japan", "일본에 대한 공헌에 관한 자료"],
  [
    "ある場合のみ。(1)表彰状、感謝状、叙勲書等の写し／(2)所属会社、大学、団体等の代表者等が作成した推薦状／(3)その他の貢献に関する資料",
    "Only if any. (1) Copies of commendations, letters of appreciation, decorations, etc. / (2) Recommendation by the head of your company, university or organization / (3) Other materials on contribution",
    "있는 경우에만. (1) 표창장, 감사장, 서훈장 등의 사본 / (2) 소속 회사·대학·단체 대표자 등의 추천장 / (3) 기타 공헌 자료",
  ],
);

const JSKIP_ROUTE: Tr = [
  "「特別高度人材」の基準に該当するが確認を受けていない方として申請する場合のみ。住民税・年金等の対象期間は1年になるため、案内ページの5の一覧表を確認する。所得・納税と年金・医療保険の資料は、扶養する方の分も（案内ページ）",
  "Only when applying as a person who meets the J-Skip criteria but has not had it confirmed. The periods for resident tax and pension etc. become 1 year, so check the list for category 5 on the official page. Income, tax, pension and health insurance documents are also needed for the person supporting the applicant (official page)",
  "'특별고도인재' 기준에 해당하지만 확인을 받지 않은 사람으로 신청하는 경우에만. 주민세·연금 등의 대상 기간이 1년이 되므로 안내 페이지 5의 일람표를 확인한다. 소득·납세 및 연금·의료보험 자료는 부양하는 사람의 것도 필요(안내 페이지)",
];

const annualIncome = (note: Tr): RequirementRule =>
  rule("eijuu_jskip_income", "check", ["年収を証する文書（特別高度人材）", "Document proving annual income (J-Skip)", "연 수입을 증명하는 문서(특별고도인재)"], join(note, ["。今後1年間に所属機関から受ける（予定）年収を証するもの", ". It shows the annual income (expected) from the organization over the next year", ". 향후 1년간 소속 기관에서 받는(예정) 연 수입을 증명하는 것"]));

/** 在留資格が高度専門職でない区分に足す、ポイント・特別高度人材で申請する場合の書類（入力欄が無いので要確認） */
function routeRules(jskip: boolean): RequirementRule[] {
  return [
    rule("eijuu_point_sheet_now", "check", ["高度専門職ポイント計算表（永住許可申請の時点のもの）", "Highly skilled professional point calculation sheet (as of the application)", "고도전문직 포인트 계산표(영주 허가 신청 시점)"], POINT_ROUTE),
    rule("eijuu_point_sheet_past", "check", ["高度専門職ポイント計算表（過去の時点のもの）", "Highly skilled professional point calculation sheet (as of the past date)", "고도전문직 포인트 계산표(과거 시점)"], join(POINT_ROUTE, ["。80点以上は1年前、70点以上は3年前の時点のもの", ". As of 1 year before for 80 points or more, 3 years before for 70 points or more", ". 80점 이상은 1년 전, 70점 이상은 3년 전 시점"])),
    rule("eijuu_point_evidence", "check", ["ポイント計算の各項目に関する疎明資料", "Supporting materials for each item of the point calculation", "포인트 계산 각 항목의 소명 자료"], POINT_ROUTE),
    ...(jskip
      ? [
          rule("eijuu_jskip_career", "check", ["学歴又は職歴を証する文書（卒業証明書、在職証明書等）", "Documents proving academic or work history (certificate of graduation, certificate of employment, etc.)", "학력 또는 경력을 증명하는 문서(졸업증명서, 재직증명서 등)"], JSKIP_ROUTE),
          annualIncome(JSKIP_ROUTE),
        ]
      : []),
  ];
}

/** 高度専門職（ポイントの区分と特別高度人材は入力欄が無いので、区分ごとの書類は要確認） */
function koudoRules(): RequirementRule[] {
  const points: Tr = ["ポイントで申請する場合。活動の区分に応じたいずれかの分野のもの", "When applying on points. For one of the fields according to the category of activity", "포인트로 신청하는 경우. 활동 구분에 따른 어느 한 분야의 것"];
  const confirmed: Tr = ["「特別高度人材」の確認を受けて1年以上継続して在留している場合", "When you have resided continuously for 1 year or more after J-Skip confirmation", "'특별고도인재' 확인을 받고 1년 이상 계속 체류한 경우"];
  const over80: Tr = ["80点以上で申請する場合。", "When applying with 80 points or more. ", "80점 이상으로 신청하는 경우. "];
  return [
    { ...rule("eijuu_point_sheet_now", "check", ["高度専門職ポイント計算表（永住許可申請の時点のもの）", "Highly skilled professional point calculation sheet (as of the application)", "고도전문직 포인트 계산표(영주 허가 신청 시점)"], points), ask: "pointRoute" },
    rule("eijuu_point_result_notice", "check", ["高度専門職ポイント計算結果通知書の写し（別記第27号の2様式）", "Copy of the notice of the point calculation result (Form 27-2)", "고도전문직 포인트 계산 결과 통지서 사본(별기 제27호의2 양식)"], join(over80, ["80点以上の通知を受け、高度人材外国人として1年以上継続して在留している場合。通知を受けていない場合は、1年前の時点の計算表を提出する", "If notified of 80 points or more and resident for 1 year or more as a highly skilled professional. Otherwise submit the sheet as of 1 year before", "80점 이상의 통지를 받고 고도인재 외국인으로 1년 이상 계속 체류한 경우. 통지를 받지 않았다면 1년 전 시점의 계산표를 제출한다"])),
    rule("eijuu_point_sheet_past", "check", ["高度専門職ポイント計算表（過去の時点のもの）", "Highly skilled professional point calculation sheet (as of the past date)", "고도전문직 포인트 계산표(과거 시점)"], join(over80, ["結果通知書を受けていない場合に、1年前の時点のもの", "As of 1 year before, if you have not received the result notice", "결과 통지서를 받지 않은 경우 1년 전 시점의 것"])),
    rule("eijuu_point_evidence", "check", ["ポイント計算の各項目に関する疎明資料", "Supporting materials for each item of the point calculation", "포인트 계산 각 항목의 소명 자료"], ["ポイントで申請する場合。合計が80点以上又は70点以上であることを確認できる資料（該当項目全ては不要）", "When applying on points. Materials confirming a total of 80 or 70 points or more (not needed for every applicable item)", "포인트로 신청하는 경우. 합계 80점 이상 또는 70점 이상을 확인할 수 있는 자료(해당 항목 전부는 불필요)"]),
    rule("eijuu_jskip_certificate", "check", ["特別高度人材証明書の写し", "Copy of the J-Skip certificate", "특별고도인재 증명서 사본"], join(confirmed, ["。確認を受けた際に旅券に添付されるもの", ". Attached to the passport at confirmation", ". 확인 시 여권에 첨부되는 것"])),
    annualIncome(confirmed),
  ];
}

const selfcheck = (kind: Kind): RequirementRule => {
  const name: Tr =
    kind === "teijusha"
      ? ["永住許可申請セルフチェックシート（「定住者」用）", "Self-check sheet for permanent residence application (Long-Term Resident)", "영주 허가 신청 셀프 체크 시트('정주자'용)"]
      : ["永住許可申請セルフチェックシート（就労資格用）", "Self-check sheet for permanent residence application (work statuses)", "영주 허가 신청 셀프 체크 시트(취업 자격용)"];
  return rule("eijuu_selfcheck_sheet", "optional", name, [
    "審査を円滑に行う観点から、ほかの書類と合わせて提出するよう案内ページがお願いしている（提出書類一覧表の書類ではない）。特別高度人材は、専用のシートが案内ページにある",
    "The official page asks you to submit it with the other documents to smooth the examination (it is not on the document list). J-Skip has its own sheet on the official page",
    "심사를 원활히 하기 위해 다른 서류와 함께 제출하도록 안내 페이지가 요청한다(제출서류 일람표의 서류는 아니다). 특별고도인재는 전용 시트가 안내 페이지에 있다",
  ]);
};

/** common は、日本人の配偶者等の永住の規則（区分によらず同じ文の行を、そのまま使う） */
function rulesOf(kind: Kind, common: RequirementRule[], jskipRoute: boolean): RequirementRule[] {
  const pick = (id: string) => common.find((r) => r.id === id)!;
  const koudo = kind === "koudo";
  return [
    pick("eijuu_application_form"),
    pick("eijuu_photo"),
    REASON_STATEMENT,
    ...(kind === "teijusha" || kind === "kazoku" ? [IDENTITY_PROOF] : []),
    pick("eijuu_household_residence_certificate"),
    ...body(kind),
    ...(koudo ? koudoRules() : routeRules(jskipRoute)),
    // 高度専門職は、資産の行がない区分は無い（特別高度人材の確認済みの一覧表にもある）
    assets(!koudo, "required"),
    GUARANTEE,
    pick("eijuu_identity_guarantee_documents"),
    ...(koudo
      ? [{ ...CONTRIBUTION, note: t(["70点以上の一覧表のみにある。ある場合のみ", "Only on the list for 70 points or more, and only if any", "70점 이상 일람표에만 있다. 있는 경우에만"]) }]
      : [CONTRIBUTION]),
    pick("eijuu_written_acknowledgment"),
    pick("eijuu_passport_presentation"),
    pick("eijuu_residence_card_presentation"),
    pick("eijuu_agent_identity_document"),
    selfcheck(kind),
  ];
}

const page = (title: Tr, path: string): RuleSource => ({
  title: t(title),
  url: `https://www.moj.go.jp/isa/applications/procedures/${path}.html`,
  kind: "page",
  comparedAt: COMPARED_AT,
});
const sheet = (title: Tr, fileId: string): RuleSource => ({
  title: t(title),
  url: `https://www.moj.go.jp/isa/content/${fileId}.xlsx`,
  kind: "form",
  comparedAt: COMPARED_AT,
});

/** 就労関係の在留資格。一覧表の例示は「技術・人文知識・国際業務」「技能」など。範囲は照合表の判断事項 */
const WORK_STATUSES: [status: string, en: string, ko: string][] = [
  ["技術・人文知識・国際業務", "Engineer / Specialist in Humanities / International Services", "기술·인문지식·국제업무"],
  ["技能", "Skilled Labor", "기능"],
  ["経営・管理", "Business Manager", "경영·관리"],
  ["企業内転勤", "Intra-company Transferee", "기업 내 전근"],
  ["教授", "Professor", "교수"],
  ["教育", "Instructor", "교육"],
  ["研究", "Researcher", "연구"],
  ["医療", "Medical Services", "의료"],
  ["介護", "Nursing Care", "개호"],
  ["芸術", "Artist", "예술"],
  ["宗教", "Religious Activities", "종교"],
  ["報道", "Journalist", "보도"],
  ["法律・会計業務", "Legal / Accounting Services", "법률·회계업무"],
  ["興行", "Entertainer", "흥행"],
];
const WORK_IDS = ["gijinkoku", "ginou", "keiei", "kigyonai", "kyoju", "kyoiku", "kenkyu", "iryo", "kaigo", "geijutsu", "shukyo", "hodo", "houmu", "kogyo"];
/** 部分一致で別の在留資格に当たらないための除外 */
const WORK_EXCLUDES: Record<string, string[]> = {
  技能: ["特定技能", "技能実習", "特定活動"],
};

const ruleSet = (id: string, status: [string, string, string], sources: RuleSource[], rules: RequirementRule[], excludeStatuses: string[] = ["特定活動"]): RuleSet => ({
  id,
  title: t([`${status[0]} 永住許可申請（一部のみ整備）`, `${status[1]} - Application for permission for permanent residence (partially covered)`, `${status[2]} 영주 허가 신청(일부만 정비)`]),
  procedureType: "permanent",
  residenceStatus: status[0],
  excludeStatuses,
  // 区分の入力欄は無い（eijuuTypes を持つ規則がないので、区分の選択欄と注意は出ない）
  basis: "eijuuType",
  checkedAt: COMPARED_AT,
  sources,
  rules,
});

export function eijuuOtherRuleSets(common: RequirementRule[]): RuleSet[] {
  const workPage = page(["入管庁 永住許可申請3（就労関係の在留資格及び「家族滞在」の方）", "Immigration Services Agency: Permanent residence application 3 (work statuses and Dependent)", "출입국재류관리청 영주 허가 신청 3(취업 관련 체류자격 및 '가족체재')"], "zairyu_eijyu03");
  return [
    ruleSet(
      "eijuu_teijusha",
      ["定住者", "Long-Term Resident", "정주자"],
      [
        page(["入管庁 永住許可申請2（「定住者」の方）", "Immigration Services Agency: Permanent residence application 2 (Long-Term Resident)", "출입국재류관리청 영주 허가 신청 2('정주자')"], "zairyu_eijyu02"),
        sheet(["永住許可申請に係る提出書類一覧表（定住者の方）", "List of documents for the permanent residence application (Long-Term Resident)", "영주 허가 신청 제출서류 일람표(정주자)"], "001422067"),
      ],
      rulesOf("teijusha", common, true),
    ),
    ruleSet(
      "eijuu_kazokutaizai",
      ["家族滞在", "Dependent", "가족체재"],
      [workPage, sheet(["永住許可申請に係る提出書類一覧表（家族滞在の在留資格の方）", "List of documents for the permanent residence application (Dependent)", "영주 허가 신청 제출서류 일람표(가족체재)"], "001422071")],
      rulesOf("kazoku", common, false),
    ),
    ruleSet(
      "eijuu_koudo",
      ["高度専門職", "Highly Skilled Professional", "고도전문직"],
      [
        page(["入管庁 永住許可申請4（高度人材外国人の方）", "Immigration Services Agency: Permanent residence application 4 (highly skilled professionals)", "출입국재류관리청 영주 허가 신청 4(고도인재 외국인)"], "nyuukokukanri07_00131"),
        sheet(["永住許可申請に係る提出書類一覧表（80点以上の「高度専門職」）", "List of documents (Highly Skilled Professional, 80 points or more)", "제출서류 일람표(80점 이상 '고도전문직')"], "001422072"),
        sheet(["永住許可申請に係る提出書類一覧表（70点以上の「高度専門職」）", "List of documents (Highly Skilled Professional, 70 points or more)", "제출서류 일람표(70점 이상 '고도전문직')"], "001422078"),
        sheet(["永住許可申請に係る提出書類一覧表（特別高度人材の確認を受けた方）", "List of documents (confirmed J-Skip)", "제출서류 일람표(특별고도인재 확인을 받은 사람)"], "001434726"),
      ],
      rulesOf("koudo", common, false),
    ),
    ...WORK_STATUSES.map(([status, en, ko], i) =>
      ruleSet(
        `eijuu_work_${WORK_IDS[i]}`,
        [status, en, ko],
        [workPage, sheet(["永住許可申請に係る提出書類一覧表（就労関係の在留資格の方）", "List of documents for the permanent residence application (work statuses)", "영주 허가 신청 제출서류 일람표(취업 관련 체류자격)"], "001422070")],
        rulesOf("work", common, true),
        WORK_EXCLUDES[status] ?? ["特定活動", "特定技能"],
      ),
    ),
  ];
}
