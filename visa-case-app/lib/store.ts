"use client";

import { carryOverStates } from "./requirements/carryover";
import { readUiLang, subscribeUiLang } from "./i18n/store";
import type { Lang } from "./documents/lang";
import { localizeDemoCases, localizeDemoGroups } from "./demoLocalize";
import { useEffect, useSyncExternalStore } from "react";
import { sanitizeAuditDetail, type AuditOutcome } from "./auditDetail";
import { messageOf } from "./errors";
import { isDemo, localKey } from "./demo";
import { normalizeFormDetails } from "./formDetails";
import { can, type Action } from "./permissions";
import { usesSupabase } from "./supabase";
import * as remote from "./supabaseBackend";
import { normalizeRelation } from "./caseGroups";
import { EMPTY_APPLICANT, EMPTY_EMPLOYMENT, type Applicant, type CaseGroup, type CaseRecord, type DocumentRecord } from "./types";

// 接続情報が設定されていれば Supabase、未設定ならブラウザ内の仮データを使う。
// 画面側は、どちらの場合も同じ関数・フックで読み書きする。

export const CASES_KEY = "visa-case-app:cases:v1";
export const GROUPS_KEY = "visa-case-app:groups:v1";
const EMPTY: CaseRecord[] = [];
const EMPTY_GROUPS: CaseGroup[] = [];

let cases: CaseRecord[] = EMPTY;
/** 案件のグループ（フォルダ）。Supabase 利用時は、移行 0027 の適用後のみ取得できる */
let groups: CaseGroup[] = EMPTY_GROUPS;
/** グループの機能が使えるか。仮データ方式は常に true。Supabase は、表があるとき（移行 0027 の適用後）のみ true */
let groupsAvailable = !usesSupabase();
let loaded = false;
let loading: Promise<void> | null = null;
let error = "";
/** 書き込み（保存・削除）の回数と、ストアを作り直した回数。再取得の結果を捨てるかの判定に使う */
let writes = 0;
let epoch = 0;
/** 実行中の再取得。あれば、新たに始めず同じものを返す（二重実行の防止） */
let refetching: Promise<boolean> | null = null;
/** ログイン中の利用者の役割。取得できていない間は null（権限なしとして扱う） */
let role: string | null = usesSupabase() ? null : "owner";
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** 旧形式（submitted）の記録を、状態（status）へ補正する */
function migrateStates(states: CaseRecord["requirementStates"] | undefined): CaseRecord["requirementStates"] {
  const out: CaseRecord["requirementStates"] = {};
  for (const [id, s] of Object.entries(states ?? {})) {
    const legacy = s as { submitted?: boolean };
    out[id] = { ...s, status: s.status ?? (legacy.submitted ? "received" : "not_received") };
  }
  return out;
}

type LegacyCase = Omit<CaseRecord, "workflowStatus" | "documents"> & {
  workflowStatus: string;
  documents: (Omit<DocumentRecord, "status"> & { status: string; extractions?: unknown })[];
};

function migrateLocal(c: LegacyCase): CaseRecord {
  const legacyApplicant = c.applicant as Omit<Applicant, "confirmationStatus"> & { confirmationStatus: string };
  return {
    ...c,
    workflowStatus: c.workflowStatus === "confirmed" || c.workflowStatus === "applicant_confirmed" ? "applicant_confirmed" : "preparing",
    applicant: {
      ...EMPTY_APPLICANT,
      ...legacyApplicant,
      confirmationStatus: legacyApplicant.confirmationStatus === "confirmed" ? "confirmed" : "draft",
    },
    employment: { ...EMPTY_EMPLOYMENT, ...c.employment },
    formDetails: normalizeFormDetails((c as { formDetails?: unknown }).formDetails),
    requirementStates: migrateStates(c.requirementStates),
    customRequirements: c.customRequirements ?? [],
    acceptedDate: c.acceptedDate ?? "",
    groupId: c.groupId || undefined,
    groupRelation: c.groupId ? normalizeRelation(c.groupRelation) : undefined,
    plannedApplicationDate: c.plannedApplicationDate ?? "",
    checkMemo: c.checkMemo ?? "",
    checks: c.checks ?? [],
    documents: c.documents.map((d) => {
      const rest = { ...d };
      delete rest.extractions; // OCR廃止前のデータに残る抽出結果は破棄する
      return { ...rest, status: "uploaded" as const };
    }),
  };
}

