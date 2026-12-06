# 当てはまるかの質問: 足したものと、決まらずに残したもの（2026-12-06）

件数は `CONDITION_COUNT_OUT=<ファイル> npx vitest run tests/conditionCoverage.test.ts` の出力です（残りの文面の一覧も同じファイルに出ます）。規則の定義上の数で、案件の入力による自動判定は含みません。

| | 前 | 後 |
|---|---|---|
| 要確認 | 942 | 942 |
| 質問に結んでいない | 484 | 267 |
| 結んだが条件が残る（partial） | 210 | 281 |

partial の内訳: もとの210件のうち87件は残る条件が無くなった（123件が残る）。新しく結んだ158件が partial（うち150件は特定技能の第2表で、所属機関の区分との組合せ）。

## 決まらない理由（残り267件＋partial 281件＝548件）

文言による機械分類です（`tests/conditionCoverage.test.ts` の `REASONS`。上から順に最初に当たったもの）。1件ずつ人が確かめた分類ではありません。

| 理由 | 件数 |
|---|---|
| 所属機関の区分（第2表・カテゴリー）との組合せ | 156 |
| 条件が複数ある、又は質問をまだ作っていない | 130 |
| 日付・期間・年齢の入力が無い | 117 |
| 別の表・一覧を見て決める（取り込んでいない） | 45 |
| 国籍・国や地域の入力が無い | 37 |
| 原文があいまい・原文どうしが食い違う | 32 |
| 事務所の判断が要る（審査・適宜・提出が困難など） | 31 |

結ばないと決めた主なもの:

- 「過去1年以内の申請で提出済みは省略可」: 書類と年度ごとに違うため、1問でまとめて不要にしない。
- 留学の「直近の在留諸申請時から変更が生じている場合」: 何の変更かが書類ごとに違う。

## 足した質問と根拠（docs/official）

| 質問のキー | 根拠 |
|---|---|
| firstSswThisYear | `tokuteiginou{1,2}-{coe,change}-table2-{1,2,3}` の一覧表の見出し「同一年度内に特定技能外国人を既に受け入れている機関については、以下の書類は提出不要。」 |
| onlineAsCategory2 | `gijinkoku_2026-10-18.txt` ほか就労資格の案内ページ |
| career〜（6種） | `skilledlabor-cook_2026-10-18.txt`・`skilledlabor-other_2026-10-18.txt` の「職歴を証明する文書」 |
| expertGuidance | `bunkakatsudo` の案内ページ（文化活動２） |
| specialScholarshipStudent / minorUnderHomeLaw / minorLivingAlone | `ryugaku-coe-checksheet-highschool-below.pdf` ほか留学のチェックシート |
| deniedBefore | 注記の原文（不交付・不許可の処分を受けたことがある場合） |
| recognitionCertificate / wantsFiveYears / cohabitant / adoptionNotInRegister | 定住者のチェックシート（PDF）と取得の案内ページ |
| sswGrade2 | 特定技能の第1表（2号のみの様式） |

「当てはまる」で必要にできるように取り除いた案内文（`conditions.ts` の `NOT_CONDITIONS`）の根拠: 永住の対象期間と年収の説明は `eijuu4-1a`・`eijuu4-1i-2a-2i`・`eijuu5` の各 `_2026-10-24.txt`。高度専門職の過去の時点の計算表は、結果通知書で代わるため partial のままです。

## 特定技能の第2表（区分を選んだ後の、複数の条件）

根拠は `lib/requirements/tokuteiginouRules.ts` の各行の注記（第2表の照合は tokuteiginou-2026-12-05.md）。全部満たせば必要、1つでも満たさなければ不要。

- 支援体制①②③の書類は「全部を登録支援機関に委託しない」も条件。「①又は②」は「③でない」として尋ねる。号が未指定の案件では結ばない
- 個人事業主の労働保険・社会保険の書類は、適用事業所かどうかで分ける
- 国民健康保険・国民年金の書類は、ほかの条件や代わりの書類があるため、条件を満たしても要確認のまま
- 区分「一定の実績」の①〜⑤は、どれを出すか事務所が選ぶため要確認のまま

## 追加分（2026-12-06 その2）

上の件数の表はこの追加の前のものです。追加後は、質問に結んでいない 267 → 220、partial 281 → 251（決まらない理由の合計 548 → 471）。

注記の全体（又は書き出し）が一致するものだけを `conditions.ts` の `EXACT_NOTES` で結びます。

| 質問のキー | 根拠 |
|---|---|
| researchTransfer | `researcher_2026-10-18.txt`（転勤の場合の様式と資料） |
| adoptedInJapan / criminalRecordNeverSubmitted | 定住者のチェックシート（PDF）と取得の案内ページ。規則の注記 |
| professorNowPartTime | `kyoju_2026-10-24.txt` 82行 |
| notDoctorDentist | `medicalservices_2026-10-18.txt`（区分の表） |
| careerInDispatchLetter | `shukyo_2026-10-18.txt` 73・95・137行 |
| cannotProveTaxPayment / omitAs80Points / employerNow | `highlyskilledprofessional_2026-10-18.txt`（高度専門職2号） |
| guidedOnWork / workIncomeForCosts / payerInJapan / newScholarship〜 | 留学の更新のチェックシートの備考（`ryugakuSheets.ts`） |
| noPassport / agentSubmits / universityOrVocational / jskipConfirmedYear | 規則の注記（原文の場所は今回読み直していない） |

残したもの（今回確かめた理由）:

- 「転職した場合」「契約機関が変更された場合」: いつの転職・変更かが原文に無い。
- 高度専門職2号の住民税の納付の資料: 案内ページに「直近5年間」と「直近3年間」が並ぶ。
- 高度専門職の永住の計算表・結果通知書: 70点の場合の過去の時点の行が `eijuu_koudo` に無く、「当てはまらない」を不要と言い切れない。
- 留学の「各種確認書」の一覧表の行: 本表と別紙が1行で、不要になるのは別紙だけ。

## 追加分（2026-12-06 その3）

- 永住の住民税の納付の資料と事業主の2書類を、対象期間ごとの質問（`taxNotWithheld*`・`socialEmployer*`）に結びました。根拠は各行の注記（永住の提出書類一覧表）です。住民税は「いいえ」で不要、「はい」で必要。事業主の2書類は、どちらを出すか決まらないため「はい」は要確認です。高度人材の区分（`*Point`）は、70点と80点で期間が違います。区分を変えたときは答え直しが必要です。
- 質問に結んでいない行の一覧と理由は [conditions-unasked.json](conditions-unasked.json) です。`tests/conditionCoverage.test.ts` が、一覧との一致を確かめます。理由は文言による機械分類です。
