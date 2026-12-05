// 文化活動の認定・変更・更新の提出書類。取得は rules.ts の BUNKA_KATSUDO_ACQUISITION（#420）。
// 原文は docs/official/bunkakatsudo{1,2}_2026-12-05.txt（案内ページ「文化活動」１・２）。照合表は docs/official/reconciliation/bunkakatsudo-2026-12-05.md。
// ページ１と２の違いは「当該専門家の経歴及び業績」の資料だけ。活動の種類の入力欄がないため、この行は要確認（取得の BK-1 と同じ）。更新には、業績と専門家の資料がない。
// 英語・韓国語は仮訳（lib/i18n/ruleTexts.ts が BUNKA_KATSUDO_TRANSLATIONS を取り込む）。
import type { CommonProcedure, RequirementRule, RuleSet, RuleSource } from "./rules";

const CHECKED_AT = "2026-12-05";
const SOURCES: RuleSource[] = [
  { title: "在留資格「文化活動」（出入国在留管理庁）", url: "https://www.moj.go.jp/isa/applications/status/culturalactivities.html", kind: "page", comparedAt: CHECKED_AT },
  { title: "在留資格「文化活動」１（出入国在留管理庁）", url: "https://www.moj.go.jp/isa/applications/status/culturalactivities01.html", kind: "page", comparedAt: CHECKED_AT },
  { title: "在留資格「文化活動」２（専門家の指導を受けて修得する場合。出入国在留管理庁）", url: "https://www.moj.go.jp/isa/applications/status/culturalactivities02.html", kind: "page", comparedAt: CHECKED_AT },
];