function readLocal(): CaseRecord[] {
  try {
    const raw = localStorage.getItem(localKey(CASES_KEY));
    if (!raw) return EMPTY;
    // 項目の追加・状態名の変更前に保存されたデータにも、現行の形式を補う
    return (JSON.parse(raw) as LegacyCase[]).map(migrateLocal);
  } catch {
    return EMPTY;
  }
}

function writeLocal(all: CaseRecord[]) {
  try {
    localStorage.setItem(localKey(CASES_KEY), JSON.stringify(all));
  } catch {
    // 容量超過時は添付画像を除いて保存する
    const slim = all.map((c) => ({
      ...c,
      documents: c.documents.map((d) => ({ ...d, dataUrl: undefined })),
    }));
    localStorage.setItem(localKey(CASES_KEY), JSON.stringify(slim));
  }
}

function readLocalGroups(): CaseGroup[] {
  try {
    const raw = localStorage.getItem(localKey(GROUPS_KEY));
    if (!raw) return EMPTY_GROUPS;
    return (JSON.parse(raw) as CaseGroup[]).filter((g) => g && typeof g.id === "string" && typeof g.name === "string");
  } catch {
    return EMPTY_GROUPS;
  }
}

function writeLocalGroups(all: CaseGroup[]) {
  try {
    localStorage.setItem(localKey(GROUPS_KEY), JSON.stringify(all));
  } catch {
    // 保存できない環境では、この画面を開いている間のみ保持する
  }
}

/** 案件とグループを読み込む。Supabase では、グループの表が無い場合も、案件は従来どおり読み込む */
async function loadSnapshot(): Promise<{ cases: CaseRecord[]; groups: CaseGroup[]; available: boolean }> {
  if (!usesSupabase()) return { cases: readLocal(), groups: readLocalGroups(), available: true };
  const loadedCases = await remote.loadAll();
  const g = await remote.loadGroups();
  return { cases: loadedCases, groups: g.groups, available: g.available };
}

// Supabase への書き込みは、操作した順に1件ずつ実行する
let chain: Promise<void> = Promise.resolve();
/** 書き込みの失敗の回数。settleWrites が、待っている間の失敗を見分けるのに使う */
let writeFailures = 0;
function enqueue(task: () => Promise<void>) {
  chain = chain.then(task).catch((e) => {
    writeFailures++;
    error = `保存に失敗しました：${messageOf(e)}`;
    emit();
  });
}

export function ensureLoaded(): Promise<void> {
  if (loaded) return Promise.resolve();
  if (!loading) {
    loading = (async () => {
      try {
        const snap = await loadSnapshot();
        cases = snap.cases;
        groups = snap.groups;
        groupsAvailable = snap.available;
        if (usesSupabase()) role = (await remote.getAccount()).role || null;
        loaded = true;
        error = "";
      } catch (e) {
        error = `読み込みに失敗しました：${messageOf(e)}`;
      } finally {
        loading = null;
        emit();
      }
    })();
  }
  return loading;
}

/**
 * 読み込み済みのデータを取り直す（iPhone 版の「引いて更新」用）。成功は true、失敗は false。
 * - 未読み込みなら ensureLoaded と同じ（その結果が読み込み済みか）。実行中の再取得があれば、同じ Promise を返す。
 * - 失敗しても、手元の案件・権限は変えない。全体のエラー表示（error）にも触れず、呼び出し側が通知する。
 * - 取得中に保存・削除・ログアウトがあった場合、古い結果で上書きしないよう、結果を捨てる（成功として返す）。
 * - 直前までの保存が終わってから取得する。
 */
export function refetch(): Promise<boolean> {
  if (!loaded) return ensureLoaded().then(() => loaded);
  if (refetching) return refetching;
  const startEpoch = epoch;
  refetching = (async () => {
    try {
      await chain;
      const startWrites = writes;
      const next = await loadSnapshot();
      const nextRole = usesSupabase() ? (await remote.getAccount()).role || null : role;
      if (epoch === startEpoch && writes === startWrites) {
        cases = next.cases;
        groups = next.groups;
        groupsAvailable = next.available;
        role = nextRole;
      }
      return true;
    } catch {
      return false;
    } finally {
      refetching = null;
      emit();
    }
  })();
  return refetching;
}

