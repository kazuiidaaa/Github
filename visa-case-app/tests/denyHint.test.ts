import { describe, expect, it } from "vitest";
import { hintFor } from "../.claude/hooks/deny-hint.mjs";

describe("deny-hint", () => {
  it("拒否の対象には代わりの手順を返す", () => {
    expect(hintFor("Read", { file_path: "/x/visa-case-app/node_modules/next/dist/docs/a.md" })).toContain("Context7");
    expect(hintFor("Bash", { command: "cat package.json; ls node_modules | head -3" })).toContain("npm ls");
    expect(hintFor("Grep", { path: ".next" })).toContain("ビルド");
    expect(hintFor("Read", { file_path: "/x/.env.local" })).toContain("process.env");
  });

  it("対象外には何も返さない", () => {
    expect(hintFor("Bash", { command: "npm ls next && npx vitest run" })).toBeUndefined();
    expect(hintFor("Bash", { command: 'git commit -m "node_modules を読まない"' })).toBeUndefined();
    expect(hintFor("Read", { file_path: "/x/next.config.ts" })).toBeUndefined();
    expect(hintFor("Read", { file_path: "/x/.env.example" })).toBeUndefined();
  });
});
