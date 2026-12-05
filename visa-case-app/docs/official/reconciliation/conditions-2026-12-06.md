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

- 永住の住民税・社会保険の書類: 対象期間（1・2・3・5年）が区分で違い、1問にできない。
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
