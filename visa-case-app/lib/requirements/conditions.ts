import type { ConditionKey, Need } from "../formDetails";
import type { CaseRecord } from "../types";
import type { RequirementRule } from "./rules";

/** 書類が尋ねる条件。partial は、条件がほかにも残る（「当てはまらない」なら不要だが、「当てはまる」だけでは必要と決まらない） */
export interface Ask {
  key: ConditionKey;
  partial: boolean;
  /** 条件が複数のとき、その全部（key は先頭）。1つでも満たさなければ不要、全部満たせば（partial でなければ）必要 */
  all?: readonly Need[];
}

/** 書類が尋ねる質問と、満たす答え */
export const needsOf = (ask: Ask): readonly Need[] => ask.all ?? [{ key: ask.key, is: "yes" }];

/**
 * 注記の文言から、書類を質問に結ぶ表。文言は docs/official の原文で確かめたものだけを置く（原文で意味が確かめられない条件は置かない）。
 * phrase が注記にあり、その条件が満たされないなら書類は要らない、という関係のものに限る。
 * 注記が phrase だけ（後ろに「。」だけ）のときは「当てはまる」で必要。後ろに別の文があるときは、別の条件や例外がありうるため partial。
 * whole が true のものは、後ろの文が条件ではない（出典の注記だけ）ことを確かめてある。
 * partial が true のものは、1つの質問が複数の人の分をまとめて尋ねるため、「当てはまる」でも必要と決めない。
 */
