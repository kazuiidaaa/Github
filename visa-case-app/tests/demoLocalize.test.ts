import { describe, expect, it } from "vitest";
import { localizeDemoCases, localizeDemoGroups } from "@/lib/demoLocalize";
import { buildDemoSeedCases, buildDemoSeedGroups } from "@/lib/demoSeed";
import { termText } from "@/lib/i18n/terms";

const JA = /[぀-ヿ]|サンプル/;

describe("デモの仮データの言語", () => {
  const now = new Date(2026, 0, 1);
  const seed = buildDemoSeedCases(now);

  it("英語・韓国語へ置き換え、日本語へ戻すと元と一致する", () => {
    for (const lang of ["en", "ko"] as const) {
      const cases = localizeDemoCases(seed, lang);
      for (const c of cases) expect([c.caseName, c.memo, c.applicant.legalName, c.employment.companyName].join()).not.toMatch(JA);
      expect(localizeDemoGroups(buildDemoSeedGroups(now), lang)[0].name).not.toMatch(JA);
      // 在留資格の保存値は変えない
      expect(cases[0].currentStatus).toBe(seed[0].currentStatus);
      expect(localizeDemoCases(cases, "ja")).toEqual(seed);
    }
  });

  it("利用者が変えた値は残す", () => {
    expect(localizeDemoCases([{ ...seed[0], caseName: "自分の案件" }], "en")[0].caseName).toBe("自分の案件");
  });

  it("併記は表示だけで、日本語と表にない値は原文のまま", () => {
    expect(termText("ja", "留学")).toBe("留学");
    expect(termText("en", "留学")).toBe("留学（Student）");
    expect(termText("ko", "自由入力")).toBe("自由入力");
  });
});
