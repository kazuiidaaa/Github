import { describe, expect, it } from "vitest";
import { EMPTY_FORM_DETAILS } from "@/lib/formDetails";
import { evaluate } from "@/lib/requirements/evaluate";
import { countryCodeOf } from "@/lib/requirements/nationalityRules";
import { ruleText } from "@/lib/i18n/ruleTexts";
import { EMPTY_APPLICANT, EMPTY_EMPLOYMENT, type CaseRecord } from "@/lib/types";

const run = (procedureType: string, status: string, nationality: string, plannedApplicationDate = "") =>
  evaluate({
    procedureType, currentStatus: status, targetStatus: status, applicant: { ...EMPTY_APPLICANT, nationality }, employment: { ...EMPTY_EMPLOYMENT },
    formDetails: { ...EMPTY_FORM_DETAILS }, requirementStates: {}, plannedApplicationDate,
  } as unknown as CaseRecord);
const tb = (...args: Parameters<typeof run>) => run(...args).items.find((i) => i.rule.id === "tb_non_onset_certificate");
const bilateral = (...args: Parameters<typeof run>) => run(...args).items.find((i) => i.rule.id === "ssw_bilateral");

describe("国籍の表記ゆれ", () => {
  it("日本語・英語・韓国語・公式名・形容詞形・3文字コードを同じ国にする", () => {
    for (const v of ["フィリピン", "ﾌｨﾘﾋﾟﾝ", "フィリピン共和国", "フィリピン国籍", "Philippines", " the philippines ", "Filipino", "PHL", "필리핀"]) expect(countryCodeOf(v), v).toBe("PH");
    for (const v of ["ベトナム", "ヴェトナム", "Viet Nam", "VIETNAM", "Vietnamese", "베트남"]) expect(countryCodeOf(v), v).toBe("VN");
    expect(countryCodeOf("ネパール")).toBe("NP");
    expect(countryCodeOf("Indonesia")).toBe("ID");
    expect(countryCodeOf("中国")).toBe("CN");
  });
  it("未入力・判別できない入力は undefined", () => {
    for (const v of ["", "  ", "Phillipines", "不明"]) expect(countryCodeOf(v), v).toBeUndefined();
  });
});

describe("結核非発病証明書（入国前結核スクリーニング）", () => {
  it("対象国籍の認定では要確認で出し、条件を注記に書く。出典も足す", () => {
    for (const n of ["フィリピン", "Nepal", "ベトナム"]) {
      const item = tb("coe", "技術・人文知識・国際業務", n);
      expect(item?.result, n).toBe("check");
      expect(item?.rule.note).toMatch(/国籍のため対象。対象国以外の国・地域に居住している人/);
    }
    expect(run("coe", "留学", "フィリピン").ruleSet?.sources.some((s) => s.url === "https://www.mhlw.go.jp/content/001469359.pdf")).toBe(true);
  });
  it("国籍が未入力・判別できないときは、黙って外さず要確認で出す", () => {
    for (const n of ["", "Phillipines"]) {
      const item = tb("coe", "技術・人文知識・国際業務", n);
      expect(item?.result, n).toBe("check");
      expect(item?.rule.note).toMatch(/^国籍を判別できないため要確認/);
    }
  });
  it("対象国以外（開始日未定の中国を含む）の国籍、認定以外の手続、特定技能・公用の認定には出さない", () => {
    expect(tb("coe", "技術・人文知識・国際業務", "Canada")).toBeUndefined();
    expect(tb("coe", "技術・人文知識・国際業務", "中国")).toBeUndefined();
    expect(tb("change", "技術・人文知識・国際業務", "フィリピン")).toBeUndefined();
    expect(tb("renewal", "技術・人文知識・国際業務", "")).toBeUndefined();
    expect(tb("coe", "特定技能（1号）", "フィリピン")).toBeUndefined();
    expect(run("coe", "公用", "").ruleSet?.id).toBe("koyo_coe");
    expect(tb("coe", "公用", "")).toBeUndefined();
  });
  it("インドネシアは2027-01-04より前の申請日なら出さず、未定なら条件つき、以後なら対象", () => {
    expect(tb("coe", "技術・人文知識・国際業務", "インドネシア", "2027-01-03")).toBeUndefined();
    expect(tb("coe", "技術・人文知識・国際業務", "インドネシア")?.rule.note).toMatch(/^インドネシア国籍は、申請日が2027年1月4日以降/);
    const after = tb("coe", "技術・人文知識・国際業務", "インドネシア", "2027-01-04");
    expect(after?.result).toBe("check");
    expect(after?.rule.note).toMatch(/^インドネシア国籍のため対象/);
  });
  it("名称・注記・出典に英語・韓国語の訳がある", () => {
    const ev = run("coe", "技術・人文知識・国際業務", "");
    const item = tb("coe", "技術・人文知識・国際業務", "");
    for (const lang of ["en", "ko"] as const) {
      for (const s of [item!.rule.name, item!.rule.note!, ...ev.ruleSet!.sources.slice(-2).map((x) => x.title)]) expect(ruleText(lang, s), s).not.toBe(s);
    }
  });
});

describe("特定技能の二国間取決の書類", () => {
  it("対象国籍なら必要、対象外の国籍なら外す、判別できなければ要確認のまま", () => {
    expect(bilateral("coe", "特定技能（1号）", "ベトナム")?.result).toBe("required");
    expect(bilateral("coe", "特定技能（1号）", "Cambodia")?.result).toBe("required");
    expect(bilateral("coe", "特定技能（1号）", "タイ")).toBeUndefined();
    expect(bilateral("coe", "特定技能（1号）", "")?.result).toBe("check");
    expect(bilateral("coe", "特定技能（1号）", "Phillipines")?.result).toBe("check");
  });
  it("タイは変更の1号だけ。号の指定がない変更では要確認のまま", () => {
    expect(bilateral("change", "特定技能（1号）", "タイ")?.result).toBe("required");
    expect(bilateral("change", "特定技能（2号）", "タイ")).toBeUndefined();
    expect(bilateral("change", "特定技能", "タイ")?.result).toBe("check");
    expect(bilateral("change", "特定技能", "ベトナム")?.result).toBe("required");
  });
});