const NOTE_ASKS: { key: ConditionKey; phrase: RegExp; whole?: boolean; partial?: boolean; name?: RegExp }[] = [
  // 永住の一覧表「現在、国民健康保険に加入している方は提出してください」。ほかの文は対象者・黒塗り・理由書の案内で、条件ではない
  { key: "nhiNow", phrase: /現在、国民健康保険に加入している(場合|方)は?に?提出する/, whole: true },
  // 永住の一覧表「現在、健康保険に加入している方は提出してください」（国民健康保険の書類は別の行）。ほかの文は黒塗り・保険証が使えない場合の案内で、条件ではない
  { key: "healthInsuranceNow", phrase: /現在、健康保険に加入している(場合|方)は?に?提出する/, whole: true },
  // 永住の一覧表「直近２年間において国民健康保険に加入していた期間がある方は、提出してください」（同上）
  { key: "nhiPast", phrase: /(この期間|直近[12]年間)(に|において)国民健康保険に加入していた期間がある(場合|方)は?/, whole: true },
  { key: "nhiPast", phrase: /この期間に加入していた期間がある場合/, name: /国民健康保険/, whole: true },
  // 特定技能の第1表「申請時点で申請人が国民健康保険（国民年金）の被保険者である場合は必要」。省略できる場合があるため partial
  { key: "nhiNow", phrase: /申請時点で国民健康保険の被保険者の場合は必要/ },
  { key: "pensionNow", phrase: /申請時点で国民年金の被保険者の場合は必要/ },
  // 就労資格の案内「派遣契約に基づいて就労する場合（申請人が被派遣者の場合）」
  { key: "dispatched", phrase: /^派遣(契約に基づいて|形態で|で)就労する場合(（申請人が被派遣者の場合）)?のみ/, whole: true },
  // 就労資格の案内「転職後の初回の更新許可申請の場合」
  { key: "jobChangeFirstRenewal", phrase: /転職後、?の?初回の更新許可申請(の場合|を行う場合|で、)/ },
  // 経営・管理の案内「当該事業を法人において行う場合には、当該法人の登記事項証明書の写し」
  { key: "corporation", phrase: /^事業を法人において行う場合のみ/ },
  // 留学の提出書類一覧表の区切り行「滞在費を本人支弁とする場合」「滞在費を他人支弁とする場合」（行の備考にも別の条件がある）
  { key: "payerSelf", phrase: /滞在費を本人支弁とする場合/ },
  { key: "payerOther", phrase: /滞在費を他人支弁とする場合/ },
  { key: "dispatched", phrase: /^申請人が被派遣者の場合のみ/, name: /派遣/ },
  // 永住の案内ページ「永住許可申請４」「５」（ポイント・特別高度人材で申請する場合の区分）
  { key: "pointRoute", phrase: /ポイント計算で70点以上又は80点以上を有する「高度人材外国人」として申請する場合のみ/ },
  { key: "jskipRoute", phrase: /「特別高度人材」の基準に該当するが確認を受けていない方として申請する場合のみ/ },
  // 永住の一覧表「我が国への貢献に係る資料（※ある場合のみ）」。後ろは資料の例
  { key: "contribution", phrase: /^ある場合のみ/, name: /我が国への貢献/, whole: true },
  // 就労資格の案内「源泉徴収の免除を受ける機関の場合」「事業の管理に従事する場合に添付」「専門学校を卒業し、専門士又は高度専門士の称号を付与された者」
  { key: "withholdingExempt", phrase: /源泉徴収の免除を受ける機関の場合のみ/ },
  { key: "manages", phrase: /^申請人が事業の管理に従事する場合のみ/ },
  { key: "vocationalGraduate", phrase: /^専門学校を卒業した場合のみ/ },
  // 特定技能の第1表の備考
  { key: "pledgedBefore", phrase: /^前回の申請時に公的義務の履行を誓約した場合は必要/ },
  { key: "arrears", phrase: /^住民税・源泉徴収票に関する税・国民健康保険料・国民年金保険料のいずれかに滞納がある場合は必要/ },
  { key: "wageRules", phrase: /^賃金規程に基づき報酬を決定した場合は必要/ },
  { key: "broker", phrase: /^雇用契約の成立をあっせんする者がいる場合は必要/ },
  { key: "variableHours", phrase: /^1年単位の変形労働時間制を採用している場合は必要/ },
  // 特定技能の第1表・技能の案内「技能実習」で在留していたことがある場合
  { key: "formerTrainee", phrase: /過去に技能実習の活動に従事していた場合は必要|^「技能実習」の在留資格で在留していたことがある場合のみ/ },
  // 定住者の案内「日本の役所に届出をしている場合にのみ提出」。届出の種類と、誰の届出かは書類の名前で分ける
  { key: "notifiedMarriageAncestors", phrase: /日本の役所に届出を?し?ている場合のみ/, name: /婚姻届出.*祖父母と両親/, whole: true },
  { key: "notifiedDeathAncestors", phrase: /日本の役所に届出を?し?ている場合のみ/, name: /死亡届出.*祖父母と両親/, whole: true },
  { key: "notifiedBirthSelf", phrase: /日本の役所に届出を?し?ている場合のみ/, name: /申請人の出生届出|出生届出受理証明書（申請人/, whole: true },
  { key: "notifiedMarriage", phrase: /日本の役所に届出を?し?ている場合のみ/, name: /婚姻届出/, partial: true },
  { key: "notifiedBirth", phrase: /日本の役所に届出を?し?ている場合のみ/, name: /出生届出/, partial: true },
  { key: "notifiedDeath", phrase: /日本の役所に届出を?し?ている場合のみ/, name: /死亡届出/, partial: true },
  // 定住者の案内「申請人が「定住者」の方の扶養を受ける日系人である場合のみ必要」
  { key: "nikkeiDependent", phrase: /申請人が「定住者」の方の扶養を受ける日系人(の|である)場合/ },
  // 留学の提出書類一覧表の備考
  { key: "researchStudent", phrase: /^大学等において、専ら聴講によらない研究生として受け入れられる場合/ },
  { key: "auditStudent", phrase: /^大学等において、聴講生、科目等履修生、専ら聴講による研究生として受け入れられることが申請時に決定している場合/ },
  { key: "nightGraduate", phrase: /^大学の夜間において授業を行う大学院の研究科において、専ら夜間通学して教育を受ける場合/ },
  { key: "scholarship", phrase: /^奨学金の給付を受ける場合（詳細は奨学金の給付に関する証明書一覧のとおり）/ },
  // 「高校に入学する場合は『各種確認書』の提出は不要」のような、不要の条件には結ばない
  { key: "highSchool", phrase: /^高校に入学する場合(?=であって|$)/ },
  { key: "elementaryJunior", phrase: /^中学校又は小学校に入学する場合$/ },
  { key: "exchangePlan", phrase: /^学生交換計画又はこれに準ずる国際交流計画を策定している場合$/ },
  // 以下の根拠と原文の場所は docs/official/reconciliation/conditions-2026-12-06.md
  // 特定技能の第2表の1〜3の見出し。所属機関の区分が未選択だと「当てはまる」でも必要と決まらないため partial
  { key: "firstSswThisYear", phrase: /同一年度内に特定技能外国人を既に受け入れている機関は提出不要/, partial: true },
  { key: "onlineAsCategory2", phrase: /^カテゴリー2と同様の添付資料での申請を希望し、利用申出が承認された機関の場合のみ$/ },
  // 技能の職歴の文書。後ろは文書の中身の説明
  ...(
    [
      ["careerCook", "調理師"],
      ["careerThaiCook", "タイ料理人"],
      ["careerSpecialSkill", "外国特有の建築技術者、"],
      ["careerPilot", "パイロット）"],
      ["careerSportsInstructor", "スポーツ指導者）"],
      ["careerSommelier", "ソムリエ）"],
    ] as const
  ).map(([key, occupation]) => ({ key, phrase: new RegExp(`該当する職種の場合のみ（${occupation}`), whole: true })),
  { key: "expertGuidance", phrase: /^専門家の指導を受けて修得する場合（文化活動２）のみ/, whole: true },
  { key: "specialScholarshipStudent", phrase: /^高校に特待生として入学する場合$/ },
  { key: "minorUnderHomeLaw", phrase: /^本国法において申請人が未成年である場合/ },
  { key: "minorLivingAlone", phrase: /^18歳未満の申請人が単身で生活する場合（入寮等する場合を除く。）/ },
  { key: "deniedBefore", phrase: /^在留資格認定証明書交付申請の不交付処分.*不許可処分を受けたことがある場合$/ },
  { key: "recognitionCertificate", phrase: /^認知に係る証明書がある方のみ提出する$/ },
  { key: "wantsFiveYears", phrase: /^在留期間「5年」を希望する場合に提出が必要（未成年者を除く）/, whole: true },
  { key: "cohabitant", phrase: /^本邦に居住する方と同居する場合のみ提出する$/ },
  { key: "adoptionNotInRegister", phrase: /^日本人の方の戸籍謄本に養子縁組事実の記載がない場合のみ提出する$/ },
  { key: "sswGrade2", phrase: /^特定技能2号の場合のみ/ },
  // 70点以上の一覧表だけの行。ない場合は出す物がない
  { key: "contribution", phrase: /^70点以上の一覧表のみにある。ある場合のみ$/, partial: true },
];

