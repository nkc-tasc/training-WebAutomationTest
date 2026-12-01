# WebAutomationTest（テスト自動化練習用サイト）

Playwright / Ranorex などのテスト自動化を練習するための静的サイトです。
ビルド不要のため、GitHub Pages にそのまま配置して公開できます。

業務アプリ風の画面の流れ（会員登録・予約など）は既存の練習サイトに任せ、
このサイトは **1ページ＝1つのテクニック** を集中して練習する補助教材として構成しています。

## フォルダ構成

| ファイル | 内容 |
|---|---|
| index.html | トップページ（カテゴリ別のカード一覧） |
| assets/common.css | 全ページ共通スタイル（サイドバー・ボタン・入力欄など） |
| assets/site.js | ページ一覧データ（トップページのカードとサイドバーを生成。ページ追加時はここを編集） |
| assets/practice.js | 練習用の共通機能（乱数、判定表示） |
| old/ | 改修前のサイト一式（比較用。`old/index.html` から開けます。下記「old フォルダについて」参照） |
| .nojekyll | GitHub Pages で Jekyll 処理を無効にするための空ファイル |

## ページ一覧

| カテゴリ | ファイル | 内容 |
|---|---|---|
| 操作 | TableButtonSelect.html | 指示された条件に合う行の「選択」ボタンを押す |
| 操作 | SuggestTest.html | サジェスト候補から値を選択して確定する |
| 操作 | DragDropTitleTest.html | タイトルのドラッグ＆ドロップでカードを並べ替える |
| 操作 | MouseKeyboardTest.html | ダブルクリック・右クリック・ホバー・ツールチップ・ショートカットキー |
| 待機・遷移 | AutoUpdateTest.html | 数秒後にトップページへ自動遷移する |
| 待機・遷移 | ProgressTest.html | しばらくするとプログレス表示が削除され、完了表示に切り替わる |
| 待機・遷移 | WaitConditionsTest.html | 表示・消滅・有効化・文字の変化・値の安定を待つ5つの課題 |
| ダイアログ・ファイル | PromptDialogTest.html | ブラウザの入力ダイアログ（prompt）を操作する |
| ダイアログ・ファイル | DownloadTest.html | 入力テキストを「名前を付けて保存」ダイアログで保存する |
| 要素の特定 | RegexTraining.html | 文章から受注番号を正規表現で抽出して判定する |
| 要素の特定 | FlatDomTableTest.html | tr/td を使わないフラットDOMのテーブル |
| 要素の特定 | DeepTableTest.html | 多重ネストしたテーブルから、条件に合うボタン・値を特定する |
| 要素の特定 | VisibilityTest.html | DOMにはあるが見えない・操作できない要素（非表示・スクロール・オーバーレイ・折りたたみ） |
| 要素の特定 | DynamicIdTest.html | id・class が毎回変わる画面で、ラベルやテキストで要素を特定する |
| 一覧・データ検証 | PagingTableTest.html | ページ送りのある一覧から目的の行を探す・件数を数える |
| 一覧・データ検証 | SortFilterTest.html | 並べ替え・絞り込みの結果を検証する |
| スクリーンショット | LayoutScreenshotTest.html | 4分割レイアウトのスクリーンショット確認 |
| スクリーンショット | DivScreenshotColorTest.html | DIVの色をRGBで変更してスクショ比較する |

## 判定表示

新しいページの判定欄（`.judge`）には、結果に応じて `data-result="ok"` / `data-result="ng"` が付きます。
既存ページも ID はそのままで、同じ属性を追加しています。

- Playwright：`await expect(page.locator('#task1Judge')).toHaveAttribute('data-result', 'ok')`
- Ranorex：`.//div[@id='task1Judge' and @data-result='ok']` の存在を検証

## old フォルダについて

`old/` には、改修前（動きを追加する前）のサイト一式を比較用として残しています。
トップページ下部の「改修前のサイト（old）を見る」リンクから開けます。

新しいバージョンで問題がないことを確認できたら、削除して構いません。削除する場合は次の2点を行ってください。

1. `old/` フォルダを削除する
2. `index.html` の「改修前のサイト（old）を見る」リンク（`<p class="old-link">` の行）と、対応するスタイル（`.old-link`）を削除する
