// 特定技能の「所属機関の区分」「分野」の入力欄の内容。PC（FormDetailsForm）と /m（CaseEditSheet）で共有する
import type { Lang } from "@/lib/documents/lang";
import type { MessageKey } from "@/lib/i18n/messages";
import { KOGYO_TYPES, type KogyoType } from "@/lib/requirements/kogyoRules";
import { ruleSetFor, statusForRules } from "@/lib/requirements/evaluate";
import { SSW_ORG_TYPES, type SswOrgType } from "@/lib/requirements/tokuteiginouRules";
import { SSW_GRADE2_SECTORS, SSW_SECTOR_LABELS, SSW_SECTORS, type SswSector } from "@/lib/requirements/tokuteiginouSectors";

type T = (key: MessageKey) => string;
const LABEL_INDEX: Record<Lang, 0 | 1 | 2> = { ja: 0, en: 1, ko: 2 };

/** 手続と在留資格から、出す欄と選択肢を決める。特定技能でなければ null。所属機関の区分は認定・変更だけ（更新は第2表が不要） */
export function sswFields(input: { procedureType: string; currentStatus: string; targetStatus: string }, lang: Lang, t: T) {
  const id = ruleSetFor(input.procedureType, statusForRules(input.procedureType, input))?.id ?? "";
  const m = /^tokuteiginou([12]?)_(coe|change|renewal)$/.exec(id);
  if (!m) return null;
  const sectors = m[1] === "2" ? SSW_GRADE2_SECTORS : SSW_SECTORS;
  return {
    orgTypes: m[2] === "renewal" ? null : SSW_ORG_TYPES.map((v): [SswOrgType, string] => [v, t(`caseRequirements.sswOrgType_${v}`)]),
    sectors: sectors.map((v): [SswSector, string] => [v, SSW_SECTOR_LABELS[v][LABEL_INDEX[lang]]]),
  };
}

/** 興行の認定・変更で出す「活動の区分」の選択肢。ほかは null */
export function kogyoOptions(input: { procedureType: string; currentStatus: string; targetStatus: string }, t: T): [KogyoType, string][] | null {
  const id = ruleSetFor(input.procedureType, statusForRules(input.procedureType, input))?.id ?? "";
  return /^kogyo_(coe|change)$/.test(id) ? KOGYO_TYPES.map((v) => [v, t(`caseRequirements.kogyoType_${v}`)]) : null;
}