const yes = (key: ConditionKey): Need => ({ key, is: "yes" });
const no = (key: ConditionKey): Need => ({ key, is: "no" });

const GUIDED = "直近の在留期間更新許可申請時において、資格外活動許可に係る指導を受けている場合";
const WORK_INCOME = "本邦での資格外活動許可により得た収入や報酬を滞在費支弁に充てている場合";

/** 注記の全体（または書き出し）が一致するものだけを結ぶ。条件が複数なら全部。3番目が true は、ほかにも条件が残る */
const EXACT_NOTES: [RegExp, Need[], boolean?][] = [
  // 留学の提出書類一覧表の備考
  [/^18歳未満の申請人が高校に入学し、単身で生活する場合（入寮等する場合を除く。）$/, [{ key: "minorLivingAlone", is: "yes" }, { key: "highSchool", is: "yes" }]],
  [/^18歳未満の申請人が高校に入学し、単身で生活する場合（入寮等する場合を除く。）であって、直近の在留諸申請時から変更が生じている場合$/, [{ key: "minorLivingAlone", is: "yes" }, { key: "highSchool", is: "yes" }, { key: "supportArrangementChanged", is: "yes" }]],
  [/^18歳未満の申請人が単身で生活する場合（入寮等する場合を除く。）であって、直近の在留諸申請時から変更が生じている場合$/, [{ key: "minorLivingAlone", is: "yes" }, { key: "supportArrangementChanged", is: "yes" }]],
  [/^高校に入学する場合であって、学生交換計画又はこれに準ずる国際交流計画を策定していない場合$/, [{ key: "highSchool", is: "yes" }, { key: "exchangePlan", is: "no" }]],
  [/^本国法において申請人が未成年である場合。ただし、学生交換計画を策定している場合は不要。$/, [{ key: "minorUnderHomeLaw", is: "yes" }, { key: "exchangePlan", is: "no" }]],
  [/^高校に入学する場合であって、かつ、教育機関において１年以上の日本語学習歴を有している場合$/, [{ key: "highSchool", is: "yes" }, { key: "japaneseStudyYear", is: "yes" }]],
  // 就労資格の案内の、転職後の初回の更新で出す源泉徴収の書類
  [/^転職後、初回の更新許可申請の場合のみ。源泉徴収の免除を受ける機関の場合のみ。/, [{ key: "jobChangeFirstRenewal", is: "yes" }, { key: "withholdingExempt", is: "yes" }]],
  [/^転職後、初回の更新許可申請の場合のみ。納期の特例の承認を受けている場合$/, [{ key: "jobChangeFirstRenewal", is: "yes" }, { key: "paymentSpecialRule", is: "yes" }]],
  // 以下の原文の場所は docs/official/reconciliation/conditions-2026-12-06.md
  [/^(「研究（転勤）」|基準省令ただし書きの適用を受ける者（転勤）)の場合のみ/, [yes("researchTransfer")]],
  [/^旅券を提示できない場合のみ$/, [yes("noPassport")]],
  [/^申請取次者が書類を提出する場合のみ$/, [yes("agentSubmits")]],
  [/^(1通。)?日本において養子縁組を成立させた場合のみ(提出する)?$/, [yes("adoptedInJapan")]],
  [/^一度も入管当局へ提出したことがない方のみ$/, [yes("criminalRecordNeverSubmitted")]],
  [/^申請人が「定住者」の方の扶養を受ける日系人の場合で、一度も入管当局へ提出したことがない方のみ$/, [yes("nikkeiDependent"), yes("criminalRecordNeverSubmitted")]],
  [/^常勤職員として「教授」で在留していた方が、更新申請時点で転職等により非常勤職員となっている場合のみ$/, [yes("professorNowPartTime")]],
  [/^医師・歯科医師以外の場合のみ/, [yes("notDoctorDentist")]],
  [/^医師・歯科医師以外の方が、転職後の初回の更新許可申請を行う場合のみ$/, [yes("notDoctorDentist"), yes("jobChangeFirstRenewal")]],
  [/派遣状等（[^）]*）に、地位・職歴が記載されている場合は提出不要（チェックシートで△）$/, [no("careerInDispatchLetter")]],
  [/^住民税の納付を証明する資料を提出できない場合のみ$/, [yes("cannotProveTaxPayment")]],
  [/^80点以上として、提出資料の一部の省略を希望する場合のみ$/, [yes("omitAs80Points")]],
  [/^申請時に、社会保険適用事業所の事業主である場合のみ/, [yes("employerNow")]],
  [/^「特別高度人材」の確認を受けて1年以上継続して在留している場合(?=。|$)/, [yes("jskipConfirmedYear")]],
  [/^直近の在留諸申請時以降、新たに奨学金の給付を受ける場合（国費留学制度によるものを除く。/, [yes("newScholarshipNotGov")]],
  [/^直近の在留諸申請時以降、新たに奨学金の給付を受ける場合（詳細は/, [yes("newScholarship")]],
  [/^所属機関が大学・専修学校専門課程（専ら日本語教育を受ける者を除く。）以外の場合$/, [no("universityOrVocational")]],
  // 留学の更新の備考（別表で分かれる注記は、どの国でも共通の条件だけを結び、partial にする）
  [new RegExp(`^${GUIDED}$`), [yes("guidedOnWork")]],
  [new RegExp(`^滞在費を本人支弁とする場合。${GUIDED}$`), [yes("payerSelf"), yes("guidedOnWork")]],
  [new RegExp(`^滞在費を他人支弁とする場合。${GUIDED}$`), [yes("payerOther"), yes("guidedOnWork")]],
  // アルバイトの期間（1年以上・1年未満）は書類の名前にあり、askOf で足す
  [new RegExp(`^滞在費を本人支弁とする場合。(${GUIDED}、かつ、${WORK_INCOME}|${WORK_INCOME}、かつ、${GUIDED})$`), [yes("payerSelf"), yes("guidedOnWork"), yes("workIncomeForCosts")]],
  [/^滞在費を本人支弁とする場合。【別表掲載国・地域】本邦での資格外活動許可により/, [yes("payerSelf"), yes("workIncomeForCosts")], true],
  [/^滞在費を他人支弁とする場合。本邦に居住するものが経費支弁者となる場合、かつ、(直近の在留期間更新許可申請時において、)?資格外活動許可に係る指導を受けている場合$/, [yes("payerOther"), yes("payerInJapan"), yes("guidedOnWork")]],
  [/^滞在費を他人支弁とする場合。【別表掲載国・地域】本邦に居住するものが経費支弁者となる場合/, [yes("payerOther"), yes("payerInJapan")], true],
];

