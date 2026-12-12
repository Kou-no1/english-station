/* A31: original learning-goal ledger. Exact activity IDs are checked against activities-data.js. */
(function (root) {
  "use strict";
  const data = {
  "version": "1.0",
  "reviewedAt": "2026-12-12",
  "scope": "8制作スタジオと38児童向け活動の学習目標台帳。学年・技能との関連付けは独自の提案。",
  "sources": [
    {
      "id": "mext-elementary-2017",
      "title": "文部科学省：小学校学習指導要領解説 外国語活動・外国語編（平成29年告示）",
      "url": "https://www.mext.go.jp/content/20220614-mxt_kyoiku02-100002607_11.pdf",
      "checkedAt": "2026-12-12",
      "scope": "聞くこと、読むこと、話すこと［やり取り・発表］、書くことの領域と、目的・場面・状況をもつ言語活動の考え方。個々の教科書への対応を証明する資料ではない。"
    }
  ],
  "entries": [
    {
      "id": "studio-pizza",
      "kind": "studio",
      "studioId": "pizza",
      "title": "じゆうピザ工房",
      "gradeSuggestions": [
        3,
        4
      ],
      "canDo": "具材の種類と数、ソースを伝え、聞き手とピザを比べることができる。",
      "goals": [
        "具材の種類と数、ソースを伝え、聞き手とピザを比べる。",
        "聞き返したり、短い英文を選んだりして伝え直す。"
      ],
      "skills": [
        "聞く",
        "やり取り",
        "発表"
      ],
      "englishSample": [
        "This is my pizza.",
        "It has tomato sauce.",
        "It has two mushrooms."
      ],
      "href": "activities.html?studio=pizza",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "note": "独自の活動。学年は授業設計の目安。教科書会社・版・単元との個別照合は未実施。"
      },
      "teachingNote": "数える単位と one / many の一致を確認。食材の位置は照合対象にしない。"
    },
    {
      "id": "studio-parfait",
      "kind": "studio",
      "studioId": "parfait",
      "title": "じゆうパフェ工房",
      "gradeSuggestions": [
        3,
        4
      ],
      "canDo": "アイスや果物の種類と数、ソースを伝え、聞き手とパフェを比べることができる。",
      "goals": [
        "アイスや果物の種類と数、ソースを伝え、聞き手とパフェを比べる。",
        "聞き返したり、短い英文を選んだりして伝え直す。"
      ],
      "skills": [
        "聞く",
        "やり取り",
        "発表"
      ],
      "englishSample": [
        "This is my parfait.",
        "It has one scoop of vanilla ice cream.",
        "It has two strawberries."
      ],
      "href": "activities.html?studio=parfait",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "note": "独自の活動。学年は授業設計の目安。教科書会社・版・単元との個別照合は未実施。"
      },
      "teachingNote": "ice cream は scoop of を付けて数える。"
    },
    {
      "id": "studio-bento",
      "kind": "studio",
      "studioId": "bento",
      "title": "じゆうお弁当工房",
      "gradeSuggestions": [
        4,
        5
      ],
      "canDo": "お弁当の中身と量を伝え、聞き手と料理を比べることができる。",
      "goals": [
        "お弁当の中身と量を伝え、聞き手と料理を比べる。",
        "聞き返したり、短い英文を選んだりして伝え直す。"
      ],
      "skills": [
        "聞く",
        "やり取り",
        "発表"
      ],
      "englishSample": [
        "This is my lunch box.",
        "It has two rice balls.",
        "It has one piece of fish."
      ],
      "href": "activities.html?studio=bento",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "note": "独自の活動。学年は授業設計の目安。教科書会社・版・単元との個別照合は未実施。"
      },
      "teachingNote": "rice / fish などは portion / piece の単位を使う。"
    },
    {
      "id": "studio-dress",
      "kind": "studio",
      "studioId": "dress",
      "title": "きせかえ工房",
      "gradeSuggestions": [
        3,
        4,
        5
      ],
      "canDo": "キャラクターの服装を紹介し、相手の説明から同じ服装を選ぶことができる。",
      "goals": [
        "キャラクターの服装を紹介し、相手の説明から同じ服装を選ぶ。",
        "聞き返したり、短い英文を選んだりして伝え直す。"
      ],
      "skills": [
        "聞く",
        "やり取り",
        "発表"
      ],
      "englishSample": [
        "This is my character.",
        "My character is wearing a red T-shirt.",
        "My character is wearing jeans."
      ],
      "href": "activities.html?studio=dress",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "note": "独自の活動。学年は授業設計の目安。教科書会社・版・単元との個別照合は未実施。"
      },
      "teachingNote": "服を着ているキャラクターの説明。jeans / shoes 等の複数扱いを確認。"
    },
    {
      "id": "studio-room",
      "kind": "studio",
      "studioId": "room",
      "title": "じゆうお部屋工房",
      "gradeSuggestions": [
        5,
        6
      ],
      "canDo": "部屋の図を共通の向きで見て、家具と画面上の位置を伝えることができる。",
      "goals": [
        "部屋の図を共通の向きで見て、家具と画面上の位置を伝える。",
        "聞き返したり、短い英文を選んだりして伝え直す。"
      ],
      "skills": [
        "聞く",
        "やり取り",
        "発表"
      ],
      "englishSample": [
        "This is my room.",
        "There is a bed in the top left corner.",
        "There is a desk on the right."
      ],
      "href": "activities.html?studio=room",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "note": "独自の活動。学年は授業設計の目安。教科書会社・版・単元との個別照合は未実施。"
      },
      "teachingNote": "top / bottom / left / right は画面上の位置。人から見た部屋の左右や方角とは区別する。"
    },
    {
      "id": "studio-robot",
      "kind": "studio",
      "studioId": "robot",
      "title": "ロボット工房",
      "gradeSuggestions": [
        3,
        4,
        5
      ],
      "canDo": "ロボットの色・形・体の部分の数を伝え、同じ特徴を再現することができる。",
      "goals": [
        "ロボットの色・形・体の部分の数を伝え、同じ特徴を再現する。",
        "聞き返したり、短い英文を選んだりして伝え直す。"
      ],
      "skills": [
        "聞く",
        "やり取り",
        "発表"
      ],
      "englishSample": [
        "This is my robot.",
        "It is blue.",
        "It has two eyes."
      ],
      "href": "activities.html?studio=robot",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "note": "独自の活動。学年は授業設計の目安。教科書会社・版・単元との個別照合は未実施。"
      },
      "teachingNote": "zero / one / 複数の名詞の一致を確認。"
    },
    {
      "id": "studio-monster",
      "kind": "studio",
      "studioId": "monster",
      "title": "モンスター工房",
      "gradeSuggestions": [
        3,
        4,
        5
      ],
      "canDo": "架空のモンスターの色・形・体の部分の数を伝えることができる。",
      "goals": [
        "架空のモンスターの色・形・体の部分の数を伝える。",
        "聞き返したり、短い英文を選んだりして伝え直す。"
      ],
      "skills": [
        "聞く",
        "やり取り",
        "発表"
      ],
      "englishSample": [
        "This is my monster.",
        "It is green.",
        "It has four arms."
      ],
      "href": "activities.html?studio=monster",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "note": "独自の活動。学年は授業設計の目安。教科書会社・版・単元との個別照合は未実施。"
      },
      "teachingNote": "空想の設定として扱い、人の身体を評価する活動にしない。"
    },
    {
      "id": "studio-pet",
      "kind": "studio",
      "studioId": "pet",
      "title": "ふしぎペット工房",
      "gradeSuggestions": [
        3,
        4,
        5
      ],
      "canDo": "架空のペットの色・形・目・耳・足の数を伝えることができる。",
      "goals": [
        "架空のペットの色・形・目・耳・足の数を伝える。",
        "聞き返したり、短い英文を選んだりして伝え直す。"
      ],
      "skills": [
        "聞く",
        "やり取り",
        "発表"
      ],
      "englishSample": [
        "This is my pet.",
        "It is purple.",
        "It has two ears."
      ],
      "href": "activities.html?studio=pet",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "note": "独自の活動。学年は授業設計の目安。教科書会社・版・単元との個別照合は未実施。"
      },
      "teachingNote": "ペットの写真や家庭の情報を入力しない空想の活動。"
    },
    {
      "id": "activity-salad",
      "kind": "activity",
      "activityId": "salad",
      "activityKind": "external",
      "title": "えいごでサラダづくり",
      "gradeSuggestions": [
        4
      ],
      "canDo": "注文を伝えてサラダを作り、二人で確かめることができる。",
      "goals": [
        "注文を伝えてサラダを作り、二人で確かめる。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "What do you want?",
        "How many?",
        "I want two tomatoes, please."
      ],
      "href": "activities.html?activity=salad",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "link-metadata-only",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": "Let's Try! 2 Unit 7",
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "外部サイトの内容・保存・音声・動作は、この台帳では検証していない。"
    },
    {
      "id": "activity-badge",
      "kind": "activity",
      "activityId": "badge",
      "activityKind": "pair",
      "title": "宇宙バッジ工房",
      "gradeSuggestions": [
        3
      ],
      "canDo": "相手の希望を聞いてバッジの注文カードを再現することができる。",
      "goals": [
        "相手の希望を聞いてバッジの注文カードを再現する。",
        "相手が分からないときに、繰り返したりゆっくり伝えたりする。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "What color do you want?",
        "red, please.",
        "What do you want?",
        "a star, please."
      ],
      "href": "activities.html?activity=badge",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": "Let's Try! 1 Unit 7（要求表現）・Unit 3（数）",
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "画面の一致に加えて、質問・聞き返し・伝え直しの様子を先生が観察する。"
    },
    {
      "id": "activity-likes",
      "kind": "activity",
      "activityId": "likes",
      "activityKind": "pair",
      "title": "すきなもの通信",
      "gradeSuggestions": [
        3
      ],
      "canDo": "相手の好みを聞き取って紹介カードを作ることができる。",
      "goals": [
        "相手の好みを聞き取って紹介カードを作る。",
        "相手が分からないときに、繰り返したりゆっくり伝えたりする。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "What color do you like?",
        "I like red.",
        "What animal do you like?",
        "I like cats."
      ],
      "href": "activities.html?activity=likes",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": "Let's Try! 1 Unit 4・5",
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "画面の一致に加えて、質問・聞き返し・伝え直しの様子を先生が観察する。"
    },
    {
      "id": "activity-letter",
      "kind": "activity",
      "activityId": "letter",
      "activityKind": "pair",
      "title": "ひみつの文字コード",
      "gradeSuggestions": [
        3
      ],
      "canDo": "文字を英語で求め、3文字の通信コードをそろえることができる。",
      "goals": [
        "文字を英語で求め、3文字の通信コードをそろえる。",
        "相手が分からないときに、繰り返したりゆっくり伝えたりする。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "Which letter?",
        "A, please.",
        "Which letter?",
        "D, please."
      ],
      "href": "activities.html?activity=letter",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": "Let's Try! 1 Unit 6（文字カードのやり取り）",
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "画面の一致に加えて、質問・聞き返し・伝え直しの様子を先生が観察する。"
    },
    {
      "id": "activity-smoothie",
      "kind": "activity",
      "activityId": "smoothie",
      "activityKind": "pair",
      "title": "宇宙スムージー注文",
      "gradeSuggestions": [
        4
      ],
      "canDo": "希望の果物と量を聞いて注文票を完成することができる。",
      "goals": [
        "希望の果物と量を聞いて注文票を完成する。",
        "相手が分からないときに、繰り返したりゆっくり伝えたりする。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "What do you want?",
        "I want bananas, please.",
        "How many?",
        "one, please."
      ],
      "href": "activities.html?activity=smoothie",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": "Let's Try! 2 Unit 7",
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "画面の一致に加えて、質問・聞き返し・伝え直しの様子を先生が観察する。"
    },
    {
      "id": "activity-outfit",
      "kind": "activity",
      "activityId": "outfit",
      "activityKind": "pair",
      "title": "宇宙服コーディネート",
      "gradeSuggestions": [
        4
      ],
      "canDo": "好みの色と服を聞き、服装カードを作ることができる。",
      "goals": [
        "好みの色と服を聞き、服装カードを作る。",
        "相手が分からないときに、繰り返したりゆっくり伝えたりする。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "What do you want?",
        "I want a T-shirt, please.",
        "What color do you want?",
        "red, please."
      ],
      "href": "activities.html?activity=outfit",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": "Let's Try! 2 Unit 7（表現を服装に応用）",
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "画面の一致に加えて、質問・聞き返し・伝え直しの様子を先生が観察する。"
    },
    {
      "id": "activity-clock",
      "kind": "activity",
      "activityId": "clock",
      "activityKind": "pair",
      "title": "一日の予定メモ",
      "gradeSuggestions": [
        4
      ],
      "canDo": "相手の架空の一日の予定を聞き取ることができる。",
      "goals": [
        "相手の架空の一日の予定を聞き取る。",
        "相手が分からないときに、繰り返したりゆっくり伝えたりする。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "What time do you get up?",
        "At six.",
        "What time do you have dinner?",
        "At five."
      ],
      "href": "activities.html?activity=clock",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "画面の一致に加えて、質問・聞き返し・伝え直しの様子を先生が観察する。"
    },
    {
      "id": "activity-schedule",
      "kind": "activity",
      "activityId": "schedule",
      "activityKind": "pair",
      "title": "理想の時間割を届けよう",
      "gradeSuggestions": [
        5
      ],
      "canDo": "選んだ曜日の授業と昼休みの活動を伝え合うことができる。",
      "goals": [
        "選んだ曜日の授業と昼休みの活動を伝え合う。",
        "相手が分からないときに、繰り返したりゆっくり伝えたりする。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "What day?",
        "Monday.",
        "What subject do you want to study?",
        "I want to study math."
      ],
      "href": "activities.html?activity=schedule",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "画面の一致に加えて、質問・聞き返し・伝え直しの様子を先生が観察する。"
    },
    {
      "id": "activity-lunch",
      "kind": "activity",
      "activityId": "lunch",
      "activityKind": "pair",
      "title": "ランチセット通信",
      "gradeSuggestions": [
        5
      ],
      "canDo": "相手の食事の希望を聞き、メニューをそろえることができる。",
      "goals": [
        "相手の食事の希望を聞き、メニューをそろえる。",
        "相手が分からないときに、繰り返したりゆっくり伝えたりする。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "What would you like?",
        "I'd like rice.",
        "What would you like to drink?",
        "I'd like water."
      ],
      "href": "activities.html?activity=lunch",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "画面の一致に加えて、質問・聞き返し・伝え直しの様子を先生が観察する。"
    },
    {
      "id": "activity-school",
      "kind": "activity",
      "activityId": "school",
      "activityKind": "pair",
      "title": "学校の案内係",
      "gradeSuggestions": [
        5
      ],
      "canDo": "架空の学校で会う場所や時刻を伝え合うことができる。",
      "goals": [
        "架空の学校で会う場所や時刻を伝え合う。",
        "相手が分からないときに、繰り返したりゆっくり伝えたりする。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "Where shall we meet?",
        "At the library.",
        "What day?",
        "Monday."
      ],
      "href": "activities.html?activity=school",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "画面の一致に加えて、質問・聞き返し・伝え直しの様子を先生が観察する。"
    },
    {
      "id": "activity-travel",
      "kind": "activity",
      "activityId": "travel",
      "activityKind": "pair",
      "title": "旅行プランを受信せよ",
      "gradeSuggestions": [
        6
      ],
      "canDo": "旅先としたいことを伝え、旅行プランを完成することができる。",
      "goals": [
        "旅先としたいことを伝え、旅行プランを完成する。",
        "相手が分からないときに、繰り返したりゆっくり伝えたりする。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "Where do you want to go?",
        "I want to go to Australia.",
        "What do you want to do there?",
        "I want to visit a museum."
      ],
      "href": "activities.html?activity=travel",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "画面の一致に加えて、質問・聞き返し・伝え直しの様子を先生が観察する。"
    },
    {
      "id": "activity-dream",
      "kind": "activity",
      "activityId": "dream",
      "activityKind": "pair",
      "title": "未来の自分インタビュー",
      "gradeSuggestions": [
        6
      ],
      "canDo": "架空の将来の夢と得意なことを聞き、プロフィールを作ることができる。",
      "goals": [
        "架空の将来の夢と得意なことを聞き、プロフィールを作る。",
        "相手が分からないときに、繰り返したりゆっくり伝えたりする。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "What do you want to be?",
        "I want to be a teacher.",
        "What do you like?",
        "I like reading."
      ],
      "href": "activities.html?activity=dream",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "画面の一致に加えて、質問・聞き返し・伝え直しの様子を先生が観察する。"
    },
    {
      "id": "activity-memory",
      "kind": "activity",
      "activityId": "memory",
      "activityKind": "pair",
      "title": "思い出の通信記録",
      "gradeSuggestions": [
        6
      ],
      "canDo": "架空の休日についてたずね、思い出カードを再現することができる。",
      "goals": [
        "架空の休日についてたずね、思い出カードを再現する。",
        "相手が分からないときに、繰り返したりゆっくり伝えたりする。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "Where did you go?",
        "I went to the park.",
        "What did you do?",
        "I took pictures."
      ],
      "href": "activities.html?activity=memory",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "画面の一致に加えて、質問・聞き返し・伝え直しの様子を先生が観察する。"
    },
    {
      "id": "activity-room-designer",
      "kind": "activity",
      "activityId": "room-designer",
      "activityKind": "pair",
      "title": "お部屋デザイナー",
      "gradeSuggestions": [
        5
      ],
      "canDo": "相手に物の場所を英語でたずねて、同じ部屋を作ることができる。",
      "goals": [
        "相手に物の場所を英語でたずねて、同じ部屋を作る。",
        "相手が分からないときに、繰り返したりゆっくり伝えたりする。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "Where is the ball?",
        "It's on the table.",
        "Where is the book?",
        "It's on the chair."
      ],
      "href": "activities.html?activity=room-designer",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "画面の一致に加えて、質問・聞き返し・伝え直しの様子を先生が観察する。"
    },
    {
      "id": "activity-parfait-shop",
      "kind": "activity",
      "activityId": "parfait-shop",
      "activityKind": "pair",
      "title": "パフェ屋さん",
      "gradeSuggestions": [
        4
      ],
      "canDo": "好きなアイス・果物・ソースを英語で伝えてパフェを作ることができる。",
      "goals": [
        "好きなアイス・果物・ソースを英語で伝えてパフェを作る。",
        "相手が分からないときに、繰り返したりゆっくり伝えたりする。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "What ice cream do you want?",
        "vanilla ice cream, please.",
        "What fruit do you want?",
        "bananas, please."
      ],
      "href": "activities.html?activity=parfait-shop",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "画面の一致に加えて、質問・聞き返し・伝え直しの様子を先生が観察する。"
    },
    {
      "id": "activity-pizza-shop",
      "kind": "activity",
      "activityId": "pizza-shop",
      "activityKind": "pair",
      "title": "ピザ屋さん",
      "gradeSuggestions": [
        4
      ],
      "canDo": "ソースとトッピングの種類・個数を聞いてピザを作ることができる。",
      "goals": [
        "ソースとトッピングの種類・個数を聞いてピザを作る。",
        "相手が分からないときに、繰り返したりゆっくり伝えたりする。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "What sauce do you want?",
        "tomato sauce, please.",
        "What topping do you want?",
        "tomato slices, please."
      ],
      "href": "activities.html?activity=pizza-shop",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "画面の一致に加えて、質問・聞き返し・伝え直しの様子を先生が観察する。"
    },
    {
      "id": "activity-bento-maker",
      "kind": "activity",
      "activityId": "bento-maker",
      "activityKind": "pair",
      "title": "おべんとう屋さん",
      "gradeSuggestions": [
        5
      ],
      "canDo": "食事の希望を聞いてお弁当箱に3種類の料理を詰めることができる。",
      "goals": [
        "食事の希望を聞いてお弁当箱に3種類の料理を詰める。",
        "相手が分からないときに、繰り返したりゆっくり伝えたりする。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "What would you like?",
        "I'd like rice balls.",
        "What would you like for the main dish?",
        "I'd like grilled fish."
      ],
      "href": "activities.html?activity=bento-maker",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "画面の一致に加えて、質問・聞き返し・伝え直しの様子を先生が観察する。"
    },
    {
      "id": "activity-town-guide",
      "kind": "activity",
      "activityId": "town-guide",
      "activityKind": "route",
      "title": "まちの道案内",
      "gradeSuggestions": [
        5
      ],
      "canDo": "友だちの英語を聞いて、ロボットをひみつの目的地まで案内することができる。",
      "goals": [
        "友だちの英語を聞いて、ロボットをひみつの目的地まで案内する。",
        "相手が分からないときに、繰り返したりゆっくり伝えたりする。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "Go straight.",
        "Turn left.",
        "Turn right."
      ],
      "href": "activities.html?activity=town-guide",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "画面の一致に加えて、質問・聞き返し・伝え直しの様子を先生が観察する。"
    },
    {
      "id": "activity-space-treasure",
      "kind": "activity",
      "activityId": "space-treasure",
      "activityKind": "route",
      "title": "宇宙の宝さがし",
      "gradeSuggestions": [
        6
      ],
      "canDo": "宇宙の地図で英語の指示を聞いて、ひみつの宝の場所を探すことができる。",
      "goals": [
        "宇宙の地図で英語の指示を聞いて、ひみつの宝の場所を探す。",
        "相手が分からないときに、繰り返したりゆっくり伝えたりする。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "Go straight.",
        "Turn left.",
        "Turn right."
      ],
      "href": "activities.html?activity=space-treasure",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "画面の一致に加えて、質問・聞き返し・伝え直しの様子を先生が観察する。"
    },
    {
      "id": "activity-fruit-market",
      "kind": "activity",
      "activityId": "fruit-market",
      "activityKind": "shop",
      "title": "フルーツマーケット",
      "gradeSuggestions": [
        5
      ],
      "canDo": "英語で値段を聞いて、予算内で果物を買うことができる。",
      "goals": [
        "英語で値段を聞いて、予算内で果物を買う。",
        "相手が分からないときに、繰り返したりゆっくり伝えたりする。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "How much is it?",
        "It's two hundred yen.",
        "One more time, please."
      ],
      "href": "activities.html?activity=fruit-market",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "画面の一致に加えて、質問・聞き返し・伝え直しの様子を先生が観察する。"
    },
    {
      "id": "activity-space-shop",
      "kind": "activity",
      "activityId": "space-shop",
      "activityKind": "shop",
      "title": "宇宙のおみやげ屋さん",
      "gradeSuggestions": [
        6
      ],
      "canDo": "英語で値段を聞いて、予算内でおみやげを選ぶことができる。",
      "goals": [
        "英語で値段を聞いて、予算内でおみやげを選ぶ。",
        "相手が分からないときに、繰り返したりゆっくり伝えたりする。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "How much is it?",
        "It's two hundred yen.",
        "One more time, please."
      ],
      "href": "activities.html?activity=space-shop",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "画面の一致に加えて、質問・聞き返し・伝え直しの様子を先生が観察する。"
    },
    {
      "id": "activity-food-listener",
      "kind": "activity",
      "activityId": "food-listener",
      "activityKind": "solo",
      "title": "たべものの音さがし",
      "gradeSuggestions": [
        3
      ],
      "canDo": "英語の食べ物の名前を聞いて、同じ絵を選ぶことができる。",
      "goals": [
        "英語の食べ物の名前を聞いて、同じ絵を選ぶ。"
      ],
      "skills": [
        "聞く"
      ],
      "englishSample": [
        "an apple",
        "a banana",
        "a strawberry"
      ],
      "href": "activities.html?activity=food-listener",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "選択結果は語や内容の理解の練習。会話力や発音を自動評価しない。"
    },
    {
      "id": "activity-shape-signal",
      "kind": "activity",
      "activityId": "shape-signal",
      "activityKind": "solo",
      "title": "色と形の信号",
      "gradeSuggestions": [
        4
      ],
      "canDo": "色と形を英語で聞き、ぴったりの図形を探すことができる。",
      "goals": [
        "色と形を英語で聞き、ぴったりの図形を探す。"
      ],
      "skills": [
        "聞く"
      ],
      "englishSample": [
        "a red circle",
        "a red triangle",
        "a red star"
      ],
      "href": "activities.html?activity=shape-signal",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "選択結果は語や内容の理解の練習。会話力や発音を自動評価しない。"
    },
    {
      "id": "activity-school-picture",
      "kind": "activity",
      "activityId": "school-picture",
      "activityKind": "solo",
      "title": "学校の英単語絵合わせ",
      "gradeSuggestions": [
        5
      ],
      "canDo": "身近な持ち物の英単語を読んだり聞いたりして絵と結びつけることができる。",
      "goals": [
        "身近な持ち物の英単語を読んだり聞いたりして絵と結びつける。"
      ],
      "skills": [
        "読む",
        "聞く"
      ],
      "englishSample": [
        "pencil",
        "ruler",
        "notebook"
      ],
      "href": "activities.html?activity=school-picture",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "選択結果は語や内容の理解の練習。会話力や発音を自動評価しない。"
    },
    {
      "id": "activity-animal-bingo",
      "kind": "activity",
      "activityId": "animal-bingo",
      "activityKind": "mini",
      "title": "どうぶつ英語ビンゴ",
      "gradeSuggestions": [
        3
      ],
      "canDo": "動物の英語を聞いて、絵のマスをそろえることができる。",
      "goals": [
        "動物の英語を聞いて、絵のマスをそろえる。"
      ],
      "skills": [
        "聞く"
      ],
      "englishSample": [
        "dog",
        "cat",
        "rabbit"
      ],
      "href": "activities.html?activity=animal-bingo",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "選択結果は語や内容の理解の練習。会話力や発音を自動評価しない。"
    },
    {
      "id": "activity-vehicle-memory",
      "kind": "activity",
      "activityId": "vehicle-memory",
      "activityKind": "mini",
      "title": "のりもの英語神経衰弱",
      "gradeSuggestions": [
        4
      ],
      "canDo": "英単語と絵をめくって、同じ乗り物のペアを見つけることができる。",
      "goals": [
        "英単語と絵をめくって、同じ乗り物のペアを見つける。"
      ],
      "skills": [
        "読む",
        "聞く"
      ],
      "englishSample": [
        "car",
        "bus",
        "train"
      ],
      "href": "activities.html?activity=vehicle-memory",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "選択結果は語や内容の理解の練習。会話力や発音を自動評価しない。"
    },
    {
      "id": "activity-clock-listener",
      "kind": "activity",
      "activityId": "clock-listener",
      "activityKind": "solo",
      "title": "えいごで時計さがし",
      "gradeSuggestions": [
        4
      ],
      "canDo": "英語で聞いた時刻と同じ時計を選ぶことができる。",
      "goals": [
        "英語で聞いた時刻と同じ時計を選ぶ。"
      ],
      "skills": [
        "聞く"
      ],
      "englishSample": [
        "It's one o'clock.",
        "It's two o'clock.",
        "It's three o'clock."
      ],
      "href": "activities.html?activity=clock-listener",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "選択結果は語や内容の理解の練習。会話力や発音を自動評価しない。"
    },
    {
      "id": "activity-alphabet-finder",
      "kind": "activity",
      "activityId": "alphabet-finder",
      "activityKind": "solo",
      "title": "アルファベット探検",
      "gradeSuggestions": [
        3
      ],
      "canDo": "聞いた文字の名前と同じ大文字を探すことができる。",
      "goals": [
        "聞いた文字の名前と同じ大文字を探す。"
      ],
      "skills": [
        "聞く"
      ],
      "englishSample": [
        "Find the letter A.",
        "Find the letter B.",
        "Find the letter C."
      ],
      "href": "activities.html?activity=alphabet-finder",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "選択結果は語や内容の理解の練習。会話力や発音を自動評価しない。"
    },
    {
      "id": "activity-animal-clues",
      "kind": "activity",
      "activityId": "animal-clues",
      "activityKind": "solo",
      "title": "どうぶつのひみつクイズ",
      "gradeSuggestions": [
        6
      ],
      "canDo": "動物の特徴を表す英語を聞いて、どの動物か考えることができる。",
      "goals": [
        "動物の特徴を表す英語を聞いて、どの動物か考える。"
      ],
      "skills": [
        "聞く"
      ],
      "englishSample": [
        "I have a very long neck.",
        "I have a long trunk.",
        "I have black and white stripes."
      ],
      "href": "activities.html?activity=animal-clues",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "選択結果は語や内容の理解の練習。会話力や発音を自動評価しない。"
    },
    {
      "id": "activity-weekday-signal",
      "kind": "activity",
      "activityId": "weekday-signal",
      "activityKind": "solo",
      "title": "曜日のえいご信号",
      "gradeSuggestions": [
        4
      ],
      "canDo": "英語で聞いた曜日と同じ曜日カードを選ぶことができる。",
      "goals": [
        "英語で聞いた曜日と同じ曜日カードを選ぶ。"
      ],
      "skills": [
        "聞く"
      ],
      "englishSample": [
        "It's Monday.",
        "It's Tuesday.",
        "It's Wednesday."
      ],
      "href": "activities.html?activity=weekday-signal",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "選択結果は語や内容の理解の練習。会話力や発音を自動評価しない。"
    },
    {
      "id": "activity-month-signal",
      "kind": "activity",
      "activityId": "month-signal",
      "activityKind": "solo",
      "title": "月のカレンダー探検",
      "gradeSuggestions": [
        5
      ],
      "canDo": "英語で聞いた月をカレンダーの絵から探すことができる。",
      "goals": [
        "英語で聞いた月をカレンダーの絵から探す。"
      ],
      "skills": [
        "聞く"
      ],
      "englishSample": [
        "It's January.",
        "It's February.",
        "It's March."
      ],
      "href": "activities.html?activity=month-signal",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "選択結果は語や内容の理解の練習。会話力や発音を自動評価しない。"
    },
    {
      "id": "activity-weather-signal",
      "kind": "activity",
      "activityId": "weather-signal",
      "activityKind": "solo",
      "title": "お天気キャスター",
      "gradeSuggestions": [
        4
      ],
      "canDo": "英語の天気を聞いて同じ天気の絵を探すことができる。",
      "goals": [
        "英語の天気を聞いて同じ天気の絵を探す。"
      ],
      "skills": [
        "聞く"
      ],
      "englishSample": [
        "It's sunny.",
        "It's cloudy.",
        "It's rainy."
      ],
      "href": "activities.html?activity=weather-signal",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "選択結果は語や内容の理解の練習。会話力や発音を自動評価しない。"
    },
    {
      "id": "activity-birthday-card-maker",
      "kind": "activity",
      "activityId": "birthday-card-maker",
      "activityKind": "pair",
      "title": "たんじょうびカード工房",
      "gradeSuggestions": [
        5
      ],
      "canDo": "英語で架空の誕生日とプレゼントを聞き、カードを完成させることができる。",
      "goals": [
        "英語で架空の誕生日とプレゼントを聞き、カードを完成させる。",
        "相手が分からないときに、繰り返したりゆっくり伝えたりする。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "What month is your birthday?",
        "It's in January.",
        "What day of the month is your birthday?",
        "It's on the first."
      ],
      "href": "activities.html?activity=birthday-card-maker",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "画面の一致に加えて、質問・聞き返し・伝え直しの様子を先生が観察する。"
    },
    {
      "id": "activity-daily-life-card",
      "kind": "activity",
      "activityId": "daily-life-card",
      "activityKind": "pair",
      "title": "一日の生活カード",
      "gradeSuggestions": [
        5
      ],
      "canDo": "架空の一日の行動を英語で聞き、生活カードをそろえることができる。",
      "goals": [
        "架空の一日の行動を英語で聞き、生活カードをそろえる。",
        "相手が分からないときに、繰り返したりゆっくり伝えたりする。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "What do you do in the morning?",
        "I eat breakfast.",
        "What do you do after school?",
        "I play soccer."
      ],
      "href": "activities.html?activity=daily-life-card",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "画面の一致に加えて、質問・聞き返し・伝え直しの様子を先生が観察する。"
    },
    {
      "id": "activity-hello-profile",
      "kind": "activity",
      "activityId": "hello-profile",
      "activityKind": "pair",
      "title": "はじめましてカード",
      "gradeSuggestions": [
        3
      ],
      "canDo": "架空のキャラクターになりきり、英語で自己紹介してプロフィールを作ることができる。",
      "goals": [
        "架空のキャラクターになりきり、英語で自己紹介してプロフィールを作る。",
        "相手が分からないときに、繰り返したりゆっくり伝えたりする。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "What's your name?",
        "I'm Alex.",
        "How are you?",
        "I'm happy."
      ],
      "href": "activities.html?activity=hello-profile",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "画面の一致に加えて、質問・聞き返し・伝え直しの様子を先生が観察する。"
    },
    {
      "id": "activity-sports-team-card",
      "kind": "activity",
      "activityId": "sports-team-card",
      "activityKind": "pair",
      "title": "できることチームカード",
      "gradeSuggestions": [
        5
      ],
      "canDo": "架空の宇宙チームの特技を聞き、できることカードを作ることができる。",
      "goals": [
        "架空の宇宙チームの特技を聞き、できることカードを作る。",
        "相手が分からないときに、繰り返したりゆっくり伝えたりする。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "Can you swim?",
        "Yes, I can.",
        "Can you play soccer?",
        "Yes, I can."
      ],
      "href": "activities.html?activity=sports-team-card",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "画面の一致に加えて、質問・聞き返し・伝え直しの様子を先生が観察する。"
    },
    {
      "id": "activity-job-interview-card",
      "kind": "activity",
      "activityId": "job-interview-card",
      "activityKind": "pair",
      "title": "お仕事インタビュー放送",
      "gradeSuggestions": [
        6
      ],
      "canDo": "架空の人物に仕事や好きなことを質問し、紹介カードを作ることができる。",
      "goals": [
        "架空の人物に仕事や好きなことを質問し、紹介カードを作る。",
        "相手が分からないときに、繰り返したりゆっくり伝えたりする。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "What do you want to be?",
        "I want to be a firefighter.",
        "What do you like doing?",
        "I like helping people."
      ],
      "href": "activities.html?activity=job-interview-card",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "画面の一致に加えて、質問・聞き返し・伝え直しの様子を先生が観察する。"
    },
    {
      "id": "activity-travel-ticket",
      "kind": "activity",
      "activityId": "travel-ticket",
      "activityKind": "pair",
      "title": "世界旅行チケット工房",
      "gradeSuggestions": [
        6
      ],
      "canDo": "行きたい国・乗り物・現地でしたいことを聞き、架空の旅行チケットを作ることができる。",
      "goals": [
        "行きたい国・乗り物・現地でしたいことを聞き、架空の旅行チケットを作る。",
        "相手が分からないときに、繰り返したりゆっくり伝えたりする。"
      ],
      "skills": [
        "聞く",
        "やり取り"
      ],
      "englishSample": [
        "Where do you want to go?",
        "I want to go to Canada.",
        "What vehicle do you want to ride?",
        "I want to ride in a bus."
      ],
      "href": "activities.html?activity=travel-ticket",
      "reviewedStatus": {
        "automated": "passed",
        "editorial": "agent-reviewed",
        "human": "pending",
        "checkedAt": "2026-12-12"
      },
      "sourceIds": [
        "mext-elementary-2017"
      ],
      "textbookMapping": {
        "status": "unverified",
        "candidate": null,
        "note": "既存の単元名は照合候補。教科書の版・ページ・語句・扱う順序まで確認した対応表ではない。"
      },
      "teachingNote": "画面の一致に加えて、質問・聞き返し・伝え直しの様子を先生が観察する。"
    }
  ]
};
  function freeze(value) { if (value && typeof value === "object" && !Object.isFrozen(value)) { Object.values(value).forEach(freeze); Object.freeze(value); } return value; }
  root.StationCurriculum = freeze(data);
})(globalThis);