/** デモの仮データの文言を、表示言語に合わせる。デモの保存領域だけを書き換え、更新日時は変えない */
export function relocalizeDemo(lang: Lang) {
  if (!isDemo()) return;
  const nextCases = localizeDemoCases(loaded ? cases : readLocal(), lang);
  const nextGroups = localizeDemoGroups(loaded ? groups : readLocalGroups(), lang);
  writeLocal(nextCases);
  writeLocalGroups(nextGroups);
  if (!loaded) return;
  cases = nextCases;
  groups = nextGroups;
  emit();
}

// 言語の切替に合わせる（デモ以外では何もしない）
subscribeUiLang(() => relocalizeDemo(readUiLang()));

/** ログアウト時に、メモリ上の案件データを破棄する */
export function resetStore() {
  epoch++;
  refetching = null;
  cases = EMPTY;
  groups = EMPTY_GROUPS;
  groupsAvailable = !usesSupabase();
  loaded = false;
  loading = null;
  error = "";
  role = usesSupabase() ? null : "owner";
  remote.reset();
  emit();
}

export function useCases(): CaseRecord[] {
  useEffect(() => {
    void ensureLoaded();
  }, []);
  return useSyncExternalStore(subscribe, () => cases, () => EMPTY);
}

/** 案件のグループの一覧（作成順）。機能が使えない間は空 */
export function useGroups(): CaseGroup[] {
  useEffect(() => {
    void ensureLoaded();
  }, []);
  return useSyncExternalStore(subscribe, () => groups, () => EMPTY_GROUPS);
}

/** グループの機能が使えるか。Supabase で移行 0027 が未適用の間は false（画面でグループの操作を出さない） */
export function useGroupsAvailable(): boolean {
  return useSyncExternalStore(subscribe, () => groupsAvailable, () => false);
}

export function useRole(): string | null {
  return useSyncExternalStore(subscribe, () => role, () => null);
}

/** 画面の表示制御用。実際の拒否はデータベース側で行われる */
export function useCan(action: Action): boolean {
  return can(useRole(), action);
}

export function useStoreLoaded(): boolean {
  return useSyncExternalStore(subscribe, () => loaded, () => false);
}

export function useStoreError(): string {
  return useSyncExternalStore(subscribe, () => error, () => "");
}

export function useCase(id: string): CaseRecord | undefined {
  return useCases().find((c) => c.id === id);
}

export function saveCase(record: CaseRecord) {
  writes++;
  const exists = cases.some((c) => c.id === record.id);
  cases = exists ? cases.map((c) => (c.id === record.id ? record : c)) : [record, ...cases];
  if (usesSupabase()) enqueue(() => remote.persistCase(record));
  else writeLocal(cases);
  emit();
}

/**
 * グループを作る。画面を先に更新し、Supabase へは案件の保存より先に書き込む（同じ順序の待ち行列）。
 * 続けて saveCase / updateCase でこの ID を案件に付けてよい。機能が使えない間は何もせず null を返す。
 */
export function createGroup(name: string): CaseGroup | null {
  if (!groupsAvailable) return null;
  const group: CaseGroup = { id: crypto.randomUUID(), name: name.trim(), createdAt: new Date().toISOString() };
  writes++;
  groups = [...groups, group];
  if (usesSupabase()) {
    // 作成に成功したときだけ、監査ログに残す（名前は残さず、ID のみ）
    enqueue(async () => {
      await remote.createGroup(group);
      await remote.audit(null, "group_created", sanitizeAuditDetail({ groupId: group.id }));
    });
  } else writeLocalGroups(groups);
  emit();
  return group;
}

/** グループの書き込みを、操作した順に実行する。失敗したら画面を変えず、全体のエラーに理由を出して false を返す */
async function runGroupWrite(failure: string, task: () => Promise<void>, apply: () => void): Promise<boolean> {
  writes++;
  if (!usesSupabase()) {
    apply();
    writeLocalGroups(groups);
    writeLocal(cases);
    emit();
    return true;
  }
  let done = false;
  chain = chain
    .then(async () => {
      try {
        await task();
        apply();
        done = true;
        error = "";
      } catch (e) {
        writeFailures++;
        error = `${failure}：${messageOf(e)}`;
      }
      emit();
    })
    .catch(() => {});
  await chain;
  return done;
}

/** グループの名前を変える。失敗したときは名前を変えず false を返す。名前の中身は監査ログに残さない */
export async function renameGroup(id: string, name: string): Promise<boolean> {
  const next = name.trim();
  if (!groupsAvailable || !next || !groups.some((g) => g.id === id)) return false;
  return runGroupWrite(
    "グループの名前を変更できませんでした",
    async () => {
      if (!usesSupabase()) return;
      await remote.renameGroup(id, next);
      await remote.audit(null, "group_renamed", sanitizeAuditDetail({ groupId: id }));
    },
    () => {
      groups = groups.map((g) => (g.id === id ? { ...g, name: next } : g));
    },
  );
}