/** 注記のうち、条件ではないと原文で確かめた文。判定の前に取り除く（残りが空なら「当てはまる」で必要） */
const NOT_CONDITIONS: RegExp[] = [
  // 永住の案内ページ4・5：対象期間の案内
  /このときは、住民税・年金等の対象期間が短くなる（[^）]*）ため、案内ページの4の一覧表を確認する(?=。?$)/,
  /住民税・年金等の対象期間は1年になるため、案内ページの5の一覧表を確認する/,
  /今後1年間に所属機関から受ける（予定）年収を証するもの/,
  // 就労資格の案内：免除を受ける機関は、別の行の開設届出書が要らない
  /この場合は、下の給与支払事務所等の開設届出書等は不要/,
  /この場合、下記の開設届出書等は別途確認すること/,
  /法定調書合計表を提出できない理由を明らかにする資料/,
  // 特定技能の第1表：あわせて出す物
  /前回提出すべきだった納税証明書や通知書の写しなども必要/,
  // 特定技能の様式の書き方の案内
  /申請人の署名と、申請人が十分に理解できる言語での記載が必要/,
  // 定住者の案内：資料の例・通数
  /^(適宜（)?例：身分証明書（IDカード）、運転免許証、軍役証明書、選挙人手帳等）?/,
  /^適宜（例：祖父母及び父母の旅券、死亡証明書、運転免許証等）/,
  /^例：祖父母及び父母の旅券、死亡証明書、運転免許証等/,
  /^1通。/,
  // 就労資格の案内：書類の中身の説明
  /沿革、役員、組織、事業内容（主要取引先と取引実績を含む）等が記載されたもの、又はこれに準ずる文書/,
  // チェックシートの条件付きの記号
  /^（チェックシートで△）$/,
];

