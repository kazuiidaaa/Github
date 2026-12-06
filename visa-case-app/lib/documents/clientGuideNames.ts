import { HSP_EVIDENCE_RULE_PREFIX, RULE_SETS } from "../requirements/rules";
import { legacyRequirementNameTranslation } from "./clientGuideLegacyNames";
import type { Lang } from "./lang";

// 書類名の台帳。規則（lib/requirements/rules.ts）の書類名の訳は、画面もご案内書類も、ここから引く。
// 例外：特定技能・文化活動などの規則ファイルで、規則と並べて登録する書類名は、そのファイルに置く（ruleTexts.ts が引く）。
// キーは、規則の書類名（日本語の原文）そのもの。保存済みの content_json の書類名から、表示・出力の時点で引く。
// 訳文は、行政書士が依頼者へお渡しする前に確認する（docs/client-guide-languages.md）。
// 表示の書式（訳文（原文）／原文（Not translated））は、clientGuide.ts の requirementNameCell が決める。

type Translated = readonly [en: string, ko: string];

export const REQUIREMENT_NAME_TRANSLATIONS: Record<string, Translated> = {
  "写真（縦4cm×横3cm）": ["Photo (4 cm tall x 3 cm wide)", "사진(세로 4cm×가로 3cm)"],
  "写真（40mm×30mm）": ["Photo (40 mm x 30 mm)", "사진(40mm×30mm)"],
  "パスポート及び在留カード（提示）": ["Passport and Residence Card (to be presented)", "여권 및 재류카드(제시)"],
  "住民税の課税（又は非課税）証明書及び納税証明書": [
    "Resident tax assessment (or exemption) certificate and tax payment certificate",
    "주민세 과세(또는 비과세) 증명서 및 납세증명서",
  ],
  "給与支払事務所等の開設届出書の写し": [
    "Copy of the notification of establishment of a salary payment office, etc.",
    "급여지급사무소 등 개설신고서 사본",
  ],
  "直近3か月分の所得税徴収高計算書の写し": [
    "Copy of the income tax collection statements for the most recent 3 months",
    "최근 3개월분 소득세 징수액 계산서 사본",
  ],
  "所属機関の代表者に関する申告書（参考様式）": [
    "Declaration concerning the representative of the affiliated organization (reference form)",
    "소속 기관 대표자에 관한 신고서(참고 양식)",
  ],
  "カテゴリー1に該当することを証明する文書（四季報の写し、上場を証明する文書の写し等）": [
    "Document proving that the organization falls under Category 1 (e.g., a copy of the Japan Company Handbook, a copy of a document proving a stock exchange listing)",
    "카테고리 1에 해당함을 증명하는 문서(『회사사계보(会社四季報)』 사본, 상장을 증명하는 문서 사본 등)",
  ],
  "在留申請オンラインシステムの利用申出の承認を証明する文書（承認のお知らせメール等）": [
    "Document proving approval of the application to use the Online Residency Application System (e.g., the approval notification e-mail)",
    "재류 신청 온라인 시스템 이용 신청의 승인을 증명하는 문서(승인 안내 이메일 등)",
  ],
  "提出書類省略に関する説明書（「留学」から「技術・人文知識・国際業務」又は「研究」への変更）（参考様式）": [
    "Explanation of omitted documents (change from \"Student\" to \"Engineer/Specialist in Humanities/International Services\" or \"Researcher\") (reference form)",
    "제출 서류 생략에 관한 설명서(「유학」에서 「기술·인문지식·국제업무」 또는 「연구」로 변경)(참고 양식)",
  ],
  "専門士・高度専門士の称号を付与されたことを証明する文書（専攻科修了の場合は修了証明書）": [
    "Document proving that the title of Senmonshi or Advanced Senmonshi was awarded (a certificate of completion if the advanced course was completed)",
    "전문사·고도전문사 칭호를 부여받았음을 증명하는 문서(전공과를 수료한 경우 수료증명서)",
  ],
  "申請人の派遣労働に関する誓約書（所属機関（派遣元）用・派遣先用）（参考様式）": [
    "Written pledge regarding the applicant's dispatch work (one for the affiliated organization (dispatching company) and one for the client company) (reference form)",
    "신청인의 파견 근로에 관한 서약서(소속 기관(파견 회사)용·파견처용)(참고 양식)",
  ],
  "派遣先での活動内容及び派遣契約期間を明らかにする資料の写し（労働条件通知書（雇用契約書）、労働者派遣個別契約書）": [
    "Copies of materials showing the activities at the client company and the dispatch contract period (notice of working conditions (employment contract), individual worker dispatch contract)",
    "파견처에서의 활동 내용 및 파견 계약 기간을 밝히는 자료의 사본(근로조건통지서(고용계약서), 근로자 파견 개별계약서)",
  ],
  "申請人の学歴及び職歴その他経歴等を証明する文書（履歴書、卒業証明書、在職証明書等）": [
    "Documents proving the applicant's education, work history, and other background (résumé, graduation certificate, employment certificate, etc.)",
    "신청인의 학력 및 경력 등을 증명하는 문서(이력서, 졸업증명서, 재직증명서 등)",
  ],
  // 特定活動（特定研究等活動・特定情報処理活動）の書類名。画面の訳表（ruleTexts.ts）が案内書類の訳表から引くため、ここに置く（Issue #334）
  "外国人社員リスト": [
    "List of foreign employees",
    "외국인 사원 리스트",
  ],
  "同意書": [
    "Consent form",
    "동의서",
  ],
  "活動の内容、期間、地位及び報酬を証する文書（次のいずれか）": [
    "Document certifying the activity, period, position and remuneration (any of the following)",
    "활동의 내용, 기간, 지위 및 보수를 증명하는 문서(다음 중 하나)",
  ],
  "卒業証明書及び職歴その他経歴を証する文書": [
    "Graduation certificate and documents certifying work history and other background",
    "졸업증명서 및 경력 기타 이력을 증명하는 문서",
  ],
  "契約機関の概要及び事業活動を明らかにする資料：案内書（パンフレット等）": [
    "Materials showing the outline and business activities of the contracting organization: brochure (pamphlet, etc.)",
    "계약 기관의 개요 및 사업 활동을 밝히는 자료: 안내서(팸플릿 등)",
  ],
  "登記事項証明書": ["Certificate of registered matters (commercial registry certificate)", "등기사항증명서"],
  "事業内容を明らかにする資料（沿革・役員・組織・事業内容が記載された案内書等）": [
    "Materials showing the business (e.g., a brochure describing the company history, officers, organization, and business)",
    "사업 내용을 밝히는 자료(연혁·임원·조직·사업 내용이 기재된 안내서 등)",
  ],
  "直近3か月分の所得税徴収高計算書の写し（領収日付印のあるもの）": [
    "Copy of the income tax collection statements for the most recent 3 months (bearing the receipt date stamp)",
    "최근 3개월분 소득세 징수액 계산서 사본(영수일부인이 찍힌 것)",
  ],
  "源泉所得税の納期の特例の承認を受けていることを明らかにする資料": [
    "Material showing that approval of the special payment deadline for withholding income tax has been received",
    "원천소득세 납기 특례 승인을 받았음을 밝히는 자료",
  ],
  "返信用封筒（定形封筒に宛先を明記し、簡易書留用の切手を貼付したもの）": [
    "Return envelope (a standard-size envelope with the address written on it and stamps for simple registered mail attached)",
    "반신용 봉투(정형 봉투에 수신처를 명기하고 간이 등기우편용 우표를 붙인 것)",
  ],
  "所属機関のカテゴリーを証明する文書": [
    "Document proving the category of the affiliated organization",
    "소속 기관의 카테고리를 증명하는 문서",
  ],
  "派遣契約に基づいて就労する場合の資料（誓約書（派遣元用・派遣先用）、労働条件通知書、労働者派遣個別契約書）": [
    "Materials if working under a dispatch contract (written pledges (one for the dispatching company and one for the client company), notice of working conditions, individual worker dispatch contract)",
    "파견계약에 따라 근무하는 경우의 자료(서약서(파견 회사용·파견처용), 근로조건통지서, 근로자 파견 개별계약서)",
  ],
  "活動内容等を明らかにする資料（労働条件を明示する文書、役員報酬を定める定款の写し等）": [
    "Materials showing the activities, etc. (a document stating the working conditions, a copy of the articles of incorporation setting officers' remuneration, etc.)",
    "활동 내용 등을 밝히는 자료(근로조건을 명시한 문서, 임원 보수를 정한 정관 사본 등)",
  ],
  "学歴及び職歴その他経歴等を証明する文書（履歴書、卒業証明書又は在職証明書等）": [
    "Documents proving education, work history, and other background (résumé, graduation certificate, or employment certificate, etc.)",
    "학력 및 경력 등을 증명하는 문서(이력서, 졸업증명서 또는 재직증명서 등)",
  ],
  "事業内容を明らかにする資料（会社案内等）": [
    "Materials showing the business (e.g., a company brochure)",
    "사업 내용을 밝히는 자료(회사 소개서 등)",
  ],
  "直近年度の決算文書の写し": [
    "Copy of the financial statements of the most recent fiscal year",
    "최근 사업연도 결산 서류 사본",
  ],
  "源泉徴収の免除を受ける機関であることを明らかにする資料（外国法人の免除証明書等）": [
    "Material showing that the organization is exempt from withholding (e.g., an exemption certificate for a foreign corporation)",
    "원천징수 면제를 받는 기관임을 밝히는 자료(외국 법인의 면제증명서 등)",
  ],
  "旅券（パスポート）の写し": ["Copy of the passport", "여권 사본"],
  "事務所用施設の存在を明らかにする資料（賃貸借契約書の写し等）": [
    "Materials showing the existence of the office facilities (e.g., a copy of the lease agreement)",
    "사무소용 시설의 존재를 밝히는 자료(임대차계약서 사본 등)",
  ],
  "申請人の活動の内容等を明らかにする資料（役員就任、日本法人への転勤・他団体の役員就任、管理者としての雇用のいずれか）": [
    "Materials showing the applicant's activities, etc. (one of: appointment as an officer, transfer to a Japanese corporation or appointment as an officer of another organization, or employment as a manager)",
    "신청인의 활동 내용 등을 밝히는 자료(임원 취임, 일본 법인으로의 전근·다른 단체의 임원 취임, 관리자로서의 고용 중 하나)",
  ],
  "経営・管理に関する専門的な知識を有する者による評価を受けた事業計画書の写し": [
    "Copy of the business plan evaluated by a person with expert knowledge of business management",
    "경영·관리에 관한 전문 지식을 가진 자의 평가를 받은 사업계획서 사본",
  ],
  "事業内容を明らかにする資料（登記事項証明書、事業内容の詳細資料等）": [
    "Materials showing the business (certificate of registered matters, detailed materials on the business, etc.)",
    "사업 내용을 밝히는 자료(등기사항증명서, 사업 내용의 상세 자료 등)",
  ],
  "直近の年度の決算文書の写し": [
    "Copy of the financial statements of the most recent fiscal year",
    "최근 사업연도 결산 서류 사본",
  ],
  "所属機関がいずれのカテゴリーに該当するかを証明する文書": [
    "Document proving which category the affiliated organization falls under",
    "소속 기관이 어느 카테고리에 해당하는지를 증명하는 문서",
  ],
  "前年分の職員の給与所得の源泉徴収票等の法定調書合計表（写し）": [
    "Copy of the summary table of statutory reports, such as the withholding tax slips for employees' salaries of the previous year",
    "전년도 직원 급여소득 원천징수영수증 등의 법정조서합계표(사본)",
  ],
  "外国法人の源泉徴収に対する免除証明書その他の源泉徴収を要しないことを明らかにする資料": [
    "Exemption certificate from withholding for a foreign corporation or other material showing that withholding is not required",
    "외국 법인의 원천징수에 대한 면제증명서 그 밖에 원천징수가 필요 없음을 밝히는 자료",
  ],
  "常勤の職員が一人以上であることを明らかにする当該職員に係る賃金支払に関する文書及び住民票その他の資料": [
    "Documents on wage payments to the full-time employee(s), the resident record and other materials showing that there is at least one full-time employee",
    "상근 직원이 1명 이상임을 밝히는 해당 직원에 대한 임금 지급 관련 문서 및 주민표 그 밖의 자료",
  ],
  "直近の在留期間における事業の経営又は管理に関する活動内容を具体的に説明する文書［任意の様式］（前回の在留申請時から変更がある場合はその理由の説明を含む）": [
    "Document specifically explaining the business management activities during the most recent period of stay [any format] (including an explanation of the reasons if there are changes since the previous application)",
    "최근 체류기간 중의 사업 경영 또는 관리에 관한 활동 내용을 구체적으로 설명하는 문서[임의 양식](지난 체류 신청 때와 달라진 점이 있는 경우 그 이유의 설명 포함)",
  ],
  "所属機関における公租公課の履行状況を明らかにする資料": [
    "Materials showing the status of payment of public taxes and charges by the affiliated organization",
    "소속 기관의 공조공과 이행 상황을 밝히는 자료",
  ],
  "本邦事業所の設置について委託されていることが分かるもの（当該委託に係る契約書等）": [
    "Document showing that the establishment of the business office in Japan has been entrusted (e.g., the contract for the entrustment)",
    "본방 사업소의 설치를 위탁받았음을 알 수 있는 것(해당 위탁에 관한 계약서 등)",
  ],
  "事業を営むために必要な許認可の取得等をしていることを証する資料": [
    "Materials proving that the permits and licenses required to operate the business have been obtained",
    "사업을 영위하기 위해 필요한 허가·인가 등을 취득하고 있음을 증명하는 자료",
  ],
  "事業を営むために必要な許認可の取得等を証する資料": [
    "Materials proving that the permits and licenses required to operate the business have been obtained",
    "사업을 영위하기 위해 필요한 허가·인가 등의 취득을 증명하는 자료",
  ],
  "事務所用施設の存在を明らかにする資料（不動産登記簿謄本、賃貸借契約書等）": [
    "Materials showing the existence of the office facilities (certified copy of the real estate registry, lease agreement, etc.)",
    "사무소용 시설의 존재를 밝히는 자료(부동산 등기부등본, 임대차계약서 등)",
  ],
  "事業規模を明らかにする資料（常勤職員の賃金支払・住民票、貸借対照表、登記事項証明書等）": [
    "Materials showing the scale of the business (wage payments to and resident records of full-time employees, balance sheet, certificate of registered matters, etc.)",
    "사업 규모를 밝히는 자료(상근 직원의 임금 지급·주민표, 대차대조표, 등기사항증명서 등)",
  ],
  "日本語能力を明らかにする資料": ["Materials showing Japanese language ability", "일본어 능력을 밝히는 자료"],
  "経歴を明らかにする資料（学歴または職歴）": [
    "Materials showing background (education or work history)",
    "경력을 밝히는 자료(학력 또는 직무 경력)",
  ],
  "前年分の職員の給与所得の源泉徴収票等の法定調書合計表を提出できない理由を明らかにする資料": [
    "Material explaining why the summary table of statutory reports, such as the withholding tax slips for employees' salaries of the previous year, cannot be submitted",
    "전년도 직원 급여소득 원천징수영수증 등의 법정조서합계표를 제출할 수 없는 이유를 밝히는 자료",
  ],
  "ポイント計算表（高度専門職 第1号イ・ロ・ハのうち、活動の区分に応じたもの）": [
    "Points calculation table (Highly Skilled Professional, No. 1 (a), (b), or (c), whichever matches the type of activity)",
    "포인트 계산표(고도전문직 제1호 이·로·하 중 활동 구분에 해당하는 것)",
  ],
  "特別高度人材の基準に当たることを証する資料": ["Materials proving that the J-Skip criteria are met", "특별고도인재 기준에 해당함을 증명하는 자료"],
  "ポイント計算表の疎明資料（ポイントの合計が70点以上あることを確認できる資料）": [
    "Supporting materials for the points calculation table (materials confirming that the total is 70 points or more)",
    "포인트 계산표의 소명 자료(포인트 합계가 70점 이상임을 확인할 수 있는 자료)",
  ],
  "住民税の課税（又は非課税）証明書及び納税証明書（各1通）": [
    "Resident tax assessment (or exemption) certificate and tax payment certificate (1 copy each)",
    "주민세 과세(또는 비과세) 증명서 및 납세증명서(각 1통)",
  ],
  "住民税の納付を証明する資料（通帳の写し、領収証書等）": [
    "Materials proving payment of resident tax (copy of a bankbook, receipt, etc.)",
    "주민세 납부를 증명하는 자료(통장 사본, 영수증 등)",
  ],
  "公的年金・公的医療保険の資料の提出が困難な理由書": ["Statement of reasons why public pension or medical insurance materials are difficult to submit", "공적 연금·공적 의료보험 자료 제출이 곤란한 이유서"],
  "住民税の資料の提出が困難な理由書": [
    "Written explanation of why it is difficult to submit the resident tax materials",
    "주민세 자료를 제출하기 어려운 이유서",
  ],
  "国税の納税証明書（その3）：源泉所得税及び復興特別所得税、申告所得税及び復興特別所得税、消費税及び地方消費税、相続税、贈与税の5税目": [
    "National tax payment certificate (Type 3): the 5 taxes of withholding income tax and special reconstruction income tax, income tax and special reconstruction income tax on tax returns, consumption tax and local consumption tax, inheritance tax, and gift tax",
    "국세 납세증명서(그 3): 원천소득세 및 부흥특별소득세, 신고소득세 및 부흥특별소득세, 소비세 및 지방소비세, 상속세, 증여세의 5개 세목",
  ],
  "所得を証明するもの（預貯金通帳の写しなど）": [
    "Proof of income (e.g., a copy of a bank account passbook)",
    "소득을 증명하는 것(예·적금 통장 사본 등)",
  ],
  "公的年金の保険料の納付状況を証明する資料（被保険者記録照会回答票等、ねんきん定期便、ねんきんネット、国民年金保険料領収証書など）": [
    "Materials proving payment of public pension premiums (insured-record inquiry reply form, Nenkin Teikibin notice, Nenkin Net, National Pension premium receipts, etc.)",
    "공적연금 보험료 납부 상황을 증명하는 자료(피보험자 기록 조회 회답표 등, 연금 정기 통지서, 연금넷, 국민연금 보험료 영수증 등)",
  ],
  "公的医療保険の保険料の納付状況を証明する資料（健康保険被保険者証、国民健康保険の納付証明書・領収証書など）": [
    "Materials proving payment of public health insurance premiums (health insurance card, National Health Insurance payment certificate or receipts, etc.)",
    "공적 의료보험 보험료 납부 상황을 증명하는 자료(건강보험 피보험자증, 국민건강보험 납부증명서·영수증 등)",
  ],
  "事業所の保険料に関する資料（領収証書、社会保険料納入証明書等）": [
    "Materials on the premiums of the business office (receipts, social insurance premium payment certificate, etc.)",
    "사업소의 보험료에 관한 자료(영수증, 사회보험료 납입증명서 등)",
  ],
  "80点以上を確認できる資料": [
    "Materials confirming a total of 80 points or more",
    "80점 이상임을 확인할 수 있는 자료",
  ],
  "旅券（提示）": ["Passport (to be presented)", "여권(제시)"],
  "旅券を提示できない理由を記載した理由書": [
    "Written explanation stating why the passport cannot be presented",
    "여권을 제시할 수 없는 이유를 기재한 이유서",
  ],
  "申請取次者の身分を証する文書等（提示）": [
    "Document proving the identity of the application agent, etc. (to be presented)",
    "신청 대행자(申請取次者)의 신분을 증명하는 문서 등(제시)",
  ],
  "国籍を証する書類": ["Document proving nationality", "국적을 증명하는 서류"],
  "事由を証する書類": ["Document proving the reason", "사유를 증명하는 서류"],
  "出生したことを証する書類": ["Document proving the birth", "출생했음을 증명하는 서류"],
  "両親の情報を記載した質問書": ["Questionnaire stating information on the parents", "부모의 정보를 기재한 질문서"],
  "質問書": ["Questionnaire", "질문서"],
  "世帯全員の住民票": [
    "Certificate of residence (Juminhyo) listing all household members",
    "세대원 전원의 주민표",
  ],
  "住民票": ["Certificate of residence (Juminhyo)", "주민표"],
  "申請人と扶養者との身分関係を証する文書（戸籍謄本・婚姻届受理証明書・結婚証明書の写し・出生証明書の写しのいずれか、又はこれらに準ずる文書）": [
    "Document proving the family relationship between the applicant and the supporter (any one of: family register transcript, certificate of acceptance of marriage notification, copy of marriage certificate, copy of birth certificate, or a document equivalent to these)",
    "신청인과 부양자의 신분 관계를 증명하는 문서(호적등본·혼인신고 수리증명서·결혼증명서 사본·출생증명서 사본 중 하나, 또는 이에 준하는 문서)",
  ],
  "扶養者の在留カード又は旅券の写し": ["Copy of the supporter's residence card or passport", "부양자의 재류카드 또는 여권 사본"],
  "扶養者の職業及び収入を証する文書": ["Document proving the supporter's occupation and income", "부양자의 직업 및 수입을 증명하는 문서"],
  "日本での活動内容に応じた資料": [
    "Materials according to the activities in Japan",
    "일본에서의 활동 내용에 따른 자료",
  ],
  "本邦において行おうとする活動に応じた資料": [
    "Materials according to the activities to be conducted in Japan",
    "일본에서 하려는 활동에 따른 자료",
  ],
  "派遣契約に基づいて就労する場合の資料（誓約書（派遣元用・派遣先用）、労働条件通知書、労働者派遣個別契約書、派遣元管理台帳、派遣先管理台帳、就業状況報告書）": [
    "Materials if working under a dispatch contract (written pledges (one for the dispatching company and one for the client company), notice of working conditions, individual worker dispatch contract, ledger of the dispatching company, ledger of the client company, work status report)",
    "파견계약에 따라 근무하는 경우의 자료(서약서(파견 회사용·파견처용), 근로조건통지서, 근로자 파견 개별계약서, 파견 회사 관리대장, 파견처 관리대장, 취업상황보고서)",
  ],
  "活動内容等を明らかにするいずれかの資料（労働条件を明示する文書、役員報酬を定める定款の写し等）": [
    "Any one of the materials showing the activities, etc. (a document stating the working conditions, a copy of the articles of incorporation setting officers' remuneration, etc.)",
    "활동 내용 등을 밝히는 자료 중 하나(근로조건을 명시한 문서, 임원 보수를 정한 정관 사본 등)",
  ],
  "業務上使用する言語について、CEFR・B2相当の言語能力を有することを証する資料": [
    "Materials certifying that the applicant has language ability equivalent to CEFR B2 in the language used in the work",
    "업무상 사용하는 언어에 대해 CEFR B2 상당의 언어 능력을 갖추고 있음을 증명하는 자료",
  ],
  "申請人の活動の内容等を明らかにする資料（労働条件通知書・役員報酬を定める定款等）": [
    "Materials showing the applicant's activities, etc. (notice of working conditions, articles of incorporation setting officers' remuneration, etc.)",
    "신청인의 활동 내용 등을 밝히는 자료(근로조건통지서·임원 보수를 정한 정관 등)",
  ],

  // 経営・管理の在留資格取得許可申請（Issue #420。#423 R-8）。研究・企業内転勤の取得は、既存の書類名のみ
  "申請人の活動の内容等を明らかにする資料（役員就任、外国法人内の日本支店への転勤・会社以外の団体の役員就任、管理者としての雇用のいずれか）": [
    "Materials showing the applicant's activities, etc. (any one of: appointment as an officer; transfer to the Japan branch of a foreign corporation or appointment as an officer of an organization other than a company; employment as a manager)",
    "신청인의 활동 내용 등을 밝히는 자료(임원 취임, 외국 법인 내 일본 지점으로의 전근·회사 이외 단체의 임원 취임, 관리자로서의 고용 중 하나)",
  ],
  // 取得：芸術・宗教・短期滞在・特定活動（特定情報処理活動）（Issue #421・#422・#431・#432）
  "申請人の活動の内容等を明らかにする資料": ["Materials showing the applicant's activities, etc.", "신청인의 활동 내용 등을 밝히는 자료"],
  "芸術上の活動歴を詳細に記載した履歴書": ["Résumé describing the applicant's artistic career in detail", "예술상의 활동 경력을 상세히 기재한 이력서"],
  "芸術活動上の業績を明らかにすることができるもの": ["Materials that can show the applicant's achievements in artistic activities", "예술 활동상의 업적을 밝힐 수 있는 것"],
  "外国の宗教団体からの派遣状等の写し等派遣機関からの派遣の継続を証明する文書": [
    "Document from the dispatching organization certifying the continuation of dispatch, such as a copy of the letter of dispatch from the foreign religious organization",
    "외국 종교 단체로부터의 파견장 등의 사본 등 파견 기관으로부터의 파견 계속을 증명하는 문서",
  ],
  "外国の宗教団体からの派遣状等の写し等派遣機関からの派遣期間、地位及び報酬を証明する文書": [
    "Document from the dispatching organization certifying the period of dispatch, position, and remuneration, such as a copy of the letter of dispatch from the foreign religious organization",
    "외국 종교 단체로부터의 파견장 등의 사본 등 파견 기관으로부터의 파견 기간, 지위 및 보수를 증명하는 문서",
  ],
  "派遣機関及び受入機関の概要（宗派、沿革、代表者名、組織、施設、信者数等）を明らかにする資料": [
    "Materials showing an outline of the dispatching and receiving organizations (denomination, history, representative's name, organization, facilities, number of followers, etc.)",
    "파견 기관 및 수입 기관의 개요(종파, 연혁, 대표자명, 조직, 시설, 신자 수 등)를 밝히는 자료",
  ],
  "宗教家としての地位及び職歴を証明する文書": ["Document certifying the applicant's position and career as a religious worker", "종교가로서의 지위 및 경력을 증명하는 문서"],
  "「短期滞在」の取得を必要とする理由書（書式自由）": [
    "Statement of reasons why acquisition of \"Temporary Visitor\" status is necessary (free format)",
    "'단기체재' 취득이 필요한 이유서(서식 자유)",
  ],
  "出国するために必要な交通手段を確保していることを明らかにする資料（航空券等）": [
    "Materials showing that the means of transportation needed to depart Japan has been secured (air ticket, etc.)",
    "출국에 필요한 교통수단을 확보하고 있음을 밝히는 자료(항공권 등)",
  ],
  "前契約機関が作成した退職証明書（退職日を明記したもの）": [
    "Certificate of resignation issued by the previous contracting organization (stating the date of resignation)",
    "이전 계약 기관이 작성한 퇴직증명서(퇴직일을 명기한 것)",
  ],

  // 画面の訳表（ruleTexts.ts）から移した書類名
  "在留期間更新許可申請書": ["Application for permission for extension of the period of stay", "체류기간 연장 허가 신청서"],
  "在留資格変更許可申請書": ["Application for permission for change of status of residence", "체류자격 변경 허가 신청서"],
  "在留資格認定証明書交付申請書": ["Application for certificate of eligibility", "사증발급인정서 교부 신청서"],
  "在留資格取得許可申請書": ["Application for permission for acquisition of status of residence", "체류자격 취득 허가 신청서"],
  "介護福祉士登録証（写し）": [
    "Certified care worker registration certificate (copy)",
    "개호복지사 등록증(사본)",
  ],
  "労働条件を明示する文書（労働基準法第15条第1項・同法施行規則第5条に基づき交付されるもの）": [
    "Document stating the working conditions (issued under Article 15, paragraph 1 of the Labor Standards Act and Article 5 of its Enforcement Regulations)",
    "근로조건을 명시한 문서(근로기준법 제15조 제1항 및 같은 법 시행규칙 제5조에 따라 교부되는 것)",
  ],
  "派遣先での活動内容を明らかにする資料（労働条件通知書（雇用契約書）等）": [
    "Material showing the activities at the dispatch destination (notice of working conditions (employment contract), etc.)",
    "파견처에서의 활동 내용을 밝히는 자료(근로조건통지서(고용계약서) 등)",
  ],
  "所属機関の概要を明らかにする文書（沿革・役員・組織・事業内容等が記載された案内書、又はこれに準ずる文書）": [
    "Document showing an overview of the organization (a brochure stating its history, officers, organization, business content, etc., or an equivalent document)",
    "소속 기관의 개요를 밝히는 문서(연혁·임원·조직·사업 내용 등이 기재된 안내서 또는 이에 준하는 문서)",
  ],
  "技能移転に係る申告書（参考様式）": [
    "Declaration on skills transfer (reference form)",
    "기능 이전에 관한 신고서(참고 양식)",
  ],
  "日本の法律・会計の資格を有することを証明する文書（免許書、証明書等の写し）": [
    "Document proving that the applicant holds a Japanese legal or accounting qualification (copy of the license, certificate, etc.)",
    "일본의 법률·회계 자격을 보유하고 있음을 증명하는 문서(면허증, 증명서 등의 사본)",
  ],
  "大学等又は大学等以外の機関が作成する、申請人の大学等における活動の内容、期間、地位及び報酬を証明する文書": [
    "Document prepared by the university or another institution certifying the applicant's activities, period, position and remuneration at the university, etc.",
    "대학 등 또는 대학 등 이외의 기관이 작성하는, 신청인의 대학 등에서의 활동 내용, 기간, 지위 및 보수를 증명하는 문서",
  ],
  "医師又は歯科医師の日本の資格を有することを証明する文書（免状又は証明書等の写し）": [
    "Document proving that the applicant holds a Japanese qualification as a doctor or dentist (copy of the license, certificate, etc.)",
    "의사 또는 치과의사의 일본 자격을 보유하고 있음을 증명하는 문서(면장 또는 증명서 등의 사본)",
  ],
  "医療に係る日本の資格を有することを証明する文書（免状又は証明書等の写し）": [
    "Document proving that the applicant holds a Japanese medical-related qualification (copy of the license, certificate, etc.)",
    "의료 관련 일본 자격을 보유하고 있음을 증명하는 문서(면장 또는 증명서 등의 사본)",
  ],
  "勤務する機関の概要を明らかにする資料（病院、診療所等設立に許可を受けることを要する機関の場合は、当該許可を受けた年月日を明示したもの）": [
    "Material showing an overview of the workplace (for an organization that requires permission to be established, such as a hospital or clinic, one stating the date the permission was obtained)",
    "근무하는 기관의 개요를 밝히는 자료(병원, 진료소 등 설립에 허가를 받아야 하는 기관의 경우에는 해당 허가를 받은 연월일을 명시한 것)",
  ],
  "従事する職務の内容及び報酬を証明する在職証明書その他の所属機関の文書": [
    "Certificate of employment or other document from the organization proving the duties performed and the remuneration",
    "종사하는 직무의 내용 및 보수를 증명하는 재직증명서 기타 소속 기관의 문서",
  ],
  "学歴及び職歴その他経歴等を証明する文書（履歴書、卒業証明書又は研究の経験期間を証明する文書等）": [
    "Documents proving education, work history and other background (résumé, graduation certificate, or documents proving research experience, etc.)",
    "학력 및 경력 기타 이력 등을 증명하는 문서(이력서, 졸업증명서 또는 연구 경험 기간을 증명하는 문서 등)",
  ],
  "転勤の場合の資料（転勤直前の外国の機関の文書、転勤前後の事業所の関係を示す資料）": [
    "Documents for an intra-company transfer (a document from the foreign organization worked for immediately before the transfer, and material showing the relationship between the workplaces before and after)",
    "전근의 경우의 자료(전근 직전 외국 기관의 문서, 전근 전후 사업소의 관계를 보여 주는 자료)",
  ],
  "申請人の活動内容等を明らかにする資料（労働契約の場合は労働条件を明示する文書、雇用以外の契約の場合は業務従事に係る契約書の写し）": [
    "Documents clarifying the applicant's activities, etc. (for an employment contract, a document specifying working conditions; for a non-employment contract, a copy of the contract for the work)",
    "신청인의 활동 내용 등을 밝히는 자료(근로계약의 경우 근로조건을 명시한 문서, 고용 이외의 계약의 경우 업무 종사에 관한 계약서 사본)",
  ],
  "申請人の履歴を証明する資料（履歴書と、学歴又は職歴等を証明する文書）": [
    "Documents certifying the applicant's background (a résumé and documents certifying education or work history, etc.)",
    "신청인의 이력을 증명하는 자료(이력서와 학력 또는 경력 등을 증명하는 문서)",
  ],
  "事業内容を明らかにする資料（勤務先等の案内書、これに準ずる文書、登記事項証明書）": [
    "Documents clarifying the business (a brochure of the workplace, etc., a document equivalent to it, or a certificate of registered matters)",
    "사업 내용을 밝히는 자료(근무처 등의 안내서, 이에 준하는 문서, 등기사항증명서)",
  ],
  "業務従事に係る契約書の写し（雇用以外の契約に基づいて業務に従事する場合）": [
    "Copy of the contract for the work (if working under a non-employment contract)",
    "업무 종사에 관한 계약서 사본(고용 이외의 계약에 따라 업무에 종사하는 경우)",
  ],
  "申請人を雇用する外国の報道機関が、外務省報道官から外国記者登録証を発行された社員を雇用していることを証明する文書": [
    "A document certifying that the foreign news organization employing the applicant employs a staff member issued a foreign press registration card by the Ministry of Foreign Affairs press officer",
    "신청인을 고용하는 외국 보도기관이 외무성 보도관으로부터 외국 기자 등록증을 발급받은 직원을 고용하고 있음을 증명하는 문서",
  ],
  "申請人の活動の内容等を明らかにする資料（次のいずれか）": [
    "Material clarifying the applicant's activities (any of the following)",
    "신청인의 활동 내용 등을 밝히는 자료(다음 중 하나)",
  ],
  "外国の報道機関の概要（代表者名、沿革、組織、施設、職員数、報道実績等）を明らかにする資料": [
    "Material clarifying an outline of the foreign news organization (name of representative, history, organization, facilities, number of staff, reporting record, etc.)",
    "외국 보도기관의 개요(대표자명, 연혁, 조직, 시설, 직원 수, 보도 실적 등)를 밝히는 자료",
  ],
  "外務省報道官が発行した外国記者登録証の写し": [
    "Copy of the foreign press registration card issued by the Ministry of Foreign Affairs press officer",
    "외무성 보도관이 발급한 외국 기자 등록증 사본",
  ],
  "外国の報道機関の作成した在職証明書等（引き続き派遣され、雇用され、又は契約により活動していることを証明する文書）": [
    "Certificate of employment, etc. prepared by the foreign news organization (a document certifying continued dispatch, employment or activity under a contract)",
    "외국 보도기관이 작성한 재직증명서 등(계속 파견되거나 고용되거나 계약에 따라 활동하고 있음을 증명하는 문서)",
  ],
  "従事する業務の内容を証明する所属機関の文書": [
    "Document from the organization proving the work to be performed",
    "종사하는 업무의 내용을 증명하는 소속 기관의 문서",
  ],
  "申請に係る技能を要する業務に従事した機関及び内容並びに期間を明示した履歴書": [
    "A résumé stating the organizations, content and periods of past work requiring the relevant skill",
    "신청에 관련된 기능을 요하는 업무에 종사한 기관, 내용 및 기간을 명시한 이력서",
  ],
  "料理人（タイ料理人を除く）の職歴を証明する文書（在職証明書等）": [
    "Document proving the work history of a cook other than a Thai cook (certificate of employment, etc.)",
    "요리사(태국 요리사 제외)의 경력을 증명하는 문서(재직증명서 등)",
  ],
  "タイ料理人の職歴・技能水準を証明する文書": [
    "Documents proving the work history and skill level of a Thai cook",
    "태국 요리사의 경력·기능 수준을 증명하는 문서",
  ],
  "外国特有の建築技術者等の職歴を証明する文書（在職証明書等）": [
    "Document proving the work history of a foreign-specific architectural engineer, etc. (certificate of employment, etc.)",
    "외국 특유의 건축 기술자 등의 경력을 증명하는 문서(재직증명서 등)",
  ],
  "パイロットの250時間以上の飛行経歴を証明する所属機関の文書": [
    "Document from the organization proving a flight history of at least 250 hours (pilot)",
    "조종사의 250시간 이상 비행 경력을 증명하는 소속 기관의 문서",
  ],
  "スポーツ指導者の実務経験及び国際競技会への出場を証明する文書": [
    "Documents proving the practical experience of a sports instructor and participation in international competitions",
    "스포츠 지도자의 실무 경험 및 국제 경기대회 출전을 증명하는 문서",
  ],
  "ソムリエの実務経験及び国際ソムリエコンクールの成績又は資格を証明する文書": [
    "Documents proving a sommelier's practical experience and results at an international sommelier competition or qualification",
    "소믈리에의 실무 경험 및 국제 소믈리에 콩쿠르 성적 또는 자격을 증명하는 문서",
  ],
  "申請人の活動の内容等を明らかにする資料（活動内容、期間、地位及び報酬を含む。次のいずれか）": [
    "Material clarifying the applicant's activities, including the content, period, position and remuneration (any of the following)",
    "신청인의 활동 내용 등을 밝히는 자료(활동 내용, 기간, 지위 및 보수 포함. 다음 중 하나)",
  ],
  "転勤前に勤務していた事業所と転勤後の事業所の関係を示す資料（次のいずれか）": [
    "Material showing the relationship between the office where the applicant worked before the transfer and the office after the transfer (any of the following)",
    "전근 전에 근무하던 사업소와 전근 후 사업소의 관계를 나타내는 자료(다음 중 하나)",
  ],
  "転勤前に勤務していた事業所の存在を明らかにする資料（次のいずれか）": [
    "Material showing that the office where the applicant worked before the transfer exists (any of the following)",
    "전근 전에 근무하던 사업소의 존재를 밝히는 자료(다음 중 하나)",
  ],
  "申請人の経歴を証明する文書": [
    "Documents certifying the applicant's career history",
    "신청인의 경력을 증명하는 문서",
  ],
  "申請人が活動する事業所の存在を明らかにする資料（不動産登記簿、事務所の写真・平面図等）": [
    "Material showing that the office where the applicant will work exists (real estate register, photographs and floor plan of the office, etc.)",
    "신청인이 활동하는 사업소의 존재를 밝히는 자료(부동산 등기부, 사무소 사진·평면도 등)",
  ],
  "申請人と契約を結んだ本邦の機関の概要及び事業活動を明らかにする資料：案内書（パンフレット等）": [
    "Materials showing the outline and business activities of the Japanese organization that has a contract with the applicant: brochure (pamphlet, etc.)",
    "신청인과 계약을 체결한 일본 기관의 개요 및 사업 활동을 밝히는 자료: 안내서(팸플릿 등)",
  ],
  "上記の案内書及び登記事項証明書に準ずる文書": [
    "Documents equivalent to the above brochure and certificate of registered matters",
    "위 안내서 및 등기사항증명서에 준하는 문서",
  ],
  "前雇用先機関が作成した退職証明書（退職日を明記したもの）": [
    "Certificate of retirement issued by the previous employer (stating the retirement date)",
    "전 고용처 기관이 작성한 퇴직증명서(퇴직일을 명기한 것)",
  ],
  "研究、研究の指導又は教育と関連する事業に係る事業所の損益計算書の写し": [
    "Copy of the profit and loss statement of the business site for the business related to research, research guidance or education",
    "연구, 연구 지도 또는 교육과 관련된 사업에 관한 사업소의 손익계산서 사본",
  ],
  "申請人の労働基準法第15条第1項及び同法施行規則第5条に基づき、労働者に交付される労働条件を明示する文書（写し）": [
    "Document stating the working conditions, issued to the worker under Article 15, paragraph 1 of the Labor Standards Act and Article 5 of its Enforcement Regulations (copy)",
    "신청인의 노동기준법 제15조 제1항 및 동법 시행규칙 제5조에 따라 근로자에게 교부되는 근로조건 명시 문서(사본)",
  ],
  "雇用理由書": [
    "Statement of reasons for employment",
    "고용 이유서",
  ],
  "申請人の学歴等を証明する文書（次のいずれか）": [
    "Document certifying the applicant's educational background (any of the following)",
    "신청인의 학력 등을 증명하는 문서(다음 중 하나)",
  ],
  "申請人の日本語能力を証明する文書": [
    "Document certifying the applicant's Japanese language ability",
    "신청인의 일본어 능력을 증명하는 문서",
  ],
  "事業内容を明らかにする資料（次のいずれか）": [
    "Materials showing the business content (any of the following)",
    "사업 내용을 밝히는 자료(다음 중 하나)",
  ],
  "派遣で就労する場合：派遣の根拠となる契約書及び派遣先の事業活動を明らかにする資料": [
    "If the applicant will work as a dispatched worker: the contract that is the basis for the dispatch and materials showing the business activities of the destination",
    "파견으로 근무하는 경우: 파견의 근거가 되는 계약서 및 파견처의 사업 활동을 밝히는 자료",
  ],
  "口上書その他外国政府又は国際機関が発行した身分及び用務を証する文書": [
    "Note verbale or other document issued by a foreign government or international organization certifying the person's status and business",
    "구상서 기타 외국 정부 또는 국제기관이 발급한 신분 및 용무를 증명하는 문서",
  ],
  "技能実習計画認定通知書及び認定の申請書の写し": [
    "Copy of the technical intern training plan approval notice and of the application for approval",
    "기능실습 계획 인정 통지서 및 인정 신청서 사본",
  ],
  "具体的な活動の内容、期間及び当該活動を行おうとする機関の概要を明らかにする資料": [
    "Materials clarifying the specific content and period of the activities and an outline of the organization where the activities will be carried out",
    "구체적인 활동의 내용, 기간 및 해당 활동을 하려는 기관의 개요를 밝히는 자료",
  ],
  "学術上又は芸術上の業績を明らかにする資料": [
    "Materials clarifying academic or artistic achievements",
    "학술상 또는 예술상의 업적을 밝히는 자료",
  ],
  "申請人の日本滞在中の経費支弁能力を証する文書": [
    "Documents certifying the applicant's ability to cover expenses during the stay in Japan",
    "신청인의 일본 체류 중 경비 지불 능력을 증명하는 문서",
  ],
  "当該専門家の経歴及び業績を明らかにする資料": [
    "Materials clarifying the career and achievements of the expert",
    "해당 전문가의 경력 및 업적을 밝히는 자료",
  ],
  "配偶者（日本人）の方の戸籍謄本（全部事項証明書）": [
    "Family register transcript (full certificate of matters) of the spouse (Japanese national)",
    "배우자(일본인)의 호적등본(전부사항증명서)",
  ],
  "日本人の方（申請人の親又は養親）の戸籍謄本又は除籍謄本（全部事項証明書）": [
    "Family register transcript or removed family register transcript (full certificate of matters) of the Japanese national (the applicant's parent or adoptive parent)",
    "일본인(신청인의 부모 또는 양부모)의 호적등본 또는 제적등본(전부사항증명서)",
  ],
  "申請人の親の戸籍謄本又は除籍謄本（全部事項証明書）": [
    "Family register transcript or removed family register transcript (full certificate of matters) of the applicant's parent",
    "신청인의 부모의 호적등본 또는 제적등본(전부사항증명서)",
  ],
  "日本人（申請人の親又は養親）の戸籍謄本又は除籍謄本（全部事項証明書）": [
    "Family register transcript or removed family register transcript (full certificate of matters) of the Japanese national (the applicant's parent or adoptive parent)",
    "일본인(신청인의 부모 또는 양부모)의 호적등본 또는 제적등본(전부사항증명서)",
  ],
  "申請人の国籍国（外国）の機関から発行された結婚証明書": [
    "Marriage certificate issued by an authority of the applicant's country of nationality (foreign country)",
    "신청인의 국적국(외국) 기관에서 발급한 결혼 증명서",
  ],
  "出生又は特別養子縁組を証する文書（日本で出生／海外で出生／特別養子の場合ごとに、次のいずれか）": [
    "Document certifying birth or special adoption (for each case of birth in Japan / birth abroad / special adoption, any one of the following)",
    "출생 또는 특별양자결연을 증명하는 문서(일본에서 출생／해외에서 출생／특별양자의 경우마다 다음 중 하나)",
  ],
  "日本での滞在費用を証明する資料": [
    "Materials certifying the cost of staying in Japan",
    "일본에서의 체재 비용을 증명하는 자료",
  ],
  "住民票（世帯全員の記載があるもの）（申請人が未成年の場合は扶養者の方、成人の場合は本邦における同居者の方）": [
    "Certificate of residence stating all household members (of the supporter if the applicant is a minor; of a cohabitant in Japan if the applicant is an adult)",
    "주민표(세대 전원이 기재된 것)(신청인이 미성년인 경우 부양자, 성인인 경우 본방의 동거인)",
  ],
  "身元保証書": ["Letter of guarantee", "신원보증서"],
  "日本人の方（配偶者又は親・養親）の世帯全員の記載のある住民票": [
    "Certificate of residence of the Japanese national (spouse, parent, or adoptive parent) stating all household members",
    "일본인(배우자 또는 부모·양부모)의 세대 전원이 기재된 주민표",
  ],
  "夫婦間の交流が確認できる資料": [
    "Materials confirming the interaction between the spouses",
    "부부 간의 교류를 확인할 수 있는 자료",
  ],
  "配偶者（永住者）及び申請人の国籍国（外国）の機関から発行された結婚証明書": ["Marriage certificate issued by the authority of the home country (abroad) of the spouse (Permanent Resident) and the applicant", "배우자(영주자) 및 신청인의 국적국(외국) 기관에서 발급한 결혼증명서"],
  "配偶者（永住者）の身元保証書": ["Identity guarantee letter of the spouse (Permanent Resident)", "배우자(영주자)의 신원보증서"],
  "配偶者（永住者）の世帯全員の記載のある住民票": ["Certificate of residence (juminhyo) of the spouse (Permanent Resident) listing all household members", "배우자(영주자)의 세대 전원이 기재된 주민표"],
  "申請人の住民票（世帯全員の記載があるもの）": ["Certificate of residence (juminhyo) of the applicant listing all household members", "신청인의 세대 전원이 기재된 주민표"],
  "日本人の方の住民票（世帯全員の記載があるもの）": ["Certificate of residence (juminhyo) of the Japanese national listing all household members", "일본인의 세대 전원이 기재된 주민표"],
  "永住者又は永住者の配偶者の方の住民票（世帯全員の記載があるもの）": ["Certificate of residence (juminhyo) of the Permanent Resident or the spouse of a Permanent Resident listing all household members", "영주자 또는 영주자의 배우자의 세대 전원이 기재된 주민표"],
  "住民票（世帯全員の記載があるもの）": ["Certificate of residence (juminhyo) listing all household members", "세대 전원이 기재된 주민표"],
  "直近1年分の住民税の課税（又は非課税）証明書及び納税証明書": ["Certificate of taxation (or non-taxation) and tax payment certificate of resident tax for the most recent year", "최근 1년분의 주민세 과세(또는 비과세) 증명서 및 납세증명서"],
  "日本での滞在費用を証明するもの": ["Documents proving the cost of living in Japan", "일본에서의 체류 비용을 증명하는 것"],
  "職業・収入を証明するもの": ["Documents proving occupation and income", "직업·수입을 증명하는 것"],
  "祖父母（日本人）の戸籍謄本又は除籍謄本（全部事項証明書）": ["Family register transcript (full certificate) or removed family register transcript of the grandparent (Japanese national)", "조부모(일본인)의 호적등본 또는 제적등본(전부사항증명서)"],
  "婚姻届出受理証明書（祖父母と両親のもの）": ["Certificate of acceptance of marriage notification (of the grandparents and parents)", "혼인신고 수리증명서(조부모와 부모의 것)"],
  "出生届出受理証明書（申請人のもの）": ["Certificate of acceptance of birth notification (of the applicant)", "출생신고 수리증명서(신청인의 것)"],
  "死亡届出受理証明書（祖父母と両親のもの）": ["Certificate of acceptance of death notification (of the grandparents and parents)", "사망신고 수리증명서(조부모와 부모의 것)"],
  "祖父母及び両親の本国（外国）の機関から発行された結婚証明書": ["Marriage certificates of the grandparents and parents issued by the authority of the home country (abroad)", "조부모 및 부모의 본국(외국) 기관에서 발급한 결혼증명서"],
  "両親及び申請人の本国（外国）の機関から発行された出生証明書": ["Birth certificates of the parents and the applicant issued by the authority of the home country (abroad)", "부모 및 신청인의 본국(외국) 기관에서 발급한 출생증명서"],
  "申請人の本国（外国）の機関から発行された認知に係る証明書": ["Certificate of acknowledgment of paternity of the applicant issued by the authority of the home country (abroad)", "신청인의 본국(외국) 기관에서 발급한 인지에 관한 증명서"],
  "申請人の犯罪経歴証明書（本国の機関から発行されたもの）": ["Criminal record certificate of the applicant (issued by the authority of the home country)", "신청인의 범죄경력증명서(본국 기관에서 발급한 것)"],
  "祖父母及び父母が実在していたことを証明する公的な資料": ["Official materials proving that the grandparents and parents actually existed", "조부모 및 부모가 실재했음을 증명하는 공적 자료"],
  "申請人が本人であることを証明する公的な資料": ["Official materials proving that the applicant is the person in question", "신청인이 본인임을 증명하는 공적 자료"],
  "婚姻届出受理証明書": ["Certificate of acceptance of marriage notification", "혼인신고 수리증명서"],
  "申請人の本国（外国）の機関から発行された結婚証明書": ["Marriage certificate of the applicant issued by the authority of the home country (abroad)", "신청인의 본국(외국) 기관에서 발급한 결혼증명서"],
  "一定の日本語能力があることを証明する証明書（次のいずれか）": ["Certificate proving a certain level of Japanese language ability (any of the following)", "일정한 일본어 능력이 있음을 증명하는 증명서(다음 중 하나)"],
  "理由書（扶養を受けなければならないことを説明したもの）": ["Statement of reasons (explaining why support must be received)", "이유서(부양을 받아야 하는 이유를 설명한 것)"],
  "日本人の方の戸籍謄本（全部事項証明書）": ["Family register transcript (full certificate) of the Japanese national", "일본인의 호적등본(전부사항증명서)"],
  "申請人の出生届出受理証明書": ["Certificate of acceptance of birth notification of the applicant", "신청인의 출생신고 수리증명서"],
  "申請人の本国（外国）の機関から発行された出生証明書": ["Birth certificate of the applicant issued by the authority of the home country (abroad)", "신청인의 본국(외국) 기관에서 발급한 출생증명서"],
  "養子縁組に係る家庭裁判所の許可書謄本": ["Transcript of the family court's permission for the adoption", "입양에 관한 가정법원의 허가서 등본"],
  "申請人と養子縁組が成立していることを証明する本国（外国）の機関から発行された証明書": ["Certificate issued by the authority of the home country (abroad) proving that the adoption of the applicant has been established", "신청인과의 입양이 성립했음을 증명하는 본국(외국) 기관에서 발급한 증명서"],
  "申請人に係る婚姻が継続していることを証明する文書": ["Document proving that the applicant's marriage is continuing", "신청인의 혼인이 계속되고 있음을 증명하는 문서"],
  "提出書類一覧表（本表及び別紙「各種確認書」）": ["List of documents to be submitted (this table and the attached \"Various confirmation forms\")", "제출 서류 일람표(본표 및 별지 '각종 확인서')"],
  "最終学歴の卒業証明書": ["Certificate of graduation from the last school attended (highest education)", "최종 학력 졸업증명서"],
  "日本語能力に係る資料": ["Documents on Japanese-language ability", "일본어 능력에 관한 자료"],
  "研究内容を証する文書": ["Document certifying the content of the research", "연구 내용을 증명하는 문서"],
  "履修届けの写し又は聴講科目及び聴講時間を証する文書": ["Copy of the course registration or a document certifying the auditing subjects and hours", "이수 신고서 사본 또는 청강 과목 및 청강 시간을 증명하는 문서"],
  "大学の管理体制を説明した文書": ["Document explaining the university's management system", "대학의 관리 체제를 설명한 문서"],
  "戸籍又はこれに代わる証明書": ["Family register or a certificate in lieu of it", "호적 또는 이를 대신하는 증명서"],
  "最終学校の卒業証明書": ["Certificate of graduation from the last school attended", "최종 학교 졸업증명서"],
  "日本語学習歴を証明する資料（本国政府等から認可を受けた施設で学習したもの。オンライン学習が含まれている場合はその時間数を明記したもの。）": ["Documents certifying Japanese-language study history (study at a facility approved by the home government etc.; if online study is included, stating the number of hours)", "일본어 학습 이력을 증명하는 자료(본국 정부 등에서 인가를 받은 시설에서 학습한 것. 온라인 학습이 포함된 경우에는 그 시간 수를 명기한 것)"],
  "学生交換計画その他これに準ずる国際交流計画に関する資料": ["Documents on a student exchange program or a similar international exchange program", "학생 교환 계획 기타 이에 준하는 국제 교류 계획에 관한 자료"],
  "経費支弁書": ["Statement of defrayment of expenses", "경비 지변서"],
  "経費支弁者と申請人の関係を立証する資料": ["Documents proving the relationship between the person defraying expenses and the applicant", "경비 지변자와 신청인의 관계를 입증하는 자료"],
  "預金残高証明書(原本)": ["Certificate of deposit balance (original)", "예금 잔액 증명서(원본)"],
  "過去１年間の資金形成経緯を明らかにする資料": ["Documents showing how the funds were accumulated over the past year", "과거 1년간의 자금 형성 경위를 밝히는 자료"],
  "経費支弁者の職業を立証する資料": ["Documents proving the occupation of the person defraying expenses", "경비 지변자의 직업을 입증하는 자료"],
  "過去１年間の経費支弁者の収入を立証する資料": ["Documents proving the income of the person defraying expenses over the past year", "과거 1년간의 경비 지변자의 수입을 입증하는 자료"],
  "監護するに至った経緯、監護計画を説明する資料": ["Documents explaining how the guardianship came about and the guardianship plan", "감호하게 된 경위와 감호 계획을 설명하는 자료"],
  "監護人と申請人の関係を立証する資料": ["Documents proving the relationship between the guardian and the applicant", "감호인과 신청인의 관계를 입증하는 자료"],
  "宿泊施設の概要を明らかにする資料": ["Documents outlining the accommodation facility", "숙박 시설의 개요를 밝히는 자료"],
  "生活指導担当者の在職証明書": ["Certificate of employment of the person in charge of living guidance", "생활 지도 담당자의 재직증명서"],
  "特待生受入れに関する資料（待遇や選抜方法等について）": ["Documents on the acceptance of scholarship students (treatment, selection method, etc.)", "특대생 수용에 관한 자료(대우나 선발 방법 등에 대해)"],
  "親権者の同意書（申請人が留学をすることについて親権者が同意したことを疎明する任意の様式）": ["Consent of the person with parental authority (any format showing that the person consents to the applicant studying abroad)", "친권자의 동의서(신청인이 유학하는 것에 대해 친권자가 동의했음을 소명하는 임의 양식)"],
  "奨学金の給付に関する証明書": ["Certificate concerning the payment of a scholarship", "장학금 급부에 관한 증명서"],
  "申請人の身の回りの世話や生活上の相談及び助言等を行う体制について教育機関が確認したことを証する資料": ["Documents certifying that the educational institution has confirmed the system for looking after the applicant and providing advice on daily life", "신청인의 신변 돌봄이나 생활상의 상담 및 조언 등을 하는 체제에 대해 교육기관이 확인했음을 증명하는 자료"],
  "認定不交付処分又は在留不許可処分について、処分理由を払拭する説明及び資料": ["Explanation and documents dispelling the reasons for a past non-issuance of a certificate of eligibility or denial of a status-of-residence application", "인정 불교부 처분 또는 체류 불허가 처분에 대해 처분 이유를 불식하는 설명 및 자료"],
  "旅券の身分事項ページ（写し）及び追記欄に記載がある旅券については追記欄ページ（写し）": ["Copy of the identification page of the passport and, for a passport with entries in the endorsement section, a copy of the endorsement page", "여권의 신분 사항 페이지(사본) 및 추기란에 기재가 있는 여권은 추기란 페이지(사본)"],
  "申請時の在留資格に該当する活動に関する資料": ["Documents on the activities corresponding to the status of residence held at the time of application", "신청 시의 체류자격에 해당하는 활동에 관한 자료"],
  "在学証明書（入学前に申請する場合は入学許可書）": ["Certificate of enrollment (letter of admission if applying before enrollment)", "재학증명서(입학 전에 신청하는 경우에는 입학 허가서)"],
  "在学証明書（進学予定の場合は入学許可書）": ["Certificate of enrollment (letter of admission if planning to advance to a school)", "재학증명서(진학 예정인 경우에는 입학 허가서)"],
  "在学証明書（在学前に申請する場合は入学許可書）": ["Certificate of enrollment (letter of admission if applying before enrollment)", "재학증명서(재학 전에 신청하는 경우에는 입학 허가서)"],
  "出席証明書(発行可能な場合)、成績証明書及び卒業証明書（直近の在留諸申請時以降に在籍した全ての教育機関に係る証明書）": ["Attendance certificate (if issuable), transcript and certificate of graduation (certificates for all educational institutions attended since the most recent residence application)", "출석증명서(발급 가능한 경우), 성적증명서 및 졸업증명서(가장 최근의 재류 신청 시 이후에 재적한 모든 교육기관에 관한 증명서)"],
  "出席証明書、成績証明書及び卒業証明書（直近の在留諸申請時以降に在籍した全ての教育機関に係る証明書）": ["Attendance certificate, transcript and certificate of graduation (certificates for all educational institutions attended since the most recent residence application)", "출석증명서, 성적증명서 및 졸업증명서(가장 최근의 재류 신청 시 이후에 재적한 모든 교육기관에 관한 증명서)"],
  "出席証明書（発行可能な場合）、成績証明書及び卒業証明書（直近の在留諸申請時以降に在籍した全ての教育機関に係る証明書）": ["Attendance certificate (if issuable), transcript and certificate of graduation (certificates for all educational institutions attended since the most recent residence application)", "출석증명서(발급 가능한 경우), 성적증명서 및 졸업증명서(가장 최근의 재류 신청 시 이후에 재적한 모든 교육기관에 관한 증명서)"],
  "出席証明書及び成績証明書（直近の在留諸申請時以降に在籍した全ての教育機関に係る証明書）": ["Attendance certificate and transcript (certificates for all educational institutions attended since the most recent residence application)", "출석증명서 및 성적증명서(가장 최근의 재류 신청 시 이후에 재적한 모든 교육기관에 관한 증명서)"],
  "滞在費支弁に関する申告書": ["Declaration on the defrayment of living expenses in Japan", "체재비 지변에 관한 신고서"],
  "直近の住民税の課税（又は非課税）証明書及び納税証明書（アルバイトを１年以上行っている場合）※１年間の総収入及び納税状況の両方が記載されていればアルバイトによる収入等に係る記載がある預金通帳の写し、Web通帳の画面の写し等（取引履歴が分かるもの）でも可": ["Most recent resident tax assessment (or exemption) certificate and tax payment certificate (if the applicant has worked part-time for one year or more). *A copy of a bankbook, a copy of a web bankbook screen, etc. (showing the transaction history) that records income from part-time work is also acceptable if both total annual income and tax payment status are stated", "최근의 주민세 과세(또는 비과세) 증명서 및 납세증명서(아르바이트를 1년 이상 한 경우) ※1년간의 총수입 및 납세 상황이 모두 기재되어 있으면 아르바이트에 의한 수입 등에 관한 기재가 있는 예금통장 사본, 웹 통장 화면 사본 등(거래 내역을 알 수 있는 것)도 가능"],
  "給与明細書の写し（アルバイトを行ったのが１年未満である場合）※アルバイトによる収入等に係る記載がある預金通帳の写し、Web通帳の画面の写し等（取引履歴が分かるもの）でも可": ["Copy of pay slips (if the applicant has worked part-time for less than one year). *A copy of a bankbook, a copy of a web bankbook screen, etc. (showing the transaction history) that records income from part-time work is also acceptable", "급여 명세서 사본(아르바이트를 한 기간이 1년 미만인 경우) ※아르바이트에 의한 수입 등에 관한 기재가 있는 예금통장 사본, 웹 통장 화면 사본 등(거래 내역을 알 수 있는 것)도 가능"],
  "本国での収入又は資産の額を証明する資料": ["Documents proving the amount of income or assets in the home country", "본국에서의 수입 또는 자산의 액수를 증명하는 자료"],
  "送金証明書": ["Remittance certificate", "송금증명서"],
  "携行者の身分を証する資料": ["Documents certifying the identity of the person carrying the money", "휴행자의 신분을 증명하는 자료"],
  "経費支弁者との関係を明らかにする資料": ["Documents showing the relationship with the person defraying expenses", "경비 지변자와의 관계를 밝히는 자료"],
  "経費支弁者の収入を証明する資料": ["Documents proving the income of the person defraying expenses", "경비 지변자의 수입을 증명하는 자료"],
  "本邦における同居者の住民票（世帯全員の記載があるもの）": ["Certificate of residence (juminhyo) of a cohabitant in Japan listing all household members", "일본 내 동거인의 세대 전원이 기재된 주민표"],
  "一定の日本語能力があることを証明する文書": ["Document proving a certain level of Japanese language ability", "일정한 일본어 능력이 있음을 증명하는 문서"],
  "養子縁組届出受理証明書": ["Certificate of acceptance of adoption notification", "입양신고 수리증명서"],
  "申請人の養子縁組届出受理証明書": ["Certificate of acceptance of adoption notification of the applicant", "신청인의 입양신고 수리증명서"],
  "お二方の婚姻が継続していることを証明する資料": ["Materials proving that the marriage of the two continues", "두 분의 혼인이 계속되고 있음을 증명하는 자료"],
  "永住許可申請書": ["Application for permission for permanent residence", "영주 허가 신청서"],
  "配偶者の戸籍謄本（全部事項証明書）": ["Family register transcript (full certificate) of the spouse", "배우자의 호적등본(전부사항증명서)"],
  "申請人の国籍国の機関から発行された婚姻証明書": ["Marriage certificate issued by an authority of the applicant's country of nationality", "신청인의 국적국 기관에서 발급한 혼인증명서"],
  "日本人親の戸籍謄本（全部事項証明書）": ["Family register transcript (full certificate) of the Japanese parent", "일본인 부모의 호적등본(전부사항증명서)"],
  "申請人を含む家族全員（世帯）の住民票": ["Certificate of residence of the whole household including the applicant", "신청인을 포함한 가족 전원(세대)의 주민표"],
  "申請人又は申請人を扶養する方の職業を証明するいずれかの資料": ["Any one of the materials proving the occupation of the applicant or the person supporting the applicant", "신청인 또는 신청인을 부양하는 사람의 직업을 증명하는 자료 중 하나"],
  "直近3年分の住民税の課税（又は非課税）証明書（1年間の総所得及び納税状況が記載されたもの）": ["Resident tax assessment (or non-assessment) certificate for the most recent 3 year(s) (stating the total income and tax payment status for one year)", "최근 3년분의 주민세 과세(또는 비과세) 증명서(1년간의 총소득 및 납세 상황이 기재된 것)"],
  "直近1年分の住民税の課税（又は非課税）証明書（1年間の総所得及び納税状況が記載されたもの）": ["Resident tax assessment (or non-assessment) certificate for the most recent 1 year(s) (stating the total income and tax payment status for one year)", "최근 1년분의 주민세 과세(또는 비과세) 증명서(1년간의 총소득 및 납세 상황이 기재된 것)"],
  "直近3年分の住民税の納税証明書（1年間の総所得及び納税状況が記載されたもの）": ["Resident tax payment certificate for the most recent 3 year(s) (stating the total income and tax payment status for one year)", "최근 3년분의 주민세 납세증명서(1년간의 총소득 및 납세 상황이 기재된 것)"],
  "直近1年分の住民税の納税証明書（1年間の総所得及び納税状況が記載されたもの）": ["Resident tax payment certificate for the most recent 1 year(s) (stating the total income and tax payment status for one year)", "최근 1년분의 주민세 납세증명서(1년간의 총소득 및 납세 상황이 기재된 것)"],
  "直近3年間において住民税を適正な時期に納めていることを証明する資料（通帳の写し、領収証書等）": ["Materials proving that resident tax was paid at the proper time during the most recent 3 year(s) (copy of a passbook, receipts, etc.)", "최근 3년간 주민세를 적정한 시기에 납부했음을 증명하는 자료(통장 사본, 영수증서 등)"],
  "直近1年間において住民税を適正な時期に納めていることを証明する資料（通帳の写し、領収証書等）": ["Materials proving that resident tax was paid at the proper time during the most recent 1 year(s) (copy of a passbook, receipts, etc.)", "최근 1년간 주민세를 적정한 시기에 납부했음을 증명하는 자료(통장 사본, 영수증서 등)"],
  "源泉所得税及び復興特別所得税、申告所得税及び復興特別所得税、消費税及び地方消費税、相続税、贈与税に係る納税証明書（その３）": ["Tax payment certificates (No. 3) for withholding income tax and special reconstruction income tax, income tax on declared income and special reconstruction income tax, consumption tax and local consumption tax, inheritance tax and gift tax", "원천소득세 및 부흥특별소득세, 신고소득세 및 부흥특별소득세, 소비세 및 지방소비세, 상속세, 증여세에 관한 납세증명서(그 3)"],
  "年金事務所発行の「被保険者記録照会回答票」、「被保険者記録照会（納付Ⅰ）」及び「被保険者記録照会（納付Ⅱ）」": ["'Insured person record inquiry response form', 'Insured person record inquiry (payment I)' and 'Insured person record inquiry (payment II)' issued by the Pension Office", "연금사무소 발행 '피보험자 기록 조회 회답표', '피보험자 기록 조회(납부 I)' 및 '피보험자 기록 조회(납부 II)'"],
  "世帯全員分の健康保険被保険者証（写し）": ["Health insurance cards (copies) for all household members", "세대 전원분의 건강보험 피보험자증(사본)"],
  "世帯全員分の国民健康保険被保険者証（写し）": ["National Health Insurance cards (copies) for all household members", "세대 전원분의 국민건강보험 피보험자증(사본)"],
  "直近2年間の国民健康保険料（税）納付証明書": ["National Health Insurance premium (tax) payment certificate for the most recent 2 year(s)", "최근 2년간의 국민건강보험료(세) 납부증명서"],
  "直近1年間の国民健康保険料（税）納付証明書": ["National Health Insurance premium (tax) payment certificate for the most recent 1 year(s)", "최근 1년간의 국민건강보험료(세) 납부증명서"],
  "直近2年間の国民健康保険料（税）領収証書（写し）": ["National Health Insurance premium (tax) receipts (copies) for the most recent 2 year(s)", "최근 2년간의 국민건강보험료(세) 영수증서(사본)"],
  "直近1年間の国民健康保険料（税）領収証書（写し）": ["National Health Insurance premium (tax) receipts (copies) for the most recent 1 year(s)", "최근 1년간의 국민건강보험료(세) 영수증서(사본)"],
  "直近2年間の健康保険・厚生年金保険料領収証書（写し）": ["Health insurance and employees' pension insurance premium receipts (copies) for the most recent 2 year(s)", "최근 2년간의 건강보험·후생연금보험료 영수증서(사본)"],
  "直近1年間の健康保険・厚生年金保険料領収証書（写し）": ["Health insurance and employees' pension insurance premium receipts (copies) for the most recent 1 year(s)", "최근 1년간의 건강보험·후생연금보험료 영수증서(사본)"],
  "直近2年間の社会保険料納入証明書又は社会保険料納入確認（申請）書（いずれも未納の有無を証明・確認する場合）": ["Social insurance premium payment certificate or social insurance premium payment confirmation (application) form for the most recent 2 year(s) (in either case, for certifying/confirming the presence or absence of unpaid premiums)", "최근 2년간의 사회보험료 납입증명서 또는 사회보험료 납입확인(신청)서(어느 쪽이든 미납 여부를 증명·확인하는 경우)"],
  "直近1年間の社会保険料納入証明書又は社会保険料納入確認（申請）書（いずれも未納の有無を証明・確認する場合）": ["Social insurance premium payment certificate or social insurance premium payment confirmation (application) form for the most recent 1 year(s) (in either case, for certifying/confirming the presence or absence of unpaid premiums)", "최근 1년간의 사회보험료 납입증명서 또는 사회보험료 납입확인(신청)서(어느 쪽이든 미납 여부를 증명·확인하는 경우)"],
  "親族一覧表": ["List of relatives", "친족 일람표"],
  "身元保証書に係る資料": ["Materials related to the letter of guarantee", "신원보증서 관련 자료"],
  "了解書": ["Written acknowledgment", "양해서"],
  "旅券（パスポート）又は在留資格証明書（提示）": ["Passport or certificate of status of residence (to be presented)", "여권 또는 재류자격증명서(제시)"],
  "在留カード（提示）": ["Residence card (to be presented)", "재류카드(제시)"],
  "身分を証する文書等（提示）": ["Documents proving identity, etc. (to be presented)", "신분을 증명하는 문서 등(제시)"],
  "永住許可申請セルフチェックシート（「日本人の配偶者等」、「永住者の配偶者等」用）": [
    "Self-check sheet for the permanent residence application (for \"Spouse or Child of Japanese National\" and \"Spouse or Child of Permanent Resident\")",
    "영주 허가 신청 셀프 체크 시트('일본인의 배우자 등', '영주자의 배우자 등'용)",
  ],
  "婚姻関係を証明する資料（次のいずれか）": ["Materials proving the marital relationship (any of the following)", "혼인 관계를 증명하는 자료(다음 중 하나)"],
  "親子関係を証明する資料（次のいずれか）": ["Materials proving the parent-child relationship (any of the following)", "친자 관계를 증명하는 자료(다음 중 하나)"],
  "説明書（第3号技能実習の一時帰国を行わなかった場合の参考様式）": ["Written explanation (reference form for those who did not make the temporary return before Technical Intern Training (iii))", "설명서(제3호 기능실습의 일시 귀국을 하지 않은 경우의 참고 양식)"],
  "招へい理由書": ["Letter explaining the reason for invitation", "초청이유서"],
  "研修実施予定表": ["Training schedule (prescribed form)", "연수 실시 예정표(별지 양식)"],
  "研修生処遇概要書": ["Summary of the trainee's treatment", "연수생 처우 개요서"],
  "本邦外で実施した研修と本邦の研修との関係を立証する資料": ["Materials proving the relationship between the training abroad and the training in Japan", "일본 밖에서 실시한 연수와 일본 연수의 관계를 입증하는 자료"],
  "本邦外で事前に研修を実施した機関の概要を明らかにする資料": ["Materials outlining the organization that conducted the prior training abroad (name, address, facilities, etc.)", "일본 밖에서 사전에 연수를 실시한 기관의 개요를 밝히는 자료"],
  "本邦外で実施した研修の内容を明らかにする資料": ["Materials showing the content of the training conducted abroad (content, hours, period, instructors, etc.)", "일본 밖에서 실시한 연수의 내용을 밝히는 자료"],
  "研修生派遣状又は復職予定証明書": ["Trainee dispatch letter or certificate of planned reinstatement", "연수생 파견장 또는 복직 예정 증명서"],
  "履歴書（職務経歴を含む）": ["Resume (including work history)", "이력서(직무 경력 포함)"],
  "研修指導員履歴書（職務経歴を含む）": ["Training instructor's resume (including work history)", "연수지도원 이력서(직무 경력 포함)"],
  "準備機関概要書": ["Outline of the preparatory organization (prescribed form)", "준비기관 개요서(별지 양식)"],
  "送出し機関（準備機関）の案内書又は登記・登録を証する公的な資料": ["Brochure of the sending (preparatory) organization, or official proof of its registration", "송출기관(준비기관)의 안내서 또는 등기·등록을 증명하는 공적 자료"],
  "受入れ機関概要書": ["Outline of the accepting organization", "수용기관 개요서"],
  "受入れ機関の登記事項証明書（履歴全部事項証明書）又は概要が分かるパンフレット等": ["Certificate of registered matters (all historical matters) of the accepting organization, or a brochure showing its outline", "수용기관의 등기사항증명서(이력 전부 사항 증명서) 또는 개요를 알 수 있는 팸플릿 등"],
  "受入れ機関の損益計算書、貸借対照表等": ["Income statement, balance sheet, etc. of the accepting organization", "수용기관의 손익계산서, 대차대조표 등"],
  "あっせん機関概要書": ["Outline of the intermediary organization", "알선기관 개요서"],
  "あっせん機関の登記事項証明書（履歴全部事項証明書）又は概要が分かるパンフレット等": ["Certificate of registered matters of the intermediary organization, or a brochure showing its outline", "알선기관의 등기사항증명서(이력 전부 사항 증명서) 또는 개요를 알 수 있는 팸플릿 등"],
  "あっせん機関の損益計算書、貸借対照表等": ["Income statement, balance sheet, etc. of the intermediary organization", "알선기관의 손익계산서, 대차대조표 등"],
  "所属機関の業務の一環として派遣されるものであることを証する文書": ["Document proving the dispatch is part of the work of the applicant's organization", "소속 기관 업무의 일환으로 파견되는 것임을 증명하는 문서"],
  "研修・生活状況等報告書": ["Report on training and living conditions (prescribed form)", "연수·생활 상황 등 보고서(별지 양식)"],
  "高度専門職1号の在留資格をもって在留しながら活動を行った期間が3年（特別高度人材は1年）以上であることを明らかにする資料": ["Materials showing that you have engaged in the activities while residing as Highly Skilled Professional (i) for at least 3 years (1 year for a special highly skilled professional)", "고도전문직 1호 체류자격으로 체류하면서 활동한 기간이 3년(특별고도인재는 1년) 이상임을 밝히는 자료"],
  "素行が善良であることを証する書類": ["Documents proving good conduct", "품행이 선량함을 증명하는 서류"],
  "返信用封筒（簡易書留用切手を貼付）": ["Return envelope (with simplified registered mail postage)", "회신용 봉투(간이등기 우표 부착)"],
  "「短期滞在」の在留資格に係る活動を引き続き必要とする理由を明らかにする資料": ["Materials showing why it is necessary to continue the activities of the Temporary Visitor status", "'단기체재' 재류자격 활동을 계속해야 하는 이유를 밝히는 자료"],
  "日本に入国してから現在までの活動を説明する資料（書式自由）": ["Explanation of your activities from entry into Japan to date (free format)", "일본 입국 후 현재까지의 활동을 설명하는 자료(서식 자유)"],
  "滞在中の経費を支弁できることを証する資料及び出国のための手段又は経費を支弁できることを証する資料": ["Materials showing ability to pay expenses during the stay, and means or funds for departure", "체재 중 경비 지불 능력 및 출국 수단 또는 경비 지불 능력을 증명하는 자료"],
  "「短期滞在」への変更を必要とする理由書（書式自由）": ["Statement of why a change to Temporary Visitor is necessary (free format)", "'단기체재'로 변경이 필요한 이유서(서식 자유)"],
  "本邦以外の国に入国することができる有効な旅券": ["A valid passport permitting entry into a country other than Japan", "일본 이외의 국가에 입국할 수 있는 유효한 여권"],
  "在留中の一切の経費の支弁能力を明らかにする資料": ["Materials showing ability to pay all expenses during the stay", "체재 중 모든 경비의 지불 능력을 밝히는 자료"],
  "変更後の出演施設等の概要を明らかにする資料": ["Materials outlining the new venue etc.", "변경 후 출연 시설 등의 개요 자료"],
  "活動日程表": ["Activity schedule", "활동 일정표"],
  "活動の区分ごとの提出書類（基準1号イ・ロ・ハ、2号、3号）": ["Documents for each activity type (criteria 1 (i), (ro), (ha), 2 and 3)", "활동 구분별 제출 서류(기준 1호 イ·ロ·ハ, 2호, 3호)"],
  "活動の内容及び期間を証する文書": ["Document certifying the content and period of the activities", "활동 내용 및 기간을 증명하는 문서"],
  "興行に係る契約書の写し": ["Copy of the contract for the performance", "흥행 관련 계약서 사본"],
};

/** 規則の書類（規則の id で示す）か。行政書士が追加した書類（自由記述）は、規則の id を持たない */
const RULE_IDS = new Set(RULE_SETS.flatMap((s) => s.rules.map((r) => r.id)));
export function isRuleItemId(id: string): boolean {
  return RULE_IDS.has(id) || id.startsWith(HSP_EVIDENCE_RULE_PREFIX);
}

/** 書類名の訳。訳がなければ undefined（日本語の指定、または未登録）。現在の訳表で見つからなければ、古い名称の訳（clientGuideLegacyNames.ts）を引く */
export function translatedRequirementName(name: string, lang: Lang): string | undefined {
  if (lang === "ja") return undefined;
  const t = REQUIREMENT_NAME_TRANSLATIONS[name];
  return t ? t[lang === "en" ? 0 : 1] : legacyRequirementNameTranslation(name, lang);
}
