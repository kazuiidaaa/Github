import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PHOTO_GUIDANCE } from "../lib/documentKinds";
import { validateDocumentFile } from "../lib/documentValidation";
import { localizeError } from "../lib/i18n/errorText";
import { jaT, type T } from "../lib/i18n/jaT";
import { CATALOG } from "../lib/i18n/messages";
import { translate } from "../lib/i18n/translate";
import { PHOTO_ASPECT_WARNING } from "../lib/photoAspect";

const en: T = (key, params) => translate("en", key, params);
const japanese = /[ぁ-んァ-ン一-龠]/;

describe("localizeError", () => {
  it("アップロードの案内と形式の誤りを訳し、日本語は原文のまま", () => {
    const file = (name: string, type: string, size: number) => ({ name, type, size });
    const texts = [
      PHOTO_GUIDANCE,
      PHOTO_ASPECT_WARNING,
      validateDocumentFile(file("a.txt", "text/plain", 1))!,
      validateDocumentFile(file("a.pdf", "application/pdf", 1), "photo")!,
      validateDocumentFile(file("a.png", "image/jpeg", 1))!,
      validateDocumentFile(file("a.jpg", "image/jpeg", 0))!,
      validateDocumentFile(file("a.jpg", "image/jpeg", 21 * 1024 * 1024))!,
    ];
    for (const text of texts) {
      expect(localizeError(jaT, text)).toBe(text);
      expect(localizeError(en, text)).not.toMatch(japanese);
    }
  });

  it("訳表の日本語は、lib/ の原文と一致する", () => {
    const source = ["lib/store.ts", "lib/supabaseBackend.ts", "lib/documentKinds.ts", "lib/documentValidation.ts", "lib/photoAspect.ts"]
      .map((f) => readFileSync(f, "utf8"))
      .join("\n");
    for (const [name, text] of Object.entries(CATALOG.errors.ja)) {
      if (["joined", "formatCard", "formatPhoto"].includes(name)) continue; // 組み立てる文は上の試験で確認
      expect(source, name).toContain(text);
    }
  });

  it("前置きと理由を分けて訳し、未知の文はそのまま", () => {
    expect(localizeError(en, "保存に失敗しました：この操作を行う権限がありません。")).not.toMatch(japanese);
    expect(localizeError(en, "グループを削除できませんでした。グループと案件は残っています：不明なエラーが発生しました。")).not.toMatch(japanese);
    expect(localizeError(en, "未知の文：理由")).toBe("未知の文：理由");
  });
});
