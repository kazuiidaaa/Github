# 必要書類の選択肢（「いずれか」）の分類

規則 2487 件（規則集合 150）のうち、書類名か注記に「いずれか」を含む **272 件** を、docs/official の原文で1件ずつ分類した一覧です（2026-12-06）。
画面の選択肢のデータは `lib/requirements/choices.json`（規則集合 id と規則 id で引く。規則の本文 `rules.ts` は変えない）。

- 原文で必要数と選択肢を確かめられた: **241 / 272 件**
- 確かめられなかった: **28 件**（画面は「必要な数は原文で未確認」と出す。理由は表のメモ）
- 原文が「両方の記載がある証明書であれば、いずれか一方でかまいません」の住民税の証明書は、1つを選ぶ形にせず「原則は両方」とした
- 「選択ではない」は、「いずれか」が条件の言い回しで、選ぶものが無い行（画面に選択欄を出さない）
- 分類は、技術・人文知識・国際業務と経営・管理は人の手で、ほかは原文を読む作業を分担して行い、引用が原文の文字と一致することを機械で確かめた。訳（en・ko）は行政書士の確認前の下書き

## 内訳

- 書類を選ぶ・1つ（ラジオ）: 114件
- 該当する場合を選ぶ・1つ（ラジオ）: 74件
- 書類を選ぶ・原則両方・1通に両方の記載があれば一方（チェック）: 43件
- 選択ではない（条件のみ）・—: 13件
- 書類を選ぶ・必要な数は原文で未確認（チェック）: 20件
- 該当する場合を選ぶ・必要な数は原文で未確認（チェック）: 8件

## 一覧（267 件）

