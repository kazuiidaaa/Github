import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import JSZip from "jszip";
import { describe, expect, it } from "vitest";
import checkPoints from "../lib/requirements/checkPoints.json";
import { RULE_SETS } from "../lib/requirements/rules";
import { tokuteiginouAllSectorRules } from "../lib/requirements/tokuteiginouRules";

const OFFICIAL = join(__dirname, "../docs/official");
const ISSUERS = join(__dirname, "../lib/requirements/issuers");

/** 空白・「・」「※」を除いて照合する */
const norm = (s: string) => s.replace(/[\s　・※]/g, "");

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );
}
const FILES = walk(OFFICIAL);
const byName = new Map(FILES.map((f) => [f.split("/").pop() as string, f]));

const hasPdftotext = (() => {
  try {
    execFileSync("pdftotext", ["-v"], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
})();

const cache = new Map<string, Promise<string | null>>();
/** 原本の本文（正規化済み）。読めない形式・pdftotext 無しの PDF は null */
function textOf(file: string): Promise<string | null> {
  let p = cache.get(file);
  if (!p) {
    p = (async () => {
      if (file.endsWith(".txt")) return norm(readFileSync(file, "utf8"));
      if (file.endsWith(".xlsx")) {
        const zip = await JSZip.loadAsync(readFileSync(file));
        const xml = await zip.file("xl/sharedStrings.xml")?.async("string");
        return xml ? norm([...xml.matchAll(/<t[^>]*>([^<]*)<\/t>/g)].map((m) => m[1]).join("")) : "";
      }
      if (file.endsWith(".pdf") && hasPdftotext) {
        return norm(execFileSync("pdftotext", [file, "-"], { encoding: "utf8", maxBuffer: 1 << 28 }));
      }
      return null;
    })();
    cache.set(file, p);
  }
  return p;
}

/** 引用が条文（e-Gov 由来）で、保存済みの原本に無いもの */
const LAW_QUOTE_KEYS = ["hsp_coe", "hsp_change", "hsp_change_2", "hsp_renewal"].map((r) => `${r}:hsp_jskip_materials`);

describe("checkPoints.json の引用", () => {
  const entries = Object.entries(checkPoints as Record<string, { where: string; quote: string; url?: string }[]>);

  it("例外の一覧は実在のキーだけ", () => {
    for (const k of LAW_QUOTE_KEYS) expect(Object.keys(checkPoints)).toContain(k);
  });

  it("各 quote が docs/official の原本に含まれる（条文の例外を除く）", async () => {
    const texts = (await Promise.all(FILES.filter((f) => /\.(txt|xlsx)$/.test(f)).map(textOf))) as string[];
    const missing: string[] = [];
    let pdfTexts: string[] | null = null;
    for (const [key, list] of entries) {
      if (LAW_QUOTE_KEYS.includes(key)) continue;
      for (const e of list) {
        const q = norm(e.quote);
        if (texts.some((t) => t.includes(q))) continue;
        if (hasPdftotext) {
          pdfTexts ??= (await Promise.all(FILES.filter((f) => f.endsWith(".pdf")).map(textOf))) as string[];
          if (pdfTexts.some((t) => t.includes(q))) continue;
        }
        missing.push(`${key}: ${e.quote}`);
      }
    }
    // pdftotext が無い環境では、PDF にだけある引用を検証できないため、その分は skip 相当（不一致の報告を出さない）
    if (!hasPdftotext) return;
    expect(missing).toEqual([]);
  }, 120_000);

  it("url は法務省か e-Gov（url の無い PDF 由来の引用は対象外）", () => {
    for (const [key, list] of entries)
      for (const e of list.filter((x) => x.url !== undefined))
        expect(e.url!.startsWith("https://www.moj.go.jp/") || e.url!.startsWith("https://laws.e-gov.go.jp/"), `${key}: ${e.url}`).toBe(true);
  });
});

const sectorIds = new Set(tokuteiginouAllSectorRules().map((r) => r.id));
const issuerFiles = existsSync(ISSUERS) ? readdirSync(ISSUERS).filter((f) => f.endsWith(".json")) : [];

describe.skipIf(issuerFiles.length === 0)("issuers/*.json", () => {
  for (const f of issuerFiles) {
    it(`${f}: キーが実在し、from が src の原本に含まれる`, async () => {
      const data = JSON.parse(readFileSync(join(ISSUERS, f), "utf8")) as Record<string, { from: string; src: string }>;
      const bad: string[] = [];
      for (const [key, { from, src }] of Object.entries(data)) {
        const [setId, docId] = key.split(":");
        // 特定技能の第3表の書類（ssw_t3_*）は分野ごとに組み立てられるため、分野の全規則と照らす
        const set = RULE_SETS.find((s) => s.id === setId);
        if (!set || !(set.rules.some((r) => r.id === docId) || sectorIds.has(docId))) bad.push(`キーが無い: ${key}`);
        const file = byName.get(src);
        if (!file) {
          bad.push(`原本が無い: ${key} (${src})`);
          continue;
        }
        const t = await textOf(file);
        if (t !== null && !t.includes(norm(from))) bad.push(`原本に無い: ${key}「${from}」`);
      }
      expect(bad).toEqual([]);
    });
  }
});
