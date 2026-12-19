# FINE SENSE

渋谷・神南の架空ヘアサロンのトップページとHair Menuページ。HTML / CSS / JavaScriptのみで動き、ビルドや外部ライブラリーは不要です。`index.html`をブラウザーで開いてください。ロゴにはTitillium Webを使用し、`assets/fonts`内のWOFF2（Latin・300/400）をサイト内から配信しています。ライセンスは同フォルダの`OFL-Titillium-Web.txt`に同梱しています。

- PC向けの写真主体のデザイン。小さい画面用レイアウトもあります。
- Hair Menuは`hair-menu.html`へ、それ以外のナビゲーションはトップ内の各紹介セクションへ移動します。
- `hair-menu.css`はメニューページ専用のスタイルです。料金はカット税込7,500円を基準に設定し、カット別・単品利用・ロング料金を明記しています。
- RESERVEはナビ下・ページ下部とも、その場で予約案内のサンプルダイアログを表示します。実際の予約送信は行いません。
- Newsはクリックで開閉します。
- 電話番号03-0000-0000、所在地、料金、スタッフ、営業情報は仮の内容です。
- メイン画像はユーザー指定画像、Stylesは会話で生成した4枚を使用しています。PCでは4列、小さい画面では2列または1列で表示します。
- 参考：https://orb-salon.com/ （参考サイトの画像・文章・コードは転載していません。）
- メニュー構成の参考：https://orb-salon.com/hair-menu/
- `styles.html`はPCで4列×3段、全12枚のStyles一覧です。トップページのStylesは4枚のままです。画像をクリックすると、大きめの写真・特徴・カラー・担当者・スタイリングのコツをモーダルで表示します。閉じるボタン、背景クリック、Escキーで戻れます。
- `styles-page.css`と`style-gallery.js`がStyles一覧専用のファイルです。参考：https://orb-salon.com/styling/

今後、各セクションを個別ページやWordPressテンプレートに分割できます。

配信時は各ページ専用の圧縮CSS（`index.min.css`、`hair-menu.min.css`、`styles-page.min.css`）を読み込みます。元の`styles.css`、`style-modal.css`、`hair-menu.css`、`styles-page.css`を編集したら、プロジェクトフォルダで`node build-css.mjs`を実行してください。編集しながら自動生成する場合は`node build-css.mjs --watch`を使います。追加のパッケージのインストールは不要です。元のファイル順序を保って結合し、コメントと余分な空白だけを削減します。

ヒーロー写真はPC用1920px・スマホ用900pxのWebPを`picture`で切り替えます（768px以下はスマホ用）。初期読み込みでは1枚目を優先し、2・3枚目は`template`に入れ、ページ読み込み後の空き時間に順番に読み込みます。デコードが終わった写真だけをスライドに追加します。自動再生の間隔は3.3秒で、写真が未準備の場合は現在の画像を表示し続けます。


### OGPの公開時設定

店内画像の共有用画像は `assets/ogp-salon.jpg`（1200×630px）です。3ページにOGPとXカードのメタ情報を設定しています。公開先は https://gnipeli-byte.github.io/FINE-SENSE_static/ です。OGP画像は絶対URLに設定し、`og:url` とcanonicalは各ページの公開URLに設定しています。ファビコンは `assets/favicon.svg` と `assets/favicon.ico` を使用します。ローカルの127.0.0.1やファイルURLではSNSから画像を取得できません。
