// settings.json の読み取り拒否に当たる操作へ、理由と代わりの手順を返す PreToolUse フック。
// 返すのは deny だけ(許可はしない)。当てはまらなければ何も出さず、通常の権限判定に任せる。
import { pathToFileURL } from "node:url";

const HINTS = [
  [
    "node_modules",
    "node_modules の読み取りは、このプロジェクトの設定で断っています。代わりに: ライブラリの仕様は Context7(版は package.json で確認)か公式文書(Next.js は https://nextjs.org/docs)。入っている版と有無は `npm ls <名前>`。型の確認は `npx tsc --noEmit`。",
  ],
  [".next", "`.next/`(ビルドの生成物)の読み取りは、このプロジェクトの設定で断っています。代わりに: 元のソースを読むか、`npm run build` の出力を確認してください。"],
  ["package-lock\\.json", "package-lock.json の読み取りは、このプロジェクトの設定で断っています。代わりに: 依存の版は package.json、実際に入っている版は `npm ls <名前>`。"],
  ["tsconfig\\.tsbuildinfo", "tsconfig.tsbuildinfo(型検査の生成物)の読み取りは、このプロジェクトの設定で断っています。代わりに: tsconfig.json を読むか、`npx tsc --noEmit` を実行してください。"],
  ["\\.env(?!\\.example)[\\w.]*", "`.env*` の読み取りは、このプロジェクトの設定で断っています(秘密の値を含みうる)。代わりに: 必要な変数名は、それを参照しているソース(process.env)を検索してください。値は尋ねないでください。"],
];

// Bash は、中身を読む・一覧するコマンドの引数にあるときだけ止める(文章中の言及や npm の実行は止めない)
const READER = "(?:^|[;&|(]\\s*)(?:ls|cat|head|tail|less|grep|rg|find|sed|awk|wc|tree)\\b[^;&|\\n]*?";

export function hintFor(toolName, input = {}) {
  for (const [name, hint] of HINTS) {
    const segment = `(?:^|[\\s/'"=])${name}(?=$|[\\s/'";&|)])`;
    const target = toolName === "Bash" ? input.command : (input.file_path ?? input.path);
    if (new RegExp(toolName === "Bash" ? READER + segment : segment).test(target ?? "")) return hint;
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  let raw = "";
  for await (const chunk of process.stdin) raw += chunk;
  const { tool_name, tool_input } = JSON.parse(raw);
  const reason = hintFor(tool_name, tool_input);
  if (reason) {
    console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: reason } }));
  }
}