export const BUNKA_KATSUDO_TRANSLATIONS: Record<string, readonly [en: string, ko: string]> = {
  "文化活動 在留資格認定証明書交付申請": ["Cultural Activities: certificate of eligibility", "문화활동 사증발급인정서 교부 신청"],
  "文化活動 在留資格変更許可申請": ["Cultural Activities: change of status of residence", "문화활동 체류자격 변경 허가 신청"],
  "文化活動 在留期間更新許可申請": ["Cultural Activities: extension of the period of stay", "문화활동 체류기간 연장 허가 신청"],
  "在留資格「文化活動」（出入国在留管理庁）": ["Status of residence \"Cultural Activities\" (Immigration Services Agency)", "체류자격 \"문화활동\"(출입국재류관리청)"],
  "在留資格「文化活動」１（出入国在留管理庁）": ["Status of residence \"Cultural Activities\" 1 (Immigration Services Agency)", "체류자격 \"문화활동\" 1(출입국재류관리청)"],
  "在留資格「文化活動」２（専門家の指導を受けて修得する場合。出入国在留管理庁）": ["Status of residence \"Cultural Activities\" 2 (acquiring skills under expert guidance; Immigration Services Agency)", "체류자격 \"문화활동\" 2(전문가의 지도를 받아 습득하는 경우. 출입국재류관리청)"],
  "申請人本人以外の方が申請書類を提出する場合の、提出する方の身分を証する文書（提示）": ["Document proving the identity of the person submitting the application, if not the applicant (presentation)", "신청인 본인 이외의 사람이 신청 서류를 제출하는 경우, 제출하는 사람의 신분을 증명하는 문서(제시)"],
  "申請人本人以外の方が提出する場合のみ。会社の身分証明書等": ["Only if someone other than the applicant submits. For example, a company ID card", "신청인 본인 이외의 사람이 제출하는 경우에만. 회사 신분증 등"],
  "申請人本人以外の方が提出する場合のみ。申請取次者証明書、戸籍謄本等": ["Only if someone other than the applicant submits. For example, an application agent certificate or a family register", "신청인 본인 이외의 사람이 제출하는 경우에만. 신청 대행자 증명서, 호적등본 등"],
  "(1)申請人本人又は受入れ機関が作成した日本での活動内容及びその期間を明らかにする文書 1通 (2)申請人本人が当該活動を行おうとする機関の概要を明らかにする資料（パンフレット等） 適宜。日本で発行される証明書は発行日から3か月以内のもの。外国語の書類には日本語の訳文を添付する": ["(1) One document by the applicant or the host organization showing the activities in Japan and their period. (2) Materials outlining the organization where the activities will take place (pamphlets, etc.), as appropriate. Certificates issued in Japan must be within 3 months of issue. Attach a Japanese translation to documents in a foreign language", "(1) 신청인 본인 또는 수용 기관이 작성한, 일본에서의 활동 내용과 기간을 밝히는 문서 1통 (2) 해당 활동을 하려는 기관의 개요를 밝히는 자료(팸플릿 등) 적절히. 일본에서 발행되는 증명서는 발행일로부터 3개월 이내의 것. 외국어 서류에는 일본어 번역문을 첨부"],
  "次のいずれか。関係団体からの推薦状 1通／過去の活動に関する報道 適宜／入賞、入選等の実績 適宜／過去の論文、作品等の目録 適宜／これらに準ずる文書 適宜": ["Any one of: a recommendation from a related organization (1); press coverage of past activities; records of prizes or selections; a list of past papers or works; or equivalent documents", "다음 중 하나. 관계 단체의 추천장 1통 / 과거 활동에 관한 보도 / 입상·입선 등의 실적 / 과거의 논문·작품 등의 목록 / 이에 준하는 문서"],
  "(1)申請人本人が経費を支弁する場合は、次のいずれか：給付金額及び給付期間を明示した奨学金給付に関する証明書 1通／申請人本人名義の銀行等における預金残高証明書／これらに準ずる文書（適宜）。(2)申請人本人以外の者が経費を支弁する場合は、経費負担者に係る次の資料：住民税の課税（又は非課税）証明書及び納税証明書（1年間の総所得及び納税状況が記載されたもの） 各1通（両方が記載されていれば、いずれか一方でよい。1月1日現在の住所の市区町村が発行）／経費支弁者が外国にいる場合は、経費支弁者名義の銀行等における預金残高証明書（適宜）／これらに準ずる文書（適宜）。転居等で発行されない場合は、地方出入国在留管理官署に問い合わせる": ["(1) If the applicant pays: a scholarship certificate stating the amount and period (1), a bank balance certificate in the applicant's name, or equivalent documents. (2) If someone else pays: that person's residence tax (or exemption) certificate and tax payment certificate showing one year of total income and tax payment, one each (one is enough if it shows both; issued by the municipality of residence as of January 1); if that person is abroad, a bank balance certificate in their name; or equivalent documents. If it cannot be issued (e.g. after moving), ask the regional immigration office", "(1) 신청인 본인이 경비를 부담하는 경우 다음 중 하나: 지급 금액과 기간을 명시한 장학금 지급 증명서 1통 / 본인 명의의 예금 잔액 증명서 / 이에 준하는 문서. (2) 본인 이외의 사람이 부담하는 경우 경비 부담자의 다음 자료: 주민세 과세(비과세) 증명서와 납세증명서(1년간의 총소득과 납세 상황이 기재된 것) 각 1통(둘 다 기재되어 있으면 하나로 가능. 1월 1일 현재 주소지의 시구정촌 발행) / 부담자가 외국에 있으면 부담자 명의의 예금 잔액 증명서 / 이에 준하는 문서. 이사 등으로 발행되지 않으면 지방 출입국재류관리관서에 문의"],
  "(1)申請人本人が経費を支弁する場合は、次のいずれか：給付金額及び給付期間を明示した奨学金給付に関する証明書 1通／申請人本人名義の銀行等における預金残高証明書／これらに準ずる文書（適宜）。(2)申請人本人以外の者が経費を支弁する場合は、経費負担者に係る次の資料：住民税の課税（又は非課税）証明書及び納税証明書（1年間の総所得及び納税状況が記載されたもの） 各1通（両方が記載されていれば、いずれか一方でよい。1月1日現在の住所の市区町村が発行）／経費支弁者が外国にいる場合は、経費支弁者名義の銀行等における預金残高証明書（適宜）／これらに準ずる文書（適宜）": ["(1) If the applicant pays: a scholarship certificate stating the amount and period (1), a bank balance certificate in the applicant's name, or equivalent documents. (2) If someone else pays: that person's residence tax (or exemption) certificate and tax payment certificate showing one year of total income and tax payment, one each (one is enough if it shows both; issued by the municipality of residence as of January 1); if that person is abroad, a bank balance certificate in their name; or equivalent documents", "(1) 신청인 본인이 경비를 부담하는 경우 다음 중 하나: 지급 금액과 기간을 명시한 장학금 지급 증명서 1통 / 본인 명의의 예금 잔액 증명서 / 이에 준하는 문서. (2) 본인 이외의 사람이 부담하는 경우 경비 부담자의 다음 자료: 주민세 과세(비과세) 증명서와 납세증명서(1년간의 총소득과 납세 상황이 기재된 것) 각 1통(둘 다 기재되어 있으면 하나로 가능. 1월 1일 현재 주소지의 시구정촌 발행) / 부담자가 외국에 있으면 부담자 명의의 예금 잔액 증명서 / 이에 준하는 문서"],
  "(1)申請人本人が経費を支弁する場合は、次のいずれか：給付金額及び給付期間を明示した奨学金給付に関する証明書 1通／申請人本人名義の銀行等における預金残高証明書／これらに準ずる文書（適宜）。(2)申請人本人以外の者が経費を支弁する場合は、経費負担者に係る次の資料：住民税の課税（又は非課税）証明書及び納税証明書（1年間の総所得及び納税状況が記載されたもの） 各1通（両方が記載されていれば、いずれか一方でよい。1月1日現在の住所の市区町村が発行）／経費支弁者が外国にいる場合は、経費支弁者名義の銀行等における預金残高証明書（適宜）／これらに準ずる文書（適宜）。入国後間もない場合や転居等で発行されない場合は、地方出入国在留管理官署に問い合わせる": ["(1) If the applicant pays: a scholarship certificate stating the amount and period (1), a bank balance certificate in the applicant's name, or equivalent documents. (2) If someone else pays: that person's residence tax (or exemption) certificate and tax payment certificate showing one year of total income and tax payment, one each (one is enough if it shows both; issued by the municipality of residence as of January 1); if that person is abroad, a bank balance certificate in their name; or equivalent documents. If it cannot be issued (e.g. shortly after entry or after moving), ask the regional immigration office", "(1) 신청인 본인이 경비를 부담하는 경우 다음 중 하나: 지급 금액과 기간을 명시한 장학금 지급 증명서 1통 / 본인 명의의 예금 잔액 증명서 / 이에 준하는 문서. (2) 본인 이외의 사람이 부담하는 경우 경비 부담자의 다음 자료: 주민세 과세(비과세) 증명서와 납세증명서(1년간의 총소득과 납세 상황이 기재된 것) 각 1통(둘 다 기재되어 있으면 하나로 가능. 1월 1일 현재 주소지의 시구정촌 발행) / 부담자가 외국에 있으면 부담자 명의의 예금 잔액 증명서 / 이에 준하는 문서. 입국한 지 얼마 되지 않았거나 이사 등으로 발행되지 않으면 지방 출입국재류관리관서에 문의"],
  "専門家の指導を受けて修得する場合（文化活動２）のみ。次のいずれか。免許等の写し 1通／論文、作品集等 適宜／履歴書 1通": ["Only when acquiring skills under expert guidance (Cultural Activities 2). Any one of: a copy of a licence (1); papers or collections of works; or a resume (1)", "전문가의 지도를 받아 습득하는 경우(문화활동 2)에만. 다음 중 하나. 면허 등의 사본 1통 / 논문·작품집 등 / 이력서 1통"],
};

