import { useCallback } from "react";
import type { Lang } from "@/lib/documents/lang";
import { useLang } from "./LanguageProvider";

/**
 * 手続名・在留資格名・性別の、画面表示だけの併記。保存値は日本語のまま変えない（docs/ui-language.md）。
 * 英語・韓国語では「日本語の原文（訳）」と示し、表にない値（自由入力など）は原文のまま返す。
 * 訳は行政書士の確認前の下書き。
 */
const TERMS: Record<string, readonly [en: string, ko: string]> = {
  // 手続名
  在留期間更新許可申請: ["Extension of period of stay", "체류기간 갱신 허가 신청"],
  在留資格変更許可申請: ["Change of status of residence", "체류자격 변경 허가 신청"],
  在留資格認定証明書交付申請: ["Certificate of Eligibility", "체류자격 인정증명서 교부 신청"],
  在留資格取得許可申請: ["Acquisition of status of residence", "체류자격 취득 허가 신청"],
  永住許可申請: ["Permanent residence", "영주 허가 신청"],
  その他: ["Other", "기타"],
  // 在留資格
  公用: ["Official", "공용"],
  教授: ["Professor", "교수"],
  芸術: ["Artist", "예술"],
  宗教: ["Religious Activities", "종교"],
  報道: ["Journalist", "보도"],
  高度専門職: ["Highly Skilled Professional", "고도전문직"],
  "高度専門職（1号イ）": ["Highly Skilled Professional (i)(a)", "고도전문직 1호 가"],
  "高度専門職（1号ロ）": ["Highly Skilled Professional (i)(b)", "고도전문직 1호 나"],
  "高度専門職（1号ハ）": ["Highly Skilled Professional (i)(c)", "고도전문직 1호 다"],
  "高度専門職（2号）": ["Highly Skilled Professional (ii)", "고도전문직 2호"],
  "経営・管理": ["Business Manager", "경영·관리"],
  "法律・会計業務": ["Legal/Accounting Services", "법률·회계 업무"],
  医療: ["Medical Services", "의료"],
  研究: ["Researcher", "연구"],
  教育: ["Instructor", "교육"],
  "技術・人文知識・国際業務": ["Engineer/Specialist in Humanities/International Services", "기술·인문지식·국제업무"],
  企業内転勤: ["Intra-company Transferee", "기업 내 전근"],
  介護: ["Nursing Care", "개호(간병)"],
  興行: ["Entertainer", "흥행"],
  技能: ["Skilled Labor", "기능"],
  特定技能: ["Specified Skilled Worker", "특정기능"],
  "特定技能（1号）": ["Specified Skilled Worker (i)", "특정기능 1호"],
  "特定技能（2号）": ["Specified Skilled Worker (ii)", "특정기능 2호"],
  技能実習: ["Technical Intern Training", "기능실습"],
  文化活動: ["Cultural Activities", "문화활동"],
  短期滞在: ["Temporary Visitor", "단기체류"],
  留学: ["Student", "유학"],
  研修: ["Trainee", "연수"],
  家族滞在: ["Dependent", "가족체류"],
  特定活動: ["Designated Activities", "특정활동"],
  永住者: ["Permanent Resident", "영주자"],
  日本人の配偶者等: ["Spouse or Child of Japanese National", "일본인의 배우자 등"],
  永住者の配偶者等: ["Spouse or Child of Permanent Resident", "영주자의 배우자 등"],
  定住者: ["Long-Term Resident", "정주자"],
  // 性別
  男: ["Male", "남"],
  女: ["Female", "여"],
};

export function termText(lang: Lang, value: string): string {
  const found = lang === "ja" ? undefined : TERMS[value];
  return found ? `${value}（${found[lang === "en" ? 0 : 1]}）` : value;
}

export function useTerm(): (value: string) => string {
  const { lang } = useLang();
  return useCallback((value: string) => termText(lang, value), [lang]);
}