/** 規則が尋ねる条件。規則に ask があればそれ（「当てはまる」で必要）、なければ注記の文言から引く */
export function askOf(rule: RequirementRule): Ask | undefined {
  if (rule.asks) return { key: rule.asks[0].key, partial: rule.asksPartial ?? false, all: rule.asks };
  if (rule.ask) return { key: rule.ask, partial: false };
  const note = rule.note ?? "";
  // 身分を証する文書は多くの規則の表にあるため、ここでまとめて質問に結ぶ。注記の条件が「本人以外」でない行は対象にしない
  if (/^(eijuu_)?agent_identity_document$/.test(rule.id) && note.includes("本人以外")) return { key: "proxy", partial: false };
  // 永住の住民税（特別徴収でない期間）と社会保険（事業主）。対象期間は名称の年数ごとに別の質問。高度人材は70点と80点で期間が違い、
  // 点数の入力が無いため、長い方の期間で尋ねる（「いいえ」はどちらでも不要。「はい」は必要と決めない）。
  // 住民税は「ある方は提出・全期間特別徴収なら不要」で言い切れる。事業主の2書類はどちらを出すか決まらないため partial
  const [eijuuDoc = "", eijuu] = /^eijuu_(resident_tax_timely|social_insurance_\w+)/.exec(rule.id) ?? [];
  if (eijuu) {
    const employer = eijuu.startsWith("social");
    const points = rule.name.includes("80点以上");
    const years = points ? (employer ? 2 : 3) : /^直近(\d)年/.exec(rule.name)![1];
    const key = `${employer ? "socialEmployer" : "taxNotWithheld"}${years}y` as ConditionKey;
    if (!employer) return { key, partial: points };
    // 事業主は「領収証書の写し」か「納入証明書等」のいずれか。どちらを出すかを尋ねる
    const chosen: Need = { key: "socialByCertificate", is: eijuuDoc.includes("certificate") ? "yes" : "no" };
    return { key, partial: points, all: [yes(key), chosen] };
  }
  const exact = EXACT_NOTES.find(([re]) => re.test(note));
  if (exact) {
    const period = /アルバイト[^）]*１年(以上|未満)/.exec(rule.name)?.[1];
    const all = period ? [...exact[1], period === "以上" ? yes("partTimeOverYear") : no("partTimeOverYear")] : exact[1];
    return { key: all[0].key, partial: exact[2] ?? false, all };
  }
  for (const a of NOTE_ASKS) {
    if (a.name && !a.name.test(rule.name)) continue;
    const m = a.phrase.exec(note);
    if (!m) continue;
    const rest = NOT_CONDITIONS.reduce((s, re) => s.replace(re, ""), note.slice(0, m.index) + note.slice(m.index + m[0].length));
    // 条件でない文を除いた残りが、句点と「のみ」だけなら、条件はこれで全部
    // 国民健康保険の期間は直近2年間で尋ねる。対象期間が2年と言い切れない書類は「当てはまる」でも必要と決めない
    const shorter = a.key === "nhiPast" && !rule.name.includes("直近2年");
    const whole = !a.partial && !shorter && (a.whole || /^(のみ|である|。)*$/.test(rest));
    return { key: a.key, partial: !whole };
  }
  return undefined;
}

/** 回答。未回答なら、入力済みの項目から言えるときだけ「当てはまる」とする（入力から「当てはまらない」とは決めない） */
export function answerOf(c: CaseRecord, key: ConditionKey): { answer: "yes" | "no"; from?: "agentName" | "companyName" | "nhiNow" } | undefined {
  const given = c.formDetails.conditions[key];
  if (given) return { answer: given };
  // 申請書の取次者欄に氏名があれば、本人以外（申請取次者）が提出する
  if (key === "proxy" && c.formDetails.agentName.trim()) return { answer: "yes", from: "agentName" };
  // 会社の名前に法人の種類があれば、事業は法人で行う（外国法人の名前などは言えないため、未回答のまま）
  if (key === "corporation" && /株式会社|有限会社|合同会社|合名会社|合資会社|法人/.test(c.employment.companyName)) return { answer: "yes", from: "companyName" };
  // 今、国民健康保険に加入していれば、直近の期間にも加入していた期間がある
  if (key === "nhiPast" && c.formDetails.conditions.nhiNow === "yes") return { answer: "yes", from: "nhiNow" };
  return undefined;
}
