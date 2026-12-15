# 公式資料(出入国在留管理庁)

在留期間更新許可申請・在留資格変更許可申請・在留資格認定証明書交付申請・在留資格取得許可申請(いずれも技術・人文知識・国際業務を中心とした在留資格)に関する、公式の様式・案内の写しです。

`renewal-application-form_930004095.xlsx`・`change-application-form_930004065.xlsx`・`coe-application-form_930004030.xlsx`・`acquisition-application-form_930004121.xlsx` の4様式(Excel)は、フェーズ11(`docs/phase11-excel-fill-decision.md`)の決定により、実行時のコードから参照する**差し込み元テンプレート**です(実装はIssue単位で順次行います)。アプリは、これらのファイルを読み込み、案件情報を対応するセルへ書き込んだものを、申請書類としてダウンロード提供します。実行時に読み込むのは、更新・変更・認定・取得の4様式(様式N)と、様式別ファイル(`renewal-application-form-{I,L,U}.xlsx`・`change-application-form-{I,L,U}.xlsx`・`coe-application-form-{I,L,U}_*.xlsx`、様式 M は経営・管理のページの `businessmanager-{coe,change,renewal}-application-form_*.xlsx`)です(`lib/documents/excelFill/{renewal,change,coe,acquisition}.ts`。高度専門職の号・行う活動から様式を選ぶ規則は `lib/hspForm.ts`。取得は様式が1つで、高度専門職でも切り替えません)。生成書類の「対象の公式様式」欄(様式名・ファイル識別番号・出典・確認日)は、差し込みに実際に使った様式を表示します(`lib/documents/officialForms.ts` の `officialFormFor`。様式の選択は差し込みと同じ `lib/hspForm.ts` の関数。変更・更新の I・L・U はファイル番号が未照合のため「未照合」と表示。Issue #419)。セル座標の特定方法は `docs/phase11-fill-engines.md`（更新編）、画面・API への統合と手続種別ごとの拡張点は `docs/phase11-official-form-ui.md` を参照してください。それ以外のPDF資料は、実行時のコードからは参照せず、対応表を点検するための参照用です。

| ファイル | 内容 | 取得元 |
|---|---|---|
| renewal-application-form_930004094.pdf | 在留期間更新許可申請書(別記第三十号の二様式) | https://www.moj.go.jp/isa/content/930004094.pdf |
| renewal-application-form_930004095.xlsx | 同(Excel・差し込み元テンプレート) | https://www.moj.go.jp/isa/content/930004095.xlsx |
| renewal-application-sample_001460062.pdf | 申請書の記載例 | https://www.moj.go.jp/isa/content/001460062.pdf |
| gijinkoku-renewal-checksheet_001367009.pdf | 提出書類チェックシート(更新) | https://www.moj.go.jp/isa/content/001367009.pdf |
| renewal-application-form-I.xlsx | 更新申請書 様式 I(教授。高度専門職1号イ・2号)。ユーザーが2026-10-07に提供。取得元の確認は未了 | 出典ページ: https://www.moj.go.jp/isa/applications/status/designatedactivities02_00004.html(ファイル番号は未照合) |
| renewal-application-form-L.xlsx | 更新申請書 様式 L(企業内転勤。高度専門職1号ロ・2号)。ユーザーが2026-10-07に提供。取得元の確認は未了 | 出典ページ: https://www.moj.go.jp/isa/applications/status/designatedactivities02_00004.html(ファイル番号は未照合) |
| renewal-application-form-U.xlsx | 更新申請書 様式 U(法律・会計、医療。高度専門職1号ロ・ハ・2号)。ユーザーが2026-10-07に提供。取得元の確認は未了 | 出典ページ: https://www.moj.go.jp/isa/applications/status/designatedactivities02_00004.html(ファイル番号は未照合) |
| change-application-form_930004065.xlsx | 在留資格変更許可申請書(別記第三十号様式・Excel・差し込み元テンプレート) | https://www.moj.go.jp/isa/content/930004065.xlsx |
| change-application-form-I.xlsx | 変更申請書 様式 I(教授。高度専門職1号イ・2号)。ユーザーが2026-10-07に提供。取得元の確認は未了 | 出典ページ: https://www.moj.go.jp/isa/applications/status/designatedactivities02_00004.html(ファイル番号は未照合) |
| change-application-form-L.xlsx | 変更申請書 様式 L(企業内転勤。高度専門職1号ロ・2号)。ユーザーが2026-10-07に提供。取得元の確認は未了 | 出典ページ: https://www.moj.go.jp/isa/applications/status/designatedactivities02_00004.html(ファイル番号は未照合) |
| change-application-form-U.xlsx | 変更申請書 様式 U(法律・会計、医療。高度専門職1号ロ・ハ・2号)。ユーザーが2026-10-07に提供。取得元の確認は未了 | 出典ページ: https://www.moj.go.jp/isa/applications/status/designatedactivities02_00004.html(ファイル番号は未照合) |
| coe-application-form_930004030.xlsx | 在留資格認定証明書交付申請書(別記第六号の三様式・Excel・差し込み元テンプレート) | https://www.moj.go.jp/isa/content/930004030.xlsx |
| coe-application-form-I_930004028.xlsx | 認定申請書 様式 I(教授。高度専門職1号イで教授の活動を行う場合)。第1表のみ差し込み元（`lib/documents/excelFill/coe.ts`） | https://www.moj.go.jp/isa/content/930004028.xlsx |
| coe-application-form-L_930004032.xlsx | 認定申請書 様式 L(企業内転勤。高度専門職1号ロ)。同上 | https://www.moj.go.jp/isa/content/930004032.xlsx |
| coe-application-form-U_930004059.xlsx | 認定申請書 様式 U(法律・会計、医療。高度専門職1号ロ・ハ)。同上。2026-12-06にブラウザで取得した版へ差し替え(医療の職種に歯科技工士・言語聴覚士を追加) | https://www.moj.go.jp/isa/content/930004059.xlsx |
| points-calculation-table_930001673.xlsx | 高度専門職のポイント計算表(令和5年4月1日以降の参考書式。シート:A 第1号イ・B 第1号ロ・C 第1号ハ・疎明資料(基本例)・中小企業者の参考表。第2号と共用)。公式のxlsを、Excelで.xlsxに保存し直したもの(Issue #186)。初版は出力時に見切れていた可能性があるため、保存し直した版へ差し替え済み。**差し込み元テンプレート**（`lib/documents/excelFill/hspPoint.ts`） | 出典ページ: https://www.moj.go.jp/isa/applications/status/designatedactivities02_00004.html(ファイル番号 930001673) |
| hsp-point-calculation-sheet_930001673.xls | 高度専門職ポイント計算表（令和5年4月1日以降の参考書式。1号イ・ロ・ハの各シートと疎明資料。第2号と共用）。**参照用**（実行時のコードからは読み込まない。`.xls`のため）。疎明資料の対応は `docs/hsp-point-evidence.md`（Issue #186） | https://www.moj.go.jp/isa/content/930001673.xls |
| acquisition-application-form_930004121.xlsx | 在留資格取得許可申請書(別記第三十六号様式・Excel・差し込み元テンプレート) | https://www.moj.go.jp/isa/content/930004121.xlsx |
| businessmanager-coe-application-form_001448690.xlsx | 認定申請書 様式 M(経営・管理。高度専門職1号ハと共用。令和7年10月16日以降の様式)。人が2026-10-18に提供。**差し込み元テンプレート**(経営・管理と高度専門職1号ハの認定。#397 R-13。照合は `reconciliation/keiei-kanri-2026-10-18.md` の12章) | 出典ページ: https://www.moj.go.jp/isa/applications/status/businessmanager.html 。ファイル: https://www.moj.go.jp/isa/content/001448690.xlsx (人がブラウザで確認(2026-10-19)) |
| businessmanager-change-application-form_001448692.xlsx | 変更申請書 様式 M(経営・管理。高度専門職1号ハ・2号と共用。令和7年10月16日以降の様式)。人が2026-10-18に提供。**差し込み元テンプレート**(経営・管理と高度専門職1号ハ・2号の変更。#397 R-13) | 出典ページ: https://www.moj.go.jp/isa/applications/status/businessmanager.html 。ファイル: https://www.moj.go.jp/isa/content/001448692.xlsx (人がブラウザで確認(2026-10-19)) |
| businessmanager-renewal-application-form_001448694.xlsx | 更新申請書 様式 M(経営・管理。高度専門職1号ハ・2号と共用。令和7年10月16日以降の様式)。人が2026-10-18に提供。**差し込み元テンプレート**(経営・管理と高度専門職1号ハの更新。#397 R-13) | 出典ページ: https://www.moj.go.jp/isa/applications/status/businessmanager.html 。ファイル: https://www.moj.go.jp/isa/content/001448694.xlsx (人がブラウザで確認(2026-10-19)) |

- 取得日:2026-10-02(更新の4資料)、2026-10-03(変更・認定・取得の3様式)
- 出典:出入国在留管理庁ホームページ(https://www.moj.go.jp/isa/applications/status/gijinkoku.html)
- 利用条件:入管庁のコンテンツは、権利表記がない限り公共データ利用規約(PDL1.0)が適用されます(https://www.moj.go.jp/isa/copyright/index2.html)。出典を記載し、編集・加工した場合はその旨を記載してください。国が作成したかのように公表・利用してはなりません。本アプリは、上記4様式のコピーのセルに案件情報を入力する加工を行います。加工後のファイルをダウンロードする画面に、出典および加工を行っている旨を表示してください。
- 取り扱い:事務所内での参照・差し込み処理用です。外部へ再配布する場合は、利用条件を再確認してください。
- 更新:様式は改正されることがあります。月次で入管庁の更新情報を確認し、版が変わった場合は、このフォルダの資料と対応表(`lib/documents/excelFill/` 配下の各モジュール)を更新してください。

- 経営・管理の申請書(認定・変更・更新。上の表の `businessmanager-*-application-form_*.xlsx`):取得日は2026-10-18。人が提供したもの(出典:https://www.moj.go.jp/isa/applications/status/businessmanager.html 。令和7年10月16日以降の様式)。旧様式 M(`coe-application-form-M_930004034.xlsx`・`change-application-form-M.xlsx`・`renewal-application-form-M.xlsx`)と、全シートの文字・セル位置・結合が同じで、違いは所属機関等作成用1の3(11)「内容」欄が入力できるセルになった点だけ(照合表 `reconciliation/keiei-kanri-2026-10-18.md` の12章。#397)。差し込み元テンプレートは、人の判断(2026-10-19)で、この新しい様式に差し替えた(12章の R-13)。旧様式 M の3ファイルは、どこからも参照されなくなったため削除した(Issue #419。必要なら git の履歴から取り出せる)。

- 認定申請書の様式の使い分け(高度専門職1号):イ=教授→I、研究→N/ロ=企業内転勤→L、技術・人文知識・国際業務→N、法律・会計または医療→U/ハ=経営・管理→M、法律・会計→U。上記以外の活動は、各在留資格の案内ページの様式を使います(Issue #181・#187)。取得日は2026-10-05です。

- 変更申請書の様式の使い分け(高度専門職):1号は認定と同じ対応(イ=教授→I、研究→N/ロ=企業内転勤→L、技術・人文知識・国際業務→N、法律・会計または医療→U/ハ=経営・管理→M、法律・会計→U)。2号は、1号と同じ活動なら1号と同じ様式、活動が変わる場合は変更後の在留資格の案内ページの様式を使います。出典:上記の入管庁ページ(2026-10-07確認。ページ内に最終更新日の記載なし)。
- 更新申請書の様式の使い分け(高度専門職1号):変更と同じ対応です(上記)。2号に更新はありません(在留期限が無期限のため)。出典:上記の入管庁ページ(2026-10-07確認)。

- 特定活動の案内ページの原文の控え(designatedactivities07/08/11_2026-10-18.txt)と、画面の必要書類との照合表(`reconciliation/tokutei-katsudo-2026-10-18.md`)。取得日は2026-10-18。人がブラウザでページの文字をコピーしたもの。3ページとも、提出書類のチェックシートのPDFは無い(Issue #333 手順B)。

- 研究の案内ページの原文の控え(`researcher_2026-10-18.txt`)と、チェックシート3点(`researcher-coe-checksheet-cat34_001460239.pdf`:認定・カテゴリー3・4のみ、`researcher-change-checksheet-cat34_001460240.pdf`:変更・カテゴリー3・4のみ、`researcher-renewal-checksheet_001460241.pdf`:更新・カテゴリー共通。いずれも令和8年4月15日以降。ほかに、認定・変更のカテゴリー共通 `researcher-coe-checksheet-common_001404129.pdf`・`researcher-change-checksheet-common_001367603.pdf`)、画面の必要書類との照合表(`reconciliation/kenkyu-2026-10-18.md`)。取得日は2026-10-18。ページは人がブラウザでコピーしたもの、PDFは人が提供したもの。出典:https://www.moj.go.jp/isa/applications/status/researcher.html 。研究のPDFは5つそろった(Issue #333 手順A)。
- 介護の案内ページの原文の控え(`nursingcare_2026-10-18.txt`)と、チェックシート3点(`nursingcare-coe-checksheet_001460243.pdf`:認定、`nursingcare-change-checksheet_001460244.pdf`:変更、`nursingcare-renewal-checksheet_001460245.pdf`:更新。いずれも令和8年4月15日以降)、画面の必要書類との照合表(`reconciliation/kaigo-2026-10-18.md`)。取得日は2026-10-18。ページは人がブラウザでコピーしたもの、PDFは人が提供したもの。出典:https://www.moj.go.jp/isa/applications/status/nursingcare.html (Issue #333 手順A)。

- 法律・会計業務の案内ページの原文の控え(`legalaccountingservices_2026-10-18.txt`)と、チェックシート3点(`legalaccountingservices-coe-checksheet_001404126.pdf`:認定、`legalaccountingservices-change-checksheet_001365777.pdf`:変更、`legalaccountingservices-renewal-checksheet_001365781.pdf`:更新)、画面の必要書類との照合表(`reconciliation/houmu-kaikei-2026-10-18.md`)。取得日は2026-10-18。ページは人がブラウザでコピーしたもの、PDFは人が提供したもの。出典:https://www.moj.go.jp/isa/applications/status/legalaccountingservices.html (Issue #333 手順A 法律・会計業務)。
- 教授・芸術・宗教・報道・教育の認定・変更・更新のチェックシート15点(教授:`professor-coe-checksheet_001404120.pdf`・`professor-change-checksheet_001368410.pdf`・`professor-renewal-checksheet_001368411.pdf`、芸術:`artist-coe-checksheet_001404121.pdf`・`artist-change-checksheet_001365828.pdf`・`artist-renewal-checksheet_001365832.pdf`、宗教:`religiousactivities-coe-checksheet_001404122.pdf`・`religiousactivities-change-checksheet_001365798.pdf`・`religiousactivities-renewal-checksheet_001365799.pdf`、報道:`journalist-coe-checksheet_001404123.pdf`・`journalist-change-checksheet_001365757.pdf`・`journalist-renewal-checksheet_001365760.pdf`、教育:`instructor-coe-checksheet_001404130.pdf`・`instructor-change-checksheet_001367667.pdf`・`instructor-renewal-checksheet_001367669.pdf`)と、画面の必要書類との照合表(`reconciliation/coe-change-renewal-five-statuses-2026-10-24.md`)。取得日は2026-10-24。PDFは人が提供したもの(掲載版との一致は未確認)。出典:https://www.moj.go.jp/isa/applications/status/ の各ページ(professor.html・artist.html・religiousactivities.html・journalist.html・instructor.html)(Issue #420)。
- 医療の案内ページの原文の控え(`medicalservices_2026-10-18.txt`)と、チェックシート3点(`medicalservices-coe-checksheet_001404128.pdf`:認定、`medicalservices-change-checksheet_001365695.pdf`:変更、`medicalservices-renewal-checksheet_001365702.pdf`:更新)、画面の必要書類との照合表(`reconciliation/iryo-2026-10-18.md`)。取得日は2026-10-18。ページは人がブラウザでコピーしたもの、PDFは人が提供したもの。出典:https://www.moj.go.jp/isa/applications/status/medicalservices.html (Issue #333 手順A 医療)。

- 技能の案内ページの原文の控え(調理師:`skilledlabor-cook_2026-10-18.txt`、調理師以外:`skilledlabor-other_2026-10-18.txt`)と、変更のチェックシート4点(`skilledlabor-cook-change-checksheet-cat34_001460250.pdf`:調理師・カテゴリー3・4のみ、`skilledlabor-other-change-checksheet-cat34_001460256.pdf`:調理師以外・カテゴリー3・4のみ、`skilledlabor-change-checksheet-common_001395552.pdf`・`skilledlabor-change-checksheet-common_001395558.pdf`:カテゴリー共通。この2つは内容(バイト)が同一で、調理師向け・調理師以外向けのどちらかは不明)、画面の必要書類との照合表(`reconciliation/gino-change-2026-10-18.md`)。取得日は2026-10-18。ページは人がブラウザでコピーしたもの、PDFは人が提供したもの。出典:https://www.moj.go.jp/isa/applications/status/skilledlabor01.html ・ skilledlabor02.html (Issue #333 手順A 技能・変更)。認定(カテゴリー3・4)と更新は照合済みで、今回は見ていない。

- 経営・管理の案内ページの原文の控え(`businessmanager_2026-10-18.txt`)と、チェックシート5点(認定:`businessmanager-coe-checksheet-common_001448296.pdf`(カテゴリー共通)・`businessmanager-coe-checksheet-cat34_001448297.pdf`(カテゴリー3・4のみ)、変更:`businessmanager-change-checksheet-common_001448304.pdf`・`businessmanager-change-checksheet-cat34_001460234.pdf`、更新:`businessmanager-renewal-checksheet_001460235.pdf`)と、画面の必要書類との照合表(`reconciliation/keiei-kanri-2026-10-18.md`)。取得日は2026-10-18。案内ページは人がブラウザでコピーしたもの、PDFは人が提供したもの。出典:https://www.moj.go.jp/isa/applications/status/businessmanager.html (Issue #333 手順C 経営・管理)。取得は対象外。コードは変更していない(食い違いは判断待ち)。

- 技術・人文知識・国際業務の案内ページの原文の控え(`gijinkoku_2026-10-18.txt`。取得の項を含む(#396で追記))と、チェックシート4点(認定:`gijinkoku-coe-checksheet-common_001404131.pdf`(カテゴリー共通)・`gijinkoku-coe-checksheet-cat34_001437254.pdf`(カテゴリー3・4のみ)、変更:`gijinkoku-change-checksheet-common_001367001.pdf`・`gijinkoku-change-checksheet-cat34_001437255.pdf`)を追加。更新は既存の `gijinkoku-renewal-checksheet_001367009.pdf`(バイト一致を確認)。画面の必要書類との照合表は `reconciliation/gijinkoku-2026-10-18.md`。取得日は2026-10-18。案内ページは人がブラウザでコピーしたもの、PDFは人が提供したもの。出典:https://www.moj.go.jp/isa/applications/status/gijinkoku.html (Issue #333 手順E 技術・人文知識・国際業務)。取得は対象外。コードは変更していない(食い違いは判断待ち)。

- 企業内転勤の案内ページの原文の控え(`intracompanytransferee_2026-10-18.txt`。取得の項は省略)と、チェックシート5点(認定:`intracompanytransferee-coe-checksheet-common_001404133.pdf`(カテゴリー共通)・`intracompanytransferee-coe-checksheet-cat34_001366542.pdf`(カテゴリー3・4のみ)、変更:`intracompanytransferee-change-checksheet-common_001366563.pdf`・`intracompanytransferee-change-checksheet-cat34_001366564.pdf`、更新:`intracompanytransferee-renewal-checksheet_001366562.pdf`)、提出書類の変更の案内(`intracompanytransferee-change-notice-202604_001457117.pdf`。令和8年4月1日運用開始。赤字が変更点)を追加。画面の必要書類との照合表は `reconciliation/kigyonai-2026-10-18.md`。取得日は2026-10-18。案内ページは人がブラウザでコピーしたもの、PDFは人が提供したもの(5点のチェックシートの番号が、案内ページのリンク先と同じことは、人が確認済み)。出典:https://www.moj.go.jp/isa/applications/status/intracompanytransfee.html (Issue #333 企業内転勤。URLの綴りは `transfee` が正しい（人がブラウザで確認。照合表のE-4)。取得は対象外。コードは変更していない。

- 取得許可申請の案内ページ2本の原文の控え(`acquisition_2026-10-18.txt`:入管庁「在留資格取得許可申請」の手続案内。提出書類は各在留資格のページに委ねる。PDFなし。URL: https://www.moj.go.jp/isa/applications/procedures/16-10.html (人が提示)。`highlyskilledprofessional_2026-10-18.txt`:高度専門職のページ。節「在留資格取得許可申請(高度専門職１号)」が対象。出典:https://www.moj.go.jp/isa/applications/status/designatedactivities02_00004.html 。チェックシート類のPDFは保存していない)と、画面の必要書類との照合表(`reconciliation/acquisition-2026-10-18.md`)。取得日は2026-10-18。ページは人がブラウザでコピーしたもの。取得許可申請書(`acquisition-application-form_930004121.xlsx`)は上の表のとおり保存済み。事由別ページ(手続案内)のURLは `https://www.moj.go.jp/isa/applications/procedures/16-10.html`(人が提示)。食い違い R-1〜R-9 は、人が「原文に合わせる」と判断し、#374 の最後の PR で `rules.ts` の `HSP_ACQUISITION` に反映した(Issue #374 項目1)。
- 技術・人文知識・国際業務と家族滞在の案内ページの原文の控え(`gijinkoku_2026-10-18.txt`:取得の節を含む、`kazokutaizai_2026-10-18.txt`)と、取得の画面の必要書類との照合表(`reconciliation/acquisition-gijinkoku-kazokutaizai-2026-10-18.md`)。取得日は2026-10-18。人がブラウザでページの文字をコピーしたもの。URL: https://www.moj.go.jp/isa/applications/status/gijinkoku.html 、https://www.moj.go.jp/isa/applications/status/dependent.html (人が2026-10-18に提示)。家族滞在の取得のチェックシート(PDF)は、人がPDFの文字を転記した `checksheets/kazokutaizai_acquisition_checksheet_2026-10-18.txt` で保存(PDFの原本は人の端末にあり、リポジトリには置いていない。取得日2026-10-18)。照合は同じ照合表に追記。
- 在留資格の案内ページの原文の控え(取得許可の照合の準備。未照合。#396の続き): `kogyo_`(興行)、`bunkakatsudo_`(文化活動)、`koyo_`(公用)、`geijutsu_`(芸術)、`shukyo_`(宗教)、`tokuteikatsudo_`(特定活動)、`tanki-taizai_`(短期滞在)の各 `2026-10-18.txt`。人がコピーした文字で、URLは未提示(判明したらファイル先頭に追記する)。興行・文化活動・特定活動のページには取得許可申請の項が無く、提出書類は別ページに委ねている。公用・芸術・宗教・短期滞在は取得の項がある。教授・教育・留学・技能実習・特定技能・日本人の配偶者等・永住許可・定住者のページは、この時点では保存していなかった（のちに `*_2026-10-24.txt` として保存）。
- 永住者の配偶者等の認定・変更・更新のチェックシート3点(認定 `eijushahaigusha-coe-checksheet_001426553.pdf`・変更 `eijushahaigusha-change-checksheet_001426554.pdf`・更新 `eijushahaigusha-renewal-checksheet_001426555.pdf`。配偶者用と子用の別はなく、各1枚。取得用は既存の `eijushahaigusha-acquisition-checksheet_001426557.pdf`)と、画面の必要書類との照合表(`reconciliation/coe-change-renewal-eijushahaigusha-2026-10-24.md`)。取得日は2026-10-24。PDFは人が提供したもの。元のファイル名は `<番号>.pdf`。出典:https://www.moj.go.jp/isa/applications/status/spouseorchildofpermanentresident.html (ページへの掲載番号との照合は未了。Issue #420)。
- 日本人の配偶者等の認定・変更・更新のチェックシート6点(配偶者〔夫又は妻〕用:認定 `nihonjinhaigusha-coe-checksheet-spouse_001426538.pdf`・変更 `nihonjinhaigusha-change-checksheet-spouse_001426540.pdf`・更新 `nihonjinhaigusha-renewal-checksheet-spouse_001426542.pdf`、実子・特別養子用:認定 `nihonjinhaigusha-coe-checksheet-child_001426545.pdf`・変更 `nihonjinhaigusha-change-checksheet-child_001426547.pdf`・更新 `nihonjinhaigusha-renewal-checksheet-child_001426549.pdf`。取得用は既存の `nihonjinhaigusha-{spouse|child}-acquisition-checksheet_*.pdf`)と、画面の必要書類との照合表(`reconciliation/coe-change-renewal-nihonjinhaigusha-2026-10-24.md`)。取得日は2026-10-24。PDFは人が提供したもの。元のファイル名は `<番号>.pdf`。出典:https://www.moj.go.jp/isa/applications/status/spouseorchildofjapanese.html (ページへの掲載番号との照合は未了。Issue #420)。
- 留学の認定・変更・更新・取得の提出書類一覧表(チェックシート。入学先の種類ごと)と補助資料、申請書。取得日は2026-10-24。人がページから取得したPDFで、規則集合 `RYUGAKU_COE`・`RYUGAKU_CHANGE`・`RYUGAKU_RENEWAL` を実装し、取得(`RYUGAKU_ACQUISITION`)を直した(表のデータは `lib/requirements/ryugakuSheets.ts`)。照合表は `reconciliation/ryugaku-procedures-2026-10-24.md`(入学先の種類×手続のマトリクス、ページ本文の事実、書類ごとの照合、取得の既存規則との食い違い)。既存の案内ページの控えは `ryugaku_2026-10-24.txt`。PDFのURLは番号がなく、取得できていない(出典に「未確認」と記した)。入管庁のページは、認定・変更・更新・取得のすべてで、入学先の種類9区分(大学等〔クラスⅠ又はⅡ・通知なし〕、専修学校・各種学校〔クラスⅠ・Ⅱ・通知なし〕、告示・認定日本語教育機関〔クラスⅠ・Ⅱ・通知なし〕、高等学校・中学校・小学校)の一覧表を掲載しているが、**手元の資料は、9区分×3手続(変更と取得は同じ「変更・取得用」の1枚)の27枚がそろっている**(2026-10-24。資料が無い組み合わせができた場合は「掲載なし」ではなく「未入手」とし、画面は「一覧表は未取得」の要確認の1行を出す。この仕組みは残してある)。
  - 手元にある一覧表: 認定・変更・取得・更新のすべてで、入学先の種類9区分(大学等〔クラスⅠ又はⅡ・通知なし〕、専修学校等〔クラスⅠ・Ⅱ・通知なし〕、日本語教育機関〔クラスⅠ・Ⅱ・通知なし〕、高等学校等)。見出しの「＜認定用＞」「＜変更･取得用＞」「＜更新用＞」と1番の書類名(申請書の名称)で判別した。
  - 認定用(9点): `ryugaku-coe-checksheet-univ-approved-class1or2.pdf`・`ryugaku-coe-checksheet-nonapproved-school-other.pdf`(適正校の通知を受けていない大学等。名前の「school-other」は大学等のこと)・`ryugaku-coe-checksheet-vocational-approved-class1.pdf`・`...-vocational-approved-class2.pdf`・`...-vocational-nonapproved.pdf`・`...-japanese-school-class1.pdf`・`...-japanese-school-class2.pdf`・`...-japanese-school-nonapproved.pdf`・`...-highschool-below.pdf`。
  - 変更・取得用(9点): `ryugaku-change-acquisition-checksheet-univ-class1or2.pdf`・`...-univ-nonapproved.pdf`・`...-vocational-approved-class1.pdf`・`...-vocational-approved-class2.pdf`・`...-vocational-nonapproved.pdf`・`...-japanese-school-nonapproved.pdf`・`...-japanese-school-class1.pdf`・`...-japanese-school-class2.pdf`・`...-highschool-below.pdf`。
  - 更新用(9点): `ryugaku-renewal-checksheet-univ-class1or2.pdf`・`...-univ-nonapproved.pdf`・`...-vocational-approved-class1.pdf`・`...-vocational-approved-class2.pdf`・`...-vocational-nonapproved.pdf`・`...-japanese-school-nonapproved.pdf`・`...-japanese-school-class1.pdf`・`...-japanese-school-class2.pdf`・`...-highschool-below.pdf`。
  - 補助資料: `ryugaku-scholarship-certificates-list.pdf`(奨学金の給付に関する証明書一覧)、`ryugaku-application-notes.pdf`(申請に当たっての留意事項)、`ryugaku-careful-screening-countries.pdf`(別表。慎重審査対象国)、`ryugaku-expense-payment-form.pdf`(経費支弁書。参考様式)、`ryugaku-living-cost-declaration.pdf`(滞在費支弁に関する申告書。参考様式)。これらは規則集合にせず、一覧表の行が参照する書類として保存のみ。
  - 申請書(PDF): `ryugaku-coe-application-form.pdf`・`ryugaku-coe-application-form-copy.pdf`(認定。別記第六号の三様式。2点は同じ様式の控え)、`ryugaku-change-application-form.pdf`(変更。別記第三十号様式)、`ryugaku-renewal-application-form.pdf`(更新。別記第三十号の二様式)、`ryugaku-renewal-application-form-example.pdf`(更新の記載例)、`ryugaku-acquisition-application-form.pdf`(取得。別記第三十六号様式)。
- 永住許可申請の案内ページ7本の原文の控え(`eijuu-overview_`・`eijuu1_`・`eijuu2-3_`・`eijuu4-1a_`・`eijuu4-1i-2a-2i_`・`eijuu4-5-index_`・`eijuu5_` の各 `2026-10-24.txt`)と、提出書類一覧表4点(`eijuu-checklist-nihonjinhaigusha_001422063.xlsx`:日本人の配偶者、`eijuu-checklist-nihonjin-child_001422064.xlsx`:日本人の実子・特別養子、`eijuu-checklist-eijushahaigusha_001422065.xlsx`:永住者・特別永住者の配偶者、`eijuu-checklist-eijusha-child_001422066.xlsx`:永住者・特別永住者の実子)、セルフチェックシート(`eijuu-selfcheck-nihonjin-eijusha-haigusha_001428358.xlsx`)、画面の必要書類との照合表(`reconciliation/eijuu-2026-10-24.md`)。取得日は2026-10-24。ページは人がブラウザでコピーしたもの(URL未提示)、xlsxは人が提供したもの。規則集合は、一覧表がある日本人の配偶者等・永住者の配偶者等の2つだけ(手続種別「永住許可申請」。Issue #420)。定住者・就労資格・高度人材・特別高度人材は資料なしで未対応(照合表の4章)。
- 永住許可申請の提出書類一覧表9点(`eijuu-checklist-teijusha_`・`work_`・`kazokutaizai_`・`koudo80_`・`point80_`・`koudo70_`・`point70_`・`jskip-confirmed_`・`jskip-unconfirmed_`。定住者・就労資格・家族滞在・高度専門職・特別高度人材)と照合表(`reconciliation/eijuu-other-2026-12-05.md`)。取得日は2026-12-05。入管庁のサイトから取得。上の2026-10-24の「資料なしで未対応」の区分に対応する。
- 文化活動の案内ページの原文の控え(`bunkakatsudo1_2026-12-05.txt`・`bunkakatsudo2_2026-12-05.txt`。認定・変更・更新)と照合表(`reconciliation/bunkakatsudo-2026-12-05.md`)。

## 出典の kind と comparedAt、画面の日付(Issue #374 項目2)
- `lib/requirements/rules.ts` の出典(`RuleSource`)に、`kind`(`page`=案内ページ、`pdf`=PDF、`form`=申請書様式。URLの拡張子に合わせる)と、`comparedAt`(その出典の原文と突き合わせた日 `YYYY-MM-DD`)を設けた。照合表(`reconciliation/*.md`)がある資格の出典に入れてあり、`comparedAt` は照合した出典にだけ入れる(日付は照合表と `reconciliation/README.md` の1章の表から写す。推測しない)。
- 画面の見出し「規則の確認日」は、`comparedAt` の最新日を優先し、なければ従来の `checkedAt` を表示する。`checkedAt` は変えない(意味は「規則を最後に見直した日」)。`kind` は画面に出さない。
- 原文(このフォルダのページの控え・PDF)を新たに照合したら、その出典の `comparedAt` を更新する。方針の詳細は `reconciliation/README.md` の2-2章。

## 特定技能の提出書類一覧（取得日 2026-12-05）

出入国在留管理庁の「提出書類一覧・確認表」（第1表=申請人、第2表=所属機関、第3表=分野）の写しです。2026-12-05 に取得しました。ファイル名の末尾の番号が掲載番号です。実行時のコードからは読み込みません。照合表は `reconciliation/tokuteiginou-2026-12-05.md`。

| ファイル | 内容 | 取得元 |
|---|---|---|
| tokuteiginou1-coe-table1_001472567.xlsx | 特定技能1号・認定・第1表 | https://www.moj.go.jp/isa/content/001472567.xlsx |
| tokuteiginou2-coe-table1_001468670.xlsx | 特定技能2号・認定・第1表 | https://www.moj.go.jp/isa/content/001468670.xlsx |
| tokuteiginou1-change-table1_001472570.xlsx | 特定技能1号・変更・第1表 | https://www.moj.go.jp/isa/content/001472570.xlsx |
| tokuteiginou2-change-table1_001468671.xlsx | 特定技能2号・変更・第1表 | https://www.moj.go.jp/isa/content/001468671.xlsx |
| tokuteiginou1-renewal-table1_001472573.xlsx | 特定技能1号・更新・第1表 | https://www.moj.go.jp/isa/content/001472573.xlsx |
| tokuteiginou2-renewal-table1_001468674.xlsx | 特定技能2号・更新・第1表 | https://www.moj.go.jp/isa/content/001468674.xlsx |
| tokuteiginou1-coe-table2-1_001446501.xlsx | 特定技能1号・認定・第2表（1番目） | https://www.moj.go.jp/isa/content/001446501.xlsx |
| tokuteiginou1-coe-table2-2_001468651.xlsx | 特定技能1号・認定・第2表（2番目） | https://www.moj.go.jp/isa/content/001468651.xlsx |
| tokuteiginou1-coe-table2-3_001468652.xlsx | 特定技能1号・認定・第2表（3番目） | https://www.moj.go.jp/isa/content/001468652.xlsx |
| tokuteiginou2-coe-table2-1_001446502.xlsx | 特定技能2号・認定・第2表（1番目） | https://www.moj.go.jp/isa/content/001446502.xlsx |
| tokuteiginou2-coe-table2-2_001459982.xlsx | 特定技能2号・認定・第2表（2番目） | https://www.moj.go.jp/isa/content/001459982.xlsx |
| tokuteiginou2-coe-table2-3_001459983.xlsx | 特定技能2号・認定・第2表（3番目） | https://www.moj.go.jp/isa/content/001459983.xlsx |
| tokuteiginou1-change-table2-1_001446575.xlsx | 特定技能1号・変更・第2表（1番目） | https://www.moj.go.jp/isa/content/001446575.xlsx |
| tokuteiginou1-change-table2-2_001468653.xlsx | 特定技能1号・変更・第2表（2番目） | https://www.moj.go.jp/isa/content/001468653.xlsx |
| tokuteiginou1-change-table2-3_001468654.xlsx | 特定技能1号・変更・第2表（3番目） | https://www.moj.go.jp/isa/content/001468654.xlsx |
| tokuteiginou2-change-table2-1_001446576.xlsx | 特定技能2号・変更・第2表（1番目） | https://www.moj.go.jp/isa/content/001446576.xlsx |
| tokuteiginou2-change-table2-2_001459984.xlsx | 特定技能2号・変更・第2表（2番目） | https://www.moj.go.jp/isa/content/001459984.xlsx |
| tokuteiginou2-change-table2-3_001459985.xlsx | 特定技能2号・変更・第2表（3番目） | https://www.moj.go.jp/isa/content/001459985.xlsx |
| tokuteiginou1-coe-table3-1_001446507.xlsx | 特定技能1号・認定・第3表（1番目） | https://www.moj.go.jp/isa/content/001446507.xlsx |
| tokuteiginou1-coe-table3-2_001446508.xlsx | 特定技能1号・認定・第3表（2番目） | https://www.moj.go.jp/isa/content/001446508.xlsx |
| tokuteiginou1-coe-table3-3_001471185.xlsx | 特定技能1号・認定・第3表（3番目） | https://www.moj.go.jp/isa/content/001471185.xlsx |
| tokuteiginou1-coe-table3-4_001471186.xlsx | 特定技能1号・認定・第3表（4番目） | https://www.moj.go.jp/isa/content/001471186.xlsx |
| tokuteiginou1-coe-table3-5_001471187.xlsx | 特定技能1号・認定・第3表（5番目） | https://www.moj.go.jp/isa/content/001471187.xlsx |
| tokuteiginou1-coe-table3-6_001471188.xlsx | 特定技能1号・認定・第3表（6番目） | https://www.moj.go.jp/isa/content/001471188.xlsx |
| tokuteiginou1-coe-table3-7_001471189.xlsx | 特定技能1号・認定・第3表（7番目） | https://www.moj.go.jp/isa/content/001471189.xlsx |
| tokuteiginou1-coe-table3-8_001472569.xlsx | 特定技能1号・認定・第3表（8番目） | https://www.moj.go.jp/isa/content/001472569.xlsx |
| tokuteiginou1-coe-table3-9_001471191.xlsx | 特定技能1号・認定・第3表（9番目） | https://www.moj.go.jp/isa/content/001471191.xlsx |
| tokuteiginou1-coe-table3-10_001472576.xlsx | 特定技能1号・認定・第3表（10番目） | https://www.moj.go.jp/isa/content/001472576.xlsx |
| tokuteiginou1-coe-table3-11_001471193.xlsx | 特定技能1号・認定・第3表（11番目） | https://www.moj.go.jp/isa/content/001471193.xlsx |
| tokuteiginou1-coe-table3-12_001471194.xlsx | 特定技能1号・認定・第3表（12番目） | https://www.moj.go.jp/isa/content/001471194.xlsx |
| tokuteiginou1-coe-table3-13_001471195.xlsx | 特定技能1号・認定・第3表（13番目） | https://www.moj.go.jp/isa/content/001471195.xlsx |
| tokuteiginou1-coe-table3-14_001471196.xlsx | 特定技能1号・認定・第3表（14番目） | https://www.moj.go.jp/isa/content/001471196.xlsx |
| tokuteiginou1-coe-table3-15_001471197.xlsx | 特定技能1号・認定・第3表（15番目） | https://www.moj.go.jp/isa/content/001471197.xlsx |
| tokuteiginou1-coe-table3-16_001471198.xlsx | 特定技能1号・認定・第3表（16番目） | https://www.moj.go.jp/isa/content/001471198.xlsx |
| tokuteiginou1-coe-table3-17_001471199.xlsx | 特定技能1号・認定・第3表（17番目） | https://www.moj.go.jp/isa/content/001471199.xlsx |
| tokuteiginou1-coe-table3-18_001471200.xlsx | 特定技能1号・認定・第3表（18番目） | https://www.moj.go.jp/isa/content/001471200.xlsx |
| tokuteiginou2-coe-table3-1_001446524.xlsx | 特定技能2号・認定・第3表（1番目） | https://www.moj.go.jp/isa/content/001446524.xlsx |
| tokuteiginou2-coe-table3-2_001468662.xlsx | 特定技能2号・認定・第3表（2番目） | https://www.moj.go.jp/isa/content/001468662.xlsx |
| tokuteiginou2-coe-table3-3_001446526.xlsx | 特定技能2号・認定・第3表（3番目） | https://www.moj.go.jp/isa/content/001446526.xlsx |
| tokuteiginou2-coe-table3-4_001446527.xlsx | 特定技能2号・認定・第3表（4番目） | https://www.moj.go.jp/isa/content/001446527.xlsx |
| tokuteiginou2-coe-table3-5_001446528.xlsx | 特定技能2号・認定・第3表（5番目） | https://www.moj.go.jp/isa/content/001446528.xlsx |
| tokuteiginou2-coe-table3-6_001468663.xlsx | 特定技能2号・認定・第3表（6番目） | https://www.moj.go.jp/isa/content/001468663.xlsx |
| tokuteiginou2-coe-table3-7_001446530.xlsx | 特定技能2号・認定・第3表（7番目） | https://www.moj.go.jp/isa/content/001446530.xlsx |
| tokuteiginou2-coe-table3-8_001468664.xlsx | 特定技能2号・認定・第3表（8番目） | https://www.moj.go.jp/isa/content/001468664.xlsx |
| tokuteiginou2-coe-table3-9_001459993.xlsx | 特定技能2号・認定・第3表（9番目） | https://www.moj.go.jp/isa/content/001459993.xlsx |
| tokuteiginou2-coe-table3-10_001446533.xlsx | 特定技能2号・認定・第3表（10番目） | https://www.moj.go.jp/isa/content/001446533.xlsx |
| tokuteiginou2-coe-table3-11_001468665.xlsx | 特定技能2号・認定・第3表（11番目） | https://www.moj.go.jp/isa/content/001468665.xlsx |
| tokuteiginou1-change-table3-1_001446581.xlsx | 特定技能1号・変更・第3表（1番目） | https://www.moj.go.jp/isa/content/001446581.xlsx |
| tokuteiginou1-change-table3-2_001446582.xlsx | 特定技能1号・変更・第3表（2番目） | https://www.moj.go.jp/isa/content/001446582.xlsx |
| tokuteiginou1-change-table3-3_001471201.xlsx | 特定技能1号・変更・第3表（3番目） | https://www.moj.go.jp/isa/content/001471201.xlsx |
| tokuteiginou1-change-table3-4_001471202.xlsx | 特定技能1号・変更・第3表（4番目） | https://www.moj.go.jp/isa/content/001471202.xlsx |
| tokuteiginou1-change-table3-5_001471203.xlsx | 特定技能1号・変更・第3表（5番目） | https://www.moj.go.jp/isa/content/001471203.xlsx |
| tokuteiginou1-change-table3-6_001471204.xlsx | 特定技能1号・変更・第3表（6番目） | https://www.moj.go.jp/isa/content/001471204.xlsx |
| tokuteiginou1-change-table3-7_001471205.xlsx | 特定技能1号・変更・第3表（7番目） | https://www.moj.go.jp/isa/content/001471205.xlsx |
| tokuteiginou1-change-table3-8_001472571.xlsx | 特定技能1号・変更・第3表（8番目） | https://www.moj.go.jp/isa/content/001472571.xlsx |
| tokuteiginou1-change-table3-9_001471207.xlsx | 特定技能1号・変更・第3表（9番目） | https://www.moj.go.jp/isa/content/001471207.xlsx |
| tokuteiginou1-change-table3-10_001472575.xlsx | 特定技能1号・変更・第3表（10番目） | https://www.moj.go.jp/isa/content/001472575.xlsx |
| tokuteiginou1-change-table3-11_001471209.xlsx | 特定技能1号・変更・第3表（11番目） | https://www.moj.go.jp/isa/content/001471209.xlsx |
| tokuteiginou1-change-table3-12_001471211.xlsx | 特定技能1号・変更・第3表（12番目） | https://www.moj.go.jp/isa/content/001471211.xlsx |
| tokuteiginou1-change-table3-13_001471212.xlsx | 特定技能1号・変更・第3表（13番目） | https://www.moj.go.jp/isa/content/001471212.xlsx |
| tokuteiginou1-change-table3-14_001471213.xlsx | 特定技能1号・変更・第3表（14番目） | https://www.moj.go.jp/isa/content/001471213.xlsx |
| tokuteiginou1-change-table3-15_001471214.xlsx | 特定技能1号・変更・第3表（15番目） | https://www.moj.go.jp/isa/content/001471214.xlsx |
| tokuteiginou1-change-table3-16_001471215.xlsx | 特定技能1号・変更・第3表（16番目） | https://www.moj.go.jp/isa/content/001471215.xlsx |
| tokuteiginou1-change-table3-17_001471216.xlsx | 特定技能1号・変更・第3表（17番目） | https://www.moj.go.jp/isa/content/001471216.xlsx |
| tokuteiginou1-change-table3-18_001471217.xlsx | 特定技能1号・変更・第3表（18番目） | https://www.moj.go.jp/isa/content/001471217.xlsx |
| tokuteiginou2-change-table3-1_001446597.xlsx | 特定技能2号・変更・第3表（1番目） | https://www.moj.go.jp/isa/content/001446597.xlsx |
| tokuteiginou2-change-table3-2_001468666.xlsx | 特定技能2号・変更・第3表（2番目） | https://www.moj.go.jp/isa/content/001468666.xlsx |
| tokuteiginou2-change-table3-3_001446599.xlsx | 特定技能2号・変更・第3表（3番目） | https://www.moj.go.jp/isa/content/001446599.xlsx |
| tokuteiginou2-change-table3-4_001446600.xlsx | 特定技能2号・変更・第3表（4番目） | https://www.moj.go.jp/isa/content/001446600.xlsx |
| tokuteiginou2-change-table3-5_001446601.xlsx | 特定技能2号・変更・第3表（5番目） | https://www.moj.go.jp/isa/content/001446601.xlsx |
| tokuteiginou2-change-table3-6_001468667.xlsx | 特定技能2号・変更・第3表（6番目） | https://www.moj.go.jp/isa/content/001468667.xlsx |
| tokuteiginou2-change-table3-7_001446603.xlsx | 特定技能2号・変更・第3表（7番目） | https://www.moj.go.jp/isa/content/001446603.xlsx |
| tokuteiginou2-change-table3-8_001468668.xlsx | 特定技能2号・変更・第3表（8番目） | https://www.moj.go.jp/isa/content/001468668.xlsx |
| tokuteiginou2-change-table3-9_001459991.xlsx | 特定技能2号・変更・第3表（9番目） | https://www.moj.go.jp/isa/content/001459991.xlsx |
| tokuteiginou2-change-table3-10_001446606.xlsx | 特定技能2号・変更・第3表（10番目） | https://www.moj.go.jp/isa/content/001446606.xlsx |
| tokuteiginou2-change-table3-11_001468669.xlsx | 特定技能2号・変更・第3表（11番目） | https://www.moj.go.jp/isa/content/001468669.xlsx |
| tokuteiginou1-renewal-table3-1_001472574.xlsx | 特定技能1号・更新・第3表（1番目） | https://www.moj.go.jp/isa/content/001472574.xlsx |
| tokuteiginou1-renewal-table3-2_001460054.xlsx | 特定技能1号・更新・第3表（2番目） | https://www.moj.go.jp/isa/content/001460054.xlsx |
| tokuteiginou1-renewal-table3-3_001459995.xlsx | 特定技能1号・更新・第3表（3番目） | https://www.moj.go.jp/isa/content/001459995.xlsx |
| tokuteiginou2-renewal-table3-1_001468675.xlsx | 特定技能2号・更新・第3表（1番目） | https://www.moj.go.jp/isa/content/001468675.xlsx |
| tokuteiginou2-renewal-table3-2_001460055.xlsx | 特定技能2号・更新・第3表（2番目） | https://www.moj.go.jp/isa/content/001460055.xlsx |
| tokuteiginou2-renewal-table3-3_001459997.xlsx | 特定技能2号・更新・第3表（3番目） | https://www.moj.go.jp/isa/content/001459997.xlsx |

- 家族滞在のチェックシート3点(`kazokutaizai-coe-checksheet_001404137.pdf`:認定、`kazokutaizai-change-checksheet_001367761.pdf`:変更、`kazokutaizai-renewal-checksheet_001395563.pdf`:更新)。2026-12-06に人がブラウザで取得して提供。出典:https://www.moj.go.jp/isa/applications/status/dependent.html
| designatedactivities-hsp-domestic_2026-12-06.txt | 特定活動(高度専門職・特別高度人材の家事使用人)の案内ページ。ユーザーが2026-12-06に保存 | 出典ページ: https://www.moj.go.jp/isa/applications/status/designatedactivities01_00002.html |
| designatedactivities-hsp-parent_2026-12-06.txt | 特定活動(高度専門職・特別高度人材の親)の案内ページ。ユーザーが2026-12-06に保存。URLはユーザーが開いて確認済み | 出典ページ: https://www.moj.go.jp/isa/applications/status/designatedactivities02_00002.html |