const TITLES: Record<CommonProcedure, string> = {
  coe: "文化活動 在留資格認定証明書交付申請",
  change: "文化活動 在留資格変更許可申請",
  renewal: "文化活動 在留期間更新許可申請",
};
const EXPENSE_NOTES: Record<CommonProcedure, string> = {
  coe: "(1)申請人本人が経費を支弁する場合は、次のいずれか：給付金額及び給付期間を明示した奨学金給付に関する証明書 1通／申請人本人名義の銀行等における預金残高証明書／これらに準ずる文書（適宜）。(2)申請人本人以外の者が経費を支弁する場合は、経費負担者に係る次の資料：住民税の課税（又は非課税）証明書及び納税証明書（1年間の総所得及び納税状況が記載されたもの） 各1通（両方が記載されていれば、いずれか一方でよい。1月1日現在の住所の市区町村が発行）／経費支弁者が外国にいる場合は、経費支弁者名義の銀行等における預金残高証明書（適宜）／これらに準ずる文書（適宜）。転居等で発行されない場合は、地方出入国在留管理官署に問い合わせる",
  change: "(1)申請人本人が経費を支弁する場合は、次のいずれか：給付金額及び給付期間を明示した奨学金給付に関する証明書 1通／申請人本人名義の銀行等における預金残高証明書／これらに準ずる文書（適宜）。(2)申請人本人以外の者が経費を支弁する場合は、経費負担者に係る次の資料：住民税の課税（又は非課税）証明書及び納税証明書（1年間の総所得及び納税状況が記載されたもの） 各1通（両方が記載されていれば、いずれか一方でよい。1月1日現在の住所の市区町村が発行）／経費支弁者が外国にいる場合は、経費支弁者名義の銀行等における預金残高証明書（適宜）／これらに準ずる文書（適宜）",
  renewal: "(1)申請人本人が経費を支弁する場合は、次のいずれか：給付金額及び給付期間を明示した奨学金給付に関する証明書 1通／申請人本人名義の銀行等における預金残高証明書／これらに準ずる文書（適宜）。(2)申請人本人以外の者が経費を支弁する場合は、経費負担者に係る次の資料：住民税の課税（又は非課税）証明書及び納税証明書（1年間の総所得及び納税状況が記載されたもの） 各1通（両方が記載されていれば、いずれか一方でよい。1月1日現在の住所の市区町村が発行）／経費支弁者が外国にいる場合は、経費支弁者名義の銀行等における預金残高証明書（適宜）／これらに準ずる文書（適宜）。入国後間もない場合や転居等で発行されない場合は、地方出入国在留管理官署に問い合わせる",
};