| 規則集合 | 規則 | 分類 | 必要数 | 選択肢 | 原文 | 原文確認 | メモ |
|---|---|---|---|---|---|---|---|
| gijinkoku_renewal | employment_contract | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/gijinkoku_2026-10-18.txt:321 | 済 |  |
| gijinkoku_renewal | language_ability | 該当する場合を選ぶ | 1つ（ラジオ） | 7 | docs/official/gijinkoku_2026-10-18.txt:45 | 済 |  |
| gijinkoku_change | career_documents | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/gijinkoku_2026-10-18.txt:238 | 済 |  |
| gijinkoku_change | language_ability | 該当する場合を選ぶ | 1つ（ラジオ） | 7 | docs/official/gijinkoku_2026-10-18.txt:45 | 済 |  |
| gijinkoku_change | withholding_tax_receipts | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/gijinkoku_2026-10-18.txt:162 | 済 |  |
| gijinkoku_coe | language_ability | 該当する場合を選ぶ | 1つ（ラジオ） | 7 | docs/official/gijinkoku_2026-10-18.txt:45 | 済 |  |
| gijinkoku_coe | withholding_tax_receipts | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/gijinkoku_2026-10-18.txt:162 | 済 |  |
| keiei_kanri_renewal | japanese_ability | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/businessmanager_2026-10-18.txt:123 | 済 |  |
| keiei_kanri_change | activity_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/businessmanager_2026-10-18.txt:91 | 済 |  |
| keiei_kanri_change | japanese_ability | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/businessmanager_2026-10-18.txt:123 | 済 |  |
| keiei_kanri_coe | activity_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/businessmanager_2026-10-18.txt:91 | 済 |  |
| keiei_kanri_coe | japanese_ability | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/businessmanager_2026-10-18.txt:123 | 済 |  |
| hsp_change_2 | hsp_point_table | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/highlyskilledprofessional_2026-10-18.txt | 済 | 要件（3年以上・70点以上・年収300万円）は選択の条件ではない |
| hsp_acquisition | activity_materials | 該当する場合を選ぶ | 必要な数は原文で未確認（チェック） | 2 | docs/official/highlyskilledprofessional_2026-10-18.txt | 未 | 原文は個々の在留資格を列挙せず2つの範囲で示すだけ。ラジオの選択肢は在留資格単位にする必要があるが、原文のこの行からは作れない |
| hsp_coe | activity_materials | 該当する場合を選ぶ | 必要な数は原文で未確認（チェック） | 2 | docs/official/highlyskilledprofessional_2026-10-18.txt | 未 | 原文は個々の在留資格を列挙せず2つの範囲で示すだけ。ラジオの選択肢は在留資格単位にする必要があるが、原文のこの行からは作れない |
| hsp_change | activity_materials | 該当する場合を選ぶ | 必要な数は原文で未確認（チェック） | 2 | docs/official/highlyskilledprofessional_2026-10-18.txt | 未 | 原文は個々の在留資格を列挙せず2つの範囲で示すだけ。ラジオの選択肢は在留資格単位にする必要があるが、原文のこの行からは作れない |
| hsp_change_2 | activity_materials | 該当する場合を選ぶ | 必要な数は原文で未確認（チェック） | 2 | docs/official/highlyskilledprofessional_2026-10-18.txt | 未 | 原文は個々の在留資格を列挙せず2つの範囲で示すだけ。ラジオの選択肢は在留資格単位にする必要があるが、原文のこの行からは作れない |
| hsp_renewal | activity_materials | 該当する場合を選ぶ | 必要な数は原文で未確認（チェック） | 2 | docs/official/highlyskilledprofessional_2026-10-18.txt | 未 | 原文は個々の在留資格を列挙せず2つの範囲で示すだけ。ラジオの選択肢は在留資格単位にする必要があるが、原文のこの行からは作れない |
| hsp_acquisition | hsp_point_table | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/highlyskilledprofessional_2026-10-18.txt | 済 |  |
| gijinkoku_acquisition | language_ability | 該当する場合を選ぶ | 1つ（ラジオ） | 7 | docs/official/gijinkoku_2026-10-18.txt:45 | 済 |  |
| gijinkoku_acquisition | withholding_tax_receipts | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/gijinkoku_2026-10-18.txt:162 | 済 |  |
| kazokutaizai_acquisition | family_relationship_proof | 書類を選ぶ | 1つ（ラジオ） | 5 | docs/official/kazokutaizai_2026-10-18.txt | 済 |  |
| kazokutaizai_acquisition | supporter_income_proof | 該当する場合を選ぶ | 1つ（ラジオ） | 2 | docs/official/kazokutaizai_2026-10-18.txt | 済 | (1)(2)は扶養者の活動による場合分けで「いずれか」の語はない。注記の「いずれか一方」は(1)内の課税・納税証明書の省略の話。 |
| keiei_kanri_acquisition | activity_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/businessmanager_2026-10-18.txt:360 | 済 |  |
| keiei_kanri_acquisition | japanese_ability | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/businessmanager_2026-10-18.txt:123 | 済 |  |
| kenkyu_acquisition | business_description | 書類を選ぶ | 必要な数は原文で未確認（チェック） | 3 | docs/official/skilledlabor-other_2026-10-18.txt | 未 | 技能は原文で確認できる（次のいずれか、(1)〜(3)。調理師のページも同じ）。研究は食い違い: researcher_2026-10-18.txtは見出しに「いずれか」がなく(1)〜(3)、研究のチェックシート(例 001460239)は「 |
| kigyonai_acquisition | activity_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/intracompanytransferee_2026-10-18.txt | 済 | (1)の2書類の関係と、(3)内の会社／会社以外の別は下位の分岐 |
| kigyonai_acquisition | workplace_relation_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/intracompanytransferee_2026-10-18.txt | 済 |  |
| kigyonai_acquisition | previous_workplace_existence | 書類を選ぶ | 必要な数は原文で未確認（チェック） | 2 | docs/official/intracompanytransferee_2026-10-18.txt | 未 | 案内ページもチェックシートも見出しに「いずれか」がなく(1)(2)を並べるだけ。1つでよいかは読み取れない。規則名の「次のいずれか」は原文にない |
| kigyonai_acquisition | business_description | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/intracompanytransferee-change-notice-202604_001457117.pdf | 済 | (3)登記事項証明書は令和8年4月の変更案内で取り消し線により削除され、別の必須行になった。案内ページの控え(2026-10-18)では番号なしの別行 |
| iryo_acquisition | medical_license_other | 選択ではない（条件のみ） | — | 0 | docs/official/medicalservices_2026-10-18.txt | 済 | いずれかは申請人の保有資格の列挙で、出す書類は免状等の写し1通。資格選択UIを設けるならcriteriaChoiceとも読める |
| gino_acquisition | business_description | 書類を選ぶ | 必要な数は原文で未確認（チェック） | 3 | docs/official/skilledlabor-other_2026-10-18.txt | 未 | 技能は原文で確認できる（次のいずれか、(1)〜(3)。調理師のページも同じ）。研究は食い違い: researcher_2026-10-18.txtは見出しに「いずれか」がなく(1)〜(3)、研究のチェックシート(例 001460239)は「 |
| teijusha_acquisition | teijusha_stay_cost_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 2 | docs/official/teijusha1-nikkei3-acquisition_2026-10-24.txt | 済 | 原文は「場合」分けで「次のいずれか」の語はない。 |
| teijusha_acquisition | teijusha_income_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/teijusha4-1-jisshi-eijusha-acquisition_2026-10-24.txt | 済 | 原文に「いずれか」の語はなく、(1)～(3)の「場合」分けで1つに該当すると読んだ。対象者は区分ごとに異なる。日系2世・3世の配偶者のページは勤務形態ごとの別ページ構成。 |
| teijusha_acquisition | teijusha_japanese_proficiency | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/teijusha2-nikkei2spouse-acquisition_2026-10-24.txt | 済 |  |
| teijusha_coe | teijusha_income_documents_nikkei2 | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/teijusha-coe-checksheet-nikkei2spouse_001426580.pdf | 済 | 原文に「いずれか」の語はなく、(1)～(3)の「場合」分けで1つに該当すると読んだ。入力の sources の 001426562.pdf は日系3世本人用で該当欄が別。根拠は対象区分のシート。 |
| teijusha_coe | teijusha_income_documents_nikkei3 | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/teijusha-coe-checksheet-nikkei3spouse_001426604.pdf | 済 | 原文に「いずれか」の語はなく、(1)～(3)の「場合」分けで1つに該当すると読んだ。入力の sources の 001426562.pdf は日系3世本人用で該当欄が別。根拠は対象区分のシート。 |
| teijusha_coe | teijusha_income_documents_supporter | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/teijusha-coe-checksheet-child-permanent_001426620.pdf | 済 | 原文に「いずれか」の語はなく、(1)～(3)の「場合」分けで1つに該当すると読んだ。入力の sources の 001426562.pdf は日系3世本人用で該当欄が別。根拠は対象区分のシート。 |
| teijusha_coe | teijusha_income_documents_japaneseOrSpouse | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/teijusha-coe-checksheet-child-japanesespouse_001426633.pdf | 済 | 原文に「いずれか」の語はなく、(1)～(3)の「場合」分けで1つに該当すると読んだ。入力の sources の 001426562.pdf は日系3世本人用で該当欄が別。根拠は対象区分のシート。 |
| teijusha_coe | teijusha_income_documents_permanentOrSpouse | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/teijusha-coe-checksheet-child-permanentspouse_001426640.pdf | 済 | 原文に「いずれか」の語はなく、(1)～(3)の「場合」分けで1つに該当すると読んだ。入力の sources の 001426562.pdf は日系3世本人用で該当欄が別。根拠は対象区分のシート。 |
| teijusha_coe | teijusha_income_documents_japanese | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/teijusha-coe-checksheet-adopted-japanese_001426644.pdf | 済 | 原文に「いずれか」の語はなく、(1)～(3)の「場合」分けで1つに該当すると読んだ。入力の sources の 001426562.pdf は日系3世本人用で該当欄が別。根拠は対象区分のシート。 |
| teijusha_coe | teijusha_stay_cost_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 2 | docs/official/teijusha-coe-checksheet-nikkei3_001426562.pdf | 済 | 原文は「場合」分けで「いずれか」の語はない。項目名は「職業・収入を証明するもの」。変更用(001426564)は「預貯金通帳残高証明書」。 |
| teijusha_change | teijusha_income_documents_nikkei2OrApplicant | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/teijusha-change-checksheet-nikkei2spouse_001426581.pdf | 済 | 原文に「いずれか」の語はなく、(1)～(3)の「場合」分けで1つに該当すると読んだ。 |
| teijusha_change | teijusha_income_documents_nikkei3OrApplicant | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/teijusha-change-checksheet-nikkei3spouse_001426605.pdf | 済 | 原文に「いずれか」の語はなく、(1)～(3)の「場合」分けで1つに該当すると読んだ。 |
| teijusha_change | teijusha_income_documents_supporter | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/teijusha-coe-checksheet-child-permanent_001426620.pdf | 済 | 原文に「いずれか」の語はなく、(1)～(3)の「場合」分けで1つに該当すると読んだ。入力の sources の 001426562.pdf は日系3世本人用で該当欄が別。根拠は対象区分のシート。 |
| teijusha_change | teijusha_income_documents_japaneseOrSpouse | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/teijusha-coe-checksheet-child-japanesespouse_001426633.pdf | 済 | 原文に「いずれか」の語はなく、(1)～(3)の「場合」分けで1つに該当すると読んだ。入力の sources の 001426562.pdf は日系3世本人用で該当欄が別。根拠は対象区分のシート。 |
| teijusha_change | teijusha_income_documents_permanentOrSpouse | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/teijusha-coe-checksheet-child-permanentspouse_001426640.pdf | 済 | 原文に「いずれか」の語はなく、(1)～(3)の「場合」分けで1つに該当すると読んだ。入力の sources の 001426562.pdf は日系3世本人用で該当欄が別。根拠は対象区分のシート。 |
| teijusha_change | teijusha_income_documents_japanese | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/teijusha-coe-checksheet-adopted-japanese_001426644.pdf | 済 | 原文に「いずれか」の語はなく、(1)～(3)の「場合」分けで1つに該当すると読んだ。入力の sources の 001426562.pdf は日系3世本人用で該当欄が別。根拠は対象区分のシート。 |
| teijusha_change | teijusha_stay_cost_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 2 | docs/official/teijusha-coe-checksheet-nikkei3_001426562.pdf | 済 | 原文は「場合」分けで「いずれか」の語はない。項目名は「職業・収入を証明するもの」。変更用(001426564)は「預貯金通帳残高証明書」。 |
| teijusha_renewal | teijusha_income_documents_nikkei2OrApplicant | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/teijusha-change-checksheet-nikkei2spouse_001426581.pdf | 済 | 原文に「いずれか」の語はなく、(1)～(3)の「場合」分けで1つに該当すると読んだ。 |
| teijusha_renewal | teijusha_income_documents_nikkei3OrApplicant | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/teijusha-change-checksheet-nikkei3spouse_001426605.pdf | 済 | 原文に「いずれか」の語はなく、(1)～(3)の「場合」分けで1つに該当すると読んだ。 |
| teijusha_renewal | teijusha_income_documents_applicantOrSpouse | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/teijusha-renewal-checksheet-nikkei3-first_001426567.pdf | 済 | 原文に「いずれか」の語はなく、(1)～(3)の「場合」分けで1つに該当すると読んだ。(4)の扶養を受ける場合は主語の読み替えで、独立の選択肢にしていない。 |
| teijusha_renewal | teijusha_income_documents_supporter | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/teijusha-coe-checksheet-child-permanent_001426620.pdf | 済 | 原文に「いずれか」の語はなく、(1)～(3)の「場合」分けで1つに該当すると読んだ。入力の sources の 001426562.pdf は日系3世本人用で該当欄が別。根拠は対象区分のシート。 |
| teijusha_renewal | teijusha_income_documents_japaneseOrSpouse | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/teijusha-coe-checksheet-child-japanesespouse_001426633.pdf | 済 | 原文に「いずれか」の語はなく、(1)～(3)の「場合」分けで1つに該当すると読んだ。入力の sources の 001426562.pdf は日系3世本人用で該当欄が別。根拠は対象区分のシート。 |
| teijusha_renewal | teijusha_income_documents_permanentOrSpouse | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/teijusha-coe-checksheet-child-permanentspouse_001426640.pdf | 済 | 原文に「いずれか」の語はなく、(1)～(3)の「場合」分けで1つに該当すると読んだ。入力の sources の 001426562.pdf は日系3世本人用で該当欄が別。根拠は対象区分のシート。 |
| teijusha_renewal | teijusha_income_documents_japanese | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/teijusha-coe-checksheet-adopted-japanese_001426644.pdf | 済 | 原文に「いずれか」の語はなく、(1)～(3)の「場合」分けで1つに該当すると読んだ。入力の sources の 001426562.pdf は日系3世本人用で該当欄が別。根拠は対象区分のシート。 |
| education_acquisition | career_documents | 書類を選ぶ | 1つ（ラジオ） | 4 | docs/official/kyoiku_2026-10-24.txt | 済 | 選択は(2)のみ。(1)履歴書は別に必須。専攻科修了証明は卒業証明の※注記。instructor-coe/changeチェックシートも同旨。 |
| hodo_acquisition | activity_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/hodo_2026-10-24.txt | 済 |  |
| bunka_katsudo_acquisition | bunka_achievements | 書類を選ぶ | 1つ（ラジオ） | 5 | docs/official/bunkakatsudo1_2026-12-05.txt | 済 |  |
| bunka_katsudo_acquisition | bunka_expense_capacity | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/bunkakatsudo1_2026-12-05.txt | 済 | 選択肢は(1)本人支弁の場合の中だけ。(2)本人以外の支弁は列挙資料で別扱い(選択に含めない)。全体を単純なラジオにすると(2)が落ちる。 |
| bunka_katsudo_acquisition | bunka_expert_career | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/bunkakatsudo2_2026-12-05.txt | 済 |  |
| nihonjin_haigusha_acquisition | nihonjin_child_birth_or_adoption | 書類を選ぶ | 1つ（ラジオ） | 6 | docs/official/nihonjinhaigusha-child-acquisition_2026-10-24.txt | 済 | 二段構造：出生・特別養子の場合を決め、その中の2点から1つ。選択肢は接頭辞の場合ごとに絞る必要あり。認知届は日本の役所に届出した場合のみ。 |
| nihonjin_haigusha_acquisition | nihonjin_stay_expense | 選択ではない（条件のみ） | — | 0 | docs/official/nihonjinhaigusha-child-acquisition_2026-10-24.txt | 済 | 「いずれか一方」は両事項が1通に記載される場合の省略で、通常は各1通。(2)は(1)で証明できない場合の代替資料。docChoiceと見る余地あり。 |
| nihonjin_haigusha_coe | nihonjin_child_birth_or_adoption | 書類を選ぶ | 1つ（ラジオ） | 6 | docs/official/nihonjinhaigusha-coe-checksheet-child_001426545.pdf | 済 | チェックシートは「いずれか」ではなく場合ごとの「又は」。二段構造。001426538は配偶者用で該当欄なし。変更用シート(001426547)も同文を確認。 |
| nihonjin_haigusha_change | nihonjin_child_birth_or_adoption | 書類を選ぶ | 1つ（ラジオ） | 6 | docs/official/nihonjinhaigusha-coe-checksheet-child_001426545.pdf | 済 | チェックシートは「いずれか」ではなく場合ごとの「又は」。二段構造。001426538は配偶者用で該当欄なし。変更用シート(001426547)も同文を確認。 |
| geijutsu_acquisition | geijutsu_activity_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 2 | docs/official/geijutsu_2026-10-18.txt | 済 |  |
| geijutsu_acquisition | geijutsu_achievements | 書類を選ぶ | 1つ（ラジオ） | 5 | docs/official/geijutsu_2026-10-18.txt | 済 | 選択は(2)のみ。(1)活動歴の履歴書は別に必要。 |
| houmu_kaikei_acquisition | legal_accounting_license | 該当する場合を選ぶ | 1つ（ラジオ） | 11 | docs/official/legalaccountingservices_2026-10-18.txt | 済 | 資格の選択で出す写しが変わる。認定・変更・取得の節で同文。 |
| ginou_jisshu_acquisition | resident_tax_certificates | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/ginoujisshu_2026-10-24.txt | 済 | 各1通が原則で、1つの証明書に総所得と納税状況の両方が記載されている場合に限りいずれか一方でよい。常時ラジオ表示にすると誤り。 |
| eijuu_nihonjin_haigusha | eijuu_occupation_spouse | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-nihonjinhaigusha_001422063.xlsx | 済 | 就業状況で該当する区分を選ぶ。対象者が複数（申請人・扶養者等）の場合、区分が人ごとに違い得るかは原文に明記なし。 同じ原文を docs/official/eijuu-checklist-eijushahaigusha_001422065.x |
| eijuu_nihonjin_haigusha | eijuu_occupation_child | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-nihonjin-child_001422064.xlsx | 済 | 就業状況で該当する区分を選ぶ。対象者が複数（申請人・扶養者等）の場合、区分が人ごとに違い得るかは原文に明記なし。 同じ原文を docs/official/eijuu-checklist-eijusha-child_001422066.xls |
| eijuu_nihonjin_haigusha | eijuu_resident_tax_certificate_spouse | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/eijuu-checklist-nihonjinhaigusha_001422063.xlsx | 済 | 選択は課税証明書の行と納税証明書の行の間（留意事項欄が両行にまたがる結合セル）。「課税（又は非課税）」は選択肢ではない。 同じ原文を docs/official/eijuu-checklist-eijushahaigusha_0014220 |
| eijuu_nihonjin_haigusha | eijuu_resident_tax_certificate_child | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/eijuu-checklist-nihonjin-child_001422064.xlsx | 済 | 選択は課税証明書の行と納税証明書の行の間（留意事項欄が両行にまたがる結合セル）。「課税（又は非課税）」は選択肢ではない。 同じ原文を docs/official/eijuu-checklist-eijusha-child_001422066 |
| eijuu_nihonjin_haigusha | eijuu_resident_tax_payment_spouse | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/eijuu-checklist-nihonjinhaigusha_001422063.xlsx | 済 | 選択は課税証明書の行と納税証明書の行の間（留意事項欄が両行にまたがる結合セル）。「課税（又は非課税）」は選択肢ではない。 同じ原文を docs/official/eijuu-checklist-eijushahaigusha_0014220 |
| eijuu_nihonjin_haigusha | eijuu_resident_tax_payment_child | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/eijuu-checklist-nihonjin-child_001422064.xlsx | 済 | 選択は課税証明書の行と納税証明書の行の間（留意事項欄が両行にまたがる結合セル）。「課税（又は非課税）」は選択肢ではない。 同じ原文を docs/official/eijuu-checklist-eijusha-child_001422066 |
| eijuu_nihonjin_haigusha | eijuu_social_insurance_receipt_spouse | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-nihonjinhaigusha_001422063.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_nihonjin_haigusha | eijuu_social_insurance_receipt_child | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-nihonjin-child_001422064.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_nihonjin_haigusha | eijuu_social_insurance_certificate_spouse | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-nihonjinhaigusha_001422063.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_nihonjin_haigusha | eijuu_social_insurance_certificate_child | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-nihonjin-child_001422064.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_eijusha_haigusha | eijuu_marriage_proof | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-eijushahaigusha_001422065.xlsx | 済 |  |
| eijuu_eijusha_haigusha | eijuu_parentage_proof | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-eijusha-child_001422066.xlsx | 済 |  |
| eijuu_eijusha_haigusha | eijuu_occupation_spouse | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-nihonjinhaigusha_001422063.xlsx | 済 | 就業状況で該当する区分を選ぶ。対象者が複数（申請人・扶養者等）の場合、区分が人ごとに違い得るかは原文に明記なし。 同じ原文を docs/official/eijuu-checklist-eijushahaigusha_001422065.x |
| eijuu_eijusha_haigusha | eijuu_occupation_child | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-nihonjin-child_001422064.xlsx | 済 | 就業状況で該当する区分を選ぶ。対象者が複数（申請人・扶養者等）の場合、区分が人ごとに違い得るかは原文に明記なし。 同じ原文を docs/official/eijuu-checklist-eijusha-child_001422066.xls |
| eijuu_eijusha_haigusha | eijuu_resident_tax_certificate_spouse | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/eijuu-checklist-nihonjinhaigusha_001422063.xlsx | 済 | 選択は課税証明書の行と納税証明書の行の間（留意事項欄が両行にまたがる結合セル）。「課税（又は非課税）」は選択肢ではない。 同じ原文を docs/official/eijuu-checklist-eijushahaigusha_0014220 |
| eijuu_eijusha_haigusha | eijuu_resident_tax_certificate_child | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/eijuu-checklist-nihonjin-child_001422064.xlsx | 済 | 選択は課税証明書の行と納税証明書の行の間（留意事項欄が両行にまたがる結合セル）。「課税（又は非課税）」は選択肢ではない。 同じ原文を docs/official/eijuu-checklist-eijusha-child_001422066 |
| eijuu_eijusha_haigusha | eijuu_resident_tax_payment_spouse | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/eijuu-checklist-nihonjinhaigusha_001422063.xlsx | 済 | 選択は課税証明書の行と納税証明書の行の間（留意事項欄が両行にまたがる結合セル）。「課税（又は非課税）」は選択肢ではない。 同じ原文を docs/official/eijuu-checklist-eijushahaigusha_0014220 |
| eijuu_eijusha_haigusha | eijuu_resident_tax_payment_child | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/eijuu-checklist-nihonjin-child_001422064.xlsx | 済 | 選択は課税証明書の行と納税証明書の行の間（留意事項欄が両行にまたがる結合セル）。「課税（又は非課税）」は選択肢ではない。 同じ原文を docs/official/eijuu-checklist-eijusha-child_001422066 |
| eijuu_eijusha_haigusha | eijuu_social_insurance_receipt_spouse | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-nihonjinhaigusha_001422063.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_eijusha_haigusha | eijuu_social_insurance_receipt_child | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-nihonjin-child_001422064.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_eijusha_haigusha | eijuu_social_insurance_certificate_spouse | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-nihonjinhaigusha_001422063.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_eijusha_haigusha | eijuu_social_insurance_certificate_child | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-nihonjin-child_001422064.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_teijusha | eijuu_identity_proof | 書類を選ぶ | 1つ（ラジオ） | 5 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 |  |
| eijuu_teijusha | eijuu_occupation | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 | 就業状況で該当する区分を選ぶ。対象者が複数（申請人・扶養者等）の場合、区分が人ごとに違い得るかは原文に明記なし。 |
| eijuu_teijusha | eijuu_resident_tax_certificate | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 | 選択は課税証明書の行と納税証明書の行の間（留意事項欄が両行にまたがる結合セル）。「課税（又は非課税）」は選択肢ではない。 |
| eijuu_teijusha | eijuu_social_insurance_receipt | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_teijusha | eijuu_social_insurance_certificate | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_teijusha | eijuu_assets | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 |  |
| eijuu_kazokutaizai | eijuu_identity_proof | 書類を選ぶ | 1つ（ラジオ） | 5 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 |  |
| eijuu_kazokutaizai | eijuu_occupation | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 | 就業状況で該当する区分を選ぶ。対象者が複数（申請人・扶養者等）の場合、区分が人ごとに違い得るかは原文に明記なし。 |
| eijuu_kazokutaizai | eijuu_resident_tax_certificate | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 | 選択は課税証明書の行と納税証明書の行の間（留意事項欄が両行にまたがる結合セル）。「課税（又は非課税）」は選択肢ではない。 |
| eijuu_kazokutaizai | eijuu_social_insurance_receipt | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_kazokutaizai | eijuu_social_insurance_certificate | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_kazokutaizai | eijuu_assets | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 |  |
| eijuu_koudo | eijuu_occupation | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-koudo80_001422072.xlsx | 済 | 就業状況で該当する区分を選ぶ。70点(001422078)・特別高度人材(001434726)の一覧表も同じ区分。 |
| eijuu_koudo | eijuu_resident_tax_certificate | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/eijuu-checklist-koudo80_001422072.xlsx | 済 | 選択は課税証明書の行と納税証明書の行の間（留意事項欄が両行にまたがる結合セル）。「課税（又は非課税）」は選択肢ではない。 |
| eijuu_koudo | eijuu_social_insurance_receipt | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-koudo80_001422072.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_koudo | eijuu_social_insurance_certificate | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-koudo80_001422072.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_koudo | eijuu_point_sheet_now | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-koudo80_001422072.xlsx | 済 | 自分の活動区分の1枚を出す。70点の一覧表(001422078)も同文。 |
| eijuu_koudo | eijuu_assets | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-koudo80_001422072.xlsx | 済 |  |
| eijuu_work_gijinkoku | eijuu_occupation | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 | 就業状況で該当する区分を選ぶ。対象者が複数（申請人・扶養者等）の場合、区分が人ごとに違い得るかは原文に明記なし。 |
| eijuu_work_gijinkoku | eijuu_resident_tax_certificate | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 選択は課税証明書の行と納税証明書の行の間（留意事項欄が両行にまたがる結合セル）。「課税（又は非課税）」は選択肢ではない。 |
| eijuu_work_gijinkoku | eijuu_social_insurance_receipt | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_gijinkoku | eijuu_social_insurance_certificate | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_gijinkoku | eijuu_assets | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 |  |
| eijuu_work_ginou | eijuu_occupation | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 | 就業状況で該当する区分を選ぶ。対象者が複数（申請人・扶養者等）の場合、区分が人ごとに違い得るかは原文に明記なし。 |
| eijuu_work_ginou | eijuu_resident_tax_certificate | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 選択は課税証明書の行と納税証明書の行の間（留意事項欄が両行にまたがる結合セル）。「課税（又は非課税）」は選択肢ではない。 |
| eijuu_work_ginou | eijuu_social_insurance_receipt | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_ginou | eijuu_social_insurance_certificate | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_ginou | eijuu_assets | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 |  |
| eijuu_work_keiei | eijuu_occupation | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 | 就業状況で該当する区分を選ぶ。対象者が複数（申請人・扶養者等）の場合、区分が人ごとに違い得るかは原文に明記なし。 |
| eijuu_work_keiei | eijuu_resident_tax_certificate | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 選択は課税証明書の行と納税証明書の行の間（留意事項欄が両行にまたがる結合セル）。「課税（又は非課税）」は選択肢ではない。 |
| eijuu_work_keiei | eijuu_social_insurance_receipt | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_keiei | eijuu_social_insurance_certificate | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_keiei | eijuu_assets | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 |  |
| eijuu_work_kigyonai | eijuu_occupation | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 | 就業状況で該当する区分を選ぶ。対象者が複数（申請人・扶養者等）の場合、区分が人ごとに違い得るかは原文に明記なし。 |
| eijuu_work_kigyonai | eijuu_resident_tax_certificate | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 選択は課税証明書の行と納税証明書の行の間（留意事項欄が両行にまたがる結合セル）。「課税（又は非課税）」は選択肢ではない。 |
| eijuu_work_kigyonai | eijuu_social_insurance_receipt | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_kigyonai | eijuu_social_insurance_certificate | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_kigyonai | eijuu_assets | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 |  |
| eijuu_work_kyoju | eijuu_occupation | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 | 就業状況で該当する区分を選ぶ。対象者が複数（申請人・扶養者等）の場合、区分が人ごとに違い得るかは原文に明記なし。 |
| eijuu_work_kyoju | eijuu_resident_tax_certificate | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 選択は課税証明書の行と納税証明書の行の間（留意事項欄が両行にまたがる結合セル）。「課税（又は非課税）」は選択肢ではない。 |
| eijuu_work_kyoju | eijuu_social_insurance_receipt | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_kyoju | eijuu_social_insurance_certificate | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_kyoju | eijuu_assets | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 |  |
| eijuu_work_kyoiku | eijuu_occupation | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 | 就業状況で該当する区分を選ぶ。対象者が複数（申請人・扶養者等）の場合、区分が人ごとに違い得るかは原文に明記なし。 |
| eijuu_work_kyoiku | eijuu_resident_tax_certificate | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 選択は課税証明書の行と納税証明書の行の間（留意事項欄が両行にまたがる結合セル）。「課税（又は非課税）」は選択肢ではない。 |
| eijuu_work_kyoiku | eijuu_social_insurance_receipt | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_kyoiku | eijuu_social_insurance_certificate | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_kyoiku | eijuu_assets | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 |  |
| eijuu_work_kenkyu | eijuu_occupation | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 | 就業状況で該当する区分を選ぶ。対象者が複数（申請人・扶養者等）の場合、区分が人ごとに違い得るかは原文に明記なし。 |
| eijuu_work_kenkyu | eijuu_resident_tax_certificate | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 選択は課税証明書の行と納税証明書の行の間（留意事項欄が両行にまたがる結合セル）。「課税（又は非課税）」は選択肢ではない。 |
| eijuu_work_kenkyu | eijuu_social_insurance_receipt | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_kenkyu | eijuu_social_insurance_certificate | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_kenkyu | eijuu_assets | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 |  |
| eijuu_work_iryo | eijuu_occupation | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 | 就業状況で該当する区分を選ぶ。対象者が複数（申請人・扶養者等）の場合、区分が人ごとに違い得るかは原文に明記なし。 |
| eijuu_work_iryo | eijuu_resident_tax_certificate | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 選択は課税証明書の行と納税証明書の行の間（留意事項欄が両行にまたがる結合セル）。「課税（又は非課税）」は選択肢ではない。 |
| eijuu_work_iryo | eijuu_social_insurance_receipt | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_iryo | eijuu_social_insurance_certificate | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_iryo | eijuu_assets | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 |  |
| eijuu_work_kaigo | eijuu_occupation | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 | 就業状況で該当する区分を選ぶ。対象者が複数（申請人・扶養者等）の場合、区分が人ごとに違い得るかは原文に明記なし。 |
| eijuu_work_kaigo | eijuu_resident_tax_certificate | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 選択は課税証明書の行と納税証明書の行の間（留意事項欄が両行にまたがる結合セル）。「課税（又は非課税）」は選択肢ではない。 |
| eijuu_work_kaigo | eijuu_social_insurance_receipt | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_kaigo | eijuu_social_insurance_certificate | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_kaigo | eijuu_assets | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 |  |
| eijuu_work_geijutsu | eijuu_occupation | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 | 就業状況で該当する区分を選ぶ。対象者が複数（申請人・扶養者等）の場合、区分が人ごとに違い得るかは原文に明記なし。 |
| eijuu_work_geijutsu | eijuu_resident_tax_certificate | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 選択は課税証明書の行と納税証明書の行の間（留意事項欄が両行にまたがる結合セル）。「課税（又は非課税）」は選択肢ではない。 |
| eijuu_work_geijutsu | eijuu_social_insurance_receipt | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_geijutsu | eijuu_social_insurance_certificate | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_geijutsu | eijuu_assets | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 |  |
| eijuu_work_shukyo | eijuu_occupation | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 | 就業状況で該当する区分を選ぶ。対象者が複数（申請人・扶養者等）の場合、区分が人ごとに違い得るかは原文に明記なし。 |
| eijuu_work_shukyo | eijuu_resident_tax_certificate | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 選択は課税証明書の行と納税証明書の行の間（留意事項欄が両行にまたがる結合セル）。「課税（又は非課税）」は選択肢ではない。 |
| eijuu_work_shukyo | eijuu_social_insurance_receipt | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_shukyo | eijuu_social_insurance_certificate | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_shukyo | eijuu_assets | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 |  |
| eijuu_work_hodo | eijuu_occupation | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 | 就業状況で該当する区分を選ぶ。対象者が複数（申請人・扶養者等）の場合、区分が人ごとに違い得るかは原文に明記なし。 |
| eijuu_work_hodo | eijuu_resident_tax_certificate | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 選択は課税証明書の行と納税証明書の行の間（留意事項欄が両行にまたがる結合セル）。「課税（又は非課税）」は選択肢ではない。 |
| eijuu_work_hodo | eijuu_social_insurance_receipt | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_hodo | eijuu_social_insurance_certificate | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_hodo | eijuu_assets | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 |  |
| eijuu_work_houmu | eijuu_occupation | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 | 就業状況で該当する区分を選ぶ。対象者が複数（申請人・扶養者等）の場合、区分が人ごとに違い得るかは原文に明記なし。 |
| eijuu_work_houmu | eijuu_resident_tax_certificate | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 選択は課税証明書の行と納税証明書の行の間（留意事項欄が両行にまたがる結合セル）。「課税（又は非課税）」は選択肢ではない。 |
| eijuu_work_houmu | eijuu_social_insurance_receipt | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_houmu | eijuu_social_insurance_certificate | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_houmu | eijuu_assets | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 |  |
| eijuu_work_kogyo | eijuu_occupation | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 | 就業状況で該当する区分を選ぶ。対象者が複数（申請人・扶養者等）の場合、区分が人ごとに違い得るかは原文に明記なし。 |
| eijuu_work_kogyo | eijuu_resident_tax_certificate | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 選択は課税証明書の行と納税証明書の行の間（留意事項欄が両行にまたがる結合セル）。「課税（又は非課税）」は選択肢ではない。 |
| eijuu_work_kogyo | eijuu_social_insurance_receipt | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_kogyo | eijuu_social_insurance_certificate | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/eijuu-checklist-work_001422070.xlsx | 済 | 案内ページ(eijuu1_2026-10-24.txt 135行)は「申請時に事業主である場合」に直近の事業主期間分を求めており、一覧表の「直近の期間に事業主の期間がある方」と対象の書き方が違う。ページには健保組合の場合の追加書類の注もある |
| eijuu_work_kogyo | eijuu_assets | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/eijuu-checklist-teijusha_001422067.xlsx | 済 |  |
| kaigo_renewal | resident_tax_certificates | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/nursingcare_2026-10-18.txt | 済 | 原文は原則「各１通」。両方の事項が1枚に記載されている場合に限り一方でよい（無条件のラジオにしない） |
| houmu_kaikei_change | legal_accounting_license | 該当する場合を選ぶ | 1つ（ラジオ） | 11 | docs/official/legalaccountingservices_2026-10-18.txt | 済 | 資格の選択で出す写しが変わる。認定・変更・取得の節で同文。 |
| houmu_kaikei_coe | legal_accounting_license | 該当する場合を選ぶ | 1つ（ラジオ） | 11 | docs/official/legalaccountingservices_2026-10-18.txt | 済 | 資格の選択で出す写しが変わる。認定・変更・取得の節で同文。 |
| professor_renewal | resident_tax_certificates | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/professor-renewal-checksheet_001368411.pdf | 済 | 原文は原則「各１通」。両方の事項が1枚に記載されている場合に限り一方でよい（無条件のラジオにしない）。研究・教育・芸術のチェックシート、技能の案内ページにも同文あり |
| iryo_change | medical_license_other | 選択ではない（条件のみ） | — | 0 | docs/official/medicalservices_2026-10-18.txt | 済 | いずれかは申請人の保有資格の列挙で、出す書類は免状等の写し1通。資格選択UIを設けるならcriteriaChoiceとも読める |
| iryo_coe | medical_license_other | 選択ではない（条件のみ） | — | 0 | docs/official/medicalservices_2026-10-18.txt | 済 | いずれかは申請人の保有資格の列挙で、出す書類は免状等の写し1通。資格選択UIを設けるならcriteriaChoiceとも読める |
| kenkyu_renewal | resident_tax_certificates | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/professor-renewal-checksheet_001368411.pdf | 済 | 原文は原則「各１通」。両方の事項が1枚に記載されている場合に限り一方でよい（無条件のラジオにしない）。研究・教育・芸術のチェックシート、技能の案内ページにも同文あり |
| kenkyu_change | business_description | 書類を選ぶ | 必要な数は原文で未確認（チェック） | 3 | docs/official/skilledlabor-other_2026-10-18.txt | 未 | 技能は原文で確認できる（次のいずれか、(1)〜(3)。調理師のページも同じ）。研究は食い違い: researcher_2026-10-18.txtは見出しに「いずれか」がなく(1)〜(3)、研究のチェックシート(例 001460239)は「 |
| kenkyu_coe | business_description | 書類を選ぶ | 必要な数は原文で未確認（チェック） | 3 | docs/official/skilledlabor-other_2026-10-18.txt | 未 | 技能は原文で確認できる（次のいずれか、(1)〜(3)。調理師のページも同じ）。研究は食い違い: researcher_2026-10-18.txtは見出しに「いずれか」がなく(1)〜(3)、研究のチェックシート(例 001460239)は「 |
| education_renewal | resident_tax_certificates | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/professor-renewal-checksheet_001368411.pdf | 済 | 原文は原則「各１通」。両方の事項が1枚に記載されている場合に限り一方でよい（無条件のラジオにしない）。研究・教育・芸術のチェックシート、技能の案内ページにも同文あり |
| education_change | career_documents | 書類を選ぶ | 1つ（ラジオ） | 4 | docs/official/kyoiku_2026-10-24.txt | 済 | 選択は(2)のみ。(1)履歴書は別に必須。専攻科修了証明は卒業証明の※注記。instructor-coe/changeチェックシートも同旨。 |
| education_coe | career_documents | 書類を選ぶ | 1つ（ラジオ） | 4 | docs/official/kyoiku_2026-10-24.txt | 済 | 選択は(2)のみ。(1)履歴書は別に必須。専攻科修了証明は卒業証明の※注記。instructor-coe/changeチェックシートも同旨。 |
| hodo_renewal | resident_tax_certificates | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/hodo_2026-10-24.txt | 済 | 各1通が原則で、1つの証明書に総所得と納税状況の両方が記載されている場合に限りいずれか一方でよい。常時ラジオ表示にすると誤り。特定研究・特定情報の更新はdesignatedactivities07(119行)・08(116行)に同文。 |
| hodo_renewal | activity_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/hodo_2026-10-24.txt | 済 | 更新のチェックシート(001365760)ではこの書類はカテゴリー２のみ。 |
| hodo_change | activity_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/hodo_2026-10-24.txt | 済 |  |
| hodo_coe | activity_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/hodo_2026-10-24.txt | 済 |  |
| artist_renewal | activity_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 2 | docs/official/geijutsu_2026-10-18.txt | 済 |  |
| artist_renewal | resident_tax_certificates | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/professor-renewal-checksheet_001368411.pdf | 済 | 原文は原則「各１通」。両方の事項が1枚に記載されている場合に限り一方でよい（無条件のラジオにしない）。研究・教育・芸術のチェックシート、技能の案内ページにも同文あり |
| artist_change | activity_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 2 | docs/official/geijutsu_2026-10-18.txt | 済 |  |
| artist_change | artistic_achievements | 書類を選ぶ | 1つ（ラジオ） | 5 | docs/official/geijutsu_2026-10-18.txt | 済 | 選択は(2)のみ。(1)活動歴の履歴書は別に必要。 |
| artist_coe | activity_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 2 | docs/official/geijutsu_2026-10-18.txt | 済 |  |
| artist_coe | artistic_achievements | 書類を選ぶ | 1つ（ラジオ） | 5 | docs/official/geijutsu_2026-10-18.txt | 済 | 選択は(2)のみ。(1)活動歴の履歴書は別に必要。 |
| shukyo_renewal | resident_tax_certificates | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/religiousactivities-renewal-checksheet_001365799.pdf | 済 | 原文は原則「各１通」。両方の事項が1枚に記載されている場合に限り一方でよい（無条件のラジオにしない） |
| gino_renewal | resident_tax_certificates | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/professor-renewal-checksheet_001368411.pdf | 済 | 原文は原則「各１通」。両方の事項が1枚に記載されている場合に限り一方でよい（無条件のラジオにしない）。研究・教育・芸術のチェックシート、技能の案内ページにも同文あり |
| gino_change | business_description | 書類を選ぶ | 必要な数は原文で未確認（チェック） | 3 | docs/official/skilledlabor-other_2026-10-18.txt | 未 | 技能は原文で確認できる（次のいずれか、(1)〜(3)。調理師のページも同じ）。研究は食い違い: researcher_2026-10-18.txtは見出しに「いずれか」がなく(1)〜(3)、研究のチェックシート(例 001460239)は「 |
| gino_coe | business_description | 書類を選ぶ | 必要な数は原文で未確認（チェック） | 3 | docs/official/skilledlabor-other_2026-10-18.txt | 未 | 技能は原文で確認できる（次のいずれか、(1)〜(3)。調理師のページも同じ）。研究は食い違い: researcher_2026-10-18.txtは見出しに「いずれか」がなく(1)〜(3)、研究のチェックシート(例 001460239)は「 |
| kigyonai_renewal | resident_tax_certificates | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/intracompanytransferee-change-notice-202604_001457117.pdf | 済 | 原文は原則「各１通」。両方の事項が1枚に記載されている場合に限り一方でよい（無条件のラジオにしない）。提出できない場合は代替資料あり |
| kigyonai_change | activity_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/intracompanytransferee_2026-10-18.txt | 済 | (1)の2書類の関係と、(3)内の会社／会社以外の別は下位の分岐 |
| kigyonai_change | workplace_relation_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/intracompanytransferee_2026-10-18.txt | 済 |  |
| kigyonai_change | previous_workplace_existence | 書類を選ぶ | 必要な数は原文で未確認（チェック） | 2 | docs/official/intracompanytransferee_2026-10-18.txt | 未 | 案内ページもチェックシートも見出しに「いずれか」がなく(1)(2)を並べるだけ。1つでよいかは読み取れない。規則名の「次のいずれか」は原文にない |
| kigyonai_change | business_description | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/intracompanytransferee-change-notice-202604_001457117.pdf | 済 | (3)登記事項証明書は令和8年4月の変更案内で取り消し線により削除され、別の必須行になった。案内ページの控え(2026-10-18)では番号なしの別行 |
| kigyonai_coe | activity_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/intracompanytransferee_2026-10-18.txt | 済 | (1)の2書類の関係と、(3)内の会社／会社以外の別は下位の分岐 |
| kigyonai_coe | workplace_relation_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/intracompanytransferee_2026-10-18.txt | 済 |  |
| kigyonai_coe | previous_workplace_existence | 書類を選ぶ | 必要な数は原文で未確認（チェック） | 2 | docs/official/intracompanytransferee_2026-10-18.txt | 未 | 案内ページもチェックシートも見出しに「いずれか」がなく(1)(2)を並べるだけ。1つでよいかは読み取れない。規則名の「次のいずれか」は原文にない |
| kigyonai_coe | business_description | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/intracompanytransferee-change-notice-202604_001457117.pdf | 済 | (3)登記事項証明書は令和8年4月の変更案内で取り消し線により削除され、別の必須行になった。案内ページの控え(2026-10-18)では番号なしの別行 |
| tokuteiginou1_renewal | ssw_obligation_pledge | 選択ではない（条件のみ） | — | 0 | docs/official/tokuteiginou1-renewal-table1_001472573.xlsx | 済 | 項番は表ごとに異なる（1号変更は9・11・13・15など）。前回申請で誓約した場合も必要との別の注記がある |
| tokuteiginou1_change | ssw_obligation_pledge | 選択ではない（条件のみ） | — | 0 | docs/official/tokuteiginou1-renewal-table1_001472573.xlsx | 済 | 項番は表ごとに異なる（1号変更は9・11・13・15など）。前回申請で誓約した場合も必要との別の注記がある |
| tokuteiginou2_renewal | ssw_obligation_pledge | 選択ではない（条件のみ） | — | 0 | docs/official/tokuteiginou1-renewal-table1_001472573.xlsx | 済 | 項番は表ごとに異なる（1号変更は9・11・13・15など）。前回申請で誓約した場合も必要との別の注記がある |
| tokuteiginou2_change | ssw_obligation_pledge | 選択ではない（条件のみ） | — | 0 | docs/official/tokuteiginou1-renewal-table1_001472573.xlsx | 済 | 項番は表ごとに異なる（1号変更は9・11・13・15など）。前回申請で誓約した場合も必要との別の注記がある |
| tokuteiginou_renewal | ssw_obligation_pledge | 選択ではない（条件のみ） | — | 0 | docs/official/tokuteiginou1-renewal-table1_001472573.xlsx | 済 | 項番は表ごとに異なる（1号変更は9・11・13・15など）。前回申請で誓約した場合も必要との別の注記がある |
| tokuteiginou_change | ssw_obligation_pledge | 選択ではない（条件のみ） | — | 0 | docs/official/tokuteiginou1-renewal-table1_001472573.xlsx | 済 | 項番は表ごとに異なる（1号変更は9・11・13・15など）。前回申請で誓約した場合も必要との別の注記がある |
| ginou_jisshu_change | resident_tax_certificates | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/ginoujisshu_2026-10-24.txt | 済 | 各1通が原則で、1つの証明書に総所得と納税状況の両方が記載されている場合に限りいずれか一方でよい。常時ラジオ表示にすると誤り。 |
| ginou_jisshu_renewal | resident_tax_certificates | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/ginoujisshu_2026-10-24.txt | 済 | 各1通が原則で、1つの証明書に総所得と納税状況の両方が記載されている場合に限りいずれか一方でよい。常時ラジオ表示にすると誤り。 |
| kenshu_coe | return_duty_proof | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/kenshu_2026-10-24.txt | 済 |  |
| bunka_katsudo_renewal | bunka_expense_capacity | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/bunkakatsudo1_2026-12-05.txt | 済 | 選択肢は(1)本人支弁の場合の中だけ。(2)本人以外の支弁は列挙資料で別扱い(選択に含めない)。全体を単純なラジオにすると(2)が落ちる。 |
| bunka_katsudo_change | bunka_achievements | 書類を選ぶ | 1つ（ラジオ） | 5 | docs/official/bunkakatsudo1_2026-12-05.txt | 済 |  |
| bunka_katsudo_change | bunka_expense_capacity | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/bunkakatsudo1_2026-12-05.txt | 済 | 選択肢は(1)本人支弁の場合の中だけ。(2)本人以外の支弁は列挙資料で別扱い(選択に含めない)。全体を単純なラジオにすると(2)が落ちる。 |
| bunka_katsudo_change | bunka_expert_career | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/bunkakatsudo2_2026-12-05.txt | 済 |  |
| bunka_katsudo_coe | bunka_achievements | 書類を選ぶ | 1つ（ラジオ） | 5 | docs/official/bunkakatsudo1_2026-12-05.txt | 済 |  |
| bunka_katsudo_coe | bunka_expense_capacity | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/bunkakatsudo1_2026-12-05.txt | 済 | 選択肢は(1)本人支弁の場合の中だけ。(2)本人以外の支弁は列挙資料で別扱い(選択に含めない)。全体を単純なラジオにすると(2)が落ちる。 |
| bunka_katsudo_coe | bunka_expert_career | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/bunkakatsudo2_2026-12-05.txt | 済 |  |
| tokutei_kenkyu_renewal | activity_documents | 書類を選ぶ | 1つ（ラジオ） | 4 | docs/official/designatedactivities07_2026-10-18.txt | 済 |  |
| tokutei_kenkyu_renewal | resident_tax_certificates | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/hodo_2026-10-24.txt | 済 | 各1通が原則で、1つの証明書に総所得と納税状況の両方が記載されている場合に限りいずれか一方でよい。常時ラジオ表示にすると誤り。特定研究・特定情報の更新はdesignatedactivities07(119行)・08(116行)に同文。 |
| tokutei_kenkyu_change | activity_documents | 書類を選ぶ | 1つ（ラジオ） | 4 | docs/official/designatedactivities07_2026-10-18.txt | 済 |  |
| tokutei_kenkyu_change | resident_tax_certificates | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/designatedactivities07_2026-10-18.txt | 済 | 原文は原則「各１通」。両方の事項が1枚に記載されている場合に限り一方でよい（無条件のラジオにしない） |
| tokutei_kenkyu_coe | activity_documents | 書類を選ぶ | 1つ（ラジオ） | 4 | docs/official/designatedactivities07_2026-10-18.txt | 済 |  |
| daigaku_sotsugyo_renewal | resident_tax_certificates | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/designatedactivities11_2026-10-18.txt | 済 | 各1通が原則で、1つの証明書に総所得と納税状況の両方が記載されている場合に限りいずれか一方でよい。常時ラジオ表示にすると誤り。原文193行は「いずか一方」(誤字)。 |
| daigaku_sotsugyo_change | education_documents | 該当する場合を選ぶ | 必要な数は原文で未確認（チェック） | 3 | docs/official/designatedactivities11_2026-10-18.txt | 未 | 原文の見出しに「いずれか」も数も無く、(1)～(3)の区分のみ。(2)はア・イの両方を列挙。入力名の「次のいずれか」は原文に無い。 |
| daigaku_sotsugyo_change | business_description | 書類を選ぶ | 1つ（ラジオ） | 4 | docs/official/designatedactivities11_2026-10-18.txt | 済 |  |
| daigaku_sotsugyo_coe | education_documents | 該当する場合を選ぶ | 必要な数は原文で未確認（チェック） | 3 | docs/official/designatedactivities11_2026-10-18.txt | 未 | 原文の見出しに「いずれか」も数も無く、(1)～(3)の区分のみ。(2)はア・イの両方を列挙。入力名の「次のいずれか」は原文に無い。 |
| daigaku_sotsugyo_coe | business_description | 書類を選ぶ | 1つ（ラジオ） | 4 | docs/official/designatedactivities11_2026-10-18.txt | 済 |  |
| tokutei_joho_renewal | activity_documents | 書類を選ぶ | 1つ（ラジオ） | 4 | docs/official/designatedactivities08_2026-10-18.txt | 済 |  |
| tokutei_joho_renewal | resident_tax_certificates | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/hodo_2026-10-24.txt | 済 | 各1通が原則で、1つの証明書に総所得と納税状況の両方が記載されている場合に限りいずれか一方でよい。常時ラジオ表示にすると誤り。特定研究・特定情報の更新はdesignatedactivities07(119行)・08(116行)に同文。 |
| tokutei_joho_change | activity_documents | 書類を選ぶ | 1つ（ラジオ） | 4 | docs/official/designatedactivities08_2026-10-18.txt | 済 |  |
| tokutei_joho_change | resident_tax_certificates | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/designatedactivities08_2026-10-18.txt | 済 | 原文は原則「各１通」。両方の事項が1枚に記載されている場合に限り一方でよい（無条件のラジオにしない） |
| tokutei_joho_coe | activity_documents | 書類を選ぶ | 1つ（ラジオ） | 4 | docs/official/designatedactivities08_2026-10-18.txt | 済 |  |
| tokutei_kenkyu_acquisition | activity_documents | 書類を選ぶ | 1つ（ラジオ） | 4 | docs/official/designatedactivities07_2026-10-18.txt | 済 |  |
| tokutei_kenkyu_acquisition | resident_tax_certificates | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/designatedactivities07_2026-10-18.txt | 済 | 原文は原則「各１通」。両方の事項が1枚に記載されている場合に限り一方でよい（無条件のラジオにしない） |
| daigaku_sotsugyo_acquisition | education_documents | 該当する場合を選ぶ | 必要な数は原文で未確認（チェック） | 3 | docs/official/designatedactivities11_2026-10-18.txt | 未 | 原文の見出しに「いずれか」も数も無く、(1)～(3)の区分のみ。(2)はア・イの両方を列挙。入力名の「次のいずれか」は原文に無い。 |
| daigaku_sotsugyo_acquisition | business_description | 書類を選ぶ | 1つ（ラジオ） | 4 | docs/official/designatedactivities11_2026-10-18.txt | 済 |  |
| tokutei_joho_acquisition | activity_documents | 書類を選ぶ | 1つ（ラジオ） | 4 | docs/official/designatedactivities08_2026-10-18.txt | 済 |  |
| tokutei_joho_acquisition | resident_tax_certificates | 書類を選ぶ | 原則両方・1通に両方の記載があれば一方（チェック） | 2 | docs/official/designatedactivities08_2026-10-18.txt | 済 | 原文は原則「各１通」。両方の事項が1枚に記載されている場合に限り一方でよい（無条件のラジオにしない） |

