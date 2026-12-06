# 自動検査（CI）（Issue #177）

`.github/workflows/ci.yml` が、`main` 向けの PR と、`main` への push で、次を実行する。テスト（5）は別のジョブで同時に実行する。

1. `npm ci`
2. `npm run lint`
3. `npm run build`
4. `npx tsc --noEmit`（型定義は `next build` が生成するため、build の後）
5. `npm test`

## 判断
- Node は 22 系。`@types/node` が 22 系であり、手元の確認も 22 系のため。
- 依存関係は、`actions/setup-node` の `cache: npm` で保存する。
- 環境変数は設定しない（秘密情報を書かない）。未設定のままで、build とテストが通ることを確認済み。
- 権限は `contents: read` のみ。
- 最初は警告のみ（`continue-on-error: true`）。

## 必須化の手順（利用者の操作）
1. `main` で、このワークフローが全件成功していることを確認する。
2. `ci.yml` の `continue-on-error: true` の行（2か所）を削除する。
3. GitHub のリポジトリで、Settings → Rules（または Branches）→ `main` の保護規則を開く。
4. 「Require status checks to pass before merging」を有効にし、検査の一覧から「lint・型検査・ビルド」「テスト」を追加して保存する。

## 法令の版の確認

`.github/workflows/law-watch.yml` が、週 1 回と手動実行で、`scripts/law-watch.mjs` を実行する。e-Gov 法令API v2 の版が `scripts/law-versions.json` の控えと違うか、取得できないと、実行は失敗し、実行の概要に差分が出る。控えは、内容を確認した人が書き換える。

## 期待値の作り直し

規則を足したあとは `node scripts/refresh-fixtures.mjs` を実行する。`tests/fixtures/ruleSetResults.json` は変更のあった規則集合だけを取り込み、`docs/official/reconciliation/conditions-unasked.json` は作り直し、最後に通常の `vitest` と `tsc` を実行する。`--dry-run` を付けると、差分の一覧だけを出して、ファイルは元へ戻す。元のファイルは `os.tmpdir()` に控える。
