/* Original activities, theme recommendations; no textbook pages or worksheets reproduced. */
const ACTIVITY_CATALOG=[
  {
    "id": "salad",
    "grade": 4,
    "title": "えいごでサラダづくり",
    "topic": "食べ物・野菜・数・買い物・注文",
    "goal": "注文を伝えてサラダを作り、二人で確かめる。",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "kind": "external",
    "url": "https://manamaru.net/salad",
    "book": "Let's Try! 2 Unit 7",
    "phrases": [
      "What do you want?",
      "How many?",
      "I want ... , please."
    ],
    "prep": "2人で端末1台・インターネット接続。",
    "steps": [
      "SALADの注文カードを選ぶ。",
      "カードを隠して、英語で注文する。",
      "作ったサラダと注文を二人で見比べる。"
    ],
    "support": "外部アプリの先生用設定で語句や表示を調整。"
  },
  {
    "id": "badge",
    "grade": 3,
    "title": "宇宙バッジ工房",
    "topic": "色・形・数",
    "goal": "相手の希望を聞いてバッジの注文カードを再現する。",
    "slots": [
      {
        "label": "色",
        "q": "What color do you want?",
        "pattern": "{x}, please.",
        "options": [
          {
            "en": "red",
            "ja": "赤",
            "visual": {
              "kind": "color",
              "value": "red"
            }
          },
          {
            "en": "blue",
            "ja": "青",
            "visual": {
              "kind": "color",
              "value": "blue"
            }
          },
          {
            "en": "yellow",
            "ja": "黄",
            "visual": {
              "kind": "color",
              "value": "yellow"
            }
          },
          {
            "en": "green",
            "ja": "緑",
            "visual": {
              "kind": "color",
              "value": "green"
            }
          }
        ],
        "cue": "何色がいい？"
      },
      {
        "label": "形",
        "q": "What do you want?",
        "pattern": "{x}, please.",
        "options": [
          {
            "en": "a star",
            "ja": "星",
            "visual": {
              "kind": "symbol",
              "value": "★"
            }
          },
          {
            "en": "a circle",
            "ja": "丸",
            "visual": {
              "kind": "symbol",
              "value": "●"
            }
          },
          {
            "en": "a triangle",
            "ja": "三角",
            "visual": {
              "kind": "symbol",
              "value": "▲"
            }
          }
        ],
        "cue": "どんな形がいい？"
      },
      {
        "label": "数",
        "q": "How many?",
        "pattern": "{x}, please.",
        "options": [
          {
            "en": "one",
            "ja": "1",
            "visual": {
              "kind": "number",
              "value": "1"
            }
          },
          {
            "en": "two",
            "ja": "2",
            "visual": {
              "kind": "number",
              "value": "2"
            }
          },
          {
            "en": "three",
            "ja": "3",
            "visual": {
              "kind": "number",
              "value": "3"
            }
          },
          {
            "en": "four",
            "ja": "4",
            "visual": {
              "kind": "number",
              "value": "4"
            }
          }
        ],
        "cue": "いくつ？"
      }
    ],
    "book": "Let's Try! 1 Unit 7（要求表現）・Unit 3（数）",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "kind": "pair",
    "prep": "2人で端末1台。答えを選ぶ前に、必要なら「聞く」で英語を確認。",
    "steps": [
      "Aさんが、ひみつのカードを1つ選ぶ。",
      "画面を隠してBさんに渡す。Bさんは英語で聞き、Aさんの答えを聞いて選ぶ。",
      "同じ流れで3つのカードをそろえる。",
      "二人のカードを見比べ、役割を交代する。"
    ],
    "support": "英語を読めない児童には先生のモデル音声・絵カード・日本語の選択肢を活用。相手が聞き返す時間を保障する。"
  },
  {
    "id": "likes",
    "grade": 3,
    "title": "すきなもの通信",
    "topic": "好きなもの・自己紹介",
    "goal": "相手の好みを聞き取って紹介カードを作る。",
    "slots": [
      {
        "label": "色",
        "q": "What color do you like?",
        "pattern": "I like {x}.",
        "options": [
          {
            "en": "red",
            "ja": "赤",
            "visual": {
              "kind": "color",
              "value": "red"
            }
          },
          {
            "en": "blue",
            "ja": "青",
            "visual": {
              "kind": "color",
              "value": "blue"
            }
          },
          {
            "en": "yellow",
            "ja": "黄",
            "visual": {
              "kind": "color",
              "value": "yellow"
            }
          },
          {
            "en": "green",
            "ja": "緑",
            "visual": {
              "kind": "color",
              "value": "green"
            }
          }
        ],
        "cue": "何色が好き？"
      },
      {
        "label": "動物",
        "q": "What animal do you like?",
        "pattern": "I like {x}.",
        "options": [
          {
            "en": "cats",
            "ja": "ネコ",
            "visual": {
              "kind": "symbol",
              "value": "🐈"
            }
          },
          {
            "en": "dogs",
            "ja": "イヌ",
            "visual": {
              "kind": "symbol",
              "value": "🐕"
            }
          },
          {
            "en": "rabbits",
            "ja": "ウサギ",
            "visual": {
              "kind": "symbol",
              "value": "🐇"
            }
          }
        ],
        "cue": "何の動物が好き？"
      },
      {
        "label": "スポーツ",
        "q": "What sport do you like?",
        "pattern": "I like {x}.",
        "options": [
          {
            "en": "soccer",
            "ja": "サッカー",
            "visual": {
              "kind": "symbol",
              "value": "⚽"
            }
          },
          {
            "en": "tennis",
            "ja": "テニス",
            "visual": {
              "kind": "symbol",
              "value": "🎾"
            }
          },
          {
            "en": "basketball",
            "ja": "バスケットボール",
            "visual": {
              "kind": "symbol",
              "value": "🏀"
            }
          }
        ],
        "cue": "何のスポーツが好き？"
      }
    ],
    "book": "Let's Try! 1 Unit 4・5",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "kind": "pair",
    "prep": "2人で端末1台。答えを選ぶ前に、必要なら「聞く」で英語を確認。",
    "steps": [
      "Aさんが、ひみつのカードを1つ選ぶ。",
      "画面を隠してBさんに渡す。Bさんは英語で聞き、Aさんの答えを聞いて選ぶ。",
      "同じ流れで3つのカードをそろえる。",
      "二人のカードを見比べ、役割を交代する。"
    ],
    "support": "英語を読めない児童には先生のモデル音声・絵カード・日本語の選択肢を活用。相手が聞き返す時間を保障する。"
  },
  {
    "id": "letter",
    "grade": 3,
    "title": "ひみつの文字コード",
    "topic": "アルファベット・文字",
    "goal": "文字を英語で求め、3文字の通信コードをそろえる。",
    "slots": [
      {
        "label": "1文字目",
        "q": "Which letter?",
        "pattern": "{x}, please.",
        "options": [
          {
            "en": "A",
            "ja": "エイ",
            "visual": {
              "kind": "symbol",
              "value": "A"
            }
          },
          {
            "en": "B",
            "ja": "ビー",
            "visual": {
              "kind": "symbol",
              "value": "B"
            }
          },
          {
            "en": "C",
            "ja": "スィー",
            "visual": {
              "kind": "symbol",
              "value": "C"
            }
          }
        ],
        "cue": "どの文字？"
      },
      {
        "label": "2文字目",
        "q": "Which letter?",
        "pattern": "{x}, please.",
        "options": [
          {
            "en": "D",
            "ja": "ディー",
            "visual": {
              "kind": "symbol",
              "value": "D"
            }
          },
          {
            "en": "E",
            "ja": "イー",
            "visual": {
              "kind": "symbol",
              "value": "E"
            }
          },
          {
            "en": "F",
            "ja": "エフ",
            "visual": {
              "kind": "symbol",
              "value": "F"
            }
          }
        ],
        "cue": "どの文字？"
      },
      {
        "label": "3文字目",
        "q": "Which letter?",
        "pattern": "{x}, please.",
        "options": [
          {
            "en": "G",
            "ja": "ジー",
            "visual": {
              "kind": "symbol",
              "value": "G"
            }
          },
          {
            "en": "H",
            "ja": "エイチ",
            "visual": {
              "kind": "symbol",
              "value": "H"
            }
          },
          {
            "en": "I",
            "ja": "アイ",
            "visual": {
              "kind": "symbol",
              "value": "I"
            }
          }
        ],
        "cue": "どの文字？"
      }
    ],
    "book": "Let's Try! 1 Unit 6（文字カードのやり取り）",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "kind": "pair",
    "prep": "2人で端末1台。答えを選ぶ前に、必要なら「聞く」で英語を確認。",
    "steps": [
      "Aさんが、ひみつのカードを1つ選ぶ。",
      "画面を隠してBさんに渡す。Bさんは英語で聞き、Aさんの答えを聞いて選ぶ。",
      "同じ流れで3つのカードをそろえる。",
      "二人のカードを見比べ、役割を交代する。"
    ],
    "support": "英語を読めない児童には先生のモデル音声・絵カード・日本語の選択肢を活用。相手が聞き返す時間を保障する。"
  },
  {
    "id": "smoothie",
    "grade": 4,
    "title": "宇宙スムージー注文",
    "topic": "食べ物・果物・数・買い物",
    "goal": "希望の果物と量を聞いて注文票を完成する。",
    "slots": [
      {
        "label": "果物",
        "q": "What do you want?",
        "pattern": "I want {x}, please.",
        "options": [
          {
            "en": "bananas",
            "ja": "バナナ",
            "visual": {
              "kind": "symbol",
              "value": "🍌"
            }
          },
          {
            "en": "strawberries",
            "ja": "イチゴ",
            "visual": {
              "kind": "symbol",
              "value": "🍓"
            }
          },
          {
            "en": "peaches",
            "ja": "モモ",
            "visual": {
              "kind": "symbol",
              "value": "🍑"
            }
          }
        ],
        "cue": "何のくだものがいい？"
      },
      {
        "label": "個数",
        "q": "How many?",
        "pattern": "{x}, please.",
        "options": [
          {
            "en": "one",
            "ja": "1",
            "visual": {
              "kind": "number",
              "value": "1"
            }
          },
          {
            "en": "two",
            "ja": "2",
            "visual": {
              "kind": "number",
              "value": "2"
            }
          },
          {
            "en": "three",
            "ja": "3",
            "visual": {
              "kind": "number",
              "value": "3"
            }
          },
          {
            "en": "four",
            "ja": "4",
            "visual": {
              "kind": "number",
              "value": "4"
            }
          }
        ],
        "cue": "いくつ？"
      },
      {
        "label": "飲み物",
        "q": "What else do you want?",
        "pattern": "{x}, please.",
        "options": [
          {
            "en": "milk",
            "ja": "牛乳",
            "visual": {
              "kind": "symbol",
              "value": "🥛"
            }
          },
          {
            "en": "water",
            "ja": "水",
            "visual": {
              "kind": "symbol",
              "value": "💧"
            }
          },
          {
            "en": "apple juice",
            "ja": "リンゴジュース",
            "visual": {
              "kind": "symbol",
              "value": "🧃"
            }
          }
        ],
        "cue": "ほかに何を入れる？"
      }
    ],
    "book": "Let's Try! 2 Unit 7",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "kind": "pair",
    "prep": "2人で端末1台。答えを選ぶ前に、必要なら「聞く」で英語を確認。",
    "steps": [
      "Aさんが、ひみつのカードを1つ選ぶ。",
      "画面を隠してBさんに渡す。Bさんは英語で聞き、Aさんの答えを聞いて選ぶ。",
      "同じ流れで3つのカードをそろえる。",
      "二人のカードを見比べ、役割を交代する。"
    ],
    "support": "英語を読めない児童には先生のモデル音声・絵カード・日本語の選択肢を活用。相手が聞き返す時間を保障する。"
  },
  {
    "id": "outfit",
    "grade": 4,
    "title": "宇宙服コーディネート",
    "topic": "色・服・注文",
    "goal": "好みの色と服を聞き、服装カードを作る。",
    "slots": [
      {
        "label": "服",
        "q": "What do you want?",
        "pattern": "I want {x}, please.",
        "options": [
          {
            "en": "a T-shirt",
            "ja": "Tシャツ",
            "visual": {
              "kind": "symbol",
              "value": "👕"
            }
          },
          {
            "en": "a jacket",
            "ja": "上着",
            "visual": {
              "kind": "symbol",
              "value": "🧥"
            }
          },
          {
            "en": "a sweater",
            "ja": "セーター",
            "visual": {
              "kind": "symbol",
              "value": "🧶"
            }
          }
        ],
        "cue": "どんな服がいい？"
      },
      {
        "label": "色",
        "q": "What color do you want?",
        "pattern": "{x}, please.",
        "options": [
          {
            "en": "red",
            "ja": "赤",
            "visual": {
              "kind": "color",
              "value": "red"
            }
          },
          {
            "en": "blue",
            "ja": "青",
            "visual": {
              "kind": "color",
              "value": "blue"
            }
          },
          {
            "en": "yellow",
            "ja": "黄",
            "visual": {
              "kind": "color",
              "value": "yellow"
            }
          },
          {
            "en": "green",
            "ja": "緑",
            "visual": {
              "kind": "color",
              "value": "green"
            }
          }
        ],
        "cue": "何色がいい？"
      },
      {
        "label": "小物",
        "q": "What else do you want?",
        "pattern": "{x}, please.",
        "options": [
          {
            "en": "a cap",
            "ja": "帽子",
            "visual": {
              "kind": "symbol",
              "value": "🧢"
            }
          },
          {
            "en": "a scarf",
            "ja": "マフラー",
            "visual": {
              "kind": "symbol",
              "value": "🧣"
            }
          },
          {
            "en": "a bag",
            "ja": "バッグ",
            "visual": {
              "kind": "symbol",
              "value": "👜"
            }
          }
        ],
        "cue": "ほかに何がいい？"
      }
    ],
    "book": "Let's Try! 2 Unit 7（表現を服装に応用）",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "kind": "pair",
    "prep": "2人で端末1台。答えを選ぶ前に、必要なら「聞く」で英語を確認。",
    "steps": [
      "Aさんが、ひみつのカードを1つ選ぶ。",
      "画面を隠してBさんに渡す。Bさんは英語で聞き、Aさんの答えを聞いて選ぶ。",
      "同じ流れで3つのカードをそろえる。",
      "二人のカードを見比べ、役割を交代する。"
    ],
    "support": "英語を読めない児童には先生のモデル音声・絵カード・日本語の選択肢を活用。相手が聞き返す時間を保障する。"
  },
  {
    "id": "clock",
    "grade": 4,
    "title": "一日の予定メモ",
    "topic": "時刻・生活",
    "goal": "相手の架空の一日の予定を聞き取る。",
    "slots": [
      {
        "label": "起きる時刻",
        "q": "What time do you get up?",
        "pattern": "At {x}.",
        "options": [
          {
            "en": "six",
            "ja": "6時",
            "visual": {
              "kind": "clock",
              "value": 6
            }
          },
          {
            "en": "seven",
            "ja": "7時",
            "visual": {
              "kind": "clock",
              "value": 7
            }
          },
          {
            "en": "eight",
            "ja": "8時",
            "visual": {
              "kind": "clock",
              "value": 8
            }
          }
        ],
        "cue": "何時に起きる？"
      },
      {
        "label": "夕食",
        "q": "What time do you have dinner?",
        "pattern": "At {x}.",
        "options": [
          {
            "en": "five",
            "ja": "5時",
            "visual": {
              "kind": "clock",
              "value": 5
            }
          },
          {
            "en": "six",
            "ja": "6時",
            "visual": {
              "kind": "clock",
              "value": 6
            }
          },
          {
            "en": "seven",
            "ja": "7時",
            "visual": {
              "kind": "clock",
              "value": 7
            }
          }
        ],
        "cue": "何時に夕ごはんを食べる？"
      },
      {
        "label": "寝る時刻",
        "q": "What time do you go to bed?",
        "pattern": "At {x}.",
        "options": [
          {
            "en": "eight",
            "ja": "8時",
            "visual": {
              "kind": "clock",
              "value": 8
            }
          },
          {
            "en": "nine",
            "ja": "9時",
            "visual": {
              "kind": "clock",
              "value": 9
            }
          },
          {
            "en": "ten",
            "ja": "10時",
            "visual": {
              "kind": "clock",
              "value": 10
            }
          }
        ],
        "cue": "何時にねる？"
      }
    ],
    "book": "",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "kind": "pair",
    "prep": "2人で端末1台。答えを選ぶ前に、必要なら「聞く」で英語を確認。",
    "steps": [
      "Aさんが、ひみつのカードを1つ選ぶ。",
      "画面を隠してBさんに渡す。Bさんは英語で聞き、Aさんの答えを聞いて選ぶ。",
      "同じ流れで3つのカードをそろえる。",
      "二人のカードを見比べ、役割を交代する。"
    ],
    "support": "英語を読めない児童には先生のモデル音声・絵カード・日本語の選択肢を活用。相手が聞き返す時間を保障する。"
  },
  {
    "id": "schedule",
    "grade": 5,
    "title": "理想の時間割を届けよう",
    "topic": "学校・教科・曜日・時間割",
    "goal": "選んだ曜日の授業と昼休みの活動を伝え合う。",
    "slots": [
      {
        "label": "曜日",
        "q": "What day?",
        "pattern": "{x}.",
        "options": [
          {
            "en": "Monday",
            "ja": "月曜日",
            "visual": {
              "kind": "symbol",
              "value": "月"
            }
          },
          {
            "en": "Wednesday",
            "ja": "水曜日",
            "visual": {
              "kind": "symbol",
              "value": "水"
            }
          },
          {
            "en": "Friday",
            "ja": "金曜日",
            "visual": {
              "kind": "symbol",
              "value": "金"
            }
          }
        ],
        "cue": "何曜日？"
      },
      {
        "label": "教科",
        "q": "What subject do you want to study?",
        "pattern": "I want to study {x}.",
        "options": [
          {
            "en": "math",
            "ja": "算数",
            "visual": {
              "kind": "symbol",
              "value": "123"
            }
          },
          {
            "en": "science",
            "ja": "理科",
            "visual": {
              "kind": "symbol",
              "value": "🔬"
            }
          },
          {
            "en": "English",
            "ja": "英語",
            "visual": {
              "kind": "symbol",
              "value": "ABC"
            }
          }
        ],
        "cue": "何の教科を勉強したい？"
      },
      {
        "label": "昼休み",
        "q": "What do you want to do at lunch break?",
        "pattern": "I want to {x}.",
        "options": [
          {
            "en": "read",
            "ja": "読書する",
            "visual": {
              "kind": "symbol",
              "value": "📖"
            }
          },
          {
            "en": "play soccer",
            "ja": "サッカーをする",
            "visual": {
              "kind": "symbol",
              "value": "⚽"
            }
          },
          {
            "en": "draw",
            "ja": "絵を描く",
            "visual": {
              "kind": "symbol",
              "value": "🖍"
            }
          }
        ],
        "cue": "昼休みは何をしたい？"
      }
    ],
    "book": "",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "kind": "pair",
    "prep": "2人で端末1台。答えを選ぶ前に、必要なら「聞く」で英語を確認。",
    "steps": [
      "Aさんが、ひみつのカードを1つ選ぶ。",
      "画面を隠してBさんに渡す。Bさんは英語で聞き、Aさんの答えを聞いて選ぶ。",
      "同じ流れで3つのカードをそろえる。",
      "二人のカードを見比べ、役割を交代する。"
    ],
    "support": "英語を読めない児童には先生のモデル音声・絵カード・日本語の選択肢を活用。相手が聞き返す時間を保障する。"
  },
  {
    "id": "lunch",
    "grade": 5,
    "title": "ランチセット通信",
    "topic": "買い物・食事・注文",
    "goal": "相手の食事の希望を聞き、メニューをそろえる。",
    "slots": [
      {
        "label": "主食",
        "q": "What would you like?",
        "pattern": "I'd like {x}.",
        "options": [
          {
            "en": "rice",
            "ja": "ごはん",
            "visual": {
              "kind": "symbol",
              "value": "🍚"
            }
          },
          {
            "en": "pasta",
            "ja": "パスタ",
            "visual": {
              "kind": "symbol",
              "value": "🍝"
            }
          },
          {
            "en": "a sandwich",
            "ja": "サンドイッチ",
            "visual": {
              "kind": "symbol",
              "value": "🥪"
            }
          }
        ],
        "cue": "何を食べたい？"
      },
      {
        "label": "飲み物",
        "q": "What would you like to drink?",
        "pattern": "I'd like {x}.",
        "options": [
          {
            "en": "water",
            "ja": "水",
            "visual": {
              "kind": "symbol",
              "value": "💧"
            }
          },
          {
            "en": "tea",
            "ja": "お茶",
            "visual": {
              "kind": "symbol",
              "value": "🍵"
            }
          },
          {
            "en": "orange juice",
            "ja": "オレンジジュース",
            "visual": {
              "kind": "symbol",
              "value": "🧃"
            }
          }
        ],
        "cue": "何を飲みたい？"
      },
      {
        "label": "デザート",
        "q": "What would you like for dessert?",
        "pattern": "I'd like {x}.",
        "options": [
          {
            "en": "an apple",
            "ja": "リンゴ",
            "visual": {
              "kind": "symbol",
              "value": "🍎"
            }
          },
          {
            "en": "ice cream",
            "ja": "アイス",
            "visual": {
              "kind": "symbol",
              "value": "🍨"
            }
          },
          {
            "en": "yogurt",
            "ja": "ヨーグルト",
            "visual": {
              "kind": "symbol",
              "value": "🥣"
            }
          }
        ],
        "cue": "デザートは何がいい？"
      }
    ],
    "book": "",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "kind": "pair",
    "prep": "2人で端末1台。答えを選ぶ前に、必要なら「聞く」で英語を確認。",
    "steps": [
      "Aさんが、ひみつのカードを1つ選ぶ。",
      "画面を隠してBさんに渡す。Bさんは英語で聞き、Aさんの答えを聞いて選ぶ。",
      "同じ流れで3つのカードをそろえる。",
      "二人のカードを見比べ、役割を交代する。"
    ],
    "support": "英語を読めない児童には先生のモデル音声・絵カード・日本語の選択肢を活用。相手が聞き返す時間を保障する。"
  },
  {
    "id": "school",
    "grade": 5,
    "title": "学校の案内係",
    "topic": "学校・施設・場所",
    "goal": "架空の学校で会う場所や時刻を伝え合う。",
    "slots": [
      {
        "label": "場所",
        "q": "Where shall we meet?",
        "pattern": "At the {x}.",
        "options": [
          {
            "en": "library",
            "ja": "図書室",
            "visual": {
              "kind": "symbol",
              "value": "📚"
            }
          },
          {
            "en": "gym",
            "ja": "体育館",
            "visual": {
              "kind": "symbol",
              "value": "🏀"
            }
          },
          {
            "en": "entrance",
            "ja": "入口",
            "visual": {
              "kind": "symbol",
              "value": "🚪"
            }
          }
        ],
        "cue": "どこで会う？"
      },
      {
        "label": "曜日",
        "q": "What day?",
        "pattern": "{x}.",
        "options": [
          {
            "en": "Monday",
            "ja": "月曜日",
            "visual": {
              "kind": "symbol",
              "value": "月"
            }
          },
          {
            "en": "Wednesday",
            "ja": "水曜日",
            "visual": {
              "kind": "symbol",
              "value": "水"
            }
          },
          {
            "en": "Friday",
            "ja": "金曜日",
            "visual": {
              "kind": "symbol",
              "value": "金"
            }
          }
        ],
        "cue": "何曜日？"
      },
      {
        "label": "時刻",
        "q": "What time?",
        "pattern": "At {x}.",
        "options": [
          {
            "en": "one",
            "ja": "1時",
            "visual": {
              "kind": "clock",
              "value": 1
            }
          },
          {
            "en": "two",
            "ja": "2時",
            "visual": {
              "kind": "clock",
              "value": 2
            }
          },
          {
            "en": "three",
            "ja": "3時",
            "visual": {
              "kind": "clock",
              "value": 3
            }
          }
        ],
        "cue": "何時？"
      }
    ],
    "book": "",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "kind": "pair",
    "prep": "2人で端末1台。答えを選ぶ前に、必要なら「聞く」で英語を確認。",
    "steps": [
      "Aさんが、ひみつのカードを1つ選ぶ。",
      "画面を隠してBさんに渡す。Bさんは英語で聞き、Aさんの答えを聞いて選ぶ。",
      "同じ流れで3つのカードをそろえる。",
      "二人のカードを見比べ、役割を交代する。"
    ],
    "support": "英語を読めない児童には先生のモデル音声・絵カード・日本語の選択肢を活用。相手が聞き返す時間を保障する。"
  },
  {
    "id": "travel",
    "grade": 6,
    "title": "旅行プランを受信せよ",
    "topic": "国・旅行・行きたい場所",
    "goal": "旅先としたいことを伝え、旅行プランを完成する。",
    "slots": [
      {
        "label": "行きたい国",
        "q": "Where do you want to go?",
        "pattern": "I want to go to {x}.",
        "options": [
          {
            "en": "Australia",
            "ja": "オーストラリア",
            "visual": {
              "kind": "symbol",
              "value": "🇦🇺"
            }
          },
          {
            "en": "Canada",
            "ja": "カナダ",
            "visual": {
              "kind": "symbol",
              "value": "🇨🇦"
            }
          },
          {
            "en": "Italy",
            "ja": "イタリア",
            "visual": {
              "kind": "symbol",
              "value": "🇮🇹"
            }
          }
        ],
        "cue": "どこへ行きたい？"
      },
      {
        "label": "活動",
        "q": "What do you want to do there?",
        "pattern": "I want to {x}.",
        "options": [
          {
            "en": "visit a museum",
            "ja": "博物館へ行く",
            "visual": {
              "kind": "symbol",
              "value": "🏛"
            }
          },
          {
            "en": "see animals",
            "ja": "動物を見る",
            "visual": {
              "kind": "symbol",
              "value": "🐘"
            }
          },
          {
            "en": "try local food",
            "ja": "地元の食べ物を味わう",
            "visual": {
              "kind": "symbol",
              "value": "🍽"
            }
          }
        ],
        "cue": "そこで何をしたい？"
      },
      {
        "label": "おみやげ",
        "q": "What do you want to buy?",
        "pattern": "I want to buy {x}.",
        "options": [
          {
            "en": "a postcard",
            "ja": "絵はがき",
            "visual": {
              "kind": "symbol",
              "value": "✉"
            }
          },
          {
            "en": "a book",
            "ja": "本",
            "visual": {
              "kind": "symbol",
              "value": "📕"
            }
          },
          {
            "en": "a souvenir",
            "ja": "おみやげ",
            "visual": {
              "kind": "symbol",
              "value": "🎁"
            }
          }
        ],
        "cue": "何を買いたい？"
      }
    ],
    "book": "",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "kind": "pair",
    "prep": "2人で端末1台。答えを選ぶ前に、必要なら「聞く」で英語を確認。",
    "steps": [
      "Aさんが、ひみつのカードを1つ選ぶ。",
      "画面を隠してBさんに渡す。Bさんは英語で聞き、Aさんの答えを聞いて選ぶ。",
      "同じ流れで3つのカードをそろえる。",
      "二人のカードを見比べ、役割を交代する。"
    ],
    "support": "英語を読めない児童には先生のモデル音声・絵カード・日本語の選択肢を活用。相手が聞き返す時間を保障する。"
  },
  {
    "id": "dream",
    "grade": 6,
    "title": "未来の自分インタビュー",
    "topic": "職業・将来・得意",
    "goal": "架空の将来の夢と得意なことを聞き、プロフィールを作る。",
    "slots": [
      {
        "label": "職業",
        "q": "What do you want to be?",
        "pattern": "I want to be {x}.",
        "options": [
          {
            "en": "a teacher",
            "ja": "先生",
            "visual": {
              "kind": "symbol",
              "value": "📚"
            }
          },
          {
            "en": "a chef",
            "ja": "料理人",
            "visual": {
              "kind": "symbol",
              "value": "🍳"
            }
          },
          {
            "en": "a scientist",
            "ja": "科学者",
            "visual": {
              "kind": "symbol",
              "value": "🔬"
            }
          }
        ],
        "cue": "何になりたい？"
      },
      {
        "label": "好きなこと",
        "q": "What do you like?",
        "pattern": "I like {x}.",
        "options": [
          {
            "en": "reading",
            "ja": "読書",
            "visual": {
              "kind": "symbol",
              "value": "📖"
            }
          },
          {
            "en": "cooking",
            "ja": "料理",
            "visual": {
              "kind": "symbol",
              "value": "🍳"
            }
          },
          {
            "en": "science",
            "ja": "科学",
            "visual": {
              "kind": "symbol",
              "value": "🔬"
            }
          }
        ],
        "cue": "何が好き？"
      },
      {
        "label": "得意なこと",
        "q": "What are you good at?",
        "pattern": "I'm good at {x}.",
        "options": [
          {
            "en": "drawing",
            "ja": "絵を描くこと",
            "visual": {
              "kind": "symbol",
              "value": "🖍"
            }
          },
          {
            "en": "listening",
            "ja": "話を聞くこと",
            "visual": {
              "kind": "symbol",
              "value": "👂"
            }
          },
          {
            "en": "making things",
            "ja": "物を作ること",
            "visual": {
              "kind": "symbol",
              "value": "🛠"
            }
          }
        ],
        "cue": "何がとくい？"
      }
    ],
    "book": "",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "kind": "pair",
    "prep": "2人で端末1台。答えを選ぶ前に、必要なら「聞く」で英語を確認。",
    "steps": [
      "Aさんが、ひみつのカードを1つ選ぶ。",
      "画面を隠してBさんに渡す。Bさんは英語で聞き、Aさんの答えを聞いて選ぶ。",
      "同じ流れで3つのカードをそろえる。",
      "二人のカードを見比べ、役割を交代する。"
    ],
    "support": "英語を読めない児童には先生のモデル音声・絵カード・日本語の選択肢を活用。相手が聞き返す時間を保障する。"
  },
  {
    "id": "memory",
    "grade": 6,
    "title": "思い出の通信記録",
    "topic": "過去・思い出・休日",
    "goal": "架空の休日についてたずね、思い出カードを再現する。",
    "slots": [
      {
        "label": "行った場所",
        "q": "Where did you go?",
        "pattern": "I went to {x}.",
        "options": [
          {
            "en": "the park",
            "ja": "公園",
            "visual": {
              "kind": "symbol",
              "value": "🌳"
            }
          },
          {
            "en": "the zoo",
            "ja": "動物園",
            "visual": {
              "kind": "symbol",
              "value": "🦒"
            }
          },
          {
            "en": "the library",
            "ja": "図書館",
            "visual": {
              "kind": "symbol",
              "value": "📚"
            }
          }
        ],
        "cue": "どこへ行った？"
      },
      {
        "label": "したこと",
        "q": "What did you do?",
        "pattern": "I {x}.",
        "options": [
          {
            "en": "took pictures",
            "ja": "写真を撮った",
            "visual": {
              "kind": "symbol",
              "value": "📷"
            }
          },
          {
            "en": "read a book",
            "ja": "本を読んだ",
            "visual": {
              "kind": "symbol",
              "value": "📖"
            }
          },
          {
            "en": "walked around",
            "ja": "歩き回った",
            "visual": {
              "kind": "symbol",
              "value": "👣"
            }
          }
        ],
        "cue": "何をした？"
      },
      {
        "label": "感想",
        "q": "How was it?",
        "pattern": "It was {x}.",
        "options": [
          {
            "en": "fun",
            "ja": "楽しかった",
            "visual": {
              "kind": "symbol",
              "value": "😄"
            }
          },
          {
            "en": "great",
            "ja": "すばらしかった",
            "visual": {
              "kind": "symbol",
              "value": "👍"
            }
          },
          {
            "en": "interesting",
            "ja": "おもしろかった",
            "visual": {
              "kind": "symbol",
              "value": "💡"
            }
          }
        ],
        "cue": "どうだった？"
      }
    ],
    "book": "",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "kind": "pair",
    "prep": "2人で端末1台。答えを選ぶ前に、必要なら「聞く」で英語を確認。",
    "steps": [
      "Aさんが、ひみつのカードを1つ選ぶ。",
      "画面を隠してBさんに渡す。Bさんは英語で聞き、Aさんの答えを聞いて選ぶ。",
      "同じ流れで3つのカードをそろえる。",
      "二人のカードを見比べ、役割を交代する。"
    ],
    "support": "英語を読めない児童には先生のモデル音声・絵カード・日本語の選択肢を活用。相手が聞き返す時間を保障する。"
  },
  {
    "id": "greet",
    "grade": 3,
    "title": "あいさつリレー",
    "topic": "あいさつ・名前",
    "goal": "友達と出会い、あいさつを交わす。",
    "mode": "全体",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 5,
    "phrases": [
      "Hello!",
      "I'm ...",
      "Nice to meet you."
    ],
    "prep": "なし。架空の名前も可。",
    "steps": [
      "先生が2人で例を示す。",
      "隣同士であいさつする。",
      "席の近い別の相手ともう一度交わす。"
    ],
    "book": "Let's Try! 1 Unit 1",
    "kind": "guide",
    "support": "例を先にモデルとして聞く。必要に応じて絵カード・身振りを併用し、児童に合う語句数に絞る。"
  },
  {
    "id": "feeling",
    "grade": 3,
    "title": "気分のジェスチャー通信",
    "topic": "気持ち・感情",
    "goal": "身振りを手がかりに気持ちを聞く。",
    "mode": "ペア対面",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 5,
    "phrases": [
      "How are you?",
      "I'm happy.",
      "I'm sleepy."
    ],
    "prep": "happy / sleepy / fineなどの絵カード。気分の告白は求めない。",
    "steps": [
      "架空の気分カードを選ぶ。",
      "身振りと英語で伝える。",
      "聞き手がカードを指し、役割を交換。"
    ],
    "book": "Let's Try! 1 Unit 2",
    "kind": "guide",
    "support": "例を先にモデルとして聞く。必要に応じて絵カード・身振りを併用し、児童に合う語句数に絞る。"
  },
  {
    "id": "count",
    "grade": 3,
    "title": "数の探査ミッション",
    "topic": "数・数える",
    "goal": "同じ種類の物を数え、数を伝える。",
    "mode": "グループ",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 8,
    "phrases": [
      "How many pencils?",
      "Five."
    ],
    "prep": "鉛筆など同種の実物を1〜10個。",
    "steps": [
      "グループで実物を並べる。",
      "Aが数をたずね、Bが数えて答える。",
      "数と物を変えて交代する。"
    ],
    "book": "Let's Try! 1 Unit 3",
    "kind": "guide",
    "support": "例を先にモデルとして聞く。必要に応じて絵カード・身振りを併用し、児童に合う語句数に絞る。"
  },
  {
    "id": "guess",
    "grade": 3,
    "title": "ひみつの物を当てよう",
    "topic": "物・動物・色・ヒント",
    "goal": "手がかりを聞いて物の名前を推測する。",
    "mode": "全体",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 8,
    "phrases": [
      "What's this?",
      "Hint, please.",
      "It's yellow."
    ],
    "prep": "果物など身近な絵カード6枚。",
    "steps": [
      "先生が1枚を隠して特徴を伝える。",
      "児童が候補を選ぶ。",
      "慣れたら児童が出題者になる。"
    ],
    "book": "Let's Try! 1 Unit 8",
    "kind": "guide",
    "support": "例を先にモデルとして聞く。必要に応じて絵カード・身振りを併用し、児童に合う語句数に絞る。"
  },
  {
    "id": "animal",
    "grade": 3,
    "title": "どうぶつ変身インタビュー",
    "topic": "動物・自己紹介",
    "goal": "英語の質問と肯定・否定で動物を推測する。",
    "mode": "ペア対面",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 8,
    "phrases": [
      "Are you a cat?",
      "Yes, I am.",
      "No, I'm not."
    ],
    "prep": "動物カード。",
    "steps": [
      "出題者がカードを秘密に選ぶ。",
      "相手が動物名を変えながら質問する。",
      "当てたら交代する。"
    ],
    "book": "Let's Try! 1 Unit 9",
    "kind": "guide",
    "support": "例を先にモデルとして聞く。必要に応じて絵カード・身振りを併用し、児童に合う語句数に絞る。"
  },
  {
    "id": "week",
    "grade": 4,
    "title": "曜日イベント会議",
    "topic": "曜日・好きなもの",
    "goal": "好きな曜日と活動を伝え合う。",
    "mode": "グループ",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "phrases": [
      "What day do you like?",
      "I like Fridays."
    ],
    "prep": "曜日カードと活動カード。",
    "steps": [
      "各自が好きな曜日を選ぶ。",
      "順番に曜日を伝え、似た答えを探す。",
      "架空のイベントの曜日を相談して決める。"
    ],
    "book": "",
    "kind": "guide",
    "support": "例を先にモデルとして聞く。必要に応じて絵カード・身振りを併用し、児童に合う語句数に絞る。"
  },
  {
    "id": "stationery",
    "grade": 4,
    "title": "文房具レスキュー",
    "topic": "文房具・持ち物",
    "goal": "相手に必要な持ち物があるか確かめる。",
    "mode": "ペア対面",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "phrases": [
      "Do you have a ruler?",
      "Yes, I do.",
      "No, I don't."
    ],
    "prep": "文房具の絵カード各5枚。",
    "steps": [
      "架空の持ち物カードを別々に選ぶ。",
      "相手に必要な物があるか質問する。",
      "確認した物を紙に並べ、役割交代。"
    ],
    "book": "",
    "kind": "guide",
    "support": "例を先にモデルとして聞く。必要に応じて絵カード・身振りを併用し、児童に合う語句数に絞る。"
  },
  {
    "id": "time",
    "grade": 4,
    "title": "時計合わせ通信",
    "topic": "時計・時刻",
    "goal": "聞いた時刻を時計で表す。",
    "mode": "ペア対面",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 8,
    "phrases": [
      "What time is it?",
      "It's three o'clock."
    ],
    "prep": "針を動かせる時計2つ。",
    "steps": [
      "Aが時計を隠して時刻を決める。",
      "Bが質問し同じ時刻を作る。",
      "二人で比べて交代。"
    ],
    "book": "",
    "kind": "guide",
    "support": "例を先にモデルとして聞く。必要に応じて絵カード・身振りを併用し、児童に合う語句数に絞る。"
  },
  {
    "id": "place",
    "grade": 4,
    "title": "学校のお気に入りツアー",
    "topic": "学校・施設",
    "goal": "好きな場所を紹介し、友達がどこか当てる。",
    "mode": "グループ",
    "skills": [
      "聞く",
      "発表"
    ],
    "minutes": 10,
    "phrases": [
      "This is my favorite place.",
      "I like the library."
    ],
    "prep": "架空の校内施設カード。",
    "steps": [
      "好きな場所を選び、紹介を準備。",
      "小グループで紹介を聞く。",
      "聞き手が施設を指し、理由も尋ねられる場合は尋ねる。"
    ],
    "book": "",
    "kind": "guide",
    "support": "例を先にモデルとして聞く。必要に応じて絵カード・身振りを併用し、児童に合う語句数に絞る。"
  },
  {
    "id": "lowercase",
    "grade": 4,
    "title": "小文字の仲間さがし",
    "topic": "アルファベット・大文字・小文字",
    "goal": "大文字と小文字の形と音に慣れる。",
    "mode": "グループ",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 8,
    "phrases": [
      "The B card, please.",
      "Here you are."
    ],
    "prep": "大小文字カードを数組。",
    "steps": [
      "各自に文字を配る。",
      "英語で必要な文字を頼み、ペアをそろえる。",
      "声で名前を確かめて次のセットへ。"
    ],
    "book": "",
    "kind": "guide",
    "support": "例を先にモデルとして聞く。必要に応じて絵カード・身振りを併用し、児童に合う語句数に絞る。"
  },
  {
    "id": "can",
    "grade": 5,
    "title": "できることオーディション",
    "topic": "できること・スポーツ",
    "goal": "質問で架空のチームの特技を確認する。",
    "mode": "グループ",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "phrases": [
      "Can you swim?",
      "Yes, I can.",
      "No, I can't."
    ],
    "prep": "架空の特技カード。実際の能力を評価しない。",
    "steps": [
      "役割カードを選ぶ。",
      "必要な特技をたずねる。",
      "見つけた仲間とチーム案を紹介する。"
    ],
    "book": "",
    "kind": "guide",
    "support": "例を先にモデルとして聞く。必要に応じて絵カード・身振りを併用し、児童に合う語句数に絞る。"
  },
  {
    "id": "birthday",
    "grade": 5,
    "title": "誕生日カレンダー",
    "topic": "月・日付・誕生日",
    "goal": "日付を聞き取って架空の予定を整理する。",
    "mode": "ペア対面",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "phrases": [
      "When is your birthday?",
      "It's May fifth."
    ],
    "prep": "架空の誕生日カードとカレンダー。実際の生年月日不要。",
    "steps": [
      "Aがカードの日付を選ぶ。",
      "Bが質問してカレンダーに印を付ける。",
      "日付を比較して交代。"
    ],
    "book": "",
    "kind": "guide",
    "support": "例を先にモデルとして聞く。必要に応じて絵カード・身振りを併用し、児童に合う語句数に絞る。"
  },
  {
    "id": "directions",
    "grade": 5,
    "title": "教室ロボット道案内",
    "topic": "方向・道案内",
    "goal": "英語の道案内を聞き、目的地へ進む。",
    "mode": "ペア対面",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "phrases": [
      "Go straight.",
      "Turn left.",
      "Turn right."
    ],
    "prep": "4×4の自作方眼、コマ、目的地カード。",
    "steps": [
      "コマの向きと出発点をそろえる。",
      "案内役だけ目的地を見て一歩ずつ指示する。",
      "目的地に着いたか確認し、向きを変えて再挑戦。"
    ],
    "book": "",
    "kind": "guide",
    "support": "例を先にモデルとして聞く。必要に応じて絵カード・身振りを併用し、児童に合う語句数に絞る。"
  },
  {
    "id": "price",
    "grade": 5,
    "title": "予算で買い物ミッション",
    "topic": "買い物・値段・数",
    "goal": "値段をたずね、予算内で商品を選ぶ。",
    "mode": "グループ",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 15,
    "phrases": [
      "How much is it?",
      "It's three hundred yen.",
      "I'd like this one."
    ],
    "prep": "架空の商品カード、価格、予算カード。",
    "steps": [
      "役割を店員と客に分ける。",
      "客は必要品の値段を英語で尋ねる。",
      "予算内に収まるか一緒に確認し交代。"
    ],
    "book": "",
    "kind": "guide",
    "support": "例を先にモデルとして聞く。必要に応じて絵カード・身振りを併用し、児童に合う語句数に絞る。"
  },
  {
    "id": "reading",
    "grade": 5,
    "title": "英語の看板を探せ",
    "topic": "文字・読む・学校",
    "goal": "音声で慣れた語句を見つけ、意味と結び付ける。",
    "mode": "全体",
    "skills": [
      "読む",
      "聞く"
    ],
    "minutes": 8,
    "phrases": [
      "library",
      "gym",
      "music room"
    ],
    "prep": "先生が準備した文字カードと場所の絵。",
    "steps": [
      "絵と音声で語句を確認。",
      "聞いた語と同じ文字カードを探す。",
      "学校案内の地図に貼る。"
    ],
    "book": "",
    "kind": "guide",
    "support": "例を先にモデルとして聞く。必要に応じて絵カード・身振りを併用し、児童に合う語句数に絞る。"
  },
  {
    "id": "ecosystem",
    "grade": 6,
    "title": "動物たちを守る会議",
    "topic": "動物・生息地・自然・環境",
    "goal": "動物の特徴やすみかを伝えて保護案を相談する。",
    "mode": "グループ",
    "skills": [
      "聞く",
      "やり取り",
      "発表"
    ],
    "minutes": 15,
    "phrases": [
      "It lives in the forest.",
      "We can protect its home."
    ],
    "prep": "事実確認済みの動物と生息環境カード。",
    "steps": [
      "グループで動物を一種選ぶ。",
      "すみかと必要なものを確かめる。",
      "守るための行動を一つ選び、英語で紹介する。"
    ],
    "book": "",
    "kind": "guide",
    "support": "例を先にモデルとして聞く。必要に応じて絵カード・身振りを併用し、児童に合う語句数に絞る。"
  },
  {
    "id": "country",
    "grade": 6,
    "title": "世界旅行ポスター",
    "topic": "国・観光・文化",
    "goal": "行きたい国としたいことを伝える。",
    "mode": "グループ",
    "skills": [
      "発表",
      "聞く"
    ],
    "minutes": 15,
    "phrases": [
      "I want to go to Canada.",
      "I want to see ..."
    ],
    "prep": "事実確認済みの地図・写真・短い情報カード。",
    "steps": [
      "行きたい場所と理由を選ぶ。",
      "ポスターを作り短い英文を準備する。",
      "聞き手が行きたい場所をたずねる。"
    ],
    "book": "",
    "kind": "guide",
    "support": "例を先にモデルとして聞く。必要に応じて絵カード・身振りを併用し、児童に合う語句数に絞る。"
  },
  {
    "id": "memory-show",
    "grade": 6,
    "title": "思い出のミニ放送",
    "topic": "過去・学校行事・思い出",
    "goal": "経験を時系列で整理して発表する。",
    "mode": "グループ",
    "skills": [
      "聞く",
      "発表"
    ],
    "minutes": 10,
    "phrases": [
      "I went to ...",
      "I enjoyed ...",
      "It was fun."
    ],
    "prep": "架空の行事カード。写真や個人情報は不要。",
    "steps": [
      "出来事と感想をカードから選ぶ。",
      "短い文を準備して発表する。",
      "聞き手が一つ内容を確認する。"
    ],
    "book": "",
    "kind": "guide",
    "support": "例を先にモデルとして聞く。必要に応じて絵カード・身振りを併用し、児童に合う語句数に絞る。"
  },
  {
    "id": "future-card",
    "grade": 6,
    "title": "未来へのメッセージカード",
    "topic": "将来・職業・書く",
    "goal": "慣れ親しんだ表現を例を参考に書いて伝える。",
    "mode": "個人",
    "skills": [
      "書く",
      "発表"
    ],
    "minutes": 15,
    "phrases": [
      "I want to be a ...",
      "I like ..."
    ],
    "prep": "紙、職業語彙カード、4線等は学習状況に応じる。",
    "steps": [
      "架空の未来の自分を選ぶ。",
      "既習表現を参考に1〜2文を書く。",
      "読み合い、内容を伝えられたか振り返る。"
    ],
    "book": "",
    "kind": "guide",
    "support": "例を先にモデルとして聞く。必要に応じて絵カード・身振りを併用し、児童に合う語句数に絞る。"
  },
  {
    "id": "school-next",
    "grade": 6,
    "title": "中学校への質問カード",
    "topic": "中学校・部活動・将来",
    "goal": "したいことを伝え、相手の希望を聞く。",
    "mode": "ペア対面",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "phrases": [
      "What do you want to do?",
      "I want to join the tennis club."
    ],
    "prep": "教科や部活動のカード。",
    "steps": [
      "それぞれ関心のある架空の活動を選ぶ。",
      "希望を英語で聞き合う。",
      "共通点や違いを紹介する。"
    ],
    "book": "",
    "kind": "guide",
    "support": "例を先にモデルとして聞く。必要に応じて絵カード・身振りを併用し、児童に合う語句数に絞る。"
  },
  {
    "id": "room-designer",
    "grade": 5,
    "title": "お部屋デザイナー",
    "topic": "前置詞・位置・場所・家具・おもちゃ・部屋・where・on・under・next to・in・left・right",
    "goal": "相手に物の場所を英語でたずねて、同じ部屋を作る。",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "kind": "pair",
    "book": "",
    "prep": "2人で端末1台。はじめに配置図を見ながら質問と短い答えを聞いてみる。",
    "steps": [
      "Aさんが物の置き場所を絵から選ぶ。",
      "画面をかくしてBさんに渡す。Bさんは英語で質問し、Aさんの答えを聞いて同じ位置を選ぶ。",
      "3つの物を置いたら、二人の部屋を見くらべる。",
      "役割を交代する。慣れたら実物を使って同じ活動をする。"
    ],
    "support": "学年は発展活動としてのおすすめ。on / under / next to / in などは絵で確認する。左右は画面を見る人からの向き。短い返答でもよい。位置を聞き直したり、身振りを使ったりしてもよい。",
    "slots": [
      {
        "label": "ボール",
        "q": "Where is the ball?",
        "cue": "ボールはどこ？",
        "pattern": "It's {x}.",
        "options": [
          {
            "en": "on the table",
            "ja": "机の上",
            "visual": {
              "kind": "room",
              "value": "table:on"
            }
          },
          {
            "en": "under the table",
            "ja": "机の下",
            "visual": {
              "kind": "room",
              "value": "table:under"
            }
          },
          {
            "en": "next to the table",
            "ja": "机のとなり",
            "visual": {
              "kind": "room",
              "value": "table:next"
            }
          }
        ]
      },
      {
        "label": "本",
        "q": "Where is the book?",
        "cue": "本はどこ？",
        "pattern": "It's {x}.",
        "options": [
          {
            "en": "on the chair",
            "ja": "いすの上",
            "visual": {
              "kind": "room",
              "value": "chair:on"
            }
          },
          {
            "en": "under the chair",
            "ja": "いすの下",
            "visual": {
              "kind": "room",
              "value": "chair:under"
            }
          },
          {
            "en": "next to the chair",
            "ja": "いすのとなり",
            "visual": {
              "kind": "room",
              "value": "chair:next"
            }
          }
        ]
      },
      {
        "label": "ロボット",
        "q": "Where is the robot?",
        "cue": "ロボットはどこ？",
        "pattern": "It's {x}.",
        "options": [
          {
            "en": "in the box",
            "ja": "箱の中",
            "visual": {
              "kind": "room",
              "value": "box:in"
            }
          },
          {
            "en": "to the left of the box",
            "ja": "箱の左",
            "visual": {
              "kind": "room",
              "value": "box:left"
            }
          },
          {
            "en": "to the right of the box",
            "ja": "箱の右",
            "visual": {
              "kind": "room",
              "value": "box:right"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "parfait-shop",
    "grade": 4,
    "title": "パフェ屋さん",
    "topic": "食べ物・果物・アイス・デザート・料理・買い物・注文・パフェ・what do you want",
    "goal": "好きなアイス・果物・ソースを英語で伝えてパフェを作る。",
    "slots": [
      {
        "label": "アイス",
        "q": "What ice cream do you want?",
        "cue": "何のアイスがいい？",
        "pattern": "{x}, please.",
        "options": [
          {
            "en": "vanilla ice cream",
            "ja": "バニラ",
            "visual": {
              "kind": "food",
              "value": "vanilla"
            }
          },
          {
            "en": "chocolate ice cream",
            "ja": "チョコ",
            "visual": {
              "kind": "food",
              "value": "chocolate"
            }
          },
          {
            "en": "strawberry ice cream",
            "ja": "いちご",
            "visual": {
              "kind": "food",
              "value": "berry-ice"
            }
          }
        ]
      },
      {
        "label": "くだもの",
        "q": "What fruit do you want?",
        "cue": "何のくだものがいい？",
        "pattern": "{x}, please.",
        "options": [
          {
            "en": "bananas",
            "ja": "バナナ",
            "visual": {
              "kind": "food",
              "value": "banana"
            }
          },
          {
            "en": "strawberries",
            "ja": "いちご",
            "visual": {
              "kind": "food",
              "value": "strawberry"
            }
          },
          {
            "en": "blueberries",
            "ja": "ブルーベリー",
            "visual": {
              "kind": "food",
              "value": "blueberry"
            }
          }
        ]
      },
      {
        "label": "ソース",
        "q": "What sauce do you want?",
        "cue": "何のソースがいい？",
        "pattern": "{x}, please.",
        "options": [
          {
            "en": "chocolate sauce",
            "ja": "チョコソース",
            "visual": {
              "kind": "food",
              "value": "choc-sauce"
            }
          },
          {
            "en": "caramel sauce",
            "ja": "キャラメル",
            "visual": {
              "kind": "food",
              "value": "caramel-sauce"
            }
          },
          {
            "en": "strawberry sauce",
            "ja": "いちごソース",
            "visual": {
              "kind": "food",
              "value": "berry-sauce"
            }
          }
        ]
      }
    ],
    "book": "",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "kind": "pair",
    "prep": "2人で端末1台。最初に絵と英語を見ながら「質問を聞く」「答えを聞く」で練習。",
    "steps": [
      "Aさんがひみつの注文を絵から選ぶ。",
      "画面をかくしてBさんに渡す。Bさんが英語で質問し、Aさんの答えを聞いて同じものを選ぶ。",
      "3つ選んだら、二人の料理を並べて見くらべる。",
      "役割を交代して、違う組み合わせで遊ぶ。"
    ],
    "support": "英語で実際に伝えることが目標。単語だけの返答でもよい。聞き直したり身振りで補ったりしてよい。食品は架空の注文で、食物アレルギー等の個人情報入力や実際の調理は不要。学年は独自のおすすめ。"
  },
  {
    "id": "pizza-shop",
    "grade": 4,
    "title": "ピザ屋さん",
    "topic": "食べ物・料理・買い物・注文・ピザ・数・個数・トッピング・how many",
    "goal": "ソースとトッピングの種類・個数を聞いてピザを作る。",
    "slots": [
      {
        "label": "ソース",
        "q": "What sauce do you want?",
        "cue": "何のソースがいい？",
        "pattern": "{x}, please.",
        "options": [
          {
            "en": "tomato sauce",
            "ja": "トマトソース",
            "visual": {
              "kind": "food",
              "value": "tomato-sauce"
            }
          },
          {
            "en": "white sauce",
            "ja": "ホワイトソース",
            "visual": {
              "kind": "food",
              "value": "white-sauce"
            }
          },
          {
            "en": "basil sauce",
            "ja": "バジルソース",
            "visual": {
              "kind": "food",
              "value": "basil-sauce"
            }
          }
        ]
      },
      {
        "label": "トッピング",
        "q": "What topping do you want?",
        "cue": "何をのせたい？",
        "pattern": "{x}, please.",
        "options": [
          {
            "en": "tomato slices",
            "ja": "トマト",
            "visual": {
              "kind": "food",
              "value": "tomato"
            }
          },
          {
            "en": "mushrooms",
            "ja": "きのこ",
            "visual": {
              "kind": "food",
              "value": "mushroom"
            }
          },
          {
            "en": "olives",
            "ja": "オリーブ",
            "visual": {
              "kind": "food",
              "value": "olive"
            }
          }
        ]
      },
      {
        "label": "トッピングの数",
        "q": "How many?",
        "cue": "いくつのせる？",
        "pattern": "{x}, please.",
        "options": [
          {
            "en": "one",
            "ja": "1",
            "visual": {
              "kind": "number",
              "value": "1"
            }
          },
          {
            "en": "two",
            "ja": "2",
            "visual": {
              "kind": "number",
              "value": "2"
            }
          },
          {
            "en": "three",
            "ja": "3",
            "visual": {
              "kind": "number",
              "value": "3"
            }
          },
          {
            "en": "four",
            "ja": "4",
            "visual": {
              "kind": "number",
              "value": "4"
            }
          }
        ]
      }
    ],
    "book": "",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "kind": "pair",
    "prep": "2人で端末1台。最初に絵と英語を見ながら「質問を聞く」「答えを聞く」で練習。",
    "steps": [
      "Aさんがひみつの注文を絵から選ぶ。",
      "画面をかくしてBさんに渡す。Bさんが英語で質問し、Aさんの答えを聞いて同じものを選ぶ。",
      "3つ選んだら、二人の料理を並べて見くらべる。",
      "役割を交代して、違う組み合わせで遊ぶ。"
    ],
    "support": "英語で実際に伝えることが目標。単語だけの返答でもよい。聞き直したり身振りで補ったりしてよい。食品は架空の注文で、食物アレルギー等の個人情報入力や実際の調理は不要。学年は独自のおすすめ。"
  },
  {
    "id": "bento-maker",
    "grade": 5,
    "title": "おべんとう屋さん",
    "topic": "食べ物・料理・食事・買い物・注文・弁当・お弁当・野菜・would you like",
    "goal": "食事の希望を聞いてお弁当箱に3種類の料理を詰める。",
    "slots": [
      {
        "label": "ごはん",
        "q": "What would you like?",
        "cue": "ごはんは何がいい？",
        "pattern": "I'd like {x}.",
        "options": [
          {
            "en": "rice balls",
            "ja": "おにぎり",
            "visual": {
              "kind": "food",
              "value": "riceball"
            }
          },
          {
            "en": "rice",
            "ja": "ごはん",
            "visual": {
              "kind": "food",
              "value": "rice"
            }
          },
          {
            "en": "sushi rolls",
            "ja": "のり巻き",
            "visual": {
              "kind": "food",
              "value": "roll"
            }
          }
        ]
      },
      {
        "label": "おかず",
        "q": "What would you like for the main dish?",
        "cue": "おかずは何がいい？",
        "pattern": "I'd like {x}.",
        "options": [
          {
            "en": "grilled fish",
            "ja": "焼き魚",
            "visual": {
              "kind": "food",
              "value": "fish"
            }
          },
          {
            "en": "fried chicken",
            "ja": "からあげ",
            "visual": {
              "kind": "food",
              "value": "chicken"
            }
          },
          {
            "en": "an omelet",
            "ja": "オムレツ",
            "visual": {
              "kind": "food",
              "value": "omelet"
            }
          }
        ]
      },
      {
        "label": "やさい",
        "q": "What vegetables would you like?",
        "cue": "何のやさいがいい？",
        "pattern": "I'd like {x}.",
        "options": [
          {
            "en": "broccoli",
            "ja": "ブロッコリー",
            "visual": {
              "kind": "food",
              "value": "broccoli"
            }
          },
          {
            "en": "carrots",
            "ja": "にんじん",
            "visual": {
              "kind": "food",
              "value": "carrot"
            }
          },
          {
            "en": "cucumbers",
            "ja": "きゅうり",
            "visual": {
              "kind": "food",
              "value": "cucumber"
            }
          }
        ]
      }
    ],
    "book": "",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "kind": "pair",
    "prep": "2人で端末1台。最初に絵と英語を見ながら「質問を聞く」「答えを聞く」で練習。",
    "steps": [
      "Aさんがひみつの注文を絵から選ぶ。",
      "画面をかくしてBさんに渡す。Bさんが英語で質問し、Aさんの答えを聞いて同じものを選ぶ。",
      "3つ選んだら、二人の料理を並べて見くらべる。",
      "役割を交代して、違う組み合わせで遊ぶ。"
    ],
    "support": "英語で実際に伝えることが目標。単語だけの返答でもよい。聞き直したり身振りで補ったりしてよい。食品は架空の注文で、食物アレルギー等の個人情報入力や実際の調理は不要。学年は独自のおすすめ。"
  },
  {
    "id": "town-guide",
    "grade": 5,
    "title": "まちの道案内",
    "topic": "道案内・方向・場所・地図・学校・図書館・公園・turn left・turn right・go straight",
    "goal": "友だちの英語を聞いて、ロボットをひみつの目的地まで案内する。",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "kind": "route",
    "book": "",
    "phrases": [
      "Go straight.",
      "Turn left.",
      "Turn right.",
      "One more time, please.",
      "Where is the ...?"
    ],
    "prep": "2人で端末1台。最初に3つの指示を音声で聞き、曲がると向きが変わることを実演する。",
    "steps": [
      "案内役がひみつの目的地をえらぶ。道順のお手本を見て練習する。",
      "目的地をかくして端末を渡す。案内役は英語で一つずつ指示し、運転役は聞いたボタンを押す。",
      "着いた場所をふたりで確かめる。途中で迷ったら英語で聞き返し、必要なら案内役にだけ地図を見せ直す。",
      "役割を交代して別の目的地をえらぶ。"
    ],
    "support": "前・左・右はキャラクターの向きを基準にする。Turn left/right はその場で90度回転、Go straight は前方へ1マス移動。壁・盤外には進まない。英語の指示を短く繰り返し、身振りや日本語の補助も認める。発音採点なし。小学校向けの独自おすすめ活動。"
  },
  {
    "id": "space-treasure",
    "grade": 6,
    "title": "宇宙の宝さがし",
    "topic": "宝探し・冒険・方向・場所・道案内・宇宙・月面・turn left・turn right・go straight",
    "goal": "宇宙の地図で英語の指示を聞いて、ひみつの宝の場所を探す。",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "kind": "route",
    "book": "",
    "phrases": [
      "Go straight.",
      "Turn left.",
      "Turn right.",
      "One more time, please.",
      "Where is the ...?"
    ],
    "prep": "2人で端末1台。最初に3つの指示を音声で聞き、曲がると向きが変わることを実演する。",
    "steps": [
      "案内役がひみつの目的地をえらぶ。道順のお手本を見て練習する。",
      "目的地をかくして端末を渡す。案内役は英語で一つずつ指示し、運転役は聞いたボタンを押す。",
      "着いた場所をふたりで確かめる。途中で迷ったら英語で聞き返し、必要なら案内役にだけ地図を見せ直す。",
      "役割を交代して別の目的地をえらぶ。"
    ],
    "support": "前・左・右はキャラクターの向きを基準にする。Turn left/right はその場で90度回転、Go straight は前方へ1マス移動。壁・盤外には進まない。英語の指示を短く繰り返し、身振りや日本語の補助も認める。発音採点なし。小学校向けの独自おすすめ活動。"
  },
  {
    "id": "fruit-market",
    "grade": 5,
    "title": "フルーツマーケット",
    "topic": "食べ物・果物・買い物・値段・数・予算・how much・yen",
    "goal": "英語で値段を聞いて、予算内で果物を買う。",
    "kind": "shop",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "book": "",
    "phrases": [
      "How much is it?",
      "It's two hundred yen.",
      "One more time, please.",
      "I'd like this one, please.",
      "Here you are.",
      "Thank you."
    ],
    "prep": "2人で端末1台。架空のお金で遊ぶ。最初に100〜300円の英語を音声で聞いてみる。",
    "steps": [
      "お客さんが商品を選び、How much is it? とたずねる。",
      "店員に端末を渡し、店員がひみつの値段を選ぶ。英語で値段を伝える。",
      "画面を隠してお客さんに返す。聞いた値段を選び、二人で確認する。",
      "買うかどうか決め、予算の中で違う商品を2つ買うことを目指す。役割を交代する。"
    ],
    "support": "値段は架空の教材用。単語だけの返答や聞き直しを認める。計算はアプリで表示し、計算の速さ・発音を採点しない。実際のお金・購入・個人情報・外部送信は不要。学年は独自のおすすめ。"
  },
  {
    "id": "space-shop",
    "grade": 6,
    "title": "宇宙のおみやげ屋さん",
    "topic": "買い物・値段・お金・数・予算・旅行・おみやげ・how much・yen",
    "goal": "英語で値段を聞いて、予算内でおみやげを選ぶ。",
    "kind": "shop",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "book": "",
    "phrases": [
      "How much is it?",
      "It's two hundred yen.",
      "One more time, please.",
      "I'd like this one, please.",
      "Here you are.",
      "Thank you."
    ],
    "prep": "2人で端末1台。架空のお金で遊ぶ。最初に100〜300円の英語を音声で聞いてみる。",
    "steps": [
      "お客さんが商品を選び、How much is it? とたずねる。",
      "店員に端末を渡し、店員がひみつの値段を選ぶ。英語で値段を伝える。",
      "画面を隠してお客さんに返す。聞いた値段を選び、二人で確認する。",
      "買うかどうか決め、予算の中で違う商品を2つ買うことを目指す。役割を交代する。"
    ],
    "support": "値段は架空の教材用。単語だけの返答や聞き直しを認める。計算はアプリで表示し、計算の速さ・発音を採点しない。実際のお金・購入・個人情報・外部送信は不要。学年は独自のおすすめ。"
  },
  {
    "id": "food-listener",
    "grade": 3,
    "title": "たべものの音さがし",
    "topic": "聞く・リスニング・食べ物・果物・野菜・英単語",
    "goal": "英語の食べ物の名前を聞いて、同じ絵を選ぶ。",
    "kind": "solo",
    "mode": "個人",
    "skills": [
      "聞く"
    ],
    "minutes": 5,
    "book": "",
    "phrases": [
      "an apple",
      "a banana",
      "a strawberry",
      "a blueberry",
      "an orange",
      "a peach",
      "a tomato",
      "a mushroom",
      "an olive",
      "a carrot",
      "a cucumber",
      "broccoli"
    ],
    "prep": "1人で端末1台。音を聞ける環境で使う。端末内英語音声がない場合は文字ヒントまたは先生の読み上げで遊ぶ。",
    "steps": [
      "「英語を聞く」を押して音を聞く。",
      "4つの絵から同じものを選ぶ。何度聞いてもよい。",
      "6問で1回分。もう一度遊ぶと違う6問を練習できる。"
    ],
    "support": "学年は独自のおすすめ。採点・制限時間・個人記録なし。聞き違いは何度でもやり直せる。音声は端末内の合成音声。文字ヒント使用時は純粋な聞き取りとは区別する。"
  },
  {
    "id": "shape-signal",
    "grade": 4,
    "title": "色と形の信号",
    "topic": "聞く・リスニング・色・形・red・blue・circle・triangle・star",
    "goal": "色と形を英語で聞き、ぴったりの図形を探す。",
    "kind": "solo",
    "mode": "個人",
    "skills": [
      "聞く"
    ],
    "minutes": 5,
    "book": "",
    "phrases": [
      "a red circle",
      "a red triangle",
      "a red star",
      "a blue circle",
      "a blue triangle",
      "a blue star",
      "a yellow circle",
      "a yellow triangle",
      "a yellow star",
      "a green circle",
      "a green triangle",
      "a green star"
    ],
    "prep": "1人で端末1台。音を聞ける環境で使う。端末内英語音声がない場合は文字ヒントまたは先生の読み上げで遊ぶ。",
    "steps": [
      "「英語を聞く」を押して音を聞く。",
      "4つの絵から同じものを選ぶ。何度聞いてもよい。",
      "6問で1回分。もう一度遊ぶと違う6問を練習できる。"
    ],
    "support": "学年は独自のおすすめ。採点・制限時間・個人記録なし。聞き違いは何度でもやり直せる。音声は端末内の合成音声。文字ヒント使用時は純粋な聞き取りとは区別する。"
  },
  {
    "id": "school-picture",
    "grade": 5,
    "title": "学校の英単語絵合わせ",
    "topic": "読む・聞く・英単語・学校・文房具・持ち物・文字・絵合わせ",
    "goal": "身近な持ち物の英単語を読んだり聞いたりして絵と結びつける。",
    "kind": "solo",
    "mode": "個人",
    "skills": [
      "読む",
      "聞く"
    ],
    "minutes": 5,
    "book": "",
    "phrases": [
      "pencil",
      "ruler",
      "notebook",
      "book",
      "school bag",
      "scissors",
      "umbrella",
      "clock",
      "key",
      "hat",
      "shoes",
      "glasses"
    ],
    "prep": "1人で端末1台。音を聞ける環境で使う。端末内英語音声がない場合は文字ヒントまたは先生の読み上げで遊ぶ。",
    "steps": [
      "表示された英単語を見る。分からなければ「英語を聞く」を押す。",
      "4つの絵から同じものを選ぶ。何度聞いてもよい。",
      "6問で1回分。もう一度遊ぶと違う6問を練習できる。"
    ],
    "support": "学年は独自のおすすめ。採点・制限時間・個人記録なし。聞き違いは何度でもやり直せる。音声は端末内の合成音声。文字ヒント使用時は純粋な聞き取りとは区別する。"
  },
  {
    "id": "animal-bingo",
    "grade": 3,
    "title": "どうぶつ英語ビンゴ",
    "topic": "動物・ビンゴ・聞く・リスニング・英単語・animal",
    "goal": "動物の英語を聞いて、絵のマスをそろえる。",
    "phrases": [
      "dog",
      "cat",
      "rabbit",
      "elephant",
      "lion",
      "tiger",
      "panda",
      "giraffe",
      "monkey",
      "penguin",
      "bear",
      "koala"
    ],
    "steps": [
      "「英語を聞く」で動物の名前を聞く。",
      "9つの絵から同じ動物を選ぶ。必要なら文字のヒントを使う。",
      "たて・よこ・ななめのどれか1列がそろったらビンゴ。新しいカードでまた遊ぶ。"
    ],
    "kind": "mini",
    "mode": "個人",
    "skills": [
      "聞く"
    ],
    "minutes": 5,
    "book": "",
    "prep": "1人で端末1台。音声が出せない場合も文字で遊べる。",
    "support": "学年は独自のおすすめ。時間制限・減点・児童の記録なし。音声は端末内の合成音声。絵記号は暫定素材であり、読み上げと日本語の短いラベルで補助する。"
  },
  {
    "id": "vehicle-memory",
    "grade": 4,
    "title": "のりもの英語神経衰弱",
    "topic": "乗り物・英単語・読む・聞く・神経衰弱・絵合わせ・交通",
    "goal": "英単語と絵をめくって、同じ乗り物のペアを見つける。",
    "phrases": [
      "car",
      "bus",
      "train",
      "airplane",
      "ship",
      "bicycle",
      "truck",
      "taxi",
      "helicopter",
      "rocket",
      "motorcycle",
      "ambulance"
    ],
    "steps": [
      "英語カードと絵カードから1枚ずつめくる。",
      "同じ乗り物ならペアが残る。違うときは絵とことばを見てから閉じる。",
      "6組そろえよう。別のカードでも遊べる。"
    ],
    "kind": "mini",
    "mode": "個人",
    "skills": [
      "読む",
      "聞く"
    ],
    "minutes": 5,
    "book": "",
    "prep": "1人で端末1台。音声が出せない場合も文字で遊べる。",
    "support": "学年は独自のおすすめ。時間制限・減点・児童の記録なし。音声は端末内の合成音声。絵記号は暫定素材であり、読み上げと日本語の短いラベルで補助する。"
  },
  {
    "id": "clock-listener",
    "grade": 4,
    "title": "えいごで時計さがし",
    "topic": "時計・時刻・数字・聞く・リスニング・what time・o'clock",
    "goal": "英語で聞いた時刻と同じ時計を選ぶ。",
    "kind": "solo",
    "mode": "個人",
    "skills": [
      "聞く"
    ],
    "minutes": 5,
    "book": "",
    "phrases": [
      "It's one o'clock.",
      "It's two o'clock.",
      "It's three o'clock.",
      "It's four o'clock.",
      "It's five o'clock.",
      "It's six o'clock.",
      "It's seven o'clock.",
      "It's eight o'clock.",
      "It's nine o'clock.",
      "It's ten o'clock.",
      "It's eleven o'clock.",
      "It's twelve o'clock."
    ],
    "prep": "1人で端末1台。端末内英語音声がない場合は文字ヒントや先生の読み上げを利用する。",
    "steps": [
      "「英語を聞く」を押す。",
      "4つのカードから合うものを選ぶ。必要なら何度でも聞き直す。",
      "最大6問で1回分。次のセットや聞き違えた問題だけでも練習できる。"
    ],
    "support": "学年は独自のおすすめ。時間制限・減点なし。文字ヒント利用時は聞き取りだけの練習とは区別する。正時（○時ちょうど）のみ。長い針は12。"
  },
  {
    "id": "alphabet-finder",
    "grade": 3,
    "title": "アルファベット探検",
    "topic": "アルファベット・大文字・文字・聞く・リスニング・ABC・letter",
    "goal": "聞いた文字の名前と同じ大文字を探す。",
    "kind": "solo",
    "mode": "個人",
    "skills": [
      "聞く"
    ],
    "minutes": 5,
    "book": "",
    "phrases": [
      "Find the letter A.",
      "Find the letter B.",
      "Find the letter C.",
      "Find the letter D.",
      "Find the letter E.",
      "Find the letter F.",
      "Find the letter G.",
      "Find the letter H.",
      "Find the letter I.",
      "Find the letter J.",
      "Find the letter K.",
      "Find the letter L.",
      "Find the letter M.",
      "Find the letter N.",
      "Find the letter O.",
      "Find the letter P.",
      "Find the letter Q.",
      "Find the letter R.",
      "Find the letter S.",
      "Find the letter T.",
      "Find the letter U.",
      "Find the letter V.",
      "Find the letter W.",
      "Find the letter X.",
      "Find the letter Y.",
      "Find the letter Z."
    ],
    "prep": "1人で端末1台。端末内英語音声がない場合は文字ヒントや先生の読み上げを利用する。",
    "steps": [
      "「英語を聞く」を押す。",
      "4つのカードから合うものを選ぶ。必要なら何度でも聞き直す。",
      "最大6問で1回分。次のセットや聞き違えた問題だけでも練習できる。"
    ],
    "support": "学年は独自のおすすめ。時間制限・減点なし。文字ヒント利用時は聞き取りだけの練習とは区別する。大文字26字の名前。最後のセットは2字。"
  },
  {
    "id": "animal-clues",
    "grade": 6,
    "title": "どうぶつのひみつクイズ",
    "topic": "動物・特徴・聞く・リスニング・クイズ・has・can・animals",
    "goal": "動物の特徴を表す英語を聞いて、どの動物か考える。",
    "kind": "solo",
    "mode": "個人",
    "skills": [
      "聞く"
    ],
    "minutes": 5,
    "book": "",
    "phrases": [
      "I have a very long neck.",
      "I have a long trunk.",
      "I have black and white stripes.",
      "I am a bird. I cannot fly, but I can swim.",
      "I have a pouch for my baby. I can jump.",
      "The males often have manes.",
      "I have long ears and a short, fluffy tail.",
      "I am black and white. I eat bamboo.",
      "I have a long snout and many sharp teeth. I swim.",
      "I am a bird with big eyes. I often hunt at night.",
      "I have six legs and two pairs of wings.",
      "I have a hard shell on my back."
    ],
    "prep": "1人で端末1台。端末内英語音声がない場合は文字ヒントや先生の読み上げを利用する。",
    "steps": [
      "「英語を聞く」を押す。",
      "4つのカードから合うものを選ぶ。必要なら何度でも聞き直す。",
      "最大6問で1回分。次のセットや聞き違えた問題だけでも練習できる。"
    ],
    "support": "学年は独自のおすすめ。時間制限・減点なし。文字ヒント利用時は聞き取りだけの練習とは区別する。絵の候補で一つに絞れる特徴を用いる。専門家校閲は未実施。"
  },
  {
    "id": "weekday-signal",
    "grade": 4,
    "title": "曜日のえいご信号",
    "topic": "曜日・日付・聞く・リスニング・Monday・day",
    "goal": "英語で聞いた曜日と同じ曜日カードを選ぶ。",
    "kind": "solo",
    "mode": "個人",
    "skills": [
      "聞く"
    ],
    "minutes": 5,
    "book": "",
    "phrases": [
      "It's Monday.",
      "It's Tuesday.",
      "It's Wednesday.",
      "It's Thursday.",
      "It's Friday.",
      "It's Saturday.",
      "It's Sunday."
    ],
    "prep": "1人で端末1台。音声を聞けないときは文字ヒントを使う。",
    "steps": [
      "「英語を聞く」を押して英語を聞こう。",
      "4つのカードから同じ曜日・月・天気を選ぼう。何度でも聞き直せる。",
      "最大6問で1回。次のセットや聞き違えたカードだけも練習できる。"
    ],
    "support": "学年は独自のおすすめ。時間制限や減点なし。天気は架空の場面であり、実際の予報や現在地を取得しない。曜日・月は短い日本語とカレンダー表示で補助。"
  },
  {
    "id": "month-signal",
    "grade": 5,
    "title": "月のカレンダー探検",
    "topic": "月・日付・誕生日・聞く・リスニング・January・month",
    "goal": "英語で聞いた月をカレンダーの絵から探す。",
    "kind": "solo",
    "mode": "個人",
    "skills": [
      "聞く"
    ],
    "minutes": 5,
    "book": "",
    "phrases": [
      "It's January.",
      "It's February.",
      "It's March.",
      "It's April.",
      "It's May.",
      "It's June.",
      "It's July.",
      "It's August.",
      "It's September.",
      "It's October.",
      "It's November.",
      "It's December."
    ],
    "prep": "1人で端末1台。音声を聞けないときは文字ヒントを使う。",
    "steps": [
      "「英語を聞く」を押して英語を聞こう。",
      "4つのカードから同じ曜日・月・天気を選ぼう。何度でも聞き直せる。",
      "最大6問で1回。次のセットや聞き違えたカードだけも練習できる。"
    ],
    "support": "学年は独自のおすすめ。時間制限や減点なし。天気は架空の場面であり、実際の予報や現在地を取得しない。曜日・月は短い日本語とカレンダー表示で補助。"
  },
  {
    "id": "weather-signal",
    "grade": 4,
    "title": "お天気キャスター",
    "topic": "天気・聞く・リスニング・weather・sunny・rainy",
    "goal": "英語の天気を聞いて同じ天気の絵を探す。",
    "kind": "solo",
    "mode": "個人",
    "skills": [
      "聞く"
    ],
    "minutes": 5,
    "book": "",
    "phrases": [
      "It's sunny.",
      "It's cloudy.",
      "It's rainy.",
      "It's snowy.",
      "It's windy.",
      "It's foggy."
    ],
    "prep": "1人で端末1台。音声を聞けないときは文字ヒントを使う。",
    "steps": [
      "「英語を聞く」を押して英語を聞こう。",
      "4つのカードから同じ曜日・月・天気を選ぼう。何度でも聞き直せる。",
      "最大6問で1回。次のセットや聞き違えたカードだけも練習できる。"
    ],
    "support": "学年は独自のおすすめ。時間制限や減点なし。天気は架空の場面であり、実際の予報や現在地を取得しない。曜日・月は短い日本語とカレンダー表示で補助。"
  },
  {
    "id": "birthday-card-maker",
    "grade": 5,
    "title": "たんじょうびカード工房",
    "topic": "誕生日・月・日付・序数・プレゼント・birthday",
    "goal": "英語で架空の誕生日とプレゼントを聞き、カードを完成させる。",
    "slots": [
      {
        "label": "誕生月",
        "q": "What month is your birthday?",
        "cue": "たんじょうびは何月？",
        "pattern": "It's in {x}.",
        "options": [
          {
            "en": "January",
            "ja": "1月",
            "visual": {
              "kind": "month",
              "value": 1
            }
          },
          {
            "en": "April",
            "ja": "4月",
            "visual": {
              "kind": "month",
              "value": 4
            }
          },
          {
            "en": "July",
            "ja": "7月",
            "visual": {
              "kind": "month",
              "value": 7
            }
          },
          {
            "en": "October",
            "ja": "10月",
            "visual": {
              "kind": "month",
              "value": 10
            }
          }
        ]
      },
      {
        "label": "日にち",
        "q": "What day of the month is your birthday?",
        "cue": "何日かな？",
        "pattern": "It's on the {x}.",
        "options": [
          {
            "en": "first",
            "ja": "1日",
            "visual": {
              "kind": "day-date",
              "value": 1
            }
          },
          {
            "en": "eighth",
            "ja": "8日",
            "visual": {
              "kind": "day-date",
              "value": 8
            }
          },
          {
            "en": "fifteenth",
            "ja": "15日",
            "visual": {
              "kind": "day-date",
              "value": 15
            }
          },
          {
            "en": "twenty-second",
            "ja": "22日",
            "visual": {
              "kind": "day-date",
              "value": 22
            }
          }
        ]
      },
      {
        "label": "プレゼント",
        "q": "What do you want for your birthday?",
        "cue": "どんなプレゼントがいい？",
        "pattern": "I want {x}.",
        "options": [
          {
            "en": "a book",
            "ja": "本",
            "visual": {
              "kind": "symbol",
              "value": "📘"
            }
          },
          {
            "en": "a ball",
            "ja": "ボール",
            "visual": {
              "kind": "symbol",
              "value": "⚽"
            }
          },
          {
            "en": "a toy car",
            "ja": "おもちゃの車",
            "visual": {
              "kind": "symbol",
              "value": "🚗"
            }
          }
        ]
      }
    ],
    "book": "",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "kind": "pair",
    "prep": "2人で端末1台。質問と答えのお手本を先に聞いてみる。",
    "steps": [
      "Aさんがひみつのカードを1つ選ぶ。",
      "画面をかくしてBさんに渡す。Bさんは英語で質問し、Aさんの答えを聞いてカードを選ぶ。",
      "3枚そろえたら二人で完成したカードを見くらべる。",
      "役割を交代して遊ぶ。"
    ],
    "support": "英語を使って相手に伝えることが目標。短い返答や聞き直しも認める。架空の人物の誕生日・生活を使い、実際の誕生日・生活習慣・個人情報は入力しない。学年は独自のおすすめ。"
  },
  {
    "id": "daily-life-card",
    "grade": 5,
    "title": "一日の生活カード",
    "topic": "日常生活・一日・朝・放課後・夜・daily routine",
    "goal": "架空の一日の行動を英語で聞き、生活カードをそろえる。",
    "slots": [
      {
        "label": "朝",
        "q": "What do you do in the morning?",
        "cue": "朝は何をする？",
        "pattern": "I {x}.",
        "options": [
          {
            "en": "eat breakfast",
            "ja": "朝ごはんを食べる",
            "visual": {
              "kind": "symbol",
              "value": "🍞"
            }
          },
          {
            "en": "brush my teeth",
            "ja": "歯をみがく",
            "visual": {
              "kind": "symbol",
              "value": "🪥"
            }
          },
          {
            "en": "read a book",
            "ja": "本を読む",
            "visual": {
              "kind": "symbol",
              "value": "📖"
            }
          }
        ]
      },
      {
        "label": "放課後",
        "q": "What do you do after school?",
        "cue": "放課後は何をする？",
        "pattern": "I {x}.",
        "options": [
          {
            "en": "play soccer",
            "ja": "サッカーをする",
            "visual": {
              "kind": "symbol",
              "value": "⚽"
            }
          },
          {
            "en": "do my homework",
            "ja": "宿題をする",
            "visual": {
              "kind": "symbol",
              "value": "✏️"
            }
          },
          {
            "en": "draw pictures",
            "ja": "絵をかく",
            "visual": {
              "kind": "symbol",
              "value": "🎨"
            }
          }
        ]
      },
      {
        "label": "夜",
        "q": "What do you do in the evening?",
        "cue": "夜は何をする？",
        "pattern": "I {x}.",
        "options": [
          {
            "en": "eat dinner",
            "ja": "夕ごはんを食べる",
            "visual": {
              "kind": "symbol",
              "value": "🍚"
            }
          },
          {
            "en": "take a bath",
            "ja": "おふろに入る",
            "visual": {
              "kind": "symbol",
              "value": "🛁"
            }
          },
          {
            "en": "listen to music",
            "ja": "音楽を聞く",
            "visual": {
              "kind": "symbol",
              "value": "🎵"
            }
          }
        ]
      }
    ],
    "book": "",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "kind": "pair",
    "prep": "2人で端末1台。質問と答えのお手本を先に聞いてみる。",
    "steps": [
      "Aさんがひみつのカードを1つ選ぶ。",
      "画面をかくしてBさんに渡す。Bさんは英語で質問し、Aさんの答えを聞いてカードを選ぶ。",
      "3枚そろえたら二人で完成したカードを見くらべる。",
      "役割を交代して遊ぶ。"
    ],
    "support": "英語を使って相手に伝えることが目標。短い返答や聞き直しも認める。架空の人物の誕生日・生活を使い、実際の誕生日・生活習慣・個人情報は入力しない。学年は独自のおすすめ。"
  },
  {
    "id": "hello-profile",
    "grade": 3,
    "title": "はじめましてカード",
    "topic": "自己紹介・名前・あいさつ・好きなもの・気分・hello・name・like",
    "goal": "架空のキャラクターになりきり、英語で自己紹介してプロフィールを作る。",
    "slots": [
      {
        "label": "なまえ",
        "q": "What's your name?",
        "cue": "おなまえは？",
        "pattern": "I'm {x}.",
        "options": [
          {
            "en": "Alex",
            "ja": "アレックス",
            "visual": {
              "kind": "symbol",
              "value": "A"
            }
          },
          {
            "en": "Sam",
            "ja": "サム",
            "visual": {
              "kind": "symbol",
              "value": "S"
            }
          },
          {
            "en": "Yuki",
            "ja": "ユキ",
            "visual": {
              "kind": "symbol",
              "value": "Y"
            }
          }
        ]
      },
      {
        "label": "きもち",
        "q": "How are you?",
        "cue": "どんな気分？",
        "pattern": "I'm {x}.",
        "options": [
          {
            "en": "happy",
            "ja": "うれしい",
            "visual": {
              "kind": "symbol",
              "value": "😊"
            }
          },
          {
            "en": "sleepy",
            "ja": "ねむい",
            "visual": {
              "kind": "symbol",
              "value": "😴"
            }
          },
          {
            "en": "hungry",
            "ja": "おなかがすいた",
            "visual": {
              "kind": "symbol",
              "value": "🍽️"
            }
          }
        ]
      },
      {
        "label": "すきなもの",
        "q": "What food do you like?",
        "cue": "何の食べ物が好き？",
        "pattern": "I like {x}.",
        "options": [
          {
            "en": "apples",
            "ja": "りんご",
            "visual": {
              "kind": "symbol",
              "value": "🍎"
            }
          },
          {
            "en": "bananas",
            "ja": "バナナ",
            "visual": {
              "kind": "symbol",
              "value": "🍌"
            }
          },
          {
            "en": "rice",
            "ja": "ごはん",
            "visual": {
              "kind": "symbol",
              "value": "🍚"
            }
          }
        ]
      }
    ],
    "book": "",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "kind": "pair",
    "prep": "2人で端末1台。最初に絵を見て質問と答えのお手本を聞いてみよう。",
    "steps": [
      "Aさんが架空の人物のカードを1つ選ぶ。",
      "画面をかくしてBさんに渡す。Bさんが英語で質問し、Aさんの答えを聞いてカードを選ぶ。",
      "3つの情報がそろったら作品を見くらべる。",
      "役割を交代し、別の組み合わせで遊ぶ。"
    ],
    "support": "短い返答や聞き直しもよい。架空の人物の設定を使い、実際の氏名、能力、個人情報を入力したり評価したりしない。学年は独自のおすすめ。最後に Hello! Nice to meet you. とあいさつしてもよい。"
  },
  {
    "id": "sports-team-card",
    "grade": 5,
    "title": "できることチームカード",
    "topic": "スポーツ・できること・can・can you・運動・特技・インタビュー",
    "goal": "架空の宇宙チームの特技を聞き、できることカードを作る。",
    "slots": [
      {
        "label": "泳ぐ",
        "q": "Can you swim?",
        "cue": "泳げる？",
        "pattern": "{x}.",
        "options": [
          {
            "en": "Yes, I can",
            "ja": "できる",
            "visual": {
              "kind": "symbol",
              "value": "✓"
            }
          },
          {
            "en": "No, I can't",
            "ja": "まだできない",
            "visual": {
              "kind": "symbol",
              "value": "−"
            }
          }
        ]
      },
      {
        "label": "サッカー",
        "q": "Can you play soccer?",
        "cue": "サッカーができる？",
        "pattern": "{x}.",
        "options": [
          {
            "en": "Yes, I can",
            "ja": "できる",
            "visual": {
              "kind": "symbol",
              "value": "✓"
            }
          },
          {
            "en": "No, I can't",
            "ja": "まだできない",
            "visual": {
              "kind": "symbol",
              "value": "−"
            }
          }
        ]
      },
      {
        "label": "ダンス",
        "q": "Can you dance?",
        "cue": "ダンスができる？",
        "pattern": "{x}.",
        "options": [
          {
            "en": "Yes, I can",
            "ja": "できる",
            "visual": {
              "kind": "symbol",
              "value": "✓"
            }
          },
          {
            "en": "No, I can't",
            "ja": "まだできない",
            "visual": {
              "kind": "symbol",
              "value": "−"
            }
          }
        ]
      }
    ],
    "book": "",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "kind": "pair",
    "prep": "2人で端末1台。最初に絵を見て質問と答えのお手本を聞いてみよう。",
    "steps": [
      "Aさんが架空の人物のカードを1つ選ぶ。",
      "画面をかくしてBさんに渡す。Bさんが英語で質問し、Aさんの答えを聞いてカードを選ぶ。",
      "3つの情報がそろったら作品を見くらべる。",
      "役割を交代し、別の組み合わせで遊ぶ。"
    ],
    "support": "短い返答や聞き直しもよい。架空の人物の設定を使い、実際の氏名、能力、個人情報を入力したり評価したりしない。学年は独自のおすすめ。できる・できないは架空のキャラクターの設定。児童の運動能力や優劣を評価しない。"
  },
  {
    "id": "job-interview-card",
    "grade": 6,
    "title": "お仕事インタビュー放送",
    "topic": "職業・仕事・将来・インタビュー・job・work・want to be",
    "goal": "架空の人物に仕事や好きなことを質問し、紹介カードを作る。",
    "slots": [
      {
        "label": "仕事",
        "q": "What do you want to be?",
        "cue": "何になりたい？",
        "pattern": "I want to be {x}.",
        "options": [
          {
            "en": "a firefighter",
            "ja": "消防士",
            "visual": {
              "kind": "symbol",
              "value": "🚒"
            }
          },
          {
            "en": "a veterinarian",
            "ja": "獣医師",
            "visual": {
              "kind": "symbol",
              "value": "🐾"
            }
          },
          {
            "en": "an artist",
            "ja": "芸術家",
            "visual": {
              "kind": "symbol",
              "value": "🎨"
            }
          }
        ]
      },
      {
        "label": "すきなこと",
        "q": "What do you like doing?",
        "cue": "何をするのが好き？",
        "pattern": "I like {x}.",
        "options": [
          {
            "en": "helping people",
            "ja": "人を助けること",
            "visual": {
              "kind": "symbol",
              "value": "🤝"
            }
          },
          {
            "en": "taking care of animals",
            "ja": "動物の世話をすること",
            "visual": {
              "kind": "symbol",
              "value": "🐕"
            }
          },
          {
            "en": "making things",
            "ja": "ものを作ること",
            "visual": {
              "kind": "symbol",
              "value": "🛠️"
            }
          }
        ]
      },
      {
        "label": "とくいなこと",
        "q": "What are you good at?",
        "cue": "何がとくい？",
        "pattern": "I'm good at {x}.",
        "options": [
          {
            "en": "drawing",
            "ja": "絵を描くこと",
            "visual": {
              "kind": "symbol",
              "value": "🖍️"
            }
          },
          {
            "en": "reading",
            "ja": "本を読むこと",
            "visual": {
              "kind": "symbol",
              "value": "📖"
            }
          },
          {
            "en": "listening",
            "ja": "話を聞くこと",
            "visual": {
              "kind": "symbol",
              "value": "👂"
            }
          }
        ]
      }
    ],
    "book": "",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "kind": "pair",
    "prep": "2人で端末1台。最初に絵を見て質問と答えのお手本を聞いてみよう。",
    "steps": [
      "Aさんが架空の人物のカードを1つ選ぶ。",
      "画面をかくしてBさんに渡す。Bさんが英語で質問し、Aさんの答えを聞いてカードを選ぶ。",
      "3つの情報がそろったら作品を見くらべる。",
      "役割を交代し、別の組み合わせで遊ぶ。"
    ],
    "support": "短い返答や聞き直しもよい。架空の人物の設定を使い、実際の氏名、能力、個人情報を入力したり評価したりしない。学年は独自のおすすめ。仕事と特技は自由に組み合わせられる。職業に性別や特定の能力を結び付けない。"
  },
  {
    "id": "travel-ticket",
    "grade": 6,
    "title": "世界旅行チケット工房",
    "topic": "世界・国・旅行・交通・行きたい国・travel・where・how",
    "goal": "行きたい国・乗り物・現地でしたいことを聞き、架空の旅行チケットを作る。",
    "slots": [
      {
        "label": "行きたい国",
        "q": "Where do you want to go?",
        "cue": "どこの国へ行きたい？",
        "pattern": "I want to go to {x}.",
        "options": [
          {
            "en": "Canada",
            "ja": "カナダ",
            "visual": {
              "kind": "symbol",
              "value": "🇨🇦"
            }
          },
          {
            "en": "Australia",
            "ja": "オーストラリア",
            "visual": {
              "kind": "symbol",
              "value": "🇦🇺"
            }
          },
          {
            "en": "Italy",
            "ja": "イタリア",
            "visual": {
              "kind": "symbol",
              "value": "🇮🇹"
            }
          }
        ]
      },
      {
        "label": "乗り物",
        "q": "What vehicle do you want to ride?",
        "cue": "どの乗り物に乗りたい？",
        "pattern": "I want to ride in {x}.",
        "options": [
          {
            "en": "a bus",
            "ja": "バス",
            "visual": {
              "kind": "symbol",
              "value": "🚌"
            }
          },
          {
            "en": "a taxi",
            "ja": "タクシー",
            "visual": {
              "kind": "symbol",
              "value": "🚕"
            }
          },
          {
            "en": "a car",
            "ja": "車",
            "visual": {
              "kind": "symbol",
              "value": "🚗"
            }
          }
        ]
      },
      {
        "label": "したいこと",
        "q": "What do you want to do there?",
        "cue": "そこで何をしたい？",
        "pattern": "I want to {x}.",
        "options": [
          {
            "en": "visit a museum",
            "ja": "博物館に行く",
            "visual": {
              "kind": "symbol",
              "value": "🏛️"
            }
          },
          {
            "en": "take pictures",
            "ja": "写真を撮る",
            "visual": {
              "kind": "symbol",
              "value": "📷"
            }
          },
          {
            "en": "try local food",
            "ja": "地元の食べ物を味わう",
            "visual": {
              "kind": "symbol",
              "value": "🍽️"
            }
          }
        ]
      }
    ],
    "book": "",
    "mode": "ペア端末",
    "skills": [
      "聞く",
      "やり取り"
    ],
    "minutes": 10,
    "kind": "pair",
    "prep": "2人で端末1台。最初に絵を見て質問と答えのお手本を聞いてみよう。",
    "steps": [
      "Aさんが架空の人物のカードを1つ選ぶ。",
      "画面をかくしてBさんに渡す。Bさんが英語で質問し、Aさんの答えを聞いてカードを選ぶ。",
      "3つの情報がそろったら作品を見くらべる。",
      "役割を交代し、別の組み合わせで遊ぶ。"
    ],
    "support": "短い返答や聞き直しもよい。架空の人物の設定を使い、実際の氏名、能力、個人情報を入力したり評価したりしない。学年は独自のおすすめ。乗り物は現地で利用したいもの。実際の旅程・予約・観光地情報ではない。"
  }
];
const ACTIVITY_SOURCES=[["文部科学省・学習指導要領解説・研修資料","https://www.mext.go.jp/a_menu/kokusai/gaikokugo/index_00005.htm"],["文部科学省・授業動画","https://www.mext.go.jp/a_menu/kokusai/gaikokugo/index_00004.htm"],["Let's Try! / We Can! 音声リンク一覧","https://www.mext.go.jp/a_menu/kokusai/gaikokugo/1387503_00001.htm"],["Let's Try! 1 指導編（単元目次）","https://www.mext.go.jp/component/b_menu/shingi/toushin/__icsFiles/afieldfile/2017/12/12/1395221_01.pdf"],["Let's Try! 2 Unit 7 指導案例","https://www.mext.go.jp/component/b_menu/shingi/toushin/__icsFiles/afieldfile/2018/08/22/1395223_0407.pdf"],["東京書籍 NEW HORIZON Elementary / My Picture Dictionary","https://www.tokyo-shoseki.co.jp/product/textbook/e/13/"],["開隆堂 Junior Sunshine","https://www.kairyudo.co.jp/2024/english/"],["光村 Here We Go!","https://www.mitsumura-tosho.co.jp/kyokasho/s-eigo"],["三省堂 CROWN Jr.","https://tb.sanseido-publ.co.jp/e-school/06cj/"],["教育出版 ONE WORLD Smiles","https://www.kyoiku-shuppan.co.jp/textbook/shou/gaikokugo/document/docu5/r6plan.html"],["啓林館 Blue Sky elementary","https://www.shinko-keirin.co.jp/keirinkan/sho_r6/eigo/curriculum.html"],["教育出版 小学校英語アクティビティ集（書籍紹介）","https://www.kyoiku-shuppan.co.jp/book/book/cate5/cate519/post-88.html"]];

const normalizeActivity=s=>String(s??"").normalize("NFKC").toLowerCase().replace(/[’‘]/g,"'").trim();
const ACTIVITY_THEMES=[
  {
    "id": "food",
    "title": "食べもの・お店",
    "child": "たべもの・おみせ",
    "description": "つくる・注文する・買いもの",
    "icon": "🍕",
    "ids": [
      "salad",
      "smoothie",
      "lunch",
      "parfait-shop",
      "pizza-shop",
      "bento-maker",
      "fruit-market",
      "space-shop",
      "food-listener",
      "price"
    ]
  },
  {
    "id": "craft",
    "title": "ものづくり",
    "child": "ものづくり",
    "description": "色・形・服・お部屋",
    "icon": "🎨",
    "ids": [
      "badge",
      "outfit",
      "room-designer",
      "shape-signal"
    ]
  },
  {
    "id": "adventure",
    "title": "冒険・旅行",
    "child": "ぼうけん・りょこう",
    "description": "地図・道案内・世界へ",
    "icon": "🚀",
    "ids": [
      "travel",
      "town-guide",
      "space-treasure",
      "travel-ticket",
      "directions",
      "country",
      "vehicle-memory"
    ]
  },
  {
    "id": "friends",
    "title": "自己紹介・会話",
    "child": "ともだち・おはなし",
    "description": "好き・できる・将来の夢",
    "icon": "💬",
    "ids": [
      "likes",
      "dream",
      "memory",
      "greet",
      "feeling",
      "can",
      "memory-show",
      "future-card",
      "hello-profile",
      "sports-team-card",
      "job-interview-card"
    ]
  },
  {
    "id": "daily",
    "title": "毎日の生活・時刻",
    "child": "まいにちのくらし",
    "description": "時計・曜日・月・天気",
    "icon": "📅",
    "ids": [
      "clock",
      "week",
      "time",
      "birthday",
      "clock-listener",
      "weekday-signal",
      "month-signal",
      "weather-signal",
      "birthday-card-maker",
      "daily-life-card"
    ]
  },
  {
    "id": "school",
    "title": "学校・持ち物",
    "child": "がっこう・もちもの",
    "description": "教科・施設・文房具",
    "icon": "🎒",
    "ids": [
      "schedule",
      "school",
      "stationery",
      "place",
      "reading",
      "school-next",
      "school-picture"
    ]
  },
  {
    "id": "animals",
    "title": "動物・自然",
    "child": "どうぶつ・しぜん",
    "description": "動物の名前・特徴・環境",
    "icon": "🐾",
    "ids": [
      "animal",
      "ecosystem",
      "animal-bingo",
      "animal-clues"
    ]
  },
  {
    "id": "words",
    "title": "文字・数・ことば",
    "child": "もじ・かず・ことば",
    "description": "ABC・数・物の名前",
    "icon": "🔤",
    "ids": [
      "letter",
      "count",
      "guess",
      "lowercase",
      "alphabet-finder"
    ]
  }
];
function activityTheme(id){return ACTIVITY_THEMES.find(t=>t.ids.includes(id))||null;}
function filterActivityTheme(list,theme){return theme?list.filter(x=>activityTheme(x.id)?.id===theme):list;}
function libraryActivities(filters={},mode="child",playType="all",theme=""){
 const list=findActivities(filters).filter(x=>mode==="teacher"||(x.kind!=="guide"&&(playType==="all"||(playType==="solo"?x.mode==="個人":x.mode!=="個人"))));
 return filterActivityTheme(list,theme);
}
function findActivities(filters={}){
 const words=normalizeActivity(filters.query).split(/\s+/).filter(Boolean);
 return ACTIVITY_CATALOG.filter(x=>{
  if(filters.grade&&Number(filters.grade)!==x.grade)return false;
  if(filters.mode&&filters.mode!==x.mode)return false;
  if(filters.skill&&!x.skills.includes(filters.skill))return false;
  if(filters.time&&x.minutes>Number(filters.time))return false;
  const theme=activityTheme(x.id);
  if(filters.theme&&theme?.id!==filters.theme)return false;
  const hay=normalizeActivity([x.title,x.topic,x.goal,theme?.title,theme?.child,theme?.description,x.grade+"年 "+x.grade+"年生 小"+x.grade,x.mode,x.skills.join(" "),x.minutes+"分",x.book,x.phrases?.join(" "),x.slots?.map(s=>[s.label,s.q,s.pattern,s.options.map(o=>o.en+" "+o.ja).join(" ")].join(" ")).join(" ")].join(" "));
  return words.every(w=>hay.includes(w));
 });
}
function readyActivity(x,indices){
 return x?.kind==="pair"&&Array.isArray(indices)&&indices.length===x.slots.length&&indices.every((v,i)=>Number.isInteger(v)&&v>=0&&v<x.slots[i].options.length);
}
function answerActivity(slot,index){return slot.pattern.replace("{x}",slot.options[index].en);}
function compareActivity(x,sent,received){
 if(!readyActivity(x,sent)||!readyActivity(x,received))return null;
 return x.slots.map((s,i)=>({label:s.label,sent:s.options[sent[i]],received:s.options[received[i]],same:sent[i]===received[i]}));
}


// The child flow holds one secret at a time; the underlying pair comparison stays unchanged.
function createExchange(x,swapped=false){return {stage:"send",step:0,sent:x.slots.map(()=>null),received:x.slots.map(()=>null),swapped:!!swapped};}
function selectExchange(x,state,index){
 if(!state||!["send","receive"].includes(state.stage)||!Number.isInteger(index)||!x.slots[state.step]?.options[index])return false;
 state[state.stage==="send"?"sent":"received"][state.step]=index;return true;
}
function advanceExchange(x,state){
 const i=state.step;
 if(state.stage==="send"&&Number.isInteger(state.sent[i]))state.stage="handoff";
 else if(state.stage==="handoff")state.stage="receive";
 else if(state.stage==="receive"&&Number.isInteger(state.received[i])){
   if(i===x.slots.length-1){if(!readyActivity(x,state.sent)||!readyActivity(x,state.received))return false;state.stage="done";}
   else state.stage="passback";
 }else if(state.stage==="passback"){state.step++;state.stage="send";}
 else return false;
 return true;
}
function reviewExchange(state){if(state?.stage!=="handoff"&&state?.stage!=="receive")return false;state.stage="send";state.received[state.step]=null;return true;}


// Construction previews use only the selections of the active role, never the other person's secret.
const CREATION_KINDS=Object.freeze({badge:"badge",smoothie:"smoothie",outfit:"outfit",lunch:"lunch","room-designer":"room","parfait-shop":"parfait","pizza-shop":"pizza","bento-maker":"bento","birthday-card-maker":"birthday","daily-life-card":"routine","hello-profile":"profile","sports-team-card":"skills","job-interview-card":"career","travel-ticket":"ticket"});
const CREATION_SAMPLES=Object.freeze({badge:Object.freeze([0,0,2]),smoothie:Object.freeze([1,2,0]),outfit:Object.freeze([0,1,0]),lunch:Object.freeze([0,2,1]),"room-designer":Object.freeze([0,1,0]),"parfait-shop":Object.freeze([0,1,2]),"pizza-shop":Object.freeze([0,1,3]),"bento-maker":Object.freeze([0,1,0]),"birthday-card-maker":Object.freeze([1,2,0]),"daily-life-card":Object.freeze([0,1,2]),"hello-profile":Object.freeze([0,0,1]),"sports-team-card":Object.freeze([0,1,0]),"job-interview-card":Object.freeze([1,1,2]),"travel-ticket":Object.freeze([0,1,2])});
function creationModel(x,indices){
 const kind=CREATION_KINDS[x?.id];
 if(!kind||!Array.isArray(indices)||indices.length!==x.slots.length)return null;
 const parts=x.slots.map((s,i)=>({label:s.label,option:Number.isInteger(indices[i])?s.options[indices[i]]||null:null}));
 const num=kind==="badge"||kind==="pizza"?parts[2].option:kind==="smoothie"?parts[1].option:null;
 return {kind,parts,count:num?Number(num.ja):null,complete:readyActivity(x,indices)};
}
// A preview is a read-only projection of the active role, including partial selections.
function creationProgress(model){
 const filled=model?.parts?.map(p=>!!p.option)||[];
 return {filled,picked:filled.filter(Boolean).length,total:filled.length,complete:!!model?.complete};
}
function activeCreation(x,st){
 if(st?.stage==="send")return creationModel(x,st.sent);
 if(st?.stage==="receive")return creationModel(x,st.received);
 return null;
}


// Fixed, front-facing spatial scenes. Percent coordinates use the same reference frame for choices and creations.
// Each panel has one object; panels are separate, so no placements can overlap other objects.
const ROOM_SCENES=Object.freeze({
 table:{label:"つくえとボール",object:"ball",positions:{on:{x:50,y:35},under:{x:50,y:71},next:{x:87,y:71}}},
 chair:{label:"いすと本",object:"book",positions:{on:{x:50,y:44},under:{x:50,y:74},next:{x:86,y:74}}},
 box:{label:"箱とロボット",object:"robot",positions:{in:{x:50,y:49},left:{x:13,y:68},right:{x:87,y:68}}}
});
function roomPosition(value){
 if(typeof value!=="string")return null;
 const [furniture,position,...extra]=value.split(":");
 if(extra.length||!Object.hasOwn(ROOM_SCENES,furniture)||!Object.hasOwn(ROOM_SCENES[furniture].positions,position))return null;
 const scene=ROOM_SCENES[furniture];return {furniture,position,object:scene.object,...scene.positions[position]};
}


// Food artwork keys are a closed vocabulary. Quantity is separate from the selected ingredient.
const FOOD_ART_IDS=Object.freeze(["vanilla","chocolate","berry-ice","banana","strawberry","blueberry","choc-sauce","caramel-sauce","berry-sauce","tomato-sauce","white-sauce","basil-sauce","tomato","mushroom","olive","riceball","rice","roll","fish","chicken","omelet","broccoli","carrot","cucumber"]);
const PIZZA_POINTS=Object.freeze({1:[[50,50]],2:[[35,50],[65,50]],3:[[50,30],[32,65],[68,65]],4:[[34,34],[66,34],[34,66],[66,66]]});
function pizzaToppings(model){
 if(model?.kind!=="pizza")return [];
 const item=model.parts[1]?.option?.visual?.value;
 const points=Number.isInteger(model.count)?PIZZA_POINTS[model.count]:null;
 return FOOD_ART_IDS.includes(item)&&points?points.map(([x,y])=>({item,x,y})):[];
}


// Route learning uses one canonical grid, heading and movement function for the guide and driver.
const ROUTE_COMMANDS=Object.freeze([
 {id:"straight",en:"Go straight.",ja:"まっすぐ",icon:"↑"},
 {id:"left",en:"Turn left.",ja:"左を向く",icon:"↶"},
 {id:"right",en:"Turn right.",ja:"右を向く",icon:"↷"}
]);
const ROUTE_VECTORS=Object.freeze([[0,-1],[1,0],[0,1],[-1,0]]);
const ROUTE_MAPS=Object.freeze({
 "town-guide":{size:5,theme:"town",start:{x:2,y:4,dir:0},walls:[[1,1],[3,1],[0,3],[4,3]],targets:[
 {id:"school",x:2,y:0,en:"School",ja:"学校",icon:"🏫"},
 {id:"library",x:0,y:2,en:"Library",ja:"図書館",icon:"📚"},
 {id:"park",x:4,y:2,en:"Park",ja:"公園",icon:"🌳"}
 ]},
 "space-treasure":{size:5,theme:"space",start:{x:2,y:4,dir:0},walls:[[1,3],[3,3],[2,1],[0,1],[4,1]],targets:[
 {id:"crystal",x:0,y:2,en:"Crystal cave",ja:"水晶のどうくつ",icon:"💎"},
 {id:"station",x:2,y:0,en:"Space station",ja:"宇宙基地",icon:"🛰️"},
 {id:"meteor",x:4,y:2,en:"Meteor crater",ja:"いん石のあと",icon:"☄️"}
 ]}
});
function routeKey(p){return p.x+","+p.y;}
function routeSame(a,b){return !!a&&!!b&&a.x===b.x&&a.y===b.y;}
function routePassable(map,x,y){
 return !!map&&Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&y>=0&&x<map.size&&y<map.size&&!map.walls.some(([a,b])=>a===x&&b===y);
}
function routeStep(map,p,command){
 if(!p||!Number.isInteger(p.dir)||p.dir<0||p.dir>3||!routePassable(map,p.x,p.y)||!ROUTE_COMMANDS.some(c=>c.id===command))return null;
 if(command==="left")return {...p,dir:(p.dir+3)%4};
 if(command==="right")return {...p,dir:(p.dir+1)%4};
 const [dx,dy]=ROUTE_VECTORS[p.dir];const x=p.x+dx,y=p.y+dy;
 return routePassable(map,x,y)?{x,y,dir:p.dir}:null;
}
// Read-only motion model derived from canonical positions.
function routeMotion(map,before,after,command,accepted){
 const expected=routeStep(map,before,command);
 if(!before||!after||!ROUTE_COMMANDS.some(c=>c.id===command))return null;
 if(!accepted)return command==="straight"&&!expected&&routeSame(before,after)&&before.dir===after.dir?{kind:"blocked",dx:0,dy:0,turn:0}:null;
 if(!expected||!routeSame(expected,after)||expected.dir!==after.dir)return null;
 return {kind:command==="straight"?"move":"turn",dx:before.x-after.x,dy:before.y-after.y,turn:command==="left"?90:command==="right"?-90:0};
}
function routePlan(map,start,target){
 if(!map||!start||!target||!Number.isInteger(start.dir)||start.dir<0||start.dir>3||!routePassable(map,start.x,start.y)||!routePassable(map,target.x,target.y))return null;
 const key=p=>routeKey(p)+","+p.dir;
 const queue=[{p:{...start},commands:[],cells:[routeKey(start)]}],seen=new Set([key(start)]);
 for(let i=0;i<queue.length;i++){
   const item=queue[i];
   if(routeSame(item.p,target))return {commands:item.commands,cells:item.cells};
   for(const c of ROUTE_COMMANDS){
     const next=routeStep(map,item.p,c.id);if(!next||seen.has(key(next)))continue;
     seen.add(key(next));queue.push({p:next,commands:[...item.commands,c.id],cells:c.id==="straight"?[...item.cells,routeKey(next)]:item.cells});
   }
 }
 return null;
}
function createRouteGame(map,swapped=false){
 return {stage:"choose",targetId:null,p:{...map.start},visited:[routeKey(map.start)],moves:[],swapped:!!swapped,message:""};
}
function routeTarget(map,game){return map?.targets.find(t=>t.id===game?.targetId)||null;}
function routeArrival(map,game){return map?.targets.find(t=>routeSame(t,game?.p))||null;}
function chooseRoute(map,game,id){
 if(game?.stage!=="choose"||!map.targets.some(t=>t.id===id))return false;
 game.targetId=id;return true;
}
function hideRoute(map,game){
 if(game?.stage!=="choose"||!routeTarget(map,game))return false;
 game.stage="handoff";return true;
}
function beginRouteDrive(game){
 if(game?.stage!=="handoff"&&game?.stage!=="reviewreturn")return false;
 game.stage="drive";game.message="";return true;
}
function driveRoute(map,game,command){
 if(game?.stage!=="drive"||!ROUTE_COMMANDS.some(c=>c.id===command))return false;
 const p=routeStep(map,game.p,command);
 if(!p){game.message="ここは通れないよ。向きを変えて、もう一度聞こう。";return false;}
 game.p=p;game.message="";game.moves.push(command);
 if(command==="straight"&&!game.visited.includes(routeKey(p)))game.visited.push(routeKey(p));
 return true;
}
function finishRoute(map,game){
 if(game?.stage!=="drive"||!routeArrival(map,game)||!routeTarget(map,game))return false;
 game.stage="done";game.message="";return true;
}
function resetRouteDrive(map,game){
 if(game?.stage!=="drive"&&game?.stage!=="done")return false;
 game.stage="drive";game.p={...map.start};game.visited=[routeKey(map.start)];game.moves=[];game.message="";return true;
}
// Secret details are only returned to renderers in guide or result phases.
function publicRouteView(map,game){
 const showSecret=["choose","review","done"].includes(game?.stage);
 const target=showSecret?routeTarget(map,game):null;
 return {target,plan:target&&game.stage!=="done"?routePlan(map,game.p,target):null,p:game.p,visited:game.visited};
}


// Shopping: the clerk chooses a price for the selected item; the customer never sees it before checking.
const SHOP_PRICE_WORDS=Object.freeze({100:"one hundred",150:"one hundred and fifty",200:"two hundred",250:"two hundred and fifty",300:"three hundred"});
const SHOP_MAPS=Object.freeze({
 "fruit-market":{budget:500,goal:2,items:[
 {id:"apple",en:"Apple",ja:"りんご",art:"🍎",prices:[100,150,200]},
 {id:"banana",en:"Banana",ja:"バナナ",art:"banana",prices:[100,150,200]},
 {id:"strawberry",en:"Strawberries",ja:"いちご",art:"strawberry",prices:[150,200,250]},
 {id:"blueberry",en:"Blueberries",ja:"ブルーベリー",art:"blueberry",prices:[150,200,250]},
 {id:"orange",en:"Orange",ja:"オレンジ",art:"🍊",prices:[100,200,300]},
 {id:"peach",en:"Peach",ja:"もも",art:"🍑",prices:[150,250,300]}
 ]},
 "space-shop":{budget:600,goal:2,items:[
 {id:"postcard",en:"Postcard",ja:"絵はがき",art:"✉️",prices:[100,150,200]},
 {id:"sticker",en:"Sticker",ja:"シール",art:"⭐",prices:[100,150,200]},
 {id:"notebook",en:"Notebook",ja:"ノート",art:"📒",prices:[150,200,250]},
 {id:"badge",en:"Badge",ja:"バッジ",art:"🏅",prices:[150,200,250]},
 {id:"robot",en:"Toy robot",ja:"ロボット",art:"🤖",prices:[200,250,300]},
 {id:"telescope",en:"Toy telescope",ja:"望遠鏡",art:"🔭",prices:[200,250,300]}
 ]}
});
function shopPriceText(n){return Object.hasOwn(SHOP_PRICE_WORDS,n)?"It's "+SHOP_PRICE_WORDS[n]+" yen.":"";}
function shopItem(map,id){return map?.items.find(x=>x.id===id)||null;}
function createShopGame(map,swapped=false){return {stage:"browse",itemId:null,price:null,guess:null,basket:[],quotes:{},swapped:!!swapped};}
function shopSpent(g){return g.basket.reduce((sum,x)=>sum+x.price,0);}
function shopRemaining(map,g){return map.budget-shopSpent(g);}
function shopSelect(map,g,id){
 if(g?.stage!=="browse"||!shopItem(map,id)||g.basket.some(x=>x.id===id))return false;
 g.itemId=id;g.price=Object.hasOwn(g.quotes,id)?g.quotes[id]:null;g.guess=null;g.stage="ask";return true;
}
function shopPassToClerk(g){if(g?.stage!=="ask")return false;g.stage="clerk-handoff";return true;}
function shopEnterClerk(g){if(g?.stage!=="clerk-handoff"&&g?.stage!=="review-handoff")return false;g.stage=g.stage==="review-handoff"?"review":"clerk";return true;}
function shopSetPrice(map,g,price){
 const item=shopItem(map,g?.itemId);
 if(g?.stage!=="clerk"||!item?.prices.includes(price)||Object.hasOwn(g.quotes,item.id)&&g.quotes[item.id]!==price)return false;
 g.price=price;return true;
}
function shopHidePrice(map,g){
 const item=shopItem(map,g?.itemId);
 if(!["clerk","review"].includes(g?.stage)||!item?.prices.includes(g.price))return false;
 g.quotes[item.id]=g.price;g.stage="customer-handoff";return true;
}
function shopEnterCustomer(g){if(g?.stage!=="customer-handoff")return false;g.stage="listen";g.guess=null;return true;}
function shopGuess(map,g,price){
 const item=shopItem(map,g?.itemId);if(g?.stage!=="listen"||!item?.prices.includes(price))return false;g.guess=price;return true;
}
function shopCheck(g){
 if(g?.stage!=="listen"||!Number.isInteger(g.guess)||!Number.isInteger(g.price))return false;
 g.stage="checked";return true;
}
function shopReview(g){if(!["listen","checked"].includes(g?.stage))return false;g.stage="review-handoff";g.guess=null;return true;}
function shopRetry(g){if(g?.stage!=="checked")return false;g.stage="listen";g.guess=null;return true;}
function shopBuy(map,g){
 const item=shopItem(map,g?.itemId);
 if(g?.stage!=="checked"||g.guess!==g.price||!item?.prices.includes(g.price)||g.price>shopRemaining(map,g)||g.basket.some(x=>x.id===item.id))return false;
 g.basket.push({id:item.id,price:g.price});return shopBrowse(g);
}
function shopBrowse(g){
 if(!["checked","ask"].includes(g?.stage))return false;
 g.stage="browse";g.itemId=null;g.price=null;g.guess=null;return true;
}
function shopFinish(g){if(g?.stage!=="browse"||g.basket.length===0)return false;g.stage="done";return true;}
function shopDisplay(map,v){
 if(!map||!v||!Number.isFinite(map.budget)||map.budget<=0)return null;
 return {budget:map.budget,remaining:v.remaining,spent:v.spent,emptySlots:Math.max(0,map.goal-v.basket.length),count:v.basket.length,goal:map.goal};
}
function shopView(map,g){
 const secret=["clerk","review","checked"].includes(g.stage);
 return {item:shopItem(map,g.itemId),price:secret?g.price:null,guess:["listen","checked"].includes(g.stage)?g.guess:null,
  remaining:shopRemaining(map,g),spent:shopSpent(g),basket:g.basket.map(x=>({item:shopItem(map,x.id),price:x.price})),goal:map.goal};
}


// Short solo sessions. No scores, timing or saved student records.
const SOLO_GAMES={
  "food-listener": {
    "type": "listen",
    "items": [
      {
        "id": "apple",
        "en": "an apple",
        "ja": "りんご",
        "visual": {
          "kind": "food-card",
          "value": "apple"
        }
      },
      {
        "id": "banana",
        "en": "a banana",
        "ja": "バナナ",
        "visual": {
          "kind": "food",
          "value": "banana"
        }
      },
      {
        "id": "strawberry",
        "en": "a strawberry",
        "ja": "いちご",
        "visual": {
          "kind": "food",
          "value": "strawberry"
        }
      },
      {
        "id": "blueberry",
        "en": "a blueberry",
        "ja": "ブルーベリー",
        "visual": {
          "kind": "food",
          "value": "blueberry"
        }
      },
      {
        "id": "orange",
        "en": "an orange",
        "ja": "オレンジ",
        "visual": {
          "kind": "food-card",
          "value": "orange"
        }
      },
      {
        "id": "peach",
        "en": "a peach",
        "ja": "もも",
        "visual": {
          "kind": "food-card",
          "value": "peach"
        }
      },
      {
        "id": "tomato",
        "en": "a tomato",
        "ja": "トマト",
        "visual": {
          "kind": "food-card",
          "value": "tomato-whole"
        }
      },
      {
        "id": "mushroom",
        "en": "a mushroom",
        "ja": "きのこ",
        "visual": {
          "kind": "food",
          "value": "mushroom"
        }
      },
      {
        "id": "olive",
        "en": "an olive",
        "ja": "オリーブ",
        "visual": {
          "kind": "food",
          "value": "olive"
        }
      },
      {
        "id": "carrot",
        "en": "a carrot",
        "ja": "にんじん",
        "visual": {
          "kind": "food",
          "value": "carrot"
        }
      },
      {
        "id": "cucumber",
        "en": "a cucumber",
        "ja": "きゅうり",
        "visual": {
          "kind": "food-card",
          "value": "cucumber-whole"
        }
      },
      {
        "id": "broccoli",
        "en": "broccoli",
        "ja": "ブロッコリー",
        "visual": {
          "kind": "food",
          "value": "broccoli"
        }
      }
    ]
  },
  "shape-signal": {
    "type": "listen",
    "items": [
      {
        "id": "red-circle",
        "en": "a red circle",
        "ja": "赤のまる",
        "visual": {
          "kind": "color-shape",
          "color": "red",
          "shape": "circle"
        }
      },
      {
        "id": "red-triangle",
        "en": "a red triangle",
        "ja": "赤の三角",
        "visual": {
          "kind": "color-shape",
          "color": "red",
          "shape": "triangle"
        }
      },
      {
        "id": "red-star",
        "en": "a red star",
        "ja": "赤の星",
        "visual": {
          "kind": "color-shape",
          "color": "red",
          "shape": "star"
        }
      },
      {
        "id": "blue-circle",
        "en": "a blue circle",
        "ja": "青のまる",
        "visual": {
          "kind": "color-shape",
          "color": "blue",
          "shape": "circle"
        }
      },
      {
        "id": "blue-triangle",
        "en": "a blue triangle",
        "ja": "青の三角",
        "visual": {
          "kind": "color-shape",
          "color": "blue",
          "shape": "triangle"
        }
      },
      {
        "id": "blue-star",
        "en": "a blue star",
        "ja": "青の星",
        "visual": {
          "kind": "color-shape",
          "color": "blue",
          "shape": "star"
        }
      },
      {
        "id": "yellow-circle",
        "en": "a yellow circle",
        "ja": "黄のまる",
        "visual": {
          "kind": "color-shape",
          "color": "yellow",
          "shape": "circle"
        }
      },
      {
        "id": "yellow-triangle",
        "en": "a yellow triangle",
        "ja": "黄の三角",
        "visual": {
          "kind": "color-shape",
          "color": "yellow",
          "shape": "triangle"
        }
      },
      {
        "id": "yellow-star",
        "en": "a yellow star",
        "ja": "黄の星",
        "visual": {
          "kind": "color-shape",
          "color": "yellow",
          "shape": "star"
        }
      },
      {
        "id": "green-circle",
        "en": "a green circle",
        "ja": "緑のまる",
        "visual": {
          "kind": "color-shape",
          "color": "green",
          "shape": "circle"
        }
      },
      {
        "id": "green-triangle",
        "en": "a green triangle",
        "ja": "緑の三角",
        "visual": {
          "kind": "color-shape",
          "color": "green",
          "shape": "triangle"
        }
      },
      {
        "id": "green-star",
        "en": "a green star",
        "ja": "緑の星",
        "visual": {
          "kind": "color-shape",
          "color": "green",
          "shape": "star"
        }
      }
    ]
  },
  "school-picture": {
    "type": "read",
    "items": [
      {
        "id": "pencil",
        "en": "pencil",
        "ja": "えんぴつ",
        "visual": {
          "kind": "picture-card",
          "value": "school:pencil"
        }
      },
      {
        "id": "ruler",
        "en": "ruler",
        "ja": "ものさし",
        "visual": {
          "kind": "picture-card",
          "value": "school:ruler"
        }
      },
      {
        "id": "notebook",
        "en": "notebook",
        "ja": "ノート",
        "visual": {
          "kind": "picture-card",
          "value": "school:notebook"
        }
      },
      {
        "id": "book",
        "en": "book",
        "ja": "本",
        "visual": {
          "kind": "picture-card",
          "value": "school:book"
        }
      },
      {
        "id": "bag",
        "en": "school bag",
        "ja": "ランドセル・かばん",
        "visual": {
          "kind": "picture-card",
          "value": "school:bag"
        }
      },
      {
        "id": "scissors",
        "en": "scissors",
        "ja": "はさみ",
        "visual": {
          "kind": "picture-card",
          "value": "school:scissors"
        }
      },
      {
        "id": "umbrella",
        "en": "umbrella",
        "ja": "かさ",
        "visual": {
          "kind": "picture-card",
          "value": "school:umbrella"
        }
      },
      {
        "id": "clock",
        "en": "clock",
        "ja": "時計",
        "visual": {
          "kind": "picture-card",
          "value": "school:clock"
        }
      },
      {
        "id": "key",
        "en": "key",
        "ja": "かぎ",
        "visual": {
          "kind": "picture-card",
          "value": "school:key"
        }
      },
      {
        "id": "hat",
        "en": "hat",
        "ja": "ぼうし",
        "visual": {
          "kind": "picture-card",
          "value": "school:hat"
        }
      },
      {
        "id": "shoes",
        "en": "shoes",
        "ja": "くつ",
        "visual": {
          "kind": "picture-card",
          "value": "school:shoes"
        }
      },
      {
        "id": "glasses",
        "en": "glasses",
        "ja": "めがね",
        "visual": {
          "kind": "picture-card",
          "value": "school:glasses"
        }
      }
    ]
  },
  "clock-listener": {
    "type": "listen",
    "taskTitle": "何時かな？ 時計をさがそう",
    "hideChoiceLabel": true,
    "items": [
      {
        "id": "hour-1",
        "en": "It's one o'clock.",
        "ja": "1時",
        "visual": {
          "kind": "clock-face",
          "value": 1
        }
      },
      {
        "id": "hour-2",
        "en": "It's two o'clock.",
        "ja": "2時",
        "visual": {
          "kind": "clock-face",
          "value": 2
        }
      },
      {
        "id": "hour-3",
        "en": "It's three o'clock.",
        "ja": "3時",
        "visual": {
          "kind": "clock-face",
          "value": 3
        }
      },
      {
        "id": "hour-4",
        "en": "It's four o'clock.",
        "ja": "4時",
        "visual": {
          "kind": "clock-face",
          "value": 4
        }
      },
      {
        "id": "hour-5",
        "en": "It's five o'clock.",
        "ja": "5時",
        "visual": {
          "kind": "clock-face",
          "value": 5
        }
      },
      {
        "id": "hour-6",
        "en": "It's six o'clock.",
        "ja": "6時",
        "visual": {
          "kind": "clock-face",
          "value": 6
        }
      },
      {
        "id": "hour-7",
        "en": "It's seven o'clock.",
        "ja": "7時",
        "visual": {
          "kind": "clock-face",
          "value": 7
        }
      },
      {
        "id": "hour-8",
        "en": "It's eight o'clock.",
        "ja": "8時",
        "visual": {
          "kind": "clock-face",
          "value": 8
        }
      },
      {
        "id": "hour-9",
        "en": "It's nine o'clock.",
        "ja": "9時",
        "visual": {
          "kind": "clock-face",
          "value": 9
        }
      },
      {
        "id": "hour-10",
        "en": "It's ten o'clock.",
        "ja": "10時",
        "visual": {
          "kind": "clock-face",
          "value": 10
        }
      },
      {
        "id": "hour-11",
        "en": "It's eleven o'clock.",
        "ja": "11時",
        "visual": {
          "kind": "clock-face",
          "value": 11
        }
      },
      {
        "id": "hour-12",
        "en": "It's twelve o'clock.",
        "ja": "12時",
        "visual": {
          "kind": "clock-face",
          "value": 12
        }
      }
    ]
  },
  "alphabet-finder": {
    "type": "listen",
    "taskTitle": "英語を聞いて、文字をさがそう",
    "hideChoiceLabel": true,
    "items": [
      {
        "id": "letter-a",
        "en": "A",
        "prompt": "Find the letter A.",
        "ja": "A",
        "visual": {
          "kind": "symbol",
          "value": "A"
        }
      },
      {
        "id": "letter-b",
        "en": "B",
        "prompt": "Find the letter B.",
        "ja": "B",
        "visual": {
          "kind": "symbol",
          "value": "B"
        }
      },
      {
        "id": "letter-c",
        "en": "C",
        "prompt": "Find the letter C.",
        "ja": "C",
        "visual": {
          "kind": "symbol",
          "value": "C"
        }
      },
      {
        "id": "letter-d",
        "en": "D",
        "prompt": "Find the letter D.",
        "ja": "D",
        "visual": {
          "kind": "symbol",
          "value": "D"
        }
      },
      {
        "id": "letter-e",
        "en": "E",
        "prompt": "Find the letter E.",
        "ja": "E",
        "visual": {
          "kind": "symbol",
          "value": "E"
        }
      },
      {
        "id": "letter-f",
        "en": "F",
        "prompt": "Find the letter F.",
        "ja": "F",
        "visual": {
          "kind": "symbol",
          "value": "F"
        }
      },
      {
        "id": "letter-g",
        "en": "G",
        "prompt": "Find the letter G.",
        "ja": "G",
        "visual": {
          "kind": "symbol",
          "value": "G"
        }
      },
      {
        "id": "letter-h",
        "en": "H",
        "prompt": "Find the letter H.",
        "ja": "H",
        "visual": {
          "kind": "symbol",
          "value": "H"
        }
      },
      {
        "id": "letter-i",
        "en": "I",
        "prompt": "Find the letter I.",
        "ja": "I",
        "visual": {
          "kind": "symbol",
          "value": "I"
        }
      },
      {
        "id": "letter-j",
        "en": "J",
        "prompt": "Find the letter J.",
        "ja": "J",
        "visual": {
          "kind": "symbol",
          "value": "J"
        }
      },
      {
        "id": "letter-k",
        "en": "K",
        "prompt": "Find the letter K.",
        "ja": "K",
        "visual": {
          "kind": "symbol",
          "value": "K"
        }
      },
      {
        "id": "letter-l",
        "en": "L",
        "prompt": "Find the letter L.",
        "ja": "L",
        "visual": {
          "kind": "symbol",
          "value": "L"
        }
      },
      {
        "id": "letter-m",
        "en": "M",
        "prompt": "Find the letter M.",
        "ja": "M",
        "visual": {
          "kind": "symbol",
          "value": "M"
        }
      },
      {
        "id": "letter-n",
        "en": "N",
        "prompt": "Find the letter N.",
        "ja": "N",
        "visual": {
          "kind": "symbol",
          "value": "N"
        }
      },
      {
        "id": "letter-o",
        "en": "O",
        "prompt": "Find the letter O.",
        "ja": "O",
        "visual": {
          "kind": "symbol",
          "value": "O"
        }
      },
      {
        "id": "letter-p",
        "en": "P",
        "prompt": "Find the letter P.",
        "ja": "P",
        "visual": {
          "kind": "symbol",
          "value": "P"
        }
      },
      {
        "id": "letter-q",
        "en": "Q",
        "prompt": "Find the letter Q.",
        "ja": "Q",
        "visual": {
          "kind": "symbol",
          "value": "Q"
        }
      },
      {
        "id": "letter-r",
        "en": "R",
        "prompt": "Find the letter R.",
        "ja": "R",
        "visual": {
          "kind": "symbol",
          "value": "R"
        }
      },
      {
        "id": "letter-s",
        "en": "S",
        "prompt": "Find the letter S.",
        "ja": "S",
        "visual": {
          "kind": "symbol",
          "value": "S"
        }
      },
      {
        "id": "letter-t",
        "en": "T",
        "prompt": "Find the letter T.",
        "ja": "T",
        "visual": {
          "kind": "symbol",
          "value": "T"
        }
      },
      {
        "id": "letter-u",
        "en": "U",
        "prompt": "Find the letter U.",
        "ja": "U",
        "visual": {
          "kind": "symbol",
          "value": "U"
        }
      },
      {
        "id": "letter-v",
        "en": "V",
        "prompt": "Find the letter V.",
        "ja": "V",
        "visual": {
          "kind": "symbol",
          "value": "V"
        }
      },
      {
        "id": "letter-w",
        "en": "W",
        "prompt": "Find the letter W.",
        "ja": "W",
        "visual": {
          "kind": "symbol",
          "value": "W"
        }
      },
      {
        "id": "letter-x",
        "en": "X",
        "prompt": "Find the letter X.",
        "ja": "X",
        "visual": {
          "kind": "symbol",
          "value": "X"
        }
      },
      {
        "id": "letter-y",
        "en": "Y",
        "prompt": "Find the letter Y.",
        "ja": "Y",
        "visual": {
          "kind": "symbol",
          "value": "Y"
        }
      },
      {
        "id": "letter-z",
        "en": "Z",
        "prompt": "Find the letter Z.",
        "ja": "Z",
        "visual": {
          "kind": "symbol",
          "value": "Z"
        }
      }
    ]
  },
  "animal-clues": {
    "type": "listen",
    "taskTitle": "英語のヒントから、どうぶつをさがそう",
    "hideChoiceLabel": false,
    "items": [
      {
        "id": "giraffe",
        "en": "giraffe",
        "ja": "キリン",
        "prompt": "I have a very long neck.",
        "explanation": "首がとても長いよ。",
        "distractors": [
          "elephant",
          "rabbit",
          "penguin"
        ],
        "visual": {
          "kind": "picture-card",
          "value": "animal:giraffe"
        }
      },
      {
        "id": "elephant",
        "en": "elephant",
        "ja": "ゾウ",
        "prompt": "I have a long trunk.",
        "explanation": "長い鼻があるよ。",
        "distractors": [
          "lion",
          "panda",
          "turtle"
        ],
        "visual": {
          "kind": "picture-card",
          "value": "animal:elephant"
        }
      },
      {
        "id": "zebra",
        "en": "zebra",
        "ja": "シマウマ",
        "prompt": "I have black and white stripes.",
        "explanation": "黒と白のしま模様があるよ。",
        "distractors": [
          "giraffe",
          "panda",
          "lion"
        ],
        "visual": {
          "kind": "picture-card",
          "value": "animal:zebra"
        }
      },
      {
        "id": "penguin",
        "en": "penguin",
        "ja": "ペンギン",
        "prompt": "I am a bird. I cannot fly, but I can swim.",
        "explanation": "飛べない鳥で、泳ぐことができるよ。",
        "distractors": [
          "owl",
          "rabbit",
          "elephant"
        ],
        "visual": {
          "kind": "picture-card",
          "value": "animal:penguin"
        }
      },
      {
        "id": "kangaroo",
        "en": "kangaroo",
        "ja": "カンガルー",
        "prompt": "I have a pouch for my baby. I can jump.",
        "explanation": "赤ちゃんを入れる袋があって、ジャンプするよ。",
        "distractors": [
          "zebra",
          "lion",
          "giraffe"
        ],
        "visual": {
          "kind": "picture-card",
          "value": "animal:kangaroo"
        }
      },
      {
        "id": "lion",
        "en": "lion",
        "ja": "ライオン",
        "prompt": "The males often have manes.",
        "explanation": "オスにはたてがみがあることが多いよ。",
        "distractors": [
          "panda",
          "rabbit",
          "crocodile"
        ],
        "visual": {
          "kind": "picture-card",
          "value": "animal:lion"
        }
      },
      {
        "id": "rabbit",
        "en": "rabbit",
        "ja": "ウサギ",
        "prompt": "I have long ears and a short, fluffy tail.",
        "explanation": "長い耳と短いふわふわのしっぽがあるよ。",
        "distractors": [
          "giraffe",
          "owl",
          "penguin"
        ],
        "visual": {
          "kind": "picture-card",
          "value": "animal:rabbit"
        }
      },
      {
        "id": "panda",
        "en": "giant panda",
        "ja": "ジャイアントパンダ",
        "prompt": "I am black and white. I eat bamboo.",
        "explanation": "黒と白の体で、竹を食べるよ。",
        "distractors": [
          "zebra",
          "penguin",
          "turtle"
        ],
        "visual": {
          "kind": "picture-card",
          "value": "animal:panda"
        }
      },
      {
        "id": "crocodile",
        "en": "crocodile",
        "ja": "ワニ",
        "prompt": "I have a long snout and many sharp teeth. I swim.",
        "explanation": "長い口先と鋭い歯があって、泳ぐよ。",
        "distractors": [
          "rabbit",
          "penguin",
          "turtle"
        ],
        "visual": {
          "kind": "picture-card",
          "value": "animal:crocodile"
        }
      },
      {
        "id": "owl",
        "en": "owl",
        "ja": "フクロウ",
        "prompt": "I am a bird with big eyes. I often hunt at night.",
        "explanation": "大きな目をした鳥で、夜に狩りをすることが多いよ。",
        "distractors": [
          "penguin",
          "lion",
          "butterfly"
        ],
        "visual": {
          "kind": "picture-card",
          "value": "animal:owl"
        }
      },
      {
        "id": "butterfly",
        "en": "butterfly",
        "ja": "チョウ",
        "prompt": "I have six legs and two pairs of wings.",
        "explanation": "6本の足と2対の羽があるよ。",
        "distractors": [
          "owl",
          "rabbit",
          "turtle"
        ],
        "visual": {
          "kind": "picture-card",
          "value": "animal:butterfly"
        }
      },
      {
        "id": "turtle",
        "en": "turtle",
        "ja": "カメ",
        "prompt": "I have a hard shell on my back.",
        "explanation": "背中に硬いこうらがあるよ。",
        "distractors": [
          "crocodile",
          "elephant",
          "butterfly"
        ],
        "visual": {
          "kind": "picture-card",
          "value": "animal:turtle"
        }
      }
    ]
  },
  "weekday-signal": {
    "type": "listen",
    "taskTitle": "今日は何曜日かな？",
    "items": [
      {
        "id": "weekday-0",
        "en": "Monday",
        "prompt": "It's Monday.",
        "ja": "月曜日",
        "visual": {
          "kind": "weekday",
          "value": "月"
        }
      },
      {
        "id": "weekday-1",
        "en": "Tuesday",
        "prompt": "It's Tuesday.",
        "ja": "火曜日",
        "visual": {
          "kind": "weekday",
          "value": "火"
        }
      },
      {
        "id": "weekday-2",
        "en": "Wednesday",
        "prompt": "It's Wednesday.",
        "ja": "水曜日",
        "visual": {
          "kind": "weekday",
          "value": "水"
        }
      },
      {
        "id": "weekday-3",
        "en": "Thursday",
        "prompt": "It's Thursday.",
        "ja": "木曜日",
        "visual": {
          "kind": "weekday",
          "value": "木"
        }
      },
      {
        "id": "weekday-4",
        "en": "Friday",
        "prompt": "It's Friday.",
        "ja": "金曜日",
        "visual": {
          "kind": "weekday",
          "value": "金"
        }
      },
      {
        "id": "weekday-5",
        "en": "Saturday",
        "prompt": "It's Saturday.",
        "ja": "土曜日",
        "visual": {
          "kind": "weekday",
          "value": "土"
        }
      },
      {
        "id": "weekday-6",
        "en": "Sunday",
        "prompt": "It's Sunday.",
        "ja": "日曜日",
        "visual": {
          "kind": "weekday",
          "value": "日"
        }
      }
    ]
  },
  "month-signal": {
    "type": "listen",
    "taskTitle": "何月かな？",
    "items": [
      {
        "id": "month-1",
        "en": "January",
        "prompt": "It's January.",
        "ja": "1月",
        "visual": {
          "kind": "month",
          "value": 1
        }
      },
      {
        "id": "month-2",
        "en": "February",
        "prompt": "It's February.",
        "ja": "2月",
        "visual": {
          "kind": "month",
          "value": 2
        }
      },
      {
        "id": "month-3",
        "en": "March",
        "prompt": "It's March.",
        "ja": "3月",
        "visual": {
          "kind": "month",
          "value": 3
        }
      },
      {
        "id": "month-4",
        "en": "April",
        "prompt": "It's April.",
        "ja": "4月",
        "visual": {
          "kind": "month",
          "value": 4
        }
      },
      {
        "id": "month-5",
        "en": "May",
        "prompt": "It's May.",
        "ja": "5月",
        "visual": {
          "kind": "month",
          "value": 5
        }
      },
      {
        "id": "month-6",
        "en": "June",
        "prompt": "It's June.",
        "ja": "6月",
        "visual": {
          "kind": "month",
          "value": 6
        }
      },
      {
        "id": "month-7",
        "en": "July",
        "prompt": "It's July.",
        "ja": "7月",
        "visual": {
          "kind": "month",
          "value": 7
        }
      },
      {
        "id": "month-8",
        "en": "August",
        "prompt": "It's August.",
        "ja": "8月",
        "visual": {
          "kind": "month",
          "value": 8
        }
      },
      {
        "id": "month-9",
        "en": "September",
        "prompt": "It's September.",
        "ja": "9月",
        "visual": {
          "kind": "month",
          "value": 9
        }
      },
      {
        "id": "month-10",
        "en": "October",
        "prompt": "It's October.",
        "ja": "10月",
        "visual": {
          "kind": "month",
          "value": 10
        }
      },
      {
        "id": "month-11",
        "en": "November",
        "prompt": "It's November.",
        "ja": "11月",
        "visual": {
          "kind": "month",
          "value": 11
        }
      },
      {
        "id": "month-12",
        "en": "December",
        "prompt": "It's December.",
        "ja": "12月",
        "visual": {
          "kind": "month",
          "value": 12
        }
      }
    ]
  },
  "weather-signal": {
    "type": "listen",
    "taskTitle": "どんな天気かな？",
    "items": [
      {
        "id": "sunny",
        "en": "sunny",
        "prompt": "It's sunny.",
        "ja": "晴れ",
        "visual": {
          "kind": "symbol",
          "value": "☀️"
        }
      },
      {
        "id": "cloudy",
        "en": "cloudy",
        "prompt": "It's cloudy.",
        "ja": "くもり",
        "visual": {
          "kind": "symbol",
          "value": "☁️"
        }
      },
      {
        "id": "rainy",
        "en": "rainy",
        "prompt": "It's rainy.",
        "ja": "雨",
        "visual": {
          "kind": "symbol",
          "value": "🌧️"
        }
      },
      {
        "id": "snowy",
        "en": "snowy",
        "prompt": "It's snowy.",
        "ja": "雪",
        "visual": {
          "kind": "symbol",
          "value": "❄️"
        }
      },
      {
        "id": "windy",
        "en": "windy",
        "prompt": "It's windy.",
        "ja": "風が強い",
        "visual": {
          "kind": "symbol",
          "value": "💨"
        }
      },
      {
        "id": "foggy",
        "en": "foggy",
        "prompt": "It's foggy.",
        "ja": "きり",
        "visual": {
          "kind": "symbol",
          "value": "🌫️"
        }
      }
    ]
  }
};

const SOLO_ROUND_SIZE=6;
function soloItem(spec,id){return spec?.items.find(x=>x.id===id)||null;}
function soloPrompt(item){return item?.prompt||item?.en||"";}
function soloNextOffset(spec,g){return g.offset+SOLO_ROUND_SIZE>=spec.items.length?0:g.offset+SOLO_ROUND_SIZE;}
function clockFaceModel(hour){if(!Number.isInteger(hour)||hour<1||hour>12)return null;return {hour,hourAngle:(hour%12)*30,minuteAngle:0,numbers:Array.from({length:12},(_,i)=>{const n=i+1,a=n*Math.PI/6;return {n,x:50+38*Math.sin(a),y:50-38*Math.cos(a)};})};}
function createSoloGame(spec,offset=0,reviewIds=null){
 const n=spec.items.length,start=((Number.isInteger(offset)?offset:0)%n+n)%n;
 const reviewed=Array.isArray(reviewIds)?[...new Set(reviewIds)].filter(id=>soloItem(spec,id)):[];
 const ids=reviewed.length?reviewed:spec.items.slice(start,start+SOLO_ROUND_SIZE).map(x=>x.id);
 return {stage:"play",offset:start,ids,index:0,ready:spec.type==="read",hint:false,audioFallback:false,correct:false,lastChoice:null,missed:[]};
}
function soloCurrent(spec,g){return g?.stage==="play"?soloItem(spec,g.ids[g.index]):null;}
function soloChoices(spec,g){
 const item=soloCurrent(spec,g);if(!item)return [];
 const idx=spec.items.indexOf(item);
 let distractors=[];
 if(Array.isArray(item.distractors))distractors=item.distractors.map(id=>soloItem(spec,id));
 else if(item.visual.kind==="color-shape"){
  const v=item.visual,others=spec.items.filter(x=>x!==item);
  distractors=[others.find(x=>x.visual.color===v.color&&x.visual.shape!==v.shape),others.find(x=>x.visual.color!==v.color&&x.visual.shape===v.shape),others.find(x=>x.visual.color!==v.color&&x.visual.shape!==v.shape)];
 }else{
  for(const d of [1,4,7,...Array.from({length:spec.items.length-1},(_,i)=>i+1)]){const candidate=spec.items[(idx+d)%spec.items.length];if(candidate!==item&&!distractors.includes(candidate))distractors.push(candidate);if(distractors.length===3)break;}
 }
 const position=(idx+g.offset+2*g.index)%4;
 const options=distractors.filter(Boolean);options.splice(position,0,item);return options;
}
function soloReady(g){if(g?.stage!=="play"||g.correct)return false;g.ready=true;return true;}
function soloHint(g,unavailable=false){if(g?.stage!=="play"||g.correct)return false;g.ready=true;g.hint=true;g.audioFallback=!!unavailable;return true;}
function selectSolo(spec,g,id){
 const item=soloCurrent(spec,g);
 if(!item||!g.ready||g.correct||!soloChoices(spec,g).some(x=>x.id===id))return false;
 g.lastChoice=id;
 if(id===item.id){g.correct=true;return true;}
 if(!g.missed.includes(item.id))g.missed.push(item.id);
 return false;
}
function nextSolo(spec,g){
 if(g?.stage!=="play"||!g.correct)return false;
 g.index++;
 if(g.index>=g.ids.length){g.stage="done";return true;}
 g.ready=spec.type==="read";g.hint=false;g.audioFallback=false;g.correct=false;g.lastChoice=null;return true;
}


const MINI_GAMES={
  "animal-bingo": {
    "type": "bingo",
    "items": [
      {
        "id": "dog",
        "en": "dog",
        "ja": "いぬ",
        "visual": {
          "kind": "picture-card",
          "value": "animal:dog"
        }
      },
      {
        "id": "cat",
        "en": "cat",
        "ja": "ねこ",
        "visual": {
          "kind": "picture-card",
          "value": "animal:cat"
        }
      },
      {
        "id": "rabbit",
        "en": "rabbit",
        "ja": "うさぎ",
        "visual": {
          "kind": "picture-card",
          "value": "animal:rabbit"
        }
      },
      {
        "id": "elephant",
        "en": "elephant",
        "ja": "ぞう",
        "visual": {
          "kind": "picture-card",
          "value": "animal:elephant"
        }
      },
      {
        "id": "lion",
        "en": "lion",
        "ja": "ライオン",
        "visual": {
          "kind": "picture-card",
          "value": "animal:lion"
        }
      },
      {
        "id": "tiger",
        "en": "tiger",
        "ja": "とら",
        "visual": {
          "kind": "picture-card",
          "value": "animal:tiger"
        }
      },
      {
        "id": "panda",
        "en": "panda",
        "ja": "パンダ",
        "visual": {
          "kind": "picture-card",
          "value": "animal:panda"
        }
      },
      {
        "id": "giraffe",
        "en": "giraffe",
        "ja": "きりん",
        "visual": {
          "kind": "picture-card",
          "value": "animal:giraffe"
        }
      },
      {
        "id": "monkey",
        "en": "monkey",
        "ja": "さる",
        "visual": {
          "kind": "picture-card",
          "value": "animal:monkey"
        }
      },
      {
        "id": "penguin",
        "en": "penguin",
        "ja": "ペンギン",
        "visual": {
          "kind": "picture-card",
          "value": "animal:penguin"
        }
      },
      {
        "id": "bear",
        "en": "bear",
        "ja": "くま",
        "visual": {
          "kind": "picture-card",
          "value": "animal:bear"
        }
      },
      {
        "id": "koala",
        "en": "koala",
        "ja": "コアラ",
        "visual": {
          "kind": "picture-card",
          "value": "animal:koala"
        }
      }
    ]
  },
  "vehicle-memory": {
    "type": "memory",
    "items": [
      {
        "id": "car",
        "en": "car",
        "ja": "くるま",
        "visual": {
          "kind": "picture-card",
          "value": "vehicle:car"
        }
      },
      {
        "id": "bus",
        "en": "bus",
        "ja": "バス",
        "visual": {
          "kind": "picture-card",
          "value": "vehicle:bus"
        }
      },
      {
        "id": "train",
        "en": "train",
        "ja": "電車",
        "visual": {
          "kind": "picture-card",
          "value": "vehicle:train"
        }
      },
      {
        "id": "airplane",
        "en": "airplane",
        "ja": "飛行機",
        "visual": {
          "kind": "picture-card",
          "value": "vehicle:airplane"
        }
      },
      {
        "id": "ship",
        "en": "ship",
        "ja": "船",
        "visual": {
          "kind": "picture-card",
          "value": "vehicle:ship"
        }
      },
      {
        "id": "bicycle",
        "en": "bicycle",
        "ja": "自転車",
        "visual": {
          "kind": "picture-card",
          "value": "vehicle:bicycle"
        }
      },
      {
        "id": "truck",
        "en": "truck",
        "ja": "トラック",
        "visual": {
          "kind": "picture-card",
          "value": "vehicle:truck"
        }
      },
      {
        "id": "taxi",
        "en": "taxi",
        "ja": "タクシー",
        "visual": {
          "kind": "picture-card",
          "value": "vehicle:taxi"
        }
      },
      {
        "id": "helicopter",
        "en": "helicopter",
        "ja": "ヘリコプター",
        "visual": {
          "kind": "picture-card",
          "value": "vehicle:helicopter"
        }
      },
      {
        "id": "rocket",
        "en": "rocket",
        "ja": "ロケット",
        "visual": {
          "kind": "picture-card",
          "value": "vehicle:rocket"
        }
      },
      {
        "id": "motorcycle",
        "en": "motorcycle",
        "ja": "バイク",
        "visual": {
          "kind": "picture-card",
          "value": "vehicle:motorcycle"
        }
      },
      {
        "id": "ambulance",
        "en": "ambulance",
        "ja": "救急車",
        "visual": {
          "kind": "picture-card",
          "value": "vehicle:ambulance"
        }
      }
    ]
  }
};

const BINGO_LINES=Object.freeze([[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]);
function miniItem(spec,id){return spec?.items.find(x=>x.id===id)||null;}
function miniShuffle(values,seed){
 const a=[...values];let n=seed>>>0;
 for(let i=a.length-1;i>0;i--){n=(Math.imul(n,1664525)+1013904223)>>>0;const j=n%(i+1);[a[i],a[j]]=[a[j],a[i]];}
 return a;
}
function miniRound(round){return Number.isSafeInteger(round)&&round>=0?round%1000000:0;}
function createBingo(spec,round=0){
 round=miniRound(round);
 const board=miniShuffle(spec.items.map(x=>x.id),1001+round*7919).slice(0,9);
 return {stage:"play",round,board,calls:miniShuffle(board,2003+round*3571),index:0,marked:[],ready:false,hint:false,audioFallback:false,correct:false,lastChoice:null};
}
function bingoCurrent(spec,g){return g?.stage==="play"?miniItem(spec,g.calls[g.index]):null;}
function bingoLines(g){return BINGO_LINES.filter(line=>line.every(i=>g.marked.includes(g.board[i])));}
function bingoReady(g,hint=false,fallback=false){
 if(g?.stage!=="play"||g.correct)return false;
 g.ready=true;if(hint)g.hint=true;if(fallback)g.audioFallback=true;return true;
}
function bingoMark(spec,g,index){
 const item=bingoCurrent(spec,g);
 if(!item||!g.ready||g.correct||!Number.isInteger(index)||!g.board[index]||g.marked.includes(g.board[index]))return false;
 g.lastChoice=index;
 if(g.board[index]!==item.id)return false;
 g.marked.push(item.id);g.correct=true;return true;
}
function bingoNext(g){
 if(g?.stage!=="play"||!g.correct)return false;
 if(bingoLines(g).length||g.index+1>=g.calls.length){g.stage="done";return true;}
 g.index++;g.ready=false;g.hint=false;g.audioFallback=false;g.correct=false;g.lastChoice=null;return true;
}
function createMemory(spec,round=0){
 round=miniRound(round);
 const ids=spec.items.slice((round%2)*6,(round%2)*6+6).map(x=>x.id);
 const words=miniShuffle(ids,3001+round*7919),pictures=miniShuffle(ids,5011+round*3571);
 // The two rows must not give away every match by using the same order.
 if(words.every((id,i)=>id===pictures[i]))pictures.push(pictures.shift());
 return {stage:"play",round,words,pictures,openWord:null,openPicture:null,matched:[],lastMatch:null,mismatch:false};
}
function memoryDeck(g,kind){return kind==="word"?g.words:kind==="picture"?g.pictures:null;}
function memoryVisible(g,kind,index){
 const deck=memoryDeck(g,kind);const id=deck?.[index];
 if(!id)return null;
 return g.matched.includes(id)||(kind==="word"?g.openWord:g.openPicture)===index?id:null;
}
function memoryFlip(g,kind,index){
 const deck=memoryDeck(g,kind),key=kind==="word"?"openWord":"openPicture";
 if(g?.stage!=="play"||g.mismatch||!deck||!Number.isInteger(index)||!deck[index]||g.matched.includes(deck[index])||g[key]!==null)return false;
 g.lastMatch=null;g[key]=index;
 if(g.openWord!==null&&g.openPicture!==null){
  const word=g.words[g.openWord],picture=g.pictures[g.openPicture];
  if(word===picture){g.matched.push(word);g.lastMatch=word;g.openWord=null;g.openPicture=null;if(g.matched.length===g.words.length)g.stage="done";}
  else g.mismatch=true;
 }
 return true;
}
function memoryClose(g){if(g?.stage!=="play"||!g.mismatch)return false;g.openWord=null;g.openPicture=null;g.mismatch=false;return true;}

// Standalone educational food pictograms. Independent of the exact-count recipe layer.
// These are authored SVG source, not generated photographs or GPT Images.
const FOOD_CARD_DRAWINGS=Object.freeze({
 apple:'<path d="M64 40C48 24 21 36 22 64c1 25 15 44 33 43 5 0 7-3 10-3s8 3 14 3c19-1 31-23 31-45 0-22-23-37-43-22Z" fill="url(#red)" stroke="#9e393b" stroke-width="2.4"/><path d="M64 40Q60 24 69 17" fill="none" stroke="#67452e" stroke-width="6" stroke-linecap="round"/><path d="M68 28Q86 9 101 21 90 39 68 32Z" fill="url(#green)" stroke="#397344" stroke-width="2"/><path d="M38 50Q30 62 36 74" fill="none" stroke="#fff3e8" stroke-width="5" opacity=".68" stroke-linecap="round"/>',
 orange:'<circle cx="64" cy="67" r="42" fill="url(#orange)" stroke="#b86b25" stroke-width="2.5"/><path d="M64 25Q62 18 69 15" stroke="#5e5230" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M65 29Q83 8 100 23 85 40 65 33Z" fill="url(#green)" stroke="#397344" stroke-width="2"/><path d="M37 47Q29 58 32 68" stroke="#fff1c7" stroke-width="5" stroke-linecap="round" opacity=".8" fill="none"/><g fill="#c47a35" opacity=".45"><circle cx="78" cy="78" r="1.4"/><circle cx="89" cy="68" r="1.6"/><circle cx="51" cy="92" r="1.5"/><circle cx="83" cy="91" r="1.5"/><circle cx="40" cy="80" r="1.3"/></g>',
 peach:'<path d="M64 35C38 18 14 40 22 69c7 24 30 39 42 41 17-3 42-22 44-48 2-23-20-40-44-27Z" fill="url(#peach)" stroke="#bd6b5f" stroke-width="2.3"/><path d="M65 38Q78 69 64 100" fill="none" stroke="#c16d6e" stroke-width="2.7" stroke-linecap="round"/><path d="M65 36Q66 23 73 18" fill="none" stroke="#745135" stroke-width="5" stroke-linecap="round"/><path d="M69 29Q86 9 105 22 92 40 69 35Z" fill="url(#green)" stroke="#3b7445" stroke-width="2"/><path d="M37 47Q31 54 33 63" stroke="#fff4e2" stroke-width="5" stroke-linecap="round" opacity=".7" fill="none"/>',
 banana:'<path d="M22 30Q14 67 41 95 75 124 108 83L111 70 101 65Q79 91 55 77 37 63 38 30L30 21Z" fill="url(#yellow)" stroke="#b68a29" stroke-width="2.8" stroke-linejoin="round"/><path d="M30 35Q26 71 49 89 74 108 101 79" stroke="#fff3ad" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M23 31L25 19 36 21 38 31Z" fill="#756447" stroke="#544732" stroke-width="2"/><path d="M105 67L113 70 108 83 102 80Z" fill="#86623b"/>',
 strawberry:'<path d="M64 36C39 18 19 34 23 59c6 28 26 49 41 55 17-7 39-30 43-55 4-25-18-41-43-23Z" fill="url(#red)" stroke="#a13f47" stroke-width="2.5"/><path d="M62 38L43 19 46 38 22 30 38 52 63 46 90 54 105 31 79 38 84 17Z" fill="url(#green)" stroke="#407343" stroke-width="2" stroke-linejoin="round"/><path d="M64 36L67 17" stroke="#3d6b3d" stroke-width="4" stroke-linecap="round"/><g fill="#ffe9a0" stroke="#b96f43" stroke-width=".6"><ellipse cx="40" cy="58" rx="2.2" ry="4" transform="rotate(-25 40 58)"/><ellipse cx="60" cy="56" rx="2.2" ry="4"/><ellipse cx="82" cy="59" rx="2.2" ry="4" transform="rotate(25 82 59)"/><ellipse cx="50" cy="77" rx="2.2" ry="4"/><ellipse cx="70" cy="76" rx="2.2" ry="4"/><ellipse cx="62" cy="96" rx="2.2" ry="4"/></g>',
 blueberry:'<circle cx="64" cy="69" r="41" fill="url(#blue)" stroke="#425b99" stroke-width="2.5"/><ellipse cx="65" cy="47" rx="24" ry="13" fill="#9baee0" opacity=".7"/><path d="M65 35L70 43 83 39 77 50 87 57 73 57 65 68 58 57 44 58 53 49 48 39 60 43Z" fill="#465a95" stroke="#394d84" stroke-width="2" stroke-linejoin="round"/><path d="M38 59Q31 71 38 84" fill="none" stroke="#d6e1fb" stroke-width="4" opacity=".7" stroke-linecap="round"/>',
 "tomato-whole":'<path d="M64 39C39 23 17 43 20 69 22 93 39 110 64 110 90 110 109 91 109 65 109 42 87 25 64 39Z" fill="url(#red)" stroke="#a33736" stroke-width="2.5"/><path d="M64 40L42 28 46 44 24 46 52 54 62 68 73 54 101 46 79 43 84 28Z" fill="url(#green)" stroke="#3b713d" stroke-width="2"/><path d="M64 44Q60 29 68 21" stroke="#447144" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M34 57Q29 69 37 83" fill="none" stroke="#ffe9db" stroke-width="5" stroke-linecap="round" opacity=".65"/>',
 tomato:'<circle cx="64" cy="66" r="44" fill="#e86c5a" stroke="#a8463d" stroke-width="3"/><circle cx="64" cy="66" r="37" fill="#ff9c80" stroke="#f7c5a1" stroke-width="2"/><g fill="#d85048" stroke="#c8433f" stroke-width="1.4"><path d="M61 59Q39 21 35 46 27 62 57 63Z"/><path d="M70 61Q96 30 94 52 102 72 72 68Z"/><path d="M62 73Q35 81 46 94 60 111 65 75Z"/><path d="M73 74Q90 98 96 83 105 72 73 74Z"/></g><g fill="#ffedb4"><ellipse cx="46" cy="48" rx="2" ry="4" transform="rotate(-35 46 48)"/><ellipse cx="83" cy="51" rx="2" ry="4" transform="rotate(35 83 51)"/><ellipse cx="53" cy="88" rx="2" ry="4"/><ellipse cx="85" cy="83" rx="2" ry="4"/></g><circle cx="65" cy="66" r="8" fill="#ffd09c"/>',
 "cucumber-whole":'<path d="M26 102C16 98 16 85 25 72L83 21C94 12 105 16 110 25 116 36 110 46 101 54L47 105Q35 113 26 102Z" fill="url(#green)" stroke="#39774a" stroke-width="2.8"/><path d="M31 92L95 32M36 99L102 42M24 83L88 26" stroke="#a4d28b" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".8"/><g fill="#2d6c42"><circle cx="40" cy="72" r="1.4"/><circle cx="64" cy="61" r="1.6"/><circle cx="82" cy="42" r="1.4"/><circle cx="51" cy="87" r="1.5"/></g>',
 cucumber:'<ellipse cx="46" cy="79" rx="29" ry="31" fill="#589758" stroke="#326c43" stroke-width="2.4" transform="rotate(-20 46 79)"/><ellipse cx="46" cy="79" rx="23" ry="25" fill="#c5df9e" stroke="#a5c88a" stroke-width="1.5" transform="rotate(-20 46 79)"/><ellipse cx="81" cy="53" rx="31" ry="33" fill="#438a4f" stroke="#326c43" stroke-width="2.4" transform="rotate(23 81 53)"/><ellipse cx="81" cy="53" rx="25" ry="27" fill="#d2e7aa" stroke="#a9c98f" stroke-width="1.5" transform="rotate(23 81 53)"/><g fill="#fff5ce" stroke="#a4bc83" stroke-width=".7"><ellipse cx="81" cy="45" rx="2.4" ry="6"/><ellipse cx="89" cy="57" rx="2.4" ry="6" transform="rotate(-50 89 57)"/><ellipse cx="73" cy="57" rx="2.4" ry="6" transform="rotate(50 73 57)"/><ellipse cx="44" cy="74" rx="2.1" ry="5"/><ellipse cx="51" cy="84" rx="2" ry="5" transform="rotate(-55 51 84)"/></g>',
 mushroom:'<path d="M49 58Q46 77 42 100 65 114 85 100L77 58Z" fill="url(#cream)" stroke="#a58b72" stroke-width="2.3"/><path d="M15 66Q14 20 64 19 112 20 114 65 98 78 64 77 31 78 15 66Z" fill="url(#brown)" stroke="#78523c" stroke-width="2.5"/><path d="M25 66Q64 84 105 66" stroke="#76543f" fill="none" stroke-width="2"/><path d="M33 43Q45 31 59 30" stroke="#f9e4cf" stroke-width="4.5" opacity=".7" fill="none" stroke-linecap="round"/>',
 olive:'<ellipse cx="63" cy="66" rx="31" ry="45" transform="rotate(27 63 66)" fill="url(#olive)" stroke="#405e36" stroke-width="2.8"/><ellipse cx="80" cy="44" rx="10" ry="8" transform="rotate(27 80 44)" fill="#364f32" stroke="#beca8b" stroke-width="2"/><path d="M45 48Q35 64 42 82" stroke="#e1e8ad" stroke-width="4.5" opacity=".7" fill="none" stroke-linecap="round"/>',
 carrot:'<path d="M44 44Q66 33 88 45 83 72 56 111 50 116 48 106 38 66 44 44Z" transform="rotate(25 64 64)" fill="url(#orange)" stroke="#ad612b" stroke-width="2.4"/><path d="M56 37Q38 15 47 10 59 12 66 32 63 10 75 9 85 21 73 35 93 19 100 28 98 39 77 45Z" fill="url(#green)" stroke="#367044" stroke-width="2" stroke-linejoin="round"/><g stroke="#ad632b" stroke-width="2.4" stroke-linecap="round" fill="none"><path d="M56 58L65 61"/><path d="M49 75L57 78"/><path d="M41 90L47 92"/></g>',
 broccoli:'<path d="M55 59L49 104Q65 113 80 103L72 63Z" fill="#9fc275" stroke="#55834a" stroke-width="2.4"/><path d="M63 73L42 51M69 76L91 51" stroke="#8db968" stroke-width="9" stroke-linecap="round" fill="none"/><g fill="url(#green)" stroke="#3a7043" stroke-width="1.9"><circle cx="31" cy="52" r="19"/><circle cx="41" cy="34" r="22"/><circle cx="65" cy="27" r="24"/><circle cx="89" cy="36" r="22"/><circle cx="100" cy="57" r="18"/><circle cx="65" cy="54" r="24"/><circle cx="43" cy="64" r="17"/><circle cx="85" cy="65" r="17"/></g><g fill="#a4cd8a" opacity=".8"><circle cx="37" cy="29" r="3"/><circle cx="60" cy="20" r="4"/><circle cx="81" cy="31" r="3"/><circle cx="53" cy="49" r="4"/><circle cx="89" cy="52" r="3"/></g>',
 vanilla:iceCard("#f7efd3","#cdb98c",'<path d="M87 89Q100 77 113 86M87 89Q98 103 113 91" fill="none" stroke="#7b5236" stroke-width="3.5" stroke-linecap="round"/><path d="M94 82Q106 67 114 79 108 89 94 82Z" fill="#f2d782" stroke="#bd9751" stroke-width="1.5"/>'),
 chocolate:iceCard("#a86f4e","#68412e",'<g transform="rotate(-12 98 91)"><rect x="86" y="80" width="29" height="24" rx="3" fill="#74442f" stroke="#493026" stroke-width="2"/><path d="M100 81V104M87 92H114" stroke="#ab7755" stroke-width="2"/></g>'),
 "berry-ice":iceCard("#f3a4b5","#b65c79",'<path d="M93 83Q81 75 84 89 89 102 99 106 109 100 113 88 114 78 103 83Z" fill="#e85867" stroke="#a23d47" stroke-width="1.8"/><path d="M99 82L90 75 94 85 83 82 98 90 112 82 104 85 108 75Z" fill="#438c50"/><g fill="#ffe2a1"><circle cx="94" cy="92" r="1.4"/><circle cx="104" cy="94" r="1.4"/><circle cx="98" cy="100" r="1.4"/></g>'),
 "choc-sauce":sauceCard("#7d4d36",'<rect x="89" y="83" width="28" height="22" rx="3" fill="#67402e" stroke="#492c24" stroke-width="2"/><path d="M103 84V104M90 94H116" stroke="#b48061" stroke-width="2"/>'),
 "caramel-sauce":sauceCard("#c68739",'<rect x="90" y="84" width="24" height="23" rx="4" fill="#d29b51" stroke="#996125" stroke-width="2"/><path d="M94 90H109" stroke="#f8dc9f" stroke-width="3" stroke-linecap="round"/>'),
 "berry-sauce":sauceCard("#d95877",'<path d="M100 85Q86 77 88 90 92 104 100 108 111 102 114 90 115 78 100 85Z" fill="#e75966" stroke="#a43e4a" stroke-width="2"/><path d="M101 84L92 76 95 87 85 82 101 92 115 82 107 87 111 76Z" fill="#44874d"/>'),
 "tomato-sauce":sauceCard("#d55b42",'<circle cx="103" cy="93" r="14" fill="#e46555" stroke="#a83b37" stroke-width="2"/><path d="M103 80L94 76 97 85 88 83 103 90 116 82 109 85 111 76Z" fill="#4d8f50"/>'),
 "white-sauce":sauceCard("#f2e8cd",'<path d="M89 81H106L112 88V108H88V88Z" fill="#e7eef4" stroke="#6e91af" stroke-width="2"/><path d="M89 81L96 73H107L106 81Z" fill="#fff" stroke="#6e91af" stroke-width="1.5"/><path d="M93 96H107V104H93Z" fill="#9bc3dd"/>'),
 "basil-sauce":sauceCard("#61914c",'<path d="M89 107Q91 82 116 79 119 104 89 107Z" fill="url(#green)" stroke="#397344" stroke-width="2"/><path d="M91 106L113 84" stroke="#b8d8a1" stroke-width="2" fill="none"/>'),
 riceball:'<path d="M56 19Q65 13 73 21L108 84Q120 109 93 112H35Q9 109 21 85Z" fill="url(#cream)" stroke="#b7b3a4" stroke-width="2.5"/><g fill="#d9d5c6" opacity=".9"><ellipse cx="47" cy="52" rx="3" ry="1.6" transform="rotate(-25 47 52)"/><ellipse cx="70" cy="46" rx="3" ry="1.6"/><ellipse cx="84" cy="64" rx="3" ry="1.6"/><ellipse cx="37" cy="76" rx="3" ry="1.6"/><ellipse cx="94" cy="93" rx="3" ry="1.6"/></g><rect x="46" y="71" width="37" height="42" rx="3" fill="#354b43" stroke="#25382e" stroke-width="2"/><path d="M53 77V107M74 77V107" stroke="#6e8973" stroke-width="1.5" opacity=".7"/>',
 rice:'<path d="M20 64Q21 36 43 36 52 24 64 32 81 24 93 38 109 43 108 65Z" fill="url(#cream)" stroke="#b7b3a4" stroke-width="2.3"/><g fill="#d4d0bc"><ellipse cx="38" cy="49" rx="4" ry="1.7" transform="rotate(-20 38 49)"/><ellipse cx="55" cy="43" rx="4" ry="1.7"/><ellipse cx="75" cy="48" rx="4" ry="1.7"/><ellipse cx="92" cy="53" rx="4" ry="1.7"/></g><path d="M12 64H116Q110 97 84 105H44Q19 97 12 64Z" fill="url(#bowl)" stroke="#477a94" stroke-width="2.7"/><path d="M20 73Q65 85 108 73" stroke="#d2ecf4" stroke-width="3" fill="none"/><path d="M43 106H86V111H43Z" fill="#477a94"/>',
 roll:'<g transform="translate(18 35)"><rect x="0" y="9" width="50" height="59" rx="17" fill="#314d42" stroke="#253d34" stroke-width="2"/><ellipse cx="25" cy="9" rx="25" ry="18" fill="#eae5d3" stroke="#314d42" stroke-width="4"/><circle cx="25" cy="9" r="10" fill="#ed8765"/><path d="M20 4L29 14M26 3L32 9" stroke="#93b56d" stroke-width="3"/></g><g transform="translate(64 48)"><rect x="0" y="9" width="48" height="57" rx="16" fill="#314d42" stroke="#253d34" stroke-width="2"/><ellipse cx="24" cy="9" rx="24" ry="17" fill="#f1ebda" stroke="#314d42" stroke-width="4"/><circle cx="24" cy="9" r="9" fill="#f4cb6d"/><path d="M20 3L28 14" stroke="#7fae65" stroke-width="4"/></g>',
 fish:'<path d="M13 67Q30 34 67 38 88 39 103 55L118 41 115 71 118 91 101 80Q77 101 52 93 25 88 13 67Z" fill="url(#fish)" stroke="#567784" stroke-width="2.5"/><path d="M40 47Q32 67 40 87" fill="none" stroke="#758c95" stroke-width="2"/><circle cx="29" cy="59" r="4" fill="#263e4b"/><g stroke="#986a4b" stroke-width="4" stroke-linecap="round"><path d="M57 47L48 79"/><path d="M72 48L63 85"/><path d="M86 54L78 85"/></g><path d="M66 39L79 24 89 44" fill="#9aa9aa" stroke="#567784" stroke-width="2"/>',
 chicken:'<path d="M16 66Q11 52 22 42 27 24 46 28 57 17 72 27 87 25 94 42 110 50 102 70 112 87 93 95 79 112 60 101 38 113 27 94 11 91 16 66Z" fill="url(#fried)" stroke="#a36b33" stroke-width="2.6"/><g fill="#b77936" opacity=".8"><circle cx="36" cy="46" r="4"/><circle cx="65" cy="38" r="3"/><circle cx="83" cy="52" r="4"/><circle cx="29" cy="76" r="4"/><circle cx="55" cy="68" r="4"/><circle cx="79" cy="82" r="4"/><circle cx="49" cy="94" r="3"/></g><path d="M32 38Q42 31 51 34" fill="none" stroke="#f9d991" stroke-width="4" stroke-linecap="round"/>',
 omelet:'<path d="M14 70Q13 43 53 34 95 26 114 67 108 91 78 100 34 111 14 70Z" fill="url(#yellow)" stroke="#bc8b38" stroke-width="2.7"/><path d="M17 71Q46 91 82 77 98 70 111 66" fill="none" stroke="#c58e36" stroke-width="2.6"/><path d="M31 58Q55 44 85 46" fill="none" stroke="#fff1b1" stroke-width="5" stroke-linecap="round"/><path d="M53 58Q67 48 80 58" stroke="#c84e40" stroke-width="5" stroke-linecap="round" fill="none"/>'
});
function iceCard(fill,stroke,ingredient){
 return '<path d="M30 79H99L83 112H47Z" fill="#b9d7e4" stroke="#638ca3" stroke-width="2.4"/><path d="M41 82L53 105M89 82L77 105" stroke="#e3f4f7" stroke-width="3" fill="none"/><path d="M22 65Q19 48 32 39 32 21 50 17 65 10 80 22 100 23 105 41 115 52 105 68 110 81 92 85H35Q20 83 22 65Z" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2.5"/><path d="M40 42Q46 28 62 27" stroke="#fff" stroke-opacity=".65" stroke-width="4.5" stroke-linecap="round" fill="none"/>'+ingredient;
}
function sauceCard(fill,ingredient){
 return '<ellipse cx="63" cy="66" rx="49" ry="33" fill="#e1edf1" stroke="#7897a6" stroke-width="2.2"/><path d="M14 66Q22 99 48 107H78Q105 99 112 66Z" fill="url(#bowl)" stroke="#63899c" stroke-width="2.4"/><ellipse cx="63" cy="65" rx="44" ry="26" fill="'+fill+'" stroke="#8d7968" stroke-width="2"/><path d="M32 59Q52 43 79 51" stroke="#fff" stroke-opacity=".62" stroke-width="4" stroke-linecap="round" fill="none"/>'+ingredient;
}
const FOOD_CARD_GRADIENTS='<defs><linearGradient id="red" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#ff8e7c"/><stop offset=".52" stop-color="#e65558"/><stop offset="1" stop-color="#bd3d48"/></linearGradient><linearGradient id="green" x2=".8" y2="1"><stop stop-color="#a7c97a"/><stop offset=".55" stop-color="#649f5a"/><stop offset="1" stop-color="#367b49"/></linearGradient><linearGradient id="orange" x2=".8" y2="1"><stop stop-color="#ffd087"/><stop offset=".55" stop-color="#f5a14a"/><stop offset="1" stop-color="#df783a"/></linearGradient><linearGradient id="peach" x2=".85" y2="1"><stop stop-color="#ffe1af"/><stop offset=".5" stop-color="#f8ae99"/><stop offset="1" stop-color="#e68288"/></linearGradient><linearGradient id="yellow" x2=".8" y2="1"><stop stop-color="#fff0a0"/><stop offset=".6" stop-color="#f2cd57"/><stop offset="1" stop-color="#e1a83b"/></linearGradient><linearGradient id="blue" x2=".8" y2="1"><stop stop-color="#adbfed"/><stop offset=".55" stop-color="#7189c7"/><stop offset="1" stop-color="#465c9b"/></linearGradient><linearGradient id="cream" x2=".8" y2="1"><stop stop-color="#fffdf4"/><stop offset="1" stop-color="#e2dac5"/></linearGradient><linearGradient id="brown" x2=".8" y2="1"><stop stop-color="#f2dec4"/><stop offset=".6" stop-color="#bc9578"/><stop offset="1" stop-color="#936b50"/></linearGradient><linearGradient id="olive" x2=".8" y2="1"><stop stop-color="#c2d18c"/><stop offset=".6" stop-color="#819850"/><stop offset="1" stop-color="#48663c"/></linearGradient><linearGradient id="bowl" x2="0" y2="1"><stop stop-color="#ecf7fa"/><stop offset="1" stop-color="#86b8cd"/></linearGradient><linearGradient id="fish" x2=".8" y2="1"><stop stop-color="#deebed"/><stop offset=".5" stop-color="#a5bdc5"/><stop offset="1" stop-color="#7c9ba5"/></linearGradient><linearGradient id="fried" x2=".8" y2="1"><stop stop-color="#fbd78c"/><stop offset=".55" stop-color="#d99a48"/><stop offset="1" stop-color="#ba7533"/></linearGradient></defs>';
function foodCardSource(id){
 if(!Object.hasOwn(FOOD_CARD_DRAWINGS,id))return "";
 return '<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">'+FOOD_CARD_GRADIENTS+'<ellipse cx="64" cy="116" rx="43" ry="6" fill="#243a50" opacity=".12"/>'+FOOD_CARD_DRAWINGS[id]+'</svg>';
}

// A18: consistent, self-contained educational pictograms (original authored SVG).
// Each drawing uses a stable, language-independent semantic id.
function picCircle(x,y,r,fill,stroke="#334f60",w=2.2){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';}
function picEllipse(x,y,rx,ry,fill,stroke="#334f60",w=2.2){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';}
function picRect(x,y,w,h,r,fill,stroke="#334f60",sw=2.2){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';}
function picPath(path,fill,stroke="#334f60",w=2.2){return '<path d="'+path+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';}
function picLine(path,stroke="#334f60",w=2.4){return picPath(path,"none",stroke,w);}
function picEye(x,y,r=3.2){return picCircle(x,y,r,"#263c48","none",0)+picCircle(x-.8,y-.9,.8,"#fff","none",0);}
function picWheel(x,y,r=12){return picCircle(x,y,r,"#314756","#263d48")+picCircle(x,y,r*.43,"#dbe9eb","#8195a0",1.6);}
const SCHOOL_CARD_DRAWINGS=Object.freeze({
 pencil:'<g transform="rotate(39 64 64)">'+picRect(52,15,24,84,3,"#f3c75a","#a97b38")+picRect(52,13,24,16,4,"#ee9695","#a66b67")+picRect(52,28,24,10,1,"#b9cdd6","#8098a5")+picPath("M52 99L64 119 76 99Z","#efd4a5","#9d815b")+picPath("M59 111L64 119 69 111Z","#3b4852","#3b4852")+picLine("M59 39V96","#ffeca5",3)+picLine("M70 39V96","#c59540",2)+'</g>',
 ruler:'<g transform="rotate(-37 64 64)">'+picRect(17,49,94,30,4,"#f5d58a","#ae8947")+Array.from({length:13},(_,i)=>picLine("M"+(23+i*6.8)+" 50V"+(i%3===0?65:59),"#775d3d",1.8)).join("")+picCircle(102,70,3,"#fff4cf","#ae8947",1.3)+'</g>',
 notebook:picRect(26,16,79,100,7,"#82a9c8","#466e91")+picRect(33,21,64,89,4,"#e5f0f5","#648ba5",1.6)+picRect(37,30,54,70,4,"#92b7d1","#6c99b6",1.3)+picRect(48,43,32,22,2,"#fff5dd","#b4a582",1.3)+picLine("M54 51H74M54 57H70","#8493a3",1.5)+Array.from({length:8},(_,i)=>picLine("M22 "+(27+i*11)+"H34","#42677e",4)).join(""),
 book:picPath("M19 34Q44 20 64 36 84 20 109 34V104Q86 94 64 110 42 94 19 104Z","#b54f52","#873e42")+picPath("M24 29Q45 21 64 36V103Q42 89 24 98Z","#fff8e6","#b6a48d")+picPath("M104 29Q83 21 64 36V103Q85 89 104 98Z","#fff8e6","#b6a48d")+picLine("M64 36V103","#8f8170",2.4)+picLine("M32 48Q46 46 55 53M32 61Q46 59 55 66M73 53Q88 46 96 48M73 66Q88 59 96 61","#ab9d89",2),
 bag:picPath("M49 30V24Q49 12 64 12 79 12 79 24V30","#d7e8f2","#477191",4)+picPath("M32 42Q24 30 20 42V100Q20 113 33 111M96 42Q104 30 108 42V100Q108 113 95 111","none","#42637d",6)+picRect(28,27,72,87,21,"#76a6c9","#375f81")+picPath("M30 50Q64 64 98 50V72Q64 80 30 72Z","#5790b8","#375f81",1.8)+picRect(40,77,48,27,8,"#a9cadc","#4f7b9a")+picLine("M44 83H83","#3d6685",2.8)+picRect(59,61,10,12,2,"#e7c77a","#977c43",1.5),
 scissors:picPath("M58 71L30 20Q26 13 30 13 42 17 66 55L101 14Q110 8 106 20L74 74Z","#c8d9df","#6d8794")+picPath("M70 61L104 93M58 61L25 93","none","#6e8592",7)+picCircle(64,64,7,"#f6e1a0","#9e8548")+picCircle(27,96,19,"#cf6b6c","#963e49")+picCircle(27,96,10,"#fff","#963e49",1.6)+picCircle(101,96,19,"#cf6b6c","#963e49")+picCircle(101,96,10,"#fff","#963e49",1.6),
 umbrella:picLine("M64 57V101Q64 115 77 115 88 115 88 103","#456a86",5)+picPath("M10 61Q13 15 64 14 115 15 118 61Q104 48 90 61 77 48 64 61 51 48 38 61 24 48 10 61Z","#edc86f","#a77b37")+picLine("M64 14Q43 25 38 60M64 14Q84 25 90 60","#b48c47",2.4)+picLine("M64 14V7","#456a86",4),
 clock:picCircle(64,64,50,"#e2edf3","#52728b",3)+picCircle(64,64,43,"#fff","#9ab5c6",1.8)+Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return picLine("M"+(64+34*Math.sin(a)).toFixed(1)+" "+(64-34*Math.cos(a)).toFixed(1)+"L"+(64+39*Math.sin(a)).toFixed(1)+" "+(64-39*Math.cos(a)).toFixed(1),"#526a7e",i%3===0?3:1.5);}).join("")+picLine("M64 64V34","#5b839b",4)+picLine("M64 64H85","#334f60",6)+picCircle(64,64,4,"#334f60","none",0),
 key:'<g transform="rotate(-35 64 64)">'+picPath("M54 49H74V102H66V111H53V101H47V49Z","#e5c16b","#aa843f")+picCircle(60,32,23,"#edcf81","#aa843f",2.8)+picCircle(60,32,10,"#fff","#aa843f",2)+picLine("M61 55V94","#fff3ba",3)+'</g>',
 hat:picPath("M18 77Q18 25 63 23 97 24 104 67L99 79Z","#77a1c9","#3f6c95")+picPath("M53 79Q79 67 104 67 123 74 119 88 99 96 69 94 56 91 53 79Z","#5688b8","#3f6c95")+picLine("M63 24Q49 47 53 78M63 24Q80 46 82 73","#426e96",2.4)+picCircle(63,24,4,"#466f98","#375777",1.5),
 shoes:'<g transform="translate(0 -15) scale(.95)">'+picPath("M24 58L31 29Q35 22 45 32L62 59Q76 66 107 67 122 67 123 84L118 92H19Q7 87 11 76Z","#7ba6c8","#3f6e92")+picPath("M13 83Q42 89 122 82V96Q70 107 15 100Z","#f6f4e8","#879dab")+picLine("M42 46L57 43M48 55L64 52M54 64L70 61","#fff",4)+'</g><g transform="translate(14 47) scale(.8)">'+picPath("M24 58L31 29Q35 22 45 32L62 59Q76 66 107 67 122 67 123 84L118 92H19Q7 87 11 76Z","#8fb8d5","#3f6e92")+picPath("M13 83Q42 89 122 82V96Q70 107 15 100Z","#f6f4e8","#879dab")+picLine("M42 46L57 43M48 55L64 52M54 64L70 61","#fff",4)+'</g>',
 glasses:picLine("M12 49L6 38M116 49L122 38M53 59Q64 50 75 59","#35536b",5)+picRect(9,48,46,36,13,"#dcecf4","#35536b",4)+picRect(73,48,46,36,13,"#dcecf4","#35536b",4)+picLine("M18 57L33 52M82 57L97 52","#fff",3)
});
function vehicleBody(fill="#77a8cd",taxi=false,ambulance=false){
 return picPath("M10 77L15 62 33 55 48 32Q51 29 60 29H86Q92 30 99 39L111 58 119 65V91H9Z",fill,"#45667b",2.7)+picPath("M41 55L54 37H66V55ZM72 37H86L99 55H72Z","#d9eef3","#628ca1",1.8)+picLine("M69 57V84M13 76H117","#547891",2)+picRect(11,66,12,9,3,"#fff0b5","#a48d63",1.2)+picRect(108,66,10,9,2,"#e88b7f","#a46a62",1.2)+picWheel(33,92)+picWheel(94,92)+(taxi?picRect(57,19,24,12,3,"#fff2c5","#a88d4e")+picPath("M27 75H101V83H27Z","#46596a","#46596a",1):"")+(ambulance?picPath("M56 60H64V69H73V77H64V86H56V77H47V69H56Z","#cb6261","none",0)+picRect(58,19,25,12,4,"#b9dbed","#5186a9",2):"");
}
function cycleBody(motor=false){
 return picWheel(28,85,23)+picWheel(99,85,23)+picLine("M28 85L54 45 76 85 28 85 54 45 91 53 99 85M76 85L91 53 84 32H99","#477c9d",4.5)+picLine("M54 45L47 32M39 32H61","#3d5669",4.5)+picCircle(76,85,6,"#dbe7e9","#637985",1.7)+picLine("M76 85L69 94H61","#425b6e",3)+(motor?picPath("M43 51Q62 40 82 54L76 69H46Z","#d77b66","#925342")+picRect(43,66,26,16,4,"#a4b2bb","#607684")+picPath("M38 38H66L72 47H42Z","#354c5d","#354c5d")+picPath("M88 30H105V42H89Z","#f5e6b4","#a18b55"):"");
}
const VEHICLE_CARD_DRAWINGS=Object.freeze({
 car:vehicleBody("#72a5cc"),
 taxi:vehicleBody("#edc45d",true),
 ambulance:picRect(14,31,100,62,10,"#fff8ef","#708696",2.5)+picPath("M79 38H104L113 60H79Z","#c6e1ed","#7195a6")+picRect(24,42,40,38,3,"#e5edf0","#a1b8c2",1.4)+picPath("M39 48H49V56H57V66H49V74H39V66H31V56H39Z","#c95d5b","none",0)+picRect(47,21,26,11,4,"#e88980","#ac5553",2)+picLine("M15 84H113","#cf6867",4)+picWheel(35,95)+picWheel(95,95),
 bus:picRect(9,27,110,66,10,"#edc86f","#99793b",2.5)+Array.from({length:4},(_,i)=>picRect(17+i*21,36,16,25,3,"#d5eaf1","#6f9aae",1.6)).join("")+picRect(101,37,11,44,2,"#cfe5ed","#6f9aae",1.6)+picLine("M10 71H100","#b38d42",3)+picWheel(33,94)+picWheel(95,94),
 train:picRect(13,29,102,64,13,"#80b1a8","#427d75",2.5)+picRect(23,37,30,26,3,"#dcecf1","#729ca4",1.6)+picRect(59,37,21,26,3,"#dcecf1","#729ca4",1.6)+picRect(86,37,20,40,3,"#dcecf1","#729ca4",1.6)+picLine("M15 69H84","#e9d89a",5)+picWheel(35,93,10)+picWheel(92,93,10)+picLine("M12 108H116M22 113L28 108M48 113L54 108M74 113L80 108M100 113L106 108","#7c8d91",2.5),
 airplane:picPath("M14 61Q20 54 30 54H51L39 24Q36 18 43 18L51 20 75 54H103Q116 54 120 63 116 70 103 70H75L51 104 43 108Q36 108 39 102L51 70H30Q21 70 14 66L7 76 3 73 10 63 3 53 7 50Z","#e4eff4","#557e99",2.5)+picPath("M51 54L39 24 47 21 73 54Z","#8cb5d2","#557e99",1.8)+picPath("M51 70L39 102 47 105 73 70Z","#8cb5d2","#557e99",1.8)+picRect(93,59,16,6,3,"#4f7897","#4f7897",1)+picLine("M26 63H83","#6c9cbf",2.5),
 ship:picPath("M9 80H118L103 103H29Z","#426f95","#35546d",2.5)+picPath("M27 80V52H102V80Z","#f1ece1","#84909a")+picRect(40,33,45,20,3,"#edf1e9","#84909a")+picRect(61,18,18,15,2,"#c96b63","#95514b")+Array.from({length:5},(_,i)=>picRect(32+i*14,59,9,10,2,"#82aabe","#60889e",1.4)).join("")+picLine("M13 111Q23 106 33 111T53 111T73 111T93 111T113 111","#77afcf",3),
 bicycle:cycleBody(false),
 motorcycle:cycleBody(true),
 truck:picRect(8,27,66,62,5,"#94b6ca","#597c91",2.5)+picPath("M75 50H97L117 66V91H75Z","#df906e","#97634d")+picPath("M83 55H95L108 67H83Z","#d9eef1","#7396a6",1.6)+picLine("M9 76H74","#7292a7",2)+picWheel(32,94)+picWheel(97,94),
 helicopter:picPath("M14 66Q16 44 43 42 75 37 89 59L112 50 120 43 124 48 116 69 88 75Q65 92 37 84 15 83 14 66Z","#8ab7bf","#4b7988",2.5)+picPath("M20 65Q23 48 44 48L45 72H22Z","#d5edf1","#6a9aa6")+picLine("M60 42V24M14 24H106M118 41V61M108 51H128","#3d6178",4)+picLine("M37 86L30 100H94L87 84M20 102H103","#486b7e",4),
 rocket:picPath("M64 9Q88 27 89 57L83 93H45L39 57Q40 27 64 9Z","#e9edf1","#688594",2.5)+picPath("M64 9Q81 20 85 36H43Q47 20 64 9Z","#dc7e6c","#a7554b")+picCircle(64,53,14,"#82b6d5","#5c849b",2.5)+picCircle(64,53,8,"#d7f0fa","#7097ac",1.3)+picPath("M42 67L25 96H45L49 83M86 67L103 96H83L79 83","#d57768","#a45e54")+picRect(48,92,32,9,2,"#657c8c","#4b6373")+picPath("M53 103L64 122 75 103Z","#ec9f4d","#d18036",1.5)+picPath("M59 103L64 115 69 103Z","#fff0a2","none",0)
});
function animalHead(cx,cy,rx,ry,fill){return picEllipse(cx,cy,rx,ry,fill,"#765c4e",2.2);}
function furryFace(fill,ear="#ce9b80",muzzle="#fff1db",round=false){
 return picCircle(36,35,round?14:12,fill,"#765c4e")+picCircle(92,35,round?14:12,fill,"#765c4e")+picCircle(36,35,7,ear,"none",0)+picCircle(92,35,7,ear,"none",0)+animalHead(64,60,39,36,fill)+picEllipse(64,74,20,15,muzzle,"none",0)+picEye(49,56)+picEye(79,56)+picPath("M59 68Q64 64 69 68L64 74Z","#55483f","none",0)+picLine("M64 74Q61 80 56 79M64 74Q67 80 72 79","#765c4e",1.8);
}
function catFace(tiger=false){
 const fur=tiger?"#e7a54d":"#b8c3c8",inner=tiger?"#f3bc9c":"#e7acaf";
 return picPath("M29 51L24 14 53 36M99 51L104 14 75 36",fur,"#715f54",2.4)+picPath("M33 35L30 24 44 38M95 35L98 24 84 38",inner,"none",0)+animalHead(64,65,42,36,fur)+picEllipse(64,80,22,15,"#fff3df","none",0)+picEye(47,59)+picEye(81,59)+picPath("M58 75Q64 71 70 75L64 80Z","#a66c69","none",0)+picLine("M64 80V85M64 85Q58 90 53 85M64 85Q70 90 75 85","#765c4e",1.7)+picLine("M20 69L44 73M18 80L44 79M108 69L84 73M110 80L84 79","#6e6b66",1.7)+(tiger?picLine("M50 35L55 49M64 31V48M78 35L73 49M25 57L36 64M103 57L92 64M27 88L39 82M101 88L89 82","#5c4a3c",5):"");
}
const ANIMAL_CARD_DRAWINGS=Object.freeze({
 dog:picEllipse(64,86,30,29,"#c49a70","#876344")+picEllipse(37,51,15,32,"#9b7555","#79593f")+picEllipse(91,51,15,32,"#9b7555","#79593f")+animalHead(64,50,34,30,"#d8b38a")+picEllipse(64,63,21,14,"#f8e7cd","none",0)+picEye(51,47)+picEye(77,47)+picEllipse(64,58,7,5,"#39454a","none",0)+picLine("M64 63V68","#6b5142",2)+picEllipse(50,112,12,5,"#b88d68","#876344",1.5)+picEllipse(78,112,12,5,"#b88d68","#876344",1.5),
 cat:catFace(false),
 tiger:catFace(true),
 rabbit:picEllipse(49,34,11,27,"#c7b5ab","#927b6e")+picEllipse(79,34,11,27,"#c7b5ab","#927b6e")+picEllipse(49,32,5,19,"#eab8b1","none",0)+picEllipse(79,32,5,19,"#eab8b1","none",0)+picEllipse(64,91,27,24,"#c7b5ab","#927b6e")+picCircle(88,102,10,"#f3e9da","#b6a390")+animalHead(64,64,32,27,"#d5c6ba")+picEllipse(64,76,17,12,"#fff2e5","none",0)+picEye(51,61)+picEye(77,61)+picPath("M59 72Q64 69 69 72L64 78Z","#a97979","none",0),
 elephant:picEllipse(61,78,37,28,"#97b1c6","#5d7e97")+picRect(35,89,16,23,5,"#97b1c6","#5d7e97")+picRect(71,89,16,23,5,"#97b1c6","#5d7e97")+picEllipse(35,48,23,27,"#91adbf","#5d7e97")+picEllipse(91,48,23,27,"#91adbf","#5d7e97")+picEllipse(35,49,14,20,"#c7c5cc","none",0)+picEllipse(91,49,14,20,"#c7c5cc","none",0)+picEllipse(64,55,29,30,"#a6becf","#5d7e97")+picPath("M52 65Q50 95 61 105 76 117 91 100L84 91Q75 103 68 96 65 90 69 65Z","#a6becf","#5d7e97",2.4)+picEye(49,53)+picEye(79,53)+picPath("M46 71L38 87 52 78M81 72L93 86 76 79","#fff1d4","#b9aa8c",1.6),
 giraffe:picEllipse(50,83,29,19,"#e3b36a","#a17645")+picPath("M67 86L78 31 91 35 83 87Z","#e7bc76","#a17645")+picRect(29,89,11,27,3,"#e3b36a","#a17645")+picRect(58,89,11,27,3,"#e3b36a","#a17645")+picEllipse(93,29,19,14,"#edc989","#a17645")+picEllipse(105,34,11,8,"#edc989","#a17645")+picLine("M82 18L79 9M94 17L97 8","#a17645",4)+picCircle(79,8,4,"#936d49","#a17645",1)+picCircle(97,8,4,"#936d49","#a17645",1)+picEllipse(77,28,8,4,"#c69b61","#a17645",1.3)+picEye(99,26,2.8)+picLine("M24 79L14 92","#a17645",3)+picPath("M37 71L46 68 50 76 42 82ZM54 83L64 78 70 85 62 91ZM75 53L84 51 83 60 74 63ZM79 37L88 39 86 47 78 46Z","#a87347","none",0),
 lion:picEllipse(64,88,28,26,"#d6aa60","#987342")+picPath("M64 13L76 20 89 17 96 30 108 34 110 50 119 62 110 75 109 90 95 96 88 110 73 105 64 113 54 105 39 110 32 96 19 89 18 74 9 62 18 49 20 34 32 30 39 17 52 20Z","#bc814a","#895737")+animalHead(64,60,34,34,"#ecc17f")+picEllipse(64,74,19,14,"#fff0ce","none",0)+picEye(50,54)+picEye(78,54)+picPath("M57 67Q64 63 71 67L64 75Z","#705240","none",0)+picLine("M64 75V81M64 81Q58 86 53 81M64 81Q70 86 75 81","#8a664c",1.8),
 panda:picCircle(35,34,15,"#394a53","#283941")+picCircle(93,34,15,"#394a53","#283941")+picEllipse(64,89,33,25,"#f2eee6","#6e7d80")+picEllipse(39,94,12,21,"#394a53","#283941")+picEllipse(89,94,12,21,"#394a53","#283941")+picEllipse(64,57,41,33,"#fff9ee","#849498")+picEllipse(47,56,11,15,"#3b4c55","none",0)+picEllipse(81,56,11,15,"#3b4c55","none",0)+picCircle(47,55,3,"#f4f3eb","none",0)+picCircle(81,55,3,"#f4f3eb","none",0)+picEllipse(64,73,7,5,"#394a53","none",0)+picLine("M64 78Q60 84 55 81M64 78Q68 84 73 81","#4f5b5e",1.8),
 penguin:picPath("M42 58Q23 70 21 89L31 96 47 77M86 58Q105 70 107 89L97 96 81 77","#394f5b","#314651")+picEllipse(64,72,34,43,"#3c5261","#314651")+picEllipse(64,80,24,32,"#faf5e9","none",0)+picEllipse(64,40,30,29,"#3c5261","#314651")+picEllipse(51,44,14,18,"#faf5e9","none",0)+picEllipse(77,44,14,18,"#faf5e9","none",0)+picEye(51,40)+picEye(77,40)+picPath("M54 54L64 64 74 54Z","#e9b457","#b48336",1.6)+picEllipse(49,114,13,5,"#e9b457","#b48336",1.6)+picEllipse(79,114,13,5,"#e9b457","#b48336",1.6),
 monkey:picLine("M88 89Q123 76 115 108Q109 121 97 112","#a0785a",7)+picEllipse(64,89,28,26,"#a0785a","#76583f")+furryFace("#a0785a","#d6b295","#f2d9ba",true),
 bear:picEllipse(64,92,34,25,"#ac8565","#78573e")+furryFace("#ac8565","#d2a887","#ecd2b5",true),
 koala:picCircle(30,42,22,"#a5b7bd","#718b94")+picCircle(98,42,22,"#a5b7bd","#718b94")+picCircle(30,42,13,"#d9dddb","#a2b4b8",1.2)+picCircle(98,42,13,"#d9dddb","#a2b4b8",1.2)+picEllipse(64,85,28,30,"#a5b7bd","#718b94")+picEllipse(64,59,39,33,"#b1c1c4","#718b94")+picEllipse(64,63,10,14,"#425b64","none",0)+picEye(47,54)+picEye(81,54)+picLine("M57 82Q64 87 71 82","#667b82",1.8),
 zebra:picEllipse(48,77,29,19,"#f3efe6","#78828a")+picPath("M63 80L75 36 91 41 83 84Z","#f3efe6","#78828a")+picPath("M74 39L66 21 79 25 91 37Z","#4d5c65","#4d5c65",1.6)+picEllipse(93,33,20,13,"#f3efe6","#78828a")+picEllipse(106,39,11,8,"#87959c","#78828a",1.7)+picPath("M80 23L79 11 90 19M95 21L101 11 103 25","#f3efe6","#78828a")+picRect(29,88,11,28,2,"#f3efe6","#78828a")+picRect(61,88,11,28,2,"#f3efe6","#78828a")+picLine("M23 74L12 91","#4d5c65",3)+picLine("M36 61L32 87M49 59L45 94M61 62L59 88M73 46L88 53M70 59L85 66M68 72L82 80M34 99H39M62 105H70M90 23L86 40M100 24L96 40","#41515a",4)+picEye(99,30,2.5),
 kangaroo:picPath("M45 80Q30 97 6 104 35 110 62 90Z","#c19773","#896449")+picEllipse(67,74,26,35,"#c19773","#896449")+picPath("M77 54L89 31 103 40 86 72Z","#c19773","#896449")+picEllipse(99,32,18,12,"#d0aa86","#896449")+picEllipse(91,13,5,17,"#c19773","#896449")+picEllipse(101,12,5,17,"#c19773","#896449")+picPath("M71 65L55 80 67 84 84 70","#d0aa86","#896449")+picPath("M59 87L45 111H77L82 98 94 111H114L96 92Z","#c19773","#896449")+picPath("M50 69Q67 59 82 69L77 92Q66 100 55 91Z","#e6c4a0","#a9835f",1.8)+picEllipse(66,68,8,8,"#c19773","#896449",1.5)+picEye(102,30,2.6),
 crocodile:picPath("M11 88Q14 65 41 60 58 35 77 48L111 47Q123 50 121 59L117 68 86 72 71 88Q46 103 20 94Z","#7ea46c","#4f7851",2.5)+picPath("M14 85Q38 74 47 77L73 91Q46 101 14 94Z","#c2cf99","#6d925d",1.7)+picPath("M42 61L46 48 56 57 61 41 72 48","#527e4f","#527e4f",1.5)+picPath("M42 85L27 109H48L58 88M76 83L68 106H88L91 77","#7ea46c","#4f7851")+picEye(80,53)+picLine("M86 66H119","#466b47",2)+picPath("M95 66L99 73 103 66 107 72 112 66","#fff5df","#889271",1.1),
 owl:picEllipse(64,72,36,43,"#b39b79","#7f6c55")+picPath("M35 32L28 14 50 24M93 32L100 14 78 24","#b39b79","#7f6c55")+picEllipse(44,46,20,22,"#f3e2bf","#9a845f",1.6)+picEllipse(84,46,20,22,"#f3e2bf","#9a845f",1.6)+picCircle(44,46,10,"#e2b858","#9c7a40",1.5)+picCircle(84,46,10,"#e2b858","#9c7a40",1.5)+picEye(44,46,5)+picEye(84,46,5)+picPath("M57 59L64 71 71 59Z","#d6a85c","#927441",1.7)+picEllipse(64,86,22,24,"#dbc4a3","none",0)+picLine("M50 80L56 87 62 80M67 80L73 87 79 80M57 94L64 101 71 94","#9f876a",1.7)+picLine("M46 114H59M69 114H82","#ac8955",4),
 butterfly:picPath("M60 61Q53 27 24 18 4 15 10 44 15 68 40 71 15 86 28 105 47 116 61 82Z","#da925b","#975f4b",2.3)+picPath("M68 61Q75 27 104 18 124 15 118 44 113 68 88 71 113 86 100 105 81 116 67 82Z","#da925b","#975f4b",2.3)+picPath("M53 62Q35 42 21 33M75 62Q93 42 107 33M53 82L35 95M75 82L93 95","#f9d59e","none",0)+picLine("M62 59L46 48M66 59L82 48M62 68L42 68M66 68L86 68M62 77L46 88M66 77L82 88","#654f48",2)+picEllipse(64,67,5,25,"#6a584c","#50463f",1.7)+picCircle(64,42,6,"#6a584c","#50463f",1.5)+picLine("M61 38L52 25M67 38L76 25","#6a584c",2),
 turtle:picEllipse(55,69,44,33,"#a5b87a","#6f8551",2.5)+picEllipse(102,70,18,13,"#88a86d","#5c8155")+picEye(108,67,2.8)+picEllipse(30,94,11,16,"#88a86d","#5c8155")+picEllipse(78,94,11,16,"#88a86d","#5c8155")+picPath("M13 78L3 83 15 91Z","#88a86d","#5c8155")+picPath("M55 38L75 51 75 76 55 91 35 76 35 51Z","#7f9a5f","#5f7849",2)+picLine("M55 38V26M75 51L96 44M75 76L95 91M55 91V102M35 76L15 91M35 51L16 44","#657d4e",2)
});
const PICTURE_CARD_GROUPS=Object.freeze({school:SCHOOL_CARD_DRAWINGS,vehicle:VEHICLE_CARD_DRAWINGS,animal:ANIMAL_CARD_DRAWINGS});
function pictureCardSource(id){
 if(typeof id!=="string")return "";
 const [group,key,...extra]=id.split(":");
 if(extra.length||!Object.hasOwn(PICTURE_CARD_GROUPS,group)||!Object.hasOwn(PICTURE_CARD_GROUPS[group],key))return "";
 return '<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><ellipse cx="64" cy="118" rx="46" ry="5" fill="#243a50" opacity=".10"/>'+PICTURE_CARD_GROUPS[group][key]+'</svg>';
}


// A23: independent free pizza studio. No profile, pair exchange or persistent data.
const STUDIO_TOPPINGS=Object.freeze([
 {id:"tomato",ja:"トマト",word:"tomato",one:"tomato slice",many:"tomato slices"},
 {id:"mushroom",ja:"マッシュルーム",word:"mushroom",one:"mushroom",many:"mushrooms"},
 {id:"olive",ja:"オリーブ",word:"olive",one:"olive",many:"olives"},
 {id:"chicken",ja:"チキン",word:"chicken",one:"piece of chicken",many:"pieces of chicken"},
 {id:"broccoli",ja:"ブロッコリー",word:"broccoli",one:"broccoli floret",many:"broccoli florets"},
 {id:"carrot",ja:"にんじん",word:"carrot",one:"carrot slice",many:"carrot slices"}
].map(Object.freeze));
const STUDIO_SAUCES=Object.freeze([
 {id:"tomato-sauce",en:"tomato sauce",ja:"トマトソース",color:"#df8060"},
 {id:"white-sauce",en:"white sauce",ja:"ホワイトソース",color:"#f6e9bd"},
 {id:"basil-sauce",en:"basil sauce",ja:"バジルソース",color:"#9ebc78"}
].map(Object.freeze));
const STUDIO_PARFAIT_TOPPINGS=Object.freeze([
 {id:"vanilla",ja:"バニラアイス",word:"vanilla ice cream",one:"scoop of vanilla ice cream",many:"scoops of vanilla ice cream"},
 {id:"chocolate",ja:"チョコアイス",word:"chocolate ice cream",one:"scoop of chocolate ice cream",many:"scoops of chocolate ice cream"},
 {id:"berry-ice",ja:"ベリーアイス",word:"berry ice cream",one:"scoop of berry ice cream",many:"scoops of berry ice cream"},
 {id:"banana",ja:"バナナ",word:"banana",one:"piece of banana",many:"pieces of banana"},
 {id:"strawberry",ja:"いちご",word:"strawberry",one:"strawberry",many:"strawberries"},
 {id:"blueberry",ja:"ブルーベリー",word:"blueberry",one:"blueberry",many:"blueberries"}
].map(Object.freeze));
const STUDIO_PARFAIT_SAUCES=Object.freeze([
 {id:"choc-sauce",en:"chocolate sauce",ja:"チョコソース",color:"#a56a48"},
 {id:"caramel-sauce",en:"caramel sauce",ja:"キャラメルソース",color:"#e6ae55"},
 {id:"berry-sauce",en:"berry sauce",ja:"ベリーソース",color:"#e78caa"}
].map(Object.freeze));
const STUDIO_BENTO_TOPPINGS=Object.freeze([
 {id:"riceball",ja:"おにぎり",word:"rice ball",one:"rice ball",many:"rice balls"},
 {id:"rice",ja:"ごはん",word:"rice",one:"portion of rice",many:"portions of rice"},
 {id:"roll",ja:"巻きずし",word:"sushi roll",one:"piece of sushi roll",many:"pieces of sushi roll"},
 {id:"fish",ja:"魚",word:"fish",one:"piece of fish",many:"pieces of fish"},
 {id:"chicken",ja:"チキン",word:"chicken",one:"piece of chicken",many:"pieces of chicken"},
 {id:"omelet",ja:"卵焼き",word:"omelet",one:"piece of omelet",many:"pieces of omelet"},
 {id:"broccoli",ja:"ブロッコリー",word:"broccoli",one:"broccoli floret",many:"broccoli florets"},
 {id:"carrot",ja:"にんじん",word:"carrot",one:"carrot slice",many:"carrot slices"},
 {id:"cucumber",ja:"きゅうり",word:"cucumber",one:"portion of cucumber",many:"portions of cucumber"}
].map(Object.freeze));
// A25: clothing slots and a nine-cell room. Icons are provisional artwork.
const STUDIO_CLOTHES=Object.freeze([
 {id:"cap",ja:"キャップ",word:"cap",phrase:"a cap",slot:0,icon:"🧢"},
 {id:"hat",ja:"ぼうし",word:"hat",phrase:"a hat",slot:0,icon:"👒"},
 {id:"crown",ja:"王冠",word:"crown",phrase:"a crown",slot:0,icon:"👑"},
 {id:"shirt-red",ja:"赤いTシャツ",word:"red T-shirt",phrase:"a red T-shirt",slot:1,garment:"shirt",color:"#d94747"},
 {id:"jacket-blue",ja:"青いジャケット",word:"blue jacket",phrase:"a blue jacket",slot:1,garment:"jacket",color:"#3b73cc"},
 {id:"sweater-yellow",ja:"黄色いセーター",word:"yellow sweater",phrase:"a yellow sweater",slot:1,garment:"sweater",color:"#eac347"},
 {id:"jeans",ja:"ジーンズ",word:"jeans",phrase:"jeans",slot:2,icon:"👖"},
 {id:"shorts",ja:"短パン",word:"shorts",phrase:"shorts",slot:2,icon:"🩳"},
 {id:"skirt",ja:"スカート",word:"skirt",phrase:"a skirt",slot:2,icon:"skirt"},
 {id:"sneakers",ja:"スニーカー",word:"sneakers",phrase:"sneakers",slot:3,icon:"👟"},
 {id:"boots",ja:"ブーツ",word:"boots",phrase:"boots",slot:3,icon:"🥾"},
 {id:"sandals",ja:"サンダル",word:"sandals",phrase:"sandals",slot:3,icon:"🩴"}
].map(Object.freeze));
const STUDIO_FURNITURE=Object.freeze([
 {id:"bed",ja:"ベッド",word:"bed",phrase:"a bed",icon:"🛏️"},
 {id:"chair",ja:"いす",word:"chair",phrase:"a chair",icon:"🪑"},
 {id:"sofa",ja:"ソファ",word:"sofa",phrase:"a sofa",icon:"🛋️"},
 {id:"desk",ja:"机",word:"desk",phrase:"a desk",icon:"desk"},
 {id:"lamp",ja:"ランプ",word:"lamp",phrase:"a lamp",icon:"lamp"},
 {id:"plant",ja:"植物",word:"plant",phrase:"a plant",icon:"🪴"}
].map(Object.freeze));
const STUDIO_ROOM_POSITIONS=Object.freeze(["in the top left corner","at the top","in the top right corner","on the left","in the center","on the right","in the bottom left corner","at the bottom","in the bottom right corner"]);
const STUDIO_ROOM_LABELS=Object.freeze(["左上","上","右上","左","真ん中","右","左下","下","右下"]);
const STUDIO_CLOTHES_SLOTS=Object.freeze(["あたま","上の服","下の服","くつ"]);
// A26: countable body parts and colors use a single model for art and English.
const STUDIO_CHARACTER_COLORS=Object.freeze([
 ["blue","青","#63a7df"],["green","緑","#72bd89"],["purple","むらさき","#a58bd9"],["orange","オレンジ","#edaa63"]
].map(([id,ja,color])=>Object.freeze({id:"color-"+id,word:id,ja,slot:0,color})));
const STUDIO_CHARACTER_SHAPES=Object.freeze([
 ["circle","丸"],["square","四角"],["oval","だ円"]
].map(([id,ja])=>Object.freeze({id:"shape-"+id,word:id,ja,slot:1,shape:id})));
const CHARACTER_NUMBERS=Object.freeze(["zero","one","two","three","four"]);
function characterPartOptions(part,slot,counts){
 return counts.map(count=>Object.freeze({id:part+"-"+count,slot,part,count,word:CHARACTER_NUMBERS[count]+" "+(count===1?part:part+"s"),ja:count+"つ"}));
}
const CHARACTER_SLOTS=Object.freeze({
 robot:Object.freeze(["色","体の形","目","腕","足"]),
 monster:Object.freeze(["色","体の形","目","腕","足"]),
 pet:Object.freeze(["色","体の形","目","耳","足"])
});
function characterOptions(kind){
 const pet=kind==="pet";
 return Object.freeze([...STUDIO_CHARACTER_COLORS,...STUDIO_CHARACTER_SHAPES,...characterPartOptions("eye",2,[1,2,3]),...characterPartOptions(pet?"ear":"arm",3,pet?[1,2,3]:[0,2,4]),...characterPartOptions("leg",4,[0,2,4])]);
}
function characterModel(s){
 if(!s||!Object.hasOwn(CHARACTER_SLOTS,s.kind))return null;
 const parts=s.slots.map(id=>pizzaStudioTopping(id,s.kind));
 return {kind:s.kind,color:parts[0]?.word??null,ink:parts[0]?.color??"#cbdce7",shape:parts[1]?.shape??null,eyes:parts[2]?.count??null,sidePart:s.kind==="pet"?"ear":"arm",sideCount:parts[3]?.count??null,legs:parts[4]?.count??null};
}
function characterSpeech(s){
 const m=characterModel(s);if(!m)return [];
 const title=s.kind==="pet"?"pet":s.kind;
 const lines=["This is my "+title+"."];
 if(m.color)lines.push("It is "+m.color+".");
 if(m.shape)lines.push("Its body is "+({circle:"round",square:"square",oval:"oval"}[m.shape])+".");
 for(const [part,count] of [["eye",m.eyes],[m.sidePart,m.sideCount],["leg",m.legs]]){
  if(count===null)continue;
  lines.push("It has "+(count===0?"no":CHARACTER_NUMBERS[count])+" "+part+(count===1?"":"s")+".");
 }
 return lines;
}
const STUDIO_SPECS=Object.freeze({
 pizza:Object.freeze({id:"pizza",title:"じゆうピザ工房",english:"pizza",board:"ピザ",count:9,toppings:STUDIO_TOPPINGS,sauces:STUDIO_SAUCES}),
 parfait:Object.freeze({id:"parfait",title:"じゆうパフェ工房",english:"parfait",board:"パフェ",count:6,toppings:STUDIO_PARFAIT_TOPPINGS,sauces:STUDIO_PARFAIT_SAUCES}),
 bento:Object.freeze({id:"bento",title:"じゆうお弁当工房",english:"lunch box",board:"お弁当",count:6,toppings:STUDIO_BENTO_TOPPINGS,sauces:Object.freeze([])}),
 dress:Object.freeze({id:"dress",title:"きせかえ工房",english:"outfit",board:"キャラクター",count:4,toppings:STUDIO_CLOTHES,sauces:Object.freeze([])}),
 room:Object.freeze({id:"room",title:"じゆうお部屋工房",english:"room",board:"お部屋",count:9,toppings:STUDIO_FURNITURE,sauces:Object.freeze([])}),
 robot:Object.freeze({id:"robot",title:"ロボット工房",english:"robot",board:"ロボット",count:5,toppings:characterOptions("robot"),sauces:Object.freeze([])}),
 monster:Object.freeze({id:"monster",title:"モンスター工房",english:"monster",board:"モンスター",count:5,toppings:characterOptions("monster"),sauces:Object.freeze([])}),
 pet:Object.freeze({id:"pet",title:"ふしぎペット工房",english:"pet",board:"ペット",count:5,toppings:characterOptions("pet"),sauces:Object.freeze([])})
});
function studioSpec(kind="pizza"){return Object.hasOwn(STUDIO_SPECS,kind)?STUDIO_SPECS[kind]:null;}
function pizzaStudioTopping(id,kind="pizza"){return studioSpec(kind)?.toppings.find(o=>o.id===id)||null;}
function pizzaStudioSauce(id,kind="pizza"){return studioSpec(kind)?.sauces.find(o=>o.id===id)||null;}
function createPizzaStudio(kind="pizza"){const spec=studioSpec(kind);if(!spec)return null;return {kind:spec.id,sauce:spec.sauces[0]?.id??null,slots:Array(spec.count).fill(null),selected:spec.toppings[0].id,history:[],done:false,voice:true};}
function studioCanPlace(s,index,id=s?.selected){
 if(!s||s.done||!Number.isInteger(index)||index<0||index>=s.slots.length)return false;
 if(id===null)return true;
 const item=pizzaStudioTopping(id,s.kind);
 return !!item&&(!Number.isInteger(item.slot)||item.slot===index);
}
function studioReady(s){return !!s&&(Object.hasOwn(CHARACTER_SLOTS,s.kind)?s.slots.every(Boolean):s.slots.some(Boolean));}
function pizzaStudioEdit(s,action,value){
 if(!s||Object.isFrozen(s))return false;
 if(action==="voice"){s.voice=!s.voice;return true;}
 if(action==="edit"&&s.done){s.done=false;return true;}
 if(s.done)return false;
 if(action==="select"&&(value===null||pizzaStudioTopping(value,s.kind))){s.selected=value;return true;}
 if(action==="finish"){if(!studioReady(s))return false;s.done=true;return true;}
 if(action==="undo"){
  const last=s.history.pop();if(!last)return false;s.sauce=last.sauce;s.slots=last.slots;return true;
 }
 const remember=()=>{s.history.push({sauce:s.sauce,slots:s.slots.slice()});if(s.history.length>40)s.history.shift();};
 if(action==="sauce"&&pizzaStudioSauce(value,s.kind)&&s.sauce!==value){remember();s.sauce=value;return true;}
 if(action==="place"&&studioCanPlace(s,value)&&s.slots[value]!==s.selected){remember();s.slots[value]=s.selected;return true;}
 if(action==="clear"&&s.slots.some(Boolean)){remember();s.slots.fill(null);return true;}
 return false;
}
function pizzaStudioCounts(s){
 return studioSpec(s.kind).toppings.map(o=>({...o,count:s.slots.filter(id=>id===o.id).length})).filter(o=>o.count>0);
}
const STUDIO_NUMBERS=Object.freeze(["zero","one","two","three","four","five","six","seven","eight","nine"]);
function pizzaStudioSpeech(s){
 if(Object.hasOwn(CHARACTER_SLOTS,s.kind))return characterSpeech(s);
 if(s.kind==="dress")return ["This is my character.",...s.slots.filter(Boolean).map(id=>"My character is wearing "+pizzaStudioTopping(id,s.kind).phrase+".")];
 if(s.kind==="room")return ["This is my room.",...s.slots.flatMap((id,i)=>id?["There is "+pizzaStudioTopping(id,s.kind).phrase+" "+STUDIO_ROOM_POSITIONS[i]+"."]:[])];
 const spec=studioSpec(s.kind),sauce=pizzaStudioSauce(s.sauce,s.kind),counts=pizzaStudioCounts(s),numbers=STUDIO_NUMBERS;
 const pieces=counts.map(o=>numbers[o.count]+" "+(o.count===1?o.one:o.many));
 const list=pieces.length>2?pieces.slice(0,-1).join(", ")+", and "+pieces.at(-1):pieces.join(" and ");
 return ["This is my "+spec.english+".",...(sauce?["It has "+sauce.en+"."]:[]),...(list?["It has "+list+"."]:[])];
}


// A27: a presentation is a read-only projection of a finished work.
function studioPresentationSlide(s,index){
 if(!s?.done||!Number.isInteger(index))return null;
 const lines=pizzaStudioSpeech(s);
 if(index<0||index>=lines.length)return null;
 return {index,total:lines.length,line:lines[index],hasPrevious:index>0,hasNext:index+1<lines.length};
}

// A28: one-device oral exchanges keep the original work separate from the listener's work.
const STUDIO_EXCHANGES=new WeakSet();
function validStudioWork(s){
 if(!s||typeof s!=="object"||typeof s.kind!=="string")return false;
 const spec=studioSpec(s.kind);
 if(!spec||!Array.isArray(s.slots)||s.slots.length!==spec.count)return false;
 if(!Array.from(s.slots).every((id,index)=>{
  if(id===null)return true;
  if(typeof id!=="string")return false;
  const item=pizzaStudioTopping(id,s.kind);
  return !!item&&(!Number.isInteger(item.slot)||item.slot===index);
 }))return false;
 return spec.sauces.length?!!pizzaStudioSauce(s.sauce,s.kind):s.sauce===null;
}
function createStudioExchange(completed){
 if(!validStudioWork(completed)||completed.done!==true||!studioReady(completed))return null;
 const target=createPizzaStudio(completed.kind),receiver=createPizzaStudio(completed.kind);
 target.sauce=completed.sauce;
 target.slots=Object.freeze(completed.slots.slice());
 target.history=Object.freeze([]);
 target.selected=completed.selected===null||pizzaStudioTopping(completed.selected,completed.kind)?completed.selected:null;
 target.voice=receiver.voice=completed.voice!==false;
 target.done=true;
 Object.freeze(target);
 const e={stage:"sender"};
 Object.defineProperties(e,{
  kind:{value:completed.kind,enumerable:true},
  target:{value:target,enumerable:true},
  receiver:{value:receiver,enumerable:true}
 });
 STUDIO_EXCHANGES.add(e);
 return e;
}
function studioExchangeEdit(e,action,value){
 if(!STUDIO_EXCHANGES.has(e)||e.stage!=="listener"||!["select","place","sauce","undo","clear","voice"].includes(action))return false;
 return pizzaStudioEdit(e.receiver,action,value);
}
function studioExchangeAction(e,action){
 if(!STUDIO_EXCHANGES.has(e))return false;
 if(e.stage==="sender"&&action==="hide"){e.stage="handoff-listener";return true;}
 if(e.stage==="handoff-listener"&&action==="ready-listener"){e.stage="listener";return true;}
 if(e.stage==="listener"&&action==="sender"){e.stage="handoff-sender";return true;}
 if(e.stage==="handoff-sender"&&action==="ready-sender"){e.stage="sender";return true;}
 if(e.stage==="listener"&&action==="check"){
  if(!validStudioWork(e.receiver)||!studioReady(e.receiver))return false;
  e.receiver.done=true;e.stage="result";return true;
 }
 if(e.stage==="result"&&action==="retry"){
  e.receiver.done=false;e.stage="handoff-listener";return true;
 }
 return false;
}
function studioExchangeComparison(e){
 if(!STUDIO_EXCHANGES.has(e)||e.stage!=="result")return null;
 const spec=studioSpec(e.kind),target=e.target,receiver=e.receiver;
 const counts=["pizza","parfait","bento"].includes(e.kind),items=[];
 const add=(key,label,expected,actual,match=expected===actual)=>items.push({key,label,expected,actual,match,expectedLine:studioExchangeWorkLine(target,key),actualLine:studioExchangeWorkLine(receiver,key)});
 if(counts){
  for(const item of spec.toppings){
   const expected=target.slots.filter(id=>id===item.id).length,actual=receiver.slots.filter(id=>id===item.id).length;
   if(expected||actual)add(item.id,item.ja,expected,actual);
  }
  if(spec.sauces.length)add("sauce","ソース",pizzaStudioSauce(target.sauce,e.kind).ja,pizzaStudioSauce(receiver.sauce,e.kind).ja,target.sauce===receiver.sauce);
 }else{
  const labels=e.kind==="room"?STUDIO_ROOM_LABELS:e.kind==="dress"?STUDIO_CLOTHES_SLOTS:CHARACTER_SLOTS[e.kind];
  for(let i=0;i<spec.count;i++){
   const expected=pizzaStudioTopping(target.slots[i],e.kind)?.ja??"なし",actual=pizzaStudioTopping(receiver.slots[i],e.kind)?.ja??"なし";
   add("slot-"+i,labels[i],expected,actual,target.slots[i]===receiver.slots[i]);
  }
 }
 return {kind:e.kind,mode:counts?"counts":"slots",equal:items.every(item=>item.match),items};
}

// A29: short sender prompts and result-only English review share the same work data.
function studioExchangeWorkLine(s,key){
 if(!validStudioWork(s)||s.done!==true||typeof key!=="string")return null;
 if(key==="intro")return pizzaStudioSpeech(s)[0];
 if(key==="sauce"){
  const sauce=pizzaStudioSauce(s.sauce,s.kind);
  return sauce?"It has "+sauce.en+".":null;
 }
 if(["pizza","parfait","bento"].includes(s.kind)){
  const item=pizzaStudioTopping(key,s.kind);if(!item)return null;
  const count=s.slots.filter(id=>id===key).length;
  return "It has "+(count===0?"no":STUDIO_NUMBERS[count])+" "+(count===1?item.one:item.many)+".";
 }
 if(!/^slot-[0-8]$/.test(key))return null;
 const index=Number(key.slice(5));if(!s.slots[index])return null;
 // Existing speech omits empty slots; count preceding occupied slots to retain the same grammar.
 return pizzaStudioSpeech(s)[1+s.slots.slice(0,index).filter(Boolean).length]??null;
}
function studioExchangeSpeechCards(s){
 if(!validStudioWork(s)||s.done!==true||!studioReady(s))return [];
 const cards=[{key:"intro",label:"はじめのひとこと",line:studioExchangeWorkLine(s,"intro")}],spec=studioSpec(s.kind);
 const add=(key,label)=>cards.push({key,label,line:studioExchangeWorkLine(s,key)});
 if(["pizza","parfait","bento"].includes(s.kind)){
  if(spec.sauces.length)add("sauce","ソース");
  for(const item of pizzaStudioCounts(s))add(item.id,item.ja);
 }else{
  const labels=s.kind==="room"?STUDIO_ROOM_LABELS:s.kind==="dress"?STUDIO_CLOTHES_SLOTS:CHARACTER_SLOTS[s.kind];
  s.slots.forEach((id,index)=>{if(id)add("slot-"+index,labels[index]);});
 }
 return cards;
}
function studioExchangePrompt(e,index){
 if(!STUDIO_EXCHANGES.has(e)||e.stage!=="sender"||!Number.isInteger(index))return null;
 const cards=studioExchangeSpeechCards(e.target);
 if(index<0||index>=cards.length)return null;
 return {index,total:cards.length,...cards[index],hasPrevious:index>0,hasNext:index+1<cards.length};
}
function studioExchangeReview(e,differencesOnly=false){
 const result=studioExchangeComparison(e);if(!result)return null;
 return differencesOnly===true?result.items.filter(item=>!item.match):result.items;
}
