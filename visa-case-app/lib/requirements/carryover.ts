import type { CaseRecord, RequirementState } from "../types";
import { evaluate, ruleSetOfCase, type EvaluatedItem } from "./evaluate";
import { tailorTokuteiginouRuleSet } from "./tokuteiginouRules";

/**
 * 同じ書類 id でも、手続・在留資格の規則集合によって中身が違うことがある。中身（名称と注記）が変わる操作では、
 * 入力済みの状態を別の行へ退避し、元の中身に戻ったら戻す。DB は変えない（requirement_states.requirement_id は自由な文字列）。
 */
const PREFIX = "kept:";
/** 退避の前の中身が分からない記録（この仕組みより前に手続を変えた案件）。自動では戻さない */
const UNKNOWN = "?";

interface Content {
  hash: string;
  name: string;
}

/** FNV-1a。主キーに長い注記を入れないための短縮で、守りの用途ではない */
function hashOf(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
  return (h >>> 0).toString(36);
}

function contentsOf(c: CaseRecord): Map<string, Content> {
  const found = ruleSetOfCase(c);
  // 国籍の入力で注記が差し替わっても同じ書類なので、差し替え前の規則を中身とする
  const base = new Map(found ? tailorTokuteiginouRuleSet(found, c.formDetails).rules.map((r) => [r.id, r]) : []);
  return new Map(
    evaluate(c).items.map((i: EvaluatedItem) => {
      const rule = base.get(i.rule.id) ?? i.rule;
      return [i.rule.id, { hash: hashOf(`${rule.name}\n${rule.note ?? ""}`), name: rule.name }];
    }),
  );
}

/** 状態の行の id が指す書類の id（選択肢の行は choice:規則id:選択肢id） */
function ruleIdOf(key: string): string {
  return key.startsWith("choice:") ? key.split(":")[1] : key;
}

function keptKey(hash: string, key: string, name: string): string {
  return PREFIX + JSON.stringify([hash, key, name.slice(0, 80)]);
}

function parseKept(key: string): { hash: string; key: string; name: string } | null {
  if (!key.startsWith(PREFIX)) return null;
  const [hash, original, name] = JSON.parse(key.slice(PREFIX.length)) as string[];
  return { hash, key: original, name };
}

function hasInput(key: string, s: RequirementState): boolean {
  return key.startsWith("choice:") || s.status !== "not_received" || !!s.dueDate || !!s.override || !!s.note;
}

/** 質問の意味（対象期間・誰の分か）は規則集合と区分で変わる。変わったら回答を消し、前の「いいえ」で不要にしない */
function dropAnswers(before: CaseRecord, after: CaseRecord): CaseRecord {
  const scope = (c: CaseRecord) => [ruleSetOfCase(c)?.id, c.formDetails.eijuuType, c.formDetails.teijushaType].join();
  if (Object.keys(after.formDetails?.conditions ?? {}).length === 0 || !ruleSetOfCase(before) || scope(before) === scope(after)) return after;
  return { ...after, formDetails: { ...after.formDetails, conditions: {} } };
}

/** 案件の変更（before → after）に合わせて、after の requirementStates の行を退避・復元する */
export function carryOverStates(before: CaseRecord, next: CaseRecord): CaseRecord {
  const after = dropAnswers(before, next);
  const keys = Object.keys(after.requirementStates);
  if (keys.length === 0) return after;
  const was = contentsOf(before);
  const now = contentsOf(after);
  const changed = (id: string) => was.get(id)?.hash !== now.get(id)?.hash;
  const states = { ...after.requirementStates };
  let moved = false;

  for (const key of keys) {
    if (key.startsWith(PREFIX)) continue;
    const id = ruleIdOf(key);
    const old = was.get(id);
    // 変更の前後とも規則にない行は、触らない
    if (!changed(id) || !hasInput(key, states[key])) continue;
    states[keptKey(old?.hash ?? UNKNOWN, key, old?.name ?? now.get(id)!.name)] = states[key];
    delete states[key];
    moved = true;
  }

  for (const stored of keys) {
    const kept = parseKept(stored);
    if (!kept) continue;
    const id = ruleIdOf(kept.key);
    if (!changed(id) || now.get(id)?.hash !== kept.hash || (states[kept.key] && hasInput(kept.key, states[kept.key]))) continue;
    states[kept.key] = states[stored];
    delete states[stored];
    moved = true;
  }

  return moved ? { ...after, requirementStates: states } : after;
}

/** 現在の書類に反映していない、退避した記録（選択肢の行は除く） */
export function keptStates(states: Record<string, RequirementState>): { id: string; name: string; state: RequirementState }[] {
  return Object.entries(states).flatMap(([stored, state]) => {
    const kept = parseKept(stored);
    return kept && !kept.key.startsWith("choice:") ? [{ id: stored, name: kept.name, state }] : [];
  });
}
