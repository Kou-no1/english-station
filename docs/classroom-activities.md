# 小学校英語アクティビティ・ライブラリー A1
2026-12-11。マスターv2.7の目的別ナビ・対話を通した学習・既存資産活用に対応。SALADの秘密注文カードと相互確認を参考に、独自の情報差ペアカードを12件実装。20件は授業ガイド（専用ミニゲームではない）、1件は既存SALADへのリンク。すべて独自の活動手順・表現・カードデータで、教科書の本文・問題・音声・紙面の転載なし。

学年・活動形態・技能・時間・英日検索。個別単元配当は目安。Let's Try! 1の目次とLet's Try! 2 Unit 7指導案例の表現に対応する一部を登録。6社の公開資料ページは確認したが教科書本文、全年間計画、指導書・副読本全文は未照合。次は資料ごとに版・単元番号・主な表現・CAN-DO・対応活動ID・確認日・照合状態を登録し、未確認を準拠と表示しない。

ペアミッションは画面上の秘密カードを隠し、質問と答えを実際に対面で交換する。受信画面に送り手の選択は描画しない。比較後に役割交代。発音採点・個人情報・クラウド・既存記録変更なし。専用画像は未制作（次段階）。Web Speechは端末内英語音声に限定。外部SALADはネット接続が必要。サービスワーカーは activities.html と index.html を別々にキャッシュ。未公開開発ブランチのみ。

## 参照資料（2026-12-11、公開ページ確認）
- [文部科学省・学習指導要領解説・研修資料](https://www.mext.go.jp/a_menu/kokusai/gaikokugo/index_00005.htm)
- [文部科学省・授業動画](https://www.mext.go.jp/a_menu/kokusai/gaikokugo/index_00004.htm)
- [Let's Try! / We Can! 音声リンク一覧](https://www.mext.go.jp/a_menu/kokusai/gaikokugo/1387503_00001.htm)
- [Let's Try! 1 指導編（単元目次）](https://www.mext.go.jp/component/b_menu/shingi/toushin/__icsFiles/afieldfile/2017/12/12/1395221_01.pdf)
- [Let's Try! 2 Unit 7 指導案例](https://www.mext.go.jp/component/b_menu/shingi/toushin/__icsFiles/afieldfile/2018/08/22/1395223_0407.pdf)
- [東京書籍 NEW HORIZON Elementary / My Picture Dictionary](https://www.tokyo-shoseki.co.jp/product/textbook/e/13/)
- [開隆堂 Junior Sunshine](https://www.kairyudo.co.jp/2024/english/)
- [光村 Here We Go!](https://www.mitsumura-tosho.co.jp/kyokasho/s-eigo)
- [三省堂 CROWN Jr.](https://tb.sanseido-publ.co.jp/e-school/06cj/)
- [教育出版 ONE WORLD Smiles](https://www.kyoiku-shuppan.co.jp/textbook/shou/gaikokugo/document/docu5/r6plan.html)
- [啓林館 Blue Sky elementary](https://www.shinko-keirin.co.jp/keirinkan/sho_r6/eigo/curriculum.html)
- [教育出版 小学校英語アクティビティ集（書籍紹介）](https://www.kyoiku-shuppan.co.jp/book/book/cate5/cate519/post-88.html)
- [SALAD](https://manamaru.net/salad)

## 次段階
教科書別マップ、絵・操作プレビュー、自由制作型（弁当、服、カード、部屋、旅行）、道案内の地図、聞き取り・音声・授業用投影、紙の活動カードと解答・指導ガイド。教師・児童で実施し、誤解・操作・所要時間を評価する。商品化・公開は別途。

## A2：児童の直感操作（2026-12-11）
児童用13件のカード一覧（12端末内＋SALAD）と先生用全33件の検索を分離。児童の初期画面に細かな検索条件を並べない。1操作でペアミッション開始。カードを1枚ずつ選択・隠す・対面で英語を聞く・選ぶ・次のカード、最後に3枚の比較と役割交代。送り手の秘密と音声ボタンを受信・受け渡し画面に表示しない。忘れたときは端末の受け渡しを挟んで送り手のみ再確認。質問の意味・選択肢・英語のお手本、聞き直し表現を提示。短い返答を歓迎し、発音採点なし。色・時計・文字など正確なコード描画と端末依存の暫定絵記号（一部は文字のみ）を使用。専用GPT Images原画は未制作。前回の回帰84件合格、オフラインブラウザ試験のHTTP配信許可リストに2新規ファイルがなくSW初期登録が失敗したため許可リストを修正し、オフライン直接遷移・4画面幅・受け渡し・役割交代を追加検証。実際の児童の操作・学習効果、絵の理解、実端末の音声は未検証。


## A3：つくった作品を見比べる（2026-12-11）
A2の回帰・ブラウザ・オフライン試験は成功。4つの既存ペア活動（badge/smoothie/outfit/lunch）に選択と同時に変化する作品プレビューを追加。バッジの形・色・個数と果物の個数は同じcanonicalデータで描画し、服種・色・小物・ランチの3区画を反映。未選択は「まだ」と表示、数量確定前の例示は区別。カード一覧は完成例、送り手・受信者は自分の選択のみ、handoff/passback/reviewpassでは作品非表示、終了後だけ2作品を並べる。データID・保存キー・既存教材33件は維持。食材・小物の暫定絵記号を含み、GPT Images専用原画は未制作、ドラッグ配置や児童の実利用検証は未実施。テストは全組合せの状態一致・秘密の表示制御・役割交代・320pxでの4作品比較を追加。学習効果や実教室での直感性は断定しない。


## A4：お部屋デザイナー（2026-12-11）
A3の最終コミット b72b599 は自動回帰・ブラウザ・オフライン試験合格。新規room-designerを追加（既存33件は維持、合計34件・ペア13件・作品づくり5件）。3つの独立した正面視点の家具区画（机＋ボール、いす＋本、箱＋ロボット）で9つの配置候補・27通りの部屋を構成。on/under/next to/in/to the left of/to the right of。選択カード、途中の作品、結果で同じ位置データを参照し、秘密は受け渡し・受信側に表示しない。左右は画面を見る人の向き。英語と短い和訳、既存の端末音声・役割交代・先生用検索を利用。コード描画で幾何の正確性を保つ。特定教科書の学年配当、専門家レビュー、実教室での理解、専用GPT Images原画、自由ドラッグ配置は未確認・未実施。回帰試験は27通りの組合せ・位置境界・検索、ブラウザ試験は4幅で選択・秘密・完成図・役割交代を追加。既存保存形式・公開先は変更しない。
