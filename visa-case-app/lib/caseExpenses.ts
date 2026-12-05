// 案件ごとの費用の控え（事務所内だけで使う。依頼者向けの出力・公式様式へは出さない）。
// 保存先は form_details.data（JSON）。DB の移行は要らない。
// 負担者・取得者の既定値と金額は持たない（事務所と依頼者の取り決め次第のため。空は「未定」）。

/** 取得して持ってくる人・費用を負担する人。"" は未定 */
export const EXPENSE_PARTIES = ["applicant", "organization", "office"] as const;
export type ExpenseParty = (typeof EXPENSE_PARTIES)[number];

/** 支払いの状態。"" は未定 */
export const EXPENSE_STATUSES = ["unpaid", "paid", "settled"] as const;
export type ExpenseStatus = (typeof EXPENSE_STATUSES)[number];

export interface ExpenseItem {
  id: string;
  /** 書類名・費目（入管手数料・郵送代・写真代など。自由入力） */
  name: string;
  bringer: "" | ExpenseParty;
  payer: "" | ExpenseParty;
  /** 見込額・実費（円。数字の文字列。未入力は空） */
  estimate: string;
  actual: string;
  status: "" | ExpenseStatus;
}

const pick = <T extends string>(list: readonly T[], v: unknown): "" | T => ((list as readonly unknown[]).includes(v) ? (v as T) : "");
const str = (v: unknown) => (typeof v === "string" ? v : "");

/** 保存済みの値（欠けた項目・不正な値を含む）を、現行の形へ補う */
export function normalizeExpenses(raw: unknown): ExpenseItem[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((x): x is Record<string, unknown> => !!x && typeof x === "object" && typeof (x as { id?: unknown }).id === "string")
    .map((x) => ({
      id: x.id as string,
      name: str(x.name),
      bringer: pick(EXPENSE_PARTIES, x.bringer),
      payer: pick(EXPENSE_PARTIES, x.payer),
      estimate: str(x.estimate),
      actual: str(x.actual),
      status: pick(EXPENSE_STATUSES, x.status),
    }));
}

/** 金額の文字列を円の数にする。空・数字でないものは null（全角数字・桁区切りは許す） */
export function yenOf(v: string): number | null {
  const s = v.normalize("NFKC").replace(/[,，円¥\s]/g, "");
  return /^\d+$/.test(s) ? Number(s) : null;
}

export interface ExpenseTotals {
  estimate: number;
  actual: number;
  /** 事務所負担の合計（実費があれば実費、なければ見込額） */
  office: number;
  /** 予算 − 事務所負担。予算が未入力なら null */
  remaining: number | null;
}

export function expenseTotals(items: ExpenseItem[], budget: string): ExpenseTotals {
  let estimate = 0;
  let actual = 0;
  let office = 0;
  for (const i of items) {
    const e = yenOf(i.estimate);
    const a = yenOf(i.actual);
    estimate += e ?? 0;
    actual += a ?? 0;
    if (i.payer === "office") office += a ?? e ?? 0;
  }
  const b = yenOf(budget);
  return { estimate, actual, office, remaining: b === null ? null : b - office };
}