## 247 件の外で足したもの（技術・人文知識・国際業務・経営・管理）

書類名・注記に「いずれか」が無いが、原文は「次のいずれか」等で選択肢を持つもの。23 件。

| 規則集合 | 規則 | 分類 | 必要数 | 選択肢 | 原文 | 原文確認 | メモ |
|---|---|---|---|---|---|---|---|
| gijinkoku_coe | activity_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/gijinkoku_2026-10-18.txt:133 | 済 |  |
| gijinkoku_change | activity_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/gijinkoku_2026-10-18.txt:133 | 済 |  |
| gijinkoku_acquisition | activity_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 3 | docs/official/gijinkoku_2026-10-18.txt:133 | 済 |  |
| gijinkoku_coe | career_documents | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/gijinkoku_2026-10-18.txt:142 | 済 |  |
| gijinkoku_acquisition | career_documents | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/gijinkoku_2026-10-18.txt:142 | 済 |  |
| gijinkoku_coe | business_description | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/gijinkoku_2026-10-18.txt:149 | 済 |  |
| gijinkoku_renewal | business_description | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/gijinkoku_2026-10-18.txt:149 | 済 |  |
| gijinkoku_acquisition | business_description | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/gijinkoku_2026-10-18.txt:149 | 済 |  |
| gijinkoku_change | business_overview | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/gijinkoku_2026-10-18.txt:245 | 済 |  |
| gijinkoku_renewal | withholding_tax_receipts | 書類を選ぶ | 1つ（ラジオ） | 2 | docs/official/gijinkoku_2026-10-18.txt:341 | 済 |  |
| keiei_kanri_coe | business_description | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/businessmanager_2026-10-18.txt:99 | 済 |  |
| keiei_kanri_change | business_description | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/businessmanager_2026-10-18.txt:99 | 済 |  |
| keiei_kanri_acquisition | business_description | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/businessmanager_2026-10-18.txt:99 | 済 |  |
| keiei_kanri_coe | career_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 2 | docs/official/businessmanager_2026-10-18.txt:127 | 済 |  |
| keiei_kanri_change | career_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 2 | docs/official/businessmanager_2026-10-18.txt:127 | 済 |  |
| keiei_kanri_acquisition | career_documents | 該当する場合を選ぶ | 1つ（ラジオ） | 2 | docs/official/businessmanager_2026-10-18.txt:127 | 済 |  |
| keiei_kanri_coe | office_facility_documents | 書類を選ぶ | 必要な数は原文で未確認（チェック） | 3 | docs/official/businessmanager_2026-10-18.txt:110 | 済 | 原文は(1)〜(3)を並べるだけで「いずれか」「すべて」等の数の言葉が無い |
| keiei_kanri_change | office_facility_documents | 書類を選ぶ | 必要な数は原文で未確認（チェック） | 3 | docs/official/businessmanager_2026-10-18.txt:110 | 済 | 原文は(1)〜(3)を並べるだけで「いずれか」「すべて」等の数の言葉が無い |
| keiei_kanri_acquisition | office_facility_documents | 書類を選ぶ | 必要な数は原文で未確認（チェック） | 3 | docs/official/businessmanager_2026-10-18.txt:110 | 済 | 原文は(1)〜(3)を並べるだけで「いずれか」「すべて」等の数の言葉が無い |
| keiei_kanri_coe | business_scale_documents | 書類を選ぶ | 必要な数は原文で未確認（チェック） | 4 | docs/official/businessmanager_2026-10-18.txt:114 | 済 | 原文は(1)〜(3)を並べるだけで「いずれか」「すべて」等の数の言葉が無い |
| keiei_kanri_change | business_scale_documents | 書類を選ぶ | 必要な数は原文で未確認（チェック） | 4 | docs/official/businessmanager_2026-10-18.txt:114 | 済 | 原文は(1)〜(3)を並べるだけで「いずれか」「すべて」等の数の言葉が無い |
| keiei_kanri_acquisition | business_scale_documents | 書類を選ぶ | 必要な数は原文で未確認（チェック） | 4 | docs/official/businessmanager_2026-10-18.txt:114 | 済 | 原文は(1)〜(3)を並べるだけで「いずれか」「すべて」等の数の言葉が無い |
| keiei_kanri_renewal | public_dues_documents | 書類を選ぶ | 該当するものすべて（チェック） | 9 | docs/official/businessmanager_2026-10-18.txt:302 | 済 |  |
| kazokutaizai_coe | family_relationship_proof | 書類を選ぶ | 1つ（ラジオ） | 5 | docs/official/kazokutaizai_2026-10-18.txt | 済 |  |
| kazokutaizai_coe | supporter_income_proof | 該当する場合を選ぶ | 1つ（ラジオ） | 2 | docs/official/kazokutaizai_2026-10-18.txt | 済 | 取得と同じ場合分け。 |
| kazokutaizai_change | family_relationship_proof | 書類を選ぶ | 1つ（ラジオ） | 5 | docs/official/kazokutaizai_2026-10-18.txt | 済 |  |
| kazokutaizai_change | supporter_income_proof | 該当する場合を選ぶ | 1つ（ラジオ） | 2 | docs/official/kazokutaizai_2026-10-18.txt | 済 | 取得と同じ場合分け。 |
| kazokutaizai_renewal | family_relationship_proof | 書類を選ぶ | 1つ（ラジオ） | 5 | docs/official/kazokutaizai_2026-10-18.txt | 済 |  |
| kazokutaizai_renewal | supporter_income_proof | 該当する場合を選ぶ | 1つ（ラジオ） | 2 | docs/official/kazokutaizai_2026-10-18.txt | 済 | 取得と同じ場合分け。 |
| kogyo_renewal | kogyo_activity_period | 書類を選ぶ | 1つ（ラジオ） | 3 | docs/official/kogyo-renewal-checksheet_001399945.pdf | 済 | 在職証明書・雇用契約書の写し・準ずる文書のいずれか。画面の選択欄は未追加（注記の表示のみ）。 |
| hsp_parent_change | hsp_parent_relationship_child | 書類を選ぶ | 必要な数は原文で未確認（チェック） | 0 | docs/official/designatedactivities-hsp-parent_2026-12-06.txt | 未 | 身分関係を示す文書の例示（ア〜オ）。必要な数は原文に書かれていない。画面の選択欄は未追加（注記の表示のみ） |
| hsp_parent_change | hsp_parent_relationship_pregnancy | 書類を選ぶ | 必要な数は原文で未確認（チェック） | 0 | docs/official/designatedactivities-hsp-parent_2026-12-06.txt | 未 | 身分関係を示す文書の例示（ア〜オ）。必要な数は原文に書かれていない。画面の選択欄は未追加（注記の表示のみ） |
| hsp_parent_coe | hsp_parent_relationship_child | 書類を選ぶ | 必要な数は原文で未確認（チェック） | 0 | docs/official/designatedactivities-hsp-parent_2026-12-06.txt | 未 | 身分関係を示す文書の例示（ア〜オ）。必要な数は原文に書かれていない。画面の選択欄は未追加（注記の表示のみ） |
| hsp_parent_coe | hsp_parent_relationship_pregnancy | 書類を選ぶ | 必要な数は原文で未確認（チェック） | 0 | docs/official/designatedactivities-hsp-parent_2026-12-06.txt | 未 | 身分関係を示す文書の例示（ア〜オ）。必要な数は原文に書かれていない。画面の選択欄は未追加（注記の表示のみ） |
| hsp_domestic_finance_coe | hsp_domestic_employer_card | 書類を選ぶ | 必要な数は原文で未確認（チェック） | 0 | docs/official/designatedactivities-hsp-domestic_2026-12-06.txt | 未 | 在留カード又はパスポートの写し等の資料。必要な数は原文に書かれていない。画面の選択欄は未追加（注記の表示のみ） |
| hsp_domestic_finance_coe | hsp_domestic_finance_explanation | 選択ではない（条件のみ） | — | 0 | docs/official/designatedactivities-hsp-domestic_2026-12-06.txt | 済 | いずれかは雇用主の業務の列挙で、出す書類は説明資料1通 |
| hsp_domestic_finance_change | hsp_domestic_finance_explanation | 選択ではない（条件のみ） | — | 0 | docs/official/designatedactivities-hsp-domestic_2026-12-06.txt | 済 | いずれかは雇用主の業務の列挙で、出す書類は説明資料1通 |
| hsp_parent_acquisition | hsp_parent_relationship_child | 書類を選ぶ | 必要な数は原文で未確認（チェック） | 0 | docs/official/designatedactivities-hsp-parent_2026-12-06.txt | 未 | 身分関係を示す文書の例示（ア〜オ）。必要な数は原文に書かれていない。画面の選択欄は未追加（注記の表示のみ） |
| hsp_parent_acquisition | hsp_parent_relationship_pregnancy | 書類を選ぶ | 必要な数は原文で未確認（チェック） | 0 | docs/official/designatedactivities-hsp-parent_2026-12-06.txt | 未 | 身分関係を示す文書の例示（ア〜オ）。必要な数は原文に書かれていない。画面の選択欄は未追加（注記の表示のみ） |
| hsp_domestic_accompany_acquisition | hsp_domestic_employer_card | 書類を選ぶ | 必要な数は原文で未確認（チェック） | 0 | docs/official/designatedactivities-hsp-domestic_2026-12-06.txt | 未 | 在留カード又はパスポートの写し等の資料。必要な数は原文に書かれていない。画面の選択欄は未追加（注記の表示のみ） |
| hsp_domestic_family_acquisition | hsp_domestic_employer_card | 書類を選ぶ | 必要な数は原文で未確認（チェック） | 0 | docs/official/designatedactivities-hsp-domestic_2026-12-06.txt | 未 | 在留カード又はパスポートの写し等の資料。必要な数は原文に書かれていない。画面の選択欄は未追加（注記の表示のみ） |
| hsp_domestic_finance_acquisition | hsp_domestic_employer_card | 書類を選ぶ | 必要な数は原文で未確認（チェック） | 0 | docs/official/designatedactivities-hsp-domestic_2026-12-06.txt | 未 | 在留カード又はパスポートの写し等の資料。必要な数は原文に書かれていない。画面の選択欄は未追加（注記の表示のみ） |
| hsp_domestic_finance_acquisition | hsp_domestic_finance_explanation | 選択ではない（条件のみ） | — | 0 | docs/official/designatedactivities-hsp-domestic_2026-12-06.txt | 済 | いずれかは雇用主の業務の列挙で、出す書類は説明資料1通 |
| hsp_domestic_special_acquisition | hsp_domestic_employer_card | 書類を選ぶ | 必要な数は原文で未確認（チェック） | 0 | docs/official/designatedactivities-hsp-domestic_2026-12-06.txt | 未 | 在留カード又はパスポートの写し等の資料。必要な数は原文に書かれていない。画面の選択欄は未追加（注記の表示のみ） |
