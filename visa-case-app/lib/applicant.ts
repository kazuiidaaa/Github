import { isValidDate } from "./format";
import { jaT, type T } from "./i18n/jaT";
import type { Applicant, ProcedureType } from "./types";

export type ApplicantField = keyof Pick<
  Applicant,
  "legalName" | "nationality" | "dateOfBirth" | "residenceStatus" | "residenceExpiryDate"
>;

/**
 * 在留資格・在留期間の満了日を、確認済みにするための必須項目とする手続か。
 * 認定（海外にいる申請人）と取得（出生など）は、申請時点で在留資格を持たないことがあるため、任意にする。
 * 永住許可申請は、出生等による取得も含む（lib/types.ts の手続の説明、照合表 eijuu の EJ-1）。手続の上で変更と区別できないため、
 * 案件の現在の在留資格と申請人の在留資格がどちらも空のときだけ任意にする（変更の永住で満了日が抜け、期限の警告が漏れないように）。
 */
export function residenceRequired(procedureType: ProcedureType | "", knownStatus = ""): boolean {
  if (procedureType === "permanent") return knownStatus.trim() !== "";
  return procedureType !== "coe" && procedureType !== "acquisition";
}

/**
 * 確認済みにするための必須項目を検証する。問題がなければ空のオブジェクトを返す。
 *
 * 日付欄（DateField）は、存在しない日付を YYYY-MM-DD の形のまま渡すため、ここで弾く。
 * 過去に自由入力で保存された値が残っている場合に限り、選び直しを促す（isValidDate は安全網として残す）。
 */
export function validateApplicant(
  a: Applicant,
  t: T = jaT,
  procedureType: ProcedureType | "" = "",
  currentStatus = "",
): Partial<Record<ApplicantField, string>> {
  const errors: Partial<Record<ApplicantField, string>> = {};
  const residence = residenceRequired(procedureType, currentStatus || a.residenceStatus);
  if (!a.legalName.trim()) errors.legalName = t("caseApplicant.errNameRequired");
  if (!a.nationality.trim()) errors.nationality = t("caseApplicant.errNationalityRequired");
  if (residence && !a.residenceStatus.trim()) errors.residenceStatus = t("caseApplicant.errStatusRequired");
  if (!a.dateOfBirth) errors.dateOfBirth = t("caseApplicant.errBirthRequired");
  else if (!isValidDate(a.dateOfBirth)) errors.dateOfBirth = t("caseForm.dateInvalid");
  if (!a.residenceExpiryDate) {
    if (residence) errors.residenceExpiryDate = t("caseApplicant.errExpiryRequired");
  } else if (!isValidDate(a.residenceExpiryDate)) errors.residenceExpiryDate = t("caseForm.dateInvalid");
  return errors;
}

/** 下書き保存時の検証。日付は、入力されている場合のみ形式を確認する。 */
export function validateDraft(a: Applicant, t: T = jaT): Partial<Record<ApplicantField, string>> {
  const errors: Partial<Record<ApplicantField, string>> = {};
  for (const k of ["dateOfBirth", "residenceExpiryDate"] as const) {
    if (a[k] && !isValidDate(a[k])) errors[k] = t("caseForm.dateInvalid");
  }
  return errors;
}

/**
 * 申請人情報の在留資格を確認済みにしたとき、案件側の「現在の在留資格」を補う値を返す。
 * 案件側に既に入力がある場合は、手動入力を尊重して変更しない。
 */
export function fillCurrentStatus(currentStatus: string, residenceStatus: string): string {
  return currentStatus.trim() ? currentStatus : residenceStatus;
}

/**
 * 申請人情報タブを開いたときの、在留資格欄の初期値を返す（fillCurrentStatus と対になる関数）。
 * 申請人情報側が未入力で、案件側の「現在の在留資格」に値がある場合のみ、案件側の値を表示する。
 * 申請人情報側に既に値がある場合は上書きしない。保存は、下書き保存・確認済みにした時点で行う。
 */
export function initialResidenceStatus(residenceStatus: string, currentStatus: string): string {
  return residenceStatus.trim() ? residenceStatus : currentStatus;
}