/**
 * グループを削除する。所属していた案件は消さず、グループから外れるだけ（空のグループは自動では削除しない）。
 * 失敗したときはグループも案件も変えず false を返す。
 */
export async function deleteGroup(id: string): Promise<boolean> {
  if (!groupsAvailable || !groups.some((g) => g.id === id)) return false;
  return runGroupWrite(
    "グループを削除できませんでした。グループと案件は残っています",
    async () => {
      if (!usesSupabase()) return;
      await remote.deleteGroup(id);
      await remote.audit(null, "group_deleted", sanitizeAuditDetail({ groupId: id }));
    },
    () => {
      groups = groups.filter((g) => g.id !== id);
      cases = cases.map((c) => {
        if (c.groupId !== id) return c;
        const next = { ...c };
        delete next.groupId;
        delete next.groupRelation;
        return next;
      });
    },
  );
}

/**
 * ここまでに依頼した保存がすべて終わるのを待ち、失敗したときだけ、失敗の文を返す（成功は空文字）。
 * saveCase / updateCase は画面を先に更新して裏で保存するため、保存の成否を画面で示したい呼び出し側（iPhone 版の編集シート）が使う。
 * 仮データ方式では待つものが無く、すぐ空文字を返す。
 */
export async function settleWrites(): Promise<string> {
  const before = writeFailures;
  await chain;
  return writeFailures > before ? error : "";
}

export function updateCase(id: string, fn: (c: CaseRecord) => CaseRecord) {
  const target = cases.find((c) => c.id === id);
  if (!target) return;
  saveCase({ ...carryOverStates(target, fn(target)), updatedAt: new Date().toISOString() });
}

/**
 * 案件と関連ファイルを削除する。削除に失敗した場合は案件を残し、false を返す。
 * 監査ログは案件への外部キーを持たないため、削除後も残る。
 */
export async function deleteCase(id: string): Promise<boolean> {
  writes++;
  if (!usesSupabase()) {
    cases = cases.filter((c) => c.id !== id);
    writeLocal(cases);
    emit();
    return true;
  }
  let done = false;
  // 直前までの保存が終わってから、操作した順に実行する
  chain = chain
    .then(async () => {
      try {
        await remote.deleteCase(id);
        cases = cases.filter((c) => c.id !== id);
        done = true;
        error = "";
      } catch (e) {
        error = `削除に失敗しました。案件は残っています：${messageOf(e)}`;
      }
      emit();
    })
    .catch(() => {});
  await chain;
  if (done) logAudit(id, "case_deleted");
  return done;
}

/** 誰がいつ何をしたかを記録する（Supabase 利用時のみ） */
// detail は sanitizeAuditDetail で、項目名・ID・列挙値のみに絞る（氏名・住所・メモ本文などを残さない）
export function logAudit(
  caseId: string | null,
  action: string,
  detail?: Record<string, unknown>,
  outcome: AuditOutcome = "success",
) {
  if (usesSupabase()) enqueue(() => remote.audit(caseId, action, sanitizeAuditDetail(detail), outcome));
}

/** 非公開ストレージへ保存し、保存先を返す。仮データ方式では何もしない。 */
export async function uploadDocumentFile(caseId: string, docId: string, file: File): Promise<string | undefined> {
  if (!usesSupabase()) return undefined;
  return remote.uploadFile(caseId, docId, file);
}

/** 確認者の表示名。仮データ方式ではログインがないため「自分」とする。 */
export async function getConfirmerName(): Promise<string> {
  if (!usesSupabase()) return "自分";
  return (await remote.currentUserEmail()) || "自分";
}

export const getAccount = remote.getAccount;
export const listMembers = remote.listMembers;
export const addMember = remote.addMember;
export const setMemberRole = remote.setMemberRole;
export const removeMember = remote.removeMember;
export const listAudit = remote.listAudit;

export async function renameOrganization(name: string): Promise<void> {
  await chain; // 直前の保存を待ってから実行する
  await remote.renameOrganization(name);
  logAudit(null, "organization_renamed");
}

export async function getDocumentSignedUrl(path: string): Promise<string> {
  return remote.signedUrl(path);
}

export function newId(): string {
  return crypto.randomUUID();
}
