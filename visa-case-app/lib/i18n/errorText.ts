import { ERROR_KEYS } from "./accountText";
import type { T } from "./jaT";
import { CATALOG } from "./messages";

type Name = keyof typeof CATALOG.errors.ja;

/**
 * lib/ が返す日本語の文（アップロードの案内・形式の誤り・エラー理由）を、表示の言語に引き直す。
 * lib/ の日本語は変えず、完全一致で引く。「前置き：理由」の形は、前置きが表にあるときだけ分けて引く。
 * 表にない文は、日本語のまま返す。
 */
export function localizeError(t: T, text: string): string {
  const names = Object.keys(CATALOG.errors.ja) as Name[];
  const name = names.find((n) => CATALOG.errors.ja[n] === text);
  if (name) return t(`errors.${name}`);
  if (ERROR_KEYS[text]) return t(ERROR_KEYS[text]);
  const at = text.indexOf("：");
  const prefix = at > 0 ? names.find((n) => CATALOG.errors.ja[n] === text.slice(0, at)) : undefined;
  if (!prefix) return text;
  return t("errors.joined", { prefix: t(`errors.${prefix}`), reason: localizeError(t, text.slice(at + 1)) });
}
