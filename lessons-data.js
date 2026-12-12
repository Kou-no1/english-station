/* A34: original teaching plans. Timings are suggestions, not proficiency measures. */
(function (root) {
  "use strict";
  const phrase = (en, ja) => ({ en, ja });
  const studio = (id, title, symbol, theme, grades, canDo, phrases, words, brief, first, support) => ({
    id: "studio-" + id, kind: "studio", studioId: id, title, symbol, theme,
    goals: ["describe", "exchange"], gradeSuggestions: grades, canDo,
    href: "activities.html?studio=" + id, phrases, words,
    prep: ["2人に端末1台、または投影用端末1台。", "役割カードA/Bと聞き取りメモを必要な組数だけ印刷。", "最初に使う語を2〜3語選び、作品例を1つ作っておく。"],
    roleA: "つくって伝える人。作品を作り、相手に画面を見せず、一文ずつ伝えます。",
    roleB: "聞いてつくる人。相手の作品を見ずに聞いて作り、必要なときは聞き返します。",
    warmup: "絵を見ながら「" + words.slice(0, 3).join(" / ") + "」を確かめる。知っている語を指さすだけでも参加できる。",
    demo: "先生が作品例の一文を伝える。相手役は聞き返してから操作する。完成後の受け渡しでは作品を隠して端末を渡すところまで見せる。",
    brief, first,
    change: "画面の役割交代・やり直しの操作で、つくって伝える人と聞いてつくる人を交代する。同じ作品のまねでも、別の作品でもよい。",
    improve: "2つの作品を見比べ、違いがあったところを一つ選ぶ。数・色・位置をもう一度短く伝え、聞き直して作り直す。速さや一致数で競わない。",
    reflection: "「伝わったひとこと」「聞き返して役に立ったこと」のどちらかを、言葉・絵・指さしで振り返る。",
    support,
    projection: "投影では秘密の作品を全員に見せない。Aは紙に下書きするか先生の端末だけで作り、投影を一度止めて受け渡す。Bが作る画面だけを投影し、ほかの児童は紙に描いて聞く。",
    observation: ["数や色を、一文ずつ区切る支援が役立った場面は？", "聞き返しを言いやすくするために、次回変えたい場の作り方は？"],
    notePrompt: "聞こえた数・色・ものを、絵や短い言葉でメモしよう。"
  });
  const lessons = [
    studio("pizza", "ピザをつくって伝えよう", "🍕", "food", [3,4,5], "具材と数を短い英語で伝え、相手の注文を確かめる。", [phrase("This is my pizza.", "これはわたしのピザです。"), phrase("It has two tomato slices.", "トマトのスライスが2枚あります。"), phrase("One more time, please.", "もう一度お願いします。")], ["tomato slices", "mushrooms", "olives"], "具材1種類を1〜3個置き、一文だけ紹介する。聞き手は数を指で示す。90秒ほどで役を交代する。", "Aは具材2種類までのピザを作る。完成したら一文ずつ伝え、Bが再現する。ソースも伝えたい組だけ加える。", "最初は具材1種類と数1〜3に絞る。ソースや複数の具材は慣れてから加える。"),
    studio("parfait", "パフェのひみつを届けよう", "🍨", "food", [3,4,5], "好きな具材と数を伝えて、聞いたパフェを作る。", [phrase("This is my parfait.", "これはわたしのパフェです。"), phrase("It has two strawberries.", "いちごが2つあります。"), phrase("It has chocolate sauce.", "チョコソースがかかっています。")], ["strawberries", "blueberries", "chocolate sauce"], "いちごを1〜3個選んで数を伝える。聞き手は紙に丸を描く。交代してもう一度ためす。", "Aは具材2種類までのパフェを作る。具材の種類と数を伝え、Bが再現する。重ねる順序の一致は求めない。", "具材の種類と数を比べる活動。並べる順や盛りつけの同じさは求めない。"),
    studio("bento", "お弁当の中身を紹介しよう", "🍱", "food", [4,5,6], "お弁当の中身を数と一緒に伝え、聞いて確かめる。", [phrase("This is my lunch box.", "これはわたしのお弁当です。"), phrase("It has two rice balls.", "おにぎりが2つあります。"), phrase("It has one piece of fish.", "魚が1切れあります。")], ["rice balls", "pieces of fish", "carrot slices"], "おにぎり1〜3個の弁当を作り、一文伝える。聞き手は聞こえた数だけ指を出す。役を交代する。", "Aは主食とおかずを1種類ずつ選び、数を伝える。Bは聞いた中身を入れる。最後に種類と数を比べる。", "架空の弁当を使う。実際の食事内容やアレルギー、家庭の情報は尋ねない。"),
    studio("dress", "キャラクターの服を紹介しよう", "👕", "everyday", [4,5,6], "服の名前や色を伝えて、キャラクターを着せ替える。", [phrase("This is my character.", "これはわたしのキャラクターです。"), phrase("My character is wearing a red T-shirt.", "赤いTシャツを着ています。"), phrase("My character is wearing sneakers.", "スニーカーをはいています。")], ["a cap", "a red T-shirt", "sneakers"], "上の服を一つ選び、色と服の名前を伝える。聞き手は同じ服を指さす。2人が一度ずつ伝える。", "Aは頭・上の服・下の服・くつから、伝えたいものを選ぶ。Bは一文ずつ聞き、同じ場所に服を選ぶ。", "実際の児童の服装を評価しない。キャラクターの好みは自由に選べる。"),
    studio("room", "お部屋の場所を伝えよう", "🪑", "everyday", [5,6], "家具の名前と位置を伝え、聞いた部屋を作る。", [phrase("This is my room.", "これはわたしの部屋です。"), phrase("There is a bed on the left.", "左にベッドがあります。"), phrase("There is a chair in the center.", "真ん中にいすがあります。")], ["a bed", "a chair", "in the center"], "3×3の真ん中に家具を1つ置いて一文伝える。相手は紙の9マスに印を付ける。役を交代する。", "Aは3×3の部屋に家具を2つ置く。左右は画面を見る向きでそろえ、一か所ずつ伝える。Bが配置し、最後に比べる。", "最初は on the left / in the center / on the right の中央段3マスだけを使う。"),
    studio("robot", "ひみつのロボットを紹介しよう", "🤖", "characters", [4,5,6], "色や体の特徴を伝え、同じロボットを作る。", [phrase("This is my robot.", "これはわたしのロボットです。"), phrase("It is blue.", "青色です。"), phrase("It has two eyes.", "目が2つあります。")], ["blue", "two eyes", "four arms"], "先生が5項目を選んだ見本を用意する。児童は色か目の数を一つ変え、その一文だけ伝え合う。", "Aは色・形・目・腕・足の5項目を選ぶ。最初は色と目だけを重点に伝え、残りはお手本を聞きながら進める。", "完成には5項目の選択が必要。5分では見本を先に作り、1項目の説明に絞る。"),
    studio("monster", "ふしぎなモンスターを伝えよう", "👾", "characters", [4,5,6], "架空の生き物の色や体の数を聞いて伝える。", [phrase("This is my monster.", "これはわたしのモンスターです。"), phrase("Its body is round.", "体は丸い形です。"), phrase("It has three eyes.", "目が3つあります。")], ["purple", "round", "three eyes"], "5項目を選んだ見本の目だけを変え、数を伝える。相手は紙に目を描く。2人が一度ずつ伝える。", "Aは5項目を選んで架空のモンスターを作る。Bに色・形・体の数を一文ずつ伝える。聞き取りにくい語は絵カードを使う。", "実際の人の体について比較や評価をしない。架空のキャラクターの自由な表現を楽しむ。"),
    studio("pet", "ふしぎペットを迎えよう", "🐾", "characters", [4,5,6], "架空のペットの特徴を短い文で紹介する。", [phrase("This is my pet.", "これはわたしのペットです。"), phrase("It is green.", "緑色です。"), phrase("It has two ears.", "耳が2つあります。")], ["green", "two ears", "four legs"], "先生が5項目を選んだ見本を示す。耳の数を1〜3から選び、相手へ一文で伝える。役を交代する。", "Aは色・形・目・耳・足を選ぶ。Bは一文ずつ聞いてペットを再現する。最後は違いも面白さとして紹介する。", "本物の飼育経験は必要ない。見本を指さす、日本語を添える方法も認める。"),
    {
      id:"activity-badge",kind:"activity",activityId:"badge",title:"色と形のバッジを注文しよう",symbol:"★",theme:"everyday",goals:["exchange","listen"],gradeSuggestions:[3,4],canDo:"色・形・数の希望を聞いて確かめる。",href:"activities.html?activity=badge",
      phrases:[phrase("What color do you want?","何色がほしいですか。"),phrase("Red, please.","赤をお願いします。"),phrase("How many?","いくつですか。")],words:["red","a star","two"],
      prep:["端末を2人に1台、または投影用に1台。","赤・青・黄・緑の筆記具か色カード。紙に丸・三角・星を描いておく。"],roleA:"注文する人。色・形・数を選び、英語で伝えます。",roleB:"聞いてつくる人。質問して注文を聞き、バッジを選びます。",
      warmup:"色・形・数を絵で確かめる。赤い星を指さし、声に出すか指で示す。",demo:"先生2役で色の質問→答え→聞き返しを示す。注文を隠して受け渡すところまで見せる。",brief:"紙で色一つだけを注文する。Aが答え、Bが色を示したら役を交代する。",first:"Aが画面で色・形・数を選ぶ。受け渡し後、Bが質問し、Aの答えを聞いて3項目を選ぶ。",change:"役割を交代して新しい注文を作る。質問カードは見ながらでよい。",improve:"二つのバッジを比べ、一つの項目を聞き直して確かめる。速さや正答数で比べない。",reflection:"相手に伝わった色や数を一つ、絵か言葉で残す。",support:"最初は色だけ。形と数は順に加える。",projection:"先生が注文を紙に隠して持ち、児童に質問してもらう。回答の画面だけを投影し、全員は紙に描く。",observation:["質問を始めるために、絵と英文のどちらが役立った？","同時に扱う項目を減らすと参加しやすくなった？"],notePrompt:"聞こえた色・形・数を、バッジの絵にしよう。"
    },
    {
      id:"activity-pizza-shop",kind:"activity",activityId:"pizza-shop",title:"ピザ屋さんで注文しよう",symbol:"🍽",theme:"food",goals:["exchange","listen"],gradeSuggestions:[4,5],canDo:"ソース・具材・数を質問し、注文を聞いて作る。",href:"activities.html?activity=pizza-shop",
      phrases:[phrase("What topping do you want?","どのトッピングがほしいですか。"),phrase("Mushrooms, please.","マッシュルームをお願いします。"),phrase("How many?","いくつですか。")],words:["tomato sauce","mushrooms","three"],prep:["端末を2人に1台、または投影用に1台。","ソース・具材・数の絵カードを確認。実際の食品は使わない。"],roleA:"お客さん。秘密の注文を選び、質問に答えます。",roleB:"店員さん。注文を質問し、聞いたピザを作ります。",
      warmup:"絵を見ながらソース・具材・数を各1つ言う。指さしで選んでもよい。",demo:"先生が店員役で質問し、児童が一語で答える。注文を隠す受け渡しを見せる。",brief:"具材だけの注文を口頭で交互に行う。Mushrooms, please. の後、聞き手が絵を指す。",first:"Aがソース・具材・個数を選ぶ。Bが3つの質問をして、聞いた注文を選ぶ。",change:"店員と客を交代し、別の注文をする。質問カードと音声のお手本を使ってよい。",improve:"注文と出来上がりを比べ、もう一度聞きたい項目を一つ決めて確かめる。",reflection:"お店で使えそうな一言、または助かった聞き返しを選ぶ。",support:"質問を全部覚える必要はない。絵と英文を見ながら一問ずつ進める。",projection:"お客さん役の秘密の注文は紙に持つ。投影は店員の選択画面だけにし、クラス全員が注文を紙にメモする。",observation:["質問カードを置く位置は見やすかった？","数をもう一度確かめる時間を取れた？"],notePrompt:"ソース・具材・数を、絵や短い言葉でメモしよう。"
    },
    {
      id:"activity-town-guide",kind:"activity",activityId:"town-guide",title:"英語でまちを案内しよう",symbol:"↱",theme:"town",goals:["directions","listen"],gradeSuggestions:[5,6],canDo:"短い道案内を聞き、一歩ずつ動きを確かめる。",href:"activities.html?activity=town-guide",
      phrases:[phrase("Go straight.","まっすぐ進んで。"),phrase("Turn left.","左を向いて。"),phrase("Turn right.","右を向いて。"),phrase("One more time, please.","もう一度お願いします。")],words:["straight","left","right"],prep:["端末を2人に1台、または投影用に1台。","紙に5×5のマスと、向きが分かる矢印を用意。動きは画面内で行う。"],roleA:"案内する人。目的地を選び、一つずつ英語で案内します。",roleB:"動かす人。ロボットの向きを確かめ、一つの指示で一度操作します。",
      warmup:"紙の矢印を回して left / right を確認する。Go straight. は1マス前進、Turn はその場で向きを変える。",demo:"先生が2回の指示で動かし、同じ場所でも向きが変わることを見せる。目的地は案内役だけに見せる。",brief:"先生の指示を2〜3回聞き、紙の矢印を動かす。ペアで一度ずつ案内する。目的地到着までは求めない。",first:"Aが目的地を選び、Bへ一つずつ道案内する。Bは操作後に止まり、次の指示を待つ。",change:"案内役と動かす役を交代する。迷ったら案内役だけが経路を見直し、現在位置から再開する。",improve:"どの曲がり角で確かめ直したかを共有する。速い到着ではなく、指示を区切って伝える方法を試す。",reflection:"動きが分かった言葉、聞き直したい言葉を矢印や言葉で残す。",support:"最初は短い経路にする。左右はロボットが向いている方向を基準にする。",projection:"目的地選択中は投影を止める。動かす画面から投影を再開し、全員は紙の矢印で同時に聞く。案内役だけは手元の経路を見る。",observation:["Turn と前進の違いを伝える見本は十分だった？","指示の間に待つ時間は足りた？"],notePrompt:"聞こえた順に、進む・曲がる矢印を描こう。"
    },
    {
      id:"activity-fruit-market",kind:"activity",activityId:"fruit-market",title:"くだもの屋さんで聞こう",symbol:"🍎",theme:"food",goals:["exchange","listen"],gradeSuggestions:[5,6],canDo:"値段を質問し、聞き直しながら買うものを選ぶ。",href:"activities.html?activity=fruit-market",
      phrases:[phrase("How much is it?","いくらですか。"),phrase("It's two hundred yen.","200円です。"),phrase("I'd like this one, please.","これをお願いします。"),phrase("Thank you.","ありがとう。")],words:["one hundred","two hundred","yen"],prep:["端末を2人に1台、または投影用に1台。","紙の値札とメモ。ゲームの予算は500円、実際のお金は使わない。"],roleA:"店員さん。値段を決め、商品の質問に答えます。",roleB:"お客さん。値段を聞いて確かめ、500円の予算内で選びます。",
      warmup:"100・200・300の数を読み、円の値札と結びつける。",demo:"先生が値段を質問→聞き直す→金額を確かめる流れを見せる。残金を画面で確認する。",brief:"紙の値札一つを隠して、値段の質問と答えを交代で行う。買い物の完了までは求めない。",first:"Aが値段を設定し、Bが値段を聞いて買うものを選ぶ。画面の残金を確認し、予算内で2種類を目指す。",change:"店員と客を交代する。購入前に値段をもう一度言って確かめる。",improve:"予算に合わないときに別の商品を聞く、値段を聞き返すなど、会話の続け方を一つ試す。",reflection:"買う前に確かめた言葉を、値札の絵や短い言葉で残す。",support:"最初は100円・200円の値札で練習。計算は紙や日本語で手伝ってよい。",projection:"値段設定中は投影を止め、客側の画面から投影する。全員が紙に金額を書き、購入前に予算を一緒に確かめる。",observation:["数を聞くことと計算を分けて支援できた？","聞き返してよい雰囲気を作れた？"],notePrompt:"聞いた値段をメモし、買う前にもう一度確かめよう。"
    },
    {
      id:"activity-food-listener",kind:"activity",activityId:"food-listener",title:"食べ物の音をさがそう",symbol:"🎧",theme:"food",goals:["listen"],gradeSuggestions:[3,4],canDo:"食べ物の英語を聞き、絵と結びつける。",href:"activities.html?activity=food-listener",
      phrases:[phrase("an apple","りんご"),phrase("a strawberry","いちご"),phrase("a carrot","にんじん"),phrase("One more time, please.","もう一度お願いします。")],words:["an apple","a strawberry","a carrot"],prep:["英語音声の再生を授業前に確認。端末2人に1台、または投影とスピーカー。","音が使えなければ先生が読むか、文字と絵を結ぶ活動に切り替える。"],roleA:"音を流す人。相手が準備できたら再生し、聞き直しに付き合います。",roleB:"絵を選ぶ人。聞いた食べ物を指さし、必要ならもう一度聞きます。",
      warmup:"3つの食べ物の絵と英語を一緒に確かめる。声に出すことは必須にしない。",demo:"同じ音を2回聞く→絵を選ぶ→文字ヒントを見る操作を見せる。",brief:"2〜3問だけ聞いて絵を選ぶ。何度聞いてもよい。音声がない場合は先生が読む。",first:"Aが音声を操作し、Bが絵を選ぶ。6問を目安に、ゆっくり聞き直す。",change:"操作役と選ぶ役を交代する。次の6問か、聞き直したい問題を選ぶ。",improve:"似て聞こえた語を一つ選び、絵を指さしてもう一度聞く。文字を見て確認してよい。",reflection:"覚えておきたい食べ物を一つ描く。聞くときに役立った方法も選ぶ。",support:"音声がない状態をリスニング評価に使わない。文字と絵の活動として案内し直す。",projection:"全員が紙に描いた絵や指さしで先に選ぶ。先生は一人の速い回答だけで進めず、聞き直す時間を取る。",observation:["全員に音が聞こえる音量と待ち時間だった？","文字や絵のヒントを選びやすく置けた？"],notePrompt:"聞こえた食べ物の絵を描こう。文字は書かなくてもよい。"
    },
    {
      id:"activity-animal-bingo",kind:"activity",activityId:"animal-bingo",title:"どうぶつの音でビンゴ",symbol:"🐘",theme:"characters",goals:["listen"],gradeSuggestions:[3,4],canDo:"動物の名前を聞いて、自分の絵の中から見つける。",href:"activities.html?activity=animal-bingo",
      phrases:[phrase("dog","いぬ"),phrase("elephant","ぞう"),phrase("giraffe","きりん"),phrase("One more time, please.","もう一度お願いします。")],words:["dog","elephant","giraffe"],prep:["端末2人に1台、または投影とスピーカー。","投影時は各自に3×3の紙と動物の簡単な絵。5分では盤面を先に用意。"],roleA:"音を流す人。相手を待ち、聞き直したいときはもう一度流します。",roleB:"見つける人。聞こえた動物を探し、絵に印を付けます。",
      warmup:"3種類の動物を絵と音で確認する。自分の盤面にあるか探す。",demo:"9枚を選ぶ→音を聞く→該当する絵に印を付ける流れを見せる。",brief:"準備した盤面で3回ほど音を聞く。ビンゴになることを終了条件にしない。",first:"9枚の動物を選んで音を聞く。Aが再生を助け、Bが探す。そろわなくても時間で区切る。",change:"操作役と探す役を交代し、新しい盤面か続きで遊ぶ。紙の場合は印の色を変える。",improve:"聞き分けたい動物を一つ選び、絵を見ながらもう一度聞く。勝敗や速さで評価しない。",reflection:"もう一度聞きたい動物を一つ描き、友だちと紹介する。",support:"最初は紙の2×2でもよい。ビンゴの成立より、音を聞いて探すことをねらう。",projection:"先生が音を流し、児童は自分の紙の盤面を使う。投影の盤面をそのまま正解として写さず、各自の絵を探す時間を取る。",observation:["音を聞く前に盤面を見直す時間があった？","そろわない児童も続けて参加できる声かけだった？"],notePrompt:"聞こえたどうぶつに印を付けよう。聞き直したい動物も描こう。"
    },
    {
      id:"activity-hello-profile",kind:"activity",activityId:"hello-profile",title:"キャラクターになってあいさつ",symbol:"👋",theme:"everyday",goals:["exchange","describe"],gradeSuggestions:[3,4],canDo:"架空の人物になって、気分や好きな食べ物を伝える。",href:"activities.html?activity=hello-profile",
      phrases:[phrase("How are you?","元気ですか。"),phrase("I'm happy.","うれしいです。"),phrase("What food do you like?","何の食べ物が好きですか。"),phrase("I like apples.","りんごが好きです。")],words:["happy","sleepy","apples"],prep:["端末2人に1台、または投影用に1台。","架空の人物のカードを用意。実名や実際の気分を答える必要はない。"],roleA:"キャラクター役。架空の名前・気分・好みを選び、質問に答えます。",roleB:"たずねる人。質問し、聞いた人物のカードを選びます。",
      warmup:"表情の絵で happy / sleepy / hungry を確かめる。指さしやジェスチャーでもよい。",demo:"先生が架空の人物の気分を答え、児童が絵を選ぶ。本人の実名を聞かないことを共有する。",brief:"気分の質問と答えを一回ずつ交代で試す。好きな食べ物は時間があれば加える。",first:"Aが架空の人物を選び、Bが質問する。3項目を聞いてカードを選び、二人で比べる。",change:"役割を交代し、新しい人物にする。同じ表現を使ってもよい。",improve:"言いやすかった答えを使って、もう一回短いやり取りをする。聞き返しも試す。",reflection:"あいさつで使いたい一言を選び、絵や言葉で残す。",support:"本当の気分や好みの開示を求めない。架空の設定、指さし、日本語の補助を認める。",projection:"先生だけが秘密の人物カードを持つ。児童が質問し、答えを聞いて紙の表情や食べ物を選ぶ。",observation:["架空の設定を安心して選べた？","話す順番を待つ時間と質問の支援は足りた？"],notePrompt:"聞こえた気分や好きな食べ物を絵にしよう。実名は書かない。"
    },
    {
      id:"activity-clock-listener",kind:"activity",activityId:"clock-listener",title:"えいごの時刻を聞こう",symbol:"◷",theme:"everyday",goals:["listen"],gradeSuggestions:[4,5],canDo:"正時の英語を聞いて、同じ時計を見つける。",href:"activities.html?activity=clock-listener",
      phrases:[phrase("It's one o'clock.","1時です。"),phrase("It's three o'clock.","3時です。"),phrase("One more time, please.","もう一度お願いします。")],words:["one","three","o'clock"],prep:["端末2人に1台、または投影とスピーカー。","紙に時計の円と12・3・6・9を描く。正時だけ扱う。"],roleA:"音を流す人。相手が聞く準備をしたら音声を再生します。",roleB:"時計を選ぶ人。時刻を聞き、針を指すか絵を選びます。",
      warmup:"1〜3の数と正時の時計を結びつける。長針が12のままであることを確かめる。",demo:"音を聞く→時計を選ぶ→もう一度聞く操作を見せる。",brief:"1〜3時を口頭や紙の時計で2〜3回試す。役を交代して一度ずつ伝える。",first:"Aが再生、Bが時計を選び、6問を目安に進める。聞き直しや文字ヒントを使ってよい。",change:"役割を交代し、次の時刻を聞く。紙に針を描いてから画面で選んでもよい。",improve:"聞き違えやすい時刻を選び、音と時計の針を一緒に確認する。",reflection:"聞こえた時刻を一つ時計に描く。分からなかったところは空欄でもよい。",support:"最初は1〜3時、慣れたら12時まで。分や実際の生活時間は扱わない。",projection:"全員が紙の時計に先に針を描く。先生が音を再生し、聞き直してから画面の絵で確かめる。",observation:["時計の読み方と英語を分けて手助けできた？","音声を聞く前に考える準備ができた？"],notePrompt:"聞こえた時刻の短い針を描こう。長い針は12に置こう。"
    }
  ];
  const themes = [
    { id:"food", title:"食べ物・お店", symbol:"🍕", text:"つくる・注文する・聞く" },
    { id:"everyday", title:"くらし・身近なもの", symbol:"★", text:"色・服・部屋・あいさつ" },
    { id:"characters", title:"どうぶつ・想像の世界", symbol:"🤖", text:"特徴を伝える・音を探す" },
    { id:"town", title:"まち・道案内", symbol:"↱", text:"向きと動きを確かめる" }
  ];
  const goals = [
    { id:"describe", title:"つくって伝える", text:"作品の特徴を短い言葉で" },
    { id:"exchange", title:"たずねて確かめる", text:"希望や情報をやり取り" },
    { id:"listen", title:"聞いて見つける", text:"音と絵・数を結びつける" },
    { id:"directions", title:"聞いて動かす", text:"一つずつ道案内する" }
  ];
  const modes = {
    pair: { title:"2人に端末1台", setup:"A/Bを決め、端末は二人の間に置く。秘密の画面は話す人だけが見て、隠す操作の後に相手へ渡す。音声は小さな音で一緒に聞く。", step:"一度に一人が操作し、相手が聞く準備をしてから伝える。" },
    projection: { title:"先生の端末を投影", setup:"先生の端末1台と投影画面、必要ならスピーカーを用意。児童には紙と筆記具を配る。秘密の答えを作る間は投影を止める。", step:"全員が紙に選ぶ・描く時間を取ってから画面で確かめる。" }
  };
  function buildPlan(id, minutes = 15, mode = "pair") {
    const lesson = lessons.find(item => item.id === id);
    if (!lesson || ![5,15,45].includes(Number(minutes)) || !Object.hasOwn(modes, mode)) return null;
    minutes = Number(minutes);
    const definitions = minutes === 5 ? [[1,"ことばに出会う","warmup"],[3,"ひとつためす","brief"],[1,"気づきを伝える","reflection"]]
      : minutes === 15 ? [[2,"ことばに出会う","warmup"],[3,"やり取りの見本","demo"],[4,"AからBへ","first"],[4,"役を交代する","change"],[2,"気づきを伝える","reflection"]]
      : [[5,"ねらいとことば","warmup"],[7,"見本を見て試す","demo"],[10,"AからBへ","first"],[10,"役を交代する","change"],[8,"確かめてもう一度","improve"],[5,"共有・振り返り","reflection"]];
    let elapsed = 0;
    const steps = definitions.map(([duration, title, key]) => {
      const start = elapsed; elapsed += duration;
      const practice = ["brief","first","change","improve"].includes(key);
      return { minutes: duration, start, end: elapsed, title, action: lesson[key], adaptation: practice ? (mode === "projection" ? lesson.projection : modes.pair.step) : "" };
    });
    return { lesson, minutes, mode, modeTitle: modes[mode].title, setup: modes[mode].setup, total: elapsed, steps };
  }
  function deepFreeze(value) {
    if (value && typeof value === "object" && !Object.isFrozen(value)) { Object.values(value).forEach(deepFreeze); Object.freeze(value); }
    return value;
  }
  root.StationLessons = deepFreeze({ version:"1.0", edition:"A37", reviewedAt:"2026-12-12", lessons, themes, goals, modes, buildPlan });
})(typeof globalThis === "object" ? globalThis : window);
