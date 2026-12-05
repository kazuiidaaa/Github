import type { ConditionKey } from "../formDetails";
import type { CaseRecord } from "../types";
import type { RequirementRule } from "./rules";

/** 書類が尋ねる条件。partial は、条件がほかにも残る（「当てはまらない」なら不要だが、「当てはまる」だけでは必要と決まらない） */
export interface Ask {
  key: ConditionKey;
  partial: boolean;
}

/**
 * 注記の文言から、書類を質問に結ぶ表。文言は docs/official の原文で確かめたものだけを置く（原文で意味が確かめられない条件は置かない）。
 * phrase が注記にあり、その条件が満たされないなら書類は要らない、という関係のものに限る。
 * 注記が phrase だけ（後ろに「。」だけ）のときは「当てはまる」で必要。後ろに別の文があるときは、別の条件や例外がありうるため partial。
 * whole が true のものは、後ろの文が条件ではない（出典の注記だけ）ことを確かめてある。
 * partial が true のものは、1つの質問が複数の人の分をまとめて尋ねるため、「当てはまる」でも必要と決めない。
 * partial が true のものは、1つの質問が複数の人の分をまとめて尋ねるため、「当てはまる」でも必要と決めない。
 */
const NOTE_ASKS: { key: ConditionKey; phrase: RegExp; whole?: boolean; partial?: boolean; name?: RegExp }[] = [
  // 永住の一覧表「現在、国民健康保険に加入している方は提出してください」。ほかの文は対象者・黒塗り・理由書の案内で、条件ではない
  { key: "nhiNow", phrase: /現在、国民健康保険に加入している(場合|方)は?に?提出する/, whole: true },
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
  // 永住の一覧表「住民税が特別徴収されていない期間がある方は、当該期間分について提出」「社会保険適用事業所の事業主である期間がある方は」
  { key: "residentTaxSelfPaid", phrase: /住民税が特別徴収（給与から天引き）されていない期間がある場合/ },
  { key: "socialInsuranceOwner", phrase: /社会保険適用事業所の事業主である期間がある(場合|方)/ },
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
  // 定住者の案内「日本の役所に届出をしている場合にのみ提出」。届出の種類は書類の名前で分ける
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
];

/** 規則が尋ねる条件。規則に ask があればそれ（「当てはまる」で必要）、なければ注記の文言から引く */
export function askOf(rule: RequirementRule): Ask | undefined {
  if (rule.ask) return { key: rule.ask, partial: false };
  const note = rule.note ?? "";
  // 身分を証する文書は多くの規則の表にあるため、ここでまとめて質問に結ぶ。注記の条件が「本人以外」でない行は対象にしない
  if (/^(eijuu_)?agent_identity_document$/.test(rule.id) && note.includes("本人以外")) return { key: "proxy", partial: false };
  for (const a of NOTE_ASKS) {
    if (a.name && !a.name.test(rule.name)) continue;
    const m = a.phrase.exec(note);
    if (!m) continue;
    const rest = note.slice(0, m.index) + note.slice(m.index + m[0].length);
    const whole = !a.partial && (a.whole || /^。?$/.test(rest.replace(/^のみ/, "")));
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