const row = (id: string, name: string, note: string | undefined, level: "required" | "check" = "required", party: "applicant" | "organization" = "applicant"): RequirementRule => ({
  id,
  name,
  party,
  categories: ["1", "2", "3", "4"],
  level,
  ...(note ? { note } : {}),
});

/** common は procedureCommonRules(procedure)（申請書・写真・旅券） */
export function bunkaKatsudoRuleSet(procedure: CommonProcedure, common: RequirementRule[]): RuleSet {
  const rules: RequirementRule[] = [...common];
  if (procedure === "coe") {
    rules.push(row("return_envelope", "返信用封筒（定形封筒に宛先を明記し、簡易書留用の切手を貼付したもの）", "申請結果（認定証明書等）の返送に使用する", "required", "organization"));
  }
  rules.push(row("bunka_activity_documents", "具体的な活動の内容、期間及び当該活動を行おうとする機関の概要を明らかにする資料", "(1)申請人本人又は受入れ機関が作成した日本での活動内容及びその期間を明らかにする文書 1通 (2)申請人本人が当該活動を行おうとする機関の概要を明らかにする資料（パンフレット等） 適宜。日本で発行される証明書は発行日から3か月以内のもの。外国語の書類には日本語の訳文を添付する"));
  if (procedure !== "renewal") rules.push(row("bunka_achievements", "学術上又は芸術上の業績を明らかにする資料", "次のいずれか。関係団体からの推薦状 1通／過去の活動に関する報道 適宜／入賞、入選等の実績 適宜／過去の論文、作品等の目録 適宜／これらに準ずる文書 適宜"));
  rules.push(row("bunka_expense_capacity", "申請人の日本滞在中の経費支弁能力を証する文書", EXPENSE_NOTES[procedure]));
  if (procedure !== "renewal") rules.push(row("bunka_expert_career", "当該専門家の経歴及び業績を明らかにする資料", "専門家の指導を受けて修得する場合（文化活動２）のみ。次のいずれか。免許等の写し 1通／論文、作品集等 適宜／履歴書 1通", "check"));
  rules.push(row("agent_identity_document", "申請人本人以外の方が申請書類を提出する場合の、提出する方の身分を証する文書（提示）", procedure === "coe" ? "申請人本人以外の方が提出する場合のみ。会社の身分証明書等" : "申請人本人以外の方が提出する場合のみ。申請取次者証明書、戸籍謄本等", "check"));
  return {
    id: `bunka_katsudo_${procedure}`,
    title: TITLES[procedure],
    procedureType: procedure,
    residenceStatus: "文化活動",
    checkedAt: CHECKED_AT,
    sources: SOURCES,
    rules,
  };
}
