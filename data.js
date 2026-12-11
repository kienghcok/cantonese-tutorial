/**
 * 粵語（香港話）互動教程數據文件
 * ---------------------------------------------------------
 * 音頻支援整段時間軸格式："audio/1-1.mp3|5.5|9.5" 或 "audio/1-1.mp3|00:00:05.5|00:00:09.5"
 * 任何無內容板塊留空即可，網頁會自動隱藏多餘卡片。
 */

window.TEXTBOOK_DATA = {
  bookTitle: "粵語（香港話）教程",
  bookSubtitle: "互動聽說讀寫網頁版",

  lessons: [
    // ==================== 第 01 課：介紹（已完整填寫） ====================
    {
      id: 1,
      part: "上編",
      title: "介紹",
      pinyinTitle: "Gai³ xiu⁶",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "你貴姓呀？——我姓王。",
        pinyin: "Néi⁵ guei³ xing³ a³? — Ngo⁵ xing³ Wong⁴.",
        mandarin: "您貴姓？——我姓王。"
      },

      // 一、課文與普通話對譯（保留你已調校好的時間軸）
      dialogues: [
        {
          cantonese: "我哋初次見面，認識一下先。",
          pinyin: "Ngo⁵déi⁶ co¹qi³ gin³min⁶, ying⁶xig¹ yed¹ha⁵ xin¹.",
          mandarin: "我們初次見面，先認識一下。",
          audio: "audio/1-1.mp3|5.5|9.5"
        },
        {
          cantonese: "你貴姓呀？",
          pinyin: "Néi⁵ guei³ xing³ a³?",
          mandarin: "您貴姓？",
          audio: "audio/1-1.mp3|10|11.5"
        },
        {
          cantonese: "呢位先生貴姓呀？",
          pinyin: "Ni¹ wei² xin¹sang¹ guei³ xing³ a³?",
          mandarin: "這位先生貴姓？",
          audio: "audio/1-1.mp3|11.5|14.5"
        },
        {
          cantonese: "嗰位小姐係邊個呀？",
          pinyin: "Go² wei² xiu²zé² hei⁶ bin¹go³ a³?",
          mandarin: "那位小姐是誰？",
          audio: "audio/1-1.mp3|15|17"
        },
        {
          cantonese: "佢叫乜嘢名呀？",
          pinyin: "Kêu⁵ giu³ med¹yé⁵ méng² a³?",
          mandarin: "他叫什麼名字？",
          audio: "audio/1-1.mp3|18|20.5"
        },
        {
          cantonese: "我姓王，係三畫王，嗰個「王」。",
          pinyin: "Ngo⁵ xing³ Wong⁴, hei⁶ sam¹ wag⁶ Wong⁴, go² go³ “Wong⁴”.",
          mandarin: "我姓王，是三橫王的「王」。",
          audio: "audio/1-1.mp3|21|25"
        },
        {
          cantonese: "佢姓黃，係黃河嘅「黃」。",
          pinyin: "Kêu⁵ xing³ Wong⁴, hei⁶ Wong⁴ Ho⁴ gé³ “Wong⁴”.",
          mandarin: "他姓黃，是黃河的「黃」。",
          audio: "audio/1-1.mp3|25.5|28"
        },
        {
          cantonese: "我嚟自我介紹一下啦。",
          pinyin: "Ngo⁵ lei⁴ ji⁶ngo⁵ gai³xiu⁶ yed¹ha⁵ la¹.",
          mandarin: "我來自我介紹一下。",
          audio: "audio/1-1.mp3|28.5|31.5"
        },
        {
          cantonese: "等我嚟介紹一下，呢位係吳先生。",
          pinyin: "Deng² ngo⁵ lei⁴ gai³xiu⁶ yed¹ha⁵, ni¹ wei² hei⁶ Ng⁴ xin¹sang¹.",
          mandarin: "我來介紹一下，這位是吳先生。",
          audio: "audio/1-1.mp3|32|36"
        },
        {
          cantonese: "好高興認識你。",
          pinyin: "Hou² gou¹hing³ ying⁶xig¹ néi⁵.",
          mandarin: "認識您很高興。",
          audio: "audio/1-1.mp3|37|38.5"
        }
      ],

      // 二、重點詞彙 & 三、補充語彙
      vocabulary: {
        core: [
          { word: "（我）哋", pinyin: "(ngo⁵)déi⁶", meaning: "（我）們", audio: "audio/1-2.mp3|3|4.5" },
          { word: "呢（位）", pinyin: "ni¹/néi¹(wei²)", meaning: "這（位）", audio: "audio/1-2.mp3|5|7" },
          { word: "嗰（位）", pinyin: "go²(wei²)", meaning: "那（位）", audio: "audio/1-2.mp3|7.5|8.5" },
          { word: "係", pinyin: "hei⁶", meaning: "是", audio: "audio/1-2.mp3|9|10" },
          { word: "邊（個）", pinyin: "bin¹(go³)", meaning: "哪（個）；誰", audio: "audio/1-2.mp3|11|12.5" },
          { word: "乜嘢", pinyin: "med¹yé⁵", meaning: "什麼", audio: "audio/1-2.mp3|13|14.5" },
          { word: "佢", pinyin: "kêu⁵", meaning: "他；她；它", audio: "audio/1-2.mp3|14.5|16" },
          { word: "嘅", pinyin: "gé³", meaning: "的", audio: "audio/1-2.mp3|16.5|18" },
          { word: "嚟", pinyin: "lei⁴", meaning: "來", audio: "audio/1-2.mp3|18.5|19.5" },
          { word: "啦", pinyin: "la¹", meaning: "吧", audio: "audio/1-2.mp3|20|21.5" },
          { word: "好", pinyin: "hou²", meaning: "很", audio: "audio/1-2.mp3|21.5|23" }
        ],
        supplementary: [
          {
            category: "（一）常見姓氏",
            layout: "grid",
            items: [
              { word: "陳", pinyin: "Cen⁴", meaning: "", audio: "audio/1-2.mp3|30|31" },
              { word: "李", pinyin: "Léi⁵", meaning: "", audio: "audio/1-2.mp3|31|32" },
              { word: "張", pinyin: "Zêng¹", meaning: "", audio: "audio/1-2.mp3|32.5|33.5" },
              { word: "黃", pinyin: "Wong⁴", meaning: "", audio: "audio/1-2.mp3|34|35" },
              { word: "何", pinyin: "Ho⁴", meaning: "", audio: "audio/1-2.mp3|35.5|37" },
              { word: "歐", pinyin: "Eo¹", meaning: "", audio: "audio/1-2.mp3|37|38" },
              { word: "周", pinyin: "Zeo¹", meaning: "", audio: "audio/1-2.mp3|38.5|39.5" },
              { word: "胡", pinyin: "Wu⁴", meaning: "", audio: "audio/1-2.mp3|40|41" },
              { word: "馬", pinyin: "Ma⁵", meaning: "", audio: "audio/1-2.mp3|41.5|42.5" },
              { word: "麥", pinyin: "Meg⁶", meaning: "", audio: "audio/1-2.mp3|42.5|44" }
            ]
          },
          {
            category: "（二）常用稱謂／職稱",
            layout: "grid",
            items: [
              { word: "小姐", pinyin: "xiu²zé²", meaning: "", audio: "audio/1-2.mp3|48|49.5" },
              { word: "太太", pinyin: "tai³tai²", meaning: "", audio: "audio/1-2.mp3|50|52" },
              { word: "女士", pinyin: "nêu⁵xi⁶", meaning: "", audio: "audio/1-2.mp3|52|53.5" },
              { word: "經理", pinyin: "ging¹léi²", meaning: "", audio: "audio/1-2.mp3|54|55.6" },
              { word: "秘書", pinyin: "béi³xu¹", meaning: "", audio: "audio/1-2.mp3|56|57.5" },
              { word: "會計", pinyin: "wui⁶gei³", meaning: "", audio: "audio/1-2.mp3|58|59.5" }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）人稱代詞",
          explanation: "單數：我、你（粵語不用「您」）、佢\n複數：我哋、你哋、佢哋\n粵語表示複數的「哋」與普通話「們（mun⁴）」主要區別：",
          bullets: [
            "日常口語用「哋」不用「們」，但演講起首呼語用「們」，如「來賓們」，因「哋」是人稱代詞詞尾，不能接在名詞後。",
            "敍述體中可用「啲（di¹）」表泛指複數（如「啲來賓」），用「來賓佢哋」表特指複數。",
            "「我哋」沒有普通話「我們／咱們」之分。",
            "「人哋」等於普通話「人家」；普通話的「人們」，粵語說「啲人」。"
          ],
          pairs: [
            { cantonese: "人哋係邊個，你識唔識吖（a¹）？", mandarin: "人家是誰，你認識不認識？" },
            { cantonese: "黃河上啲人。", mandarin: "黃河上的人們。" }
          ]
        },
        {
          title: "（二）「先」字句式",
          explanation: "這裏的「先」是表示時間或順序先後的後置狀語副詞，粵語與普通話語序不同。",
          pairs: [
            { cantonese: "我嚟介紹一下先。", mandarin: "我先來介紹一下。" }
          ]
        },
        {
          title: "（三）「名」在粵語中的異讀現象",
          cards: [
            { term: "名 ming⁴", mandarin: "書面／雙音詞", example: "姓名 xing³ming⁴" },
            { term: "名 méng²", mandarin: "口語單用", example: "叫乜嘢名 giu³ med¹yé⁵ méng²" }
          ]
        },
        {
          title: "（四）結構助詞：「嘅」",
          explanation: "相當於普通話的「的」，可表示修飾關係、領屬關係，或在課文中表示舉例。",
          pairs: [
            { cantonese: "初次嘅見面（修飾）", mandarin: "初次的見面" },
            { cantonese: "佢嘅名（領屬）", mandarin: "他的名字" },
            { cantonese: "黃河嘅黃（舉例）", mandarin: "黃河的黃" }
          ]
        },
        {
          title: "（五）副詞：「好」",
          explanation: "表示程度很高，相當於普通話中的「很」、「非常」、「十分」。",
          pairs: [
            { cantonese: "我好好。", mandarin: "我很好。" },
            { cantonese: "啲嘢好貴。", mandarin: "東西很貴。" }
          ]
        }
      ],

// 五（一）語音講解：聲母（音節表、字例、對比均預留 audio；說明與發音練習無音頻）
      phonetics: {
        topic: "聲母",
        fullAudio: "", // 可選：填入整節錄音如 "audio/1-4.mp3"
        chart: [
          { symbol: "b", char: "（爸）", ipa: "[ba]", audio: "audio/1-4.mp3|5|6.5" },
          { symbol: "p", char: "（扒）", ipa: "[pa]", audio: "audio/1-4.mp3|6.5|8" },
          { symbol: "m", char: "媽", ipa: "[ma]", audio: "audio/1-4.mp3|8|10" },
          { symbol: "f", char: "花", ipa: "[fa]", audio: "audio/1-4.mp3|10|12" },
          { symbol: "d", char: "（打）", ipa: "[da]", audio: "audio/1-4.mp3|12|14" },
          { symbol: "t", char: "他", ipa: "[ta]", audio: "audio/1-4.mp3|14|16" },
          { symbol: "n", char: "（拿）", ipa: "[na]", audio: "audio/1-4.mp3|16|18" },
          { symbol: "l", char: "啦", ipa: "[la]", audio: "audio/1-4.mp3|18|20" },
          { symbol: "z (j)", char: "渣", ipa: "[za]", audio: "audio/1-4.mp3|20|22" },
          { symbol: "c (q)", char: "叉", ipa: "[ca]", audio: "audio/1-4.mp3|22|24" },
          { symbol: "s (x)", char: "沙", ipa: "[sa]", audio: "audio/1-4.mp3|24|26" },
          { symbol: "y", char: "（也）", ipa: "[ya]", audio: "audio/1-4.mp3|26|28" },
          { symbol: "g", char: "加", ipa: "[ga]", audio: "audio/1-4.mp3|28|29" },
          { symbol: "k", char: "卡", ipa: "[ka]", audio: "audio/1-4.mp3|29|31" },
          { symbol: "ng", char: "（牙）", ipa: "[nga]", audio: "audio/1-4.mp3|31|33" },
          { symbol: "h", char: "哈", ipa: "[ha]", audio: "audio/1-4.mp3|33|35" },
          { symbol: "gu", char: "瓜", ipa: "[gua]", audio: "audio/1-4.mp3|35|37" },
          { symbol: "ku", char: "誇", ipa: "[kua]", audio: "audio/1-4.mp3|37|39" },
          { symbol: "w", char: "蛙", ipa: "[wa]", audio: "audio/1-4.mp3|39|41" },
          { symbol: "零聲母", char: "丫", ipa: "[a]", audio: "audio/1-4.mp3|41|43" }
        ],
        chartFootnote: "* 例字外加「（ ）」的，聲調非第一聲。",
        note: "粵語的聲母有 19 個（連零聲母 20 個）。大部分發音與普通話大體相同，其中 ng 聲母普通話沒有（連讀「東歐」時，「歐」會有近似 ng 的音）。gu、ku 是圓唇化聲母，u 僅表示圓唇，屬聲母而非介音。j、q、x 是舌葉音，主要與 i、ü 或以 i、ü 開頭的韻母相拼，且 ü 上兩點省寫。",
        examples: [
          {
            label: "(1) b",
            words: [
              { word: "包庇", pinyin: "bao¹béi³", audio: "audio/1-4.mp3|45|47.5" },
              { word: "保鏢", pinyin: "bou²biu¹", audio: "audio/1-4.mp3|47.5|50" }
            ]
          },
          {
            label: "(2) p",
            words: [
              { word: "琵琶", pinyin: "péi⁴pa⁴", audio: "audio/1-4.mp3|50|52" },
              { word: "批評", pinyin: "pei¹ping⁴", audio: "audio/1-4.mp3|52|54" }
            ]
          },
          {
            label: "(3) m",
            words: [
              { word: "文武", pinyin: "men⁴mou⁵", audio: "audio/1-4.mp3|54|56" },
              { word: "美滿", pinyin: "méi⁵mun⁵", audio: "audio/1-4.mp3|56|59" }
            ]
          },
          {
            label: "(4) f",
            words: [
              { word: "分化", pinyin: "fen¹fa³", audio: "audio/1-4.mp3|59|61" },
              { word: "豐富", pinyin: "fung¹fu³", audio: "audio/1-4.mp3|61|63" }
            ]
          },
          {
            label: "(5) d",
            words: [
              { word: "等待", pinyin: "deng²doi⁶", audio: "audio/1-4.mp3|63|66" },
              { word: "打賭", pinyin: "da²dou²", audio: "audio/1-4.mp3|66|68" }
            ]
          },
          {
            label: "(6) t",
            words: [
              { word: "太太", pinyin: "tai³tai²", audio: "audio/1-4.mp3|68|70" },
              { word: "肚痛", pinyin: "tou⁵tung³", audio: "audio/1-4.mp3|70|72" }
            ]
          },
          {
            label: "(7) n",
            words: [
              { word: "男女", pinyin: "nam⁴nêu⁵", audio: "" },
              { word: "鬧你", pinyin: "nao⁶néi⁵", audio: "" }
            ]
          },
          {
            label: "(8) l",
            words: [
              { word: "輪流", pinyin: "lên⁴leo⁴", audio: "" },
              { word: "料理", pinyin: "liu⁶léi⁵", audio: "" }
            ]
          },
          {
            label: "(9) g",
            words: [
              { word: "見解", pinyin: "gin³gai²", audio: "" },
              { word: "機警", pinyin: "gei¹ging²", audio: "" }
            ]
          },
          {
            label: "(10) k",
            words: [
              { word: "求其", pinyin: "keo⁴kéi⁴", audio: "" },
              { word: "強權", pinyin: "kêng⁴kün⁴", audio: "" }
            ]
          },
          {
            label: "(11) ng",
            words: [
              { word: "礙眼", pinyin: "ngoi⁶ngan⁵", audio: "" },
              { word: "捱餓", pinyin: "ngai⁴ngo⁶", audio: "" }
            ]
          },
          {
            label: "(12) h",
            words: [
              { word: "稀客", pinyin: "héi¹hag³", audio: "" },
              { word: "喜好", pinyin: "héi²hou³", audio: "" }
            ]
          },
          {
            label: "(13) j (z)",
            words: [
              { word: "致謝", pinyin: "ji³zé⁶", audio: "" },
              { word: "製造", pinyin: "zei³zou⁶", audio: "" }
            ]
          },
          {
            label: "(14) q (c)",
            words: [
              { word: "從此", pinyin: "cung⁴qi²", audio: "" },
              { word: "親戚", pinyin: "cen¹qig¹", audio: "" }
            ]
          },
          {
            label: "(15) x (s)",
            words: [
              { word: "洗手", pinyin: "sei²seo²", audio: "" },
              { word: "書信", pinyin: "xu¹sên³", audio: "" }
            ]
          },
          {
            label: "(16) y",
            words: [
              { word: "醫院", pinyin: "yi¹yun²", audio: "" },
              { word: "引誘", pinyin: "yen⁵yeo⁵", audio: "" }
            ]
          },
          {
            label: "(17) gu",
            words: [
              { word: "光棍", pinyin: "guong¹guen³", audio: "" },
              { word: "過關", pinyin: "guo³guan¹", audio: "" }
            ]
          },
          {
            label: "(18) ku",
            words: [
              { word: "困（難）", pinyin: "kuen³(nan⁴)", audio: "" },
              { word: "攜（帶）", pinyin: "kuei⁴(dai³)", audio: "" }
            ]
          },
          {
            label: "(19) w",
            words: [
              { word: "會話", pinyin: "wui⁶wa²", audio: "" },
              { word: "維護", pinyin: "wei⁴wu⁶", audio: "" }
            ]
          }
        ],
        contrasts: [
          {
            title: "ng 聲母引導對比",
            pairs: [
              { text: "東 dung¹ — 眼 ngan⁵", audio: "" },
              { text: "東 dung¹ — 銀 ngen⁴", audio: "" },
              { text: "東 dung¹ — 我 ngo⁵", audio: "" },
              { text: "東 dung¹ — 外 ngoi⁶", audio: "" }
            ]
          },
          {
            title: "g — gu 對比",
            pairs: [
              { text: "家 ga¹ — 瓜 gua¹", audio: "" },
              { text: "街 gai¹ — 乖 guai¹", audio: "" },
              { text: "根 gen¹ — 軍 guen¹", audio: "" },
              { text: "緊 gen² — 滾 guen²", audio: "" }
            ]
          },
          {
            title: "k — ku 對比",
            pairs: [
              { text: "卡 ka¹ — 誇 kua¹", audio: "" },
              { text: "溪 kei¹ — 虧 kuei¹", audio: "" },
              { text: "勤 ken⁴ — 裙 kuen⁴", audio: "" }
            ]
          },
          {
            title: "j/q/x — z/c/s 對比",
            pairs: [
              { text: "支 ji¹ — 渣 za¹", audio: "" },
              { text: "千 qin¹ — 餐 can¹", audio: "" },
              { text: "孫 xun¹ — 鬆 sung¹", audio: "" }
            ]
          }
        ],
        drills: {
          lessonWords: [
            { word: "我哋", pinyin: "ngo⁵déi⁶" },
            { word: "吳先生", pinyin: "Ng⁴ xin¹sang¹" },
            { word: "初次", pinyin: "co¹qi³" },
            { word: "你貴姓", pinyin: "néi⁵ guei³ xing³" }
          ],
          extra: [
            {
              text: "我咬牛骨，骨硬，牙軟，咬唔入。",
              pinyin: "Ngo⁵ ngao⁵ ngeo⁴gued¹, gued¹ ngang⁶, nga⁴ yun⁵, ngao⁵ m⁴ yeb⁶."
            },
            {
              text: "烏雞唔同烏龜，水緊（指錢不夠用）唔同水滾。",
              pinyin: "Wu¹gei¹ m⁴ tung⁴ wu¹guei¹, sêu² gen² m⁴ tung⁴ sêu² guen²."
            },
            {
              text: "螞蟻 ／ 鱷魚 ／ 水牛 ／ 天鵝",
              pinyin: "ma⁵ngei⁵ ／ ngog⁶yu⁴ ／ sêu²ngeo⁴ ／ tin¹ngo⁴"
            }
          ]
        }
      },

      // 五（二）語法講解（全部採用響應式卡片組，不使用表格）
      grammar: [
        {
          title: "代詞——「呢」；「嗰」；「邊」",
          subBlocks: [
            {
              subtitle: "1. 充當指示代詞",
              pairs: [
                { cantonese: "呢位小姐。", mandarin: "這位小姐。" },
                { cantonese: "嗰三位先生。", mandarin: "那三位先生。" }
              ]
            },
            {
              subtitle: "2. 充當關係代詞",
              pairs: [
                { cantonese: "初次見面嘅嗰位小姐。", mandarin: "初次見面的那位小姐。" },
                { cantonese: "介紹我認識王先生嘅嗰位吳太太。", mandarin: "介紹我認識王先生的那位吳太太。" }
              ]
            },
            {
              subtitle: "3. 充當疑問代詞",
              pairs: [
                { cantonese: "邊位係黃先生呀？", mandarin: "哪一位是黃先生？" },
                { cantonese: "黃先生係邊度（bin¹dou⁶）人呀？", mandarin: "黃先生是哪裏人？" }
              ]
            },
            {
              subtitle: "4. 充當泛指代詞（一般用在帶「都 dou¹」的否定句式中）",
              pairs: [
                { cantonese: "邊個都唔識佢。", mandarin: "誰也不認識他。" },
                { cantonese: "邊度都唔去。", mandarin: "哪兒都不去。" }
              ]
            }
          ],
          note: "注意：粵語的「呢」、「嗰」不能直接放在繫詞「係」前面，中間須加上量詞。\n這是誰？ → 呢係邊個？（✗） → 呢個係邊個？（✓）\n遇上泛指的情況，就用「啲」表示：那些是什麼？ → 嗰啲係乜嘢？",
          cardsTitle: "留意下列對譯詞語",
          cards: [
            { term: "呢啲", pinyin: "ni¹di¹", mandarin: "這些" },
            { term: "嗰啲", pinyin: "go²di¹", mandarin: "那些" },
            { term: "邊啲", pinyin: "bin¹di¹", mandarin: "哪些" },
            { term: "而家", pinyin: "yi⁴ga¹", mandarin: "這會兒" },
            { term: "嗰陣", pinyin: "go²zen⁶", mandarin: "那會兒" },
            { term: "幾時", pinyin: "géi²xi⁴", mandarin: "哪會兒" }
          ]
        }
      ],

      // 五（三）粵語趣談
      cultureNote: {
        title: "粵語的發展",
        content: "一般認為，粵語的發展經歷了五個時期。\n\n一、雛形期出現於秦漢，中原漢語開始進入嶺南地區。\n二、成長期出現於魏晉南北朝，中原人第一次大規模南遷，拉近了古粵語與中原漢語的差別。\n三、定型期出現於唐宋。隨着中原人第二次大規模南遷，粵語開始成為一種既能對應中古漢語發音（如《廣韻》）而又擁有獨立語言體系的語言。\n四、獨立發展期始於清初。中原漢語急劇地向北方官話的方向發展，而處在南方的粵語則繼續平穩而緩慢地按照自己獨特的規律發展。滿清中末期，粵語首次逆向傳播到中原，這是由於當時的廣州成為唯一能接觸外來的人和物的地區。與此同時，粵人大量移民海外，致使粵語開始向外傳播。\n五、平行發展期出現於上世紀中葉，粵語開始演變為廣州粵語和香港粵語等方言片。"
      },

      // 六、傳意項目介紹（上編無此項，留空即自動隱藏）
      communicative: {
        topic: "",
        items: []
      },

      // 六／七、練習（第 1、2 題為即時批改填字互動）
      exerciseGroups: [
        {
          title: "（一）試根據下列各組粵語注音，填入所屬詞語",
          instruction: "在框內輸入對應的漢字詞語，填完後點擊「檢查答案」。",
          type: "fill-word",
          items: [
            { prompt: "Sa¹tin⁴", answer: "沙田", accept: ["沙田"] },
            { prompt: "ngan⁵ging²", answer: "眼鏡", accept: ["眼鏡", "眼镜"] },
            { prompt: "kei⁴guai³", answer: "奇怪", accept: ["奇怪"] },
            { prompt: "giu¹ngou⁶", answer: "驕傲", accept: ["驕傲", "骄傲"] },
            { prompt: "qin⁴tou⁴", answer: "前途", accept: ["前途"] },
            { prompt: "gua³hou⁶", answer: "掛號", accept: ["掛號", "挂号"] }
          ]
        },
        {
          title: "（二）先正確讀出下列句子，然後把各字的聲母填入框中",
          instruction: "如：都（dou¹），聲母為 d（注意圓唇聲母 gu 與後鼻音 ng）。",
          type: "fill-char",
          sentences: [
            {
              chars: [
                { char: "而", answer: "y", pinyin: "yi⁴" },
                { char: "家", answer: "g", pinyin: "ga¹" },
                { char: "啲", answer: "d", pinyin: "di¹" },
                { char: "細", answer: "s", pinyin: "sei³" },
                { char: "路", answer: "l", pinyin: "lou⁶" },
                { char: "都", answer: "d", pinyin: "dou¹" },
                { char: "未", answer: "m", pinyin: "méi⁶" },
                { char: "捱", answer: "ng", pinyin: "ngai⁴" },
                { char: "過", answer: "gu", pinyin: "guo³" },
                { char: "肚", answer: "t", pinyin: "tou⁵" },
                { char: "餓", answer: "ng", pinyin: "ngo⁶" }
              ]
            }
          ]
        },
        {
          title: "（三）辨音練習",
          instruction: "注意 h 聲母字的發音，不要混同於 s 聲母的字。",
          type: "contrast",
          pairs: ["喜 — 死", "係 — 細", "顯 — 洗", "香 — 箱", "興 — 姓"],
          items: [
            { char: "喜", pinyin: "héi²", words: ["喜事", "歡喜"] },
            { char: "係", pinyin: "hei⁶", words: ["係數", "關係"] },
            { char: "顯", pinyin: "hin²", words: ["顯著", "明顯"] },
            { char: "香", pinyin: "hêng¹", words: ["香港", "檀香"] },
            { char: "興", pinyin: "hing³", words: ["興趣", "高興"] }
          ]
        },
        {
          title: "（四）對譯練習",
          instruction: "試用粵語說出下面的句子，再點擊核對參考說法。",
          type: "reveal",
          items: [
            { question: "我來自己介紹一下。", answer: "我嚟自我介紹一下啦。" },
            { question: "吳先生的名字叫什麼？", answer: "吳先生叫乜嘢名呀？" },
            { question: "人家都認識他是誰。", answer: "人哋都識佢係邊個。" },
            { question: "是那個，不是這個。", answer: "係嗰個，唔係呢個。" }
          ]
        },
        {
          title: "（五）說話練習（互相詢問姓名、籍貫）",
          type: "speaking",
          lines: [
            { role: "甲", text: "我係 ________。請問，你貴姓呀？" },
            { role: "乙", text: "我姓 ________，我嘅名係 ________。" },
            { role: "甲", text: "________ 先生／小姐，你好！" },
            { role: "乙", text: "________ 先生／小姐，你好！" },
            { role: "甲", text: "________ 先生，你係邊度人呀？" },
            { role: "乙", text: "我係 ________ 人。" }
          ]
        }
      ],

      // 七、粵字辨認
      cantoneseChars: [
        { char: "哋", pinyin: "déi⁶", examples: ["我哋", "你哋", "佢哋"] },
        { char: "呢", pinyin: "ni¹", examples: ["呢位", "呢個"] },
        { char: "嗰", pinyin: "go²", examples: ["嗰位", "嗰個"] },
        { char: "佢", pinyin: "kêu⁵", examples: ["佢哋", "佢先"] }
      ],

      // 八、短文朗讀（保留你的音頻路徑）
      reading: {
        title: "短文朗讀",
        fullAudio: "audio/1-5.mp3",
        paragraphs: [
          {
            text: "高小姐介紹一位黃河先生同一位王貴初先生畀我認識。黃河先生就係黃河嗰個黃，王貴初先生嘅王係三畫王嗰個王。原來廣東話（粵語）嘅黃、王係同音，唔知就好容易（yung⁴yi⁶）搞錯（gao²co³）人哋嘅姓喇。",
            audio: ""
          }
        ]
      }
    },

// ==================== 第 02 課：問候（已完整填寫） ====================
    {
      id: 2,
      part: "上編",
      title: "問候",
      pinyinTitle: "Men⁶ heo⁶",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "早晨！——早晨！去邊呀？",
        pinyin: "Zou²sen⁴! — Zou²sen⁴! Hêu³ bin¹ a³?",
        mandarin: "早上好！——早上好！上哪兒去？"
      },

      // 一、課文與普通話對譯（預留 2-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "早晨！",
          pinyin: "Zou²sen⁴!",
          mandarin: "早上好！",
          audio: "audio/2-1.mp3|5.5|7"
        },
        {
          cantonese: "早晨！去邊（度）呀？",
          pinyin: "Zou²sen⁴! Hêu³ bin¹(dou⁶) a³?",
          mandarin: "早上好！上哪兒去？",
          audio: "audio/2-1.mp3|7|10"
        },
        {
          cantonese: "你嚟呢度慣唔慣呀？",
          pinyin: "Néi⁵ lei⁴ ni¹dou⁶ guan³ m⁴ guan³ a³?",
          mandarin: "你到這裏來習慣嗎？",
          audio: "audio/2-1.mp3|10|13"
        },
        {
          cantonese: "初時唔係幾慣，而家好好多。",
          pinyin: "Co¹xi⁴ m⁴ hei⁶ géi² guan³, yi⁴ga¹ hou² hou² do¹.",
          mandarin: "剛開始不太習慣，現在好多了。",
          audio: "audio/2-1.mp3|13|16.5"
        },
        {
          cantonese: "公司忙唔忙呀？",
          pinyin: "Gung¹xi¹ mong⁴ m⁴ mong⁴ a³?",
          mandarin: "公司忙不忙？",
          audio: "audio/2-1.mp3|16.5|19.5"
        },
        {
          cantonese: "呢排我哋忙啲。",
          pinyin: "Ni¹pai² ngo⁵déi⁶ mong⁴ di¹.",
          mandarin: "這一陣子還是相當忙。",
          audio: "audio/2-1.mp3|19.5|21.5"
        },
        {
          cantonese: "越忙越要注意身體喎。",
          pinyin: "Yud⁶ mong⁴ yud⁶ yiu³ ju³yi³ sen¹tei² wo³.",
          mandarin: "越忙越要注意身體呀。",
          audio: "audio/2-1.mp3|21.5|25"
        },
        {
          cantonese: "知嘞。係咧，你太太幾好嗎？",
          pinyin: "Ji¹ lag³. Hei⁶ lé¹, néi⁵ tai³tai² géi² hou² ma³?",
          mandarin: "知道了。對了，你太太挺好的吧？",
          audio: "audio/2-1.mp3|25|29"
        },
        {
          cantonese: "佢肥過以前啲，精神好好。",
          pinyin: "Kêu⁵ féi⁴ guo³ yi⁵qin⁴ di¹, jing¹sen⁴ hou² hou².",
          mandarin: "她比以前胖了點兒，精神不錯。",
          audio: "audio/2-1.mp3|29|33"
        },
        {
          cantonese: "好耐冇見佢喇，幫我問候一聲吖。",
          pinyin: "Hou² noi⁶ mou⁵ gin³ kêu⁵ la³, bong¹ ngo⁵ men⁶heo⁶ yed¹ séng¹ a¹.",
          mandarin: "好久沒見她了，替我問個好。",
          audio: "audio/2-1.mp3|33|377"
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 2-2.mp3、2-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "早晨", pinyin: "zou²sen⁴", meaning: "早上好（問候語和問候應答語）", audio: "" },
          { word: "嚟呢度", pinyin: "lei⁴ ni¹dou⁶", meaning: "來這兒／到這兒來", audio: "" },
          { word: "慣", pinyin: "guan³", meaning: "習慣", audio: "" },
          { word: "唔係幾", pinyin: "m⁴ hei⁶ géi²", meaning: "不太", audio: "" },
          { word: "而家", pinyin: "yi⁴ga¹", meaning: "現在", audio: "" },
          { word: "好好多", pinyin: "hou² hou² do¹", meaning: "好多了；好得多", audio: "" },
          { word: "呀？", pinyin: "a³", meaning: "〔疑問助詞〕", audio: "" },
          { word: "呢排", pinyin: "ni¹pai²/pai⁴", meaning: "這些日子", audio: "" },
          { word: "啲", pinyin: "di¹", meaning: "點兒（表少量）", audio: "" },
          { word: "喎", pinyin: "wo³", meaning: "〔語氣詞〕啊（表敦促或提醒）", audio: "" },
          { word: "嗎", pinyin: "ma³", meaning: "〔疑問助詞〕", audio: "" },
          { word: "知嘞", pinyin: "ji¹ lag³", meaning: "知道了（應答語）", audio: "" },
          { word: "係咧", pinyin: "hei⁶ lé¹", meaning: "對了（話題轉折語）", audio: "" },
          { word: "肥", pinyin: "féi⁴", meaning: "胖（指人）", audio: "" },
          { word: "過", pinyin: "guo³", meaning: "〔比較助詞〕", audio: "" },
          { word: "好耐冇……喇", pinyin: "hou² noi⁶ mou⁵ …… la³", meaning: "好久沒有……了", audio: "" },
          { word: "幫", pinyin: "bong¹", meaning: "〔介詞〕替", audio: "" },
          { word: "問候一聲", pinyin: "men⁶heo⁶ yed¹ séng¹", meaning: "問個好", audio: "" },
          { word: "吖", pinyin: "a¹", meaning: "〔語氣詞〕吧（表建議）", audio: "" }
        ],
        supplementary: [
          {
            category: "補充常用問候句",
            layout: "sentences",
            items: [
              {
                cantonese: "你屋企人幾好嗎？",
                pinyin: "Néi⁵ ug¹kéi²yen⁴ géi² hou² ma³?",
                mandarin: "家裏挺好吧？",
                audio: ""
              },
              {
                cantonese: "見到你好開心。——我都係。",
                pinyin: "Gin³dou² néi⁵ hou² hoi¹sem¹. — Ngo⁵ dou¹ hei⁶.",
                mandarin: "很高興見到你。——我也是。",
                audio: ""
              },
              {
                cantonese: "近排忙啲乜嘢呀？",
                pinyin: "Gen⁶pai² mong⁴ di¹ med¹yé⁵ a³?",
                mandarin: "近來忙些什麼？",
                audio: ""
              },
              {
                cantonese: "你個仔出嚟做嘢未呀？",
                pinyin: "Néi⁵ go³ zei² cêd¹lei⁴ zou⁶yé⁵ méi⁶ a³?",
                mandarin: "你兒子參加工作了嗎？",
                audio: ""
              },
              {
                cantonese: "祝你事業有成。——大家噉話。",
                pinyin: "Zug¹ néi⁵ xi⁶yib⁶ yeo⁵xing⁴. — Dai⁶ga¹ gem² wa⁶.",
                mandarin: "祝你事業有成。——彼此彼此。",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）「早晨」與「早唞（teo²）」",
          explanation: "「早晨」在粵語中是早上的問候語；與之相對的是「早唞」，表示「晚安」。「唞」的意思是「休息」，「早唞」即「早點休息」，是睡覺前或晚上跟人道別的客套話。",
          note: "注意：「早唞」在特定語氣下有時會被用作罵人（意即咒人「早死」），使用時須留意語境。"
        },
        {
          title: "（二）否定詞：「唔係幾」＋形容詞／動詞",
          explanation: "粵語有兩個基本否定詞：「唔」（不，如「唔高興」）和「冇」（沒有，如「冇精神」）。「唔係幾」＋形容詞／動詞表示有所保留，相當於普通話的「不太」。",
          subBlocks: [
            {
              subtitle: "1. 跟形容詞連用",
              pairs: [
                { cantonese: "佢肥唔肥呀？——唔係幾肥。", mandarin: "他胖不胖？——不太胖。" },
                { cantonese: "你忙唔忙呀？——唔係幾忙。", mandarin: "你忙不忙？——不太忙。" },
                { cantonese: "啲嘢貴唔貴呀？——唔係幾貴。", mandarin: "東西貴不貴？——不太貴。" }
              ]
            },
            {
              subtitle: "2. 跟動詞連用",
              pairs: [
                { cantonese: "你識唔識佢呀？——唔係幾識。", mandarin: "你認不認識他？——不太認識。" },
                { cantonese: "佢注唔注意身體呀？——唔係幾注意。", mandarin: "他注不注意身體？——不太注意。" }
              ]
            }
          ]
        },
        {
          title: "（三）「好」；「好好」；「好好多」",
          subBlocks: [
            {
              subtitle: "1. 「好」與普通話相近的用法（與「壞」相對／表同意／表性質／表結果）",
              pairs: [
                { cantonese: "阿陳係好人，佢時常幫我哋。", mandarin: "阿陳是好人，他經常幫我們。" },
                { cantonese: "好，就噉啦（la¹）。", mandarin: "好，就這樣吧。" },
                { cantonese: "生食至好食（xig⁶）。", mandarin: "生吃才好吃。" },
                { cantonese: "單車整好咗嘞。", mandarin: "自行車修好了。" }
              ]
            },
            {
              subtitle: "2. 「好」與普通話不同的用法（助動詞表「應該」／副詞表程度高）",
              pairs: [
                { cantonese: "三點鐘嘞，好走嘞。", mandarin: "三點了，該走了。" },
                { cantonese: "先生好瘦，太太好肥。", mandarin: "丈夫很瘦，妻子很胖。" }
              ]
            },
            {
              subtitle: "3. 「好好」（副詞＋形容詞）與「好好多」（形容詞＋補語，表大有改善）",
              pairs: [
                { cantonese: "佢喺（hei²）香港好好，唔使擔心。", mandarin: "他在香港挺好的，不必擔心。" },
                { cantonese: "前兩日病（béng⁶）咗，而家好咗好多。", mandarin: "前兩天病了，現在好多了。" }
              ]
            }
          ]
        },
        {
          title: "（四）「呢排」；「呢一排」",
          explanation: "「呢排」跟「呢一排」同義，口語常省略「一」字，指最近一段時間。相對早一段時間用「嗰排」或「早（一）排」。注意沒有「邊排」的說法，問時間要用「幾時」。",
          pairs: [
            { cantonese: "呢排忙唔忙呀？", mandarin: "最近忙不忙？" },
            { cantonese: "呢排有乜嘢做呀？", mandarin: "最近有什麼事做？" },
            { cantonese: "嗰排我身體唔係幾好，呢排好番（fan¹）好多喇。", mandarin: "前陣子我身體不太好，最近好轉多了。" }
          ]
        },
        {
          title: "（五）「一啲」的用法",
          explanation: "「一啲」表示「一點」或「一些」，口語常省作「啲」。",
          subBlocks: [
            {
              subtitle: "1. 用在名詞前作泛指數量詞",
              pairs: [
                { cantonese: "食咗（一）啲嘢。", mandarin: "吃了一點東西。" },
                { cantonese: "識咗（一）啲人。", mandarin: "認識了一些人。" },
                { cantonese: "寫咗（一）啲信。", mandarin: "寫了一些信。" }
              ]
            },
            {
              subtitle: "2. 用在形容詞／動詞之後作數量補語",
              pairs: [
                { cantonese: "呢排我哋忙（一）啲。", mandarin: "最近我們（稍微）忙了一點兒。" },
                { cantonese: "呢排啲嘢貴咗（一）啲。", mandarin: "最近東西（稍微）貴了一點兒。" },
                { cantonese: "唔該你快（fai³）（一）啲啦。", mandarin: "請你快點兒。" },
                { cantonese: "以後（yi⁵heo⁶）注意（一）啲喇。", mandarin: "以後（稍微）注意點兒。" }
              ]
            }
          ]
        },
        {
          title: "（六）比較句式：「過」",
          explanation: "粵語與普通話比較句的用詞與語序不同：\n粵語：A ＋ 形容詞 ＋ 過 ＋ B\n普通話：A ＋ 比 ＋ B ＋ 形容詞",
          pairs: [
            { cantonese: "佢瘦過我。", mandarin: "他比我瘦。" },
            { cantonese: "佢而家瘦過以前。", mandarin: "他現在比以前瘦。" },
            { cantonese: "日本（Yed⁶bun²）啲嘢貴過香港（Hêng¹gong²）。", mandarin: "日本的東西比香港的貴。" },
            { cantonese: "佢瘦過你一啲 ／ 唔係幾多 ／ 好多。", mandarin: "他比你瘦一點兒 ／ 沒多多少 ／ 多得多。" },
            { cantonese: "嗰度啲嘢貴過呢度一啲 ／ 唔係幾多 ／ 好多。", mandarin: "那兒的東西比這兒貴一點兒 ／ 沒貴多少 ／ 貴得多。" }
          ]
        },
        {
          title: "（七）介詞：「幫」",
          explanation: "普通話裏的「幫」沒有介詞用法；粵語介詞「幫」主要有兩種情況：",
          subBlocks: [
            {
              subtitle: "1. 與動詞義有聯繫",
              pairs: [
                { cantonese: "唔該你幫我做啲嘢吖！", mandarin: "麻煩你幫（替）我做點事情。" }
              ]
            },
            {
              subtitle: "2. 與動詞義沒有聯繫（表「替」或「跟」）",
              pairs: [
                { cantonese: "我唔得閒（deg¹han⁴），你幫我去吖！", mandarin: "我沒空，你替我去吧！" },
                { cantonese: "我幫你一齊（cei⁴）去。", mandarin: "我跟你一起去。" }
              ]
            }
          ]
        }
      ],

      // 五（一）語音講解：韻母（甲）（音節表、字例、對比均預留 2-4.mp3 時間軸）
      phonetics: {
        topic: "韻母（甲）",
        fullAudio: "",
        chart: [
          { symbol: "a", char: "阿", ipa: "單元音", audio: "" },
          { symbol: "ai", char: "（擺）", ipa: "-i 韻尾", audio: "" },
          { symbol: "ao", char: "（包）", ipa: "-o 韻尾", audio: "" },
          { symbol: "am", char: "（擔）", ipa: "-m 韻尾", audio: "" },
          { symbol: "an", char: "（丹）", ipa: "-n 韻尾", audio: "" },
          { symbol: "ang", char: "（烹）", ipa: "-ng 韻尾", audio: "" },
          { symbol: "ei", char: "（梯）", ipa: "-i 韻尾", audio: "" },
          { symbol: "eo", char: "（偷）", ipa: "-o 韻尾", audio: "" },
          { symbol: "em", char: "（今）", ipa: "-m 韻尾", audio: "" },
          { symbol: "en", char: "（根）", ipa: "-n 韻尾", audio: "" },
          { symbol: "eng", char: "（燈）", ipa: "-ng 韻尾", audio: "" }
        ],
        chartFootnote: "* 例字外加「（ ）」的，只取其韻母。",
        note: "粵語 a、ai、ao、am、an、ang 幾個韻母，與普通話 a、ai、ao、an、ang 發音大致相同；ei、eo、em、en、eng 中的 e 與普通話 e 近似，只是開口度要大些，如「根（gēn）」、「燈（dēng）」在普通話、粵語的發音差不多。am、em 兩個韻母收 -m 韻尾，普通話沒有這類韻母。",
        examples: [
          {
            label: "(1) ai",
            words: [
              { word: "買賣", pinyin: "mai⁵mai⁶", audio: "" },
              { word: "鞋帶", pinyin: "hai⁴dai²", audio: "" }
            ]
          },
          {
            label: "(1) ei",
            words: [
              { word: "抵制", pinyin: "dei²zei³", audio: "" },
              { word: "擠提", pinyin: "zei¹tei⁴", audio: "" }
            ]
          },
          {
            label: "(2) ao",
            words: [
              { word: "貓爪", pinyin: "mao¹zao²", audio: "" },
              { word: "吵鬧", pinyin: "cao²nao⁶", audio: "" }
            ]
          },
          {
            label: "(2) eo",
            words: [
              { word: "逗留", pinyin: "deo⁶leo⁴", audio: "" },
              { word: "手頭", pinyin: "seo²teo⁴", audio: "" }
            ]
          },
          {
            label: "(3) am",
            words: [
              { word: "貪婪", pinyin: "tam¹lam⁴", audio: "" },
              { word: "三站", pinyin: "sam¹zam⁶", audio: "" }
            ]
          },
          {
            label: "(3) em",
            words: [
              { word: "甘心", pinyin: "gem¹sem¹", audio: "" },
              { word: "琴音", pinyin: "kem⁴yem¹", audio: "" }
            ]
          },
          {
            label: "(4) an",
            words: [
              { word: "晚飯", pinyin: "man⁵fan⁶", audio: "" },
              { word: "難產", pinyin: "nan⁴can²", audio: "" }
            ]
          },
          {
            label: "(4) en",
            words: [
              { word: "婚姻", pinyin: "fen¹yen¹", audio: "" },
              { word: "均勻", pinyin: "guen¹wen⁴", audio: "" }
            ]
          },
          {
            label: "(5) ang",
            words: [
              { word: "生硬", pinyin: "sang¹ngang⁶", audio: "" },
              { word: "生猛", pinyin: "sang¹mang⁵", audio: "" }
            ]
          },
          {
            label: "(5) eng",
            words: [
              { word: "贈燈", pinyin: "zeng⁶deng¹", audio: "" },
              { word: "耿耿", pinyin: "geng²geng²", audio: "" }
            ]
          }
        ],
        contrasts: [
          {
            title: "en — ei 對比",
            pairs: [
              { text: "根 gen¹ — 雞 gei¹", audio: "" },
              { text: "敏 men⁵ — 米 mei⁵", audio: "" },
              { text: "吞 ten¹ — 梯 tei¹", audio: "" },
              { text: "溫 wen¹ — 威 wei¹", audio: "" }
            ]
          },
          {
            title: "en — eo 對比",
            pairs: [
              { text: "很 hen² — 口 heo²", audio: "" },
              { text: "墳 fen⁴ — 浮 feo⁴", audio: "" },
              { text: "引 yen⁵ — 友 yeo⁵", audio: "" },
              { text: "親 cen¹ — 秋 ceo¹", audio: "" }
            ]
          },
          {
            title: "en — em 對比",
            pairs: [
              { text: "斤 gen¹ — 金 gem¹", audio: "" },
              { text: "新 sen¹ — 心 sem¹", audio: "" },
              { text: "陳 cen⁴ — 沉 cem⁴", audio: "" },
              { text: "勤 ken⁴ — 琴 kem⁴", audio: "" }
            ]
          },
          {
            title: "ai — ei 對比",
            pairs: [
              { text: "太 tai³ — 替 tei³", audio: "" },
              { text: "街 gai¹ — 雞 gei¹", audio: "" },
              { text: "買 mai⁵ — 米 mei⁵", audio: "" },
              { text: "壞 wai⁶ — 胃 wei⁶", audio: "" }
            ]
          },
          {
            title: "ao — eo 對比",
            pairs: [
              { text: "找 zao² — 走 zeo²", audio: "" },
              { text: "搞 gao² — 狗 geo²", audio: "" },
              { text: "矛 mao⁴ — 謀 meo⁴", audio: "" },
              { text: "稍 sao² — 手 seo²", audio: "" }
            ]
          },
          {
            title: "an — am — em 對比",
            pairs: [
              { text: "奸 gan¹ — 監 gam¹ — 金 gem¹", audio: "" },
              { text: "閒 han⁴ — 鹹 ham⁴ — 含 hem⁴", audio: "" },
              { text: "蘭 lan⁴ — 藍 lam⁴ — 林 lem⁴", audio: "" },
              { text: "殘 can⁴ — 慚 cam⁴ — 尋 cem⁴", audio: "" }
            ]
          }
        ],
        drills: {
          lessonWords: [
            { word: "早晨", pinyin: "zou²sen⁴" },
            { word: "但係", pinyin: "dan⁶hei⁶" },
            { word: "唔係", pinyin: "m⁴hei⁶" },
            { word: "身體", pinyin: "sen¹tei²" },
            { word: "瘦", pinyin: "seo³" },
            { word: "精神", pinyin: "jing¹sen⁴" },
            { word: "問候", pinyin: "men⁶heo⁶" }
          ],
          extra: [
            {
              text: "阿陳擔梯擒高，砍親個頭。",
              pinyin: "A³Cen² dam¹ tei¹ kem⁴ gou¹, hem² cen¹ go³ teo⁴."
            },
            {
              text: "輝仔滿身傷痕走返嚟。",
              pinyin: "Fei¹zei² mun⁵ sen¹ sêng¹hen⁴ zeo² fan¹lei⁴."
            },
            {
              text: "錦繡花園 ／ 啟德 ／ 修頓球場",
              pinyin: "Gem²seo³ Fa¹yun² ／ Kei²deg¹ ／ Seo¹dên⁶ Keo⁴cêng⁴"
            }
          ]
        }
      },

      // 五（二）語彙講解 & 五（三）語法講解（全部以卡片與對比句呈現，無表格）
      grammar: [
        {
          title: "語彙講解：疑問詞與語氣詞",
          explanation: "粵語疑問詞與語氣詞體系十分豐富，語意細膩且使用頻率甚高，需結合具體語境體會積累。",
          cards: [
            {
              term: "呀？",
              pinyin: "a³",
              mandarin: "疑問助詞",
              desc: "用於正反問句，表強調。",
              example: "慣唔慣呀？（習慣不習慣？）"
            },
            {
              term: "嗎？",
              pinyin: "ma³",
              mandarin: "疑問助詞",
              desc: "期待正面答覆。",
              example: "好食嗎？（好吃，是吧？）"
            },
            {
              term: "喎",
              pinyin: "wo³",
              mandarin: "語氣詞",
              desc: "表示敦促或提醒。",
              example: "你快啲喎。（你快點兒，別讓我等那麼久。）"
            },
            {
              term: "吖",
              pinyin: "a¹",
              mandarin: "語氣詞",
              desc: "表示建議。",
              example: "你做完嘢先去吖。（你把活兒幹完才去吧。）"
            }
          ]
        },
        {
          title: "語法講解：疑問句",
          explanation: "疑問句可分「選擇問」和「特指問」。粵語選擇問常用正反問式：「動詞＋『唔』＋動詞」，答語相應為肯定或否定（如「去／唔去」、「識／唔識」）。",
          pairs: [
            { cantonese: "你去唔去呀？", mandarin: "你去不去？" },
            { cantonese: "你識唔識佢呀？", mandarin: "你認不認識他？" }
          ],
          subBlocks: [
            {
              subtitle: "1. 就「人」發問：「邊個」",
              pairs: [
                { cantonese: "邊個嚟咗呀？", mandarin: "誰來了？" },
                { cantonese: "佢係邊個呀？", mandarin: "他是誰？" },
                { cantonese: "你見到邊個呀？", mandarin: "你見到了誰？" }
              ]
            },
            {
              subtitle: "2. 就「物」發問：「乜嘢」",
              pairs: [
                { cantonese: "乜嘢最（zêu³）好食呀？", mandarin: "什麼最好吃？" },
                { cantonese: "你食乜嘢呀？", mandarin: "你吃什麼？" },
                { cantonese: "你叫乜嘢名呀？", mandarin: "你叫什麼名字？" }
              ]
            },
            {
              subtitle: "3. 就「方式」發問：「點樣」",
              pairs: [
                { cantonese: "你點樣嚟㗎？", mandarin: "你怎麼來的？" },
                { cantonese: "你個名點樣寫（sé²）㗎？", mandarin: "你的名字怎樣寫？" }
              ]
            },
            {
              subtitle: "4. 就「處所」發問：「邊度」",
              pairs: [
                { cantonese: "你係邊度人呀？", mandarin: "你是哪裏人？" },
                { cantonese: "佢去咗邊度呀？", mandarin: "他到哪兒去了？" }
              ]
            },
            {
              subtitle: "5. 就「時間」發問：「幾時」",
              pairs: [
                { cantonese: "你幾時嚟呀？", mandarin: "你什麼時候來？" },
                { cantonese: "你幾時見佢呀？", mandarin: "你什麼時候見他？" }
              ]
            }
          ]
        }
      ],

      // 五（四）粵語趣談
      cultureNote: {
        title: "單音節詞、「佢」與「先生／太太」",
        content: "1. 粵語保留古漢語的傳統，單音節詞在口語體的使用頻率較高。如「知——知道」（只用普通話的第一成分）、「慣——習慣」（只用普通話的第二成分）。初學者要注意積累，稍不留意，很難在語流中聽出單音成詞的成分。\n\n2. 粵語的「佢」，不分「他／她」，只能依據上下文認定，如「佢定係佢」（他〔她〕還是她〔他〕？）。由此，「佢哋」可指「他們」或「她們」，甚至「它們」。\n\n3. 粵語的「先生」或「太太」作為一般稱謂時，在姓氏後可省略為「生」或「太」，如「梁先生」可簡稱為「梁生」，「王太太」可簡稱為「王太」。向陌生成年男子搭訕時，可簡稱「阿生」，但不允許叫「阿太」，可以用模糊語「唔該」。"
      },

      // 六、傳意項目介紹（上編無此項）
      communicative: {
        topic: "",
        items: []
      },

      // 六、練習（第 1、2 題為即時批改填字互動）
      exerciseGroups: [
        {
          title: "（一）試根據下列各組粵語注音，正確寫出所屬詞語",
          instruction: "在框內輸入對應詞語，填完後點擊「檢查答案」。",
          type: "fill-word",
          items: [
            { prompt: "mai⁵mai⁶", answer: "買賣", accept: ["買賣", "买卖"] },
            { prompt: "ben¹zeo²", answer: "奔走", accept: ["奔走"] },
            { prompt: "yeo¹seo³", answer: "優秀", accept: ["優秀", "优秀"] },
            { prompt: "Eo¹zeo¹", answer: "歐洲", accept: ["歐洲", "欧洲"] },
            { prompt: "sen¹tei²", answer: "身體", accept: ["身體", "身体"] },
            { prompt: "sei²teo⁴", answer: "洗頭", accept: ["洗頭", "洗头"] }
          ]
        },
        {
          title: "（二）先正確讀出下列句子，然後把指定字的韻母填入框中",
          instruction: "如：晚（man⁵），韻母為 an。",
          type: "fill-char",
          sentences: [
            {
              label: "（1）你「問」賣「橙」嗰個小「販」啦。",
              chars: [
                { char: "問", answer: "en", pinyin: "men⁶" },
                { char: "橙", answer: "ang", pinyin: "cang²" },
                { char: "販", answer: "an", pinyin: "fan²" }
              ]
            },
            {
              label: "（2）「投」資移民最「近」大量「增」加。",
              chars: [
                { char: "投", answer: "eo", pinyin: "teo⁴" },
                { char: "近", answer: "en", pinyin: "gen⁶" },
                { char: "增", answer: "eng", pinyin: "zeng¹" }
              ]
            }
          ]
        },
        {
          title: "（三）辨音練習",
          instruction: "注意 eo 韻母字的發音，不要混同於 ou 韻母的字。",
          type: "contrast",
          pairs: ["喉 — 豪", "候 — 浩", "救 — 告", "酒 — 早", "瘦 — 掃"],
          items: [
            { char: "喉", pinyin: "heo⁴", words: ["水喉", "喉嚨"] },
            { char: "候", pinyin: "heo⁶", words: ["時候", "等候"] },
            { char: "救", pinyin: "geo³", words: ["救命", "救傷車"] },
            { char: "酒", pinyin: "zeo²", words: ["飲酒", "酒店"] },
            { char: "瘦", pinyin: "seo³", words: ["肥瘦", "瘦肉"] }
          ]
        },
        {
          title: "（四）實況問答練習",
          instruction: "試用粵語口頭回答下列各題。",
          type: "reveal",
          items: [
            { question: "最近忙唔忙呀（a³）？" },
            { question: "最近身體好唔好呀？" },
            { question: "邊個嚟咗呀？" },
            { question: "邊個去咗灣仔呀？" },
            { question: "邊個姓吳呀？" },
            { question: "佢係邊個呀？" },
            { question: "佢介紹邊個你識呀？" },
            { question: "乜嘢最好食呀？" },
            { question: "你食乜嘢呀？" },
            { question: "佢姓乜嘢呀？" },
            { question: "佢識講（gong²）乜嘢話（wa²）呀？" },
            { question: "你點樣嚟㗎（ga³）？" },
            { question: "你個名點樣寫呀？" },
            { question: "你係邊度人呀？" },
            { question: "你去咗邊度呀？" },
            { question: "你喺邊度見到佢呀？" },
            { question: "你幾時嚟呀？" },
            { question: "你幾時見佢呀？" },
            { question: "你幾時識佢㗎？" },
            { question: "你幾時喺佢公司（gung¹xi¹）做嘢㗎？" }
          ]
        }
      ],

      // 七、粵字辨認
      cantoneseChars: [
        { char: "冇", pinyin: "mou⁵", examples: ["有冇", "冇人"] },
        { char: "嘅", pinyin: "gé³", examples: ["我嘅", "你嘅", "邊個嘅"] },
        { char: "嚟", pinyin: "lei⁴", examples: ["嚟唔嚟", "我嚟先"] }
      ],

      // 八、短文朗讀（預留 2-5.mp3）
      reading: {
        title: "短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "我好耐冇見王生喇。識得佢嘅吳生話我知，王生好忙，精神唔錯，但身體唔好，仲越嚟越瘦。王太好緊張，成日要佢先生注意休息。我同吳生講，下次見到王生，幫我問候佢一聲。",
            audio: ""
          }
        ]
      }
    },
    
    // ==================== 第 03 課：打電話（已完整填寫） ====================
    {
      id: 3,
      part: "上編",
      title: "打電話",
      pinyinTitle: "Da² din⁶ wa²",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "唔該你搵張先生聽電話。——佢啱啱行開咗。",
        pinyin: "M⁴goi¹ néi⁵ wen² Zêng¹ xin¹sang¹ téng¹ din⁶wa². — Kêu⁵ ngam¹ngam¹ hang⁴hoi¹zo².",
        mandarin: "勞駕請找張先生聽電話。——他剛出去了。"
      },

      // 一、課文與普通話對譯（預留 3-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "喂，呢度係唔係 27074250 呀？",
          pinyin: "Wei², ni¹dou⁶ hei⁶ m⁴ hei⁶ yi⁶-ced¹-ling⁴-ced¹-séi³-yi⁶-ng⁵-ling⁴ a³?",
          mandarin: "喂，這裏是不是 27074250？",
          audio: "audio/3-1.mp3|5.5|10.5"
        },
        {
          cantonese: "唔該你搵張先生聽電話。",
          pinyin: "M⁴goi¹ néi⁵ wen² Zêng¹ xin¹sang¹ téng¹ din⁶wa².",
          mandarin: "勞駕請找張先生聽電話。",
          audio: "audio/3-1.mp3|10.5|14.5"
        },
        {
          cantonese: "佢啱啱行開咗。",
          pinyin: "Kêu⁵ ngam¹ngam¹ hang⁴hoi¹zo².",
          mandarin: "他剛出去了。",
          audio: "audio/3-1.mp3|14.5|17.5"
        },
        {
          cantonese: "等一陣你再打嚟啦。",
          pinyin: "Deng² yed¹zen⁶ néi⁵ zoi³ da²lei⁴ la¹.",
          mandarin: "待一會兒你再打來吧。",
          audio: "audio/3-1.mp3|17.5|20.5"
        },
        {
          cantonese: "一係你留低個口信畀佢吖。",
          pinyin: "Yed¹hei⁶ néi⁵ leo⁴dei¹ go³ heo²sên³ béi² kêu⁵ a¹.",
          mandarin: "要麼，你留個口信給他吧。",
          audio: "audio/3-1.mp3|20.5|24"
        },
        {
          cantonese: "你嘅電話係幾多號呀？",
          pinyin: "Néi⁵ gé³ din⁶wa² hei⁶ géi²do¹ hou⁶ a³?",
          mandarin: "你的電話是幾號？",
          audio: "audio/3-1.mp3|24|28"
        },
        {
          cantonese: "等佢返嚟，我叫佢畀電話你啦。",
          pinyin: "Deng² kêu⁵ fan¹lei⁴, ngo⁵ giu³ kêu⁵ béi² din⁶wa² néi⁵ la¹.",
          mandarin: "等他回來，我叫他給你回電話。",
          audio: "audio/3-1.mp3|28|32"
        },
        {
          cantonese: "對唔住，我哋呢度冇姓張嘅噃。",
          pinyin: "Dêu³m⁴ju⁶, ngo⁵déi⁶ ni¹dou⁶ mou⁵ xing³ Zêng¹ gé³ bo³.",
          mandarin: "對不起，我們這裏沒有姓張的。",
          audio: "audio/3-1.mp3|32|37"
        },
        {
          cantonese: "你打錯電話喇。",
          pinyin: "Néi⁵ da²co³ din⁶wa² la³.",
          mandarin: "你撥錯號了。",
          audio: "audio/3-1.mp3|37|40"
        },
        {
          cantonese: "唔好意思，打攪晒。",
          pinyin: "M⁴ hou² yi³xi³, da²gao²sai³.",
          mandarin: "真抱歉，打擾了。",
          audio: "audio/3-1.mp3|40|43"
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 3-2.mp3、3-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "搵", pinyin: "wen²", meaning: "找", audio: "" },
          { word: "啱啱", pinyin: "ngam¹ngam¹", meaning: "剛", audio: "" },
          { word: "行開咗", pinyin: "hang⁴hoi¹zo²", meaning: "出去了", audio: "" },
          { word: "等一陣", pinyin: "deng² yed¹zen⁶", meaning: "待一會兒", audio: "" },
          { word: "一係", pinyin: "yed¹hei⁶", meaning: "要麼", audio: "" },
          { word: "留低", pinyin: "leo⁴dei¹", meaning: "留下", audio: "" },
          { word: "畀／俾", pinyin: "béi²", meaning: "給", audio: "" },
          { word: "幾多", pinyin: "géi²do¹", meaning: "多少", audio: "" },
          { word: "返嚟", pinyin: "fan¹lei⁴", meaning: "回來", audio: "" },
          { word: "對唔住", pinyin: "dêu³m⁴ju⁶", meaning: "對不起", audio: "" },
          { word: "唔好意思", pinyin: "m⁴ hou² yi³xi³", meaning: "真抱歉；不好意思", audio: "" },
          { word: "打攪晒", pinyin: "da²gao²sai³", meaning: "打擾了", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：數目字",
            layout: "grid",
            items: [
              { word: "零", pinyin: "ling⁴", meaning: "0", audio: "" },
              { word: "一", pinyin: "yed¹", meaning: "1", audio: "" },
              { word: "二", pinyin: "yi⁶", meaning: "2", audio: "" },
              { word: "三", pinyin: "sam¹", meaning: "3", audio: "" },
              { word: "四", pinyin: "séi³", meaning: "4", audio: "" },
              { word: "五", pinyin: "ng⁵", meaning: "5", audio: "" },
              { word: "六", pinyin: "lug⁶", meaning: "6", audio: "" },
              { word: "七", pinyin: "ced¹", meaning: "7", audio: "" },
              { word: "八", pinyin: "bad³", meaning: "8", audio: "" },
              { word: "九", pinyin: "geo²", meaning: "9", audio: "" },
              { word: "十", pinyin: "seb⁶", meaning: "10", audio: "" }
            ]
          },
          {
            category: "（二）句子",
            layout: "sentences",
            items: [
              {
                cantonese: "佢唔喺度，你打佢手機啦。",
                pinyin: "Kêu⁵ m⁴ hei²dou⁶, néi⁵ da² kêu⁵ seo²gei¹ la¹.",
                mandarin: "他不在，你打他的手機吧。",
                audio: ""
              },
              {
                cantonese: "你有冇佢嘅手機冧巴呀？",
                pinyin: "Néi⁵ yeo⁵ mou⁵ kêu⁵ gé³ seo²gei¹ lem¹ba² a³?",
                mandarin: "你有他的手機號碼嗎？",
                audio: ""
              },
              {
                cantonese: "97 孖 5 83 孖 4。",
                pinyin: "Geo² ced¹ ma¹ ng⁵ bad³ sam¹ ma¹ séi³.",
                mandarin: "9755 8344。",
                audio: ""
              },
              {
                cantonese: "弊，我手機就嚟冇電。",
                pinyin: "Bei⁶, ngo⁵ seo²gei¹ zeo⁶lei⁴ mou⁵ din⁶.",
                mandarin: "糟了，我手機快沒電了。",
                audio: ""
              },
              {
                cantonese: "左近 7-11 有電話打。",
                pinyin: "Zo²gen² ced¹-seb⁶yed¹ yeo⁵ din⁶wa² da².",
                mandarin: "附近 7-11 便利店有電話可以打。",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）「搵」和「找」",
          explanation: "普通話裏的動詞「找」有兩個意思：表「尋找」時，粵語對應「搵」；表「退還超過應收的部分」（找錢）時，粵語也說「找錢（zao²qin²）」。注意粵語的「搵錢」指「掙錢」，不能說成「找錢」。",
          pairs: [
            { cantonese: "搵人", mandarin: "找人" },
            { cantonese: "搵工", mandarin: "找事（找工作）" },
            { cantonese: "搵嘢食", mandarin: "找東西吃" },
            { cantonese: "搵電話號碼", mandarin: "找電話號碼" }
          ]
        },
        {
          title: "（二）「行開咗」不等於「走開了」",
          explanation: "「行開咗」是回答尋人詢問的委婉說法，表示被尋者暫時離開了答話人所在的處所，一般暗示不會離開太久，不能直譯為普通話的「走開了」。",
          pairs: [
            { cantonese: "佢行開咗，你早啲嚟就好嘞（lag³）！", mandarin: "他不在呀，你早點兒來就好了！" },
            { cantonese: "佢行開咗，你等等佢好嗎？", mandarin: "他出去了，你等一等他好嗎？" }
          ]
        },
        {
          title: "（三）「一係」",
          explanation: "表示選擇的關聯詞，基本格式為「一係甲，一係乙」（或者甲，或者乙）。因應語境，不一定成對出現，但選擇意念不變。",
          pairs: [
            { cantonese: "一係你去，一係我去。", mandarin: "要麼你去，要麼我去。" },
            { cantonese: "你去啦，一係我去嘞。", mandarin: "你去吧，要不然我去。" },
            { cantonese: "你好忙呀（a⁴），噉，一係我去嘞！", mandarin: "你很忙是吧，那，要麼我去吧！" }
          ]
        },
        {
          title: "（四）「留低」",
          explanation: "「低」字在普通話裏不能充當動詞補語，而在粵語裏可以，相當於普通話的「下／下來」。",
          pairs: [
            { cantonese: "寫低 ／ 記低", mandarin: "寫下 ／ 記下" },
            { cantonese: "留低 ／ 講低", mandarin: "留下 ／ 留言" },
            { cantonese: "錄低", mandarin: "錄下來" }
          ]
        },
        {
          title: "（五）「畀」的動詞用法和介詞用法",
          explanation: "粵語「畀」字大致與普通話的「給」相似，既有動詞用法，也有介詞用法。",
          subBlocks: [
            {
              subtitle: "1. 動詞用法（最常見於雙賓語句）",
              pairs: [
                { cantonese: "佢唔肯（heng²）畀電話號碼我。", mandarin: "他不肯給我電話號碼。" },
                { cantonese: "點解（dim²gai²）畀佢，唔畀我呀？", mandarin: "為什麼給他不給我？" }
              ]
            },
            {
              subtitle: "2. 介詞用法（引出動作受惠者，不可置於動詞之前）",
              pairs: [
                { cantonese: "王先生打咗個電話畀我。", mandarin: "王先生給我打了個電話。" },
                { cantonese: "李小姐寫低個地址（déi⁶ji²）畀我。", mandarin: "李小姐寫下了地址給我。" }
              ]
            }
          ]
        },
        {
          title: "（六）「幾」",
          explanation: "用在單音節形容詞前構成疑問詞，表示詢問程度或數量。",
          cards: [
            { term: "（有）幾貴？", mandarin: "（有）多貴？" },
            { term: "（有）幾忙？", mandarin: "（有）多忙？" },
            { term: "（有）幾好？", mandarin: "（有）多好？" },
            { term: "（有）幾肥？", mandarin: "（有）多胖（指人）？" },
            { term: "（有）幾耐？", mandarin: "（有）多久？" },
            { term: "（有）幾多？", mandarin: "（有）多少？" }
          ],
          pairs: [
            { cantonese: "你等咗幾耐呀？", mandarin: "你等了多久？" },
            { cantonese: "你要幾多錢呀？", mandarin: "你要多少錢？" },
            { cantonese: "嚟咗幾多個人呀？", mandarin: "來了多少人？" }
          ]
        },
        {
          title: "（七）「姓張嘅」",
          explanation: "粵語中的「嘅」字短語代替名詞，與普通話帶「的」的短語用法相同。",
          pairs: [
            { cantonese: "佢係姓王嘅。", mandarin: "他是姓王的。" },
            { cantonese: "啱啱搵你嘅係邊個呀？", mandarin: "剛才找你的是誰？" },
            { cantonese: "我哋有兩個姓李嘅，你搵邊一個呀？", mandarin: "我們有兩個姓李的，你找哪一個？" }
          ]
        }
      ],

      // 五（一）語音講解：聲調（音節表、字例、對比均預留 3-4.mp3 時間軸）
      phonetics: {
        topic: "聲調",
        fullAudio: "",
        chart: [
          { symbol: "1 陰平", char: "分", ipa: "53 / 55", audio: "" },
          { symbol: "2 陰上", char: "粉", ipa: "35", audio: "" },
          { symbol: "3 陰去", char: "訓", ipa: "33", audio: "" },
          { symbol: "4 陽平", char: "墳", ipa: "21 / 11", audio: "" },
          { symbol: "5 陽上", char: "憤", ipa: "13", audio: "" },
          { symbol: "6 陽去", char: "份", ipa: "22", audio: "" },
          { symbol: "1 陰入", char: "忽", ipa: "5（高短）", audio: "" },
          { symbol: "3 中入", char: "發", ipa: "3（中短）", audio: "" },
          { symbol: "6 陽入", char: "佛", ipa: "2（低短）", audio: "" }
        ],
        chartFootnote: "* 凡韻尾為 -b、-d、-g 的叫「入聲」，三個入聲調值分別與陰平、陰去、陽去相當，故就調值而言實際只有六類。",
        note: "粵語陰平調有高平（55）與高降（53）兩值：高平與普通話陰平一樣（粵「分數」55 ≈ 普「分」55），高降近似普通話去聲（粵「分類」53 ≈ 普「份」51）。粵語陰上與普通話陽平相同（粵「粉」35 ≈ 普「墳」35）；粵語陽平近似普通話半上聲（粵「墳」21 ≈ 普「粉」214）。陰去（33）、陽上（13）、陽去（22）在普通話沒有相近調值；入聲詳見第四課。",
        examples: [
          {
            label: "(1) 陰平（第一聲）",
            words: [
              { word: "先生", pinyin: "xin¹sang¹", audio: "" },
              { word: "返工", pinyin: "fan¹gung¹", audio: "" },
              { word: "開開心心", pinyin: "hoi¹hoi¹-sem¹sem¹", audio: "" },
              { word: "輕輕鬆鬆", pinyin: "hing¹hing¹-sung¹sung¹", audio: "" }
            ]
          },
          {
            label: "(2) 陰上（第二聲）",
            words: [
              { word: "小姐", pinyin: "xiu²zé²", audio: "" },
              { word: "點解", pinyin: "dim²gai²", audio: "" },
              { word: "好好睇睇", pinyin: "hou²hou²-tei²tei²", audio: "" },
              { word: "搵錢使錢", pinyin: "wen²qin² sei²qin²", audio: "" }
            ]
          },
          {
            label: "(3) 陰去（第三聲）",
            words: [
              { word: "聖誕", pinyin: "xing³dan³", audio: "" },
              { word: "放假", pinyin: "fong³ga³", audio: "" },
              { word: "快快趣趣", pinyin: "fai³fai³-cêu³cêu³", audio: "" },
              { word: "富富貴貴", pinyin: "fu³fu³-guei³guei³", audio: "" }
            ]
          },
          {
            label: "(4) 陽平（第四聲）",
            words: [
              { word: "平時", pinyin: "ping⁴xi⁴", audio: "" },
              { word: "唔同", pinyin: "m⁴tung⁴", audio: "" },
              { word: "麻麻煩煩", pinyin: "ma⁴ma⁴-fan⁴fan⁴", audio: "" },
              { word: "吟吟噚噚", pinyin: "ngem⁴ngem⁴-cem⁴cem⁴", audio: "" }
            ]
          },
          {
            label: "(5) 陽上（第五聲）",
            words: [
              { word: "永遠", pinyin: "wing⁵yun⁵", audio: "" },
              { word: "老友", pinyin: "lou⁵yeo⁵", audio: "" },
              { word: "有理無理", pinyin: "yeo⁵léi⁵ mou⁵léi⁵", audio: "" },
              { word: "你你我我", pinyin: "néi⁵néi⁵ ngo⁵ngo⁵", audio: "" }
            ]
          },
          {
            label: "(6) 陽去（第六聲）",
            words: [
              { word: "是是但但", pinyin: "xi⁶xi⁶-dan⁶dan⁶", audio: "" },
              { word: "大大話話", pinyin: "dai⁶dai⁶-wa⁶wa⁶", audio: "" },
              { word: "上上下下", pinyin: "sêng⁶sêng⁶-ha⁶ha⁶", audio: "" },
              { word: "論論盡盡", pinyin: "lên⁶lên⁶-zên⁶zên⁶", audio: "" }
            ]
          }
        ],
        contrasts: [
          {
            title: "六聲調對比（1 — 2 — 3 — 4 — 5 — 6）",
            pairs: [
              { text: "夫 fu¹ — 苦 fu² — 富 fu³ — 扶 fu⁴ — 婦 fu⁵ — 負 fu⁶", audio: "" },
              { text: "淵 yun¹ — 阮 yun² — 怨 yun³ — 元 yun⁴ — 遠 yun⁵ — 願 yun⁶", audio: "" },
              { text: "三 sam¹ — 九 geo² — 四 séi³ — 零 ling⁴ — 五 ng⁵ — 二 yi⁶", audio: "" },
              { text: "瓜 gua¹ — 果 guo² — 菜 coi³ — 禾 wo⁴ — 米 mei⁵ — 稻 dou⁶", audio: "" },
              { text: "雞 gei¹ — 狗 geo² — 兔 tou³ — 牛 ngeo⁴ — 馬 ma⁵ — 象 zêng⁶", audio: "" }
            ]
          }
        ],
        drills: {
          lessonWords: [
            { word: "唔該", pinyin: "m⁴goi¹" },
            { word: "我你佢", pinyin: "ngo⁵ néi⁵ kêu⁵" },
            { word: "對唔住", pinyin: "dêu³m⁴ju⁶" },
            { word: "口信", pinyin: "heo²sên³" }
          ],
          extra: [
            {
              text: "你我兩個，夠晒老友。",
              pinyin: "Néi⁵ ngo⁵ lêng⁵ go³, geo³sai³ lou⁵yeo⁵."
            },
            {
              text: "入試場考完歷史，再去街市買包豆豉。",
              pinyin: "Yeb⁶ xi³cêng⁴ hao²yun⁴ lig⁶xi², zoi³ hêu³ gai¹xi⁵ mai⁵ bao¹ deo⁶xi⁶."
            },
            {
              text: "香港、九龍、新界、大嶼山。",
              pinyin: "Hêng¹gong², Geo²lung⁴, Sen¹gai³, Dai⁶yu⁴ San¹."
            }
          ]
        }
      },

      // 五（二）語法講解：雙賓語句
      grammar: [
        {
          title: "雙賓語句",
          explanation: "表示給予意義的動詞常帶雙賓語：一個是「事物賓語」（所給的事物），另一個是「人稱賓語」（接受者）。普通話以「給」為中心時，接受者在先、事物在後（如「給我一本書」）；而粵語以「畀」為中心時，這個先後順序通常是倒過來的（事物在先、接受者在後）。",
          cards: [
            {
              term: "粵語：畀 ＋ 事物 ＋ 人",
              mandarin: "普通話：給 ＋ 人 ＋ 事物",
              example: "畀啲錢我。 → 給我點錢。"
            }
          ],
          pairs: [
            { cantonese: "我啱啱畀電話佢。", mandarin: "我剛剛給他電話。" },
            { cantonese: "畀啲錢我。", mandarin: "給我點錢。" },
            { cantonese: "畀佢嘅咭片我。", mandarin: "把他的名片給我。" }
          ]
        }
      ],

      // 五（三）粵語趣談
      cultureNote: {
        title: "「冧巴」與「孖」",
        content: "1. 冧巴（lem¹ba²）：香港話中有大量音譯的英借詞，已完全進入社會語言。「冧巴」源自英語的 number（號碼），例如：「『八』呢個冧巴我鍾意」（「八」這個號碼我喜歡）。注意廣州話的用法略有不同，說成「『八』呢個冧」，不用「巴」。\n\n2. 孖（ma¹）：香港人什麼都講求快，連相同的雙位數字都習慣用「孖」來表示，如 11 會說成「孖 1」，22 會說成「孖 2」，如此類推。大家的耳朵要儘快習慣。"
      },

      // 六、傳意項目介紹（上編無此項）
      communicative: {
        topic: "",
        items: []
      },

      // 六、練習（第 1、2 題為即時批改填字互動）
      exerciseGroups: [
        {
          title: "（一）試根據下列各組粵語注音，正確指出所屬詞語",
          instruction: "注意三組近音詞的聲調區別，填完後點擊「檢查答案」。",
          type: "fill-word",
          items: [
            { prompt: "léi⁵yeo⁴", answer: "理由", accept: ["理由"] },
            { prompt: "yeo¹seo³", answer: "優秀", accept: ["優秀", "优秀"] },
            { prompt: "yi³ji³", answer: "意志", accept: ["意志"] },
            { prompt: "léi⁶yeo⁵", answer: "利誘", accept: ["利誘", "利诱"] },
            { prompt: "yeo⁶seo²", answer: "右手", accept: ["右手"] },
            { prompt: "yi¹ji⁶", answer: "醫治", accept: ["醫治", "医治"] }
          ]
        },
        {
          title: "（二）先正確讀出下列詞句，然後把各字的聲調值（1—6）填入框中",
          instruction: "如：放（fong³），聲調值為 3。注意「話」在方言名稱末尾讀高升變調 2。",
          type: "fill-char",
          sentences: [
            {
              label: "（1）我住喺紅磡。",
              chars: [
                { char: "我", answer: "5", pinyin: "ngo⁵" },
                { char: "住", answer: "6", pinyin: "ju⁶" },
                { char: "喺", answer: "2", pinyin: "hei²" },
                { char: "紅", answer: "4", pinyin: "hung⁴" },
                { char: "磡", answer: "3", pinyin: "hem³" }
              ]
            },
            {
              label: "（2）普通話、廣州話、香港話",
              chars: [
                { char: "普", answer: "2", pinyin: "pou²" },
                { char: "通", answer: "1", pinyin: "tung¹" },
                { char: "話", answer: "2", pinyin: "wa²" },
                { char: "廣", answer: "2", pinyin: "guong²" },
                { char: "州", answer: "1", pinyin: "zeo¹" },
                { char: "話", answer: "2", pinyin: "wa²" },
                { char: "香", answer: "1", pinyin: "hêng¹" },
                { char: "港", answer: "2", pinyin: "gong²" },
                { char: "話", answer: "2", pinyin: "wa²" }
              ]
            }
          ]
        },
        {
          title: "（三）辨音練習",
          instruction: "注意下列各組字不同的聲調。",
          type: "contrast",
          pairs: ["市⁵ — 是⁶", "境² — 敬³", "導⁶ — 倒²", "雌¹ — 慈⁴"],
          items: [
            { char: "市", pinyin: "xi⁵", words: ["街市", "城市"] },
            { char: "境", pinyin: "ging²", words: ["環境", "出境"] },
            { char: "導", pinyin: "dou⁶", words: ["導遊", "報導"] },
            { char: "雌", pinyin: "qi¹", words: ["雌雄", "雌性"] }
          ]
        },
        {
          title: "（四）對譯練習",
          instruction: "用粵語說出下面的句子，再點擊核對參考說法。",
          type: "reveal",
          items: [
            { question: "王先生是不是在你們那裏？", answer: "王先生係唔係喺你哋嗰度呀？" },
            { question: "他剛剛給我打了個電話。", answer: "佢啱啱打咗個電話畀我。" },
            { question: "從這裏到灣仔要多長時間？", answer: "由呢度去灣仔要幾耐呀？" },
            { question: "這封信是給誰的。", answer: "呢封信係畀邊個嘅？" },
            { question: "不是他的，是張先生的。", answer: "唔係佢嘅，係張先生嘅。" }
          ]
        },
        {
          title: "（五）實況問答練習",
          instruction: "試用粵語口頭回答下列各題。",
          type: "reveal",
          items: [
            { question: "呢度係邊度呀？" },
            { question: "佢喺唔喺嗰度呀？" },
            { question: "你哋嗰度有幾多個人呀？" },
            { question: "你哋嗰度忙唔忙呀？" },
            { question: "佢哋嗰度嘅電話係幾多號呀？" },
            { question: "請問你係唔係李先生呀？" },
            { question: "你哋係唔係喺灣仔做嘢呀？" },
            { question: "張小姐係唔係你嘅朋友呀？" },
            { question: "係唔係佢介紹吳小姐嚟你哋公司做嘢呀？" },
            { question: "打電話要等幾耐呀？" },
            { question: "佢哋兩個識咗幾耐呀？" },
            { question: "張先生幾多歲呀？" },
            { question: "呢度嘅電話係幾多號呀？" },
            { question: "啲嘢買咗幾多錢呀？" },
            { question: "打電話畀邊個呀？" },
            { question: "呢本書畀邊個呀？（畀______，唔係畀______。）" },
            { question: "呢本係邊個嘅書呀？（係______。）" },
            { question: "呢個係唔係佢嘅電話號碼呀？（唔係，係______。）" },
            { question: "呢封信係邊個㗎？" },
            { question: "啱啱搵你嘅係邊個呀？" }
          ]
        }
      ],

      // 七、粵字辨認
      cantoneseChars: [
        { char: "搵", pinyin: "wen²", examples: ["搵邊個？（找誰？）", "搵乜嘢？（找什麼？）", "搵到（找到）", "搵唔到（找不到）"] },
        { char: "啱", pinyin: "ngam¹", examples: ["啱（對）", "唔啱（不對）", "啱唔啱？（對不對？）", "啱啱（剛剛）"] }
      ],

      // 八、短文朗讀（預留 3-5.mp3）
      reading: {
        title: "短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "呢度係唔係九龍（Geo²lung⁴）27984250 呀？係。我哋呢度有兩位姓李嘅，你要搵邊一位？哦，李晨先生呀（a⁴）？請你等一等，我叫佢嘅秘書（béi³xu¹）嚟聽你嘅電話。我係吳小姐，李晨先生啱啱行開咗。佢三點鐘（zung¹）返嚟，到時你再打嚟啦。好嘅，等我記低你嘅口信，請講啦。",
            audio: ""
          }
        ]
      }
    },

    // ==================== 第 04 課：約會（已完整填寫） ====================
    {
      id: 4,
      part: "上編",
      title: "約會",
      pinyinTitle: "Yêg³ wui⁶",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "呢個禮拜日得唔得閒呀？",
        pinyin: "Ni¹ go³ lei⁵bai³yed⁶ deg¹ m⁴ deg¹han⁴ a³?",
        mandarin: "這個星期天有空兒嗎？"
      },

      // 一、課文與普通話對譯（預留 4-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "呢個禮拜日得唔得閒呀？",
          pinyin: "Ni¹ go³ lei⁵bai³yed⁶ deg¹ m⁴ deg¹han⁴ a³?",
          mandarin: "這個星期天有空兒嗎？",
          audio: ""
        },
        {
          cantonese: "冇乜嘢，想約你一齊去會展中心睇車展啫。",
          pinyin: "Mou⁵ med¹yé⁵, sêng² yêg³ néi⁵ yed¹cei⁴ hêu³ Wui⁶jin² Zung¹sem¹ tei² cé¹jin² zé¹.",
          mandarin: "沒什麼，想約你一塊兒去會展中心看車展罷了。",
          audio: ""
        },
        {
          cantonese: "唔好意思，我有約喎。第二時先啦。",
          pinyin: "M⁴ hou² yi³xi³, ngo⁵ yeo⁵ yêg³ wo³. Dei⁶yi⁶xi⁴ xin¹ la¹.",
          mandarin: "很抱歉，我另有約會，改天吧。",
          audio: ""
        },
        {
          cantonese: "第二時即係幾時呀？",
          pinyin: "Dei⁶yi⁶xi⁴ jig¹hei⁶ géi²xi⁴ a³?",
          mandarin: "改天就是什麼時候？",
          audio: ""
        },
        {
          cantonese: "等我睇下個記事簿先。",
          pinyin: "Deng² ngo⁵ tei²ha⁵ go³ géi³xi⁶bou² xin¹.",
          mandarin: "讓我看一下我的記事本兒。",
          audio: ""
        },
        {
          cantonese: "下個禮拜日九月廿五號，你得唔得？",
          pinyin: "Ha⁶ go³ lei⁵bai³yed⁶ geo²yud⁶ ya⁶ng⁵ hou⁶, néi⁵ deg¹ m⁴ deg¹?",
          mandarin: "下個星期天九月二十五日，你行嗎？",
          audio: ""
        },
        {
          cantonese: "得，不過你咪話嚟又唔嚟噃。",
          pinyin: "Deg¹, bed¹guo³ néi⁵ mei⁵ wa⁶ lei⁴ yeo⁶ m⁴ lei⁴ bo³.",
          mandarin: "行，不過你可別說了來又不來。",
          audio: ""
        },
        {
          cantonese: "車展到月底咋，去唔到就要等出年。",
          pinyin: "Cé¹jin² dou³ yud⁶dei² za³, hêu³ m⁴ dou² zeo⁶ yiu³ deng² cêd¹nin².",
          mandarin: "車展只到月底，去不了就要等明年。",
          audio: ""
        },
        {
          cantonese: "應承得你，我實會到。噉，幾點鐘喺邊度等？",
          pinyin: "Ying¹xing⁴ deg¹ néi⁵, ngo⁵ sed⁶ wui⁵ dou³. Gem², géi² dim²zung¹ hei² bin¹dou⁶ deng²?",
          mandarin: "答應了你，我準會到。那幾點鐘在哪兒等？",
          audio: ""
        },
        {
          cantonese: "下晝三點，灣仔地鐵站 A 出口，如何？",
          pinyin: "Ha⁶zeo³ sam¹ dim², Wan¹zei² Déi⁶tid³zam⁶ éi¹ cêd¹heo², yu⁴ho⁴?",
          mandarin: "下午三點，灣仔地鐵站 A 出口，怎麼樣？",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 4-2.mp3、4-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "禮拜日", pinyin: "lei⁵bai³yed⁶", meaning: "星期天", audio: "" },
          { word: "得閒", pinyin: "deg¹han⁴", meaning: "有空兒", audio: "" },
          { word: "冇乜嘢", pinyin: "mou⁵ med¹yé⁵", meaning: "沒什麼", audio: "" },
          { word: "唔好意思", pinyin: "m⁴ hou² yi³xi³", meaning: "很抱歉", audio: "" },
          { word: "第二時", pinyin: "dei⁶yi⁶xi⁴", meaning: "改天", audio: "" },
          { word: "先", pinyin: "xin¹", meaning: "〔語助詞〕（用於緩和語氣）", audio: "" },
          { word: "幾時", pinyin: "géi²xi⁴", meaning: "什麼時候", audio: "" },
          { word: "等……先", pinyin: "deng² …… xin¹", meaning: "讓……吧（表示委婉請求）", audio: "" },
          { word: "睇下", pinyin: "tei²ha⁵", meaning: "看一下", audio: "" },
          { word: "記事簿", pinyin: "géi³xi⁶bou²", meaning: "記事本兒", audio: "" },
          { word: "廿", pinyin: "ya⁶", meaning: "〔數詞〕二十", audio: "" },
          { word: "得唔得？", pinyin: "deg¹ m⁴ deg¹", meaning: "行不行？（詢問可行性）", audio: "" },
          { word: "咪", pinyin: "mei⁵", meaning: "〔助動詞〕別（表示勸阻）", audio: "" },
          { word: "咋", pinyin: "za³", meaning: "句末助詞，表示數量限制的「只」", audio: "" },
          { word: "出年", pinyin: "cêd¹nin²", meaning: "明年", audio: "" },
          { word: "應承", pinyin: "ying¹xing⁴", meaning: "答應", audio: "" },
          { word: "得", pinyin: "deg¹", meaning: "〔結構助詞〕相當於「既然能夠」", audio: "" },
          { word: "實", pinyin: "sed⁶", meaning: "準，一定", audio: "" },
          { word: "噉", pinyin: "gem²", meaning: "〔連詞〕那（表示順應）", audio: "" },
          { word: "喺", pinyin: "hei²", meaning: "在（與處所詞連用）", audio: "" },
          { word: "邊度", pinyin: "bin¹dou⁶", meaning: "哪裏（詢問地點）", audio: "" },
          { word: "下晝", pinyin: "ha⁶zeo³", meaning: "下午", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：1. 月份（月 yud⁶）",
            layout: "grid",
            items: [
              { word: "一月", pinyin: "yed¹ yud⁶", meaning: "", audio: "" },
              { word: "二月", pinyin: "yi⁶ yud⁶", meaning: "", audio: "" },
              { word: "三月", pinyin: "sam¹ yud⁶", meaning: "", audio: "" },
              { word: "四月", pinyin: "séi³ yud⁶", meaning: "", audio: "" },
              { word: "五月", pinyin: "ng⁵ yud⁶", meaning: "", audio: "" },
              { word: "六月", pinyin: "lug⁶ yud⁶", meaning: "", audio: "" },
              { word: "七月", pinyin: "ced¹ yud⁶", meaning: "", audio: "" },
              { word: "八月", pinyin: "bad³ yud⁶", meaning: "", audio: "" },
              { word: "九月", pinyin: "geo² yud⁶", meaning: "", audio: "" },
              { word: "十月", pinyin: "seb⁶ yud⁶", meaning: "", audio: "" },
              { word: "十一月", pinyin: "seb⁶yed¹ yud⁶", meaning: "", audio: "" },
              { word: "十二月", pinyin: "seb⁶yi⁶ yud⁶", meaning: "", audio: "" }
            ]
          },
          {
            category: "（一）詞語：2. 周日（禮拜 lei⁵bai³）",
            layout: "grid",
            items: [
              { word: "禮拜一", pinyin: "lei⁵bai³yed¹", meaning: "星期一", audio: "" },
              { word: "禮拜二", pinyin: "lei⁵bai³yi⁶", meaning: "星期二", audio: "" },
              { word: "禮拜三", pinyin: "lei⁵bai³sam¹", meaning: "星期三", audio: "" },
              { word: "禮拜四", pinyin: "lei⁵bai³séi³", meaning: "星期四", audio: "" },
              { word: "禮拜五", pinyin: "lei⁵bai³ng⁵", meaning: "星期五", audio: "" },
              { word: "禮拜六", pinyin: "lei⁵bai³lug⁶", meaning: "星期六", audio: "" },
              { word: "禮拜日", pinyin: "lei⁵bai³yed⁶", meaning: "星期天", audio: "" }
            ]
          },
          {
            category: "（一）詞語：3. 鐘點（點鐘 dim²zung¹）",
            layout: "grid",
            items: [
              { word: "一點（鐘）", pinyin: "yed¹ dim²(zung¹)", meaning: "", audio: "" },
              { word: "兩點（鐘）", pinyin: "lêng⁵ dim²(zung¹)", meaning: "", audio: "" },
              { word: "三點（鐘）", pinyin: "sam¹ dim²(zung¹)", meaning: "", audio: "" },
              { word: "四點（鐘）", pinyin: "séi³ dim²(zung¹)", meaning: "", audio: "" },
              { word: "五點（鐘）", pinyin: "ng⁵ dim²(zung¹)", meaning: "", audio: "" },
              { word: "六點（鐘）", pinyin: "lug⁶ dim²(zung¹)", meaning: "", audio: "" },
              { word: "七點（鐘）", pinyin: "ced¹ dim²(zung¹)", meaning: "", audio: "" },
              { word: "八點（鐘）", pinyin: "bad³ dim²(zung¹)", meaning: "", audio: "" },
              { word: "九點（鐘）", pinyin: "geo² dim²(zung¹)", meaning: "", audio: "" },
              { word: "十點（鐘）", pinyin: "seb⁶ dim²(zung¹)", meaning: "", audio: "" },
              { word: "十一點（鐘）", pinyin: "seb⁶yed¹ dim²(zung¹)", meaning: "", audio: "" },
              { word: "十二點（鐘）", pinyin: "seb⁶yi⁶ dim²(zung¹)", meaning: "", audio: "" }
            ]
          },
          {
            category: "（二）句子",
            layout: "sentences",
            items: [
              {
                cantonese: "我係舊年三月頭到香港嘅。",
                pinyin: "Ngo⁵ hei⁶ geo⁶nin² sam¹yud⁶ teo⁴ dou³ Hêng¹gong² gé³.",
                mandarin: "我是去年三月初到香港的。",
                audio: ""
              },
              {
                cantonese: "今日係禮拜二定係禮拜三呀？",
                pinyin: "Gem¹yed⁶ hei⁶ lei⁵bai³yi⁶ ding⁶hei⁶ lei⁵bai³sam¹ a³?",
                mandarin: "今天是星期二還是星期三？",
                audio: ""
              },
              {
                cantonese: "我下晝點半到你嗰度，得唔得？",
                pinyin: "Ngo⁵ ha⁶zeo³ dim² bun³ dou³ néi⁵ go²dou⁶, deg¹ m⁴ deg¹?",
                mandarin: "我下午一點半到你那裏，行不行？",
                audio: ""
              },
              {
                cantonese: "挨晚放咗工嚟接你。",
                pinyin: "Ngai¹man¹ fong³zo² gung¹ lei⁴ jib³ néi⁵.",
                mandarin: "傍晚下了班來接你。",
                audio: ""
              },
              {
                cantonese: "我而家好忙，呢件事遲啲先傾。",
                pinyin: "Ngo⁵ yi⁴ga¹ hou² mong⁴, ni¹ gin⁶ xi⁶ qi⁴di¹ xin¹ king¹.",
                mandarin: "我現在很忙，這件事往後再談。",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）「會」的音調變化",
          explanation: "注意「會」字在不同詞語中的變調現象：",
          cards: [
            { term: "會 wui⁶", mandarin: "陽去（第 6 聲）", example: "大會堂、會議、會客、會所" },
            { term: "會 wui²", mandarin: "高升變調（第 2 聲）", example: "開大會、音樂會" },
            { term: "會 wui⁵", mandarin: "陽上（第 5 聲）", example: "會唔會、我會去" }
          ]
        },
        {
          title: "（二）「去」的位置",
          explanation: "趨向動詞「去」字，在粵語和普通話中的語序位置不同。",
          pairs: [
            { cantonese: "去灣仔", mandarin: "到灣仔去" },
            { cantonese: "去香港", mandarin: "到香港去" },
            { cantonese: "去寫字樓", mandarin: "到辦公室去" },
            { cantonese: "去我度", mandarin: "到我那裏去" },
            { cantonese: "去高先生度", mandarin: "到高先生那裏去" }
          ]
        },
        {
          title: "（三）「第二」",
          explanation: "粵語中由「第二」組成的名詞性結構，並不表示次序排列，而是泛指「下一（個）」、「另一（個）」或「別的」。",
          pairs: [
            { cantonese: "今日太忙，第二日好唔好？", mandarin: "今天太忙，改天吧。" },
            { cantonese: "呢個禮拜唔得，第二個禮拜得。", mandarin: "這個星期不行，下個星期可以。" },
            { cantonese: "我唔知道佢嘅名，你問第二個啦！", mandarin: "我不知道他的名字，問別人去吧！" },
            { cantonese: "呢啲嘢我唔識做，有冇第二啲嘢做？", mandarin: "這個活，我不懂怎麼幹，有沒有別的活幹？" },
            { cantonese: "呢個號碼打唔通（tung¹），試（xi³）下第二個號碼啦！", mandarin: "這個號碼打不通，撥另外的號碼試試看吧！" }
          ]
        },
        {
          title: "（四）「第二時先啦」",
          explanation: "此句中的「先」與「啦」結合，成為複合語氣詞，置於句末，用來緩和語氣，帶有商量的意味。",
          pairs: [
            { cantonese: "聽日先啦。", mandarin: "明天吧。" },
            { cantonese: "聽日唔得，就後日先啦。", mandarin: "明天不行，那就後天吧。" },
            { cantonese: "今日有約，第二時先啦。", mandarin: "今天有約，改天再說吧。" },
            { cantonese: "月底我要返（fan¹）北京，下個月先啦。", mandarin: "月底我要回北京，下個月再說吧。" },
            { cantonese: "月底好忙，噉就過咗呢個月先啦。", mandarin: "月底很忙，那就過了這個月吧。" }
          ]
        },
        {
          title: "（五）動詞「等」的不同用法",
          explanation: "在「等我睇下佢係唔係仲（zung⁶）喺嗰度等緊（gen²）」中，第一個「等」相當於普通話「讓」（表容許，多見於祈使句，並常與句末「先」呼應），第二個「等」才表示「等待」。",
          pairs: [
            { cantonese: "等我介紹李先生畀你識。", mandarin: "讓我介紹李先生給你認識。" },
            { cantonese: "等我睇下嗰日得唔得閒。", mandarin: "讓我看看那天有沒有空。" },
            { cantonese: "等我幫你去問下佢先。", mandarin: "讓我先替你去問問他。" },
            { cantonese: "等我打個電話畀佢先。", mandarin: "讓我先給他打個電話。" },
            { cantonese: "等我打完電話先。", mandarin: "等我先打完電話。" }
          ]
        },
        {
          title: "（六）「下」",
          explanation: "「下」（有時也寫作「吓」）相當於普通話的「一下」，是表示動量的量詞，用於動詞後面作補語。",
          pairs: [
            { cantonese: "叫下佢", mandarin: "喊喊他" },
            { cantonese: "搵下佢", mandarin: "找找他" },
            { cantonese: "（得閒）打下電話畀佢", mandarin: "（有工夫）打個電話給他" },
            { cantonese: "注意下佢嘅身體", mandarin: "注意一下他的（身體）健康" },
            { cantonese: "介紹你識下我啲朋友", mandarin: "介紹你認識我的朋友" }
          ]
        },
        {
          title: "（七）表示時間的略稱",
          explanation: "粵語習慣把一小時切分為十二個「字」，每個「字」為五分鐘，口語中往往省略「字」和「踏」（如「七點踏三」略作「七點三」，也可說「七點三個字」）。另外「一點」的「一」常省略，如「點半」（一點半）、「點七」（一點三十五分）。",
          pairs: [
            { cantonese: "三點（踏）二", mandarin: "三點十分" },
            { cantonese: "五點（踏）五", mandarin: "五點二十五分" },
            { cantonese: "七點（踏）八", mandarin: "七點四十分" }
          ],
          note: "注意：「×點十分」可說成「×點二」或「×點兩個字」。"
        },
        {
          title: "（八）「喺」＋表示處所名詞",
          explanation: "「喺」與普通話的「在」用法大致相同，既有動詞用法，也有介詞用法。",
          subBlocks: [
            {
              subtitle: "1. 動詞用法",
              pairs: [
                { cantonese: "王太喺唔喺度呀？", mandarin: "王太太在不在？" },
                { cantonese: "王太喺邊度呀？", mandarin: "王太太在哪裏？" },
                { cantonese: "王太喺呢度。", mandarin: "王太太在這裏。" },
                { cantonese: "王太唔喺呢度，喺嗰度。", mandarin: "王太太不在這裏，在那裏。" },
                { cantonese: "王太喺佢先生嘅寫字樓度。", mandarin: "王太太在她先生的辦公室裏。" }
              ]
            },
            {
              subtitle: "2. 介詞用法",
              pairs: [
                { cantonese: "王（先）生喺嗰度做乜嘢？", mandarin: "王先生在那裏幹什麼？" },
                { cantonese: "王（先）生喺佢嗰度做乜嘢？", mandarin: "王先生在他那裏幹什麼？" },
                { cantonese: "王（先）生喺佢哋嗰度打電話。", mandarin: "王先生在他們那裏打電話。" },
                { cantonese: "王（先）生喺我哋寫字樓打電話。", mandarin: "王先生在我們辦公室打電話。" },
                { cantonese: "王（先）生喺我哋寫字樓打電話畀佢太太。", mandarin: "王先生在我們辦公室給他太太打電話。" }
              ]
            }
          ]
        }
      ],

      // 五（一）語音講解：入聲韻母（預留 4-4.mp3 時間軸）
      phonetics: {
        topic: "入聲韻母",
        fullAudio: "",
        chart: [
          { symbol: "ab", char: "鴨", ipa: "-b 韻尾", audio: "" },
          { symbol: "ad", char: "（押）", ipa: "-d 韻尾", audio: "" },
          { symbol: "ag", char: "（客）", ipa: "-g 韻尾", audio: "" },
          { symbol: "eb", char: "（急）", ipa: "-b 韻尾", audio: "" },
          { symbol: "ed", char: "（不）", ipa: "-d 韻尾", audio: "" },
          { symbol: "eg", char: "（德）", ipa: "-g 韻尾", audio: "" },
          { symbol: "ég", char: "（尺）", ipa: "-g 韻尾", audio: "" },
          { symbol: "ib", char: "葉", ipa: "-b 韻尾", audio: "" },
          { symbol: "id", char: "熱", ipa: "-d 韻尾", audio: "" },
          { symbol: "ig", char: "翼", ipa: "-g 韻尾", audio: "" },
          { symbol: "od", char: "（渴）", ipa: "-d 韻尾", audio: "" },
          { symbol: "og", char: "（惡）", ipa: "-g 韻尾", audio: "" },
          { symbol: "ud", char: "活", ipa: "-d 韻尾", audio: "" },
          { symbol: "ug", char: "屋", ipa: "-g 韻尾", audio: "" },
          { symbol: "üd", char: "月", ipa: "-d 韻尾", audio: "" },
          { symbol: "êd", char: "（律）", ipa: "-d 韻尾", audio: "" },
          { symbol: "êg", char: "（約）", ipa: "-g 韻尾", audio: "" }
        ],
        chartFootnote: "* 例字外加「（ ）」的，只取其韻母。",
        note: "粵語中以 -b、-d、-g 為韻尾的韻母稱為「入聲韻」，普通話沒有。-b、-d、-g 韻尾的發音部位與聲母 b、d、g 一樣，但屬於「不破裂」音，只作發音姿勢而不必爆破出聲（如 ab：先發 a，隨即雙唇緊閉作發 b 的姿勢即止）。入聲分陰入、中入、陽入三類，調值分別與陰平（55）、陰去（33）、陽去（22）相當，只是讀得短促。",
        examples: [
          { label: "(1) ab", words: [{ word: "垃圾", pinyin: "lab⁶sab³", audio: "" }, { word: "夾雜", pinyin: "gab³zab⁶", audio: "" }] },
          { label: "(2) ad", words: [{ word: "發達", pinyin: "fad³dad⁶", audio: "" }, { word: "紮紮（跳）", pinyin: "zad³zad³(tiu³)", audio: "" }] },
          { label: "(3) ag", words: [{ word: "伯伯", pinyin: "bag³bag³", audio: "" }, { word: "策劃", pinyin: "cag³wag⁶", audio: "" }] },
          { label: "(4) eb", words: [{ word: "十粒", pinyin: "seb⁶neb¹", audio: "" }, { word: "執拾", pinyin: "zeb¹seb⁶", audio: "" }] },
          { label: "(5) ed", words: [{ word: "七日", pinyin: "ced¹yed⁶", audio: "" }, { word: "實質", pinyin: "sed⁶zed¹", audio: "" }] },
          { label: "(6) eg", words: [{ word: "默默", pinyin: "meg⁶meg⁶", audio: "" }, { word: "得（到）", pinyin: "deg¹(dou²)", audio: "" }] },
          { label: "(7) ég", words: [{ word: "（一）尺", pinyin: "(yed¹)cég³", audio: "" }, { word: "（一）隻", pinyin: "(yed¹)zég³", audio: "" }] },
          { label: "(8) ib", words: [{ word: "貼（服）", pinyin: "tib³(fug⁶)", audio: "" }, { word: "（重）疊", pinyin: "(cung⁴)dib⁶", audio: "" }] },
          { label: "(9) id", words: [{ word: "熱烈", pinyin: "yid⁶lid⁶", audio: "" }, { word: "節節（勝利）", pinyin: "jid³jid³(xing³léi⁶)", audio: "" }] },
          { label: "(10) ig", words: [{ word: "極力", pinyin: "gig⁶lig⁶", audio: "" }, { word: "息息（相關）", pinyin: "xig¹xig¹(sêng¹guan¹)", audio: "" }] },
          { label: "(11) od", words: [{ word: "割（裂）", pinyin: "god³(lid⁶)", audio: "" }, { word: "頸渴", pinyin: "géng²hod³", audio: "" }] },
          { label: "(12) og", words: [{ word: "角落", pinyin: "gog³log⁶", audio: "" }, { word: "博學", pinyin: "bog³hog⁶", audio: "" }] },
          { label: "(13) ud", words: [{ word: "活潑", pinyin: "wud⁶pud³", audio: "" }, { word: "（興致）勃勃", pinyin: "(hing³ji³)bud⁶bud⁶", audio: "" }] },
          { label: "(14) ug", words: [{ word: "目錄", pinyin: "mug⁶lug⁶", audio: "" }, { word: "局促", pinyin: "gug⁶cug¹", audio: "" }] },
          { label: "(15) üd", words: [{ word: "拙劣", pinyin: "jud³lüd⁶", audio: "" }, { word: "（風花）雪月", pinyin: "(fung¹fa¹)xud³yud⁶", audio: "" }] },
          { label: "(16) êd", words: [{ word: "出術", pinyin: "cêd¹sêd⁶", audio: "" }, { word: "（法）律", pinyin: "(fad³)lêd⁶", audio: "" }] },
          { label: "(17) êg", words: [{ word: "約略", pinyin: "yêg³lêg⁶", audio: "" }, { word: "削弱", pinyin: "sêg³yêg⁶", audio: "" }] }
        ],
        contrasts: [
          {
            title: "-b 韻尾引導（藉助 p 聲母字）",
            pairs: [
              { text: "搭 dab³ — 爬 pa⁴", audio: "" },
              { text: "集 zab⁶ — 爬 pa⁴", audio: "" },
              { text: "給 keb¹ — 爬 pa⁴", audio: "" },
              { text: "葉 yib⁶ — 爬 pa⁴", audio: "" }
            ]
          },
          {
            title: "-d 韻尾引導（藉助 t 聲母字）",
            pairs: [
              { text: "法 fad³ — 他 ta¹", audio: "" },
              { text: "七 ced¹ — 他 ta¹", audio: "" },
              { text: "節 jid³ — 他 ta¹", audio: "" },
              { text: "闊 fud³ — 他 ta¹", audio: "" }
            ]
          },
          {
            title: "-g 韻尾引導（藉助 k 聲母字）",
            pairs: [
              { text: "百 bag³ — 卡 ka¹", audio: "" },
              { text: "得 deg¹ — 卡 ka¹", audio: "" },
              { text: "食 xig⁶ — 卡 ka¹", audio: "" },
              { text: "六 lug⁶ — 卡 ka¹", audio: "" }
            ]
          },
          {
            title: "-b / -d / -g 韻尾綜合對比",
            pairs: [
              { text: "濕 seb¹ — 失 sed¹ — 塞 seg¹", audio: "" },
              { text: "插 cab³ — 察 cad³ — 策 cag³", audio: "" },
              { text: "葉 yib⁶ — 熱 yid⁶ — 翼 yig⁶", audio: "" }
            ]
          }
        ],
        drills: {
          lessonWords: [
            { word: "禮拜日", pinyin: "lei⁵bai³yed⁶" },
            { word: "得唔得", pinyin: "deg¹ m⁴ deg¹" },
            { word: "乜嘢", pinyin: "med¹yé⁵" },
            { word: "有約", pinyin: "yeo⁵ yêg³" },
            { word: "十一月", pinyin: "seb⁶yed¹ yud⁶" },
            { word: "七點", pinyin: "ced¹ dim²" }
          ],
          extra: [
            {
              text: "今日搭地鐵又逼又焗。",
              pinyin: "Gem¹yed⁶ dab³ déi⁶tid³ yeo⁶ big¹ yeo⁶ gug⁶."
            },
            {
              text: "入實驗室撳緊急掣。",
              pinyin: "Yeb⁶ sed⁶yim⁶sed¹ gem⁶ gen²geb¹zei³."
            },
            {
              text: "鴨腳紮 ／ 豬肉粥 ／ 月餅",
              pinyin: "ab³gêg³zad³ ／ ju¹yug⁶zug¹ ／ yud⁶béng²"
            }
          ]
        }
      },

      // 五（二）語法講解：簡單式語氣助詞（以卡片呈現，無表格）
      grammar: [
        {
          title: "簡單式語氣助詞",
          explanation: "粵語的語氣助詞遠較普通話豐富，一般分為「簡單式」和「複合式」。以下小結前幾課出現過的簡單式語氣助詞（對應填空練習已置於「練習朗讀」分頁）：",
          cards: [
            {
              term: "喎",
              pinyin: "wo³",
              mandarin: "相當於「呀」",
              desc: "強調句中所陳述事項的重要或嚴重程度。",
              example: "成（séng⁴）六百文（men¹）喎！（差不多要六百塊錢的呀！）"
            },
            {
              term: "吖",
              pinyin: "a¹",
              mandarin: "相當於「怎麼樣」",
              desc: "表示徵詢。",
              example: "我請你食飯吖？（我請你吃飯怎麼樣？）"
            },
            {
              term: "啦",
              pinyin: "la¹",
              mandarin: "相當於「吧」",
              desc: "表示商量、提議、請求、命令。",
              example: "你打電話先啦。（你就先打個電話吧。）"
            },
            {
              term: "嘅",
              pinyin: "gé³",
              mandarin: "相當於「的」",
              desc: "表示陳述、判斷。",
              example: "我嘅名係噉寫嘅。（我的名字是這樣寫的。）"
            },
            {
              term: "啫",
              pinyin: "zé¹",
              mandarin: "相當於「才」",
              desc: "表示數量小，不以為意。",
              example: "唔貴，十文啫。（不貴，才十塊錢。）"
            },
            {
              term: "嘞",
              pinyin: "lag³",
              mandarin: "相當於「了」",
              desc: "表示肯定。",
              example: "你記錯時間嘞。（你記錯時間了。）"
            },
            {
              term: "㗎",
              pinyin: "ga³",
              mandarin: "相當於「的」",
              desc: "在疑問句中表示查詢；在陳述句中表示肯定（語氣比「嘅」重些）。",
              example: "佢幾時行開咗㗎？（他什麼時候離開的？）／ 佢七點三個字走㗎。（他是七點一刻走的。）"
            }
          ]
        }
      ],

      // 五（三）粵語趣談
      cultureNote: {
        title: "時間的切割：「晝」與「晌」",
        content: "南北方言對時間的切割往往存在着同形異義的現象。如「晝」，北方話裏指的是「從天亮到天黑的一段時間」，而粵語則指「一天以內的一段時間」。可是，「一天以內的一段時間」，北方話用「晌」：\n\n• 上半晌兒 → 相當於「上晝」\n• 下半晌兒 → 相當於「下晝」\n• 晌午 → 相當於「晏晝」（注意加上「晏」字）\n• 晌飯 → 就是「晏晝飯」\n• 晌覺 → 就是「晏晝覺」\n\n另外，「晌」可以單用，如「工作了一晌兒」；粵語的「晝」卻不能單用，上面那句話應該翻譯成「做咗半日嘢」。"
      },

      // 六、傳意項目介紹（上編無此項）
      communicative: {
        topic: "",
        items: []
      },

      // 六、練習（第 1、2 題及語氣助詞填空均為即時批改填字互動）
      exerciseGroups: [
        {
          title: "（一）請根據下列各組粵語注音，正確寫出所屬詞語",
          instruction: "在框內輸入對應的漢字詞語，填完後點擊「檢查答案」。",
          type: "fill-word",
          items: [
            { prompt: "Fad³guog³", answer: "法國", accept: ["法國", "法国"] },
            { prompt: "lab⁶zug¹", answer: "蠟燭", accept: ["蠟燭", "蜡烛"] },
            { prompt: "küd³jig⁶", answer: "缺席", accept: ["缺席"] },
            { prompt: "yid⁶hüd³", answer: "熱血", accept: ["熱血", "热血"] },
            { prompt: "yêg⁶med⁶", answer: "藥物", accept: ["藥物", "药物"] },
            { prompt: "yed⁶lig⁶", answer: "日曆", accept: ["日曆", "日历"] }
          ]
        },
        {
          title: "（二）先正確讀出下列句子，然後把指定字的入聲韻尾（b / d / g）填入框中",
          instruction: "如：夾（gab³），入聲韻尾為 b。",
          type: "fill-char",
          sentences: [
            {
              label: "（1）佢「入」「息」咁高，身家以「億」計。",
              chars: [
                { char: "入", answer: "b", pinyin: "yeb⁶" },
                { char: "息", answer: "g", pinyin: "xig¹" },
                { char: "億", answer: "g", pinyin: "yig¹" }
              ]
            },
            {
              label: "（2）銀行有「特」惠利「率」，按「揭」唔止「八」成。",
              chars: [
                { char: "特", answer: "g", pinyin: "deg⁶" },
                { char: "率", answer: "d", pinyin: "lêd⁶" },
                { char: "揭", answer: "d", pinyin: "kid³" },
                { char: "八", answer: "d", pinyin: "bad³" }
              ]
            }
          ]
        },
        {
          title: "（三）語氣助詞填空（選填：喎、吖、啦、嘅、啫、嘞、㗎）",
          instruction: "結合本課「簡單式語氣助詞」填入適當語氣詞（每句可有多種合適填法）。",
          type: "fill-word",
          items: [
            { prompt: "我係初次識佢（ ）。", answer: "嘅", accept: ["嘅", "㗎", "啫"] },
            { prompt: "你記錯咗佢嘅名（ ）。", answer: "嘞", accept: ["嘞", "喇", "喎"] },
            { prompt: "佢嘅名係唔係噉寫（ ）？", answer: "㗎", accept: ["㗎", "嘅"] },
            { prompt: "佢嘅名係噉寫（ ）。", answer: "嘅", accept: ["嘅", "㗎"] },
            { prompt: "佢話禮拜二唔得閒（ ）。", answer: "喎", accept: ["喎", "㗎", "嘞"] },
            { prompt: "你想約佢幾時（ ）？", answer: "吖", accept: ["吖", "呀", "㗎"] },
            { prompt: "就約佢禮拜三（ ）。", answer: "啦", accept: ["啦", "吖"] },
            { prompt: "禮拜三我唔得閒（ ）。", answer: "喎", accept: ["喎", "嘞", "㗎"] }
          ]
        },
        {
          title: "（四）辨音練習（入聲——非入聲）",
          instruction: "注意以下入聲韻字的發音，不要混同於非入聲字。",
          type: "contrast",
          pairs: ["質 — 制", "粥 — 周", "腳 — 繳", "攝 — 射", "實 — 時", "陸 — 路"],
          items: [
            { char: "質", pinyin: "zed¹", words: ["素質", "品質"] },
            { char: "制", pinyin: "zei³", words: ["限制", "制度"] },
            { char: "粥", pinyin: "zug¹", words: ["白粥", "粥水"] },
            { char: "周", pinyin: "zeo¹", words: ["圓周", "周期"] },
            { char: "腳", pinyin: "gêg³", words: ["褲腳", "腳趾"] },
            { char: "繳", pinyin: "giu²", words: ["上繳", "繳交"] },
            { char: "攝", pinyin: "xib³", words: ["拍攝", "攝影"] },
            { char: "射", pinyin: "sé⁶", words: ["射擊", "放射"] },
            { char: "實", pinyin: "sed⁶", words: ["事實", "實在"] },
            { char: "時", pinyin: "xi⁴", words: ["暫時", "時代"] },
            { char: "陸", pinyin: "lug⁶", words: ["陸地", "大陸"] },
            { char: "路", pinyin: "lou⁶", words: ["道路", "路途"] }
          ]
        },
        {
          title: "（五）實況問答練習",
          instruction: "試用粵語口頭回答下列各題。",
          type: "reveal",
          items: [
            { question: "下個禮拜你邊日得閒呀？" },
            { question: "呢個禮拜日你得唔得閒呀？" },
            { question: "邊個禮拜日你得閒呀？" },
            { question: "十一月十九號嗰個禮拜日你得唔得閒呀？" },
            { question: "十一月廿六號嗰個呢？" },
            { question: "你哋邊個係下個禮拜日得閒呀？" },
            { question: "十一月六號係禮拜幾呀？" },
            { question: "十一月二十號係唔係禮拜日呀？" },
            { question: "下個星期五係幾號呀？" },
            { question: "你邊個禮拜六去澳門（Ou³mun²）呀？" },
            { question: "佢約你呢個月幾號去聽音樂呀？" },
            { question: "你約咗邊個去大會堂聽音樂呀？" },
            { question: "你約咗李小姐去邊度玩（wan²）呀？" },
            { question: "你禮拜日約咗邊個去玩呀？" },
            { question: "你禮拜日約咗李先生去邊度玩呀？" },
            { question: "佢哋有冇約你哋禮拜日去佢哋嗰度玩呀？" }
          ]
        }
      ],

      // 七、粵字辨認
      cantoneseChars: [
        { char: "啫", pinyin: "zé¹", examples: ["十文啫，唔係貴。", "等一陣啫，唔會好耐。", "行兩個字啫，唔會好遠（yun⁵）。"] },
        { char: "睇", pinyin: "tei²", examples: ["睇見佢。", "睇唔見佢。", "睇下佢喺唔喺度先。"] },
        { char: "㗎", pinyin: "ga³", examples: ["佢好肥㗎。", "佢好瘦㗎。", "佢好高㗎。"] }
      ],

      // 八、短文朗讀（預留 4-5.mp3）
      reading: {
        title: "短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "一年一度嘅車展就喺灣仔會展中心舉行。我想約埋發燒友鄭生呢個禮拜日去睇下。點知佢話嗰日有約。唯有改到下禮拜日，即係九月廿五號至去。個車展開到月底咋，去唔到就要等到出年㗎喇。我驚佢話嚟又唔嚟，快快趣趣叫佢定好大家碰頭嘅時間同地點。",
            audio: ""
          }
        ]
      }
    },

    // ==================== 第 05 課：問路（已完整填寫） ====================
    {
      id: 5,
      part: "上編",
      title: "問路",
      pinyinTitle: "Men⁶ lou⁶",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "請問地鐵站點去呀？——向前行。",
        pinyin: "Céng²men⁶ déi⁶tid³zam⁶ dim² hêu³ a³? — Hêng³ qin⁴ hang⁴.",
        mandarin: "請問地鐵站怎麼走？——往前走。"
      },

      // 一、課文與普通話對譯（預留 5-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "請問北角地鐵站點去呀？",
          pinyin: "Céng²men⁶ Beg¹gog³ Déi⁶tid³zam⁶ dim² hêu³ a³?",
          mandarin: "請問，到北角地鐵站怎麼走？",
          audio: ""
        },
        {
          cantonese: "向前行。",
          pinyin: "Hêng³ qin⁴ hang⁴.",
          mandarin: "往前走。",
          audio: ""
        },
        {
          cantonese: "離呢度遠唔遠呀？",
          pinyin: "Lei⁴ ni¹dou⁶ yun⁵ m⁴ yun⁵ a³?",
          mandarin: "離這兒遠不遠？",
          audio: ""
        },
        {
          cantonese: "唔係幾遠，行個零字就到喇。",
          pinyin: "M⁴ hei⁶ géi² yun⁵, hang⁴ go³ léng⁴ ji⁶ zeo⁶ dou³ la³.",
          mandarin: "不太遠，走那麼五六分鐘就到了。",
          audio: ""
        },
        {
          cantonese: "噉，北角碼頭呢？",
          pinyin: "Gem², Beg¹gog³ Ma⁵teo⁴ né¹?",
          mandarin: "那，北角碼頭呢？",
          audio: ""
        },
        {
          cantonese: "你去地鐵站定係去碼頭㗎？",
          pinyin: "Néi⁵ hêu³ déi⁶tid³zam⁶ ding⁶hei⁶ hêu³ ma⁵teo⁴ ga³?",
          mandarin: "你是去地鐵站還是去碼頭的呀？",
          audio: ""
        },
        {
          cantonese: "問下啫。",
          pinyin: "Men⁶ha⁵ zé¹.",
          mandarin: "隨便問問就是了。",
          audio: ""
        },
        {
          cantonese: "你順住呢條馬路一直行，",
          pinyin: "Néi⁵ sên⁶ju⁶ ni¹ tiu⁴ ma⁵lou⁶ yed¹jig⁶ hang⁴,",
          mandarin: "你沿着這條馬路一直走，",
          audio: ""
        },
        {
          cantonese: "行到第三個街口，",
          pinyin: "hang⁴ dou³ dei⁶-sam¹ go³ gai¹heo²,",
          mandarin: "走到第三個十字路口，",
          audio: ""
        },
        {
          cantonese: "右手便就係地鐵站，左手便行出啲就係碼頭嘞。",
          pinyin: "yeo⁶seo²bin⁶ zeo⁶hei⁶ déi⁶tid³zam⁶, zo²seo²bin⁶ hang⁴ cêd¹di¹ zeo⁶hei⁶ ma⁵teo⁴ lag³.",
          mandarin: "右邊就是地鐵站，左邊往外走走就是碼頭了。",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 5-2.mp3、5-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "點（樣）", pinyin: "dim²(yêng²)", meaning: "〔疑問詞〕怎樣", audio: "" },
          { word: "向", pinyin: "hêng³", meaning: "〔介詞〕向、朝、往", audio: "" },
          { word: "行", pinyin: "hang⁴", meaning: "走", audio: "" },
          { word: "零", pinyin: "léng⁴", meaning: "〔約數詞〕左右", audio: "" },
          { word: "定係", pinyin: "ding⁶hei⁶", meaning: "〔疑問詞〕還是", audio: "" },
          { word: "順住", pinyin: "sên⁶ju⁶", meaning: "〔介詞〕沿着", audio: "" },
          { word: "街口", pinyin: "gai¹heo²", meaning: "路口", audio: "" },
          { word: "右手便", pinyin: "yeo⁶seo²bin⁶", meaning: "右邊", audio: "" },
          { word: "左手便", pinyin: "zo²seo²bin⁶", meaning: "左邊", audio: "" },
          { word: "行出啲", pinyin: "hang⁴ cêd¹di¹", meaning: "往外走走、往外挪挪；靠外一點", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：地名與場所",
            layout: "grid",
            items: [
              { word: "北角碼頭", pinyin: "Beg¹gog³ Ma⁵teo⁴", meaning: "", audio: "" },
              { word: "巴士總站", pinyin: "ba¹xi² zung²zam⁶", meaning: "公共汽車終點站", audio: "" },
              { word: "郵政局", pinyin: "yeo⁴jing³gug⁶", meaning: "郵局", audio: "" },
              { word: "書局街", pinyin: "Xu¹gug⁶ Gai¹", meaning: "", audio: "" },
              { word: "渣華道", pinyin: "Za¹wa⁴ Dou⁶", meaning: "", audio: "" },
              { word: "北角地鐵站", pinyin: "Beg¹gog³ Déi⁶tid³zam⁶", meaning: "", audio: "" },
              { word: "便利店", pinyin: "bin⁶léi⁶dim³", meaning: "", audio: "" },
              { word: "戲院", pinyin: "hei³yun²", meaning: "電影院", audio: "" }
            ]
          },
          {
            category: "（二）句子",
            layout: "sentences",
            items: [
              {
                cantonese: "今日啲巴士離晒譜。",
                pinyin: "Gem¹yed⁶ di¹ ba¹xi² lei⁴sai³pou².",
                mandarin: "今天的公共汽車亂了套了。",
                audio: ""
              },
              {
                cantonese: "等咗半粒鐘都冇架嚟。",
                pinyin: "Deng²zo² bun³ neb¹ zung¹ dou¹ mou⁵ ga³ lei⁴.",
                mandarin: "等了半小時竟然一輛也沒來。",
                audio: ""
              },
              {
                cantonese: "你急佢唔急吖嘛。",
                pinyin: "Néi⁵ geb¹ kêu⁵ m⁴ geb¹ a¹ma³.",
                mandarin: "這叫：你急他不急。",
                audio: ""
              },
              {
                cantonese: "唔嚟就唔嚟，一嚟就打孖嚟。",
                pinyin: "M⁴ lei⁴ zeo⁶ m⁴ lei⁴, yed¹ lei⁴ zeo⁶ da²ma¹ lei⁴.",
                mandarin: "不來就不來，一來就一輛接一輛地來。",
                audio: ""
              },
              {
                cantonese: "哈，真係冇佢符！",
                pinyin: "Ha¹, zen¹ hei⁶ mou⁵ kêu⁵ fu⁴!",
                mandarin: "嘿，真是拿它沒轍。",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）疑問詞：「點（樣）」",
          subBlocks: [
            {
              subtitle: "1. 相當於「怎麼」、「怎麼樣」（可單獨使用，也可跟動詞連用）",
              pairs: [
                { cantonese: "呢排點呀？", mandarin: "近來可好？" },
                { cantonese: "王小姐點呀？", mandarin: "王小姐怎麼了？（視語氣及語境而定）" },
                { cantonese: "點至搵到佢呀？", mandarin: "怎樣才能找到他？" },
                { cantonese: "點叫佢好呢？", mandarin: "怎樣稱呼他好？" },
                { cantonese: "啲嘢點做？", mandarin: "這些活怎樣幹？" },
                { cantonese: "個電話點打？", mandarin: "電話怎樣使用？" }
              ]
            },
            {
              subtitle: "2. 相當於「怎麼辦」",
              pairs: [
                { cantonese: "佢唔嚟，噉點呀？", mandarin: "他不來，那怎麼辦？" }
              ]
            }
          ]
        },
        {
          title: "（二）動詞：「行」與「走」",
          explanation: "粵語動詞「行」與普通話的「走」同義（注意「行街」相當於普通話「逛街」）；而粵語的「走」字則相當於普通話的「離開」或「跑了、逃了」。",
          subBlocks: [
            {
              subtitle: "1. 粵語「行」＝普通話「走」",
              pairs: [
                { cantonese: "行路 ／ 行錯路", mandarin: "走路 ／ 走錯路" },
                { cantonese: "行開 ／ 行快啲", mandarin: "走開！滾開！ ／ 走快點兒" },
                { cantonese: "行街", mandarin: "逛街" }
              ]
            },
            {
              subtitle: "2. 粵語「走」＝「離開」或「跑了、逃了」",
              pairs: [
                { cantonese: "佢啱啱走咗。", mandarin: "他剛剛走了。" },
                { cantonese: "王先生走咗冇幾耐，就有人嚟搵佢。", mandarin: "王先生走了沒多久，便有人找他。" },
                { cantonese: "畀佢走咗。", mandarin: "讓他跑了。" }
              ]
            }
          ]
        },
        {
          title: "（三）數詞：「零」的異讀與用法",
          subBlocks: [
            {
              subtitle: "1. 基數詞「零」讀 ling⁴（5 種用法）",
              desc: "（1）放在兩數量間：一千零三文 （2）表數碼空位：一九九零年 （3）表沒有數量：考（hao²）得個零蛋（dan²） （4）溫度：零上／零下五度 （5）午夜十二時：零時。"
            },
            {
              subtitle: "2. 約數詞「零」讀 léng⁴（表示零頭、零數，3 種格式）",
              pairs: [
                { cantonese: "十零人 ／ 百零文（數詞＋零＋名詞）", mandarin: "十來個人 ／ 一百多塊錢" },
                { cantonese: "個零字 ／ 斤零米（量詞＋零＋名詞）", mandarin: "五分多鐘（不超十分鐘） ／ 一斤稍多的大米" },
                { cantonese: "三點零鐘 ／ 兩個零禮拜（數＋量＋零＋名）", mandarin: "三點多（不超四點） ／ 兩個多星期" }
              ]
            }
          ]
        },
        {
          title: "（四）疑問詞：「定係」",
          explanation: "句式「甲定係乙」表示限定性選擇，對應普通話的「甲還是乙」。",
          pairs: [
            { cantonese: "邊個去，王小姐定係吳小姐？", mandarin: "誰去，王小姐還是吳小姐？" },
            { cantonese: "去邊度，去灣仔定係去北角？", mandarin: "上哪兒去，上灣仔還是上北角？" },
            { cantonese: "幾點去，三點去定係四點去？", mandarin: "什麼時候去，三點鐘去還是四點鐘去？" },
            { cantonese: "點樣去，行路去定係坐車（co⁵cé¹）去？", mandarin: "怎樣去，走路去還是坐車去？" },
            { cantonese: "做乜嘢，打字定係打電話？", mandarin: "幹什麼，打字還是打電話？" }
          ]
        },
        {
          title: "（五）趨向補語：「出」；「入」",
          explanation: "「出」有「往外」的意思（行出啲、企出啲）；「入」有「往裏」的意思（行入啲、企入啲）。",
          pairs: [
            { cantonese: "唔該你行出啲，畀人哋入嚟。", mandarin: "勞駕您往外靠靠，好讓別人進來！" },
            { cantonese: "唔該企入啲，畀人哋出去。", mandarin: "勞駕您往裏靠靠，好讓別人出去！" },
            { cantonese: "喺渣華道嗰度，行出啲係碼頭。", mandarin: "在渣華道那裏，往外走是碼頭。" },
            { cantonese: "門口人多，行入啲喇！", mandarin: "門口人挺多，往裏走走吧！" },
            { cantonese: "快落車喇，企出啲喇！", mandarin: "快下車了，往外站站吧！" }
          ]
        }
      ],

      // 五（一）語音講解：韻母（乙）（預留 5-4.mp3 時間軸）
      phonetics: {
        topic: "韻母（乙）",
        fullAudio: "",
        chart: [
          { symbol: "é", char: "（些）", ipa: "單元音", audio: "" },
          { symbol: "éi", char: "（卑）", ipa: "-i 韻尾", audio: "" },
          { symbol: "éng", char: "（聽）", ipa: "-ng 韻尾", audio: "" },
          { symbol: "i", char: "衣", ipa: "單元音", audio: "" },
          { symbol: "iu", char: "腰", ipa: "-u 韻尾", audio: "" },
          { symbol: "im", char: "淹", ipa: "-m 韻尾", audio: "" },
          { symbol: "in", char: "煙", ipa: "-n 韻尾", audio: "" },
          { symbol: "ing", char: "英", ipa: "-ng 韻尾", audio: "" },
          { symbol: "o", char: "柯", ipa: "單元音", audio: "" },
          { symbol: "oi", char: "哀", ipa: "-i 韻尾", audio: "" },
          { symbol: "ou", char: "奧", ipa: "-u 韻尾", audio: "" },
          { symbol: "on", char: "安", ipa: "-n 韻尾", audio: "" },
          { symbol: "ong", char: "（剛）", ipa: "-ng 韻尾", audio: "" },
          { symbol: "ü", char: "於", ipa: "單元音", audio: "" },
          { symbol: "ün", char: "冤", ipa: "-n 韻尾", audio: "" }
        ],
        chartFootnote: "* 例字外加「（ ）」的，只取其韻母。",
        note: "粵語中，é、i、o、ü 四個音與現代漢語拼音中的 ê、i、o、ü 發音大致相同；但用這些音開頭的其他韻母，部分與普通話差別較大（如粵語的 éng、ing、ong 與普通話的 eng、ing、ong 發音很不相同）。im、oi、on 三個韻母在普通話中沒有相近韻母。另外，ü 或以 ü 開頭的韻母與 j、q、x 或 y 相拼時，ü 上兩點省寫。",
        examples: [
          { label: "(1) é", words: [{ word: "姊姊", pinyin: "zé⁴zé¹", audio: "" }, { word: "車嘢", pinyin: "cé¹yé⁵", audio: "" }] },
          { label: "(2) éi", words: [{ word: "氣死", pinyin: "héi³séi²", audio: "" }, { word: "避忌", pinyin: "béi⁶géi⁶", audio: "" }] },
          { label: "(3) éng", words: [{ word: "聽（話）", pinyin: "téng¹(wa⁶)", audio: "" }, { word: "青靚（白）淨", pinyin: "céng¹léng³(bag⁶)zéng⁶", audio: "" }] },
          { label: "(4) i", words: [{ word: "司儀", pinyin: "xi¹yi⁴", audio: "" }, { word: "芝士", pinyin: "ji¹xi²", audio: "" }] },
          { label: "(5) iu", words: [{ word: "嬌小", pinyin: "giu¹xiu²", audio: "" }, { word: "照料", pinyin: "jiu³liu⁶", audio: "" }] },
          { label: "(6) im", words: [{ word: "奄尖", pinyin: "yim¹jim¹", audio: "" }, { word: "沾染", pinyin: "jim¹yim⁵", audio: "" }] },
          { label: "(7) in", words: [{ word: "見面", pinyin: "gin³min⁶", audio: "" }, { word: "天然", pinyin: "tin¹yin⁴", audio: "" }] },
          { label: "(8) ing", words: [{ word: "應承", pinyin: "ying¹xing⁴", audio: "" }, { word: "清蒸", pinyin: "qing¹jing¹", audio: "" }] },
          { label: "(9) o", words: [{ word: "囉嗦", pinyin: "lo¹so¹", audio: "" }, { word: "婆婆", pinyin: "po⁴po²", audio: "" }] },
          { label: "(10) oi", words: [{ word: "開枱", pinyin: "hoi¹toi²", audio: "" }, { word: "內在", pinyin: "noi⁶zoi⁶", audio: "" }] },
          { label: "(11) ou", words: [{ word: "粗魯", pinyin: "cou¹lou⁵", audio: "" }, { word: "好做", pinyin: "hou²zou⁶", audio: "" }] },
          { label: "(12) on", words: [{ word: "乾旱", pinyin: "gon¹hon⁵", audio: "" }, { word: "流汗", pinyin: "leo⁴hon⁶", audio: "" }] },
          { label: "(13) ong", words: [{ word: "當堂", pinyin: "dong¹tong⁴", audio: "" }, { word: "幫忙", pinyin: "bong¹mong⁴", audio: "" }] },
          { label: "(14) ü", words: [{ word: "侏儒", pinyin: "ju¹yu⁴", audio: "" }, { word: "乳豬", pinyin: "yu⁵ju¹", audio: "" }] },
          { label: "(15) ün", words: [{ word: "完全", pinyin: "yun⁴qun⁴", audio: "" }, { word: "轉圈", pinyin: "jun³hün¹", audio: "" }] }
        ],
        contrasts: [
          {
            title: "é — éng 對比",
            pairs: [
              { text: "爹 dé¹ — 釘 déng¹", audio: "" },
              { text: "姐 zé² — 井 zéng²", audio: "" },
              { text: "謝 zé⁶ — 鄭 zéng⁶", audio: "" },
              { text: "爺 yé⁴ — 贏 yéng⁴", audio: "" }
            ]
          },
          {
            title: "o — on — ong 對比",
            pairs: [
              { text: "哥 go¹ — 乾 gon¹ — 剛 gong¹", audio: "" },
              { text: "何 ho⁴ — 寒 hon⁴ — 航 hong⁴", audio: "" },
              { text: "賀 ho⁶ — 汗 hon⁶ — 項 hong⁶", audio: "" }
            ]
          },
          {
            title: "in — im 對比",
            pairs: [
              { text: "典 din² — 點 dim²", audio: "" },
              { text: "天 tin¹ — 添 tim¹", audio: "" },
              { text: "箭 jin³ — 佔 jim³", audio: "" },
              { text: "言 yin⁴ — 嚴 yim⁴", audio: "" }
            ]
          },
          {
            title: "éng — ing 對比",
            pairs: [
              { text: "餅 béng² — 丙 bing²", audio: "" },
              { text: "腥 séng¹ — 星 xing¹", audio: "" }
            ]
          }
        ],
        drills: {
          lessonWords: [
            { word: "地鐵", pinyin: "déi⁶tid³" },
            { word: "點去", pinyin: "dim² hêu³" },
            { word: "幾遠", pinyin: "géi² yun⁵" },
            { word: "個零字", pinyin: "go³ léng⁴ ji⁶" },
            { word: "左手便", pinyin: "zo²seo²bin⁶" }
          ],
          extra: [
            {
              text: "呢個細路又精靈，又醒目，又靚仔。",
              pinyin: "Ni¹ go³ sei³lou⁶ yeo⁶ jing¹ling¹, yeo⁶ xing²mug⁶, yeo⁶ léng³zei²."
            },
            {
              text: "喺旺角趕嚟，走到大汗疊細汗。",
              pinyin: "Hei² Wong⁶gog³ gon² lei⁴, zeo² dou³ dai⁶hon⁶ dib⁶ sei³hon⁶."
            },
            {
              text: "奄尖 ／ 檢點 ／ 廉潔 ／ 謙虛",
              pinyin: "yim¹jim¹ ／ gim²dim² ／ lim⁴gid³ ／ him¹hêu¹"
            }
          ]
        }
      },

      // 五（二）語法講解：時間、方位表達法（卡片組呈現，無表格）
      grammar: [
        {
          title: "1. 粵語時間表達法",
          cards: [
            { term: "朝早", mandarin: "早上" },
            { term: "上晝", mandarin: "上午" },
            { term: "晏晝", mandarin: "中午" },
            { term: "下晝", mandarin: "下午" },
            { term: "夜晚", mandarin: "晚上" },
            { term: "舊陣時", mandarin: "從前" },
            { term: "前嗰排", mandarin: "前些日子" },
            { term: "呢排", mandarin: "這些日子" },
            { term: "啱啱", mandarin: "剛剛" },
            { term: "而家", mandarin: "現在" },
            {
              term: "第二日 ／ 第二時",
              mandarin: "下次、下回、以後",
              desc: "「二」可省略，變成「第日」、「第時」，表示不確定的將來。"
            }
          ]
        },
        {
          title: "2. 粵語方位表達法",
          explanation: "方位概念一般由方位詞加上方位詞尾來表達，粵語常用「便」（相當於普通話的「邊」）：",
          cards: [
            { term: "上便", mandarin: "上邊兒" },
            { term: "下便", mandarin: "下邊兒" },
            { term: "出便 ／ 外便", mandarin: "外邊兒" },
            { term: "入便 ／ 裏便", mandarin: "裏邊兒" },
            { term: "前便", mandarin: "前邊兒" },
            { term: "後便", mandarin: "後邊兒" },
            { term: "右（手）便", mandarin: "右邊兒" },
            { term: "左（手）便", mandarin: "左邊兒" }
          ]
        }
      ],

      // 五（三）粵語趣談
      cultureNote: {
        title: "量詞的特殊用法：「粒」與「孖」",
        content: "1. 粒：除了表示「小圓珠體」之外，還有兩種特殊用法：\n（1）用於人：兩公婆結婚十幾年得一粒仔（兩夫婦結婚十多年只有一個兒子）。\n（2）用於物（鐘點）：我等佢等咗三粒鐘（三個小時）。\n\n2. 孖：表示成對，如「一孖臘腸」（頂端相連的兩根臘腸）、「一孖油炸鬼」（相連的兩根油條）。\n至於「打孖」則作副詞用：\n• 啲書點包？——打孖喇。（書怎麼包？兩本兩本地包吧。）\n• 啤酒打孖放。（啤酒兩瓶一對兒地放好。）\n• 我哋打孖上。（我們兩人一組行動。）"
      },

      // 六、傳意項目介紹（上編無此項）
      communicative: {
        topic: "",
        items: []
      },

      // 六、練習（第 1、2 題為即時批改填字互動）
      exerciseGroups: [
        {
          title: "（一）試根據下列各組粵語注音，正確指出所屬詞語",
          instruction: "在框內輸入對應的漢字詞語，填完後點擊「檢查答案」。",
          type: "fill-word",
          items: [
            { prompt: "qing¹co²", answer: "清楚", accept: ["清楚"] },
            { prompt: "xiu¹yé²", answer: "宵夜", accept: ["宵夜"] },
            { prompt: "king⁴yu⁴", answer: "鯨魚", accept: ["鯨魚", "鲸鱼"] },
            { prompt: "zéng⁶zung⁶", answer: "鄭重", accept: ["鄭重", "郑重"] },
            { prompt: "hoi¹fong³", answer: "開放", accept: ["開放", "开放"] },
            { prompt: "hon³yu⁵", answer: "漢語", accept: ["漢語", "汉语"] }
          ]
        },
        {
          title: "（二）先正確讀出下列句子，然後把指定字的韻母填入框中",
          instruction: "如：當（dong¹），韻母為 ong。（若鍵盤不便輸入帶音符字母，可直接複製：é）",
          type: "fill-char",
          sentences: [
            {
              label: "（1）啲「浪」好「勁」，我好「驚」。",
              chars: [
                { char: "浪", answer: "ong", pinyin: "long⁶" },
                { char: "勁", answer: "ing", pinyin: "ging⁶" },
                { char: "驚", answer: "éng", pinyin: "géng¹" }
              ]
            },
            {
              label: "（2）今期周「刊」封「面」好「靚」。",
              chars: [
                { char: "刊", answer: "on", pinyin: "hon¹" },
                { char: "面", answer: "in", pinyin: "min²" },
                { char: "靚", answer: "éng", pinyin: "léng³" }
              ]
            }
          ]
        },
        {
          title: "（三）辨音練習（-m 韻尾 — -n 韻尾）",
          instruction: "注意 -m 韻尾字的發音，不要混同於 -n 韻尾的字。",
          type: "contrast",
          pairs: ["耽 — 丹", "減 — 揀", "金 — 巾", "藍 — 欄", "簽 — 千"],
          items: [
            { char: "耽", pinyin: "dam¹", words: ["耽誤", "耽擱"] },
            { char: "減", pinyin: "gam²", words: ["減價", "減肥"] },
            { char: "金", pinyin: "gem¹", words: ["金黃", "白金"] },
            { char: "藍", pinyin: "lam⁴", words: ["藍色", "藍領"] },
            { char: "簽", pinyin: "qim¹", words: ["簽名", "簽證"] }
          ]
        },
        {
          title: "（四）情景問答（北角地標路線與時間方位）",
          instruction: "結合本課補充語彙及語法點，試用粵語口頭回答下列各題。",
          type: "reveal",
          items: [
            { question: "北角地鐵站喺渣華道定係喺書局街？" },
            { question: "便利店喺地鐵站嘅左便定係右便？" },
            { question: "戲院呢？" },
            { question: "北角郵政局喺唔喺渣華道嗰度？" },
            { question: "巴士總站近唔近（gen⁶）地鐵站？" },
            { question: "戲院近唔近碼頭？" },
            { question: "北角離你做嘢嗰度遠唔遠？" },
            { question: "由你住（ju⁶）嗰度去北角要幾耐？" },
            { question: "去灣仔呢？" },
            { question: "坐地鐵兩三個字得唔得？" },
            { question: "由戲院行去北角碼頭要幾耐？" },
            { question: "北角離灣仔遠唔遠？" },
            { question: "佢幾時再返嚟呢度呀？（語法練習）" },
            { question: "你舊時住喺邊度呀？（語法練習）" },
            { question: "你朝早去搵佢定係夜晚去搵佢呀？（語法練習）" },
            { question: "張枱上便有乜嘢呀？（語法練習）" },
            { question: "王小姐喺唔喺出便呀？（語法練習）" }
          ]
        },
        {
          title: "（五）試將下列陳述句改為疑問句",
          instruction: "先口頭改寫，再點擊查看參考改法。",
          type: "reveal",
          items: [
            { question: "佢行路去灣仔。 → 佢 ______ 去灣仔？", answer: "佢點（樣）去灣仔？" },
            { question: "你叫佢李先生就得嘞。 → ______ 叫佢好呢？", answer: "點叫佢好呢？" },
            { question: "呢排佢身體唔係幾好。 → ______？", answer: "呢排佢身體點呀？（或：呢排佢身體好唔好呀？）" },
            { question: "李先生去。 → 邊個去，李先生去 ______ 王先生去？", answer: "邊個去，李先生去定係王先生去？" },
            { question: "而家去。 → 幾時去，而家去 ______？", answer: "幾時去，而家去定係聽日去？（使用「定係」）" },
            { question: "食飯喇。 → 食乜嘢 ______？", answer: "食乜嘢好呀？（或：食乜嘢呀？）" }
          ]
        }
      ],

      // 七、粵字辨認
      cantoneseChars: [
        { char: "唔", pinyin: "m⁴", examples: ["唔好", "唔啱", "唔錯", "唔係幾遠", "唔喺嗰度"] },
        { char: "噉", pinyin: "gem²", examples: ["噉就唔好嘞", "噉就唔係幾啱嘞", "噉就去啦"] },
        { char: "啲", pinyin: "di¹", examples: ["多啲", "快啲", "好啲", "遠啲", "近啲", "早啲", "遲啲"] }
      ],

      // 八、短文朗讀（預留 5-5.mp3）
      reading: {
        title: "短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "李先生唔識路去北角郵政局。佢問張小姐點去。張小姐叫佢順住渣華道一直行，行個零字就到街口，見到北角地鐵站，就轉（jun³）左手便，入書局街，行出啲就睇到郵政局㗎嘞。嗰度有巴士總站，有北角碼頭，人好多，問邊個都會話你知嘅。",
            audio: ""
          }
        ]
      }
    },

    // ==================== 第 06 課：購物（已完整填寫） ====================
    {
      id: 6,
      part: "上編",
      title: "購物",
      pinyinTitle: "Geo³ med⁶",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "喺銅鑼灣廣場，撞啱大減價。",
        pinyin: "Hei² Tung⁴lo⁴wan¹ Guong²cêng⁴, zong⁶ngam¹ dai⁶gam²ga³.",
        mandarin: "在銅鑼灣廣場，碰巧大減價。"
      },

      // 一、課文與普通話對譯（預留 6-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "你件衫咁靚，喺邊度買㗎？",
          pinyin: "Néi⁵ gin⁶ sam¹ gem³ léng³, hei² bin¹dou⁶ mai⁵ ga³?",
          mandarin: "你這件衣服真漂亮，在哪兒買的？",
          audio: ""
        },
        {
          cantonese: "喺銅鑼灣廣場，撞啱大減價。",
          pinyin: "Hei² Tung⁴lo⁴wan¹ Guong²cêng⁴, zong⁶ngam¹ dai⁶gam²ga³.",
          mandarin: "在銅鑼灣廣場，碰巧大減價。",
          audio: ""
        },
        {
          cantonese: "幾多錢呀？",
          pinyin: "Géi²do¹ qin² a³?",
          mandarin: "多少錢呀？",
          audio: ""
        },
        {
          cantonese: "原價成兩千文，打咗八八折仲要千七。",
          pinyin: "Yun⁴ga³ séng⁴ lêng⁵ qin¹ men¹, da²zo² bad³bad³jid³ zung⁶ yiu³ qin¹ ced¹.",
          mandarin: "原價要兩千塊，打了八八折還得一千七。",
          audio: ""
        },
        {
          cantonese: "好抵喎。",
          pinyin: "Hou² dei² wo³.",
          mandarin: "挺值的。",
          audio: ""
        },
        {
          cantonese: "不如放咗工，我哋一齊去瞄下吖。",
          pinyin: "Bed¹yu⁴ fong³zo² gung¹, ngo⁵déi⁶ yed¹cei⁴ hêu³ miu¹ha⁵ a¹.",
          mandarin: "我說呀，咱們下了班一塊兒去看看，怎麼樣？",
          audio: ""
        },
        {
          cantonese: "我冇乜錢喺身，",
          pinyin: "Ngo⁵ mou⁵ med¹ qin² hei² sen¹,",
          mandarin: "我身上沒什麼錢，",
          audio: ""
        },
        {
          cantonese: "等我過就近嗰間恒生撳啲錢至得。",
          pinyin: "deng² ngo⁵ guo³ zeo⁶gen² go² gan¹ Heng⁴seng¹ gem⁶ di¹ qin² ji³ deg¹.",
          mandarin: "就讓我上附近那家恆生取點兒現錢。",
          audio: ""
        },
        {
          cantonese: "使乜特登行一趟啫，轆咭都得㗎。",
          pinyin: "Sei²med¹ deg⁶deng¹ hang⁴ yed¹ tong³ zé¹, lug¹kad¹ dou¹ deg¹ ga³.",
          mandarin: "犯不着特意跑一趟，刷卡不行嗎？",
          audio: ""
        },
        {
          cantonese: "係就係，之不過轆咭就冇折頭㗎喇。",
          pinyin: "Hei⁶ zeo⁶ hei⁶, ji¹bed¹guo³ lug¹kad¹ zeo⁶ mou⁵ jid³teo⁴ ga³la³.",
          mandarin: "倒也是，不過刷卡就沒有打折優惠了。",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 6-2.mp3、6-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "衫", pinyin: "sam¹", meaning: "衣服，尤指上衣", audio: "" },
          { word: "咁", pinyin: "gem³", meaning: "〔副詞〕這麼、那麼（表示程度）", audio: "" },
          { word: "㗎", pinyin: "ga³", meaning: "〔語氣詞〕用於句末，表示肯定", audio: "" },
          { word: "撞啱", pinyin: "zong⁶ngam¹", meaning: "碰巧", audio: "" },
          { word: "成", pinyin: "séng⁴", meaning: "與數詞連用，表示差不多、略為超過", audio: "" },
          { word: "文", pinyin: "men¹", meaning: "塊錢", audio: "" },
          { word: "仲要", pinyin: "zung⁶yiu³", meaning: "還得（表示強調）", audio: "" },
          { word: "抵", pinyin: "dei²", meaning: "值", audio: "" },
          { word: "不如……吖", pinyin: "bed¹yu⁴ …… a¹", meaning: "呼應結構，用於句子首尾，表示建議", audio: "" },
          { word: "放工", pinyin: "fong³gung¹", meaning: "下班", audio: "" },
          { word: "一齊", pinyin: "yed¹cei⁴", meaning: "一塊兒", audio: "" },
          { word: "瞄", pinyin: "miu¹", meaning: "看看（尤指快速環視）", audio: "" },
          { word: "冇乜", pinyin: "mou⁵med¹", meaning: "用於名詞前面，表示數量不足", audio: "" },
          { word: "等……至得", pinyin: "deng² …… ji³ deg¹", meaning: "呼應結構，用於句子首尾，表示需要做某事", audio: "" },
          { word: "使乜", pinyin: "sei²med¹", meaning: "犯不着", audio: "" },
          { word: "特登", pinyin: "deg⁶deng¹", meaning: "〔副詞〕特意", audio: "" },
          { word: "都得", pinyin: "dou¹deg¹", meaning: "用於句末，表示某動作行為可行", audio: "" },
          { word: "係就係", pinyin: "hei⁶ zeo⁶ hei⁶", meaning: "話雖如此（表示讓步）", audio: "" },
          { word: "之不過", pinyin: "ji¹bed¹guo³", meaning: "不過（「之」為古漢語殘留，粵語通用）", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：購物與貨幣",
            layout: "grid",
            items: [
              { word: "港幣／港紙", pinyin: "gong²bei⁶ / gong²ji²", meaning: "", audio: "" },
              { word: "人民幣", pinyin: "yen⁴men⁴bei⁶", meaning: "", audio: "" },
              { word: "美金", pinyin: "méi⁵gem¹", meaning: "", audio: "" },
              { word: "毫子", pinyin: "hou⁴ji²", meaning: "角", audio: "" },
              { word: "大減價", pinyin: "dai⁶gam²ga³", meaning: "", audio: "" },
              { word: "銀行", pinyin: "ngen⁴hong⁴", meaning: "", audio: "" },
              { word: "存摺", pinyin: "qun⁴jib³", meaning: "", audio: "" },
              { word: "平", pinyin: "péng⁴", meaning: "便宜", audio: "" },
              { word: "生意", pinyin: "sang¹yi³", meaning: "", audio: "" },
              { word: "舖頭", pinyin: "pou³teo²", meaning: "商店", audio: "" }
            ]
          },
          {
            category: "（二）句子",
            layout: "sentences",
            items: [
              {
                cantonese: "我個妹至鍾意行街買嘢。",
                pinyin: "Ngo⁵ go³ mui² ji³ zung¹yi³ hang⁴gai¹ mai⁵yé⁵.",
                mandarin: "我妹妹最喜歡逛街買東西。",
                audio: ""
              },
              {
                cantonese: "佢係逢商場必入。",
                pinyin: "Kêu⁵ hei⁶ fung⁴ sêng¹cêng⁴ bid¹ yeb⁶.",
                mandarin: "她什麼商場都要進去。",
                audio: ""
              },
              {
                cantonese: "撞啱大減價，就去掃貨。",
                pinyin: "Zong⁶ngam¹ dai⁶gam²ga³, zeo⁶ hêu³ sou³fo³.",
                mandarin: "碰上大甩賣，就使勁買。",
                audio: ""
              },
              {
                cantonese: "係又買，唔係又買。",
                pinyin: "Hei⁶ yeo⁶ mai⁵, m⁴ hei⁶ yeo⁶ mai⁵.",
                mandarin: "合適的買，不合適的也買。",
                audio: ""
              },
              {
                cantonese: "我都數唔晒佢有幾多對鞋，幾多個手袋。",
                pinyin: "Ngo⁵ dou¹ sou² m⁴ sai³ kêu⁵ yeo⁵ géi²do¹ dêu³ hai⁴, géi²do¹ go³ seo²doi².",
                mandarin: "我也數不清她有多少雙鞋子，多少個包。",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）「件衫」",
          explanation: "在粵語的名詞性結構中，指示詞「呢」、「嗰」往往可以省略，而它們在普通話相應的「這」、「那」則不能省略。",
          bullets: [
            "衫 → 件衫 → 件衫係佢嘅（這／那件衣服是他的）",
            "書 → 本書 → 本書係佢嘅（這／那本書是他的）",
            "公司 → 間公司 → 間公司係佢嘅（這／那家公司是他的）"
          ]
        },
        {
          title: "（二）用「成」表示數量",
          subBlocks: [
            {
              subtitle: "1. 「成」＋數詞（非整數有零頭時相當於「整整」；整數無零頭時相當於「上／差不多」）",
              pairs: [
                { cantonese: "呢件衫成三百幾文㗎。", mandarin: "這件上衣要整整三百多塊呀。" },
                { cantonese: "去北京一個禮拜要成四千幾文㗎。", mandarin: "到北京一個星期要整整四千多元呀。" },
                { cantonese: "呢件衫成三百文咁貴，唔買嘞。", mandarin: "這件上衣上三百塊那麼貴，不買嘍。" },
                { cantonese: "去北京一個禮拜要成四千文咁貴，唔去嘞。", mandarin: "到北京一個星期要差不多四千塊那麼貴，不去嘍。" }
              ]
            },
            {
              subtitle: "2. 「成」＋表數量意念的名詞（相當於「整整」）",
              pairs: [
                { cantonese: "我等咗佢成日。", mandarin: "我等了他整整一天。" },
                { cantonese: "我身體唔好，成晚冇瞓（fen³）。", mandarin: "我身體不好，整宿沒睡。" },
                { cantonese: "要行成條街㗎。", mandarin: "要走整整一條街（那麼遠）啊！" }
              ]
            }
          ]
        },
        {
          title: "（三）「好抵」",
          explanation: "「好抵」是一種省略結構，省略成分可根據上下文補出。課文中的「好抵」指「好抵買」（很值得買）。",
          cards: [
            { term: "好抵食", desc: "指飯菜、食品等物美價廉。" },
            { term: "好抵去", desc: "指不虛此行。" },
            { term: "好抵玩", desc: "指費用相宜、安排滿意的旅行或活動等。" }
          ]
        },
        {
          title: "（四）「不如」",
          explanation: "普通話的「不如」多表示「比不上」或與「與其」配對；粵語的「不如」一般單獨使用，委婉地表示建議。",
          pairs: [
            { cantonese: "（佢身體唔好，）不如我哋一齊去睇下佢吖！", mandarin: "（他身體不好，）不如我們一起去看看他嘍！" },
            { cantonese: "（佢咁忙，）不如我哋去幫下佢吖！", mandarin: "（他那麼忙，）不如我們去幫他個忙嘍！" },
            { cantonese: "（佢唔識路，）不如我哋帶佢去吖！", mandarin: "（他不懂路，）不如我們領他去嘍！" }
          ]
        },
        {
          title: "（五）「……至得」",
          explanation: "後置於短句末尾，表示實現某種結果的必須條件，相當於普通話裏的「才行」。",
          pairs: [
            { cantonese: "呢件事（xi⁶）要搵佢至得。", mandarin: "這件事要請他才行。" },
            { cantonese: "呢件事，要等佢返嚟至得。", mandarin: "這件事，要等他回來才行。" },
            { cantonese: "呢件事，要打電話問佢至得。", mandarin: "這件事，要打電話問他才行。" }
          ]
        },
        {
          title: "（六）「都」",
          explanation: "粵語的「都」包含了普通話「都」和「也」兩種用法，在口語中粵語是不用「也」字的。",
          subBlocks: [
            {
              subtitle: "1. 翻譯成普通話的「也」",
              pairs: [
                { cantonese: "佢都識李小姐。", mandarin: "他也認識李小姐。" },
                { cantonese: "我都好忙。", mandarin: "我也很忙。" },
                { cantonese: "搵第二個都得。", mandarin: "找別人也行。" }
              ]
            },
            {
              subtitle: "2. 翻譯成普通話的「都」",
              pairs: [
                { cantonese: "佢哋都返嚟嘞。", mandarin: "他們都回來了。" },
                { cantonese: "佢哋都肥咗啲。", mandarin: "他們都胖了些。" },
                { cantonese: "佢哋都住喺灣仔。", mandarin: "他們都住在灣仔。" }
              ]
            }
          ]
        },
        {
          title: "（七）「係就係」",
          explanation: "表示讓步、預示轉折：先承認上文所述事實，再引出不一致的情況，相當於普通話副詞「倒（dào）」。",
          pairs: [
            { cantonese: "我係就係識佢，不過唔係幾熟（sug⁶）。", mandarin: "我跟他認識倒是認識，就是不太熟。" },
            { cantonese: "件衫係就係幾靚，不過一啲都唔平。", mandarin: "那件衣服倒是挺好看，就是價錢貴了點。" },
            { cantonese: "佢係就係想去，不過唔想一個人去。", mandarin: "他倒想去，就是不想一個人去。" }
          ]
        }
      ],

      // 五（一）語音講解：韻母（丙）（預留 6-4.mp3 時間軸）
      phonetics: {
        topic: "韻母（丙）",
        fullAudio: "",
        chart: [
          { symbol: "ê", char: "（靴）", ipa: "單元音", audio: "" },
          { symbol: "êu", char: "（最）", ipa: "-ü 韻尾", audio: "" },
          { symbol: "ên", char: "（津）", ipa: "-n 韻尾", audio: "" },
          { symbol: "êng", char: "（香）", ipa: "-ng 韻尾", audio: "" },
          { symbol: "u", char: "烏", ipa: "單元音", audio: "" },
          { symbol: "ui", char: "回", ipa: "-i 韻尾", audio: "" },
          { symbol: "un", char: "碗", ipa: "-n 韻尾", audio: "" },
          { symbol: "ung", char: "甕", ipa: "-ng 韻尾", audio: "" }
        ],
        chartFootnote: "* 例字外加「（ ）」的，只取其韻母。",
        note: "粵語的 ê 音普通話中沒有，發音與普通話的 ê（如「欸」）讀作圓唇時差不多。u 音在普通話及粵語中大致相同，但用 u 開頭的韻母 ui、un 與漢語拼音中的 ui (uei)、un (uen) 並不一樣；ung 韻母中的 u 元音較短、開口度較大，發音近似漢語拼音中的 ong。",
        examples: [
          { label: "(1) ê", words: [{ word: "（長）靴", pinyin: "(cêng⁴)hê¹", audio: "" }, { word: "瀡（滑梯）", pinyin: "sê⁴(wad⁶tei¹)", audio: "" }] },
          { label: "(2) êu", words: [{ word: "追隨", pinyin: "zêu¹cêu⁴", audio: "" }, { word: "累贅", pinyin: "lêu⁶zêu⁶", audio: "" }] },
          { label: "(3) ên", words: [{ word: "論盡", pinyin: "lên⁶zên⁶", audio: "" }, { word: "遵循", pinyin: "zên¹cên⁴", audio: "" }] },
          { label: "(4) êng", words: [{ word: "商場", pinyin: "sêng¹cêng⁴", audio: "" }, { word: "張揚", pinyin: "zêng¹yêng⁴", audio: "" }] },
          { label: "(5) u", words: [{ word: "夫婦", pinyin: "fu¹fu⁵", audio: "" }, { word: "辜負", pinyin: "gu¹fu⁶", audio: "" }] },
          { label: "(6) ui", words: [{ word: "妹妹", pinyin: "mui⁴mui²", audio: "" }, { word: "徘徊", pinyin: "pui⁴wui⁴", audio: "" }] },
          { label: "(7) un", words: [{ word: "判官", pinyin: "pun³gun¹", audio: "" }, { word: "盆滿缽滿", pinyin: "pun⁴mun⁵-bud³mun⁵", audio: "" }] },
          { label: "(8) ung", words: [{ word: "通風", pinyin: "tung¹fung¹", audio: "" }, { word: "縱容", pinyin: "zung³yung⁴", audio: "" }] }
        ],
        contrasts: [
          {
            title: "ê — êu 對比",
            pairs: [
              { text: "靴 hê¹ — 虛 hêu¹", audio: "" },
              { text: "（zê¹） — 追 zêu¹", audio: "" },
              { text: "瀡 sê⁴ — 誰 sêu⁴", audio: "" }
            ]
          },
          {
            title: "ê — ên 對比",
            pairs: [
              { text: "瀡 sê⁴ — 臣 sên⁴", audio: "" },
              { text: "（zê¹） — 樽 zên¹", audio: "" },
              { text: "（cê¹） — 春 cên¹", audio: "" }
            ]
          },
          {
            title: "u — ui 對比",
            pairs: [
              { text: "夫 fu¹ — 灰 fui¹", audio: "" },
              { text: "富 fu³ — 悔 fui³", audio: "" },
              { text: "胡 wu⁴ — 回 wui⁴", audio: "" },
              { text: "戶 wu⁶ — 會 wui⁶", audio: "" }
            ]
          },
          {
            title: "u — un 對比",
            pairs: [
              { text: "夫 fu¹ — 歡 fun¹", audio: "" },
              { text: "姑 gu¹ — 官 gun¹", audio: "" },
              { text: "固 gu³ — 罐 gun³", audio: "" },
              { text: "戶 wu⁶ — 換 wun⁶", audio: "" }
            ]
          }
        ],
        drills: {
          lessonWords: [
            { word: "一張", pinyin: "yed¹ zêng¹" },
            { word: "窗口", pinyin: "cêng¹heo²" },
            { word: "一樽", pinyin: "yed¹ zên¹" },
            { word: "換個位", pinyin: "wun⁶ go³ wei²" },
            { word: "兩罐", pinyin: "lêng⁵ gun³" }
          ],
          extra: [
            {
              text: "老楊幫梁仔同新娘影番兩張相。",
              pinyin: "Lou⁵ Yêng² bong¹ Lêng²zei² tung⁴ sen¹nêng² ying²fan¹ lêng⁵ zêng¹ sêng²."
            },
            {
              text: "得賠巨款，盆滿缽滿。",
              pinyin: "Deg¹ pui⁴ gêu⁶fun², pun⁴mun⁵-bud³mun⁵."
            },
            {
              text: "好悶 ／ 好攰 ／ 好蠢 ／ 好衰 ／ 好脆 ／ 好香 ／ 好霉",
              pinyin: "hou² mun⁶ ／ hou² gui⁶ ／ hou² cên² ／ hou² sêu¹ ／ hou² cêu³ ／ hou² hêng¹ ／ hou² mui⁴"
            }
          ]
        }
      },

      // 五（二）語法講解：算錢表達法（以卡片組呈現，不使用表格）
      grammar: [
        {
          title: "算錢表達法",
          explanation: "粵語與普通話的貨幣單位及習慣說法對照如下（對應的金額翻譯練習已置於「練習朗讀」分頁）：",
          cardsTitle: "1. 貨幣單位名稱對照",
          cards: [
            { term: "文、個（銀錢）", mandarin: "元、塊" },
            { term: "毫、毫子", mandarin: "角、毛" },
            { term: "仙", mandarin: "分" }
          ],
          subBlocks: [
            {
              subtitle: "2. 習慣說法對照",
              pairs: [
                { cantonese: "兩文 ／ 兩個銀錢", mandarin: "二元 ／ 兩塊錢" },
                { cantonese: "十文五毫", mandarin: "十元五角" },
                { cantonese: "十個半（bun³）", mandarin: "十塊半" }
              ]
            }
          ]
        }
      ],

      // 五（三）粵語趣談
      cultureNote: {
        title: "「撳」與「掃」",
        content: "1. 動詞「撳」（gem⁶）：大致上與「按」對等，如「撳鐘」（按鈴）、「撳佢個頭落水」（把他的頭按在水裏）。但用在理財方面則需要注意，「撳錢」指到自動櫃員機用提款卡／信用卡按密碼取錢，如「撳唔到錢」（取不了錢）、「撳咗三千文」（取了三千塊錢），特有義是「取（錢）」。\n\n2. 動詞「掃」：有一形象的用法表示「甩」，如「嬲到將枱面嘅嘢掃晒落地」（氣得把桌面的東西統統甩在地上）、「將枱面嘅嘢掃埋一邊」（把桌面的東西迅速地挪到一旁）。動詞組合「掃貨」指大量採購，而「掃街」則指打掃街道，「做掃街」指做街道清潔工。"
      },

      // 六、傳意項目介紹（上編無此項）
      communicative: {
        topic: "",
        items: []
      },

      // 六、練習（第 1、2 題為即時批改填字互動）
      exerciseGroups: [
        {
          title: "（一）試根據下列各組粵語注音，正確指出所屬詞語",
          instruction: "在框內輸入對應的漢字詞語，填完後點擊「檢查答案」。",
          type: "fill-word",
          items: [
            { prompt: "gun³guen¹", answer: "冠軍", accept: ["冠軍", "冠军"] },
            { prompt: "pui⁴bun⁶", answer: "陪伴", accept: ["陪伴"] },
            { prompt: "zên²hêu²", answer: "准許", accept: ["准許", "准许"] },
            { prompt: "zêng⁶fu¹", answer: "丈夫", accept: ["丈夫"] },
            { prompt: "lêng⁵pui⁵", answer: "兩倍", accept: ["兩倍", "两倍"] },
            { prompt: "fun¹zêu⁶", answer: "歡聚", accept: ["歡聚", "欢聚"] }
          ]
        },
        {
          title: "（二）先正確讀出下列句子，然後把各字的正確聲韻填入框中",
          instruction: "如：通（tung¹），聲韻為 tung。（免填聲調數字；可複製特殊元音：ê）",
          type: "fill-char",
          sentences: [
            {
              label: "佢（5）為（6）香（1）港（2）文（4）化（3）中（1）心（1）繪（2）製（3）舞（5）台（4）背（3）景（2）。",
              chars: [
                { char: "佢", answer: "kêu", pinyin: "kêu⁵" },
                { char: "為", answer: "wei", pinyin: "wei⁶" },
                { char: "香", answer: "hêng", pinyin: "hêng¹" },
                { char: "港", answer: "gong", pinyin: "gong²" },
                { char: "文", answer: "men", pinyin: "men⁴" },
                { char: "化", answer: "fa", pinyin: "fa³" },
                { char: "中", answer: "zung", pinyin: "zung¹" },
                { char: "心", answer: "sem", pinyin: "sem¹" },
                { char: "繪", answer: "kui", pinyin: "kui²" },
                { char: "製", answer: "zei", pinyin: "zei³" },
                { char: "舞", answer: "mou", pinyin: "mou⁵" },
                { char: "台", answer: "toi", pinyin: "toi⁴" },
                { char: "背", answer: "bui", pinyin: "bui³" },
                { char: "景", answer: "ging", pinyin: "ging²" }
              ]
            }
          ]
        },
        {
          title: "（三）辨音練習（êu 韻母同音字）",
          instruction: "請準確讀出下列 êu 韻母的各組同音字。",
          type: "contrast",
          pairs: ["聚 — 罪", "趣 — 翠", "需 — 雖", "徐 — 隨", "絮 — 睡"],
          items: [
            { char: "聚", pinyin: "zêu⁶", words: ["聚餐", "團聚"] },
            { char: "趣", pinyin: "cêu³", words: ["趣事", "興趣"] },
            { char: "需", pinyin: "sêu¹", words: ["需要", "需求"] },
            { char: "徐", pinyin: "Cêu⁴", words: ["徐先生", "徐小姐"] },
            { char: "絮", pinyin: "sêu⁶", words: ["花絮", "絮絮不休"] }
          ]
        },
        {
          title: "（四）算錢表達法對譯練習",
          instruction: "將以下普通話金額譯成粵語說法，再點擊核對參考答案。",
          type: "reveal",
          items: [
            { question: "七塊九", answer: "七文九（毫）／ 七個九" },
            { question: "十來塊", answer: "十零文" },
            { question: "百多塊", answer: "百零文 ／ 百幾文" },
            { question: "上千塊", answer: "成千文" },
            { question: "八十四塊七毛五", answer: "八呀四文七毫半 ／ 八呀四個七毫五" }
          ]
        },
        {
          title: "（五）快速問答與替換練習",
          instruction: "按分組口頭作答或替換詞語造句。",
          type: "reveal",
          items: [
            { question: "【喺邊度】你喺邊度打電話呀？／ 你喺邊度搵到李先生呀？／ 你喺邊度買到呢本書呀？／ 你喺邊度識佢呀？" },
            { question: "【攞】你嚟攞乜嘢呀？／ 你想攞乜嘢走呀？／ 你去嗰度想攞啲乜嘢嚟呀？" },
            { question: "【疑問詞】你件衫喺邊度買㗎？／ 喺邊間百貨公司呀？／ 幾多錢買嚟㗎？／ 原價係幾多呀？／ 打咗幾多折呀？／ 你幾點返工㗎？／ 放咗工做乜嘢呀？" },
            {
              question: "【替換練習 1】件衫咁貴／咁平，唔好／快啲買啦！ → 試替換為「條路（咁遠／咁近，去）」及「佢（咁忙／咁得閒，搵佢）」",
              answer: "條路咁遠，唔好去啦！／ 條路咁近，快啲去啦！\n佢咁忙，唔好搵佢啦！／ 佢咁得閒，快啲搵佢啦！"
            },
            {
              question: "【替換練習 2】問：喺邊間（舖頭／公司／房）？",
              answer: "答：喺呢間。／ 嗰間。／ 右手便嗰間。／ 前便嗰間。／ 對面嗰間。"
            }
          ]
        }
      ],

      // 七、粵字辨認
      cantoneseChars: [
        { char: "咁", pinyin: "gem³", examples: ["咁好", "咁肥", "咁瘦", "咁高興"] },
        { char: "靚", pinyin: "léng³", examples: ["佢個人好靚", "佢件衫好靚"] },
        { char: "文", pinyin: "men¹", examples: ["十文", "十零文", "十幾文", "幾十文"] },
        { char: "撳", pinyin: "gem⁶", examples: ["撳機攞錢", "撳鐘叫門（mun⁴）"] }
      ],

      // 八、短文朗讀（預留 6-5.mp3）
      reading: {
        title: "短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "呢排銅鑼灣廣場大減價，全場八折。我哋放咗工一齊去掃貨。啲衫真係好靚，打咗折真係好抵。仲有好多新款嘅鞋呀，手袋呀，化妝品呀……唔買直情覺得對自己唔住。唔淨只買畀自己，仲買畀屋企人，買畀朋友。買到大家都唔記得返屋企食飯。要等老公打電話嚟催至識得收手。計下條數，大家係噉意使咗三四千文。",
            audio: ""
          }
        ]
      }
    },

    // ==================== 第 07 課：交通（已完整填寫） ====================
    {
      id: 7,
      part: "上編",
      title: "交通",
      pinyinTitle: "Gao¹ tung¹",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "我哋撳鐘落車啦。——唔該，借歪。",
        pinyin: "Ngo⁵déi⁶ gem⁶zung¹ log⁶cé¹ la¹. — M⁴goi¹, zé³mé².",
        mandarin: "我們按鈴下車吧。——勞駕，借光。"
      },

      // 一、課文與普通話對譯（預留 7-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "弊嘞，搭錯咗車嘞。",
          pinyin: "Bei⁶ lag³, dab³ co³zo² cé¹ lag³.",
          mandarin: "糟了，坐錯車了。",
          audio: ""
        },
        {
          cantonese: "快啲撳鐘落車啦。",
          pinyin: "Fai³ di¹ gem⁶zung¹ log⁶cé¹ la¹.",
          mandarin: "快點兒按鈴下車吧。",
          audio: ""
        },
        {
          cantonese: "唔該，借歪，我哋落車。",
          pinyin: "M⁴goi¹, zé³mé², ngo⁵déi⁶ log⁶cé¹.",
          mandarin: "勞駕勞駕，咱們下車。",
          audio: ""
        },
        {
          cantonese: "去赤柱要坐六號車，唔知點解上咗架十五號添。",
          pinyin: "Hêu³ Cég³qu⁵ yiu³ co⁵ lug⁶ hou⁶ cé¹, m⁴ ji¹ dim²gai² sêng⁵zo² ga³ seb⁶ng⁵ hou⁶ tim¹.",
          mandarin: "上赤柱得坐六路汽車，怎麼會上了這十五路的呢？",
          audio: ""
        },
        {
          cantonese: "呢度係邊度嚟㗎？行番轉頭啦。",
          pinyin: "Ni¹dou⁶ hei⁶ bin¹dou⁶ lei⁴ ga³? Hang⁴ fan¹jun³teo⁴ la¹.",
          mandarin: "這是哪兒？往回走吧。",
          audio: ""
        },
        {
          cantonese: "行乜嘢吖，日頭咁猛，坐的士罷啦。",
          pinyin: "Hang⁴ med¹yé⁵ a¹, yed⁶teo² gem³ mang⁵, co⁵ dig¹xi² ba²la¹.",
          mandarin: "走什麼呀？太陽正毒，打的得了。",
          audio: ""
        },
        {
          cantonese: "坐的士好重皮嘅喎。",
          pinyin: "Co⁵ dig¹xi² hou² cung⁵péi² gé³wo³.",
          mandarin: "打的挺貴的。",
          audio: ""
        },
        {
          cantonese: "吓，有 van 仔嚟，四個人卅呀幾文搞掂。",
          pinyin: "Ha¹, yeo⁵ wén¹zei² lei⁴, séi³ go³ yen⁴ sa¹a⁶ géi² men¹ gao²dim⁶.",
          mandarin: "瞧，有小巴來，四個人三十來塊錢就行了。",
          audio: ""
        },
        {
          cantonese: "唔該前便六號車站有落。",
          pinyin: "M⁴goi¹ qin⁴bin⁶ lug⁶ hou⁶ cé¹zam⁶ yeo⁵ log⁶.",
          mandarin: "勞駕前面六路車站停一下。",
          audio: ""
        },
        {
          cantonese: "呢次睇定啲先至好上車喇。",
          pinyin: "Ni¹ qi³ tei² ding⁶di¹ xin¹ji³ hou² sêng⁵cé¹ la³.",
          mandarin: "這回可要留點兒神才上車啊！",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 7-2.mp3、7-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "弊嘞", pinyin: "bei⁶lag³", meaning: "〔嘆詞〕糟糕", audio: "" },
          { word: "搭錯車", pinyin: "dab³co³ cé¹", meaning: "坐錯車", audio: "" },
          { word: "撳鐘", pinyin: "gem⁶zung¹", meaning: "按鈴", audio: "" },
          { word: "落車", pinyin: "log⁶cé¹", meaning: "下車", audio: "" },
          { word: "唔該", pinyin: "m⁴goi¹", meaning: "勞駕", audio: "" },
          { word: "借歪", pinyin: "zé³mé²", meaning: "〔客套語〕借光（用於請別人讓路）", audio: "" },
          { word: "號", pinyin: "hou⁶", meaning: "路（指公共交通路線）", audio: "" },
          { word: "唔知點解", pinyin: "m⁴ ji¹ dim²gai²", meaning: "不知為什麼", audio: "" },
          { word: "架", pinyin: "ga³", meaning: "〔量詞〕輛", audio: "" },
          { word: "添", pinyin: "tim¹", meaning: "〔語氣詞〕呢（表示詰責）", audio: "" },
          { word: "行番轉頭", pinyin: "hang⁴ fan¹jun³teo⁴", meaning: "往回走", audio: "" },
          { word: "猛", pinyin: "mang⁵", meaning: "猛烈", audio: "" },
          { word: "喺", pinyin: "hei²", meaning: "〔介詞〕打；從（表示處所的起點）", audio: "" },
          { word: "卅呀幾文", pinyin: "sa¹a⁶ géi² men¹", meaning: "三十來塊錢", audio: "" },
          { word: "吓", pinyin: "ha¹", meaning: "〔嘆詞〕瞧；喲（表示驚訝）", audio: "" },
          { word: "軓／van 仔", pinyin: "wén¹zei²", meaning: "〔外來音譯詞〕小型公共汽車，又簡稱「小巴」", audio: "" },
          { word: "緊", pinyin: "gen²", meaning: "〔體貌助詞〕表示進行", audio: "" },
          { word: "呢次", pinyin: "ni¹ qi³", meaning: "這次；這回", audio: "" },
          { word: "睇定啲", pinyin: "tei²ding⁶ di¹", meaning: "看準點兒；留點神", audio: "" },
          { word: "先至（好）", pinyin: "xin¹ji³ (hou²)", meaning: "〔副詞〕才", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：交通工具與乘車",
            layout: "grid",
            items: [
              { word: "逼車", pinyin: "big¹cé¹", meaning: "擠車", audio: "" },
              { word: "轉車", pinyin: "jun³cé¹", meaning: "倒車（dǎochē）", audio: "" },
              { word: "塞車", pinyin: "seg¹cé¹", meaning: "堵車", audio: "" },
              { word: "電車", pinyin: "din⁶cé¹", meaning: "", audio: "" },
              { word: "火車", pinyin: "fo²cé¹", meaning: "", audio: "" },
              { word: "隧巴", pinyin: "sêu⁶ba¹", meaning: "行走路線通過海底隧道的公共汽車", audio: "" },
              { word: "買飛", pinyin: "mai⁵féi¹", meaning: "買票", audio: "" },
              { word: "儲值飛", pinyin: "qu⁵jig⁶féi¹", meaning: "儲值車票", audio: "" },
              { word: "八達通", pinyin: "bad³dad⁶tung¹", meaning: "香港通用的智能卡付費系統", audio: "" },
              { word: "排隊上車", pinyin: "pai⁴dêu² sêng⁵cé¹", meaning: "", audio: "" },
              { word: "繁忙時間", pinyin: "fan⁴mong⁴ xi⁴gan³", meaning: "〔交通〕高峰時間", audio: "" }
            ]
          },
          {
            category: "（二）句子",
            layout: "sentences",
            items: [
              {
                cantonese: "我住慣住熟北角。",
                pinyin: "Ngo⁵ ju⁶guan³ ju⁶sug⁶ Beg¹gog¹.",
                mandarin: "我住慣北角，非常熟悉了。",
                audio: ""
              },
              {
                cantonese: "落樓行幾步就有電車搭。",
                pinyin: "Log⁶leo² hang⁴ géi² bou⁶ zeo⁶ yeo⁵ din⁶cé¹ dab³.",
                mandarin: "離家走幾步就可以乘搭電車。",
                audio: ""
              },
              {
                cantonese: "再行出去有巴士、地鐵同埋 van 仔。",
                pinyin: "Zoi³ hang⁴ cêd¹hêu³ yeo⁵ ba¹xi², déi⁶tid³ tung⁴mai⁴ wén¹zei².",
                mandarin: "再往前走一點兒，有巴士、地鐵和小巴。",
                audio: ""
              },
              {
                cantonese: "夜夜返屋企都冇有怕。",
                pinyin: "Yé²yé⁶ fan¹ ug¹kéi² dou¹ mou⁵ yeo⁵ pa³.",
                mandarin: "無論多晚回家也用不着擔心。",
                audio: ""
              },
              {
                cantonese: "出到碼頭嗰便，仲有機場巴士搭添。",
                pinyin: "Cêd¹ dou³ ma⁵teo⁴ go²bin⁶, zung⁶ yeo⁵ géi¹cêng⁴ ba¹xi² dab³ tim¹.",
                mandarin: "走到碼頭那邊，還有往機場的巴士服務。",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）「點解」",
          subBlocks: [
            {
              subtitle: "1. 按字面意義為「怎樣解釋」，可拆開組成習慣說話",
              pairs: [
                { cantonese: "呢個字點解？", mandarin: "這個字是什麼意思？" },
                { cantonese: "呢個字係咁解。", mandarin: "這個字的意思是這樣的。" }
              ]
            },
            {
              subtitle: "2. 轉化為特指疑問詞：「為什麼」",
              pairs: [
                { cantonese: "點解佢唔嚟？", mandarin: "為什麼他不來？" },
                { cantonese: "唔知點解佢唔嚟。", mandarin: "不知為什麼他不來。" }
              ]
            },
            {
              subtitle: "3. 「唔知點解」也可表示不可理喻的事情",
              pairs: [
                { cantonese: "噉都有嘅？真係唔知點解。", mandarin: "這樣的事情也會發生？真不明白。" }
              ]
            }
          ]
        },
        {
          title: "（二）「添」",
          subBlocks: [
            {
              subtitle: "1. 基本義表示附加，往往跟副詞「再」連用",
              pairs: [
                { cantonese: "（再）等兩分鐘添。", mandarin: "再多等兩分鐘吧。" },
                { cantonese: "打個電話畀佢添。", mandarin: "再撥一個電話給他。" }
              ]
            },
            {
              subtitle: "2. 表示輕微的詰責或懊惱",
              desc: "言下之意是「如果我早知他在這兒，我就不會做某事」。",
              pairs: [
                { cantonese: "我唔知佢喺度添。", mandarin: "我不知道他在這兒。" }
              ]
            }
          ]
        },
        {
          title: "（三）「去」",
          explanation: "粵語動詞「去」表示趨向，跟目的地的語彙結合一般是動賓式；在普通話裏則須用「到＋目的地＋去」構成偏正關係。",
          pairs: [
            { cantonese: "去灣仔 ／ 去公司", mandarin: "到灣仔去 ／ 到公司去" }
          ]
        },
        {
          title: "（四）「卅呀文」（數詞合音與墊字）",
          explanation: "粵語數詞從二十開始因合音有明顯變化：「二十」合音讀「廿（ya⁶）」；「四十」至「九十」中的「十」可唸成 a⁶（正式行文仍作「十」）；「三十」讀作 sa¹a⁶，可寫作「卅」，「三十一」仍保留 sa¹a⁶yed¹，故作「卅呀一」。",
          pairs: [
            { cantonese: "廿（ya⁶）一", mandarin: "二十一" },
            { cantonese: "卅（sa¹a⁶）七", mandarin: "三十七" },
            { cantonese: "卅（sa¹a⁶）九個四", mandarin: "三十九塊四" },
            { cantonese: "五呀（ng⁵a⁶）五間屋", mandarin: "五十五間房子" }
          ]
        },
        {
          title: "（五）「上／落」",
          explanation: "粵語表趨向的動詞「上」和「落」，與普通話的「上」和「下」用法並不完全一致。",
          subBlocks: [
            {
              subtitle: "1. 一致的情況",
              pairs: [
                { cantonese: "上班／落班；上樓／落樓；上車／落車", mandarin: "上班／下班；上樓／下樓；上車／下車" }
              ]
            },
            {
              subtitle: "2. 不一致的情況（往高處或北面用「上」，往低處或南面用「落」）",
              pairs: [
                { cantonese: "上去山頂（déng²）", mandarin: "上山頂去（香港本地大多專指太平山山頂）" },
                { cantonese: "落返嚟灣仔", mandarin: "回到灣仔去" },
                { cantonese: "上去廣州（Guong²zeo¹）", mandarin: "上廣州去" },
                { cantonese: "落返嚟香港", mandarin: "回到香港來" }
              ]
            }
          ]
        },
        {
          title: "（六）「嘅」",
          subBlocks: [
            {
              subtitle: "1. 構成「嘅」字短語，修飾名詞",
              pairs: [
                { cantonese: "佢嘅名 ／ 下晝嘅會", mandarin: "他的名字 ／ 下午的會" },
                { cantonese: "（佢哋）搭嘅車 ／ 貴嘅嘢", mandarin: "（他們）坐的車 ／ 貴的東西" }
              ]
            },
            {
              subtitle: "2. 構成「嘅」字短語，代替名詞",
              pairs: [
                { cantonese: "搭車嘅喺呢度排隊。", mandarin: "坐車的在這兒排隊。" },
                { cantonese: "呢兩件衫，大嘅九十文，細嘅七十文。", mandarin: "這兩件衣服，大的九十塊錢，小的七十塊錢。" },
                { cantonese: "佢搭嘅係十號車。", mandarin: "他坐的是十路汽車。" },
                { cantonese: "佢講嘅我聽唔明。", mandarin: "他講的我聽不明白。" }
              ]
            }
          ]
        },
        {
          title: "（七）「先至（好）」",
          explanation: "與普通話的「才」用法相仿，表示只有在某種條件、原因或目的下才怎麼樣。對比第六課「……至得」（一般置於句末），「先至（好）」既可置於句末表強調，也可與動詞連用。",
          pairs: [
            { cantonese: "噉先至好。", mandarin: "這才好呢。" },
            { cantonese: "你幫我問候佢先至好。", mandarin: "你想着點兒替我問他好。" },
            { cantonese: "你打咗電話先至好去搵佢呀。（表條件）", mandarin: "你打了電話才好去找他。" },
            { cantonese: "你搵唔到王先生先至好搵李小姐呀。（表原因）", mandarin: "你找不到王先生才好去找李小姐。" }
          ]
        }
      ],

      // 五（一）語音講解：聲調辨別（本課起語音講解無配套錄音）
      phonetics: {
        topic: "聲調辨別",
        fullAudio: "",
        chart: [],
        note: "粵語有九個調，但實際只有六個調值。六個調值之中，陰平（第一聲）、陰上（第二聲）及陽平（第四聲）較容易掌握；其他三個普通話沒有近似調值，因此較難。陰去（第三聲，33）和陽去（第六聲，22）都是平調，陰調較高、陽調較低；而陽上（第五聲，13）是升調，有時易與陰去（33）混淆，要小心分辨。入聲調分陰入（高 5）、中入（中 3）、陽入（低 2），調值與陰平、陰去、陽去相同，只是讀得較短促些。",
        examples: [],
        contrasts: [],
        drills: {
          lessonWords: [
            { word: "搭車", pinyin: "dab³cé¹" },
            { word: "落車", pinyin: "log⁶cé¹" },
            { word: "赤柱", pinyin: "Cég³qu⁵" },
            { word: "六號", pinyin: "lug⁶ hou⁶" },
            { word: "的士", pinyin: "dig¹xi²" }
          ],
          extra: [
            {
              text: "星光熠熠 ／ 升職三級",
              pinyin: "xing¹guong¹ yeb¹yeb¹ ／ xing¹jig¹ sam¹ keb¹"
            },
            {
              text: "送禮過節 ／ 踢跌個罐",
              pinyin: "sung³lei⁵ guo³jid³ ／ tég³did³ go³ gun³"
            },
            {
              text: "私家車 ／ 的士 ／ 保姆車 ／ 貨軓 ／ 輕鐵 ／ 港穗直通車",
              pinyin: "xi¹ga¹cé¹ ／ dig¹xi² ／ bou²mou⁵cé¹ ／ fo³wén¹ ／ hing¹tid³ ／ Gong²-Sêu⁶ jig⁶tung¹cé¹"
            }
          ]
        }
      },

      // 五（二）語法講解：動補結構
      grammar: [
        {
          title: "動補結構（以「定」字為補語）",
          explanation: "動補結構指的是動詞述語與後部補語之間的語義聯繫，用來補充說明動作行為的結果或狀態。本課「睇定啲」中的「定」相當於普通話「看準點兒」中的「準」。",
          subBlocks: [
            {
              subtitle: "1. 「定」字表示「準確，穩當」",
              pairs: [
                { cantonese: "睇定啲", mandarin: "看準點兒" },
                { cantonese: "坐定啲", mandarin: "坐穩點兒" },
                { cantonese: "企定啲", mandarin: "站穩點兒" }
              ]
            },
            {
              subtitle: "2. 「定」字表示「預先」",
              pairs: [
                { cantonese: "問定條路", mandarin: "預先問好路線" },
                { cantonese: "等定佢嚟", mandarin: "早就等着他來" },
                { cantonese: "叫定的士", mandarin: "預先找好出租汽車" },
                { cantonese: "約定啲朋友", mandarin: "預先約好些朋友" },
                { cantonese: "攞定啲錢", mandarin: "預先準備好鈔票" }
              ]
            }
          ]
        }
      ],

      // 五（三）粵語趣談
      cultureNote: {
        title: "「皮」的特殊用法",
        content: "香港粵語的「皮」有兩個讀音及多種特殊用法：\n\n1. 讀 péi⁴：\n（1）等級，一般用於「大一皮」、「細一皮」，如：買個大一皮嘅煲就啱用（買個大點兒的鍋合適）。\n（2）可與別人比較的資質，一般用否定式：你唔係佢嗰皮（你不是他的對手）。\n（3）一塊錢為一皮：食餐飯百零皮喇（吃頓飯百來塊錢吧）。\n（4）「皮費」延伸為經營的正常開支：而家開間公司仔皮費都唔輕（現在經營一家小公司開支可不少）。\n\n2. 變調讀 péi²：\n（1）皮革：個銀包係皮嚟嘅（那錢包是皮子做的）。\n（2）皮衣：你件皮幾多錢？\n（3）用於「重皮」（開銷不少）：去一轉歐洲都幾重皮㗎。\n（4）「收皮」乃坊間口語，即「住口！」。"
      },

      // 六、傳意項目介紹（上編無此項）
      communicative: {
        topic: "",
        items: []
      },

      // 六、練習（第 2、3 題為即時批改填字互動）
      exerciseGroups: [
        {
          title: "（一）試讀下列各組不同聲調的音節，並讀出由這些音節組成的詞語",
          instruction: "先順序練讀六聲調與三入聲音節，再讀出下方詞語。",
          type: "contrast",
          pairs: [
            "wei¹ wei² wei³ wei⁴ wei⁵ wei⁶",
            "fen¹ fen² fen³ fen⁴ fen⁵ fen⁶",
            "sé¹ sé² sé³ sé⁴ sé⁵ sé⁶",
            "yiu¹ yiu² yiu³ yiu⁴ yiu⁵ yiu⁶",
            "hon¹ hon² hon³ hon⁴ hon⁵ hon⁶",
            "xun¹ xun² xun³ xun⁴ xun⁵ xun⁶",
            "geb¹ ／ geb³ ／ geb⁶",
            "bid¹ ／ bid³ ／ bid⁶",
            "jig¹ ／ jig³ ／ jig⁶",
            "bog¹ ／ bog³ ／ bog⁶",
            "log¹ ／ log³ ／ log⁶",
            "jud¹ ／ jud³ ／ jud⁶"
          ],
          items: [
            { char: "必要", pinyin: "bid¹yiu³", words: [] },
            { char: "圍繞", pinyin: "wei⁴yiu⁵", words: [] },
            { char: "積分", pinyin: "jig¹fen¹", words: [] },
            { char: "寒酸", pinyin: "hon⁴xun¹", words: [] },
            { char: "席位", pinyin: "jig⁶wei⁶", words: [] },
            { char: "急瀉", pinyin: "geb¹sé³", words: [] }
          ]
        },
        {
          title: "（二）試根據下列各組粵語注音，正確指出所屬詞語",
          instruction: "注意三組聲調對比詞，在框內輸入對應詞語後點擊「檢查答案」。",
          type: "fill-word",
          items: [
            { prompt: "yêg³cug¹", answer: "約束", accept: ["約束", "约束"] },
            { prompt: "fug¹héi³", answer: "福氣", accept: ["福氣", "福气"] },
            { prompt: "yi¹xig⁶", answer: "衣食", accept: ["衣食"] },
            { prompt: "yêg⁶cug¹", answer: "虐畜", accept: ["虐畜"] },
            { prompt: "fug⁶héi³", answer: "服氣", accept: ["服氣", "服气"] },
            { prompt: "yi³xig¹", answer: "意識", accept: ["意識", "意识"] }
          ]
        },
        {
          title: "（三）正確以粵語讀出下列句子，並把各字的聲調值（1—6）填入框中",
          instruction: "如：席（jig⁶），聲調為 6。（完成後亦可自行標註個人姓名的粵語聲調）",
          type: "fill-char",
          sentences: [
            {
              label: "「七・十一」便利店即將開幕。",
              chars: [
                { char: "七", answer: "1", pinyin: "ced¹" },
                { char: "十", answer: "6", pinyin: "seb⁶" },
                { char: "一", answer: "1", pinyin: "yed¹" },
                { char: "便", answer: "6", pinyin: "bin⁶" },
                { char: "利", answer: "6", pinyin: "léi⁶" },
                { char: "店", answer: "3", pinyin: "dim³" },
                { char: "即", answer: "1", pinyin: "jig¹" },
                { char: "將", answer: "1", pinyin: "zêng¹" },
                { char: "開", answer: "1", pinyin: "hoi¹" },
                { char: "幕", answer: "6", pinyin: "mog⁶" }
              ]
            }
          ]
        },
        {
          title: "（四）實況問答練習",
          instruction: "試用粵語口頭回答下列各題。",
          type: "reveal",
          items: [
            { question: "喺中環去赤柱要坐幾號車呀？" },
            { question: "十五號車係去邊度㗎？" },
            { question: "十五號巴士經唔經你哋公司㗎？" },
            { question: "十五號巴士站近唔近你哋公司㗎？" },
            { question: "朝頭早坐車逼唔逼人㗎？" },
            { question: "今日有冇日頭呀？" },
            { question: "坐的士貴唔貴呀？" },
            { question: "van 仔貴唔貴呀？" },
            { question: "下一架巴士幾耐到㗎？" },
            { question: "搭下一架巴士要等幾耐㗎？" },
            { question: "喺呢度去北角，要行幾耐㗎？" },
            { question: "喺呢度去北角，搭地鐵要幾耐㗎？" },
            { question: "你有冇「八達通」呀？" },
            { question: "坐火車上廣州要幾多錢呀？" }
          ]
        },
        {
          title: "（五）句子擴展",
          instruction: "仿照首題示範口頭擴展句子，再點擊核對參考說法。",
          type: "reveal",
          items: [
            { question: "【弊嘞】示範：冇帶錢。→ 弊嘞，冇帶錢嚟。→ 冇帶錢嚟就弊嘞。\n（2）搵唔到佢。", answer: "弊嘞，搵唔到佢。→ 搵唔到佢就弊嘞。" },
            { question: "【弊嘞】（3）冇打電話畀佢。", answer: "弊嘞，冇打電話畀佢。→ 冇打電話畀佢就弊嘞。" },
            { question: "【弊嘞】（4）佢唔得閒。", answer: "弊嘞，佢唔得閒。→ 佢唔得閒就弊嘞。" },
            { question: "【錯】示範：搭車。→ 搭錯車。→ 佢搭錯咗車。\n（2）落車。", answer: "落錯車。→ 佢落錯咗車。" },
            { question: "【錯】（3）撳鐘。", answer: "撳錯鐘。→ 佢撳錯咗鐘。" },
            { question: "【錯】（4）行路。", answer: "行錯路。→ 佢行錯咗路。" }
          ]
        }
      ],

      // 七、粵字辨認
      cantoneseChars: [
        { char: "乜嘢", pinyin: "med¹yé⁵", examples: ["姓乜嘢", "搵乜嘢人", "買乜嘢衫", "搭乜嘢車"] },
        { char: "喺", pinyin: "hei²", examples: ["喺邊度", "喺呢度去嗰度", "喺呢度去邊度", "喺嗰度去邊度"] }
      ],

      // 八、短文朗讀（預留 7-4.mp3）
      reading: {
        title: "短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "上個禮拜日晚，李先生約我聽音樂，講好七點三喺中環恒生銀行嗰度等。點知我搭錯巴士，搭咗去灣仔先至落車。我住喺九龍，香港嘅路唔係幾識行。當時我想行番轉頭，又唔知要行幾耐。想搭 van 仔，人又逼，只好搭的士啦。結果又塞車，等到七點半先至去到。",
            audio: ""
          }
        ]
      }
    },

    // ==================== 第 08 課：天氣（已完整填寫） ====================
    {
      id: 8,
      part: "上編",
      title: "天氣",
      pinyinTitle: "Tin¹ héi³",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "天氣預報話聽日有雨噃。",
        pinyin: "Tin¹héi³ yu⁶bou³ wa⁶ ting¹yed⁶ yeo⁵ yu⁵ bo³.",
        mandarin: "天氣預報說明天可能有雨。"
      },

      // 一、課文與普通話對譯（預留 8-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "聽日去唔去爬山呀？",
          pinyin: "Ting¹yed⁶ hêu³ m⁴ hêu³ pa⁴san¹ a³?",
          mandarin: "明天去爬山嗎？",
          audio: ""
        },
        {
          cantonese: "天氣預報話聽日有雨噃。",
          pinyin: "Tin¹héi³ yu⁶bou³ wa⁶ ting¹yed⁶ yeo⁵ yu⁵ bo³.",
          mandarin: "天氣預報說明天可能有雨。",
          audio: ""
        },
        {
          cantonese: "仲係等好天先至去啦。",
          pinyin: "Zung⁶ hei⁶ deng² hou²tin¹ xin¹ji³ hêu³ la¹.",
          mandarin: "還是等天晴再去吧！",
          audio: ""
        },
        {
          cantonese: "呢個天時話唔埋㗎，話變就變。",
          pinyin: "Ni¹ go³ tin¹xi⁴ wa⁶ m⁴ mai⁴ ga³, wa⁶ bin³ zeo⁶ bin³.",
          mandarin: "這種天氣很難捉摸，說變就變。",
          audio: ""
        },
        {
          cantonese: "好似琴日噉，",
          pinyin: "Hou²qi⁵ kem⁴yed⁶ gem²,",
          mandarin: "拿昨天來說吧，",
          audio: ""
        },
        {
          cantonese: "朝早仲有日頭，而且曬到死，",
          pinyin: "jiu¹zou² zung⁶ yeo⁵ yed⁶teo², yi⁴cé² sai³ dou³ séi²,",
          mandarin: "早上還有大太陽，曬得夠嗆，",
          audio: ""
        },
        {
          cantonese: "下晝就落起雨嚟。",
          pinyin: "ha⁶zeo³ zeo⁶ log⁶ héi² yu⁵ lei⁴.",
          mandarin: "下午就嘩嘩下起雨來了。",
          audio: ""
        },
        {
          cantonese: "咦，你睇，又落過喇。",
          pinyin: "Yi², néi⁵ tei², yeo⁶ log⁶guo³ la³.",
          mandarin: "咦，你瞧，又掉雨點兒了。",
          audio: ""
        },
        {
          cantonese: "唉，唔知個天要落到幾時添，",
          pinyin: "Ai³, m⁴ji¹ go³ tin¹ yiu³ log⁶ dou³ géi²xi⁴ tim¹,",
          mandarin: "唉，不知這回兒又要下到什麼時候呢？",
          audio: ""
        },
        {
          cantonese: "出街都係帶番把遮好啲。",
          pinyin: "cêd¹gai¹ dou¹ hei⁶ dai³fan¹ ba² zé¹ hou² di¹.",
          mandarin: "出門兒還是把雨傘帶上好。",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 8-2.mp3、8-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "聽日", pinyin: "ting¹yed⁶", meaning: "明天", audio: "" },
          { word: "噃", pinyin: "bo³", meaning: "〔語氣詞〕表示強調", audio: "" },
          { word: "仲（係）", pinyin: "zung⁶ (hei⁶)", meaning: "還（是）", audio: "" },
          { word: "天時", pinyin: "tin¹xi⁴", meaning: "天氣", audio: "" },
          { word: "話唔埋", pinyin: "wa⁶ m⁴ mai⁴", meaning: "說不好；說不定；難以預料", audio: "" },
          { word: "好似……噉", pinyin: "hou²qi⁵ …… gem²", meaning: "好像……一樣", audio: "" },
          { word: "朝早", pinyin: "jiu¹zou²", meaning: "早上", audio: "" },
          { word: "曬到死", pinyin: "sai³ dou³ séi²", meaning: "曬得要命；曬得夠嗆", audio: "" },
          { word: "下晝", pinyin: "ha⁶zeo³", meaning: "下午", audio: "" },
          { word: "落起雨嚟", pinyin: "log⁶ héi² yu⁵ lei⁴", meaning: "下起雨來", audio: "" },
          { word: "你睇！", pinyin: "néi⁵ tei²", meaning: "你瞧！", audio: "" },
          { word: "過", pinyin: "guo³", meaning: "〔體貌助詞〕表示繼續（如：雨又落過）", audio: "" },
          { word: "出街", pinyin: "cêd¹gai¹", meaning: "出門", audio: "" },
          { word: "番", pinyin: "fan¹", meaning: "〔體貌助詞〕表示回覆", audio: "" },
          { word: "遮", pinyin: "zé¹", meaning: "雨傘", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：常用量詞",
            layout: "grid",
            items: [
              { word: "個", pinyin: "go³", meaning: "個天；個天好番（天又轉晴了）", audio: "" },
              { word: "支", pinyin: "ji¹", meaning: "一支啤酒（一瓶啤酒）", audio: "" },
              { word: "間", pinyin: "gan¹", meaning: "一間學校（一所學校）", audio: "" },
              { word: "架", pinyin: "ga³", meaning: "一架巴士（一輛公共汽車）", audio: "" },
              { word: "隻", pinyin: "zég³", meaning: "一隻船；搭邊隻船上廣州（坐什麼船上廣州去）", audio: "" },
              { word: "條", pinyin: "tiu⁴", meaning: "一條鎖匙（一把鑰匙）", audio: "" },
              { word: "張", pinyin: "zêng¹", meaning: "一張櫈（一把椅子）", audio: "" },
              { word: "樖", pinyin: "po¹", meaning: "一樖樹（一棵樹）", audio: "" },
              { word: "嚿", pinyin: "geo⁶", meaning: "一嚿磚頭（一塊磚頭）", audio: "" },
              { word: "枝", pinyin: "ji¹", meaning: "一枝竹（一根竹子）", audio: "" }
            ]
          },
          {
            category: "（二）句子",
            layout: "sentences",
            items: [
              {
                cantonese: "今日天陰陰，涼浸浸。",
                pinyin: "Gem¹yed⁶ tin¹yem¹yem¹, lêng⁴zem³zem³.",
                mandarin: "今天大陰天，涼颺颺的。",
                audio: ""
              },
              {
                cantonese: "今日出熱頭，記住戴番頂帽。",
                pinyin: "Gem¹yed⁶ cêd¹ yid⁶teo², géi³ju⁶ dai³fan¹ déng² mou⁵.",
                mandarin: "今天大太陽，別忘了戴頂帽子。",
                audio: ""
              },
              {
                cantonese: "呢排回南，成日開住抽濕機。",
                pinyin: "Ni¹pai² wui⁴nam⁴, séng⁴yed⁶ hoi¹ju⁶ ceo¹seb¹géi¹.",
                mandarin: "近來返潮，抽濕機整天都開着。",
                audio: ""
              },
              {
                cantonese: "呢排翻風落雨，着番件風褸啦。",
                pinyin: "Ni¹pai² fan¹fung¹ log⁶yu⁵, zêg³fan¹ gin⁶ fung¹leo¹ la¹.",
                mandarin: "這陣子颳風下雨，穿上風衣吧。",
                audio: ""
              },
              {
                cantonese: "落啲雨微啫，唔使擔遮。",
                pinyin: "Log⁶ di¹ yu⁵méi¹ zé¹, m⁴ sei² dam¹zé¹.",
                mandarin: "下點兒毛毛雨罷了，不用打傘。",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）句末語氣詞：「噃」",
          explanation: "作為句末語氣詞，「噃」表示提醒或強調；試比較：",
          pairs: [
            { cantonese: "唔係 — 唔係噃", mandarin: "不是 — 才不是呢" },
            { cantonese: "三十文 — 三十文噃", mandarin: "三十塊錢 — 得三十塊錢哪" },
            { cantonese: "聽日唔得閒 — 聽日唔得閒噃", mandarin: "明天沒空 — 明天沒空呀" },
            { cantonese: "佢啱啱走咗 — 佢啱啱走咗噃", mandarin: "他剛走了 — 他剛走了啊" }
          ]
        },
        {
          title: "（二）「講」；「話」；「說」",
          explanation: "無論在粵語還是普通話裏，「講」、「話」、「說」三者皆為近義詞；但在實際運用中，粵語一般用「講」和「話」，而普通話則用「講」和「說」。",
          pairs: [
            { cantonese: "佢講乜嘢？", mandarin: "他說什麼？" },
            { cantonese: "係佢講嘅，唔係我講嘅。", mandarin: "是他說的，不是我說的。" },
            { cantonese: "佢話今日晏啲返嚟喎（wo²）。", mandarin: "他說今天晚一點兒回來。" },
            { cantonese: "佢有冇話（低）幾點鐘返嚟呀？", mandarin: "他有沒有說什麼時候回來？" },
            { cantonese: "佢講完我就話唔係噉。", mandarin: "他說完我就說不是這樣的。" }
          ]
        },
        {
          title: "（三）「好似……噉」",
          explanation: "此關聯格式表比況，由前部「好似」引出，由後部「噉」結束。中嵌部分可為名詞、代詞、帶程度副詞的動詞／形容詞，或短句：",
          subBlocks: [
            {
              subtitle: "1. 名詞與代詞",
              pairs: [
                { cantonese: "佢好似琴日噉，朝早九點嚟，下晝五點走。", mandarin: "他跟昨天一樣，上午九點來，下午五點走。" },
                { cantonese: "我好似佢噉，禮拜六朝早要返工。", mandarin: "我跟他一樣，星期六上午要上班。" }
              ]
            },
            {
              subtitle: "2. 動詞／形容詞（須帶程度副詞）與短句",
              pairs: [
                { cantonese: "今日好似好熱噉。", mandarin: "今天好像挺熱的。" },
                { cantonese: "佢好似好唔得閒噉。", mandarin: "他好像忙得不可開交似的。" },
                { cantonese: "架巴士好似有好多人噉。", mandarin: "公共汽車裏好像擠滿了人。" }
              ]
            }
          ]
        },
        {
          title: "（四）「琴日」",
          explanation: "「琴日」（昨天）一詞的「琴」字又可換作「噚（cem⁴）」，故又可讀作「噚日」，二者同義。"
        },
        {
          title: "（五）「朝早」",
          explanation: "1. 「朝早」可擴展為「朝頭早」。\n2. 「朝早」與表示日子的名詞連用時，有省略式：",
          bullets: [
            "琴日 → 琴日朝早 → 琴日朝（昨天早上）",
            "今日 → 今日朝早 → 今朝（今早）",
            "聽日 → 聽日朝早 → 聽朝（明早）"
          ]
        },
        {
          title: "（六）「……到死」",
          explanation: "表示程度的誇張詞語，與形容詞連用，相當於普通話的「……得很」、「要命／厲害」、「夠嗆」。",
          bullets: [
            "忙 → 好忙 → 忙到死",
            "瘦 → 好瘦 → 瘦到死",
            "平 → 好平 → 平到死",
            "熱 → 好熱 → 熱到死",
            "靚 → 好靚 → 靚到死"
          ]
        },
        {
          title: "（七）「又……過」",
          explanation: "體貌助詞「過」在粵語裏的用法比普通話要多。「又……過」格式表繼續，即所涉及的動作行為或事件重新開始或出現，如「又做過」（指做了一次，現在做第二次）；此外還有：又寫過、又忙過、又買過、又走過……。"
        },
        {
          title: "（八）「都係……好啲」",
          explanation: "表示判斷，相當於普通話的「還是……好」。",
          pairs: [
            { cantonese: "都係你去好啲。", mandarin: "還是你去好。" },
            { cantonese: "都係朝頭早去好啲。", mandarin: "還是早上去好。" },
            { cantonese: "都係轆咭好啲。", mandarin: "還是用信用咭付款好。" },
            { cantonese: "都係搭地鐵好啲。", mandarin: "還是坐地鐵好。" },
            { cantonese: "都係打個電話先好啲。", mandarin: "還是先打個電話好。" }
          ]
        },
        {
          title: "（九）助詞：「番」",
          explanation: "第七課「行番轉頭」的「番」帶有趨向意念（如「行返嚟」、「攞返嚟」），而本課「帶番把遮」的「番」絲毫沒有趨向意念，主要有以下兩種用法：",
          subBlocks: [
            {
              subtitle: "1. 表示語勢上的強調",
              pairs: [
                { cantonese: "天時唔好，帶番把遮。", mandarin: "天氣不好，可得帶上雨傘。" },
                { cantonese: "啱啱出糧，買番件衫。", mandarin: "剛發工資，買件衣服得了。" }
              ]
            },
            {
              subtitle: "2. 表示回復意念（中斷的動作又恢復進行，普通話無對應助詞）",
              pairs: [
                { cantonese: "飲番啤酒", mandarin: "又喝上啤酒（特指中斷了一段時間又恢復喝）" },
                { cantonese: "醒咗又瞓番", mandarin: "醒了又睡着" }
              ]
            }
          ]
        }
      ],

      // 五（一）語音講解：聲母、韻母 e- 的辨別（無配套錄音）
      phonetics: {
        topic: "聲母、韻母 e- 的辨別",
        fullAudio: "",
        chart: [],
        note: "1. 本書使用的廣州話拼音方案聲母與普通話大同小異，稍要注意的是：ng 聲母在普通話中沒有；j (z)、q (c)、x (s) 聲母在粵語同屬一個發音部位，並非像普通話分成兩類。\n2. 在粵語的 ei、eo、em、en、eng 等韻母中，e 是短元音，如「雞（gei¹）」不同於「街（gai¹）」和「基（géi¹）」。這組韻母發音較難，尤以 ei、eo、em 為甚。",
        examples: [],
        contrasts: [],
        drills: {
          lessonWords: [
            { word: "琴日噉", pinyin: "kem⁴yed⁶ gem²" },
            { word: "下晝", pinyin: "ha⁶zeo³" },
            { word: "仲有日頭", pinyin: "zung⁶ yeo⁵ yed⁶teo²" },
            { word: "曬到死", pinyin: "sai³ dou³ séi²" },
            { word: "帶番把遮", pinyin: "dai³ fan¹ ba² zé¹" }
          ],
          extra: [
            {
              text: "牛唔飲水點撳得牛頭低。",
              pinyin: "Ngeo⁴ m⁴ yem²sêu² dim² gem⁶ deg¹ ngeo⁴teo⁴ dei¹."
            },
            {
              text: "行到天腳底都要搵你返嚟。",
              pinyin: "Hang⁴dou³ tin¹gêg³ dei² dou¹ yiu³ wen² néi⁵ fan¹lei⁴."
            }
          ]
        }
      },

      // 五（二）語法講解：天氣表達方式（以卡片組呈現，不使用表格）
      grammar: [
        {
          title: "天氣表達方式",
          cards: [
            { term: "好天", mandarin: "晴天" },
            { term: "天陰", mandarin: "陰天" },
            { term: "落雨天", mandarin: "雨天" },
            { term: "回南", mandarin: "轉暖" },
            { term: "熱天", mandarin: "熱天" },
            { term: "冷天", mandarin: "寒天" },
            { term: "涼爽", mandarin: "涼快" },
            { term: "凍冰冰", mandarin: "冷冰冰" },
            { term: "出猛日頭", mandarin: "出大太陽" },
            { term: "落大雨", mandarin: "下大雨" },
            { term: "落雨微", mandarin: "下小雨" },
            { term: "翻風", mandarin: "颳風" },
            { term: "打風", mandarin: "颱風" }
          ]
        }
      ],

      // 五（三）粵語趣談
      cultureNote: {
        title: "颱風信號：「風球」與「波」",
        content: "香港夏天不時遭遇颱風來襲，屆時天文台會發出颱風信號，以示警告，讓廣大市民及時做好防風準備，減少損失。舊時颱風信號的發佈是在各信號站懸掛標誌，即「風球」，口語稱「波」（源自英語的 ball）。常見的有一號波（戒備信號）、三號波（特別戒備信號）和八號波（颱風登陸信號）。\n\n懸掛八號波時，政府要求全港市民儘快回家，學校停課、機構停止辦公、商店飯館關門、公共交通逐步停止運作。懸掛風球叫「扯波」，落下風球叫「落波」，落波後四小時之內全港服務全面恢復。2002 年天文台停止在信號站懸掛「風球」，改為「發出信號」，「除下風球」改為「取消信號」。\n\n例句：\n• 天文台話打風喎（wo²）。（氣象台說颱風來襲。）\n• 係呃，最好掛八號波，唔使返工吖嘛。（是呀，最好是八號風球，不用上班嘛。）"
      },

      // 六、傳意項目介紹（上編無此項）
      communicative: {
        topic: "",
        items: []
      },

      // 六、練習（第 2、3 題為即時批改填字互動）
      exerciseGroups: [
        {
          title: "（一）試讀下列音節，然後以粵語準確說出下列詞語",
          instruction: "先順序練讀 ei、eo 兩組音節，再準確讀出下方詞語。",
          type: "contrast",
          pairs: [
            "bei pei mei fei",
            "dei tei nei lei",
            "zei cei sei yei",
            "gei kei ngei hei",
            "guei kuei wei",
            "beo peo meo feo",
            "deo teo neo leo",
            "zeo ceo seo yeo",
            "geo keo ngeo heo"
          ],
          items: [
            { char: "偷睇", pinyin: "teo¹tei²", words: [] },
            { char: "低頭", pinyin: "dei¹teo⁴", words: [] },
            { char: "留位", pinyin: "leo⁴wei²", words: [] },
            { char: "米酒", pinyin: "mei⁵zeo²", words: [] },
            { char: "雞批", pinyin: "gei¹pei¹", words: [] },
            { char: "輝仔", pinyin: "fei¹zei²", words: [] }
          ]
        },
        {
          title: "（二）試根據下列各組粵語注音，正確指出所屬詞語",
          instruction: "在框內輸入對應的漢字詞語，填完後點擊「檢查答案」。",
          type: "fill-word",
          items: [
            { prompt: "peng⁴yeo⁵", answer: "朋友", accept: ["朋友"] },
            { prompt: "kem⁴seo³", answer: "禽獸", accept: ["禽獸", "禽兽"] },
            { prompt: "heng⁴yen⁴", answer: "行人", accept: ["行人"] },
            { prompt: "zeo²gei¹", answer: "走雞", accept: ["走雞", "走鸡"] },
            { prompt: "heo²ceo³", answer: "口臭", accept: ["口臭"] },
            { prompt: "zem²teo⁴", answer: "枕頭", accept: ["枕頭", "枕头"] }
          ]
        },
        {
          title: "（三）將正確的粵語音標（聲韻，免填調號）填入框中",
          instruction: "留意每句下方指定字的粵語聲母與韻母拼寫。",
          type: "fill-char",
          sentences: [
            {
              label: "（1）對「鞋」（4）太「細」（3）唔「啱」（1）着。",
              chars: [
                { char: "鞋", answer: "hai", pinyin: "hai⁴" },
                { char: "細", answer: "sei", pinyin: "sei³" },
                { char: "啱", answer: "ngam", pinyin: "ngam¹" }
              ]
            },
            {
              label: "（2）最近「胃」（6）「口」（2）好「差」（1）。",
              chars: [
                { char: "胃", answer: "wei", pinyin: "wei⁶" },
                { char: "口", answer: "heo", pinyin: "heo²" },
                { char: "差", answer: "ca", pinyin: "ca¹" }
              ]
            }
          ]
        },
        {
          title: "（四）實況問答練習",
          instruction: "試用粵語口頭回答下列各題。",
          type: "reveal",
          items: [
            { question: "聽日去邊度玩呀？" },
            { question: "去爬山定係去游水（yeo⁴sêu²）呀？" },
            { question: "你有冇聽天氣預報呀？" },
            { question: "天氣預報講乜嘢呀？" },
            { question: "聽日嘅天氣點樣呀？" },
            { question: "你哋幾時先至去爬山呀？" },
            { question: "而家你話唔話得埋幾時去呀？" },
            { question: "琴日香港有冇落雨呀？" },
            { question: "聽朝早好唔好天呀？" },
            { question: "使唔使帶番把遮呀？" },
            { question: "仲有邊個一齊去呀？" },
            { question: "去完灣仔仲去邊度呀？" },
            { question: "我等咗三個字，仲要等幾耐呀？" }
          ]
        }
      ],

      // 七、粵字辨認
      cantoneseChars: [
        { char: "噃", pinyin: "bo³", examples: ["有雨噃", "好貴噃", "唔識噃"] },
        { char: "番", pinyin: "fan¹", examples: ["帶番把遮", "着番件衫", "好番", "笑番", "瞓番"] },
        { char: "係", pinyin: "hei⁶", examples: ["仲係", "唔係", "係噉", "係乜嘢"] }
      ],

      // 八、短文朗讀（預留 8-4.mp3）
      reading: {
        title: "短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "聽日仲去爬山？天氣預報話有雨，你哋仲係等好天先至去啦。呢個天時話變就變，朝早出日頭，下晝話唔定就落大雨。你哋去爬山，到時避（béi⁶）都冇得避，邊度有人帶把遮去爬山㗎？落起雨上嚟，冇乜用㗎，都係小心啲好。冇地方去，就留喺屋企（kéi²）睇下電視啦。",
            audio: ""
          }
        ]
      }
    },

    // ==================== 第 09 課：飲食（已完整填寫） ====================
    {
      id: 9,
      part: "上編",
      title: "飲食",
      pinyinTitle: "Yem² xig⁶",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "就食呢個套餐啦，睇嚟幾好吖。",
        pinyin: "Zeo⁶ xig⁶ ni¹go³ tou³can¹ la¹, tei² lei⁴ géi² hou² a¹.",
        mandarin: "就要這個套餐吧，看來挺好的。"
      },

      // 一、課文與普通話對譯（預留 9-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "我哋總共五位。",
          pinyin: "Ngo⁵déi⁶ zung²gung⁶ ng⁵ wei².",
          mandarin: "我們一共五位。",
          audio: ""
        },
        {
          cantonese: "唔該畀張近窗口嘅枱我哋。",
          pinyin: "M⁴goi¹ béi² zêng¹ gen⁶ cêng¹heo² gé³ toi² ngo⁵déi⁶.",
          mandarin: "勞駕給我們一張靠窗户的桌子。",
          audio: ""
        },
        {
          cantonese: "呢度冷氣好凍，我同你調個位吖。",
          pinyin: "Ni¹dou⁶ lang⁵héi³ hou² dung³, ngo⁵ tung⁴ néi⁵ diu⁶ go³ wei² a¹.",
          mandarin: "這裏的冷氣真衝，我跟你換個座吧。",
          audio: ""
        },
        {
          cantonese: "噉你坐埋便，我坐開便啦。",
          pinyin: "Gem² néi⁵ co⁵ mai⁴bin⁶, ngo⁵ co⁵ hoi¹bin⁶ la¹.",
          mandarin: "那麼，你往裏坐，我靠邊坐吧。",
          audio: ""
        },
        {
          cantonese: "有邊個唔鍾意食乜嘢嘅，話畀我知。",
          pinyin: "Yeo⁵ bin¹go³ m⁴ zung¹yi³ xig⁶ med¹yé⁵ gé³, wa⁶ béi² ngo⁵ ji¹.",
          mandarin: "你們告訴我有什麼不吃的。",
          audio: ""
        },
        {
          cantonese: "唔係我就點菜㗎喇。",
          pinyin: "M⁴ hei⁶ ngo⁵ zeo⁶ dim²coi³ ga³la³.",
          mandarin: "不然我這就點菜啦。",
          audio: ""
        },
        {
          cantonese: "就食呢個套餐啦，睇嚟幾好吖。",
          pinyin: "Zeo⁶ xig⁶ ni¹go³ tou³can¹ la¹, tei² lei⁴ géi² hou² a¹.",
          mandarin: "就要這個套餐吧，看來挺好的。",
          audio: ""
        },
        {
          cantonese: "仲嚟三樽啤酒，兩罐可樂。",
          pinyin: "Zung⁶ lei⁴ sam¹ zên¹ bé¹zeo², lêng⁵ gun³ ho²log⁶.",
          mandarin: "還來三瓶啤酒，兩罐可樂。",
          audio: ""
        },
        {
          cantonese: "唔該畀壺熱茶我哋，跟住埋單。",
          pinyin: "M⁴goi¹ béi² wu⁴ yid⁶ca⁴ ngo⁵déi⁶, gen¹ju⁶ mai⁴dan¹.",
          mandarin: "勞駕給我們一壺熱茶，跟着請結賬。",
          audio: ""
        },
        {
          cantonese: "今晚 AA 制，連埋貼士，一人百五文。",
          pinyin: "Gem¹man¹ éi¹éi¹zei³, lin⁴mai⁴ tib¹xi², yed¹ yen⁴ bag³ ng⁵ men¹.",
          mandarin: "今晚這頓咱們分攤，加上小費，每人付一百五十塊。",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 9-2.mp3、9-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "窗口", pinyin: "cêng¹heo²", meaning: "窗户", audio: "" },
          { word: "枱", pinyin: "toi²", meaning: "桌子", audio: "" },
          { word: "調位", pinyin: "diu⁶wei²", meaning: "換座", audio: "" },
          { word: "埋便", pinyin: "mai⁴bin⁶", meaning: "裏邊", audio: "" },
          { word: "開便", pinyin: "hoi¹bin⁶", meaning: "外邊", audio: "" },
          { word: "鍾意", pinyin: "zung¹yi³", meaning: "喜歡", audio: "" },
          { word: "話畀我知", pinyin: "wa⁶ béi² ngo⁵ ji¹", meaning: "告訴我", audio: "" },
          { word: "唔係", pinyin: "m⁴ hei⁶", meaning: "要不然", audio: "" },
          { word: "樽", pinyin: "zên¹", meaning: "〔量詞〕瓶", audio: "" },
          { word: "跟住", pinyin: "gen¹ju⁶", meaning: "跟着", audio: "" },
          { word: "埋單", pinyin: "mai⁴dan¹", meaning: "結賬", audio: "" },
          { word: "AA 制", pinyin: "éi¹éi¹zei³", meaning: "平均分攤費用", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：上館子與用餐",
            layout: "grid",
            items: [
              { word: "中菜", pinyin: "zung¹coi³", meaning: "", audio: "" },
              { word: "西餐", pinyin: "sei¹can¹", meaning: "", audio: "" },
              { word: "飲茶", pinyin: "yem²ca⁴", meaning: "在香港上館子喝茶吃點心，一般限於早／午市", audio: "" },
              { word: "加位", pinyin: "ga¹wei²", meaning: "加座", audio: "" },
              { word: "訂位", pinyin: "déng⁶wei²", meaning: "訂座", audio: "" },
              { word: "搭枱", pinyin: "dab³toi²", meaning: "在飯館跟早已在座的人共用一張桌子進食", audio: "" },
              { word: "霸位", pinyin: "ba³wei²", meaning: "佔座", audio: "" },
              { word: "貼士", pinyin: "tib¹xi²", meaning: "小費", audio: "" },
              { word: "簽咭", pinyin: "qim¹kad¹", meaning: "簽署信用卡付賬", audio: "" },
              { word: "洗手間", pinyin: "sei²seo²gan¹", meaning: "廁所", audio: "" }
            ]
          },
          {
            category: "（二）句子",
            layout: "sentences",
            items: [
              {
                cantonese: "呢度唔設搭枱，唔該你排隊攞位。",
                pinyin: "Ni¹dou⁶ m⁴ qid³ dab³toi², m⁴goi¹ néi⁵ pai⁴dêu² lo² wei².",
                mandarin: "這裏不許與別人共用餐桌，請你排隊拿號入座。",
                audio: ""
              },
              {
                cantonese: "呢度唔設吸煙區，唔該你唔好食煙。",
                pinyin: "Ni¹dou⁶ m⁴ qid³ keb¹yin¹kêu¹, m⁴goi¹ néi⁵ m⁴ hou² xig⁶yin¹.",
                mandarin: "這裏不設立吸煙區，請你不要吸煙。",
                audio: ""
              },
              {
                cantonese: "我慣晒朝早飲茶，睇報紙。",
                pinyin: "Ngo⁵ guan³sai³ jiu¹zou² yem²ca⁴, tei² bou³ji².",
                mandarin: "早上飲茶看報紙，我已非常習慣。",
                audio: ""
              },
              {
                cantonese: "我食晏好求其，枳飽個肚就算。",
                pinyin: "Ngo⁵ xig⁶ an³ hou² keo⁴kéi⁴, zed¹ bao² go³ tou⁵ zeo⁶ xun³.",
                mandarin: "午飯我十分隨便，填滿肚子就行。",
                audio: ""
              },
              {
                cantonese: "晚黑食住家飯，飲湯唔少得。",
                pinyin: "Man⁵heg¹ xig⁶ ju⁶ga¹fan⁶, yem² tong¹ m⁴ xiu² deg¹.",
                mandarin: "晚上在家做飯，喝湯是少不了的。",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）介詞：「同」",
          subBlocks: [
            {
              subtitle: "1. 相當於普通話的「跟」",
              pairs: [
                { cantonese: "我同你調個位，好嗎？", mandarin: "我跟你換下位子，好嗎？" },
                { cantonese: "我同你一齊影（ying²）張相（sêng²）吖（a¹）。", mandarin: "我跟你一塊照個相吧。" }
              ]
            },
            {
              subtitle: "2. 相當於普通話的「替」",
              pairs: [
                { cantonese: "唔該你同我問候佢一聲啦。", mandarin: "麻煩你替我問候他一聲吧。" },
                { cantonese: "你同我影張相吖。", mandarin: "你替我照張相吧。" }
              ]
            }
          ]
        },
        {
          title: "（二）處所詞綴：「便」",
          explanation: "參看第五課「語法講解」第二項「粵語方位表達法」，補充以下詞語：",
          cards: [
            { term: "開便", mandarin: "外邊兒／靠外邊" },
            { term: "埋便", mandarin: "裏邊兒／靠裏邊" },
            { term: "邊便", mandarin: "哪邊" },
            { term: "東便", mandarin: "東邊" },
            { term: "西便", mandarin: "西邊" },
            { term: "南便", mandarin: "南邊" },
            { term: "北便", mandarin: "北邊" }
          ],
          note: "注意：粵語不說「對便」，而說「對面」。"
        },
        {
          title: "（三）疑問代詞轉化成泛指代詞",
          explanation: "「邊個」、「乜嘢」、「邊度」、「幾時」、「點樣」皆可配合「都」轉化為泛指代詞（參看第一課「語法講解」）：",
          pairs: [
            { cantonese: "佢邊個都唔識。", mandarin: "他誰也不認識。" },
            { cantonese: "佢乜嘢都唔食。", mandarin: "他什麼也不吃。" },
            { cantonese: "佢邊度都去過。", mandarin: "他哪兒都去過。" },
            { cantonese: "佢幾時都咁忙。", mandarin: "他什麼時候都那麼忙。" },
            { cantonese: "佢點樣做都可以。", mandarin: "他怎麼幹都可以。" }
          ]
        },
        {
          title: "（四）「唔係」",
          explanation: "粵語短語「唔係」有兩種用法：",
          subBlocks: [
            {
              subtitle: "1. 作否定判斷",
              pairs: [
                { cantonese: "佢唔係香港人，係北京（Beg¹ging¹）人。", mandarin: "他不是香港人，是北京人。" },
                { cantonese: "你應該（ying¹goi¹）轉（jun³）左手便，唔係轉右手便。", mandarin: "你應該向左拐，不是向右拐。" }
              ]
            },
            {
              subtitle: "2. 相當於「要不然」，表示詢探、揣度",
              pairs: [
                { cantonese: "你三點鐘之前嚟，唔係我就唔喺度㗎嘞。", mandarin: "你三點以前來，要不然我就不在這兒了。" },
                { cantonese: "你要準時（zên²xi⁴）呀，唔係我就唔等你㗎嘞。", mandarin: "你要準時呀，要不然我就不等你了。" }
              ]
            }
          ]
        },
        {
          title: "（五）「跟住」",
          subBlocks: [
            {
              subtitle: "1. 作動詞用，相當於「跟着」",
              pairs: [
                { cantonese: "一個跟住一個，唔好亂（lün⁶）。", mandarin: "一個跟着一個，不要亂。" },
                { cantonese: "你唔識路，就跟住佢啦。", mandarin: "你不認得路，就跟着他吧。" }
              ]
            },
            {
              subtitle: "2. 作副詞用，表示動作的承接、連續，相當於「接着」",
              pairs: [
                { cantonese: "佢跟住話：「……。」", mandarin: "他接着說：「……。」" },
                { cantonese: "佢打咗一個電話，跟住又打第二個。", mandarin: "他打了一個電話，接着又打第二個。" }
              ]
            }
          ]
        },
        {
          title: "（六）數詞「一」在數量結構中的省略現象",
          explanation: "在口語習慣上，當泛指品類時，粵語數詞「一」可以省略，普通話亦然，但普通話裏這種現象不及粵語那麼廣泛、普遍。",
          pairs: [
            { cantonese: "帶把遮", mandarin: "帶把傘" },
            { cantonese: "畀支筆我", mandarin: "給我支筆" },
            { cantonese: "買本簿", mandarin: "買個本子" }
          ]
        }
      ],

      // 五（一）語音講解：韻母 o-, i-, é- 的辨別（無配套錄音）
      phonetics: {
        topic: "韻母 o-, i-, é- 的辨別",
        fullAudio: "",
        chart: [],
        note: "1. 粵語的 o 音與漢語拼音的 o 大致相同。用 o 開頭的韻母有 oi、ou、on、ong、od、og。其中只有 ou 較熟悉；oi、on 漢語拼音中沒有；漢語拼音的 ong 與粵語 ong 完全不同，反而與粵語 ung 相近。\n2. 粵語 i 開頭的韻母有 iu、im、in、ing、ib、id、ig，其中 im 是合口韻尾須注意。粵語 ing 的 i 音開口度較大，接近漢語拼音的 ê 音，與普通話 ing 明顯不同。\n3. 粵語 é 開頭的韻母有 éi、éng、ég，粵語 éng 中的 é 發漢語拼音 ê 音，與普通話 eng 明顯不同。",
        examples: [],
        contrasts: [],
        drills: {
          lessonWords: [
            { word: "咁靚", pinyin: "gem³ léng³" },
            { word: "成三百文", pinyin: "séng⁴ sam¹bag³ men¹" },
            { word: "二百零文", pinyin: "yi⁶bag³ léng⁴ men¹" },
            { word: "放咗工", pinyin: "fong³zo² gung¹" },
            { word: "外套", pinyin: "ngoi⁶tou³" }
          ],
          extra: [
            {
              text: "白領領導藍領。",
              pinyin: "Bag⁶léng⁵ ling⁵dou⁶ lam⁴léng⁵."
            },
            {
              text: "訂婚訂酒席要落定。",
              pinyin: "Ding⁶fen¹ déng⁶ zeo²jig⁶ yiu³ log⁶déng⁶."
            },
            {
              text: "酸辣湯 ／ 龍井茶 ／ 乾燒伊麵 ／ 甜品",
              pinyin: "xun¹lad⁶tong¹ ／ Lung⁴zéng²ca⁴ ／ gon¹xiu¹ yi¹min⁶ ／ tim⁴ben²"
            }
          ]
        }
      },

      // 五（二）語法講解：複合式語氣助詞（以響應式卡片呈現，不使用表格）
      grammar: [
        {
          title: "複合式語氣助詞",
          explanation: "由兩個簡單語氣助詞組合而成，能表達比單個語氣詞更細膩的語氣色彩：",
          cards: [
            {
              term: "㗎喇",
              pinyin: "ga³la³",
              mandarin: "徵詢／容許／不滿",
              desc: "（1）徵詢（語氣輕）；（2）容許（語氣較重）；（3）不滿（語氣重）。",
              example: "① 仲有乜嘢事，唔係我走㗎喇。（不然我這就走了。）\n② 有啲嘢係咁㗎喇。（有些事情就是這樣的了。）\n③ 冇晒㗎喇，仲想要！（全沒有了，還想要！）"
            },
            {
              term: "添噃",
              pinyin: "tim¹bo³",
              mandarin: "揶揄意味",
              desc: "常帶揶揄的意味。",
              example: "佢仲話會準時到添噃。（他還說會準時到呢。）"
            },
            {
              term: "嘅啫",
              pinyin: "gé³zé¹",
              mandarin: "勸慰意味",
              desc: "常帶勸慰的意味。",
              example: "噉，你又可以有多啲時間嘅啫。（那你可以有更多時間支配了嗎。）"
            },
            {
              term: "之嘛",
              pinyin: "ji¹ma³",
              mandarin: "不屑意思",
              desc: "常帶不屑的意思。",
              example: "唓（ché¹），十文雞之嘛。（嗤，十塊錢罷了。）"
            },
            {
              term: "個喎",
              pinyin: "go³wo³",
              mandarin: "表示強調",
              desc: "用於句末表示強調。",
              example: "嘩（wa³），成五百文個喎。（嘩，得五百塊錢哪。）"
            }
          ]
        }
      ],

      // 五（三）粵語趣談
      cultureNote: {
        title: "飲食文化詞與動詞「走」",
        content: "飲食文化代表着各種方言的核心價值，香港粵語毫不例外。\n\n1. 食品名稱不能望文生義：\n（1）「南乳肉」不是肉，是特製甘香的花生米。\n（2）「糯米雞」不是雞，是用荷葉層層包成方方正正的、蒸着吃的糯米糰子，內含雞塊、香菇、臘腸、叉燒、蝦肉等餡料。\n（3）「菠蘿油」不是菠蘿牌食用油，是夾着黃油的圓形小麵包。\n\n2. 動詞「走」在飲食文化中的特有義，用於提醒製作者免去某種佐料：\n（1）「走糖」：奶茶走糖，即茶和牛奶混合的飲料裏不擱糖。\n（2）「走青」：魚生粥走青，即魚片粥裏不擱蔥花。\n（3）「走色」：火腩飯走色，即烤豬腹腔肉飯不擱醬油。"
      },

      // 六、傳意項目介紹（上編無此項）
      communicative: {
        topic: "",
        items: []
      },

      // 六、練習（第 2、3 題為即時批改填字互動）
      exerciseGroups: [
        {
          title: "（一）試讀下列音節，然後以粵語讀出由這些音節組成的詞語",
          instruction: "重點對比 éng 與 ing，以及 oi 與 on 兩組韻母音節。",
          type: "contrast",
          pairs: [
            "béng péng méng ／ bing ping ming",
            "déng téng léng ／ ding ting ning ling",
            "zéng céng séng yéng ／ jing qing xing ying",
            "géng héng ／ ging king hing guing wing",
            "doi toi noi loi ／ zoi coi soi ／ goi koi ngoi hoi",
            "gon ／ ngon ／ hon"
          ],
          items: [
            { char: "病徵", pinyin: "béng⁶jing¹", words: [] },
            { char: "驚青", pinyin: "géng¹céng¹", words: [] },
            { char: "性命", pinyin: "xing³ming⁶", words: [] },
            { char: "整餅", pinyin: "jing²béng²", words: [] },
            { char: "看台", pinyin: "hon³toi⁴", words: [] },
            { char: "外來", pinyin: "ngoi⁶loi⁴", words: [] },
            { char: "菜乾", pinyin: "coi³gon¹", words: [] },
            { char: "再開", pinyin: "zoi³hoi¹", words: [] }
          ]
        },
        {
          title: "（二）試根據下列各組粵語注音，正確指出所屬詞語",
          instruction: "在框內輸入對應的漢字詞語，填完後點擊「檢查答案」。",
          type: "fill-word",
          items: [
            { prompt: "xiu²zé²", answer: "小姐", accept: ["小姐"] },
            { prompt: "gong²toi⁴", answer: "港台", accept: ["港台", "港臺"] },
            { prompt: "fo²cé¹", answer: "火車", accept: ["火車", "火车"] },
            { prompt: "xi³yim⁶", answer: "試驗", accept: ["試驗", "试验"] },
            { prompt: "léng⁴yu²", answer: "鯪魚", accept: ["鯪魚", "鲮鱼"] },
            { prompt: "gung¹cong²", answer: "工廠", accept: ["工廠", "工厂"] }
          ]
        },
        {
          title: "（三）先用粵語正確讀出下列詞語，然後寫出它們的粵語拼音",
          instruction: "使用本書廣州話拼音方案，全部小寫並以數字 1–6 標調（如：dai6ga1；「推」的 ê 亦可直接輸 e）。",
          type: "fill-word",
          items: [
            { prompt: "大家", answer: "dai6ga1", accept: ["dai6ga1", "dai6 ga1", "dai⁶ga¹", "dai⁶ ga¹"] },
            { prompt: "英文", answer: "ying1men4", accept: ["ying1men4", "ying1 men4", "ying1men2", "ying1 men2", "ying¹men⁴", "ying¹ men⁴", "ying¹men²", "ying¹ men²"] },
            { prompt: "中國", answer: "zung1guog3", accept: ["zung1guog3", "zung1 guog3", "zung¹guog³", "zung¹ guog³"] },
            { prompt: "離譜", answer: "lei4pou2", accept: ["lei4pou2", "lei4 pou2", "léi4pou2", "léi4 pou2", "lei⁴pou²", "lei⁴ pou²"] },
            { prompt: "推遲", answer: "têu1qi4", accept: ["têu1qi4", "têu1 qi4", "teu1qi4", "teu1 qi4", "têu¹qi⁴", "têu¹ qi⁴"] },
            { prompt: "日本", answer: "yed6bun2", accept: ["yed6bun2", "yed6 bun2", "yed⁶bun²", "yed⁶ bun²"] }
          ]
        },
        {
          title: "（四）辨音練習（普通話同音，粵語發音不同）",
          instruction: "注意下列四組字在普通話中同音，但在粵語裏聲母、韻母或入聲均不相同。",
          type: "contrast",
          pairs: ["基 — 雞 — 激", "急 — 即 — 及", "幾 — 擠 — 脊", "計 — 寄 — 濟"],
          items: [
            { char: "基", pinyin: "géi¹", words: ["基本 géi¹bun²", "基礎 géi¹co²"] },
            { char: "雞", pinyin: "gei¹", words: ["公雞 gung¹gei¹", "雞蛋 gei¹dan²"] },
            { char: "激", pinyin: "gig¹", words: ["刺激 qi³gig¹", "激氣 gig¹héi³"] },
            { char: "急", pinyin: "geb¹", words: ["心急 sem¹geb¹", "急事 geb¹xi⁶"] },
            { char: "即", pinyin: "jig¹", words: ["即刻 jig¹heg¹", "即時 jig¹xi⁴"] },
            { char: "及", pinyin: "keb⁶", words: ["及格 keb⁶gag³", "及時 keb⁶xi⁴"] },
            { char: "幾", pinyin: "géi²", words: ["幾多 géi²do¹", "幾時 géi²xi⁴"] },
            { char: "擠", pinyin: "zei¹", words: ["擠擁 zei¹yung²", "排擠 pai⁴zei¹"] },
            { char: "脊", pinyin: "zég³", words: ["背脊 bui³zég³", "脊骨 zég³gued¹"] },
            { char: "計", pinyin: "gei³", words: ["計劃 gei³wag⁶", "設計 qid³gei³"] },
            { char: "寄", pinyin: "géi³", words: ["寄信 géi³sên³", "寄望 géi³mong⁶"] },
            { char: "濟", pinyin: "zei³", words: ["濟南 Zei³nam⁴", "救濟 geo³zei³"] }
          ]
        },
        {
          title: "（五）實況問答練習",
          instruction: "試用粵語口頭回答下列各題。",
          type: "reveal",
          items: [
            { question: "佢哋總共有幾多個人去食飯呀？" },
            { question: "佢哋想要邊張枱呀？" },
            { question: "邊個坐埋便？邊個坐開便呀？" },
            { question: "洗手間喺左手便定係右手便呀？" },
            { question: "嗰度啲冷氣足唔足呀？" },
            { question: "佢點解想同你調位呀？" },
            { question: "你鍾意食廣東菜定係北京菜呀？" },
            { question: "邊個話畀你知唔使收開瓶費㗎？" },
            { question: "你鍾意點菜定係食套餐呀？" },
            { question: "你飲唔飲啤酒呀？" },
            { question: "你鍾意飲邊隻啤酒呀？" },
            { question: "邊個埋單呀？" },
            { question: "畀幾多貼士好呀？" },
            { question: "食唔晒啲嘢，可唔可以打包呀？" }
          ]
        }
      ],

      // 七、粵字辨認
      cantoneseChars: [
        { char: "枱", pinyin: "toi²", examples: ["枱布 toi²bou³（桌布）", "枱面 toi²min²（桌面）"] },
        { char: "樽", pinyin: "zên¹", examples: ["樽枳 zên¹zed¹（瓶塞）", "樽裝 zên¹zong¹（瓶裝）", "按樽 on³zên⁴（押瓶：賣方先收瓶子抵押金，交回空瓶時退還）"] }
      ],

      // 八、短文朗讀（預留 9-4.mp3）
      reading: {
        title: "短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "嗰晚我哋五個人去灣仔酒家食飯。我哋攞咗張近窗口嘅枱。大家坐落後，張先生攞住菜牌（pai²）睇嚟睇去，唔知點乜嘢菜好。最後吳小姐話，不如食個套餐啦，大家都話好，王先生仲叫咗兩樽啤酒、一罐可樂。嗰晚大家食得好開心，總共食咗二百九呀文，加埋貼士，啱啱好三百文。",
            audio: ""
          }
        ]
      }
    },

    // ==================== 第 10 課：香港（已完整填寫） ====================
    {
      id: 10,
      part: "上編",
      title: "香港",
      pinyinTitle: "Hêng¹ gong²",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "將香港建設成自由開放嘅大都會。",
        pinyin: "Zêng¹ Hêng¹gong² gin³qid⁶ xing⁴ ji⁶yeo⁴ hoi¹fong³ gé³ dai⁶dou¹wui⁶.",
        mandarin: "把香港建設成自由開放的大都會。"
      },

      // 一、課文與普通話對譯（預留 10-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "你講得啱，香港係塊福地。",
          pinyin: "Néi⁵ gong² deg¹ ngam¹, Hêng¹gong² hei⁶ fai³ fug¹déi⁶.",
          mandarin: "你說得對，香港是塊福地。",
          audio: ""
        },
        {
          cantonese: "自開埠以嚟，天災有，人禍亦有，",
          pinyin: "Ji⁶ hoi¹feo⁶ yi⁵lei⁴, tin¹zoi¹ yeo⁵, yen⁴wo⁶ yig⁶ yeo⁵,",
          mandarin: "自開埠以來，天災有，人禍也有，",
          audio: ""
        },
        {
          cantonese: "但係，天災人禍之後一直噉衰落去就未試過。",
          pinyin: "dan⁶hei⁶, tin¹zoi¹-yen⁴wo⁶ ji¹heo⁶ yid¹jig⁶ gem² sêu¹log⁶ hêu³ zeo⁶ méi⁶ xi³guo³.",
          mandarin: "但是，天災人禍之後一蹶不振就從未發生。",
          audio: ""
        },
        {
          cantonese: "你有冇聽過《獅子山下》呢隻歌仔先？",
          pinyin: "Néi⁵ yeo⁵ mou⁵ téng¹guo³ “Xi¹ji² San¹ ha⁶” ni¹ zég³ go¹zei² xin¹?",
          mandarin: "你到底聽過《獅子山下》這首歌沒有？",
          audio: ""
        },
        {
          cantonese: "隻歌仔唱嘅正正係香港人嘅拚搏精神。",
          pinyin: "Zég³ go¹zei² cêng³ gé³ jing³jing³hei⁶ Hêng¹gong²yen⁴ gé³ ping³bog³ jing¹sen⁴.",
          mandarin: "這首歌唱的正是香港人的拚搏精神。",
          audio: ""
        },
        {
          cantonese: "喺香港人心目中，最緊要係拚搏精神同法治精神，",
          pinyin: "Hei² Hêng¹gong²yen⁴ sem¹mug⁶ zung¹, zêu³ gen²yiu³ hei⁶ ping³bog³ jing¹sen⁴ tung⁴ fad³ji⁶ jing¹sen⁴,",
          mandarin: "在香港人心目中，最要緊是拚搏精神和法治精神，",
          audio: ""
        },
        {
          cantonese: "加上國際視野，做乜都先人一步。",
          pinyin: "ga¹sêng⁵ guo³zei³ xi⁶yé⁵, zou⁶ med¹ dou¹ xin¹ yen⁴ yed¹ bou⁶.",
          mandarin: "加上國際視野，幹什麼都搶先一步。",
          audio: ""
        },
        {
          cantonese: "就噉將香港建設成自由開放嘅大都會。",
          pinyin: "Zeo⁶ gem² zêng¹ Hêng¹gong² gin³qid⁶ xing⁴ ji⁶yeo⁴ hoi¹fong³ gé³ dai⁶dou¹wui⁶.",
          mandarin: "就這樣把香港建設成自由開放的大都會。",
          audio: ""
        },
        {
          cantonese: "一九九七年香港回歸祖國，",
          pinyin: "Yed¹-geo²-geo²-ced¹ nin⁴ Hêng¹gong² wui⁴guei¹ zou²guog³,",
          mandarin: "一九九七年香港回歸祖國，",
          audio: ""
        },
        {
          cantonese: "從此踏上咗新嘅歷史路程。",
          pinyin: "cung⁴qi² dab⁶sêng⁵zo² sen¹ gé³ lig⁶xi² lou⁶qing⁴.",
          mandarin: "從此踏上了新的歷史路程。",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 10-2.mp3、10-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "啱", pinyin: "ngam¹", meaning: "對，表正確", audio: "" },
          { word: "開埠", pinyin: "hoi¹feo⁶", meaning: "指發展為商業城市", audio: "" },
          { word: "亦", pinyin: "yig⁶", meaning: "〔連詞〕也", audio: "" },
          { word: "一直噉", pinyin: "yid¹jig⁶ gem²", meaning: "一直（含強調的意味）", audio: "" },
          { word: "衰", pinyin: "sêu¹", meaning: "衰敗", audio: "" },
          { word: "落去", pinyin: "log⁶hêu³", meaning: "〔複合趨向補語〕下去", audio: "" },
          { word: "試過", pinyin: "xi³guo³", meaning: "〔動詞〕曾經發生", audio: "" },
          { word: "有冇……先？", pinyin: "yeo⁵ mou⁵ …… xin¹", meaning: "反問句，表深究", audio: "" },
          { word: "歌仔", pinyin: "go¹zei²", meaning: "歌曲（帶「仔」後綴，表親切）", audio: "" },
          { word: "正正係", pinyin: "jing³jing³ hei⁶", meaning: "正是（「正正」重疊，表強調）", audio: "" },
          { word: "緊要", pinyin: "gen²yiu³", meaning: "要緊", audio: "" },
          { word: "同", pinyin: "tung⁴", meaning: "〔連詞〕和", audio: "" },
          { word: "乜", pinyin: "med¹", meaning: "泛指東西，為「乜嘢」的縮略詞", audio: "" },
          { word: "先人一步", pinyin: "xin¹ yen⁴ yed¹ bou⁶", meaning: "「先」用作動詞，固定說法，（比其他人）搶先一步", audio: "" },
          { word: "就噉", pinyin: "zeo⁶ gem²", meaning: "〔句首副詞〕就這樣", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：粵港澳地名",
            layout: "grid",
            items: [
              { word: "廣東省", pinyin: "Guong²dung¹ Sang²", meaning: "", audio: "" },
              { word: "廣州市", pinyin: "Guong²zeo¹ Xi⁵", meaning: "", audio: "" },
              { word: "深圳", pinyin: "Sem¹zen³", meaning: "", audio: "" },
              { word: "羅湖", pinyin: "Lo⁴wu⁴", meaning: "", audio: "" },
              { word: "新界", pinyin: "Sen¹gai³", meaning: "", audio: "" },
              { word: "澳門", pinyin: "Ou³mun²", meaning: "", audio: "" },
              { word: "九龍", pinyin: "Geo²lung⁴", meaning: "", audio: "" },
              { word: "獅子山", pinyin: "Xi¹ji² San¹", meaning: "", audio: "" },
              { word: "太平山", pinyin: "Tai³ping⁴ San¹", meaning: "", audio: "" },
              { word: "維多利亞港", pinyin: "Wei⁴do¹léi⁶a³ Gong²", meaning: "", audio: "" }
            ]
          },
          {
            category: "（二）句子",
            layout: "sentences",
            items: [
              {
                cantonese: "香港勝在有廉政公署。",
                pinyin: "Hêng¹gong² xing³ zoi⁶ yeo⁵ lim⁴jing³ gung¹qu⁵.",
                mandarin: "香港優越之處是有廉政公署。",
                audio: ""
              },
              {
                cantonese: "香港係深水港，澳門係淺水港。",
                pinyin: "Hêng¹gong² hei⁶ sem¹sêu²gong², Ou³mun² hei⁶ qin²sêu²gong².",
                mandarin: "香港是深水港，澳門是淺水港。",
                audio: ""
              },
              {
                cantonese: "我朝朝坐小巴，然後轉地鐵返工。",
                pinyin: "Ngo⁵ jiu¹jiu¹ co⁵ xiu²ba¹, yin⁴heo⁶ jun³ déi⁶tid³ fan¹gung¹.",
                mandarin: "我每天早上乘小巴，然後轉乘地鐵上班。",
                audio: ""
              },
              {
                cantonese: "你有冇去過「有求必應」嘅黃大仙呀？",
                pinyin: "Néi⁵ yeo⁵ mou⁵ hêu³guo³ “yeo⁵keo⁴bid¹ying³” gé³ Wong⁴dai⁶xin¹ a³?",
                mandarin: "你有沒有去過「有求必應」的黃大仙？",
                audio: ""
              },
              {
                cantonese: "喺香港飛去北京，都唔使三個鐘。",
                pinyin: "Hei² Hêng¹gong² féi¹ hêu³ Beg¹ging¹, dou¹ m⁴ sei² sam¹ go³ zung¹.",
                mandarin: "從香港飛到北京，用不了三個小時。",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）「啱」的用法",
          explanation: "「啱」字的基本意義是表示肯定，相當於普通話的「對」、「不錯」、「正確」，可用作形容詞或副詞。",
          subBlocks: [
            {
              subtitle: "1. 形容詞：「啱」",
              pairs: [
                { cantonese: "佢啱，你唔啱。", mandarin: "他對，你不對。" },
                { cantonese: "佢哋兩個，邊個啱呢？", mandarin: "他們兩個，誰對？" },
                { cantonese: "你哋邊個都唔啱。", mandarin: "你們誰也不對。" },
                { cantonese: "佢噉樣講好啱吖。", mandarin: "他這樣講一點兒沒錯。" },
                { cantonese: "去香港仔行呢條路唔啱噃！", mandarin: "到香港仔去走這條路不對呀！" }
              ]
            },
            {
              subtitle: "2. 形容詞作補語",
              pairs: [
                { cantonese: "佢講得啱，你講得唔啱。", mandarin: "他講得對，你講得不對。" },
                { cantonese: "佢哋兩個，邊個講得啱？", mandarin: "他們兩個，誰講得對？" },
                { cantonese: "你哋邊個都講得唔啱。", mandarin: "你們誰也講得不對。" },
                { cantonese: "明明係唔啱，邊個話啱？", mandarin: "明明是不對，誰說對？" }
              ]
            },
            {
              subtitle: "3. 副詞：「啱」（可引申為「合適」；重疊「啱啱」表「剛剛」）",
              pairs: [
                { cantonese: "佢哋喺香港啱食啱住。", mandarin: "他們在香港吃住都挺習慣的。" },
                { cantonese: "啱啱好，一百文，唔使搵。", mandarin: "剛剛好一百塊，用不着找錢。" },
                { cantonese: "呢句話好啱聽。", mandarin: "這句話說得在理。" },
                { cantonese: "呢個菜好啱我哋食。", mandarin: "這個菜挺適合我們的口味。" },
                { cantonese: "呢間屋好啱我哋住。", mandarin: "這間房子我們住挺合適。" },
                { cantonese: "佢啱啱走咗冇幾耐。", mandarin: "他剛剛走了不久。" }
              ]
            }
          ]
        },
        {
          title: "（二）「亦」的用法",
          explanation: "在粵語裏，連詞「亦」往往與「都」連用，以加強語氣，相當於普通話的「也」。",
          pairs: [
            { cantonese: "佢係上海人，佢太太亦都係上海人。", mandarin: "他是上海人，他太太也是上海人。" },
            { cantonese: "佢姓王，佢嘅秘書亦都姓王。", mandarin: "他姓王，他的秘書也姓王。" },
            { cantonese: "我去澳門，佢亦都去澳門。", mandarin: "我去澳門，他也去澳門。" }
          ]
        },
        {
          title: "（三）「衰」的用法",
          explanation: "「衰」的基本意義為「衰落」，在口語中意思較輕：用於「物」相當於「失敗」，用於「人」相當於「差勁」。",
          subBlocks: [
            {
              subtitle: "1. 以「物」為適用對象",
              pairs: [
                { cantonese: "行衰運。", mandarin: "走背運。" },
                { cantonese: "呢件事畀佢搞（gao²）衰晒。", mandarin: "這件事全給他搞糟了。" }
              ]
            },
            {
              subtitle: "2. 以「人」為適用對象",
              pairs: [
                { cantonese: "最衰係你，話嚟又唔嚟。", mandarin: "最差勁是你，說來又不來。" },
                { cantonese: "佢嗰個人好衰㗎，你唔好乜都信佢呀！", mandarin: "他那個人糟透了，你別什麼都相信他呀！" }
              ]
            }
          ]
        },
        {
          title: "（四）動趨結構：動詞＋「落去」",
          explanation: "動補結構主要包括「動結式」及「動趨式」。「動詞＋『落去』」屬動趨式，有具體義，也有抽象義，但多數屬貶義。",
          pairs: [
            { cantonese: "佢身體越嚟越差，一路係噉瘦落去。", mandarin: "他身體越來越壞，持續不斷地消瘦下去。" },
            { cantonese: "我想聽落去，睇佢有乜嘢新嘅想法。", mandarin: "我想聽下去，看他有什麼新的想法。" },
            { cantonese: "係噉等落去，等到幾時喎？", mandarin: "就這樣等下去，要等到什麼時候？" }
          ]
        },
        {
          title: "（五）「試過」",
          subBlocks: [
            {
              subtitle: "1. 「動詞＋經驗」結構",
              pairs: [
                { cantonese: "對鞋試過，唔啱。", mandarin: "那雙鞋我試穿過，不合適。" },
                { cantonese: "呢幾種方法我都試過，冇用。", mandarin: "這幾種方法我也嘗試過，沒用。" }
              ]
            },
            {
              subtitle: "2. 助動詞，多引出負面的結果",
              pairs: [
                { cantonese: "我試過打電話畀佢，冇人接。", mandarin: "我曾經（嘗試）打電話給他，沒人接聽。" },
                { cantonese: "我試過自己揸車去，結果蕩失路。", mandarin: "我曾經（嘗試）自己開車去，結果迷了路。" }
              ]
            },
            {
              subtitle: "3. 動詞，表示某種情況曾經發生過",
              pairs: [
                { cantonese: "飛機遲起飛，試過。", mandarin: "飛機晚點起飛，有。" },
                { cantonese: "香港地震未試過。", mandarin: "香港從未發生過地震。" }
              ]
            }
          ]
        },
        {
          title: "（六）「有冇……先？」",
          explanation: "反問句式，預設懷疑，表示深究，含有普通話裏「到底」、「究竟」的意味。",
          pairs: [
            { cantonese: "你有冇打電話畀佢先？", mandarin: "你到底有沒有打電話給他？" },
            { cantonese: "你琴日有冇去過澳門先？", mandarin: "你昨天究竟有沒有到澳門去？" }
          ]
        },
        {
          title: "（七）連詞：「同」",
          explanation: "相當於普通話的「和」，表示聯合關係，其複合形態為「同埋」（如「我同埋你一齊去」）。但如果「同」包含比較義，句子則不能用「同埋」。",
          pairs: [
            { cantonese: "我同佢一齊上廣州。", mandarin: "我和他一起去廣州。" },
            { cantonese: "香港同澳門都經已回歸祖國嘞。", mandarin: "香港和澳門都已經回歸祖國了。" },
            { cantonese: "我同（✗同埋）佢同年。", mandarin: "我和他同年（出生）。" },
            { cantonese: "我哋同（✗同埋）佢哋唔同。", mandarin: "我們和他們不一樣。" }
          ]
        }
      ],

      // 五（一）語音講解：韻母 ê-, u- 的辨別（無配套錄音）
      phonetics: {
        topic: "韻母 ê-, u- 的辨別",
        fullAudio: "",
        chart: [],
        note: "1. ê、êu、ên、êng、êd、êg 一組韻母在普通話中沒有。ê 是圓唇的 é，開口度比 u 大，且不是介音而是主要元音，切勿把 êu、ên 讀作普通話的 ui、un；另外 êu 中的 u 受圓唇影響，發音實際接近 ü。\n2. u 開頭的韻母有 u、ui、un、ung、ud、ug。粵語沒有介音，ui、un、ung 中的 u 都是主要元音（ung 與普通話 ong 大致相同，但 ui、un 與普通話不同，i、n 是韻尾，且 ui 中的 i 受圓唇 u 影響實際接近 ü）。",
        examples: [],
        contrasts: [],
        drills: {
          lessonWords: [
            { word: "香港", pinyin: "Hêng¹gong²" },
            { word: "衰落去", pinyin: "sêu¹ log⁶hêu³" },
            { word: "迅速", pinyin: "sên³cug¹" },
            { word: "最緊要", pinyin: "zêu³ gen²yiu³" },
            { word: "本身", pinyin: "bun²sen¹" },
            { word: "出名", pinyin: "cêd¹méng²" }
          ],
          extra: [
            {
              text: "貨物出門，恕不退換。",
              pinyin: "Fo³med⁶ cêd¹mun⁴, xu³ bed¹ têu³wun⁶."
            },
            {
              text: "催佢快啲去排隊攞番個玉墜。",
              pinyin: "Cêu¹ kêu⁵ fai³di¹ hêu³ pai⁴dêu² lo²fan¹ go³ yug⁶zêu²."
            },
            {
              text: "小腿 ／ 手腕 ／ 手掌 ／ 背脊 ／ 嘴唇",
              pinyin: "xiu²têu² ／ seo²wun² ／ seo²zêng² ／ bui³zég³ ／ zêu²sên⁴"
            }
          ]
        }
      },

      // 五（二）語彙講解 & 五（三）語法講解
      grammar: [
        {
          title: "語彙講解：語素序比較（粵 AB → 普 BA）",
          explanation: "有一些詞，粵語和普通話用的是相同的兩個語素（字），但排列順序剛好相反：",
          cards: [
            { term: "雞公", mandarin: "公雞" },
            { term: "宵夜", mandarin: "夜宵" },
            { term: "人客", mandarin: "客人" },
            { term: "齊整", mandarin: "整齊" },
            { term: "擠擁", mandarin: "擁擠" },
            { term: "經已", mandarin: "已經" },
            { term: "取錄", mandarin: "錄取" },
            { term: "菜乾", mandarin: "乾菜" },
            { term: "暢順", mandarin: "順暢" },
            { term: "緊要", mandarin: "要緊" }
          ]
        },
        {
          title: "語法講解：「將」字句",
          explanation: "粵語的「將」字句可與普通話的「把」字句相比較，兩者主要功能都在於強調動詞對其對象怎樣「處置」。",
          pairs: [
            { cantonese: "將吳小姐介紹畀高先生。", mandarin: "把吳小姐介紹給高先生。" },
            { cantonese: "將記事簿留低喺辦公室度。", mandarin: "把記事簿留在辦公室裏。" },
            { cantonese: "將嗰件衫買咗落嚟。", mandarin: "把那件上衣買下來。" },
            { cantonese: "將錢存入銀行。", mandarin: "把錢存入銀行。" },
            { cantonese: "將架車停喺呢度。", mandarin: "把車子停在這裏。" }
          ],
          note: "注意：粵語「將」字句的使用頻率遠低於普通話「把」字句，不能將普通話的「把」字句機械對譯為「將」字句：\n• 把張先生找來 → 將張先生搵嚟（✗） → 搵張先生嚟（✓）\n• 把雨傘帶上 → 將把遮帶番（✗） → 帶番把遮（✓）"
        }
      ],

      // 五（四）粵語趣談
      cultureNote: {
        title: "「開埠」、「獅子山」與「仔」",
        content: "1. 開埠：為香港話歷史詞，特指從原來的小漁村開發成商業城市。「埠」原指碼頭，轉指有碼頭的城鎮。近代香港人習慣指南洋（新加坡等）及澳門為「埠」。\n\n2. 獅子山：香港有太平山，九龍有獅子山，彼此遙望相對，都是大香港的地標。獅子山山頂崎嶇，形同獅子頭部，故名。\n\n3. 歌仔：「仔」為後綴，帶有親切色彩，例如：\n• 唱隻歌仔嚟聽下吖。（給我們唱首歌聽聽，好嗎？）\n• 老婆仔（新婚年輕丈夫對妻子的昵稱），今晚食乜呀？\n• 不如搵啲生意仔做下咧？（我說，咱們做點兒小買賣，好嗎？）\n\n注意：「冇呢隻歌仔唱嘞」是一句俗語，意味「老一套，不中用了」。"
      },

      // 六、傳意項目介紹（上編無此項）
      communicative: {
        topic: "",
        items: []
      },

      // 六、練習（第 2、3 題為即時批改填字互動）
      exerciseGroups: [
        {
          title: "（一）試讀下列音節，然後以粵語讀出由這些音節組成的詞語",
          instruction: "重點練習 ê-（ê、êu、ên、êng）與 u-（ui、un）兩組韻母音節及詞語。",
          type: "contrast",
          pairs: [
            "dê tê lê ／ hê",
            "dêu têu nêu lêu ／ zêu cêu sêu yêu ／ gêu kêu hêu",
            "dên tên lên ／ zên cên sên yên",
            "nêng lêng ／ zêng cêng sêng yêng ／ gêng kêng hêng",
            "bui pui mui fui ／ gui kui wui",
            "bun pun mun fun ／ gun wun"
          ],
          items: [
            { char: "強搶", pinyin: "kêng⁴cêng²", words: [] },
            { char: "論據", pinyin: "lên⁶gêu³", words: [] },
            { char: "相聚", pinyin: "sêng¹zêu⁶", words: [] },
            { char: "長靴", pinyin: "cêng⁴hê¹", words: [] },
            { char: "背叛", pinyin: "bui³bun⁶", words: [] },
            { char: "半碗", pinyin: "bun³wun²", words: [] },
            { char: "會館", pinyin: "wui⁶gun²", words: [] },
            { char: "賠款", pinyin: "pui⁴fun²", words: [] }
          ]
        },
        {
          title: "（二）試根據下列各組粵語注音，正確指出所屬詞語",
          instruction: "在框內輸入對應的漢字詞語，填完後點擊「檢查答案」。",
          type: "fill-word",
          items: [
            { prompt: "fung¹cêu³", answer: "風趣", accept: ["風趣", "风趣"] },
            { prompt: "zên³gung¹", answer: "進攻", accept: ["進攻", "进攻"] },
            { prompt: "fu⁵nêu⁵", answer: "婦女", accept: ["婦女", "妇女"] },
            { prompt: "zêng¹wu⁴", answer: "漿糊", accept: ["漿糊", "浆糊"] },
            { prompt: "gêu⁶fun²", answer: "巨款", accept: ["巨款"] },
            { prompt: "zêng¹yêng⁴", answer: "張揚", accept: ["張揚", "张扬"] }
          ]
        },
        {
          title: "（三）先正確讀出下列句子，然後把每個字的粵語音標寫在下方框中",
          instruction: "填入完整小寫拼音＋聲調數字 1–6（如：ngo5；可複製特殊元音：é、ê）。",
          type: "fill-char",
          sentences: [
            {
              label: "（1）我今年二十三歲，係秘書。",
              chars: [
                { char: "我", answer: "ngo5", pinyin: "ngo⁵" },
                { char: "今", answer: "gem1", pinyin: "gem¹" },
                { char: "年", answer: "nin4", pinyin: "nin⁴" },
                { char: "二", answer: "yi6", pinyin: "yi⁶" },
                { char: "十", answer: "seb6", pinyin: "seb⁶" },
                { char: "三", answer: "sam1", pinyin: "sam¹" },
                { char: "歲", answer: "sêu3", pinyin: "sêu³" },
                { char: "係", answer: "hei6", pinyin: "hei⁶" },
                { char: "秘", answer: "béi3", pinyin: "béi³" },
                { char: "書", answer: "xu1", pinyin: "xu¹" }
              ]
            },
            {
              label: "（2）我返朝九晚五，星期六休息。",
              chars: [
                { char: "我", answer: "ngo5", pinyin: "ngo⁵" },
                { char: "返", answer: "fan1", pinyin: "fan¹" },
                { char: "朝", answer: "jiu1", pinyin: "jiu¹" },
                { char: "九", answer: "geo2", pinyin: "geo²" },
                { char: "晚", answer: "man5", pinyin: "man⁵" },
                { char: "五", answer: "ng5", pinyin: "ng⁵" },
                { char: "星", answer: "xing1", pinyin: "xing¹" },
                { char: "期", answer: "kéi4", pinyin: "kéi⁴" },
                { char: "六", answer: "lug6", pinyin: "lug⁶" },
                { char: "休", answer: "yeo1", pinyin: "yeo¹" },
                { char: "息", answer: "xig1", pinyin: "xig¹" }
              ]
            }
          ]
        },
        {
          title: "（四）實況問答練習",
          instruction: "試用粵語口頭回答下列各題。",
          type: "reveal",
          items: [
            { question: "「香港係塊福地」，呢句話啱唔啱呢？" },
            { question: "香港係喺邊年開埠嘅呢？" },
            { question: "自開埠以嚟，香港發展係唔係好順利（sên⁶léi⁶）呢？" },
            { question: "打擊（da²gig¹）香港最慘係喺邊個時期呀？" },
            { question: "日本係喺幾時佔領香港嘅呢？" },
            { question: "光復之後，香港係點樣發展呢？" },
            { question: "香港嘅發展有乜嘢好嘅因素呢？" },
            { question: "最緊要嘅因素係乜呢？" },
            { question: "你喺邊方面最鍾意香港人呢？" },
            { question: "你喺邊方面最唔鍾意香港人呢？" }
          ]
        }
      ],

      // 本課無粵字辨認，留空自動隱藏
      cantoneseChars: [],

      // 七、短文朗讀（預留 10-4.mp3）
      reading: {
        title: "短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "香港係塊福地，呢句話講得好啱。點解呢？睇下歷史就知。天災人禍香港都試過有，之但係喺香港人嘅心目中，優越嘅地理條件同埋可遇不可求嘅歷史因素固然重要，至緊要仲係拚搏精神同法治精神。加上國際視野，做乜都先人一步，唔發達都幾難。",
            audio: ""
          }
        ]
      }
    },
    
// ==================== 第 11 課：開戶口（已完整填寫） ====================
    {
      id: 11,
      part: "中編",
      title: "開戶口",
      pinyinTitle: "Hoi¹ wu⁶ heo²",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "唔該填寫呢份表，另外畀個身份證我影印吖。",
        pinyin: "M⁴goi¹ tin⁴sé² ni¹ fen⁶ biu², ling⁶ngoi⁶ béi² go³ sen¹fen²jing³ ngo⁵ ying²yen³ a¹.",
        mandarin: "請把這份表格填上，另外，把身份證給我，我去複印一下。"
      },

      // 一、課文與普通話對譯（預留 11-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "請問點樣喺度開戶口呀？",
          pinyin: "Céng²men⁶ dim²yêng² hei² dou⁶ hoi¹ wu⁶heo² a³?",
          mandarin: "請問怎樣在這兒開戶口？",
          audio: ""
        },
        {
          cantonese: "開個儲蓄戶口，係唔係呀？",
          pinyin: "Hoi¹ go³ qu⁵cug¹ wu⁶heo², hei⁶ m⁴ hei⁶ a³?",
          mandarin: "是開個儲蓄戶口嗎？",
          audio: ""
        },
        {
          cantonese: "好簡單啫，一百文就可以嘞。",
          pinyin: "Hou² gan²dan¹ zé¹, yed¹bag³ men¹ zeo⁶ ho²yi⁵ lag³.",
          mandarin: "很簡單，存一百塊錢就可以了。",
          audio: ""
        },
        {
          cantonese: "唔該填寫呢份表，另外畀個身份證我影印吖。",
          pinyin: "M⁴goi¹ tin⁴sé² ni¹ fen⁶ biu², ling⁶ngoi⁶ béi² go³ sen¹fen²jing³ ngo⁵ ying²yen³ a¹.",
          mandarin: "請把這份表格填上，另外，把身份證給我，我去複印一下。",
          audio: ""
        },
        {
          cantonese: "嗱，你而家攞住呢份填好嘅表去嗰便櫃枱辦理就得㗎喇。",
          pinyin: "Na⁴, néi⁵ yi⁴ga¹ lo²ju⁶ ni¹ fen⁶ tin⁴ hou² gé³ biu² hêu³ go²bin⁶ guei⁶toi² ban⁶léi⁵ zeo⁶ deg¹ ga³la³.",
          mandarin: "好，你現在拿着這份填寫好的表格上那邊櫃枱辦理就可以了。",
          audio: ""
        },
        {
          cantonese: "係去邊個櫃枱至啱呀？",
          pinyin: "Hei⁶ hêu³ bin¹go³ guei⁶toi² ji³ ngam¹ a³?",
          mandarin: "上哪個櫃枱辦理的呀？",
          audio: ""
        },
        {
          cantonese: "第三至第八號櫃枱，是但邊個都得嘅。",
          pinyin: "Dei⁶-sam¹ ji³ dei⁶-bad³ hou⁶ guei⁶toi², xi⁶dan⁶ bin¹go³ dou¹ deg¹ gé³.",
          mandarin: "第三至第八號櫃枱，隨便哪個都行。",
          audio: ""
        },
        {
          cantonese: "請過嚟呢便啦。（櫃枱小姐）",
          pinyin: "Céng² guo³lei⁴ ni¹bin⁶ la¹.",
          mandarin: "（櫃枱小姐）請上這邊來。",
          audio: ""
        },
        {
          cantonese: "係，我想開個戶口。",
          pinyin: "Hei⁶, ngo⁵ sêng² hoi¹ go³ wu⁶heo².",
          mandarin: "唉，我想開個戶口。",
          audio: ""
        },
        {
          cantonese: "你想入幾多錢呢？",
          pinyin: "Néi⁵ sêng² yeb⁶ géi²do¹ qin² né¹?",
          mandarin: "你想存多少錢呢？",
          audio: ""
        },
        {
          cantonese: "入五千文。",
          pinyin: "Yeb⁶ ng⁵qin¹ men¹.",
          mandarin: "存五千塊吧。",
          audio: ""
        },
        {
          cantonese: "唔該你喺呢度大力啲簽個名。",
          pinyin: "M⁴goi¹ néi⁵ hei² ni¹dou⁶ dai⁶lig⁶ di¹ qim¹ go³ méng².",
          mandarin: "勞駕你在這兒使點兒勁簽個名。",
          audio: ""
        },
        {
          cantonese: "呢個係你嘅印鑑，寫清楚啲喎。",
          pinyin: "Ni¹go³ hei⁶ néi⁵ gé³ yen³gam³, sé² qing¹co² di¹ wo³.",
          mandarin: "這是你的印鑑，得寫清楚點兒。",
          audio: ""
        },
        {
          cantonese: "唔該喺嗰便等一陣，做好我會叫你㗎嘞。",
          pinyin: "M⁴goi¹ hei² go²bin⁶ deng² yed¹zen⁶, zou⁶hou² ngo⁵ wui⁵ giu³ néi⁵ ga³lag³.",
          mandarin: "請你在那邊兒稍等一下，辦好了我會叫你的。",
          audio: ""
        },
        {
          cantonese: "嗱，你嘅存摺得嘞。",
          pinyin: "Na⁴, néi⁵ gé³ qun⁴jib³ deg¹ lag³.",
          mandarin: "好，你的存摺，辦妥了。",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 11-2.mp3、11-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "喺度", pinyin: "hei² dou⁶", meaning: "在這", audio: "" },
          { word: "影印", pinyin: "ying²yen³", meaning: "複印", audio: "" },
          { word: "嗱", pinyin: "na⁴", meaning: "〔語氣詞〕表示承接", audio: "" },
          { word: "而家", pinyin: "yi⁴ga¹", meaning: "現在", audio: "" },
          { word: "攞住", pinyin: "lo²ju⁶", meaning: "拿", audio: "" },
          { word: "嗰便", pinyin: "go²bin⁶", meaning: "那邊", audio: "" },
          { word: "得", pinyin: "deg¹", meaning: "行；可以", audio: "" },
          { word: "（係）……至啱", pinyin: "(hei⁶) …… ji³ ngam¹", meaning: "……才對", audio: "" },
          { word: "是但", pinyin: "xi⁶dan⁶", meaning: "隨便", audio: "" },
          { word: "入（錢）", pinyin: "yeb⁶ (qin²)", meaning: "存（錢）", audio: "" },
          { word: "文／蚊", pinyin: "men¹", meaning: "塊錢", audio: "" },
          { word: "大力", pinyin: "dai⁶lig⁶", meaning: "使勁；用力", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：銀行與理財",
            layout: "grid",
            items: [
              { word: "利息", pinyin: "léi⁶xig¹", meaning: "", audio: "" },
              { word: "支票", pinyin: "ji¹piu³", meaning: "", audio: "" },
              { word: "簽仄", pinyin: "qim¹cég¹", meaning: "簽署支票（「仄」為英文 cheque 音譯）", audio: "" },
              { word: "過數", pinyin: "guo³sou³", meaning: "對方款項轉入己方戶口，或相反", audio: "" },
              { word: "打簿", pinyin: "da²bou²", meaning: "到銀行櫃枱或打簿機查核戶口結存情況", audio: "" },
              { word: "港幣存款", pinyin: "gong²bei⁶ qun⁴fun²", meaning: "", audio: "" },
              { word: "外幣存款", pinyin: "ngoi⁶bei⁶ qun⁴fun²", meaning: "", audio: "" },
              { word: "自動轉賬", pinyin: "ji⁶dung⁶ jun²zêng³", meaning: "", audio: "" },
              { word: "銀行貸款", pinyin: "ngen⁴hong⁴ tai³fun²", meaning: "", audio: "" },
              { word: "銀行月結單", pinyin: "ngen⁴hong⁴ yud⁶gid³dan¹", meaning: "", audio: "" }
            ]
          },
          {
            category: "（二）句子",
            layout: "sentences",
            items: [
              {
                cantonese: "申請信用咭要五個工作日。",
                pinyin: "Sen¹qing² sên³yung⁶kad¹ yiu³ ng⁵ go³ gung¹zog³yed⁶.",
                mandarin: "申請信用卡要五個工作天。",
                audio: ""
              },
              {
                cantonese: "你張咭仲剩番三個月到期。",
                pinyin: "Néi⁵ zêng¹ kad¹ zung⁶ jing⁶fan¹ sam¹ go³ yud⁶ dou³kéi⁴.",
                mandarin: "你的卡還有三個月就到期了。",
                audio: ""
              },
              {
                cantonese: "諗唔諗住而家就換張新咭呀？",
                pinyin: "Nem⁵ m⁴ nem⁵ju⁶ yi⁴ga¹ zeo⁶ wun⁶ zêng¹ sen¹kad¹ a³?",
                mandarin: "現在就給你換新卡好嗎？",
                audio: ""
              },
              {
                cantonese: "換一萬人民幣要幾多港紙呀？",
                pinyin: "Wun⁶ yed¹man⁶ yen⁴men⁴bei⁶ yiu³ géi²do¹ gong²ji² a³?",
                mandarin: "換一萬人民幣，港幣要多少？",
                audio: ""
              },
              {
                cantonese: "存十萬文美金月息有幾多度？",
                pinyin: "Qun⁴ seb⁶man⁶ men¹ méi⁵gem¹ yud⁶xig¹ yeo⁵ géi²do¹ dou²?",
                mandarin: "存十萬塊美金月息大約是多少？",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）「得」的用法",
          explanation: "粵語的「得」相當於普通話的「行」、「可以」，經常由副詞「就」、「都」（＝「也」）等引出置於句末。",
          pairs: [
            { cantonese: "你去搵吳先生辦理就得㗎嘞。", mandarin: "你去找吳先生辦理就可以了。" },
            { cantonese: "行呢條路去灣仔都得。", mandarin: "去灣仔走這條路也行。" }
          ]
        },
        {
          title: "（二）「（係）……至啱」",
          explanation: "相當於普通話的「（是）……才對」，表示調整原有的判斷。用「係」字開頭的無主句，「係」字起強調的作用。",
          pairs: [
            { cantonese: "係去邊便至啱呀？", mandarin: "是到哪邊兒才對呀？" },
            { cantonese: "你去問高小姐至啱。", mandarin: "你去問高小姐才對。" },
            { cantonese: "找番二十文（先）至啱。", mandarin: "找回二十塊才對。" }
          ]
        },
        {
          title: "（三）「是但／求其」＋泛指詞",
          explanation: "「是但／求其」即「隨便」，於其後加泛指詞表示開放性的選擇。",
          pairs: [
            { cantonese: "是但邊個都得。", mandarin: "隨便哪個都行。" },
            { cantonese: "是但幾時去都得。", mandarin: "隨便什麼時候去都可以。" },
            { cantonese: "食乜嘢好呀？——求其乜都好啦。", mandarin: "吃什麼好啊？——隨便／什麼都可以。" }
          ]
        },
        {
          title: "（四）數詞＋「銀」",
          explanation: "表示金錢數目一般用「文」作單位（即「元」或「塊錢」），如「三百五十文」。若金額為整數「百」、「千」、「萬」，可以用「銀」代替「文」。",
          pairs: [
            { cantonese: "三百五十文", mandarin: "三百五十元" },
            { cantonese: "兩萬文 ／ 兩萬銀", mandarin: "兩萬塊" }
          ]
        },
        {
          title: "（五）形容詞＋「啲」",
          explanation: "在粵語形容詞之後加詞尾「啲」，表示程度稍微加深。如「清楚啲」即「清楚點兒」。",
          pairs: [
            { cantonese: "今日忙啲。", mandarin: "今天有點兒忙。" },
            { cantonese: "呢度好危險，小心啲。", mandarin: "這裏很危險，小心點兒。" }
          ]
        }
      ],

      // 五（一）語音講解：關於 ng 聲母（無配套錄音）
      phonetics: {
        topic: "關於 ng 聲母",
        fullAudio: "",
        chart: [
          { symbol: "普 y → ng", char: "雅", ipa: "nga⁵" },
          { symbol: "普 y → ng", char: "藝", ipa: "ngei⁶" },
          { symbol: "普 y → ng", char: "岩", ipa: "ngam⁴" },
          { symbol: "普 y → ng", char: "顏", ipa: "ngan⁴" },
          { symbol: "普 y → ng", char: "眼", ipa: "ngan⁵" },
          { symbol: "普 y → ng", char: "硬", ipa: "ngang⁶" },
          { symbol: "普 w → ng", char: "瓦", ipa: "nga⁵" },
          { symbol: "普 w → ng", char: "危", ipa: "ngei⁴" },
          { symbol: "普 w → ng", char: "偽", ipa: "ngei⁶" },
          { symbol: "普 w → ng", char: "我", ipa: "ngo⁵" },
          { symbol: "普 w → ng", char: "餓", ipa: "ngo⁶" },
          { symbol: "普 w → ng", char: "外", ipa: "ngoi⁶" },
          { symbol: "普 ∅ → ng", char: "捱", ipa: "ngai⁴" },
          { symbol: "普 ∅ → ng", char: "額", ipa: "ngag⁶" },
          { symbol: "普 ∅ → ng", char: "癌", ipa: "ngam⁴" },
          { symbol: "普 ∅ → ng", char: "鵝", ipa: "ngo⁴" },
          { symbol: "普 ∅ → ng", char: "鱷", ipa: "ngog⁶" }
        ],
        chartFootnote: "* 上方展示普通話 y、w 及零聲母（∅）對應粵語 ng 聲母的常見字。",
        note: "1. 在普通話中沒有 ng 聲母。粵語 ng 是後鼻音，發音部位與 g 相同。如發「銀 ngen⁴」時，連讀「滙豐銀行（Wui⁶fung¹ Ngen⁴hong⁴）」較容易感覺 ng 的位置。\n2. 粵語 ng 聲母的字，主要對應普通話的 y 聲母、w 聲母和零聲母（∅）的字。",
        examples: [
          { label: "(1) 牙", words: [{ word: "整牙", pinyin: "jing²nga⁴" }, { word: "以牙還牙", pinyin: "yi⁵ nga⁴ wan⁴ nga⁴" }] },
          { label: "(2) 眼", words: [{ word: "冷眼", pinyin: "lang⁵ngan⁵" }, { word: "有眼光", pinyin: "yeo⁵ ngan⁵guong¹" }] },
          { label: "(3) 咬", words: [{ word: "狂咬", pinyin: "kuong⁴ngao⁵" }, { word: "咬實牙根", pinyin: "ngao⁵ sed⁶ nga⁴gen¹" }] },
          { label: "(4) 我", words: [{ word: "同我", pinyin: "tung⁴ngo⁵" }, { word: "我哋", pinyin: "ngo⁵déi⁶" }] },
          { label: "(5) 外", words: [{ word: "中外", pinyin: "zung¹ngoi⁶" }, { word: "外國", pinyin: "ngoi⁶guog³" }] }
        ],
        contrasts: [
          {
            title: "特別注意：下列幾組字在粵語裏是同音字",
            pairs: [
              "瓦 — 雅：缸瓦 gong¹nga⁵ — 文雅 men⁴nga⁵",
              "癌 — 岩：生癌 sang¹ngam⁴ — 岩石 ngam⁴ség⁶",
              "偽 — 藝：虛偽 hêu¹ngei⁶ — 藝術 ngei⁶sêd⁶",
              "餓 — 臥：肚餓 tou⁵ngo⁶ — 臥底 ngo⁶dei²",
              "鱷 — 岳：鱷魚 ngog⁶yu⁴ — 岳父 ngog⁶fu²"
            ]
          }
        ],
        drills: {
          lessonWords: [],
          extra: [
            {
              text: "我喺澳門捱餓，偶然見到有人賣燒鵝，啱我。",
              pinyin: "Ngo⁵ hei² Ou³mun² ngai⁴ngo⁶, ngeo⁵yin⁴ gin³dou² yeo⁵ yen⁴ mai⁶ xiu¹ngo², ngam¹ ngo⁵."
            },
            {
              text: "嚴先生係牙醫，牛先生係演藝界人士，顏先生研究岩石，魏先生又玩音樂又做司儀。",
              pinyin: "Yim⁴ xin¹sang¹ hei⁶ nga⁴yi¹, Ngeo⁴ xin¹sang¹ hei⁶ yin²ngei⁶gai³ yen⁴xi⁶, Ngan⁴ xin¹sang¹ yin⁴geo³ ngam⁴ség⁶, Ngei⁶ xin¹sang¹ yeo⁶ wan² yem¹ngog⁶ yeo⁶ zou⁶ xi¹yi⁴."
            }
          ]
        }
      },

      // 五（二）語法講解：「住」的用法
      grammar: [
        {
          title: "「住」的用法",
          explanation: "粵語裏的「住」字用法很多，主要有三類：",
          subBlocks: [
            {
              subtitle: "1. 充當述語動詞",
              pairs: [
                { cantonese: "佢住喺灣仔。", mandarin: "他住在灣仔。" }
              ]
            },
            {
              subtitle: "2. 充當結果補語",
              pairs: [
                { cantonese: "接住個波", mandarin: "把球接着" },
                { cantonese: "閂住度門", mandarin: "把門閂上" }
              ]
            },
            {
              subtitle: "3. 充當體貌助詞（表示動作仍在進行或存續靜止狀態，相當於普通話的「着」）",
              pairs: [
                { cantonese: "佢攞住把遮。", mandarin: "他拿着雨傘。" },
                { cantonese: "我一路跟住佢。", mandarin: "我一路跟着他。" },
                { cantonese: "辦公室開住度門。", mandarin: "辦公室的門開着。" },
                { cantonese: "一便做嘢，一便聽住音樂。", mandarin: "一邊幹活，一邊聽着音樂。" },
                { cantonese: "佢差唔多七點鐘就喺嗰度等住你。", mandarin: "他差不多七點鐘就在那裏等着你。" }
              ]
            }
          ],
          note: "注意：普通話的「住」作補語常表牢固、穩當；粵語的「住」意思較輕，僅強調結果本身，若要強調牢固或穩當多用「實」字：\n• 把球接住 → 接住個波 ／ 接實個波\n• 把門閂住 → 閂住度門 ／ 閂實度門"
        }
      ],

      // 五（三）粵語趣談
      cultureNote: {
        title: "港幣坊間稱呼與「水為財」",
        content: "1. 港幣的坊間稱呼：一千面額的紙幣叫「金牛」，五百面額的叫「大牛」，一百的叫「紅衫魚」，舊版十元叫「青蟹」、新版叫「花蟹」，都是依據鈔票的顏色和圖案而得名的。\n\n2. 香港有句俗語「水為財」，由此衍生出不少帶有「水」字的複合詞組：",
        cards: [
          { term: "佢大把水。", mandarin: "他很有錢。" },
          { term: "佢冇乜水。", mandarin: "他錢不多。" },
          { term: "喂，磅水呀！", mandarin: "喂，給錢啊。" },
          { term: "貨不對辦，梗係叫佢回水。", mandarin: "到貨跟樣品不符，當然要他退錢。" },
          { term: "佣金要五百文，食水深啲喎！", mandarin: "佣金要五百塊，賺得太狠了吧！" }
        ]
      },

      // 六、傳意項目介紹：請求（中編起新增板塊，純閱讀無播音）
      communicative: {
        topic: "請求",
        items: [
          { phrase: "（1）唔該你", example: "唔該你遞一遞畀我。" },
          { phrase: "（2）麻煩你", example: "麻煩你話聲畀佢知，我聽日會去搵佢。" },
          { phrase: "（3）我想拜託你（做某事）", example: "我想拜託你幫我帶啲嘢畀佢，方唔方便呢？" },
          { phrase: "（4）我想求你（做某事）", example: "我想求你畀個機會佢。" },
          { phrase: "（5）有件事想你幫（下）忙", example: "有件事想你幫下忙，你代我去接佢得唔得？" }
        ]
      },

      // 七、練習（含選擇題、填字題、新詞認讀與口語問答）
      exerciseGroups: [
        {
          title: "（一）請選出適當的粵語注音答案",
          instruction: "點擊你認為正確的粵語拼音選項。",
          type: "choice",
          items: [
            { question: "電話", options: ["din⁶wa²", "tin⁶wa²", "tin⁶waa²", "ding⁶wa²"], answer: "din⁶wa²" },
            { question: "姓張", options: ["xing³ Zéng¹", "xing³ Zêng¹", "séng³ Zêng¹", "xing³ Cêng¹"], answer: "xing³ Zêng¹" },
            { question: "嗰度", options: ["goi¹du⁶", "go²du⁶", "gu²dou⁶", "go²dou⁶"], answer: "go²dou⁶" },
            { question: "得閒", options: ["dég¹han⁴", "dég¹hen⁴", "deg¹han⁴", "dag¹han⁴"], answer: "deg¹han⁴" },
            { question: "三個", options: ["sam¹ go³", "sem¹ go³", "san¹ go³", "sam¹ go²"], answer: "sam¹ go³" }
          ]
        },
        {
          title: "（二）寫出下列句子中用粵語拼音標出的詞語漢字",
          instruction: "請準確讀出句子，並在框內寫上拼音對應的詞語（第 5 句拆為兩格方便核對）。",
          type: "fill-word",
          items: [
            { prompt: "呢度冇姓 Cen⁴。", answer: "陳", accept: ["陳", "陈"] },
            { prompt: "我哋喺 Tin¹xing¹ 碼頭度等啦。", answer: "天星", accept: ["天星"] },
            { prompt: "你哋去灣仔 ding⁶hei⁶ 去北角呀？", answer: "定係", accept: ["定係", "定系"] },
            { prompt: "件衫 lug⁶a⁶ léng⁴ 文。", answer: "六十零", accept: ["六十零", "六呀零"] },
            { prompt: "（5-1）今日太陽咁 mang⁵，", answer: "猛", accept: ["猛"] },
            { prompt: "（5-2）坐 dig¹xi² 罷啦。", answer: "的士", accept: ["的士"] }
          ]
        },
        {
          title: "（三）請認讀下列拼音，學習幾個新詞語",
          type: "contrast",
          pairs: [],
          items: [
            { char: "咧啡", pinyin: "lé⁵fé⁵", words: ["吊兒郎當、不修邊幅"] },
            { char: "擒青", pinyin: "kem⁴céng¹", words: ["魯莽、匆匆忙忙"] },
            { char: "核突", pinyin: "wed⁶ded⁶", words: ["難看、難聽、肉麻"] },
            { char: "蠱惑", pinyin: "gu²wag⁶", words: ["詭計多端"] }
          ]
        },
        {
          title: "（四）請回答下列問題",
          instruction: "試用粵語口頭回答下列各題。",
          type: "reveal",
          items: [
            { question: "要幾多錢先至可以喺銀行開個戶口呀？" },
            { question: "開銀行戶口要填寫啲乜嘢資料呀？" },
            { question: "使唔使填埋屋企嘅電話同地址呢？" },
            { question: "銀行職員攞你嘅身份證做乜？" },
            { question: "你今日喺銀行入咗幾多錢呀？" },
            { question: "你今日喺銀行攞咗幾多錢出嚟呀？" },
            { question: "你喺邊間銀行有戶口？" },
            { question: "你有冇提款咭？" },
            { question: "你知唔知利息點計？" },
            { question: "出外便食飯簽仄得唔得？" }
          ]
        }
      ],

      // 中編起無粵字辨認，留空自動隱藏
      cantoneseChars: [],

      // 八、短文朗讀（預留 11-4.mp3）
      reading: {
        title: "短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "阿新返工嗰度左近有間銀行，佢貪方便就喺嗰度開咗個戶口。嗰日佢去銀行問啲職員點開戶口，有位小姐幫佢一一填妥啲資料，個人姓名，通訊地址啦，公司名稱同埋地址啦，仲要寫埋電話號碼；又攞咗佢嘅身份證去影印。之後阿新就行埋櫃枱辦理手續。其實手續好簡單啫，個零兩個字就攞到本新簿仔。而家阿新有三本唔同銀行嘅簿仔，一張提款咭，存錢攞錢都好方便。",
            audio: ""
          }
        ]
      }
    },

    // ==================== 第 12 課：買餸（已完整填寫） ====================
    {
      id: 12,
      part: "中編",
      title: "買餸",
      pinyinTitle: "Mai⁵ sung³",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "啲提子點賣呀？——十八文一磅。",
        pinyin: "Di¹ tei⁴ji² dim² mai⁶ a³? — Seb⁶bad³ men¹ yed¹ bong⁶.",
        mandarin: "葡萄多少錢？——十八塊錢一磅。"
      },

      // 一、課文與普通話對譯（預留 12-1.mp3 時間軸，含場景分隔）
      dialogues: [
        { scene: "（在肉檔）" },
        {
          cantonese: "唔該同我稱半斤瘦肉吖。",
          pinyin: "M⁴goi¹ tung⁴ ngo⁵ qing³ bun³ gen¹ seo³yug⁶ a¹.",
          mandarin: "勞駕給我約半斤瘦肉吧。",
          audio: ""
        },
        {
          cantonese: "呢嚿好唔好？",
          pinyin: "Ni¹ geo⁶ hou² m⁴ hou²?",
          mandarin: "這塊怎麼樣？",
          audio: ""
        },
        {
          cantonese: "唔好，唔好，肥騰騰，要嚿瘦啲嘅。",
          pinyin: "M⁴ hou², m⁴ hou², féi⁴ten⁴ten⁴, yiu³ geo⁶ seo³ di¹ gé³.",
          mandarin: "不要不要。太肥了，要精瘦的。",
          audio: ""
        },
        { scene: "（肉店職員稱了稱）" },
        {
          cantonese: "呢嚿嘞，多咗啲喎，廿三文啦。",
          pinyin: "Ni¹ geo⁶ lag³, do¹zo² di¹ wo³, ya⁶sam¹ men¹ la¹.",
          mandarin: "這塊怎麼樣？稍多了一點兒，二十三塊錢吧。",
          audio: ""
        },
        {
          cantonese: "你哋啲豬膶新唔新鮮呀？",
          pinyin: "Néi⁵déi⁶ di¹ ju¹yên² sen¹ m⁴ sen¹xin¹ a³?",
          mandarin: "你們的豬肝新鮮嗎？",
          audio: ""
        },
        {
          cantonese: "梗係新鮮啦，你自己睇嘞。",
          pinyin: "Geng²hei⁶ sen¹xin¹ la¹, néi⁵ ji⁶géi² tei² lag³.",
          mandarin: "當然新鮮，你自己瞧瞧吧。",
          audio: ""
        },
        {
          cantonese: "又係嚟半斤啦，多啲冇所謂。",
          pinyin: "Yeo⁶ hei⁶ lei⁴ bun³ gen¹ la¹, do¹ di¹ mou⁵so²wei⁶.",
          mandarin: "還是來半斤吧，多點兒也行。",
          audio: ""
        },
        {
          cantonese: "整幾嚿煲湯骨咧？搭夠一百文。",
          pinyin: "Jing² géi² geo⁶ bou¹tong¹gued¹ lé⁴? Dab³ geo³ yed¹bag³ men¹.",
          mandarin: "來點兒熬湯骨好嗎？湊夠一百塊。",
          audio: ""
        },
        {
          cantonese: "得，就呢幾嚿啦。",
          pinyin: "Deg¹, zeo⁶ ni¹ géi² geo⁶ la¹.",
          mandarin: "行，就這幾塊好了。",
          audio: ""
        },
        { scene: "（在水果攤販面前）" },
        {
          cantonese: "啲提子點賣呀？",
          pinyin: "Di¹ tei⁴ji² dim² mai⁶ a³?",
          mandarin: "葡萄多少錢？",
          audio: ""
        },
        {
          cantonese: "十八文一磅。",
          pinyin: "Seb⁶bad³ men¹ yed¹ bong⁶.",
          mandarin: "十八塊錢一磅。",
          audio: ""
        },
        {
          cantonese: "甜唔甜㗎？",
          pinyin: "Tim⁴ m⁴ tim⁴ ga³?",
          mandarin: "甜不甜呀？",
          audio: ""
        },
        {
          cantonese: "呢隻酸酸地，好好食㗎。",
          pinyin: "Ni¹ zég³ xun¹xun¹déi², hou² hou²xig⁶ ga³.",
          mandarin: "這種稍帶酸味。挺好吃的。",
          audio: ""
        },
        {
          cantonese: "同我睇下呢揪幾重？",
          pinyin: "Tung⁴ ngo⁵ tei²ha⁵ ni¹ ceo¹ géi² cung⁵?",
          mandarin: "給我稱稱這一嘟嚕看看。",
          audio: ""
        },
        {
          cantonese: "一磅鬆啲，廿文畀你啦。",
          pinyin: "Yed¹ bong⁶ sung¹ di¹, ya⁶ men¹ béi² néi⁵ la¹.",
          mandarin: "一磅多一點兒，二十塊錢賣給你吧。",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 12-2.mp3、12-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "稱", pinyin: "qing³", meaning: "〔動詞〕稱", audio: "" },
          { word: "嚿", pinyin: "geo⁶", meaning: "〔量詞〕塊", audio: "" },
          { word: "唔好", pinyin: "m⁴ hou²", meaning: "不好；不要", audio: "" },
          { word: "肥騰騰", pinyin: "féi⁴ten⁴ten⁴", meaning: "肥實（指脂肪多）", audio: "" },
          { word: "豬膶", pinyin: "ju¹yên²", meaning: "豬肝", audio: "" },
          { word: "梗係", pinyin: "geng²hei⁶", meaning: "當然（是）", audio: "" },
          { word: "搭夠", pinyin: "dab³ geo³", meaning: "湊夠", audio: "" },
          { word: "找番", pinyin: "zao²fan¹", meaning: "找回（零錢）", audio: "" },
          { word: "提子", pinyin: "tei⁴ji²", meaning: "葡萄", audio: "" },
          { word: "隻", pinyin: "zég³", meaning: "〔量詞〕指商品的種類", audio: "" },
          { word: "酸酸地", pinyin: "xun¹xun¹déi²", meaning: "稍微帶酸味", audio: "" },
          { word: "揪", pinyin: "ceo¹", meaning: "〔量詞〕串；嘟嚕", audio: "" },
          { word: "鬆（啲）", pinyin: "sung¹ (di¹)", meaning: "稍微多一點", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：街市與煮食",
            layout: "grid",
            items: [
              { word: "斤", pinyin: "gen¹", meaning: "", audio: "" },
              { word: "魚", pinyin: "yu²", meaning: "", audio: "" },
              { word: "牛肉", pinyin: "ngeo⁴yug⁶", meaning: "", audio: "" },
              { word: "青菜", pinyin: "céng¹coi³", meaning: "", audio: "" },
              { word: "生果", pinyin: "sang¹guo²", meaning: "水果", audio: "" },
              { word: "膠袋", pinyin: "gao¹doi²", meaning: "塑料袋", audio: "" },
              { word: "整餸", pinyin: "jing²sung³", meaning: "做菜", audio: "" },
              { word: "煮飯", pinyin: "ju²fan⁶", meaning: "做飯", audio: "" },
              { word: "鍾意", pinyin: "zung¹yi³", meaning: "喜歡", audio: "" }
            ]
          },
          {
            category: "（二）句子",
            layout: "sentences",
            items: [
              {
                cantonese: "我哋兩個，佢買餸，我煮飯。",
                pinyin: "Ngo⁵déi⁶ lêng⁵ go³, kêu⁵ mai⁵sung³, ngo⁵ ju²fan⁶.",
                mandarin: "我們倆，他買菜，我做飯。",
                audio: ""
              },
              {
                cantonese: "媽咪整餸好手勢，係我哋嘅偶像。",
                pinyin: "Ma¹mi⁴ jing²sung³ hou² seo²sei³, hei⁶ ngo⁵déi⁶ gé³ ngeo⁵zêng⁶.",
                mandarin: "老媽燒菜手藝好，是我們的偶像。",
                audio: ""
              },
              {
                cantonese: "男人唔識整番兩味，好難搵老婆。",
                pinyin: "Nam⁴yen² m⁴ xig¹ jing²fan¹ lêng⁵ méi², hou² nan⁴ wen² lou⁵po⁴.",
                mandarin: "男人不會燒幾個拿手菜，很難找老婆。",
                audio: ""
              },
              {
                cantonese: "女人首先要識煲靚湯。",
                pinyin: "Nêu⁵yen² seo²xin¹ yiu³ xig¹ bou¹ léng³tong¹.",
                mandarin: "女人首先要精於熬湯。",
                audio: ""
              },
              {
                cantonese: "識買餸嘅人去街市，唔識嘅去超市。",
                pinyin: "Xig¹ mai⁵sung³ gé³ yen⁴ hêu³ gai¹xi⁵, m⁴ xig¹ gé³ hêu³ qiu¹xi⁵.",
                mandarin: "會買菜的人上菜市場，不會的上超市。",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）量詞：「嚿」；「隻」；「揪」",
          subBlocks: [
            {
              subtitle: "1. 「嚿」基本義相當於普通話的「塊」（成塊、成團的東西），但普通話的「塊」在粵語中未必都用「嚿」",
              pairs: [
                { cantonese: "一嚿肉 ／ 一嚿蛋糕 ／ 一嚿石頭", mandarin: "一塊肉 ／ 一塊蛋糕 ／ 一塊石頭" },
                { cantonese: "一條毛巾仔 ／ 一粒糖 ／ 一件板", mandarin: "一塊手絹兒 ／ 一塊糖 ／ 一塊板" }
              ]
            },
            {
              subtitle: "2. 「隻」的用法跟普通話有很多不同",
              pairs: [
                { cantonese: "呢隻提子", mandarin: "這種葡萄" },
                { cantonese: "一隻牛", mandarin: "一頭牛" },
                { cantonese: "一隻手錶", mandarin: "一塊手錶" }
              ]
            },
            {
              subtitle: "3. 「揪」相當於普通話的「嘟嚕」或「串」",
              pairs: [
                { cantonese: "一揪提子", mandarin: "一嘟嚕葡萄" },
                { cantonese: "一揪鎖匙", mandarin: "一串鑰匙" }
              ]
            }
          ]
        },
        {
          title: "（二）粵語的忌諱詞",
          explanation: "粵語中不少常用詞源於避諱、求吉利的心理。例如「豬膶」指「豬肝」，因粵語「肝」「乾」同音，「乾」有「窮」義，故借用「家肥屋潤」的「潤」諧音作「膶」。",
          cards: [
            { term: "豬脷", mandarin: "豬舌頭", desc: "「舌」與「蝕」諧音，改用與「利」同音的「脷」。" },
            { term: "豬紅", mandarin: "豬血", desc: "避忌「血」字不祥。" },
            { term: "通勝", mandarin: "通書", desc: "「書」與「輸」同音，改稱「勝」。" },
            { term: "吉屋", mandarin: "空屋子", desc: "「空」與「凶」同音，改稱「吉」。" }
          ]
        },
        {
          title: "（三）「梗係（……）啦」",
          explanation: "相當於普通話的「當然嘍」。",
          pairs: [
            { cantonese: "梗係新鮮啦。", mandarin: "當然新鮮（嘍）。" },
            { cantonese: "呢味餸係佢整嘅，梗係好食啦。", mandarin: "這道菜是他做的，當然好吃嘍。" },
            { cantonese: "你有冇打電話畀佢呀？——梗係有啦。", mandarin: "你有沒有給他打電話？——當然有嘍。" }
          ]
        },
        {
          title: "（四）數量詞＋「鬆啲」",
          explanation: "「……鬆啲」表示數量上稍微超逾一點；比較第五課的「……零……」，「零」表示的超逾數量比「鬆啲」更多。",
          pairs: [
            { cantonese: "而家七點鬆啲。", mandarin: "現在七點多一點兒。" },
            { cantonese: "呢件衫好平，一百文鬆啲。", mandarin: "這件衣服很便宜，才一百多一點兒。" },
            { cantonese: "對比：而家七點零鐘 ／ 百零文。", mandarin: "現在七點多 ／ 一百多塊。" }
          ]
        }
      ],

      // 五（一）語音講解：關於 eo 韻母（無配套錄音）
      phonetics: {
        topic: "關於 eo 韻母",
        fullAudio: "",
        chart: [
          { symbol: "普 ou → eo", char: "謀", ipa: "meo⁴" },
          { symbol: "普 ou → eo", char: "頭", ipa: "teo⁴" },
          { symbol: "普 ou → eo", char: "周", ipa: "zeo¹" },
          { symbol: "普 ou → eo", char: "手", ipa: "seo²" },
          { symbol: "普 ou → eo", char: "後", ipa: "heo⁶" },
          { symbol: "普 ou → eo", char: "歐", ipa: "eo¹" },
          { symbol: "普 iu → eo", char: "樓", ipa: "leo⁴" },
          { symbol: "普 iu → eo", char: "紐", ipa: "neo²" },
          { symbol: "普 iu → eo", char: "就", ipa: "zeo⁶" },
          { symbol: "普 iu → eo", char: "酒", ipa: "zeo²" },
          { symbol: "普 iu → eo", char: "修", ipa: "seo¹" },
          { symbol: "普 iu → eo", char: "久", ipa: "geo²" },
          { symbol: "普 iu → eo", char: "救", ipa: "geo³" },
          { symbol: "普 iu → eo", char: "求", ipa: "keo⁴" },
          { symbol: "普 iu → eo", char: "有", ipa: "yeo⁵" }
        ],
        chartFootnote: "* 粵語 eo 韻母的字主要對應普通話 ou、iu 兩韻；少數來自普通話 u 韻（如浮 feo⁴、埠 feo⁶）或 ao 韻（如貿／茂 meo⁶），需特別認記。",
        note: "粵語 eo 韻母的主要元音是短元音 e [ɐ]，不同於長元音 a [a]，要小心區分長短元音的不同（試比較：搞 gao² — 狗 geo²）。",
        examples: [
          { label: "(1) ceo", words: [{ word: "抽筋", pinyin: "ceo¹gen¹" }, { word: "抽水", pinyin: "ceo¹sêu²" }] },
          { label: "(2) geo", words: [{ word: "夠晒", pinyin: "geo³sai³" }, { word: "唔夠", pinyin: "m⁴geo³" }] },
          { label: "(3) heo", words: [{ word: "前後", pinyin: "qin⁴heo⁶" }, { word: "後便", pinyin: "heo⁶bin⁶" }] },
          { label: "(4) zeo", words: [{ word: "周小姐", pinyin: "Zeo¹ xiu²zé²" }, { word: "周期", pinyin: "zeo¹kéi⁴" }] },
          { label: "(5) zeo²", words: [{ word: "走咗未", pinyin: "zeo²zo² méi⁶" }, { word: "走人", pinyin: "zeo²yen⁴" }] },
          { label: "(6) keo", words: [{ word: "追求", pinyin: "zêu¹keo⁴" }, { word: "求人", pinyin: "keo⁴yen⁴" }] },
          { label: "(7) leo", words: [{ word: "樓下", pinyin: "leo⁴ha⁶" }, { word: "酒樓", pinyin: "zeo²leo⁴" }] },
          { label: "(8) seo", words: [{ word: "助手", pinyin: "zo⁶seo²" }, { word: "手指", pinyin: "seo²ji²" }] }
        ],
        contrasts: [
          {
            title: "特別注意：下列幾組字在粵語裏是同音字",
            pairs: [
              "收 — 修：收信 seo¹sên³ — 修理 seo¹léi⁵",
              "夠 — 救：夠力 geo³lig⁶ — 救命 geo³méng⁶",
              "走 — 酒：偷走 teo¹zeo² — 飲酒 yem²zeo²",
              "抽 — 秋：抽獎 ceo¹zêng² — 秋天 ceo¹tin¹"
            ]
          }
        ],
        drills: null
      },

      // 五（二）語法講解：單音節形容詞重疊
      grammar: [
        {
          title: "單音節形容詞重疊",
          explanation: "粵語單音節形容詞的重疊式主要有「AA地」與「ABB」兩種形式：",
          subBlocks: [
            {
              subtitle: "1. 「AA地」式（表示程度輕微）",
              desc: "一般前一個音節唸原調，後一個音節唸「高升變調」（第 2 聲）且比前字長重；但若前一個音節本身是陰平調（或上陰入調），後一個音節聲調不變。",
              pairs: [
                { cantonese: "凍凍地：今日有啲凍凍地。", mandarin: "稍微冷些：今天有點兒冷。" },
                { cantonese: "甜甜地：呢隻提子甜甜地。", mandarin: "稍微甜些：這種葡萄有點兒甜。" },
                { cantonese: "光光地：佢個頭開始有啲光光地。", mandarin: "稍微亮／禿些：他開始有點兒禿頂。" },
                { cantonese: "黑黑地：個天開始黑黑地。", mandarin: "稍微黑些：天開始暗下來了。" }
              ]
            },
            {
              subtitle: "2. 「ABB」式（增強形象色彩，表示程度加深）",
              pairs: [
                { cantonese: "肥騰騰：嚿豬肉肥騰騰。", mandarin: "肥實：這塊豬肉很肥實。" },
                { cantonese: "靜英英：辦公室靜英英，一個人都冇。", mandarin: "寧靜：辦公室裏靜悄悄的，一個人也沒有。" }
              ]
            }
          ]
        }
      ],

      // 五（三）粵語趣談
      cultureNote: {
        title: "「街市字」與跟「雞」有關的四言格",
        content: "1. 街市字：中國內地菜市場用來表示數目的符號已經規範化，但港澳地區還沿用豎着寫的「街市字」，形似「蘇州碼子」，細心觀察、虛心查問很快便會掌握。\n\n2. 雞：香港人節慶日吃飯可謂「無雞不成宴」或「無雞不歡」，以下介紹與「雞」「鴨」相關的四言格：",
        cards: [
          {
            term: "雞碎咁多",
            mandarin: "比喻數量極小",
            example: "你估佢會畀好多錢你呀？雞碎咁多㗎咋。（你以為他會給你許多錢啊，丁點兒而已。）"
          },
          {
            term: "雞啄唔斷",
            mandarin: "沒完沒了地聊",
            example: "兩個人坐埋角落頭，雞啄唔斷。（他倆坐在角落裏，沒完沒了地聊起來。）"
          },
          {
            term: "雞手鴨腳",
            mandarin: "笨手笨腳",
            example: "睇你雞手鴨腳，等我嚟嘞。（瞧你毛手毛腳，讓我來吧。）"
          },
          {
            term: "雞同鴨講",
            mandarin: "言語不通，無法溝通",
            example: "佢講上海話，我講廣州話，雞同鴨講。"
          }
        ]
      },

      // 六、傳意項目介紹：判斷（純閱讀，無音頻）
      communicative: {
        topic: "判斷",
        items: [
          { phrase: "（1）就係", example: "嗰棟樓就係政府大樓。" },
          { phrase: "（2）即係", example: "媽媽個細佬即係你邊個呀？" },
          { phrase: "（3）梗係", example: "佢咁晏都未到，梗係又搭錯車啦。" },
          { phrase: "（4）實", example: "個天咁好，實睇到日出嘅。" },
          { phrase: "（5）呢個咪就係……囉", example: "呢個咪就係郭教授囉。" }
        ]
      },

      // 七、練習（含選擇題、填字題、音標認讀與口語問答）
      exerciseGroups: [
        {
          title: "（一）請選出適當的粵語注音答案",
          instruction: "點擊你認為正確的粵語拼音選項。",
          type: "choice",
          items: [
            { question: "首領", options: ["sao²ling⁵", "seo²ling⁵", "sou²ling⁵", "xiu²ling⁵"], answer: "seo²ling⁵" },
            { question: "歐遊", options: ["eo¹you⁴", "ou¹you⁴", "eo¹yeo⁴", "ao¹yeo⁴"], answer: "eo¹yeo⁴" },
            { question: "求救", options: ["keo⁴gou³", "keo⁴jiu³", "keo⁴geo³", "kou⁴gou⁴"], answer: "keo⁴geo³" },
            { question: "逃走", options: ["tao⁴zou²", "tou⁴zeo²", "tou⁴zou²", "teo⁴zeo²"], answer: "tou⁴zeo²" }
          ]
        },
        {
          title: "（二）寫出下列句子中用粵語拼音標出的詞語漢字",
          instruction: "準確讀出句子，並在各框內寫出拼音對應的詞語（每句含兩個詞的已拆格方便批改）。",
          type: "fill-word",
          items: [
            { prompt: "（1-1）你去 déi⁶tid³ 站", answer: "地鐵", accept: ["地鐵", "地铁"] },
            { prompt: "（1-2）定係去 ma⁵teo⁴？", answer: "碼頭", accept: ["碼頭", "码头"] },
            { prompt: "（2）唔好意思，da²gao² 晒。", answer: "打攪", accept: ["打攪", "打搅"] },
            { prompt: "（3-1）佢飲 bé¹zeo²，", answer: "啤酒", accept: ["啤酒"] },
            { prompt: "（3-2）我飲 yid⁶ca⁴ 就得嘞。", answer: "熱茶", accept: ["熱茶", "热茶"] },
            { prompt: "（4-1）Cêd¹gai¹ 最好", answer: "出街", accept: ["出街"] },
            { prompt: "（4-2）帶番把 zé¹。", answer: "遮", accept: ["遮"] },
            { prompt: "（5-1）打咗 bad³jid³，", answer: "八折", accept: ["八折"] },
            { prompt: "（5-2）係六百 léng⁴men¹ 啫。", answer: "零文", accept: ["零文"] }
          ]
        },
        {
          title: "（三）請順序讀出下面幾組音標",
          instruction: "注意區分聲母送氣與不送氣、後鼻音 ng 及圓唇韻母。",
          type: "contrast",
          pairs: [
            "（1）ba da ta ca za",
            "（2）hei kei gei",
            "（3）go ngo ngam ngon",
            "（4）guen kuen wen yen",
            "（5）ji jin jiu qi qiu qin xin xing ying"
          ],
          items: []
        },
        {
          title: "（四）請回答下列問題",
          instruction: "試用粵語口頭回答下列各題。",
          type: "reveal",
          items: [
            { question: "你要買幾多錢豬肉？" },
            { question: "要瘦啲定係要肥啲？" },
            { question: "佢稱多咗啲，你要唔要？" },
            { question: "豬膶炒（cao²）乜嘢好食？" },
            { question: "你點睇得出啲豬膶新鮮㗎？" },
            { question: "畀一千文，用咗七百卅呀四個九，應該找番幾多錢？" },
            { question: "你知唔知而家啲提子點賣？" },
            { question: "你鍾意食邊隻提子，酸酸地嗰隻定係甜甜地嗰隻？" },
            { question: "你有冇買過餸？" },
            { question: "你識唔識自己整餸食？" }
          ]
        }
      ],

      // 中編無粵字辨認，留空自動隱藏
      cantoneseChars: [],

      // 八、短文朗讀（預留 12-4.mp3）
      reading: {
        title: "短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "嗰日阿新嫂去街市（gai¹xi⁵）買餸。佢先去買啲半肥瘦嘅豬肉，又買咗啲豬膶同埋蕃茄（fan¹ké²）番去滾（guen²）湯；呢隻湯好有益㗎，大人細路都啱飲。佢仲買咗啲新界嚟嘅青菜，貴係貴啲，但係貪佢新鮮吖嘛。佢喺街市行咗半個鐘頭，就買咗卅呀文鬆啲嘅餸。臨番屋企嗰陣又買啲生果。佢好鍾意食提子，特別係酸酸地嗰隻。佢買咗一揪細細揪嘅，十文啫。阿新哥鍾意食橙（cang²），佢又同佢買咗六個。噉，買一次餸就使咗成五呀文有多嘞。",
            audio: ""
          }
        ]
      }
    },

    // ==================== 第 13 課：外出旅遊（已完整填寫） ====================
    {
      id: 13,
      part: "中編",
      title: "外出旅遊",
      pinyinTitle: "Ngoi⁶ cêd¹ lêu⁵ yeo⁴",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "呢種團好受歡迎㗎。你哋幾多個人去？",
        pinyin: "Ni¹ zung² tün⁴ hou² seo⁶ fun¹ying⁴ ga³. Néi⁵déi⁶ géi²do¹ go³ yen⁴ hêu³?",
        mandarin: "這種團很受歡迎呢。你們多少人去？"
      },

      // 一、課文與普通話對譯（預留 13-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "先生想去邊度玩呢？",
          pinyin: "Xin¹sang¹ sêng² hêu³ bin¹dou⁶ wan² né¹?",
          mandarin: "先生想上哪兒去玩？",
          audio: ""
        },
        {
          cantonese: "想去桂林。",
          pinyin: "Sêng² hêu³ Guei³lem⁴.",
          mandarin: "想上桂林。",
          audio: ""
        },
        {
          cantonese: "我哋旅行社有桂林五日遊同七日遊兩種團。嗱，呢啲單張請你哋睇下。",
          pinyin: "Ngo⁵déi⁶ lêu⁵heng⁴sé⁵ yeo⁵ Guei³lem⁴ ng⁵yed⁶yeo⁴ tung⁴ ced¹yed⁶yeo⁴ lêng⁵ zung² tün⁴. Na⁴, ni¹di¹ dan¹zêng¹ céng² néi⁵déi⁶ tei²ha⁵.",
          mandarin: "我們旅行社有桂林的五天和七天團，請你們看一下。",
          audio: ""
        },
        {
          cantonese: "都唔係好貴，行程都幾好，去得過吖。",
          pinyin: "Dou¹ m⁴ hei⁶ hou² guei³, heng⁴qing⁴ dou¹ géi² hou², hêu³ deg¹guo³ a¹.",
          mandarin: "還不算貴，行程也不錯，合算合算。",
          audio: ""
        },
        {
          cantonese: "呢種團好受歡迎㗎。你哋幾多個人去？想參加邊個團？",
          pinyin: "Ni¹ zung² tün⁴ hou² seo⁶ fun¹ying⁴ ga³. Néi⁵déi⁶ géi²do¹ go³ yen⁴ hêu³? Sêng² cam¹ga¹ bin¹go³ tün⁴?",
          mandarin: "這種團很受歡迎呢。你們多少人去？想參加哪個團？",
          audio: ""
        },
        {
          cantonese: "我哋六個人，四個大人，兩個細路。啲細路又細又盛，都係報五日遊好嘞。報呢個一月廿九號，年初三嘅啦。",
          pinyin: "Ngo⁵déi⁶ lug⁶ go³ yen⁴, séi³ go³ dai⁶yen⁴, lêng⁵ go³ sei³lou⁶. Di¹ sei³lou⁶ yeo⁶ sei³ yeo⁶ xing⁶, dou¹ hei⁶ bou³ ng⁵yed⁶yeo⁴ hou² lag³. Bou³ ni¹go³ yed¹yud⁶ ya⁶geo² hou⁶, nin⁴co¹sam¹ gé³ la¹.",
          mandarin: "我們六個人，四個大人，兩個小孩兒。孩子小，事多，還是報五天團好了。就一月二十九號，年初三這個團吧。",
          audio: ""
        },
        {
          cantonese: "而家仲有位，不過新年嗰陣，旅遊嘅人多，早啲報名穩陣啲。",
          pinyin: "Yi⁴ga¹ zung⁶ yeo⁵ wei², bed¹guo³ sen¹nin⁴ go²zen⁶, lêu⁵yeo⁴ gé³ yen⁴ do¹, zou²di¹ bou³méng² wen²zen⁶ di¹.",
          mandarin: "現在還有位子。不過，新年的時候旅遊的人多，早點報名比較保險。",
          audio: ""
        },
        {
          cantonese: "小童減收幾多錢？",
          pinyin: "Xiu²tung⁴ gam²seo¹ géi²do¹ qin²?",
          mandarin: "小孩兒減收多少？",
          audio: ""
        },
        {
          cantonese: "減收三百。",
          pinyin: "Gam²seo¹ sam¹bag³.",
          mandarin: "減收三百。",
          audio: ""
        },
        {
          cantonese: "你哋呢個收費包咗啲乜嘢嘅呢？",
          pinyin: "Néi⁵déi⁶ ni¹go³ seo¹fei³ bao¹zo² di¹ med¹yé⁵ gé³ né¹?",
          mandarin: "費用裏都包括什麼？",
          audio: ""
        },
        {
          cantonese: "包交通費，旅遊點入場費，全部食宿，仲有意外保險；不過機場稅同導遊貼士就要另外畀。",
          pinyin: "Bao¹ gao¹tung¹fei³, lêu⁵yeo⁴dim² yeb⁶cêng⁴fei³, qun⁴bou⁶ xig⁶sug¹, zung⁶ yeo⁵ yi³ngoi⁶ bou²him²; bed¹guo³ géi¹cêng⁴sêu³ tung⁴ dou⁶yeo⁴ tib¹xi² zeo⁶ yiu³ ling⁶ngoi⁶ béi².",
          mandarin: "費用包括交通費、門票、住宿、膳食，還有意外保險；不過不包括機場稅和導遊的小費。",
          audio: ""
        },
        {
          cantonese: "我哋而家報名啦。",
          pinyin: "Ngo⁵déi⁶ yi⁴ga¹ bou³méng² la¹.",
          mandarin: "我們現在就報名吧。",
          audio: ""
        },
        {
          cantonese: "麻煩你哋填一下呢啲資料。",
          pinyin: "Ma⁴fan⁴ néi⁵déi⁶ tin⁴ yed¹ha⁵ ni¹di¹ ji¹liu².",
          mandarin: "請你們填一下這些資料。",
          audio: ""
        },
        {
          cantonese: "係唔係而家落定啲訂先呀？",
          pinyin: "Hei⁶ m⁴ hei⁶ yi⁴ga¹ log⁶ding⁶ di¹ déng⁶ xin¹ a³?",
          mandarin: "是不是現在先付定金？",
          audio: ""
        },
        {
          cantonese: "係。出發前二十日，請你哋嚟交埋啲尾數。到時我哋會通知你哋開茶會㗎喇。",
          pinyin: "Hei⁶. Cêd¹fad³ qin⁴ yi⁶seb⁶ yed⁶, céng² néi⁵déi⁶ lei⁴ gao¹mai⁴ di¹ méi⁵sou³. Dou³xi⁴ ngo⁵déi⁶ wui⁵ tung¹ji¹ néi⁵déi⁶ hoi¹ ca⁴wui² ga³la³.",
          mandarin: "對。出發前二十天，請你們來把全部費用付清。到時我們會通知你們來開茶會。",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 13-2.mp3、13-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "又（……）又盛", pinyin: "yeo⁶ (……) yeo⁶xing⁶", meaning: "又（……）怎麼的", audio: "" },
          { word: "穩陣", pinyin: "wen²zen⁶", meaning: "穩當，保險", audio: "" },
          { word: "去得過", pinyin: "hêu³ deg¹guo³", meaning: "值得去", audio: "" },
          { word: "細路／細路哥", pinyin: "sei³lou⁶ / sei³lou⁶go¹", meaning: "小孩子", audio: "" },
          { word: "點計法？", pinyin: "dim² gei³fad³", meaning: "怎麼計算的？", audio: "" },
          { word: "嗰陣", pinyin: "go²zen⁶", meaning: "那時候", audio: "" },
          { word: "落定啲訂", pinyin: "log⁶ding⁶ di¹ déng⁶", meaning: "預先付點定金", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：出入境與旅行團",
            layout: "grid",
            items: [
              { word: "訂位", pinyin: "déng⁶wei²", meaning: "訂座", audio: "" },
              { word: "護照", pinyin: "wu⁶jiu³", meaning: "", audio: "" },
              { word: "簽證", pinyin: "qim¹jing³", meaning: "", audio: "" },
              { word: "回鄉證", pinyin: "wui⁴hêng¹jing³", meaning: "", audio: "" },
              { word: "海關", pinyin: "hoi²guan¹", meaning: "", audio: "" },
              { word: "打稅", pinyin: "da²sêu³", meaning: "", audio: "" },
              { word: "免稅物品", pinyin: "min⁵sêu³ med⁶ben²", meaning: "", audio: "" },
              { word: "旅行團", pinyin: "lêu⁵heng⁴tün⁴", meaning: "", audio: "" },
              { word: "團友", pinyin: "tün⁴yeo⁵", meaning: "", audio: "" }
            ]
          },
          {
            category: "（二）句子",
            layout: "sentences",
            items: [
              {
                cantonese: "台灣始終係香港人嘅旅遊熱點。",
                pinyin: "Toi⁴wan¹ qi²zung¹ hei⁶ Hêng¹gong²yen⁴ gé³ lêu⁵yeo⁴ yid⁶dim².",
                mandarin: "台灣總是香港人的旅遊熱點。",
                audio: ""
              },
              {
                cantonese: "旅遊成本低，距離近兼夾航班多。",
                pinyin: "Lêu⁵yeo⁴ xing⁴bun² dei¹, kêu⁵léi⁴ ken⁵ gim¹gab³ hong⁴ban¹ do¹.",
                mandarin: "旅遊成本低，距離近而且航班多。",
                audio: ""
              },
              {
                cantonese: "氣候適意，風景宜人。",
                pinyin: "Héi³heo⁶ xig¹yi³, fung¹ging² yi⁴yen⁴.",
                mandarin: "氣候適意，風景宜人。",
                audio: ""
              },
              {
                cantonese: "特色菜唔少，好似「棺材板」噉。",
                pinyin: "Deg⁶xig¹ coi³ m⁴ xiu², hou²qi⁵ “gun¹coi⁴ban²” gem².",
                mandarin: "特色菜不少，譬如說「棺材板」。",
                audio: ""
              },
              {
                cantonese: "唔話你知係乜東東？自己去試下啦。",
                pinyin: "M⁴ wa⁶ néi⁵ ji¹ hei⁶ med¹dung¹dung¹? Ji⁶géi² hêu³ xi³ha⁵ la¹.",
                mandarin: "不告訴你是什麼玩意兒，自己去嚐嚐吧。",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）動詞＋「得過／唔過」",
          explanation: "這種格式用於判斷某種行為是否划得來。",
          pairs: [
            { cantonese: "餐飯咁平，食得過。", mandarin: "這頓飯那麼便宜，挺合算的。" },
            { cantonese: "要坐成三個鐘頭嘅車先至到，去唔過咯。", mandarin: "要坐整整三個鐘頭的車才到，不值得。" }
          ]
        },
        {
          title: "（二）「又」＋形容詞＋「又盛」",
          explanation: "一種形容詞重疊的格式，中嵌的形容詞一般為中性或帶貶義，表示對所述事物的不喜歡以至討厭。「盛」用作延續或加強前一個詞的意思；中嵌成分也可以是動詞。",
          pairs: [
            { cantonese: "啲細路又細又盛，跟住去好麻煩。", mandarin: "孩子小，事多，跟着去很麻煩。" },
            { cantonese: "呢啲提子又酸又盛，唔好食嘅！", mandarin: "這葡萄怪酸的，不好吃！" },
            { cantonese: "你又咳又盛，仲食炸嘢？", mandarin: "你咳嗽得厲害，還吃炸的東西？" }
          ]
        },
        {
          title: "（三）時間語句＋「嗰陣」",
          explanation: "「……嗰陣」相當於普通話的「……的時候／那個時候」。",
          pairs: [
            { cantonese: "我細個嗰陣。", mandarin: "我小時候。" },
            { cantonese: "我喺北京嗰陣。", mandarin: "我在北京的時候。" }
          ]
        },
        {
          title: "（四）動詞＋「定……先」",
          explanation: "這個格式常用來表示「預先做好某件（些）事」。",
          pairs: [
            { cantonese: "落定啲訂先。", mandarin: "先給些定金。" },
            { cantonese: "下晝要去買嘢，撳定啲錢先。", mandarin: "下午要去買東西，先到提款機那兒取點錢。" },
            { cantonese: "開會前睇定啲文件先。", mandarin: "開會前先看看文件。" }
          ],
          note: "注意：「睇定（啲）先」有另一種意思，即「先別急，看看再作打算」，這種用法「定（啲）」和「先」之間不能插其他詞語：\n睇定啲先，唔好咁快應承佢住。（先看看，別那麼快答應他。）"
        }
      ],

      // 五（一）語音講解：關於 f 聲母（無配套錄音）
      phonetics: {
        topic: "關於 f 聲母",
        fullAudio: "",
        chart: [
          { symbol: "普 h → f", char: "花", ipa: "fa¹" },
          { symbol: "普 h → f", char: "輝", ipa: "fei¹" },
          { symbol: "普 h → f", char: "忽", ipa: "fed¹" },
          { symbol: "普 h → f", char: "荒", ipa: "fong¹" },
          { symbol: "普 h → f", char: "虎", ipa: "fu²" },
          { symbol: "普 h → f", char: "灰", ipa: "fui¹" },
          { symbol: "普 h → f", char: "歡", ipa: "fun¹" },
          { symbol: "普 k → f", char: "快", ipa: "fai³" },
          { symbol: "普 k → f", char: "課", ipa: "fo³" },
          { symbol: "普 k → f", char: "科", ipa: "fo¹" },
          { symbol: "普 k → f", char: "況", ipa: "fong³" },
          { symbol: "普 k → f", char: "苦", ipa: "fu²" },
          { symbol: "普 k → f", char: "庫", ipa: "fu³" },
          { symbol: "普 k → f", char: "款", ipa: "fun²" }
        ],
        chartFootnote: "* 粵語 f 聲母字多對應普通話 f 聲母，亦有相當部分對應普通話 h、k 聲母；少數對應其他聲母（如「訓 fen³」、「勳 fen¹」在普通話為 x 聲母），需特別認記。",
        note: "1. f 聲母在普通話、粵語中的發音相同，較易掌握，關鍵在於記住對應字音。\n2. 試讀例句：方明輝開快車被罰款（Fong¹ Ming⁴fei¹ hoi¹ fai³cé¹ béi⁶ fed⁶fun²）。",
        examples: [],
        contrasts: [
          {
            title: "特別注意：下列八組字在粵語裏是同音字",
            pairs: [
              "分 — 昏：滿分 mun⁵fen¹ — 黃昏 wong⁴fen¹",
              "方 — 荒：方便 fong¹bin⁶ — 荒涼 fong¹lêng⁴",
              "放 — 況：放工 fong³gung¹ — 情況 qing⁴fong³",
              "夫 — 枯：夫人 fu¹yen⁴ — 枯燥 fu¹cou³",
              "富 — 庫：富貴 fu³guei³ — 水庫 sêu²fu³",
              "貨 — 課：貨車 fo³cé¹ — 課程 fo³qing⁴",
              "歡 — 寬：歡樂 fun¹log⁶ — 寬大 fun¹dai⁶",
              "府 — 斧 — 苦：政府 jing³fu² — 斧頭 fu²teo² — 痛苦 tung³fu²"
            ]
          }
        ],
        drills: null
      },

      // 五（二）語法講解：後綴
      grammar: [
        {
          title: "1. 名詞後綴：「仔」與「哥」",
          explanation: "置於名詞詞根之後構成簡單名詞：「仔」多表示年紀、體積、規模細小或昵稱；「哥」無特殊意義。",
          cards: [
            { term: "女仔 ／ 男仔", mandarin: "小女孩 ／ 小男孩" },
            { term: "雞仔 ／ 枱仔 ／ 衫仔", mandarin: "小雞 ／ 小桌子 ／ 小衣裳" },
            { term: "仔仔 ／ 老婆仔", mandarin: "昵稱家中小孩 ／ 年輕妻子" },
            { term: "哥哥仔 ／ 師傅仔", mandarin: "對年輕人／年輕師傅的禮貌稱呼" },
            { term: "生意仔", mandarin: "小生意" },
            { term: "鼻哥 ／ 膝頭哥 ／ 細路哥", mandarin: "鼻子 ／ 膝蓋 ／ 小孩子" }
          ]
        },
        {
          title: "2. 動詞／形容詞後綴：「法」",
          explanation: "置於形容詞或動詞之後構成疑問追問格式「點……法？」，要求具體說明程度或方式。",
          subBlocks: [
            {
              subtitle: "（1）形容詞＋「法」（追問具體緣由或程度）",
              pairs: [
                { cantonese: "嗰件衫好貴㗎。——點貴法？", mandarin: "那件衣服挺貴的。——何以見得？（貴在哪裏？）" },
                { cantonese: "嗰件衫靚。——點靚法？", mandarin: "那件衣服漂亮。——怎麼個漂亮法？" },
                { cantonese: "嗰件衫好抵買。——點抵買法？", mandarin: "那件衣服挺划算。——怎麼個划算法？" }
              ]
            },
            {
              subtitle: "（2）動詞＋「法」（追問具體方式）",
              pairs: [
                { cantonese: "呢味菜點食法？", mandarin: "這道菜怎麼吃？（如熱吃、冷吃等）" },
                { cantonese: "呢隻酒點飲法？", mandarin: "這種酒怎麼喝？" },
                { cantonese: "呢味餸點整法？", mandarin: "這道菜怎麼做？" }
              ]
            }
          ]
        }
      ],

      // 五（三）粵語趣談
      cultureNote: {
        title: "旅遊習語：「飛」、「趕車尾」、「手信」、「一揪二掕」",
        content: "香港人喜歡旅遊，一有長假期出境人數動不動上百萬，以下是幾則常用旅遊習語：",
        cards: [
          {
            term: "飛",
            pinyin: "féi¹",
            mandarin: "源自英語 fare（票）",
            desc: "大致等同於「票」，如車飛、船飛（但不適用於機票，不能說「機飛」）。搭配有：撲飛（到處折騰弄票）、訂飛、退飛。"
          },
          {
            term: "趕車尾",
            mandarin: "最後一刻沒趕上車",
            example: "弊在趕車尾，不得已坐下一班。（麻煩的是人剛到車就走，只好坐下一班。）"
          },
          {
            term: "手信",
            mandarin: "旅遊帶回的當地特產禮物",
            example: "去澳門梗係買啲牛肉乾、杏仁餅返嚟做手信。（去澳門當然買點兒烤牛肉片兒、杏仁餅之類回來當小禮物。）"
          },
          {
            term: "一揪二掕",
            pinyin: "yed¹ ceo¹ yi⁶ léng³",
            mandarin: "攜帶人或物太多，行動不便",
            example: "佢仔女多，一揪二掕噉去邊都唔方便。（拖兒帶女）／ 佢買咗好多嘢，一個人一揪二掕噉拎（ling¹）返嚟。（大包小包）"
          }
        ]
      },

      // 六、傳意項目介紹：相信（純閱讀，無音頻）
      communicative: {
        topic: "相信",
        items: [
          { phrase: "【肯定】（1）相信", example: "我相信佢會守信用嘅。" },
          { phrase: "【肯定】（2）我敢擔保", example: "我敢擔保呢幅畫唔係仿製品。" },
          { phrase: "【肯定】（3）肯定", example: "我肯定佢係今日嚟。" },
          { phrase: "【肯定】（4）百分之百肯定", example: "我百分之百肯定仲有飛賣。" },
          { phrase: "【否定】信你（佢）至奇", example: "佢講嘢冇句真嘅，信佢至奇啦。" }
        ]
      },

      // 七、練習（含選擇題、填字題、香港地名認讀與口語問答）
      exerciseGroups: [
        {
          title: "（一）請選出適當的粵語注音答案",
          instruction: "點擊你認為正確的粵語拼音選項。",
          type: "choice",
          items: [
            { question: "請問", options: ["qing²wen⁶", "qing²men⁶", "jing²men⁶", "jing²wen⁶"], answer: "qing²men⁶" },
            { question: "碼頭", options: ["ma⁵tou⁴", "maa⁵tou⁴", "ma⁵teo⁴", "ma⁵tao⁴"], answer: "ma⁵teo⁴" },
            { question: "佢哋", options: ["kêu⁵déi⁶", "gêu⁵déi⁶", "kêu⁵dei⁶", "kui⁵déi⁶"], answer: "kêu⁵déi⁶" },
            { question: "公司", options: ["gong¹xi¹", "gung¹xi¹", "gêng¹xi¹", "gon¹xi¹"], answer: "gung¹xi¹" },
            { question: "睇下", options: ["tei²haa⁵", "tai²haa⁵", "téi²haa⁵", "tei²ha⁵"], answer: "tei²ha⁵" }
          ]
        },
        {
          title: "（二）寫出下列句子中用粵語拼音標出的詞語漢字",
          instruction: "請準確讀出句子，並在框內寫上拼音對應的詞語。",
          type: "fill-word",
          items: [
            { prompt: "等 hou²tin¹ 先至去啦。", answer: "好天", accept: ["好天"] },
            { prompt: "（2-1）Hei³yun² 離呢度", answer: "戲院", accept: ["戲院", "戏院"] },
            { prompt: "（2-2）好 yun⁵。", answer: "遠", accept: ["遠", "远"] },
            { prompt: "聽日去唔去 pa⁴san¹ 呀？", answer: "爬山", accept: ["爬山"] },
            { prompt: "就食呢個 tou³can¹ 啦。", answer: "套餐", accept: ["套餐"] },
            { prompt: "唔該，前面 yeo⁵log⁶。", answer: "有落", accept: ["有落"] }
          ]
        },
        {
          title: "（三）請認讀下列拼音，學習這些香港地名怎麼讀",
          type: "contrast",
          pairs: [],
          items: [
            { char: "麥理浩徑", pinyin: "Meg⁶léi⁵hou⁶ Ging³", words: [] },
            { char: "黃竹坑", pinyin: "Wong⁴zug¹hang¹", words: [] },
            { char: "大嶼山", pinyin: "Dai⁶yu⁴ San¹", words: [] },
            { char: "赤柱", pinyin: "Cég³qu⁵", words: [] },
            { char: "西貢", pinyin: "Sei¹gung³", words: [] }
          ]
        },
        {
          title: "（四）請回答下列問題",
          instruction: "試用粵語口頭回答下列各題。",
          type: "reveal",
          items: [
            { question: "佢哋想去邊度玩呢？" },
            { question: "你哋邊個去過桂林？" },
            { question: "去桂林五日夠唔夠玩？" },
            { question: "成千八文去桂林玩五日，抵唔抵呀？" },
            { question: "佢哋約埋幾多個人去旅行？" },
            { question: "而家訂位去桂林仲有冇機？" },
            { question: "點解旅行社加咗五百文價？" },
            { question: "旅行社一般要求落幾多錢訂㗎？" },
            { question: "由香港飛桂林要幾耐㗎？" },
            { question: "你最鍾意去邊度旅行？" }
          ]
        }
      ],

      // 中編無粵字辨認，留空自動隱藏
      cantoneseChars: [],

      // 八、短文朗讀（預留 13-4.mp3）
      reading: {
        title: "短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "阿新佢哋睇報紙見到有間旅行社有桂林五日團，於是就約埋三個朋友一齊想趁住農曆年假期去嗰度玩下。平時桂林五日遊一個人都要成千八文左右，但係農曆年嗰陣每個人要加五百文，即係加到二千二百九呀文。五個人就要萬幾銀，香港旅行社多，難做，係咁㗎喇。阿新佢哋唯有報名落訂。佢哋搭嗰架係中航（中國國際航空）班機。上晝十一點起飛，十個字就到咗桂林，真係快嘞。",
            audio: ""
          }
        ]
      }
    },
    // ==================== 第 14 課：睇醫生（已完整填寫） ====================
    {
      id: 14,
      part: "中編",
      title: "睇醫生",
      pinyinTitle: "Tei² yi¹seng¹",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "醫生，我嘅血壓點樣呀？——同以前一樣，正常吖。",
        pinyin: "Yi¹seng¹, ngo⁵ gé³ hüd³ngad³ dim²yêng² a³? — Tung⁴ yi⁵qin⁴ yed¹yêng⁶, jing³sêng⁴ a¹.",
        mandarin: "大夫，我的血壓怎麼樣？——跟以前一樣，正常。"
      },

      // 一、課文與普通話對譯（預留 14-1.mp3 時間軸，含三個對話場景）
      dialogues: [
        { scene: "（一）" },
        {
          cantonese: "喂，你隻左眼做乜嘢呀？",
          pinyin: "Wei³, néi⁵ zég³ zo²ngan⁵ zou⁶ med¹yé⁵ a³?",
          mandarin: "你左眼怎麼啦？",
          audio: ""
        },
        {
          cantonese: "哦，開咗刀啫。",
          pinyin: "O⁵, hoi¹zo² dou¹ zé¹.",
          mandarin: "噢，開了刀唄。",
          audio: ""
        },
        {
          cantonese: "唔怪（之）得呢排唔見你啦。",
          pinyin: "M⁴guai³(ji¹)deg¹ ni¹pai⁴ m⁴ gin³ néi⁵ la¹.",
          mandarin: "難怪這些日子見不着你哪。",
          audio: ""
        },
        {
          cantonese: "而家覺得點呀？",
          pinyin: "Yi⁴ga¹ gog³deg¹ dim² a³?",
          mandarin: "現在覺得怎麼樣？",
          audio: ""
        },
        {
          cantonese: "而家比起啱啱開完刀嗰陣好好多喇。",
          pinyin: "Yi⁴ga¹ béi²héi² ngam¹ngam¹ hoi¹yun⁴ dou¹ go²zen² hou² hou²do¹ la³.",
          mandarin: "現在比剛開完刀那會兒好多了。",
          audio: ""
        },
        { scene: "（二）" },
        {
          cantonese: "喂，你上個禮拜三點解唔嚟我屋企呀？",
          pinyin: "Wei³, néi⁵ sêng⁶ go³ lei⁵bai³sam¹ dim²gai² m⁴ lei⁴ ngo⁵ ug¹kéi² a³?",
          mandarin: "你上星期三為什麼不上我家來？",
          audio: ""
        },
        {
          cantonese: "上個禮拜我啲牙唔掂。",
          pinyin: "Sêng⁶ go³ lei⁵bai³ ngo⁵ di¹ nga⁴ m⁴ dim⁶.",
          mandarin: "上星期我的牙疼，來不了。",
          audio: ""
        },
        {
          cantonese: "點呀？牙痛呀？",
          pinyin: "Dim² a³? Nga⁴tung³ a⁴?",
          mandarin: "怎麼回事？牙疼嗎？",
          audio: ""
        },
        {
          cantonese: "嗨，唔知幾辛苦，又打針又食藥。",
          pinyin: "Hai⁴, m⁴ ji¹ géi² sen¹fu², yeo⁶ da²zem¹ yeo⁶ xig⁶yêg⁶.",
          mandarin: "唉，可受罪了，又打針又吃藥的。",
          audio: ""
        },
        {
          cantonese: "牙痛慘過大病吖嘛。",
          pinyin: "Nga⁴tung³ cam² guo³ dai⁶béng⁶ a¹ma³.",
          mandarin: "牙疼不是病，疼起來要你的命呵。",
          audio: ""
        },
        { scene: "（三）" },
        {
          cantonese: "醫生，我嘅血壓點樣呀？",
          pinyin: "Yi¹seng¹, ngo⁵ gé³ hüd³ngad³ dim²yêng² a³?",
          mandarin: "大夫，我的血壓怎麼樣？",
          audio: ""
        },
        {
          cantonese: "同以前一樣，正常吖。",
          pinyin: "Tung⁴ yi⁵qin⁴ yed¹yêng⁶, jing³sêng⁴ a¹.",
          mandarin: "跟以前一樣，正常。",
          audio: ""
        },
        {
          cantonese: "我好似仲有啲燒喎。",
          pinyin: "Ngo⁵ hou²qi⁵ zung⁶ yeo⁵ di¹ xiu¹ wo³.",
          mandarin: "我好像還有點兒發燒。",
          audio: ""
        },
        {
          cantonese: "係，卅呀七度九，冇琴日咁高嘞。",
          pinyin: "Hei⁶, sa¹a⁶ced¹ dou⁶ geo², mou⁵ kem⁴yed⁶ gem³ gou¹ lag³.",
          mandarin: "對，三十七度九，沒昨天那麼高了。",
          audio: ""
        },
        {
          cantonese: "嗱，呢度有兩包藥丸，白色嗰啲一日四次，每次兩粒，黃黃地嗰啲一日三次，每次一粒。飲多啲水，早啲瞓，一兩日就冇事㗎喇。",
          pinyin: "Na⁴, ni¹dou⁶ yeo⁵ lêng⁵ bao¹ yêg⁶yun², bag⁶xig¹ go²di¹ yed¹ yed⁶ séi³ qi³, mui⁵ qi³ lêng⁵ neb¹, wong⁴wong²déi² go²di¹ yed¹ yed⁶ sam¹ qi³, mui⁵ qi³ yed¹ neb¹. Yem² do¹ di¹ sêu², zou² di¹ fen³, yed¹-lêng⁵ yed⁶ zeo⁶ mou⁵ xi⁶ ga³la³.",
          mandarin: "好，這兒有兩包藥丸，白色那些一天四回，每回兩粒。淺黃色那些一天三回，每回一粒。喝多點兒水，早點兒睡，一兩天就會好。",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 14-2.mp3、14-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "做乜嘢？", pinyin: "zou⁶ med¹yé⁵", meaning: "幹什麼？為什麼？幹嗎？", audio: "" },
          { word: "唔怪之得", pinyin: "m⁴guai³(ji¹)deg¹", meaning: "難怪", audio: "" },
          { word: "好好多", pinyin: "hou² hou²do¹", meaning: "好很多；好得多", audio: "" },
          { word: "點解？", pinyin: "dim²gai²", meaning: "為什麼？", audio: "" },
          { word: "屋企", pinyin: "ug¹kéi²", meaning: "家", audio: "" },
          { word: "掂", pinyin: "dim⁶", meaning: "好；沒事；順利", audio: "" },
          { word: "牙痛", pinyin: "nga⁴tung³", meaning: "牙疼", audio: "" },
          { word: "嗨", pinyin: "hai⁴", meaning: "〔嘆詞〕唉", audio: "" },
          { word: "吖嘛", pinyin: "a¹ma³", meaning: "〔句末助詞〕表示事態理所當然", audio: "" },
          { word: "同……一樣", pinyin: "tung⁴ …… yed¹yêng⁶", meaning: "跟……一樣", audio: "" },
          { word: "黃黃地", pinyin: "wong⁴wong²déi²", meaning: "淺黃色", audio: "" },
          { word: "飲水", pinyin: "yem² sêu²", meaning: "喝水", audio: "" },
          { word: "瞓（覺）", pinyin: "fen³ (gao³)", meaning: "睡（覺）", audio: "" },
          { word: "冇事", pinyin: "mou⁵ xi⁶", meaning: "沒事", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：看病與症狀",
            layout: "grid",
            items: [
              { word: "頭痛", pinyin: "teo⁴tung³", meaning: "頭疼", audio: "" },
              { word: "發燒", pinyin: "fad³xiu¹", meaning: "", audio: "" },
              { word: "傷風", pinyin: "sêng¹fung¹", meaning: "", audio: "" },
              { word: "感冒", pinyin: "gem²mou⁶", meaning: "", audio: "" },
              { word: "嘔", pinyin: "eo²", meaning: "嘔吐", audio: "" },
              { word: "咳", pinyin: "ked¹", meaning: "咳嗽", audio: "" },
              { word: "睇醫生", pinyin: "tei² yi¹seng¹", meaning: "看病", audio: "" },
              { word: "醫院", pinyin: "yi¹yun²", meaning: "", audio: "" },
              { word: "護士", pinyin: "wu⁶xi⁶", meaning: "", audio: "" },
              { word: "預約", pinyin: "yu⁶yêg³", meaning: "", audio: "" },
              { word: "藥水", pinyin: "yêg⁶sêu²", meaning: "", audio: "" },
              { word: "好番", pinyin: "hou²fan¹", meaning: "病好了，痊癒", audio: "" }
            ]
          },
          {
            category: "（二）句子",
            layout: "sentences",
            items: [
              {
                cantonese: "你坐喺度等，姑娘一陣就嚟。",
                pinyin: "Néi⁵ co⁵ hei² dou⁶ deng², gu¹nêng⁴ yed¹zen⁶ zeo⁶ lei⁴.",
                mandarin: "你坐這兒等，護士一會兒過來。",
                audio: ""
              },
              {
                cantonese: "睇街症，輪候時間長。",
                pinyin: "Tei² gai¹jing³, lên⁴heo⁶ xi⁴gan³ cêng⁴.",
                mandarin: "看政府門診醫生，等候時間長。",
                audio: ""
              },
              {
                cantonese: "私家診所收費唔平㗎。",
                pinyin: "Xi¹ga¹ cen²so² seo¹fei³ m⁴ péng⁴ ga³.",
                mandarin: "私立診所收費可不便宜。",
                audio: ""
              },
              {
                cantonese: "佢入咗院，喺度吊緊鹽水。",
                pinyin: "Kêu⁵ yeb⁶zo² yun², hei²dou⁶ diu³gen² yim⁴sêu².",
                mandarin: "他住了院，正在打點滴。",
                audio: ""
              },
              {
                cantonese: "有人暈咗，快啲叫十字車。",
                pinyin: "Yeo⁵ yen⁴ wen⁴zo², fai³di¹ giu³ seb⁶ji⁶cé¹.",
                mandarin: "有人暈倒，快點兒叫救護車。",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）「做乜嘢」的用法",
          subBlocks: [
            {
              subtitle: "1. 字面義相當於「做／幹什麼」",
              pairs: [
                { cantonese: "你喺房間度做乜嘢？——我（喺度）打字。", mandarin: "你在房間裏幹什麼？——我正在打字。" },
                { cantonese: "你聽日晏晝做乜嘢？——冇乜嘢做。", mandarin: "你明天下午幹什麼？——沒什麼可幹的。" }
              ]
            },
            {
              subtitle: "2. 充當疑問詞，意為「幹嗎」、「為什麼」（後接動詞述語）",
              pairs: [
                { cantonese: "做乜嘢你會喺度？", mandarin: "為什麼你會在這兒？" },
                { cantonese: "你做乜嘢唔打電話畀佢？", mandarin: "你幹嗎不給他打電話？" }
              ]
            },
            {
              subtitle: "3. 詢問某種狀態產生的原因，意為「怎麼啦」",
              pairs: [
                { cantonese: "你隻眼做乜嘢呀，腫晒嘅？", mandarin: "你這隻眼睛怎麼啦，腫成這樣？" },
                { cantonese: "你架車做乜嘢，撻唔着嘅？", mandarin: "你的車子怎麼啦，開不動了？" }
              ]
            }
          ]
        },
        {
          title: "（二）嘆詞：「喂」；「哦」；「嗨」",
          cards: [
            {
              term: "喂",
              pinyin: "wei³（第 3 聲）",
              mandarin: "表呼喚（普通話 wèi）",
              example: "喂，你唔好再嘈囉喎！（喂，你不要再吵了！）"
            },
            {
              term: "哦",
              pinyin: "o⁵（第 5 聲）",
              mandarin: "表應答",
              example: "你隻眼做乜嘢呀？——哦，開咗刀啫。（噢，開了刀唄。）"
            },
            {
              term: "嗨",
              pinyin: "hai⁴（第 4 聲）",
              mandarin: "表懊喪（也可用「唉」）",
              example: "嗨，病咗幾日。（唉，病了幾天。）"
            }
          ]
        },
        {
          title: "（三）「唔怪之得」／「怪唔之得」",
          explanation: "「唔怪之得」又可說成「怪唔之得」或「唔怪得之」，相當於普通話的「難怪」，表示瞭解來龍去脈後不再覺得奇怪，有「原來是這麼回事」的語氣。",
          pairs: [
            { cantonese: "佢病咗，唔怪之得唔嚟啦。", mandarin: "他病了，難怪不來了。" },
            { cantonese: "我唔夠錢，所以冇買到。——唔怪得之啦。", mandarin: "我錢不夠，所以沒有買。——怪不得。" }
          ]
        },
        {
          title: "（四）「掂／唔掂」的用法",
          explanation: "「掂」表示「順當」，可以單獨充當動詞述語，也可以置於動詞述語後面當補語。",
          pairs: [
            { cantonese: "呢排我啲牙唔掂。", mandarin: "最近我的牙犯毛病。" },
            { cantonese: "呢排佢好掂。", mandarin: "最近他事事順暢／很有點兒錢。" },
            { cantonese: "我同佢講掂咗。", mandarin: "我跟他商議好（妥）了。" }
          ]
        }
      ],

      // 五（一）語音講解：關於 -m 韻尾（無配套錄音）
      phonetics: {
        topic: "關於 -m 韻尾",
        fullAudio: "",
        chart: [],
        note: "1. 普通話沒有 -m 韻尾。-m 是合口鼻韻尾，發音方法與部位同 m 作聲母時一樣；如連讀「三米（sam¹-mei⁵）」較容易體會收唇位置。\n2. 粵語收 -m 韻尾的字絕大部分對應普通話 -n 韻尾的字；少數在普通話並非 -n 韻尾（如：癌 ngam⁴、眨 zam²、泵 bem¹），須特別認記。",
        examples: [
          { label: "(1) 沉", words: [{ word: "沉悶", pinyin: "cem⁴mun⁶" }, { word: "深沉", pinyin: "sem¹cem⁴" }] },
          { label: "(2) 金", words: [{ word: "金門", pinyin: "Gem¹Mun⁴" }, { word: "金針", pinyin: "gem¹zem¹" }] },
          { label: "(3) 鹹", words: [{ word: "鹹味", pinyin: "ham⁴méi⁶" }, { word: "鹹欖", pinyin: "ham⁴lam⁵" }] },
          { label: "(4) 尖", words: [{ word: "尖尾", pinyin: "jim¹méi⁵" }, { word: "奄尖", pinyin: "yim¹jim¹" }] },
          { label: "(5) 臨", words: [{ word: "臨門", pinyin: "lem⁴mun⁴" }, { word: "臨急", pinyin: "lem⁴geb¹" }] },
          { label: "(6) 甜", words: [{ word: "甜蜜", pinyin: "tim⁴med⁶" }, { word: "甘甜", pinyin: "gem¹tim⁴" }] },
          { label: "(7) 陰", words: [{ word: "陰謀", pinyin: "yem¹meo⁴" }, { word: "陰險", pinyin: "yem¹him²" }] },
          { label: "(8) 心", words: [{ word: "心魔", pinyin: "sem¹mo¹" }, { word: "擔心", pinyin: "dam¹sem¹" }] }
        ],
        contrasts: [
          {
            title: "普通話同音，粵語分別收 -m 與 -n 韻尾對比",
            pairs: [
              "談 — 彈：談判 tam⁴pun³ — 彈琴 tan⁴kem⁴",
              "減 — 鹼：減價 gam²ga³ — 番鹼 fan¹gan²",
              "針 — 真：針對 zem¹dêu³ — 真正 zen¹jing³",
              "感 — 緊：感動 gem²dung⁶ — 緊要 gen²yiu³",
              "簽 — 千：簽名 qim¹méng² — 千萬 qin¹man⁶",
              "鹽 — 研：鹽份 yim⁴fen⁶ — 研究 yin⁴geo³",
              "廉 — 憐：廉潔 lim⁴gid³ — 憐憫 lin⁴men⁵",
              "點 — 典：點心 dim²sem¹ — 字典 ji⁶din²"
            ]
          }
        ],
        drills: null
      },

      // 五（二）語法講解：比較句
      grammar: [
        {
          title: "比較句（平比句與差比句）",
          subBlocks: [
            {
              subtitle: "1. 平比句：「同……一樣」",
              pairs: [
                { cantonese: "我隻手錶同佢隻一樣。", mandarin: "我的手錶跟他的一樣。" },
                { cantonese: "呢隻提子同嗰隻提子一樣咁甜。", mandarin: "這種葡萄跟那種葡萄一樣甜。" },
                { cantonese: "呢隻歌同嗰隻歌一樣咁好聽。", mandarin: "這首歌跟那首歌一樣好聽。" }
              ]
            },
            {
              subtitle: "2. 差比句：（1）由「過」字引出；（2）主語並列相比時也可用「比」字",
              desc: "例句中主語並列相比時，「過」字句可變換為「比」字句（如「王先生比吳先生大」）；其餘情況皆用「過」字。",
              pairs: [
                { cantonese: "王先生大過吳先生。", mandarin: "王先生比吳先生（年齡）大。" },
                { cantonese: "呢嚿肉肥過嗰嚿。", mandarin: "這塊肉比那塊肥實。" },
                { cantonese: "佢而家住嗰度遠過佢舊時住嗰度。", mandarin: "他現在住的地方比他以前住的地方要遠。" }
              ]
            },
            {
              subtitle: "3. 差比句：（3）由「『冇……咁』＋形容詞／動詞」引出（另「形容詞＋啲」參看第十一課）",
              pairs: [
                { cantonese: "吳先生冇王先生咁大。", mandarin: "吳先生沒有王先生（年齡）那麼大。" },
                { cantonese: "今日冇琴日咁凍。", mandarin: "今天沒有昨天那麼冷。" },
                { cantonese: "佢今日冇琴日咁咳嘞。", mandarin: "他今天沒有昨天咳嗽得那麼厲害。" }
              ]
            }
          ]
        }
      ],

      // 五（三）粵語趣談
      cultureNote: {
        title: "雙音近義組合的單音化：「疼痛」與「嘈吵」",
        content: "有一類雙音近義組合在共同語和方言中都能接受，但在口頭語單音化時卻「分道揚鑣」：\n\n1. 「疼痛」：共同語運用第一個語素「疼」，粵語運用第二個語素「痛」。\n• 你邊度痛？（你哪兒疼？）\n• 我撳你呢度痛唔痛？（我按你這兒疼不疼？）\n• 唔痛就假。（當然疼嘍，還用說。）\n• 痛到我死死下。（可把我疼死了。）\n• 痛到佢哎哎聲。（把他疼得直哼哼。）\n\n2. 「嘈吵」：相反的情況，粵語運用第一個語素「嘈」，共同語運用第二個語素「吵」。\n• 嘈到死。（吵得慌。）\n• 嘈到冇法子瞓。（吵得沒法睡。）\n• 電視開到咁大聲好嘈。（電視開那麼大聲吵死了。）"
      },

      // 六、傳意項目介紹：意願（純閱讀，無音頻）
      communicative: {
        topic: "意願",
        items: [
          { phrase: "（1）我想", example: "我想放暑假去北京玩。" },
          { phrase: "（2）我點都要", example: "我點都要試下玩過山車嘅滋味。" },
          { phrase: "（3）我寧願……都唔", example: "我寧願肚餓都唔食狗肉。" },
          { phrase: "（4）恨不得", example: "我恨不得而家就識講香港話。" },
          { phrase: "（5）……就好喇", example: "你教我講就好喇。" }
        ]
      },

      // 七、練習（含選擇題、填字題、音標認讀與口語問答）
      exerciseGroups: [
        {
          title: "（一）請選出適當的粵語注音答案",
          instruction: "註：各詞普通話義為（1）用手箍着人家的脖子；（2）巧妙；（3）繁雜；（4）小女孩；（5）最後。",
          type: "choice",
          items: [
            { question: "箍頸", options: ["ku¹ging²", "ku¹geng²", "ku¹géng²", "ku¹gêng²"], answer: "ku¹géng²" },
            { question: "蹺妙", options: ["kiu²miu⁶", "kiu²miu²", "kiu²meo⁶", "kiu²meo²"], answer: "kiu²miu⁶" },
            { question: "立雜", options: ["leb⁶zeb⁶", "lab⁶zeb⁶", "lab⁶zab⁶", "leb⁶zab⁶"], answer: "lab⁶zab⁶" },
            { question: "靚妹", options: ["léng¹mui¹", "léng³mui²", "léng³mui⁶", "ling¹mui¹"], answer: "léng³mui²" },
            { question: "孻尾", options: ["lei¹mei¹", "lai¹méi¹", "lai¹méi²", "lai¹méi⁶"], answer: "lai¹méi¹" }
          ]
        },
        {
          title: "（二）寫出下列句子中用粵語拼音標出的詞語漢字",
          instruction: "請準確讀出句子，並在框內寫上拼音對應的詞語。",
          type: "fill-word",
          items: [
            { prompt: "（1-1）Néi⁵ gin⁶ sam¹ 咁靚，", answer: "你件衫", accept: ["你件衫"] },
            { prompt: "（1-2）hei² bin¹dou⁶ 買㗎？", answer: "喺邊度", accept: ["喺邊度", "喺边度"] },
            { prompt: "（2-1）Sêu⁶dou⁶ 好", answer: "隧道", accept: ["隧道"] },
            { prompt: "（2-2）seg¹cé¹ 㗎。", answer: "塞車", accept: ["塞車", "塞车"] },
            { prompt: "（3）Po¹ xu⁶ 係我種嘅。", answer: "樖樹", accept: ["樖樹", "樖树", "棵樹", "棵树"] },
            { prompt: "（4）我哋 co¹qi³ gin³min⁶。", answer: "初次見面", accept: ["初次見面", "初次见面"] },
            { prompt: "（5）下個禮拜日 mou⁵ men⁶tei⁴。", answer: "冇問題", accept: ["冇問題", "冇问题"] }
          ]
        },
        {
          title: "（三）請順序讀出下面幾組音標",
          instruction: "按元音系列順序練讀各韻母發音。",
          type: "contrast",
          pairs: [
            "（1）a ai an en ei eo",
            "（2）o on ong ung ug",
            "（3）u ui un ud",
            "（4）i ib in id ing ig"
          ],
          items: []
        },
        {
          title: "（四）請回答下列問題",
          instruction: "試用粵語口頭回答下列各題。",
          type: "reveal",
          items: [
            { question: "佢隻左眼做乜嘢呀？" },
            { question: "佢喺邊度開刀呀？" },
            { question: "點解呢排成日唔見佢嘅？" },
            { question: "開咗刀之後佢覺得點？" },
            { question: "你話上個禮拜三晚嚟我屋企嘅，點解冇嚟呀？" },
            { question: "啲牙痛起上嚟好辛苦個噃，你有冇睇下醫生呀？" },
            { question: "你有冇高血壓呀？" },
            { question: "佢話發燒，點燒法呀？" },
            { question: "醫生畀嘅嗰兩包藥丸係點食法㗎？" },
            { question: "喺香港睇醫生貴唔貴㗎？" }
          ]
        }
      ],

      // 中編無粵字辨認，留空自動隱藏
      cantoneseChars: [],

      // 八、短文朗讀（預留 14-4.mp3）
      reading: {
        title: "短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "上個禮拜日個天突然凍番，阿新唔覺意（gog³yi³）冷親，夜晚發燒燒到成卅呀九度幾。阿新嫂即刻同佢睇醫生，醫生同佢量血壓，探熱（tam³yid⁶），之後同佢打咗一針，仲開咗啲藥丸畀佢。白色嗰啲一日食四次，每次三粒，黃黃地嗰啲一日食三次，每次一粒。臨走嗰陣，醫生叫阿新嫂畀多啲水佢飲，等佢瞓好啲。第二日，阿新請病假喺屋企休息咗足足一日先至好番晒。",
            audio: ""
          }
        ]
      }
    },
    // ==================== 第 15 課：清潔香港（已完整填寫） ====================
    {
      id: 15,
      part: "中編",
      title: "清潔香港",
      pinyinTitle: "Qing¹ gid³ Hêng¹gong²",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "停車唔熄匙，你梗係嘆啦，世界就好難受。",
        pinyin: "Ting⁴cé¹ m⁴ xig¹xi⁴, néi⁵ geng²hei⁶ tan³ la¹, sei³gai³ zeo⁶ hou² nan⁴seo⁶.",
        mandarin: "停車不熄火，你當然挺愜意的，可別人就難受極了。"
      },

      // 一、課文與普通話對譯（預留 15-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "琴晚喺屋企請幾位喺北京嚟嘅朋友食飯。",
          pinyin: "Kem⁴man⁵ hei² ug¹kéi² céng² géi² wei² hei² Beg¹ging¹ lei⁴ gé³ peng⁴yeo⁵ xig⁶fan⁶.",
          mandarin: "昨晚在家裏請幾位從北京來的朋友吃飯。",
          audio: ""
        },
        {
          cantonese: "大家一便食，一便傾偈。",
          pinyin: "Dai⁶ga¹ yed¹bin⁶ xig⁶, yed¹bin⁶ king¹gei².",
          mandarin: "大夥兒一邊吃，一邊聊天。",
          audio: ""
        },
        {
          cantonese: "傾傾下，傾到香港嘅環保問題。",
          pinyin: "King¹king¹ha⁵, king¹dou³ Hêng¹gong² gé³ wan⁴bou² men⁶tei⁴.",
          mandarin: "說着說着就說到香港的環保問題。",
          audio: ""
        },
        {
          cantonese: "街道呢，的而且確冇以前咁污糟。",
          pinyin: "Gai¹dou⁶ né¹, dig¹yi⁴cé²kog³ mou⁵ yi⁵qin⁴ gem³ wu¹zou¹.",
          mandarin: "街道呢，的確沒有以前那麼髒了。",
          audio: ""
        },
        {
          cantonese: "但係空氣污染就扣晒分嘞。",
          pinyin: "Dan⁶hei⁶ hung¹héi³ wu¹yim⁵ zeo⁶ keo³sai³ fen¹ lag³.",
          mandarin: "可是空氣污染就扣了不少分了。",
          audio: ""
        },
        {
          cantonese: "咁啱得咁蹺，電視播放緊政府嘅宣傳片：",
          pinyin: "Gem³ ngam¹ deg¹ gem³ kiu², din⁶xi⁶ bo³fong³gen² jing³fu² gé³ xun¹qun⁴pin²:",
          mandarin: "恰巧這時候電視在播放政府的宣傳片：",
          audio: ""
        },
        {
          cantonese: "「停車唔熄匙，你梗係嘆啦，世界就好難受」。",
          pinyin: "“Ting⁴cé¹ m⁴ xig¹xi⁴, néi⁵ geng²hei⁶ tan³ la¹, sei³gai³ zeo⁶ hou² nan⁴seo⁶”.",
          mandarin: "「停車不熄火，你當然挺愜意的，可別人就難受極了」。",
          audio: ""
        },
        {
          cantonese: "噉即係叫大家自覺啲，要意識到汽車廢氣高排放嘅嚴重性。",
          pinyin: "Gem² jig¹hei⁶ giu³ dai⁶ga¹ ji⁶gog³ di¹, yiu³ yi³xig¹ dou³ héi³cé¹ fei³héi³ gou¹ pai⁴fong³ gé³ yim⁴zung⁶xing³.",
          mandarin: "這正是叫大家自覺點兒，要意識到汽車廢氣高排放的嚴重性。",
          audio: ""
        },
        {
          cantonese: "唔信，去港島嘅銅鑼灣或者九龍嘅旺角打個呤。",
          pinyin: "M⁴ sên³, hêu³ Gong²dou² gé³ Tung⁴lo⁴wan¹ wag⁶zé² Geo²lung⁴ gé³ Wong⁶gog³ da² go³ lang¹.",
          mandarin: "不信你不妨去港島的銅鑼灣或者九龍的旺角走走。",
          audio: ""
        },
        {
          cantonese: "唔係話政府冇諗計冇做嘢，",
          pinyin: "M⁴ hei⁶ wa⁶ jing³fu² mou⁵ nem²gei² mou⁵ zou⁶yé⁵,",
          mandarin: "不是說政府沒有想辦法，沒有採取行動，",
          audio: ""
        },
        {
          cantonese: "但係硬係慢三拍。",
          pinyin: "dan⁶hei⁶ ngang²hei⁶ man⁶ sam¹pag³.",
          mandarin: "可是總是慢半拍。",
          audio: ""
        },
        {
          cantonese: "除咗減廢，就係垃圾問題。",
          pinyin: "Cêu⁴zo² gam²fei³, zeo⁶hei⁶ lab⁶sab³ men⁶tei⁴.",
          mandarin: "除了減廢，還有垃圾問題。",
          audio: ""
        },
        {
          cantonese: "係垃圾徵費呢，堆填呢定係焚化呢，",
          pinyin: "Hei⁶ lab⁶sab³ jing¹fei³ né¹, dêu¹tin⁴ né¹ ding⁶hei⁶ fen⁴fa³ né¹,",
          mandarin: "是垃圾徵費呢，堆埋呢還是焚燒呢，",
          audio: ""
        },
        {
          cantonese: "呢個問題唔拖得，唔妥善解決對民生嘅影響好大。",
          pinyin: "ni¹go³ men⁶tei⁴ m⁴ to¹deg¹, m⁴ to⁵xin⁶ gai²küd³ dêu³ men⁴seng¹ gé³ ying²hêng² hou² dai⁶.",
          mandarin: "這個問題不能拖，不妥善解決對民生的影響很大。",
          audio: ""
        },
        {
          cantonese: "清潔香港，香港清潔，絕對唔係一句口號。",
          pinyin: "Qing¹gid³ Hêng¹gong², Hêng¹gong² qing¹gid³, jud⁶dêu³ m⁴ hei⁶ yed¹ gêu³ heo²hou⁶.",
          mandarin: "清潔香港，香港清潔，可不是一句口號而已。",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 15-2.mp3、15-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "一便……一便", pinyin: "yed¹bin⁶ …… yed¹bin⁶", meaning: "一邊……一邊", audio: "" },
          { word: "傾（偈）", pinyin: "king¹ (gei²)", meaning: "聊天", audio: "" },
          { word: "的而且確", pinyin: "dig¹yi⁴cé²kog³", meaning: "的的確確", audio: "" },
          { word: "污糟", pinyin: "wu¹zou¹", meaning: "髒", audio: "" },
          { word: "咁啱得咁蹺", pinyin: "gem³ ngam¹ deg¹ gem³ kiu²", meaning: "恰巧這時候", audio: "" },
          { word: "打個呤", pinyin: "da² go³ lang¹", meaning: "外面走走；溜達溜達", audio: "" },
          { word: "諗計", pinyin: "nem²gei²", meaning: "想辦法", audio: "" },
          { word: "垃圾", pinyin: "lab⁶sab³", meaning: "垃圾", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：環保與清潔",
            layout: "grid",
            items: [
              { word: "垃圾箱", pinyin: "lab⁶sab³ sêng¹", meaning: "垃圾箱", audio: "" },
              { word: "垃圾蟲", pinyin: "lab⁶sab³ cung⁴", meaning: "貶稱亂扔垃圾的人", audio: "" },
              { word: "亂揼垃圾", pinyin: "lün⁶ dem² lab⁶sab³", meaning: "亂扔垃圾", audio: "" },
              { word: "處理廚餘", pinyin: "qu²léi⁵ qu⁴yu⁴", meaning: "處理廚餘垃圾", audio: "" },
              { word: "膠袋徵費", pinyin: "gao¹doi² jing¹fei³", meaning: "塑料袋費用自付", audio: "" },
              { word: "黑煙車", pinyin: "heg¹yin¹cé¹", meaning: "排放有色污染物的車輛", audio: "" },
              { word: "白煙車", pinyin: "bag⁶yin¹cé¹", meaning: "排放無色污染物的車輛", audio: "" }
            ]
          },
          {
            category: "（二）句子",
            layout: "sentences",
            items: [
              {
                cantonese: "亂拋垃圾，人見人憎。",
                pinyin: "Lün⁶ pao¹ lab⁶sab³, yen⁴ gin³ yen⁴ zeng¹.",
                mandarin: "亂扔垃圾，誰都討厭。",
                audio: ""
              },
              {
                cantonese: "清潔香港，人見人愛。",
                pinyin: "Qing¹gid³ Hêng¹gong², yen⁴ gin³ yen⁴ oi³.",
                mandarin: "清潔香港，誰都歡迎。",
                audio: ""
              },
              {
                cantonese: "垃圾分類，停車熄匙，人見人讚。",
                pinyin: "Lab⁶sab³ fen¹lêu⁶, ting⁴cé¹ xig¹xi⁴, yen⁴ gin³ yen⁴ zan³.",
                mandarin: "垃圾分類，停車就關掉引擎，誰都稱讚。",
                audio: ""
              },
              {
                cantonese: "要有公民意識，唔好做垃圾蟲。",
                pinyin: "Yiu³ yeo⁵ gung¹men⁴ yi³xig¹, m⁴ hou² zou⁶ lab⁶sab³cung⁴.",
                mandarin: "別當反面人士，而要當清潔大使。",
                audio: ""
              },
              {
                cantonese: "千祈唔好顧住自己嘆，而唔理世界難受呀。",
                pinyin: "Qin¹kéi⁴ m⁴ hou² gu³ju⁶ ji⁶géi² tan³, yi⁴ m⁴ léi⁵ sei³gai³ nan⁴seo⁶ a³.",
                mandarin: "千萬別只顧自己舒適，而讓世界難受呀。",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）動詞重疊：「傾傾／傾傾下」",
          subBlocks: [
            {
              subtitle: "1. 單音節動詞重疊（表時間短暫，有時含「嘗試」意味）",
              pairs: [
                { cantonese: "我去睇睇，好快就返嚟。", mandarin: "我去看看，很快就回來。" },
                { cantonese: "等我同佢傾一傾先，睇下得唔得。", mandarin: "讓我先跟他談談，看看行不行。" }
              ]
            },
            {
              subtitle: "2. 單音節動詞重疊＋「下」（表動作正在進行，如「談着談着／正談着」）",
              pairs: [
                { cantonese: "行行下行到北角碼頭都唔知。", mandarin: "走着走着到了北角碼頭都不知道。" },
                { cantonese: "我食食下飯佢打電話嚟畀我。", mandarin: "我正吃飯的時候他給我來電話。" }
              ]
            }
          ]
        },
        {
          title: "（二）「冇咁」＋形容詞",
          explanation: "相當於普通話的「沒那麼……」，表示程度的相對弱化（如：冇咁肥、冇咁平、冇咁近、冇咁好食）。",
          pairs: [
            { cantonese: "呢度冇以前咁污糟嘞。", mandarin: "這裏沒以前那麼髒了。" },
            { cantonese: "呢排冇咁忙。", mandarin: "這陣子沒那麼忙。" }
          ]
        },
        {
          title: "（三）形同義異：「傾」；「嘆」",
          explanation: "有些漢字在普通話與粵語字形相同，但語義完全不同，容易誤導使用者：",
          cards: [
            {
              term: "傾",
              pinyin: "king¹",
              mandarin: "交談",
              desc: "粵語的「傾」或「傾偈」僅指「交談」。",
              example: "佢兩個傾咗好耐。（他們倆談了很久。）"
            },
            {
              term: "嘆",
              pinyin: "tan³",
              mandarin: "享受",
              desc: "除了「嘆氣」外，粵語更常用來泛指「享受」。",
              example: "嘆茶（品茗）／ 嘆報紙（悠閒讀報）／ 嘆冷氣（吹空調）／ 嘆世界（享受生活）"
            }
          ]
        },
        {
          title: "（四）「啲」的兩種用法",
          subBlocks: [
            {
              subtitle: "1. 「啲」＋名詞（表複數，放句首表確指，相當於「這些／那些」）",
              pairs: [
                { cantonese: "啲宣傳都幾有效。", mandarin: "那些宣傳都挺有效。" },
                { cantonese: "啲人去晒街。", mandarin: "（這裏的）人都出去了。" }
              ]
            },
            {
              subtitle: "2. 形容詞＋「啲」（表程度稍有加深，參看第二、十一課）",
              pairs: [
                { cantonese: "呢隻提子甜啲。", mandarin: "這種葡萄比較甜。" }
              ]
            }
          ]
        }
      ],

      // 五（一）語音講解：關於 ou 韻母（無配套錄音）
      phonetics: {
        topic: "關於 ou 韻母",
        fullAudio: "",
        chart: [
          { symbol: "普 ao → ou", char: "報", ipa: "bou³" },
          { symbol: "普 ao → ou", char: "抱", ipa: "pou⁵" },
          { symbol: "普 ao → ou", char: "毛", ipa: "mou⁴" },
          { symbol: "普 ao → ou", char: "道", ipa: "dou⁶" },
          { symbol: "普 ao → ou", char: "滔", ipa: "tou¹" },
          { symbol: "普 ao → ou", char: "老", ipa: "lou⁵" },
          { symbol: "普 ao → ou", char: "操", ipa: "cou¹" },
          { symbol: "普 ao → ou", char: "好", ipa: "hou²" },
          { symbol: "普 u → ou", char: "補", ipa: "bou²" },
          { symbol: "普 u → ou", char: "普", ipa: "pou²" },
          { symbol: "普 u → ou", char: "武", ipa: "mou⁵" },
          { symbol: "普 u → ou", char: "度", ipa: "dou⁶" },
          { symbol: "普 u → ou", char: "奴", ipa: "nou⁴" },
          { symbol: "普 u → ou", char: "路", ipa: "lou⁶" },
          { symbol: "普 u → ou", char: "租", ipa: "zou¹" },
          { symbol: "普 u → ou", char: "蘇", ipa: "sou¹" }
        ],
        chartFootnote: "* 粵語 ou 韻母字主要來自普通話 ao、u 兩韻；少數來自其他韻母，如「措 cou³、做 zou⁶」（普 uo 韻）、「模 mou⁴」（普 o 韻）、「都（都是）dou¹」（普 ou 韻），需小心認記。",
        note: "1. ou 韻母在普通話和粵語中的發音相同，容易掌握，重點在於記住對應字音。\n2. 試讀例句：蘇老師喺度都做得唔好（Sou¹ lou⁵xi¹ hei² dou⁶ dou¹ zou⁶ deg¹ m⁴ hou²）。",
        examples: [],
        contrasts: [
          {
            title: "特別注意：下列五組字在粵語裏是同音字",
            pairs: [
              "保 — 補：保護 bou²wu⁶ — 補養 bou²yêng⁵",
              "冒 — 慕：冒充 mou⁶cung¹ — 羨慕 xin⁶mou⁶",
              "道 — 度：道理 dou⁶léi⁵ — 溫度 wen¹dou⁶",
              "早 — 祖：早晨 zou²sen⁴ — 祖先 zou²xin¹",
              "操 — 粗：操心 cou¹sem¹ — 粗口 cou¹heo²"
            ]
          }
        ],
        drills: null
      },

      // 五（二）語法講解：數量副詞「多」和「少」在動詞後面的用法
      grammar: [
        {
          title: "數量副詞「多」和「少」在動詞後面的用法",
          explanation: "在粵語裏，「多」、「少」常放在動詞後面，句式為：動詞＋多（少）＋賓語（普通話則置於動詞之前）。",
          pairs: [
            { cantonese: "食多碗飯", mandarin: "多吃一碗飯" },
            { cantonese: "飲多杯酒", mandarin: "多飲一杯酒" },
            { cantonese: "着少件衫", mandarin: "少穿一件衣服" },
            { cantonese: "買少本書", mandarin: "少買一本書" },
            { cantonese: "找多咗兩文", mandarin: "多找了兩塊錢" },
            { cantonese: "找少咗兩文", mandarin: "少找了兩塊錢" }
          ]
        }
      ],

      // 五（三）粵語趣談
      cultureNote: {
        title: "詼諧人稱後綴與前綴「老」",
        content: "粵語生動活潑，坊間有許多具詼諧義或厭惡義的人稱後綴，以及常見的人稱前綴「老」：",
        cards: [
          { term: "後綴：蟲", mandarin: "垃圾蟲 ／ 鼻涕蟲", desc: "亂扔垃圾的人 ／ 老拖着鼻涕的小孩。" },
          { term: "後綴：貓", mandarin: "病貓 ／ 醉貓", desc: "病包兒 ／ 醉鬼。" },
          { term: "後綴：鬼", mandarin: "孤寒鬼 ／ 嘩鬼", desc: "吝嗇鬼 ／ 調皮鬼。" },
          { term: "後綴：鏟", mandarin: "煙鏟 ／ 奸鏟", desc: "煙癮很重的人 ／ 心術不正的人。" },
          { term: "後綴：精", mandarin: "大話精 ／ 狐狸精", desc: "愛撒謊的人 ／ 勾引別人丈夫的女性。" },
          { term: "前綴：老", mandarin: "老頂 ／ 老番 ／ 老死 ／ 老記", desc: "頂頭上司 ／ 外國人 ／ 死黨好友 ／ 記者。" }
        ]
      },

      // 六、傳意項目介紹：喜愛（純閱讀，無音頻）
      communicative: {
        topic: "喜愛",
        items: [
          { phrase: "（1）好／幾鍾意", example: "我好鍾意食韓國菜。" },
          { phrase: "（2）好／幾喜歡", example: "放假我都幾喜歡帶佢哋去沙灘玩㗎。" },
          { phrase: "（3）……真係冇得彈", example: "如果日日都可以去游水就真係冇得彈喇。" },
          { phrase: "（4）……好好", example: "呢個位好好，又光猛，又通氣。" },
          { phrase: "（5）……好開心", example: "同你一齊玩好開心，我哋幾時再玩過？" }
        ]
      },

      // 七、練習（含選擇題、填字題、新詞認讀與口語問答）
      exerciseGroups: [
        {
          title: "（一）請選出適當的粵語注音答案",
          instruction: "點擊你認為正確的粵語拼音選項。",
          type: "choice",
          items: [
            { question: "粗暴", options: ["cou¹bao⁶", "cao¹bou⁶", "cou¹bou⁶", "cao¹bao⁶"], answer: "cou¹bou⁶" },
            { question: "報告", options: ["bao³gou³", "bou³gou³", "bao³gao³", "bou³gao³"], answer: "bou³gou³" },
            { question: "告訴", options: ["gao³su³", "gao³sou³", "gou³su³", "gou³sou³"], answer: "gou³sou³" },
            { question: "搞好", options: ["gao²hao²", "gao²hou²", "gou²hou²", "gou²hao²"], answer: "gao²hou²" },
            { question: "租務", options: ["zu¹mou⁶", "zu¹mu⁶", "zou¹mou⁶", "zou¹mu⁶"], answer: "zou¹mou⁶" }
          ]
        },
        {
          title: "（二）寫出下列句子中用粵語拼音標出的詞語漢字",
          instruction: "請準確讀出句子，並在框內寫上拼音對應的詞語。",
          type: "fill-word",
          items: [
            { prompt: "（1）我要去 gem⁶géi¹ lo²qin²。", answer: "撳機攞錢", accept: ["撳機攞錢", "揿机攞钱"] },
            { prompt: "（2-1）呢度 lang⁵héi³ 好凍，", answer: "冷氣", accept: ["冷氣", "冷气"] },
            { prompt: "（2-2）我同你 diu⁶ go³ wei²。", answer: "調個位", accept: ["調個位", "调个位"] },
            { prompt: "（3）我哋 zung²gung⁶ ng⁵ wei²。", answer: "總共五位", accept: ["總共五位", "总共五位"] },
            { prompt: "（4-1）喺 din⁶wa²ting⁴ 嗰度", answer: "電話亭", accept: ["電話亭", "电话亭"] },
            { prompt: "（4-2）deng² 啦。", answer: "等", accept: ["等"] },
            { prompt: "（5-1）我係 Zeo¹ 先生嘅", answer: "周", accept: ["周"] },
            { prompt: "（5-2）ging¹léi⁵ 人。", answer: "經理", accept: ["經理", "经理", "經理人", "经理人"] }
          ]
        },
        {
          title: "（三）請認讀下列粵語拼音，學習幾個新詞語",
          type: "contrast",
          pairs: [],
          items: [
            { char: "猴急", pinyin: "heo⁴geb¹", words: ["性急"] },
            { char: "鹹濕", pinyin: "ham⁴seb¹", words: ["下流、淫穢的"] },
            { char: "谷氣", pinyin: "gug¹héi³", words: ["憋氣"] },
            { char: "光脫脫", pinyin: "guong¹tüd¹tüd¹", words: ["光禿禿、赤裸的"] }
          ]
        },
        {
          title: "（四）請回答下列問題",
          instruction: "試用粵語口頭回答下列各題。",
          type: "reveal",
          items: [
            { question: "琴晚喺屋企請邊啲朋友食飯？" },
            { question: "琴晚喺邊度請你啲朋友食飯？" },
            { question: "你哋傾啲乜嘢？" },
            { question: "你哋傾偈嗰陣，電視播緊乜嘢？" },
            { question: "點解停車最好熄匙呢？" },
            { question: "你覺得香港邊區空氣污染最嚴重？" },
            { question: "你認為減廢嘅源頭喺邊？" },
            { question: "你屋企有冇實行垃圾分類？" },
            { question: "減廢、堆填、焚化，你贊成邊樣？" },
            { question: "你認為應該點樣對付垃圾蟲？" }
          ]
        }
      ],

      // 中編無粵字辨認，留空自動隱藏
      cantoneseChars: [],

      // 八、短文朗讀（預留 15-4.mp3）
      reading: {
        title: "短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "香港係個大城市。大城市有大城市嘅問題，交通啦，房屋啦，環保啦，等等。上個世紀八十年代起香港搞咗個「清潔香港」運動，成效唔錯。不過，卅年之後嘅香港，環保問題越嚟越突出，空氣污染，垃圾圍城，直接噉影響到香港居民嘅日常生活。特區政府唔係冇諗計冇做嘢，決策者推出三管齊下嘅措施：減廢、堆填、焚化。但係，一嚟，缺乏長期嘅規劃；二嚟，缺乏諮詢民意嘅信心、決心同耐心，唔敢順應主流民意適時推出啲硬招，甚至係辣招。長遠嚟講，噉就【請核原書 p.183】（bei² bei⁶）都冇咁弊（bei⁶）。",
            audio: ""
          }
        ]
      }
    },

    // ==================== 第 16 課：搵學校（已完整填寫） ====================
    {
      id: 16,
      part: "中編",
      title: "搵學校",
      pinyinTitle: "Wen² hog⁶hao⁶",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "你個仔讀幾年班呀？——出年就讀一年班嘞。",
        pinyin: "Néi⁵ go³ zei² dug⁶ géi² nin⁴ ban¹ a³? — Cêd¹nin² zeo⁶ dug⁶ yed¹ nin⁴ ban¹ lag³.",
        mandarin: "你兒子唸幾年級呀？——明年就唸一年級了。"
      },

      // 一、課文與普通話對譯（預留 16-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "你有冇細路呀？",
          pinyin: "Néi⁵ yeo⁵ mou⁵ sei³lou⁶ a³?",
          mandarin: "你有小孩兒吧。",
          audio: ""
        },
        {
          cantonese: "有，一個仔，一個女。",
          pinyin: "Yeo⁵, yed¹ go³ zei², yed¹ go³ nêu⁵.",
          mandarin: "有，一個男孩，一個女孩。",
          audio: ""
        },
        {
          cantonese: "咁好呀，仔大定係女大呀？",
          pinyin: "Gem³ hou² a³, zei² dai⁶ ding⁶hei⁶ nêu⁵ dai⁶ a³?",
          mandarin: "挺好的嘛，男孩大還是女孩大？",
          audio: ""
        },
        {
          cantonese: "女大，十歲嘞，讀五年班。",
          pinyin: "Nêu⁵ dai⁶, seb⁶ sêu³ lag³, dug⁶ ng⁵ nin⁴ ban¹.",
          mandarin: "女孩大，十歲了，唸五年級。",
          audio: ""
        },
        {
          cantonese: "個仔呢？讀幾年班呀？",
          pinyin: "Go³ zei² né¹? Dug⁶ géi² nin⁴ ban¹ a³?",
          mandarin: "男孩呢？唸幾年級呀？",
          audio: ""
        },
        {
          cantonese: "都未讀一年班，佢今年先至五歲。",
          pinyin: "Dou¹ méi⁶ dug⁶ yed¹ nin⁴ ban¹, kêu⁵ gem¹nin² xin¹ji³ ng⁵ sêu³.",
          mandarin: "還沒有上一年級哪，他今年才五歲。",
          audio: ""
        },
        {
          cantonese: "噢，噉，出年就讀一年班個囉噃。",
          pinyin: "O³, gem², cêd¹nin² zeo⁶ dug⁶ yed¹ nin⁴ ban¹ go³lo³bo³.",
          mandarin: "啊，那麼明年他就唸一年級嘍。",
          audio: ""
        },
        {
          cantonese: "噉唔係！而家就要同佢搵學校，煩到死。",
          pinyin: "Gem² m⁴ hei⁶! Yi⁴ga¹ zeo⁶ yiu³ tung⁴ kêu⁵ wen² hog⁶hao⁶, fan⁴ dou³ séi².",
          mandarin: "可不是嗎，現在就得給他找學校，煩死人哪。",
          audio: ""
        },
        {
          cantonese: "乜要自己搵學校嘅咩？唔係政府派位嘅咩？",
          pinyin: "Med¹ yiu³ ji⁶géi² wen² hog⁶hao⁶ gé³mé¹? M⁴ hei⁶ jing³fu² pai³wei² gé³mé¹?",
          mandarin: "怎麼要自己找學校呀？不是政府給指派學校嗎？",
          audio: ""
        },
        {
          cantonese: "係就係，問題係派到嘅學校唔啱心水，噉點辦？",
          pinyin: "Hei⁶ zeo⁶ hei⁶, men⁶tei⁴ hei⁶ pai³dou² gé³ hog⁶hao⁶ m⁴ ngam¹ sem¹sêu², gem² dim² ban⁶?",
          mandarin: "沒錯，問題是指派到的學校不合心願，那該怎麼辦？",
          audio: ""
        },
        {
          cantonese: "點解會唔想去呢？",
          pinyin: "Dim²gai² wui⁵ m⁴ sêng² hêu³ né¹?",
          mandarin: "為什麼會不願意去呢？",
          audio: ""
        },
        {
          cantonese: "嗨，點同你講呢？有校風問題，教學質素問題，仲要睇埋將來升中係唔係容易入到好嘅中學。",
          pinyin: "Hai⁴, dim² tung⁴ néi⁵ gong² né¹? Yeo⁵ hao⁶fung¹ men⁶tei⁴, gao³hog⁶ zed¹sou³ men⁶tei⁴, zung⁶ yiu³ tei²mai⁴ zêng¹loi⁴ xing¹zung¹ hei⁶ m⁴ hei⁶ yung⁴yi⁶ yeb⁶dou² hou² gé³ zung¹hog⁶.",
          mandarin: "唉，該怎麼跟你說呢？有校風問題，教學質量問題，還要看將來升中是否容易考入好的中學。",
          audio: ""
        },
        {
          cantonese: "噉，你搵到學校未呀？",
          pinyin: "Gem², néi⁵ wen²dou² hog⁶hao⁶ méi⁶ a³?",
          mandarin: "那麼，你找到學校了嗎？",
          audio: ""
        },
        {
          cantonese: "搵到幾間添，通通都同個仔報咗名先。如果政府派位派得唔好，都有得走盞吖。",
          pinyin: "Wen²dou² géi² gan¹ tim¹, tung¹tung¹ dou¹ tung⁴ go³ zei² bou³zo² méng² xin¹. Yu⁴guo² jing³fu² pai³wei² pai³ deg¹ m⁴ hou², dou¹ yeo⁵deg¹ zeo²zan² a¹.",
          mandarin: "找了好幾所呢，統統都給我兒子報了名。如果政府指派的學校不合適，咱們還有迴旋的餘地呵。",
          audio: ""
        },
        {
          cantonese: "噉又係噃。",
          pinyin: "Gem² yeo⁶ hei⁶ bo³.",
          mandarin: "這倒也是。",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 16-2.mp3、16-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "細路／細蚊仔", pinyin: "sei³lou⁶ / sei³men¹zei²", meaning: "小孩子", audio: "" },
          { word: "仔", pinyin: "zei²", meaning: "兒子", audio: "" },
          { word: "女", pinyin: "nêu⁵", meaning: "女兒", audio: "" },
          { word: "五年班", pinyin: "ng⁵ nin⁴ ban¹", meaning: "五年級", audio: "" },
          { word: "都未……", pinyin: "dou¹ méi⁶ ……", meaning: "還沒……", audio: "" },
          { word: "出年", pinyin: "cêd¹nin²", meaning: "明年", audio: "" },
          { word: "個囉噃", pinyin: "go³lo³bo³", meaning: "〔語氣詞〕用於提醒，帶有叮囑的口吻", audio: "" },
          { word: "噉唔係", pinyin: "gem² m⁴ hei⁶", meaning: "可不是嗎", audio: "" },
          { word: "嘅咩？", pinyin: "gé³mé¹?", meaning: "〔疑問詞〕對以為肯定的事提出質疑，相當於「不是……嗎？」", audio: "" },
          { word: "派位", pinyin: "pai³wei²", meaning: "指香港特區政府每年給適齡入讀小學一年級的學生分配學校的制度", audio: "" },
          { word: "點辦？", pinyin: "dim² ban⁶?", meaning: "怎麼辦？", audio: "" },
          { word: "添", pinyin: "tim¹", meaning: "〔語氣助詞〕指範圍擴充", audio: "" },
          { word: "有得走盞", pinyin: "yeo⁵ deg¹ zeo²zan²", meaning: "有迴旋餘地", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：升學與考試",
            layout: "grid",
            items: [
              { word: "幼稚園", pinyin: "yeo³ji⁶yun²", meaning: "幼兒園", audio: "" },
              { word: "中學", pinyin: "zung¹hog⁶", meaning: "", audio: "" },
              { word: "大學", pinyin: "dai⁶hog⁶", meaning: "", audio: "" },
              { word: "專上學院", pinyin: "jun¹sêng⁶ hog⁶yun²", meaning: "", audio: "" },
              { word: "招生", pinyin: "jiu¹seng¹", meaning: "", audio: "" },
              { word: "考試", pinyin: "hao²xi³", meaning: "", audio: "" },
              { word: "合格", pinyin: "heb⁶gag³", meaning: "", audio: "" },
              { word: "成績", pinyin: "xing⁴jig¹", meaning: "", audio: "" },
              { word: "補考", pinyin: "bou²hao²", meaning: "", audio: "" },
              { word: "錄取", pinyin: "lug⁶cêu²", meaning: "", audio: "" }
            ]
          },
          {
            category: "（二）句子",
            layout: "sentences",
            items: [
              {
                cantonese: "同仔女搵學校，要瞭解清楚啲學校嘅資料先。",
                pinyin: "Tung⁴ zei²nêu⁵ wen² hog⁶hao⁶, yiu³ liu⁵gai² qing¹co² di¹ hog⁶hao⁶ gé³ ji¹liu² xin¹.",
                mandarin: "給兒女找學校，要先瞭解清楚學校的資料。",
                audio: ""
              },
              {
                cantonese: "同佢哋一齊揀學校，填好張入學申請表。",
                pinyin: "Tung⁴ kêu⁵déi⁶ yed¹cei⁴ gan² hog⁶hao⁶, tin⁴ hou² zêng¹ yeb⁶hog⁶ sen¹qing²biu².",
                mandarin: "跟他們一起選學校，填好入學申請表。",
                audio: ""
              },
              {
                cantonese: "然之後等教育局攪珠結果。",
                pinyin: "Yin⁴ji¹heo⁶ deng² gao³yug⁶gug² gao²ju¹ gid³guo².",
                mandarin: "然後等待教育局搖號的結果。",
                audio: ""
              },
              {
                cantonese: "唔啱心水嘅，就儘快去叩門。",
                pinyin: "M⁴ ngam¹ sem¹sêu² gé³, zeo⁶ zên⁶fai³ hêu³ keo³mun⁴.",
                mandarin: "如果不合心願就儘快去別的學校看看有沒有後備學位。",
                audio: ""
              },
              {
                cantonese: "為仔女爭取一個取錄嘅機會，點都要搏下嘅。",
                pinyin: "Wei⁶ zei²nêu⁵ zeng¹cêu² yed¹ go³ cêu²lug⁶ gé³ géi¹wui⁶, dim² dou¹ yiu³ bog³ha⁵ gé³.",
                mandarin: "為了兒女得到一個錄取的機會，不管怎樣還是要爭取的。",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）由「有冇」構成的疑問句",
          explanation: "格式為「主語＋有冇＋動詞述語」。回答「有冇」的提問時，粵語可用「有／冇＋動詞述語」（如「我有食」）；而在普通話，這種格式一般只用於否定（「沒吃」），不說「有吃」。",
          pairs: [
            { cantonese: "你有冇去過澳門呀？", mandarin: "你有沒有去過澳門？／ 你去過澳門沒有？" },
            { cantonese: "你頭先有冇食西瓜呀？——我有食。", mandarin: "你剛才有沒有吃西瓜／吃西瓜了嗎？——吃了。" }
          ]
        },
        {
          title: "（二）「量詞＋名詞」結構",
          explanation: "粵語裏「量詞＋名詞」可直接用於句首（省略指示代詞「呢」、「嗰」）；普通話裏這種用法的量詞前必須加上「這」、「那」，或單獨用名詞。相反，普通話「指示代詞＋量詞＋名詞」有時可省量詞，粵語卻不能省。",
          pairs: [
            { cantonese: "枝筆係邊個㗎？", mandarin: "這（枝）筆是誰的？" },
            { cantonese: "個仔幾大呀？", mandarin: "孩子多大？" },
            { cantonese: "架車開走咗。", mandarin: "（那部）車子開走了。" }
          ]
        },
        {
          title: "（三）複合助詞「個囉噃」",
          explanation: "粵語有很多複合助詞，除兩個連用外，也有三個連用的（如「乜你咁遲嘅啫！」表抱怨，「你估我實鍾意佢㗎喇咩？」表反問）。「個囉噃」帶有提醒、叮囑口吻，具體用於催促、叮囑與重提確認：",
          pairs: [
            { cantonese: "你好起身（個）囉噃！（催促）", mandarin: "你該起床了！" },
            { cantonese: "你聽日唔好遲到個囉噃。（叮囑）", mandarin: "你明天可別遲到了。" },
            { cantonese: "無問題就係咁定個囉噃。（重提確認）", mandarin: "如果沒問題就這樣吧。" }
          ]
        }
      ],

      // 五（一）語音講解：關於 g 聲母（無配套錄音）
      phonetics: {
        topic: "關於 g 聲母",
        fullAudio: "",
        chart: [
          { symbol: "普 j → g", char: "交", ipa: "gao¹" },
          { symbol: "普 j → g", char: "舊", ipa: "geo⁶" },
          { symbol: "普 j → g", char: "今", ipa: "gem¹" },
          { symbol: "普 j → g", char: "急", ipa: "geb¹" },
          { symbol: "普 j → g", char: "鏡", ipa: "géng³" },
          { symbol: "普 j → g", char: "京", ipa: "ging¹" },
          { symbol: "普 j → g", char: "江", ipa: "gong¹" },
          { symbol: "普 j → g", char: "近", ipa: "gen⁶" },
          { symbol: "普 j → g", char: "叫", ipa: "giu³" },
          { symbol: "普 j → g", char: "卷", ipa: "gün²" },
          { symbol: "普 g → g", char: "搞", ipa: "gao²" },
          { symbol: "普 g → g", char: "夠", ipa: "geo³" },
          { symbol: "普 g → g", char: "感", ipa: "gem²" },
          { symbol: "普 g → g", char: "更", ipa: "geng³" },
          { symbol: "普 g → g", char: "告", ipa: "gou³" },
          { symbol: "普 g → g", char: "哥", ipa: "go¹" },
          { symbol: "普 g → g", char: "根", ipa: "gen¹" },
          { symbol: "普 g → g", char: "該", ipa: "goi¹" }
        ],
        chartFootnote: "* 粵語 g 聲母字部分對應普通話 g 聲母，大部分則來自普通話 j 聲母。",
        note: "1. g 聲母在普通話和粵語中的發音相同，較容易學會，關鍵在於記住對應普通話 j 聲母的字音。\n2. 試讀例句：今日我由北角去機場接個北京嚟嘅舊同學（Gem¹yed⁶ ngo⁵ yeo⁴ Beg¹gog³ hêu³ géi¹cêng⁴ jib³ go³ Beg¹ging¹ lei⁴ gé³ geo⁶ tung⁴hog⁶）。",
        examples: [],
        contrasts: [
          {
            title: "特別注意：下列六組字在粵語裏是同音字",
            pairs: [
              "搞 — 餃：搞好 gao²hou² — 餃子 gao²ji²",
              "夠 — 救：夠晒 geo³sai³ — 救命 geo³méng⁶",
              "缸 — 江：魚缸 yu⁴gong¹ — 江水 gong¹sêu²",
              "港 — 講：海港 hoi²gong² — 演講 yin⁵gong²",
              "谷 — 菊：山谷 san¹gug¹ — 菊花 gug¹fa¹",
              "各 — 角 — 覺：各位 gog³wei² — 北角 Beg¹gog³ — 覺得 gog³deg¹"
            ]
          }
        ],
        drills: {
          lessonWords: [],
          extra: [
            {
              text: "公司應該精簡機構，從經理級開始。",
              pinyin: "Gung¹xi¹ ying¹goi¹ jing¹gan² géi¹geo³, cung⁴ ging¹léi⁵ keb¹ hoi¹qi²."
            },
            {
              text: "將軍江傑話比劍，進士焦建話比箭。",
              pinyin: "Zêng¹guen¹ Gong¹ Gid⁶ wa⁶ béi² gim³, zên³xi⁶ Jiu¹ Gin³ wa⁶ béi² jin³."
            }
          ]
        }
      },

      // 五（二）語法講解：否定詞
      grammar: [
        {
          title: "否定詞：「唔」、「冇」、「未」、「咪」",
          explanation: "粵語最常用的否定詞一般有四個，各自對應不同的否定範圍：",
          subBlocks: [
            {
              subtitle: "1. 「唔」（相當於普通話的「不」）",
              pairs: [
                { cantonese: "我唔知", mandarin: "我不知道" },
                { cantonese: "佢唔使去", mandarin: "他不用去" },
                { cantonese: "佢唔好去", mandarin: "他不要去" },
                { cantonese: "佢唔係王小姐", mandarin: "她不是王小姐" }
              ]
            },
            {
              subtitle: "2. 「冇」（相當於普通話的「沒有」）",
              pairs: [
                { cantonese: "我冇聽見", mandarin: "我沒聽見" },
                { cantonese: "我冇睇過今日嘅報紙", mandarin: "我沒看今天的報紙" },
                { cantonese: "大家冇意見就通過", mandarin: "大家沒意見便通過" }
              ]
            },
            {
              subtitle: "3. 「未」（相當於普通話的「沒／還沒」）",
              pairs: [
                { cantonese: "我未去過美國", mandarin: "我沒去過美國" },
                { cantonese: "我未見過王小姐", mandarin: "我沒見過王小姐" },
                { cantonese: "今日嘅報紙我仲未睇完", mandarin: "今天的報紙我還沒看完" }
              ]
            },
            {
              subtitle: "4. 「咪」（相當於普通話的「別」）",
              pairs: [
                { cantonese: "咪住先", mandarin: "先別這樣" },
                { cantonese: "咪行咁快", mandarin: "別走得那麼快" },
                { cantonese: "咪唔記得呀", mandarin: "別忘記了" }
              ]
            }
          ]
        }
      ],

      // 五（三）粵語趣談
      cultureNote: {
        title: "「搏」之六字押韻並列式與語素異位",
        content: "1. 香港人之「搏」，無非是爭取機會。折射到語言上，坊間流行許多生動的六字押韻並列式。\n2. 粵語與共同語亦有不少近義雙音節詞特點為「語素異位」（如：取錄／錄取、找尋／尋找、齊整／整齊、私隱／隱私、怪責／責怪、擠擁／擁擠）。",
        cards: [
          { term: "手快有，手慢冇。", desc: "比喻行動快可得益，行動慢招損失。" },
          { term: "擔凳仔，霸頭位。", desc: "排隊時準備小板凳，以佔據頭幾名的位置。" },
          { term: "出嚟威，識搶咪。", desc: "「威」指強者，「咪」即麥克風；比喻搶着發言、表現自己。" },
          { term: "行得快，好世界。", desc: "比喻行動迅速，方有收穫。" },
          { term: "走得摩，冇鼻哥。", desc: "比喻行動遲緩，毫無收益。" }
        ]
      },

      // 六、傳意項目介紹：要求（純閱讀，無音頻）
      communicative: {
        topic: "要求",
        items: [
          { phrase: "【建議性要求】（1）可唔可以……呀？", example: "你可唔可以話畀我知點解呀？" },
          { phrase: "【建議性要求】（2）畀我……得唔得？", example: "表演嗰陣，畀我跟埋你去得唔得？" },
          { phrase: "【建議性要求】（3）唔好……", example: "聽日八點開車，唔好遲到。" },
          { phrase: "【建議性要求】（4）……好唔好呀？", example: "我想再睇多一次，好唔好呀？" },
          { phrase: "【暗示性要求】（1）不如你……", example: "不如你都一齊去吖？" },
          { phrase: "【暗示性要求】（2）唔知你想唔想……", example: "唔知你想唔想食日本菜呢？" },
          { phrase: "【暗示性要求】（3）如果你……就好喇", example: "如果你識呢度個老闆就好喇。" }
        ]
      },

      // 七、練習（含選擇題、填字題、音標認讀與口語問答）
      exerciseGroups: [
        {
          title: "（一）請選出適當的粵語注音答案",
          instruction: "註：各詞普通話義為（1）橫蠻無理地發脾氣；（2）柚子；（3）鬈髮；（4）密談；（5）藏起來。",
          type: "choice",
          items: [
            { question: "（發）哴捩", options: ["long¹lei²", "long¹lai²", "long¹léi²", "lêng¹lei²"], answer: "long¹lei²" },
            { question: "碌柚", options: ["lo¹yeo⁴", "lu¹yeo²", "lug¹yeo²", "lug¹yeo⁴"], answer: "lug¹yeo²" },
            { question: "攣毛", options: ["lun¹mo¹", "lün¹mou⁴", "lun¹mou⁴", "lün¹mo¹"], answer: "lün¹mou⁴" },
            { question: "密斟", options: ["med¹zem¹", "med³zem¹", "med⁶zem¹", "med⁴zem¹"], answer: "med⁶zem¹" },
            { question: "匿埋", options: ["léi¹mei⁴", "lei¹mei⁴", "lei¹mai⁴", "léi¹mai⁴"], answer: "lei¹mai⁴" }
          ]
        },
        {
          title: "（二）寫出下列句子中用粵語拼音標出的詞語漢字",
          instruction: "請準確讀出句子，並在框內寫上拼音對應的詞語。",
          type: "fill-word",
          items: [
            { prompt: "（1-1）我姓 Léi⁵，", answer: "李", accept: ["李"] },
            { prompt: "（1-2）係 mug⁶ji² Léi⁵。", answer: "木子李", accept: ["木子李"] },
            { prompt: "（2-1）喺呢度去 Cég³qu⁵，", answer: "赤柱", accept: ["赤柱"] },
            { prompt: "（2-2）搭 dig¹xi² 要幾多錢？", answer: "的士", accept: ["的士"] },
            { prompt: "（3-1）聽日 Sung⁴guong¹ 公司", answer: "崇光", accept: ["崇光"] },
            { prompt: "（3-2）dai⁶gam²ga³。", answer: "大減價", accept: ["大減價", "大减价"] },
            { prompt: "（4-1）對唔住 ngo⁵déi⁶ 呢度", answer: "我哋", accept: ["我哋"] },
            { prompt: "（4-2）冇 xing³ Meg⁶。", answer: "姓麥", accept: ["姓麥", "姓麦"] },
            { prompt: "（5-1）Yem¹ngog⁶wui² 幾點鐘", answer: "音樂會", accept: ["音樂會", "音乐会"] },
            { prompt: "（5-2）hoi¹qi² 呀？", answer: "開始", accept: ["開始", "开始"] }
          ]
        },
        {
          title: "（三）請順序讀出下面幾組音標",
          instruction: "重點辨別長短元音、圓唇韻母 ê- 與入聲韻尾。",
          type: "contrast",
          pairs: [
            "（1）am em ang eng ag eg",
            "（2）ség seg xig sog sug sung seng",
            "（3）é ê êu ên éng êng êg",
            "（4）oi ou gou gon gong tong tog"
          ],
          items: []
        },
        {
          title: "（四）請回答下列問題",
          instruction: "試用粵語口頭回答下列各題。",
          type: "reveal",
          items: [
            { question: "你有冇細蚊仔呀？" },
            { question: "你有細蚊仔未呀？" },
            { question: "你個仔大定係個女大呀？" },
            { question: "大幾多呀？" },
            { question: "個女今年幾多歲呀？" },
            { question: "佢今年讀幾年班呀？" },
            { question: "你個仔讀書勤唔勤力呀？" },
            { question: "你啲仔女讀嗰間學校離屋企近唔近呀？" },
            { question: "佢哋搭乜嘢車返學呀？" },
            { question: "同啲同學仔好唔好呀？" }
          ]
        }
      ],

      // 中編無粵字辨認，留空自動隱藏
      cantoneseChars: [],

      // 八、短文朗讀（預留 16-4.mp3）
      reading: {
        title: "短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "阿新結咗婚三年先至有個女，之後又有咗個仔。而家佢個女已經成十歲，讀四年班。個仔啱啱五歲，出年先至讀一年班，阿新嫂已經同佢到處搵學校，話怕政府派位派得唔合適喎，乜嘢地點遠近啦，交通方唔方便啦，先生教得好唔好啦，仲有同啲同學仔夾唔夾得埋啦，呢啲噉嘅問題都要考慮到。結果阿新嫂同個仔搵咗唔止一間學校，又同佢報埋名，個心先至安樂啲。",
            audio: ""
          }
        ]
      }
    },

    // ==================== 第 17 課：晨運（已完整填寫） ====================
    {
      id: 17,
      part: "中編",
      title: "晨運",
      pinyinTitle: "Sen⁴ wen⁶",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "一於聽日約埋班老友去晨運、行山啦。",
        pinyin: "Yed¹yu¹ ting¹yed⁶ yêg³mai⁴ ban¹ lou⁵yeo⁵ hêu³ sen⁴wen⁶, hang⁴san¹ la¹.",
        mandarin: "那麼明天約我們一幫朋友去晨運、登山。"
      },

      // 一、課文與普通話對譯（預留 17-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "「晨運」呢個詞對香港人嚟講一啲都唔陌生。",
          pinyin: "“Sen⁴wen⁶” ni¹go³ qi⁴ dêu³ Hêng¹gong²yen⁴ lei⁴ gong² yed¹di¹ dou¹ m⁴ meg⁶seng¹.",
          mandarin: "「晨運」這個詞對香港人來說，一點也不陌生。",
          audio: ""
        },
        {
          cantonese: "事關好多人都有噉嘅習慣。",
          pinyin: "Xi⁶guan¹ hou² do¹ yen⁴ dou¹ yeo⁵ gem² gé³ zab⁶guan³.",
          mandarin: "因為很多人都有這個習慣。",
          audio: ""
        },
        {
          cantonese: "凡係晨早流流喺戶外進行嘅一切運動，都可以叫做「晨運」。",
          pinyin: "Fan⁴hei⁶ sen⁴zou²-leo⁴leo⁴ hei² wu⁶ngoi⁶ zên³heng⁴ gé³ yed¹cei³ wen⁶dung⁶, dou¹ ho²yi⁵ giu³zou⁶ “sen⁴wen⁶”.",
          mandarin: "凡是清早在戶外進行的一切運動，都可以叫做「晨運」。",
          audio: ""
        },
        {
          cantonese: "不過，好多時晨運就等於去行山。",
          pinyin: "Bed¹guo³, hou² do¹ xi⁴ sen⁴wen⁶ zeo⁶ deng²yu¹ hêu³ hang⁴san¹.",
          mandarin: "不過，往往晨運就是去登山。",
          audio: ""
        },
        {
          cantonese: "香港天氣宜人，四季如春。",
          pinyin: "Hêng¹gong² tin¹héi³ yi⁴yen⁴, séi³guei³yu⁴cên¹.",
          mandarin: "香港天氣宜人，四季如春。",
          audio: ""
        },
        {
          cantonese: "除咗翻風落雨之外，唔理邊日都可以去行山。",
          pinyin: "Cêu⁴zo² fan¹fung¹-log⁶yu⁵ ji¹ngoi⁶, m⁴ léi⁵ bin¹ yed⁶ dou¹ ho²yi⁵ hêu³ hang⁴san¹.",
          mandarin: "除了颳風下雨之外，不論什麼時候都可以去登山。",
          audio: ""
        },
        {
          cantonese: "香港島嘅山認真冇得彈。",
          pinyin: "Hêng¹gong²dou² gé³ san¹ ying⁶zen¹ mou⁵ deg¹ tan⁴.",
          mandarin: "香港島的山棒極了。",
          audio: ""
        },
        {
          cantonese: "你要行山，想搵條易行兼夾有綠蔭遮頭嘅山路呀，有呃；",
          pinyin: "Néi⁵ yiu³ hang⁴san¹, sêng² wen² tiu⁴ yi⁶ hang⁴ gim¹gab³ yeo⁵ lug⁶yem³ zé¹teo⁴ gé³ san¹lou⁶ a⁴, yeo⁵ ag³;",
          mandarin: "你要登山，又想找一條容易走的、有綠蔭遮陽的山路來走麼，有呀；",
          audio: ""
        },
        {
          cantonese: "你要爬上爬落，喺山林亂石中尋找寧靜嘅一角呀，亦有呃。",
          pinyin: "Néi⁵ yiu³ pa⁴sêng⁵ pa⁴log⁶, hei² san¹lem⁴-lün⁶ség⁶ zung¹ cem⁴zao² ning⁴jing⁶ gé³ yed¹ gog³ a⁴, yig⁶ yeo⁵ ag³.",
          mandarin: "你要上山下山在山林亂石中尋找寧靜的一角麼，也有呀。",
          audio: ""
        },
        {
          cantonese: "又或者你要去郊野公園燒烤、影相留念呀，一樣冇問題。",
          pinyin: "Yeo⁶ wag⁶zé² néi⁵ yiu³ hêu³ gao¹yé⁵ gung¹yun² xiu¹hao¹, ying²sêng² leo⁴nim⁶ a⁴, yed¹yêng⁶ mou⁵ men⁶tei⁴.",
          mandarin: "又或者你要上郊野公園去燒烤、拍照留念麼，也沒問題。",
          audio: ""
        },
        {
          cantonese: "喺香港行山仲有個特點，",
          pinyin: "Hei² Hêng¹gong² hang⁴san¹ zung⁶ yeo⁵ go³ deg⁶dim²,",
          mandarin: "在香港登山還有一個特點，",
          audio: ""
        },
        {
          cantonese: "就係去行水塘。",
          pinyin: "zeo⁶ hei⁶ hêu³ hang⁴ sêu²tong⁴.",
          mandarin: "就是到蓄水庫那邊走走。",
          audio: ""
        },
        {
          cantonese: "喺個水壩上便漫步散心，真係好舒服㗎。",
          pinyin: "Hei² go³ sêu²ba³ sêng⁶bin⁶ man⁶bou⁶ san³sem¹, zen¹ hei⁶ hou² xu¹fug⁶ ga³.",
          mandarin: "在大壩上面漫步散心很愜意。",
          audio: ""
        },
        {
          cantonese: "一於聽日約埋班老友去晨運、行山啦。",
          pinyin: "Yed¹yu¹ ting¹yed⁶ yêg³mai⁴ ban¹ lou⁵yeo⁵ hêu³ sen⁴wen⁶, hang⁴san¹ la¹.",
          mandarin: "那麼明天約我們一幫朋友去晨運、登山。",
          audio: ""
        },
        {
          cantonese: "預埋你個囉噃。",
          pinyin: "Yu⁶mai⁴ néi⁵ go³lo³bo³.",
          mandarin: "你得來呀。",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 17-2.mp3、17-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "一啲都唔", pinyin: "yed¹di¹ dou¹ m⁴", meaning: "一點兒也不", audio: "" },
          { word: "事關", pinyin: "xi⁶guan¹", meaning: "因為", audio: "" },
          { word: "晨早流流", pinyin: "sen⁴zou²-leo⁴leo⁴", meaning: "大清早的", audio: "" },
          { word: "好多時", pinyin: "hou² do¹ xi⁴", meaning: "很多時候", audio: "" },
          { word: "行山", pinyin: "hang⁴san¹", meaning: "登山；步行上山走走", audio: "" },
          { word: "除咗……之外", pinyin: "cêu⁴zo² …… ji¹ngoi⁶", meaning: "除了……之外", audio: "" },
          { word: "唔理", pinyin: "m⁴ léi⁵", meaning: "不管", audio: "" },
          { word: "認真", pinyin: "ying⁶zen¹", meaning: "的確", audio: "" },
          { word: "冇得彈", pinyin: "mou⁵ deg¹ tan⁴", meaning: "棒極了；無可挑剔", audio: "" },
          { word: "攰／癐", pinyin: "gui⁶", meaning: "累；疲倦", audio: "" },
          { word: "遮頭", pinyin: "zé¹teo⁴", meaning: "遮陽", audio: "" },
          { word: "爬上爬落", pinyin: "pa⁴sêng⁵ pa⁴log⁶", meaning: "上山下山（登山）", audio: "" },
          { word: "影相", pinyin: "ying²sêng²", meaning: "拍照", audio: "" },
          { word: "掂", pinyin: "dim⁶", meaning: "沒問題", audio: "" },
          { word: "行水塘", pinyin: "hang⁴ sêu²tong⁴", meaning: "到蓄水庫周圍走走", audio: "" },
          { word: "一於", pinyin: "yed¹yu¹", meaning: "〔連詞〕說定了（表示作出了決定）", audio: "" },
          { word: "班", pinyin: "ban¹", meaning: "〔量詞〕群；夥；幫", audio: "" },
          { word: "老友", pinyin: "lou⁵yeo⁵", meaning: "好朋友", audio: "" },
          { word: "預埋你", pinyin: "yu⁶mai⁴ néi⁵", meaning: "把你算作參加的一分子", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：戶外運動與攝影",
            layout: "grid",
            items: [
              { word: "春夏秋冬", pinyin: "cên¹-ha⁶-ceo¹-dung¹", meaning: "", audio: "" },
              { word: "健美操", pinyin: "gin⁶méi⁵cou¹", meaning: "", audio: "" },
              { word: "野火會", pinyin: "yé⁵fo²wui²", meaning: "", audio: "" },
              { word: "影相機", pinyin: "ying²sêng²géi¹", meaning: "照相機", audio: "" },
              { word: "菲林", pinyin: "fei¹lem²", meaning: "膠捲", audio: "" },
              { word: "緩步跑", pinyin: "wun⁴bou⁶pao²", meaning: "", audio: "" }
            ]
          },
          {
            category: "（二）句子",
            layout: "sentences",
            items: [
              {
                cantonese: "晨運？間中都落樓跑下步噉嘅。",
                pinyin: "Sen⁴wen⁶? Gan³zung¹ dou¹ log⁶leo² pao²ha⁵ bou⁶ gem² gé³.",
                mandarin: "晨練？偶爾也會下樓跑跑步的。",
                audio: ""
              },
              {
                cantonese: "點間中法？",
                pinyin: "Dim² gan³zung¹ fad³?",
                mandarin: "偶爾？這怎麼說？",
                audio: ""
              },
              {
                cantonese: "一般禮拜三朝早啦，就圍住休憩公園慢跑半粒鐘。",
                pinyin: "Yed¹bun¹ lei⁵bai³sam¹ jiu¹zou² la¹, zeo⁶ wei⁴ju⁶ yeo¹hei³ gung¹yun² man⁶pao² bun³ neb¹ zung¹.",
                mandarin: "一般在星期三清早，圍着休憩公園慢跑半小時吧。",
                audio: ""
              },
              {
                cantonese: "不過禮拜日就例牌去行港島徑。",
                pinyin: "Bed¹guo³ lei⁵bai³yed⁶ zeo⁶ lei⁶pai⁴ hêu³ hang⁴ Gong²dou²ging³.",
                mandarin: "不過星期天我們習慣沿着港島徑走走。",
                audio: ""
              },
              {
                cantonese: "一家大細都去，感覺幾好㗎。",
                pinyin: "Yed¹ ga¹ dai⁶sei³ dou¹ hêu³, gem²gog³ géi² hou² ga³.",
                mandarin: "一家大小都去，感覺挺舒服的。",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）「流流」",
          explanation: "粵語詞綴富於感情色彩。「……流流」強調相關時段之早，或某時段內不適宜做某種活動。類似的雙音後綴還有：老友鬼鬼（老朋友）、官仔骨骨（容貌端正、舉止大方）、禮貌周周（招待周到）。",
          pairs: [
            { cantonese: "晨早流流，你去邊度呀？", mandarin: "大清早的，你上哪兒去？" },
            { cantonese: "新年流流，唔好講埋啲衰嘢。", mandarin: "過年不要說那些不吉利的話。" }
          ]
        },
        {
          title: "（二）「唔理……都」",
          explanation: "「唔理」相當於普通話的「不管」，「唔理……都」即「不管……都」。粵語又常用「話之你／佢」表示「唔理」，且可以獨用。",
          pairs: [
            { cantonese: "唔理係邊個都唔畀入。", mandarin: "不管是誰都不能進。" },
            { cantonese: "唔理落唔落雨佢都會嚟。", mandarin: "不管是不是下雨他都會來。" },
            { cantonese: "話之你要使幾多錢，佢都唔會放棄㗎喇。", mandarin: "不管要花多少錢，他都不會放棄。" },
            { cantonese: "你仲唔去佢唔等你㗎喇。——話之佢吖！", mandarin: "你再不去他就不等你了。——管他呢！" }
          ]
        },
        {
          title: "（三）形同義異詞：「認真」",
          explanation: "在粵語中，「認真」可以用於修飾形容詞，表示「的確」、「實在」的意思。",
          pairs: [
            { cantonese: "認真靚 ／ 認真好睇", mandarin: "的確漂亮 ／ 的確好看" },
            { cantonese: "認真抵買 ／ 認真唔錯", mandarin: "實在便宜／划得來 ／ 的確不錯" }
          ]
        },
        {
          title: "（四）「讚」跟「彈」",
          explanation: "「讚」（稱讚）與「彈」（抨擊、批評）在普通話裏不能獨用，而在粵語口語中均可單獨作動詞使用。",
          pairs: [
            { cantonese: "你噉做，冇人讚你㗎。", mandarin: "你這樣做，沒人會誇你。" },
            { cantonese: "唔好亂咁彈人哋啦。", mandarin: "不要亂批評人家嘛。" },
            { cantonese: "佢做嘅嘢真係冇得彈。", mandarin: "他做的（事），沒什麼可挑剔的／沒法挑出毛病。" },
            { cantonese: "大家對呢次活動，有彈有讚。", mandarin: "大家對這次活動，有褒有貶。" }
          ]
        },
        {
          title: "（五）「預」的用法",
          explanation: "「預」在普通話不能獨用；粵語裏「預」有「留（空）」、「計劃之內」、「早已預計」等意思。",
          pairs: [
            { cantonese: "預三個位畀我。", mandarin: "給我留三個位子。" },
            { cantonese: "你哋去旅行唔好唔記得預埋我（嗰份）。", mandarin: "你們去旅行別忘了把我算進去。" },
            { cantonese: "喺報館做嘢就預咗要開夜㗎啦。", mandarin: "在報館工作，對上夜班應該早有心理準備。" }
          ]
        }
      ],

      // 五（一）語音講解：關於 êu 韻母（無配套錄音）
      phonetics: {
        topic: "關於 êu 韻母",
        fullAudio: "",
        chart: [
          { symbol: "普 ü → êu", char: "女", ipa: "nêu⁵" },
          { symbol: "普 ü → êu", char: "旅", ipa: "lêu⁵" },
          { symbol: "普 ü → êu", char: "聚", ipa: "zêu⁶" },
          { symbol: "普 ü → êu", char: "趣", ipa: "cêu³" },
          { symbol: "普 ü → êu", char: "需", ipa: "sêu¹" },
          { symbol: "普 ü → êu", char: "區", ipa: "kêu¹" },
          { symbol: "普 ü → êu", char: "虛", ipa: "hêu¹" },
          { symbol: "普 ui → êu", char: "堆", ipa: "dêu¹" },
          { symbol: "普 ui → êu", char: "退", ipa: "têu³" },
          { symbol: "普 ui → êu", char: "嘴", ipa: "zêu²" },
          { symbol: "普 ui → êu", char: "罪", ipa: "zêu⁶" },
          { symbol: "普 ui → êu", char: "吹", ipa: "cêu¹" },
          { symbol: "普 ui → êu", char: "雖", ipa: "sêu¹" },
          { symbol: "普 ui → êu", char: "睡", ipa: "sêu⁶" },
          { symbol: "普 ui → êu", char: "銳", ipa: "yêu⁶" }
        ],
        chartFootnote: "* êu 韻母主要對應普通話 ü、ui 兩韻；另有部分字來自普通話 ei 韻，如：雷（lêu⁴）、壘—蕾—儡（lêu⁵）、累—類—淚（lêu⁶），須小心認記。",
        note: "êu 這個韻母普通話中沒有。ê 是圓唇音，發音時先發 é 音再收圓唇形；êu 中的 u 實際發近似 ü 的音。連讀「水魚（sêu² yu²）」容易保持 êu 韻圓唇的特點。",
        examples: [
          { label: "(1) 雷", words: [{ word: "雷雨", pinyin: "lêu⁴yu⁵" }, { word: "行雷", pinyin: "hang⁴lêu⁴" }] },
          { label: "(2) 最", words: [{ word: "最瘀", pinyin: "zêu³ yu¹" }, { word: "世界之最", pinyin: "sei³gai³ ji¹ zêu³" }] },
          { label: "(3) 隨", words: [{ word: "隨遇", pinyin: "cêu⁴yu⁶" }, { word: "隨和", pinyin: "cêu⁴wo⁴" }] },
          { label: "(4) 去", words: [{ word: "去如黃鶴", pinyin: "hêu³ yu⁴ wong⁴hog⁶" }, { word: "入去", pinyin: "yeb⁶hêu³" }] },
          { label: "(5) 舉", words: [{ word: "舉隅", pinyin: "gêu²yu⁴" }, { word: "舉辦", pinyin: "gêu²ban⁶" }] }
        ],
        contrasts: [
          {
            title: "特別注意：下列四組字在粵語裏是同音字",
            pairs: [
              "罪 — 聚 — 序：罪行 zêu⁶heng⁶ — 聚會 zêu⁶wui⁶ — 序幕 zêu⁶mog⁶",
              "吹 — 催 — 趨：吹漲 cêu¹zêng³ — 催促 cêu¹cug¹ — 趨勢 cêu¹sei³",
              "隨 — 徐：隨便 cêu⁴bin² — 徐先生 Cêu⁴ xin¹sang¹",
              "雖 — 需：雖然 sêu¹yin⁴ — 需要 sêu¹yiu³"
            ]
          }
        ],
        drills: null
      },

      // 五（二）語法講解：關聯詞語（以卡片組呈現，不使用表格）
      grammar: [
        {
          title: "關聯詞語（八大類別）",
          explanation: "關聯詞語用來連接複句中的各個分句，顯示分句間的結構關係：",
          cards: [
            {
              term: "並列",
              mandarin: "亦 ／ 都",
              example: "我冇今日嘅報紙，亦冇琴日嘅報紙。\n你哋去睇電視，我哋都去噃。"
            },
            {
              term: "承接",
              mandarin: "……先，然後……",
              example: "行落去灣仔道先，然後轉左。"
            },
            {
              term: "遞進",
              mandarin: "越……，越……",
              example: "天氣越嚟越熱。"
            },
            {
              term: "選擇",
              mandarin: "或者……或者 ／ 一係……一係",
              example: "我或者今日，或者聽日嚟搵你。\n一係今日，一係聽日你要嚟搵我。"
            },
            {
              term: "轉折",
              mandarin: "但係",
              example: "我哋本來想去行山，但係天落雨。"
            },
            {
              term: "因果",
              mandarin: "因為……所以 ／ 事關……至……",
              example: "因為天落雨，所以我哋唔出街。\n事關天落雨，我哋至唔出街。"
            },
            {
              term: "假設",
              mandarin: "就算……，照樣……",
              example: "就算天落雨，我哋照樣出街。"
            },
            {
              term: "條件",
              mandarin: "唔理……，都……",
              example: "唔理邊日去，我哋都贊成。"
            }
          ]
        }
      ],

      // 五（三）粵語趣談（「點……法」以卡片呈現，無表格）
      cultureNote: {
        title: "「點……法」的特殊用法",
        content: "「法」一般用於「點……法」的追問句中，中間填補的成分可以是動詞、形容詞或副詞，表示希望得到前述內容的進一步說明：",
        cards: [
          {
            term: "點去法？（動詞：去）",
            mandarin: "怎麼去？",
            desc: "前句：執齊行李就去嘞。（收拾好行李就走吧。）",
            example: "答：坐機場快線啦。（乘機場快線吧。）"
          },
          {
            term: "點生食法？（動詞：生食）",
            mandarin: "怎麼生吃？",
            desc: "前句：呢啲嘢可以生食。（這些東西可以生吃。）",
            example: "答：加啲檸檬汁就食得。（擱點兒檸檬汁就可以吃。）"
          },
          {
            term: "點肥法？（形容詞：肥）",
            mandarin: "有多胖？",
            desc: "前句：佢真係好肥。（他真的很胖。）",
            example: "答：身高一米五，重一百一十公斤。"
          },
          {
            term: "點薄法？（形容詞：薄）",
            mandarin: "有多薄？",
            desc: "前句：啲肉切薄啲。（肉切薄一點兒。）",
            example: "答：嗱，我切畀你睇。（瞧，我切給你看。）"
          },
          {
            term: "點間中法？（副詞：間中）",
            mandarin: "偶爾？什麼意思？",
            desc: "前句：佢間中嚟睇下我。（他偶爾來看看我。）",
            example: "答：一個月兩三次度啦。（一個月就兩三回。）"
          },
          {
            term: "點急法？（副詞：急）",
            mandarin: "有多急？",
            desc: "前句：佢急住要嗰筆錢。（他急着要那筆錢。）",
            example: "答：聽日就想攞到手。（想明天就拿到手。）"
          }
        ]
      },

      // 六、傳意項目介紹：謝意（純閱讀，無音頻）
      communicative: {
        topic: "謝意",
        items: [
          { phrase: "【一般的感謝】（1）多謝／唔該", example: "多謝大家嚟捧場。" },
          { phrase: "【一般的感謝】（2）多謝晒／唔該晒", example: "你同我準備好晒啲文件，唔該晒喎。" },
          { phrase: "【一般的感謝】（3）有心", example: "你咁遠都嚟，真係有心嘞。" },
          { phrase: "【一般的感謝】（4）麻煩晒", example: "今次麻煩晒你嘞。" },
          { phrase: "【一般的感謝】（5）打攪晒", example: "我哋都坐咗好耐嘞，要走嘞。打攪晒！" },
          { phrase: "【較深的感謝】（1）真係多謝晒／唔該晒", example: "你哋個個送咁多嘢嚟，真係多謝晒！" },
          {
            phrase: "【較深的感謝】（2）多得你",
            example: "上次都係多得你幫我，唔係都唔知點收科。（註：若在「多得你」後加「唔少」，則並非感謝語，而是埋怨別人給自己添麻煩。）"
          }
        ]
      },

      // 七、練習（含選擇題、填字題、香港地標認讀與口語問答）
      exerciseGroups: [
        {
          title: "（一）請選出適當的粵語注音答案",
          instruction: "點擊你認為正確的粵語拼音選項。",
          type: "choice",
          items: [
            { question: "今晚", options: ["gam¹man⁵", "gem¹man⁵", "gam¹men⁵", "gem¹men⁵"], answer: "gem¹man⁵" },
            { question: "打錯", options: ["da²co³", "daa²co³", "da²cuo³", "da²cou³"], answer: "da²co³" },
            { question: "幾點", options: ["géi² dim³", "géi² dim²", "géi² din²", "gei² din²"], answer: "géi² dim²" },
            { question: "自己", options: ["ji¹géi²", "ji³géi²", "ji⁴géi²", "ji⁶géi²"], answer: "ji⁶géi²" },
            { question: "坐車", options: ["zo⁶ cé¹", "co⁵ cé¹", "cho³ cé¹", "cho⁵ cé¹"], answer: "co⁵ cé¹" }
          ]
        },
        {
          title: "（二）寫出下列句子中用粵語拼音標出的詞語漢字",
          instruction: "請準確讀出句子，並在框內寫上拼音對應的詞語。",
          type: "fill-word",
          items: [
            { prompt: "（1）琴日下晝 log⁶ dai⁶ yu⁵。", answer: "落大雨", accept: ["落大雨"] },
            { prompt: "（2）你想去邊度，wa⁶ béi² ngo⁵ ji¹。", answer: "話畀我知", accept: ["話畀我知", "话畀我知", "話俾我知"] },
            { prompt: "（3）我要睇下 bun² géi³xi⁶bou² 先。", answer: "本記事簿", accept: ["本記事簿", "本记事簿"] },
            { prompt: "（4-1）等佢 fan¹lei⁴，", answer: "返嚟", accept: ["返嚟"] },
            { prompt: "（4-2）我叫佢嚟 wen² 你。", answer: "搵", accept: ["搵"] },
            { prompt: "（5）M⁴goi¹ zé³mé²。", answer: "唔該借歪", accept: ["唔該借歪", "唔该借歪"] }
          ]
        },
        {
          title: "（三）請認讀下列粵語拼音，學習這些香港地標名稱",
          type: "contrast",
          pairs: [],
          items: [
            { char: "合和中心", pinyin: "Heb⁶wo⁴ Zung¹sem¹", words: [] },
            { char: "中環廣場", pinyin: "Zung¹wan⁴ Guong²cêng⁴", words: [] },
            { char: "裁判法院", pinyin: "Coi⁴pun³ Fad³yun²", words: [] },
            { char: "維多利亞公園", pinyin: "Wei⁴do¹léi⁶a³ Gung¹yun²", words: [] }
          ]
        },
        {
          title: "（四）請回答下列問題",
          instruction: "試用粵語口頭回答下列各題。",
          type: "reveal",
          items: [
            { question: "你知唔知道「晨運」係乜嘢意思？" },
            { question: "你有冇晨運嘅習慣？" },
            { question: "你鍾唔鍾意去行山？" },
            { question: "香港嘅天氣適唔適合行山？" },
            { question: "你去過邊個郊野公園？" },
            { question: "你鍾唔鍾意去燒烤？" },
            { question: "你行過水塘未？" },
            { question: "你個影相機係乜嘢牌子㗎？" },
            { question: "你鍾唔鍾意影相？" },
            { question: "你鍾意用邊隻菲林？" }
          ]
        }
      ],

      // 中編無粵字辨認，留空自動隱藏
      cantoneseChars: [],

      // 八、短文朗讀（預留 17-4.mp3）
      reading: {
        title: "短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "香港人好鍾意晨運，尤其係禮拜日，大大細細，全家出動去行山。事關晨運好多時就等於去行山。香港島山唔少，天氣一年四季都咁好。除咗翻風落雨之外，唔理邊日都可以去行山。山呢，點行都得，你唔想行咁攰（gui⁶），少少地行個零鐘頭又得，你想練下腳骨力，行佢幾個鐘頭，爬上爬落又得。約埋成班人去郊野公園燒烤作樂，影相留念都幾好玩㗎。你唔信就試下啦。安排好行程，包你滿意而歸。",
            audio: ""
          }
        ]
      }
    },

    // ==================== 第 18 課：搵工跳槽（已完整填寫） ====================
    {
      id: 18,
      part: "中編",
      title: "搵工跳槽",
      pinyinTitle: "Wen² gung¹ tiu³ cou⁴",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "報紙嘅「求職廣場」日日都有好多請人嘅廣告。",
        pinyin: "Bou³ji² gé³ “keo⁴jig¹ guong²cêng⁴” yed⁶yed⁶ dou¹ yeo⁵ hou² do¹ céng²yen⁴ gé³ guong²gou³.",
        mandarin: "報紙上的「求職廣場」天天都有很多請人的廣告。"
      },

      // 一、課文與普通話對譯（預留 18-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "喺香港要搵工睇嚟好容易，報紙嘅「求職廣場」日日都有好多請人嘅廣告。",
          pinyin: "Hei² Hêng¹gong² yiu³ wen²gung¹ tei² lei⁴ hou² yung⁴yi⁶, bou³ji² gé³ “keo⁴jig¹ guong²cêng⁴” yed⁶yed⁶ dou¹ yeo⁵ hou² do¹ céng²yen⁴ gé³ guong²gou³.",
          mandarin: "在香港要找工作看來很容易，報紙上的「求職廣場」天天都有很多廣告。",
          audio: ""
        },
        {
          cantonese: "公司擴大業務啦，人員流動啦，好多時都會有空缺。",
          pinyin: "Gung¹xi¹ kuog³dai⁶ yib⁶mou⁶ la¹, yen⁴yun⁴ leo⁴dung⁶ la¹, hou² do¹ xi⁴ dou¹ wui⁵ yeo⁵ hung¹küd³.",
          mandarin: "公司擴大業務啦，人員流動啦，常常都會有空缺。",
          audio: ""
        },
        {
          cantonese: "我都想轉工，你哋公司請唔請人呀？",
          pinyin: "Ngo⁵ dou¹ sêng² jun³gung¹, néi⁵déi⁶ gung¹xi¹ céng² m⁴ céng² yen⁴ a³?",
          mandarin: "我也想換個工作，你們公司請人嗎？",
          audio: ""
        },
        {
          cantonese: "你想入我哋呢行呀？其實，你咁有經驗，大把公司爭住要，早就應該跳槽啦。",
          pinyin: "Néi⁵ sêng² yeb⁶ ngo⁵déi⁶ ni¹ hong⁴ a⁴? Kéi⁴sed⁶, néi⁵ gem³ yeo⁵ ging¹yim⁶, dai⁶ba² gung¹xi¹ zang¹ju⁶ yiu³, zou² zeo⁶ ying¹goi¹ tiu³cou⁴ la¹.",
          mandarin: "你想入我們這一行啊？其實，你那麼有經驗，找工作根本不用愁，早就應該換個新的工作。",
          audio: ""
        },
        {
          cantonese: "至弊我學歷唔及得人呢。",
          pinyin: "Ji³bei⁶ ngo⁵ hog⁶lig⁶ m⁴ keb⁶ deg¹ yen⁴ né¹.",
          mandarin: "可是我的學歷不如人哪。",
          audio: ""
        },
        {
          cantonese: "你都讀咗個遙距學位啦。況且，好多公司請人都好睇重經驗同實際能力㗎。",
          pinyin: "Néi⁵ dou¹ dug⁶zo² go³ yiu⁴kêu⁵ hog⁶wei² la¹. Fong³cé², hou² do¹ gung¹xi¹ céng²yen⁴ dou¹ hou² tei²cung⁵ ging¹yim⁶ tung⁴ sed⁶zei³ neng⁴lig⁶ ga³.",
          mandarin: "你不是拿了個遙距學位嗎？況且，很多公司請人都很看重經驗和實際能力。",
          audio: ""
        },
        {
          cantonese: "而家好多公司都發展內地市場，佢哋都要請駐內地嘅人員。",
          pinyin: "Yi⁴ga¹ hou² do¹ gung¹xi¹ dou¹ fad³jin² noi⁶déi⁶ xi⁵cêng⁴, kêu⁵déi⁶ dou¹ yiu³ céng² ju³ noi⁶déi⁶ gé³ yen⁴yun⁴.",
          mandarin: "現在很多公司都發展內地市場，他們都要請駐內地的人員。",
          audio: ""
        },
        {
          cantonese: "如果有行政管理才能，又有內地經商經驗，又識普通話，……呢啲人才就好搶手。",
          pinyin: "Yu⁴guo² yeo⁵ heng⁴jing³ gun²léi⁵ coi⁴neng⁴, yeo⁶ yeo⁵ noi⁶déi⁶ ging¹sêng¹ ging¹yim⁶, yeo⁶ xig¹ pou²tung¹wa², …… ni¹di¹ yen⁴coi⁴ zeo⁶ hou² cêng²seo².",
          mandarin: "如果有行政管理才能，又有內地經商經驗，又會說普通話，……這些人才就很吃香。",
          audio: ""
        },
        {
          cantonese: "要長期離開屋企，好多人都唔願做。",
          pinyin: "Yiu³ cêng⁴kéi⁴ lei⁴hoi¹ ug¹kéi², hou² do¹ yen⁴ dou¹ m⁴ yun⁶ zou⁶.",
          mandarin: "要長期離開家庭，很多人都不願意。",
          audio: ""
        },
        {
          cantonese: "所以呢啲職位，通常薪酬都高好多。",
          pinyin: "So²yi⁵ ni¹di¹ jig¹wei⁶, tung¹sêng⁴ sen¹ceo⁴ dou¹ gou¹ hou² do¹.",
          mandarin: "所以這些職位，工資一般都相當高。",
          audio: ""
        },
        {
          cantonese: "好多營業代表或者中國部主管之類嘅職位，條件都好吸引。",
          pinyin: "Hou² do¹ ying⁴yib⁶ doi⁶biu² wag⁶zé² Zung¹guog³bou⁶ ju²gun² ji¹lêu⁶ gé³ jig¹wei⁶, tiu⁴gin² dou¹ hou² keb¹yen⁵.",
          mandarin: "很多營業代表或者中國部主管這一類職位，待遇都很好。",
          audio: ""
        },
        {
          cantonese: "有額外嘅薪金津貼，假期又會多啲，公司又包食住同香港、內地來回交通費，仲有其他好多福利，都唔錯㗎。",
          pinyin: "Yeo⁵ ngag⁶ngoi⁶ gé³ sen¹gem¹ zên¹tib³, ga³kéi⁴ yeo⁶ wui⁵ do¹ di¹, gung¹xi¹ yeo⁶ bao¹ xig⁶ju⁶ tung⁴ Hêng¹gong², noi⁶déi⁶ loi⁴wui⁴ gao¹tung¹fei³, zung⁶ yeo⁵ kéi⁴ta¹ hou² do¹ fug¹léi⁶, dou¹ m⁴ co³ ga³.",
          mandarin: "有額外的工資津貼，假期又比別人多，吃住跟香港、內地來回交通費也是由公司包了，還有其他很多福利挺不錯的。",
          audio: ""
        },
        {
          cantonese: "講到我都心郁郁添。",
          pinyin: "Gong²dou³ ngo⁵ dou¹ sem¹yug¹yug¹ tim¹.",
          mandarin: "看你說的我心都怪癢癢的。",
          audio: ""
        },
        {
          cantonese: "你又未結婚，無顧慮，啲老闆都特別鍾意啲啦，你諗下係唔係嘞？",
          pinyin: "Néi⁵ yeo⁶ méi⁶ gid³fen¹, mou⁴ gu³lêu⁶, di¹ lou⁵ban² dou¹ deg⁶bid⁶ zung¹yi³ di¹ la¹, néi⁵ nem²ha⁵ hei⁶ m⁴ hei⁶ lag³?",
          mandarin: "你又還沒結婚，沒顧慮，做老闆的都特別愛用這種人，你說對不對？",
          audio: ""
        },
        {
          cantonese: "又係噃。好，一於返去寫求職信先。",
          pinyin: "Yeo⁶ hei⁶ bo³. Hou², yed¹yu¹ fan¹hêu³ sé² keo⁴jig¹sên³ xin¹.",
          mandarin: "有道理，好，我這就回去寫求職信。",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 18-2.mp3、18-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "搵工", pinyin: "wen²gung¹", meaning: "找工作；求職", audio: "" },
          { word: "轉工", pinyin: "jun³gung¹", meaning: "轉換新的工作", audio: "" },
          { word: "跳槽", pinyin: "tiu³cou⁴", meaning: "轉行", audio: "" },
          { word: "至弊", pinyin: "ji³bei⁶", meaning: "最糟／最吃虧／最麻煩", audio: "" },
          { word: "唔及得人", pinyin: "m⁴ keb⁶ deg¹ yen⁴", meaning: "比不上別人", audio: "" },
          { word: "睇重", pinyin: "tei²cung⁵", meaning: "看重", audio: "" },
          { word: "唔願", pinyin: "m⁴ yun⁶", meaning: "不願意", audio: "" },
          { word: "薪酬", pinyin: "sen¹ceo⁴", meaning: "工資待遇", audio: "" },
          { word: "心郁郁", pinyin: "sem¹yug¹yug¹", meaning: "動心", audio: "" },
          { word: "又係噃", pinyin: "yeo⁶ hei⁶ bo³", meaning: "倒也是", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：求職與福利",
            layout: "grid",
            items: [
              { word: "申請表", pinyin: "sen¹qing²biu²", meaning: "", audio: "" },
              { word: "個人履歷", pinyin: "go³yen⁴ léi⁵lig⁶", meaning: "", audio: "" },
              { word: "資歷", pinyin: "ji¹lig⁶", meaning: "", audio: "" },
              { word: "見工", pinyin: "gin³gung¹", meaning: "面試", audio: "" },
              { word: "合約僱員", pinyin: "heb⁶yêg³ gu³yun⁴", meaning: "", audio: "" },
              { word: "挖角", pinyin: "wad³gog³", meaning: "想辦法使對方的僱員到自己手下工作", audio: "" },
              { word: "職業介紹", pinyin: "jig¹yib⁶ gai³xiu⁶", meaning: "", audio: "" },
              { word: "公積金", pinyin: "gung¹jig¹gem¹", meaning: "", audio: "" },
              { word: "房屋津貼", pinyin: "fong⁴ug¹ zên¹tib³", meaning: "", audio: "" },
              { word: "醫療保險", pinyin: "yi¹liu⁴ bou²him²", meaning: "", audio: "" }
            ]
          },
          {
            category: "（二）句子",
            layout: "sentences",
            items: [
              {
                cantonese: "潮流興跳槽。",
                pinyin: "Qiu⁴leo⁴ hing¹ tiu³cou⁴.",
                mandarin: "潮流興跳槽。",
                audio: ""
              },
              {
                cantonese: "不過諗清楚自己嘅條件同興趣先。",
                pinyin: "Bed¹guo³ nem⁵ qing¹co² ji⁶géi² gé³ tiu⁴gin² tung⁴ hing³cêu³ xin¹.",
                mandarin: "不過先要考慮清楚自己的條件和興趣。",
                audio: ""
              },
              {
                cantonese: "唔好以為東家唔打打西家，實掂。",
                pinyin: "M⁴ hou² yi⁵wei⁴ dung¹ga¹ m⁴ da² da² sei¹ga¹, sed⁶ dim⁶.",
                mandarin: "別以為東家不打打西家，準行。",
                audio: ""
              },
              {
                cantonese: "況且，跳嚟跳去，自己冇晒積累。",
                pinyin: "Fong³cé², tiu³lei⁴ tiu³hêu³, ji⁶géi² mou⁵sai³ jig¹lêu⁶.",
                mandarin: "何況工作換來換去，自己就沒有什麼積累。",
                audio: ""
              },
              {
                cantonese: "冇積累即係冇實力，冇優勢。",
                pinyin: "Mou⁵ jig¹lêu⁶ jig¹hei⁶ mou⁵ sed⁶lig⁶, mou⁵ yeo¹sei³.",
                mandarin: "沒積累就等於沒實力，沒優勢。",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）疑問助詞「呀」的異調異義",
          explanation: "「呀」作為疑問助詞有兩個聲調：第三聲（a³）純粹表示詢問；第四聲（a⁴）還具推測及驚奇的意念，並期待確認的答案。",
          pairs: [
            { cantonese: "你想唔想去呀（第三聲）？", mandarin: "你想不想去呀？" },
            { cantonese: "你唔想去呀（第四聲）？", mandarin: "你不想去嗎？" },
            { cantonese: "你去邊度呀（第三聲）？", mandarin: "你去哪兒？" },
            { cantonese: "你去灣仔呀（第四聲）？", mandarin: "你去灣仔呀？" }
          ]
        },
        {
          title: "（二）「跳槽」",
          explanation: "意思是「轉換到新的公司／機構工作」，常跟「搵工」一起用。「槽」原意為盛載飼料的長條容器，借用「到別的槽找吃的」比喻「到新的環境謀生」。",
          pairs: [
            { cantonese: "你早就應該搵工跳槽。", mandarin: "你早就應該換個工作。" },
            { cantonese: "佢上個月已經跳槽去咗第二個電視台。", mandarin: "她上個月已經轉到另一個電視台工作。" }
          ]
        },
        {
          title: "（三）「至……」",
          explanation: "相當於「最……」。粵語也用「最……」，但「至……」較接近傳統粵語。",
          pairs: [
            { cantonese: "至弊我學歷唔及得人呢。", mandarin: "最糟的是我的學歷比不上人家。" },
            { cantonese: "咁多人之中，至／最肥嗰個係佢。", mandarin: "這麼多人之中，最胖的就是他。" }
          ]
        },
        {
          title: "（四）名詞＋重疊襯字：「心郁郁」",
          explanation: "粵語「名詞＋重疊襯字」格式中，重疊襯字多是動詞或形容詞，起說明狀態的作用，多用於人體各部。",
          cards: [
            { term: "心郁郁", mandarin: "動心" },
            { term: "眼金金", mandarin: "目不轉睛地盯着" },
            { term: "口多多", mandarin: "多嘴多舌" },
            { term: "頭耷耷", mandarin: "耷拉着腦袋" },
            { term: "面紅紅", mandarin: "紅着臉" }
          ]
        },
        {
          title: "（五）「又係噃」",
          explanation: "表示領悟某一種想法比自己原來的想法更合理，相當於普通話的「說來倒是」。",
          pairs: [
            { cantonese: "你噉講，佢實唔鍾意啦，你諗下係唔係嘞。——又係噃。", mandarin: "你這樣說，他當然不高興了，你想這對不對。——倒也是。" },
            { cantonese: "你點解唔星期三去唧？——又係噃。", mandarin: "你為什麼不星期三去？——說的倒是。" }
          ]
        }
      ],

      // 五（一）語音講解：關於 êng 韻母（無配套錄音）
      phonetics: {
        topic: "關於 êng 韻母",
        fullAudio: "",
        chart: [
          { symbol: "普 iang → êng", char: "娘", ipa: "nêng⁴" },
          { symbol: "普 iang → êng", char: "良", ipa: "lêng⁴" },
          { symbol: "普 iang → êng", char: "將", ipa: "zêng¹" },
          { symbol: "普 iang → êng", char: "搶", ipa: "cêng²" },
          { symbol: "普 iang → êng", char: "強", ipa: "kêng⁴" },
          { symbol: "普 iang → êng", char: "相", ipa: "sêng¹" },
          { symbol: "普 iang → êng", char: "香", ipa: "hêng¹" },
          { symbol: "普 iang → êng", char: "樣", ipa: "yêng⁶" },
          { symbol: "普 ang → êng", char: "張", ipa: "zêng¹" },
          { symbol: "普 ang → êng", char: "昌", ipa: "cêng¹" },
          { symbol: "普 ang → êng", char: "長", ipa: "cêng⁴" },
          { symbol: "普 ang → êng", char: "商", ipa: "sêng¹" },
          { symbol: "普 ang → êng", char: "常", ipa: "sêng⁴" },
          { symbol: "普 ang → êng", char: "讓", ipa: "yêng⁶" }
        ],
        chartFootnote: "* 粵語 êng 韻母字主要對應普通話 iang、ang 兩韻；個別字在普通話為 uang 韻（如：窗 cêng¹、雙 sêng¹），須小心認記。",
        note: "êng 韻母在普通話裏沒有。發音時先拿準 ê 音，例如要說「香 hêng¹」，可先發「靴 hê¹」音再過渡到後鼻韻尾 -ng，這樣較容易讀準。",
        examples: [
          { label: "(1) 量", words: [{ word: "份量", pinyin: "fen⁶lêng⁶" }, { word: "數量", pinyin: "sou³lêng⁶" }] },
          { label: "(2) 張", words: [{ word: "一張", pinyin: "yed¹ zêng¹" }, { word: "開張", pinyin: "hoi¹zêng¹" }] },
          { label: "(3) 常", words: [{ word: "常用", pinyin: "sêng⁴yung⁶" }, { word: "常見", pinyin: "sêng⁴gin³" }] },
          { label: "(4) 香", words: [{ word: "香港", pinyin: "Hêng¹gong²" }, { word: "檀香", pinyin: "tan⁴hêng¹" }] },
          { label: "(5) 樣", words: [{ word: "樣貌", pinyin: "yêng⁶mao⁶" }, { word: "一樣", pinyin: "yed¹yêng⁶" }] }
        ],
        contrasts: [
          {
            title: "特別注意：下列五組字在粵語裏是同音字",
            pairs: [
              "將 — 張：將來 zêng¹loi⁴ — 張開 zêng¹hoi¹",
              "匠 — 象 — 丈：石匠 ség⁶zêng⁶ — 大象 dai⁶zêng⁶ — 一丈 yed¹ zêng⁶",
              "長 — 牆 — 詳：長短 cêng⁴dün² — 牆紙 cêng⁴ji² — 詳細 cêng⁴sei³",
              "商 — 相：商量 sêng¹lêng⁴ — 相信 sêng¹sên³",
              "讓 — 樣：禮讓 lei⁵yêng⁶ — 樣本 yêng⁶bun²"
            ]
          }
        ],
        drills: {
          lessonWords: [],
          extra: [
            {
              text: "我哋呢班人，有姓張，姓楊，姓梁，姓蔣，冇姓常，姓向，姓香，姓姜。",
              pinyin: "Ngo⁵déi⁶ ni¹ ban¹ yen⁴, yeo⁵ xing³ Zêng¹, xing³ Yêng⁴, xing³ Lêng⁴, xing³ Zêng², mou⁵ xing³ Sêng⁴, xing³ Hêng³, xing³ Hêng¹, xing³ Gêng¹."
            },
            {
              text: "姜導演講，電影《長江》得咗兩項金像獎。",
              pinyin: "Gêng¹ dou⁶yin² gong², din⁶ying² “Cêng⁴Gong¹” deg¹zo² lêng⁵ hong⁶ Gem¹zêng⁶zêng²."
            }
          ]
        }
      },

      // 五（二）語法講解：表示強調的格式
      grammar: [
        {
          title: "表示強調的格式",
          explanation: "粵語中的強調格式往往把命題置於句子的前部，而把強調詞置於後部，以加強語勢：",
          subBlocks: [
            {
              subtitle: "1. 「（乜）……都係假」",
              pairs: [
                { cantonese: "佢唔應承（ying¹xing⁴：答應）就乜都係假。", mandarin: "他不答應，別的都免談。" },
                { cantonese: "我攰（gui⁶）到死，去邊度都係假。", mandarin: "我累得夠嗆，哪兒都不想去。" }
              ]
            },
            {
              subtitle: "2. 「……都似」",
              pairs: [
                { cantonese: "而家都七點三個字嘞，我睇佢唔嚟都似。", mandarin: "現在已經七點十五分了，我看他沒準不來了。" },
                { cantonese: "幾日都唔見佢，我睇佢病咗都似。", mandarin: "幾天沒看見他，我看他準是病了。" }
              ]
            },
            {
              subtitle: "3. 「……都話唔定」",
              pairs: [
                { cantonese: "個天變晒，一陣間落雨都話唔定。", mandarin: "變天了，待會說不好會下雨。" },
                { cantonese: "我聽日先至返嚟都話唔定。", mandarin: "沒準兒我明天才回來。" }
              ]
            }
          ]
        }
      ],

      // 五（三）粵語趣談（搵工跳槽習語以卡片呈現，無表格）
      cultureNote: {
        title: "搵工跳槽的習語",
        content: "香港是個自由的商業城市，有關搵工跳槽的習語特別多：",
        cards: [
          {
            term: "出糧",
            mandarin: "發工資",
            example: "你哋邊日出糧㗎？（你們哪天發工資？）"
          },
          {
            term: "劈炮",
            mandarin: "憤而辭職",
            example: "估唔到佢真係劈炮喎。（想不到他竟然甩手不幹。）"
          },
          {
            term: "人工",
            mandarin: "工資",
            example: "一個月得萬鬆啲人工咋。（一個月工資才萬把塊錢。）"
          },
          {
            term: "出嚟撈",
            mandarin: "幹活兒糊口",
            example: "出嚟撈話咁易咩。（在外工作，可不簡單。）"
          },
          {
            term: "打份牛工",
            mandarin: "形容十分勞累的工作",
            example: "讀書少，打份牛工啫。（學歷低，只能幹粗重／繁雜的活兒。）"
          },
          {
            term: "騎牛搵馬",
            mandarin: "暫且安於現狀，伺機轉換工作",
            example: "做住呢份工先，騎牛搵馬吖嘛。（先幹上再說，有機會就跳槽。）"
          },
          {
            term: "做到踢晒腳",
            mandarin: "（工作）忙得團團轉",
            example: "一個人打理咁多嘢，做到踢晒腳。（一個人料理那麼些事，忙得團團轉。）"
          },
          {
            term: "做到索晒氣",
            mandarin: "（工作）忙得喘不過氣來",
            example: "一做做咗十個鐘，做到索晒氣。（一幹幹了十個小時，忙得喘不過氣來。）"
          },
          {
            term: "炒老闆魷魚",
            mandarin: "自動辭職（自謔說法）",
            example: "係老闆炒你魷魚，定係你炒老闆魷魚呀？（是老闆解僱你，還是你自動辭職啊？）"
          }
        ]
      },

      // 六、傳意項目介紹：同意（純閱讀，無音頻）
      communicative: {
        topic: "同意",
        items: [
          { phrase: "【充分同意】（1）好／好呃", example: "畀我睇下。——好呃。" },
          { phrase: "【充分同意】（2）係／係呀", example: "呢齣戲真係好睇。——係呀。" },
          { phrase: "【充分同意】（3）得", example: "你聽日準時七點到。——得。" },
          { phrase: "【充分同意】（4）我都係噉話", example: "搵佢去實輸啦。——我都係噉話嘞。" },
          { phrase: "【勉強同意】（1）又好", example: "我哋去，你留喺度吖。——又好。" },
          { phrase: "【勉強同意】（2）噉又係", example: "你唔去又見唔到佢啫。——噉又係。" },
          { phrase: "【不同意】我就話唔係嘞", example: "佢話今日實落雨，我就話唔係嘞。" }
        ]
      },

      // 七、練習（含選擇題、填字題、音標認讀與口語問答）
      exerciseGroups: [
        {
          title: "（一）請選出適當的粵語注音答案",
          instruction: "註：各詞普通話義為（1）零碎；（2）小巧玲瓏；（3）露餡兒；（4）電話線交搭在一起／神經病；（5）尺寸。",
          type: "choice",
          items: [
            { question: "濕碎", options: ["seb¹sêu³", "sab¹sêu⁵", "seb¹sêu⁵", "sab¹sêu³"], answer: "seb¹sêu³" },
            { question: "的骰", options: ["did¹sid¹", "dig¹xig¹", "ded¹sed¹", "di¹sei¹"], answer: "dig¹xig¹" },
            { question: "穿煲", options: ["cu¹bou¹", "cyu¹bou¹", "qun¹bou¹", "cun¹bou¹"], answer: "qun¹bou¹" },
            { question: "黐線", options: ["qi¹xin³", "ci¹xin³", "chi¹xin³", "chyi¹xin³"], answer: "qi¹xin³" },
            { question: "晒士", options: ["sei¹xi¹", "sai¹xi²", "sei¹xi²", "sai¹xi¹"], answer: "sai¹xi²" }
          ]
        },
        {
          title: "（二）寫出下列句子中用粵語拼音標出的詞語漢字",
          instruction: "請準確讀出句子，並在框內寫上拼音對應的詞語。",
          type: "fill-word",
          items: [
            { prompt: "（1-1）呢架 wén¹zei²", answer: "軓仔", accept: ["軓仔", "van仔", "van 仔", "小巴"] },
            { prompt: "（1-2）係去 Tung⁴lo⁴wan¹ 嘅。", answer: "銅鑼灣", accept: ["銅鑼灣", "铜锣湾"] },
            { prompt: "（2）呢個天時 wa⁶ bin³ zeo⁶ bin³。", answer: "話變就變", accept: ["話變就變", "话变就变"] },
            { prompt: "（3）佢 ngam¹ngam¹ hang⁴hoi¹ 咗。", answer: "啱啱行開", accept: ["啱啱行開", "啱啱行开"] },
            { prompt: "（4）Deng² yed¹zen⁶ 你再打嚟啦。", answer: "等一陣", accept: ["等一陣", "等一阵"] }
          ]
        },
        {
          title: "（三）請順序讀出下面的音標",
          instruction: "綜合練讀聲母、韻母與入聲韻尾的連貫轉換。",
          type: "contrast",
          pairs: [
            "da dai dei tei ten tem zem zeb keb heb",
            "leb lib lid yid yin yiu yi qi xi séng",
            "sing song sung gung gug kug pug pud pui pun",
            "wu wa wan can cao ceo qiu coi o",
            "u yu xu xun xud xin xid sên sêd zên",
            "zêg zêng"
          ],
          items: []
        },
        {
          title: "（四）請回答下列問題",
          instruction: "試用粵語口頭回答下列各題。",
          type: "reveal",
          items: [
            { question: "如果想搵工，你會點樣做？" },
            { question: "喺香港搵工係唔係好容易？" },
            { question: "你試過搵工未？你有乜經驗？" },
            { question: "喺香港搵工，你覺得學歷緊要定係經驗緊要？" },
            { question: "你認為自己邊樣好啲？" },
            { question: "長駐內地嘅工作，有冇吸引人嘅地方？" },
            { question: "點解唔係咁多人肯做？" },
            { question: "你而家份工有乜嘢福利？" },
            { question: "你最希望有乜嘢福利？" },
            { question: "申請一份工有乜嘢手續？" }
          ]
        }
      ],

      // 中編無粵字辨認，留空自動隱藏
      cantoneseChars: [],

      // 八、短文朗讀（預留 18-4.mp3）
      reading: {
        title: "短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "香港嘅報紙，好多都有請人嘅廣告，有啲報紙嘅「求職廣場」或者「招聘（jiu¹ping³）金頁」有十幾版咁多。要搵工嘅話，打開份報紙睇下就得嘞，真係好方便。好多公司都有人員流失嘅問題，成日都有職位空缺。而啲打工仔，又興時不時轉下工，有好啲嘅職位，就跳槽過去。喺香港搵工，經驗同學歷都好緊要，所以，好多人一便做嘢，一便都去讀番個學位，攞番張文憑（men⁴peng⁴），噉以後搵工身價（sen¹ga³）就會高一皮。",
            audio: ""
          }
        ]
      }
    },
// ==================== 第 19 課：打「九九九」（已完整填寫） ====================
    {
      id: 19,
      part: "中編",
      title: "打「九九九」",
      pinyinTitle: "Da² “geo²-geo²-geo²”",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "「九九九」係緊急救援電話，佢接駁去好多地方嘅。",
        pinyin: "“Geo²-geo²-geo²” hei⁶ gen²geb³ geo³wun⁴ din⁶wa², kêu⁵ jib³bog³ hêu³ hou² do¹ dei⁶fong¹ gé³.",
        mandarin: "「九九九」是緊急救援電話，它接通很多地方。"
      },

      // 一、課文與普通話對譯（預留 19-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "挨年近晚，你又初嚟埗到，出街要小心財物呀。",
          pinyin: "Ai¹nin⁴-gen⁶man⁵, néi⁵ yeo⁶ co¹ lei⁴ bou⁶ dou³, cêd¹gai¹ yiu³ xiu²sem¹ coi⁴med⁶ a³.",
          mandarin: "快過年了，你又是剛到這裏，在街上要小心自己的錢包。",
          audio: ""
        },
        {
          cantonese: "係呀，聽講香港啲扒手犯案手法都好犀利。",
          pinyin: "Hei⁶ a³, téng¹gong² Hêng¹gong² di¹ pa⁴seo² fan⁶on³ seo²fad³ dou¹ hou² sei¹léi⁶.",
          mandarin: "對呀，聽說香港的小偷做案手法也很厲害。",
          audio: ""
        },
        {
          cantonese: "你如果真係畀人打咗荷包，你就要即刻報警喇。",
          pinyin: "Néi⁵ yu⁴guo² zen¹hei⁶ béi² yen⁴ da²zo² ho⁴bao¹, néi⁵ zeo⁶ yiu³ jig¹heg¹ bou³ging² la³.",
          mandarin: "你如果真的給人掏了腰包，你就要馬上報警。",
          audio: ""
        },
        {
          cantonese: "係唔係要去警署報警呀？",
          pinyin: "Hei⁶ m⁴ hei⁶ yiu³ hêu³ ging²qu⁵ bou³ging² a³?",
          mandarin: "是不是要到警察局去報警啊？",
          audio: ""
        },
        {
          cantonese: "你可以打「九九九」，講清楚乜嘢事同埋出事地點，大約兩三分鐘，警察就會到㗎喇。",
          pinyin: "Néi⁵ ho²yi⁵ da² “geo²-geo²-geo²”, gong² qing¹co² med¹yé⁵ xi⁶ tung⁴mai⁴ cêd¹xi⁶ dei⁶dim², dai⁶yêg³ lêng⁵-sam¹ fen¹zung¹, ging²cad³ zeo⁶ wui⁵ dou³ ga³la³.",
          mandarin: "你可以打「九九九」，講清楚什麼事情和出事地點。大約兩三分鐘，警察就會到。",
          audio: ""
        },
        {
          cantonese: "「九九九」係唔係直通去警署㗎？",
          pinyin: "“Geo²-geo²-geo²” hei⁶ m⁴ hei⁶ jig⁶tung¹ hêu³ ging²qu⁵ ga³?",
          mandarin: "「九九九」是不是直通警察局的呢？",
          audio: ""
        },
        {
          cantonese: "「九九九」係緊急救援電話，佢接駁去好多地方嘅。",
          pinyin: "“Geo²-geo²-geo²” hei⁶ gen²geb³ geo³wun⁴ din⁶wa², kêu⁵ jib³bog³ hêu³ hou² do¹ dei⁶fong¹ gé³.",
          mandarin: "「九九九」是緊急救援電話，它接通很多地方。",
          audio: ""
        },
        {
          cantonese: "係喎，如果係交通意外，就要叫埋救傷車嘞。",
          pinyin: "Hei⁶ wo³, yu⁴guo² hei⁶ gao¹tung¹ yi³ngoi⁶, zeo⁶ yiu³ giu³mai⁴ geo³sêng¹cé¹ lag³.",
          mandarin: "對，對，如果是交通意外，也要通知救護車一起來。",
          audio: ""
        },
        {
          cantonese: "好似火燭啦，山泥傾瀉啦，冧樓啦，凡係有人要救，都要出動消防員。",
          pinyin: "Hou²qi⁵ fo²zug¹ la¹, san¹nei⁴ king¹sé³ la¹, lem³leo² la¹, fan⁴hei⁶ yeo⁵ yen⁴ yiu³ geo³, dou¹ yiu³ cêd¹dung⁶ xiu¹fong⁴yun⁴.",
          mandarin: "就像火災啦，塌方啦，房子塌啦，凡是要救人的，都要出動消防員。",
          audio: ""
        },
        {
          cantonese: "但係，打同樣一個電話，又點樣可以通知到唔同嘅人呢？",
          pinyin: "Dan⁶hei⁶, da² tung⁴yêng⁶ yed¹ go³ din⁶wa², yeo⁶ dim²yêng² ho²yi⁵ tung¹ji¹ dou² m⁴ tung⁴ gé³ yen⁴ né¹?",
          mandarin: "但是，打同一個電話，又怎麼能讓不同的人知道呢？",
          audio: ""
        },
        {
          cantonese: "接聽「九九九」嘅，其實係一個電話控制中心，佢哋知道發生乜嘢事後，就會即刻將電話轉去最近出事地點嘅警署啦，醫院啦，消防局啦。噉，佢哋第一時間就會派人派車趕去現場。",
          pinyin: "Jib³téng¹ “geo²-geo²-geo²” gé³, kéi⁴sed⁶ hei⁶ yed¹ go³ din⁶wa² hung³zei³ zung¹sem¹, kêu⁵déi⁶ ji¹dou³ fad³seng¹ med¹yé⁵ xi⁶ heo⁶, zeo⁶ wui⁵ jig¹heg¹ zêng¹ din⁶wa² jun² hêu³ zêu³ken⁵ cêd¹xi⁶ dei⁶dim² gé³ ging²qu⁵ la¹, yi¹yun² la¹, xiu¹fong⁴gug² la¹. Gem², kêu⁵déi⁶ dei⁶-yed¹ xi⁴gan³ zeo⁶ wui⁵ pai³ yen⁴ pai³ cé¹ gon² hêu³ yin⁶cêng⁴.",
          mandarin: "接聽「九九九」的，其實是一個電話控制中心，他們知道發生的事情後，就會馬上把電話轉到離出事地點最近的警察局、醫院、消防局等等，他們馬上就會派人派車趕去現場。",
          audio: ""
        },
        {
          cantonese: "如果有人亂打「九九九」，豈不是會浪費好多人力？",
          pinyin: "Yu⁴guo² yeo⁵ yen⁴ lün⁶ da² “geo²-geo²-geo²”, héi²bed¹xi⁶ wui⁵ long⁶fei³ hou² do¹ yen⁴lig⁶?",
          mandarin: "如果有人亂打「九九九」，那不就會浪費很多人力了嗎？",
          audio: ""
        },
        {
          cantonese: "係呀。呢個電話講明係要有需要至可以打㗎。所以，如果報假案要坐監同罰款。",
          pinyin: "Hei⁶ a³. Ni¹go³ din⁶wa² gong²ming⁴ hei⁶ yiu³ yeo⁵ sêu¹yiu³ ji³ ho²yi⁵ da² ga³. So²yi⁵, yu⁴guo² bou³ ga²on³ yiu³ co⁵gam¹ tung⁴ fed⁶fun².",
          mandarin: "對呀，這電話聲明是只能在有需要的時候才可以用。所以，虛報案件是要坐牢和罰款的。",
          audio: ""
        },
        {
          cantonese: "如果我要投訴樓上打通宵麻雀係噉嘈，又或者舉報隔籬師奶虐待個仔，可唔可以打「九九九」？",
          pinyin: "Yu⁴guo² ngo⁵ yiu³ teo⁴sou³ leo⁴sêng⁶ da² tung¹xiu¹ ma⁴zêg² hei⁶ gem² cou⁴, yeo⁶ wag⁶zé² gêu²bou³ gag³léi⁴ xi¹nai¹ yêg⁶doi⁶ go³ zei², ho² m⁴ ho²yi⁵ da² “geo²-geo²-geo²”?",
          mandarin: "如果我要投訴樓上通宵打麻將劈哩啪啦的，又或者舉報隔壁大嫂虐待孩子，可不可以打「九九九」？",
          audio: ""
        },
        {
          cantonese: "可以嘅，連大肚婆生仔都可以打「九九九」叫十字車。",
          pinyin: "Ho²yi⁵ gé³, lin⁴ dai⁶tou⁵po² sang¹zei² dou¹ ho²yi⁵ da² “geo²-geo²-geo²” giu³ seb⁶ji⁶cé¹.",
          mandarin: "可以呀，連孕婦生孩子都可以打「九九九」叫救護車。",
          audio: ""
        },
        {
          cantonese: "咦，乜你太太個樣咁辛苦嘅？係唔係生得喇？",
          pinyin: "Yi², med¹ néi⁵ tai³tai² go³ yêng² gem³ sen¹fu² gé²? Hei⁶ m⁴ hei⁶ sang¹ deg¹ la³?",
          mandarin: "唉，怎麼你太太的臉色那麼難看？是不是臨產了？",
          audio: ""
        },
        {
          cantonese: "係呀，係呀，快啲打「九九九」啦！",
          pinyin: "Hei⁶ a³, hei⁶ a³, fai³di¹ da² “geo²-geo²-geo²” la¹!",
          mandarin: "是啊，是啊，快打「九九九」！",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 19-2.mp3、19-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "挨年近晚", pinyin: "ngai¹/ai¹nin⁴-gen⁶man⁵", meaning: "時近年底", audio: "" },
          { word: "扒手", pinyin: "pa⁴seo²", meaning: "小偷", audio: "" },
          { word: "犀利", pinyin: "sei¹léi⁶", meaning: "厲害", audio: "" },
          { word: "打荷包", pinyin: "da² ho⁴bao¹", meaning: "掏腰包", audio: "" },
          { word: "火燭", pinyin: "fo²zug¹", meaning: "火災", audio: "" },
          { word: "山泥傾瀉", pinyin: "san¹nei⁴ king¹sé³", meaning: "山體滑坡／塌方", audio: "" },
          { word: "第一時間", pinyin: "dei⁶-yed¹ xi⁴gan³", meaning: "（事情發生後）馬上；即時", audio: "" },
          { word: "報假案", pinyin: "bou³ ga²on³", meaning: "虛報案件", audio: "" },
          { word: "坐監", pinyin: "co⁵gam¹", meaning: "坐牢", audio: "" },
          { word: "係噉嘈", pinyin: "hei⁶ gem² cou⁴", meaning: "吵吵鬧鬧的", audio: "" },
          { word: "師奶", pinyin: "xi¹nai¹", meaning: "大嫂；大嬸兒；家庭主婦", audio: "" },
          { word: "大肚婆", pinyin: "dai⁶tou⁵po²", meaning: "孕婦", audio: "" },
          { word: "生仔", pinyin: "sang¹zei²", meaning: "生孩子", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：治安與救援",
            layout: "grid",
            items: [
              { word: "三隻手", pinyin: "sam¹ zég³ seo²", meaning: "小偷", audio: "" },
              { word: "差人／差佬", pinyin: "cai¹yen⁴ / cai¹lou²", meaning: "警察", audio: "" },
              { word: "差館", pinyin: "cai¹gun²", meaning: "警察局", audio: "" },
              { word: "撲滅罪行", pinyin: "pog³mid⁶ zêu⁶heng⁶", meaning: "", audio: "" },
              { word: "消防車／火燭車", pinyin: "xiu¹fong⁴cé¹ / fo²zug¹cé¹", meaning: "", audio: "" },
              { word: "消防員", pinyin: "xiu¹fong⁴yun⁴", meaning: "", audio: "" },
              { word: "白車／救傷車", pinyin: "bag⁶cé¹ / geo³sêng¹cé¹", meaning: "救護車", audio: "" },
              { word: "黑箱車", pinyin: "heg¹sêng¹cé¹", meaning: "運送屍體的車", audio: "" },
              { word: "水浸", pinyin: "sêu²zem³", meaning: "水災／水患", audio: "" },
              { word: "冧山泥", pinyin: "lem³ san¹nei⁴", meaning: "塌方", audio: "" },
              { word: "漏煤氣", pinyin: "leo⁶ mui⁴héi³", meaning: "", audio: "" }
            ]
          },
          {
            category: "（二）句子",
            layout: "sentences",
            items: [
              {
                cantonese: "話就話香港嘅治安唔錯。",
                pinyin: "Wa⁶ zeo⁶ wa⁶ Hêng¹gong² gé³ ji⁶on¹ m⁴ co³.",
                mandarin: "雖說香港治安不錯。",
                audio: ""
              },
              {
                cantonese: "但係，唔怕一萬，只怕萬一。",
                pinyin: "Dan⁶hei⁶, m⁴ pa³ yed¹man⁶, ji² pa³ man⁶yed¹.",
                mandarin: "但是，不怕一萬，只怕萬一。",
                audio: ""
              },
              {
                cantonese: "喺人多擠逼嘅地方，要小心自己嘅財物。",
                pinyin: "Hei² yen⁴ do¹ zei¹big¹ gé³ dei⁶fong¹, yiu³ xiu²sem¹ ji⁶géi² gé³ coi⁴med⁶.",
                mandarin: "在特別擁擠的地方，要看好自己的財物。",
                audio: ""
              },
              {
                cantonese: "遇到扒手，就第一時間打九九九。",
                pinyin: "Yu⁶dou² pa⁴seo², zeo⁶ dei⁶-yed¹ xi⁴gan³ da² geo²-geo²-geo².",
                mandarin: "遇上小偷兒，就儘快撥打九九九。",
                audio: ""
              },
              {
                cantonese: "錢唔見咗事小，證件唔見咗就大劑嘞。",
                pinyin: "Qin² m⁴ gin³zo² xi⁶ xiu², jing³gin² m⁴ gin³zo² zeo⁶ dai⁶zei¹ lag³.",
                mandarin: "錢沒了事小，證件沒了可麻煩了。",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）動補助詞：「明」",
          explanation: "「明」在粵語及普通話裏都可充當動詞補語（如指明、寫明、注明、標明）。但「聽明」在普通話不用，粵語則用來表示「聽明白」（如「我聽得明」）。",
          pairs: [
            { cantonese: "呢個電話，寫明係有緊急事件發生嘅時候至可以用㗎。", mandarin: "這個電話，上面注明要在有緊急事件發生的時候才可以用。" },
            { cantonese: "老闆指明要你去。", mandarin: "老闆指定要你去。" },
            { cantonese: "佢話聽日嚟我聽得明。", mandarin: "我清清楚楚聽他說明天要來。" }
          ]
        },
        {
          title: "（二）「係噉」＋動詞",
          explanation: "相當於普通話的「一個勁地……」，強調動作的重複或持續。",
          pairs: [
            { cantonese: "樓上成晚打牌係噉嘈，點瞓得着吖！", mandarin: "樓上整夜打麻將劈哩啪啦的，叫人怎麼睡！" },
            { cantonese: "我哋係噉行，三個字就行到了。", mandarin: "我們不停地走，走了十五分鐘就到了。" }
          ]
        },
        {
          title: "（三）「乜咁」＋形容詞＋「嘅」",
          explanation: "表示疑問或驚訝，相當於普通話的「怎麼那麼……」。",
          pairs: [
            { cantonese: "佢個樣乜咁辛苦嘅，係唔係病咗呀？", mandarin: "她的臉色那麼難看，是不是病了？" },
            { cantonese: "乜咁貴嘅，唔係減價咩？", mandarin: "怎麼那麼貴，不是說減價嗎？" }
          ]
        },
        {
          title: "（四）「婆」和「佬」",
          explanation: "加在名詞、形容詞或動賓結構後面的詞尾：「佬」指成年男子，「婆」指成年女子。常用於表示職業（巴士佬、豬肉佬、賣菜婆），有時帶貶義或輕蔑意味（鄉下佬、鹹濕佬）。",
          cards: [
            { term: "飛髮佬", mandarin: "理髮師" },
            { term: "泥水佬", mandarin: "建築工人" },
            { term: "鬼佬", mandarin: "老外" },
            { term: "大肚婆", mandarin: "孕婦" },
            { term: "事頭婆", mandarin: "老闆娘" },
            { term: "肥婆", mandarin: "胖女人" }
          ]
        }
      ],

      // 五（一）語音講解：關於 h 聲母（無配套錄音）
      phonetics: {
        topic: "關於 h 聲母",
        fullAudio: "",
        chart: [
          { symbol: "普 x → h", char: "下", ipa: "ha⁶" },
          { symbol: "普 x → h", char: "鞋", ipa: "hai⁴" },
          { symbol: "普 x → h", char: "效", ipa: "hao⁶" },
          { symbol: "普 x → h", char: "閒", ipa: "han⁴" },
          { symbol: "普 x → h", char: "係", ipa: "hei⁶" },
          { symbol: "普 x → h", char: "轄", ipa: "hed⁶" },
          { symbol: "普 x → h", char: "喜", ipa: "héi²" },
          { symbol: "普 x → h", char: "獻", ipa: "hin³" },
          { symbol: "普 x → h", char: "興", ipa: "hing¹" },
          { symbol: "普 x → h", char: "項", ipa: "hong⁶" },
          { symbol: "普 x → h", char: "香", ipa: "hêng¹" },
          { symbol: "普 x → h", char: "雄", ipa: "hung⁴" },
          { symbol: "普 h → h", char: "孩", ipa: "hai⁴" },
          { symbol: "普 h → h", char: "喊", ipa: "ham³" },
          { symbol: "普 h → h", char: "後", ipa: "heo⁶" },
          { symbol: "普 h → h", char: "含", ipa: "hem⁴" },
          { symbol: "普 h → h", char: "行", ipa: "heng⁴" },
          { symbol: "普 h → h", char: "好", ipa: "hou²" },
          { symbol: "普 h → h", char: "何", ipa: "ho⁴" },
          { symbol: "普 h → h", char: "看", ipa: "hon³" },
          { symbol: "普 h → h", char: "紅", ipa: "hung⁴" }
        ],
        chartFootnote: "* 粵語 h 聲母主要對應普通話 x、h 聲母；另有少數對應普通話 k（開 hoi¹、看 hon³、肯 heng²、哭 hug¹、康 hong¹）、q（欠 him³、欺 héi¹、輕 hing¹、去 hêu³、腔 hong¹）、j（敲 hao¹）、ch（吃 heg³），須小心認記。",
        note: "粵語 h 是喉音，普通話 h 部位較前是舌根音。比較普通話「海（hǎi）」與粵語「孩（hai⁴）」，粵語 h 像呵氣一樣，發音時舌根放鬆。",
        examples: [
          { label: "(1) 行", words: [{ word: "行街", pinyin: "hang⁴gai¹" }, { word: "行運", pinyin: "hang⁴wen⁶" }] },
          { label: "(2) 開", words: [{ word: "開胃", pinyin: "hoi¹wei⁶" }, { word: "開刀", pinyin: "hoi¹dou¹" }] },
          { label: "(3) 香", words: [{ word: "香鹼", pinyin: "hêng¹gan²" }, { word: "香蕉", pinyin: "hêng¹jiu¹" }] },
          { label: "(4) 空", words: [{ word: "空氣", pinyin: "hung¹héi³" }, { word: "太空", pinyin: "tai³hung¹" }] }
        ],
        contrasts: [
          {
            title: "特別注意：下列五組字在粵語裏是同音字",
            pairs: [
              "孩 — 鞋：女孩 nêu⁵hai⁴ — 皮鞋 péi⁴hai⁴",
              "航 — 降：航海 hong⁴hoi² — 投降 teo⁴hong⁴",
              "紅 — 雄：紅布 hung⁴bou³ — 英雄 ying¹hung⁴",
              "函 — 鹹：公函 gung¹ham⁴ — 鹹味 ham⁴méi⁶",
              "鶴 — 學：仙鶴 xin¹hog⁶ — 同學 tung⁴hog⁶"
            ]
          }
        ],
        drills: null
      },

      // 五（二）語法講解：量詞小結（粵語與普通話對比）
      grammar: [
        {
          title: "量詞小結（粵語與普通話對比）",
          subBlocks: [
            {
              subtitle: "1. 詞形不同，意義與使用範圍大致相同",
              pairs: [
                { cantonese: "一嚿牛肉 ／ 一樖樹 ／ 一啖飯", mandarin: "一塊牛肉 ／ 一棵樹 ／ 一口飯" }
              ]
            },
            {
              subtitle: "2. 詞形相同，但意義不同",
              pairs: [
                { cantonese: "一執頭髮 ／ 一單生意 ／ 一道門", mandarin: "一綹頭髮 ／ 一筆生意 ／ 一扇門" }
              ]
            },
            {
              subtitle: "3. 詞形、詞義相同，但使用範圍不完全相同",
              pairs: [
                { cantonese: "一張凳 ／ 兩張被", mandarin: "一張凳子 ／ 兩條被子、兩床被子" },
                { cantonese: "一隻手錶 ／ 你飲開邊隻茶", mandarin: "一隻手錶 ／ 你習慣喝哪種茶" },
                { cantonese: "一條香煙 ／ 一條棍", mandarin: "一條香煙 ／ 一根棍子" }
              ]
            },
            {
              subtitle: "4. 「量＋名」結構（省去數詞或指示詞）與「人稱代詞＋量」結構",
              pairs: [
                { cantonese: "條魚幾重？ ／ 買份報紙", mandarin: "那條魚多重？ ／ 買一份報紙" },
                { cantonese: "我本唔好，借你本睇睇。", mandarin: "我那本書不好，借你那本（給我）看看。" }
              ]
            },
            {
              subtitle: "5. 量詞重疊，表示「每一」",
              pairs: [
                { cantonese: "條條魚都咁大。", mandarin: "每一條魚都那麼大。" },
                { cantonese: "架架車都咁靚。", mandarin: "每一輛車都很漂亮。" },
                { cantonese: "張張枱都擺滿晒嘢。", mandarin: "每一張桌子都放滿了東西。" }
              ]
            }
          ]
        }
      ],

      // 五（三）粵語趣談
      cultureNote: {
        title: "報刊常見罪案名稱與事故名稱",
        content: "1. 常見罪案名稱：械劫、綁票、非禮、打黑工、非法聚賭、爆竊、藏毒、虐兒、逼良為婦、高空擲物、爆格、啪丸、虐畜、刑事毀壞、逾期逗留、受賄、襲警、放貴利、阻差辦公、街頭詐騙。\n其中需留意的香港專稱與常見事故名稱如下：",
        cards: [
          { term: "非禮", desc: "涵蓋強姦和性騷擾。" },
          { term: "打黑工", desc: "指旅遊者無工作許可證而從事有報酬活動。" },
          { term: "放貴利", desc: "指高利貸。" },
          { term: "阻差辦公", desc: "「差」為「差人」（警察），指妨礙警察執行公務。" },
          { term: "逾期居留", desc: "指居港或旅遊者不按批核日期離港而非法逗留。" },
          { term: "事故名稱對照", desc: "火燭（火災）／ 漏煤氣（煤氣洩漏）／ 爆水管（地下水管爆裂）／ 水浸街（街道淹沒）／ 冧山泥（塌方）／ 車輛翻側（汽車側倒）。" }
        ]
      },

      // 六、傳意項目介紹：懊悔（純閱讀，無音頻）
      communicative: {
        topic: "懊悔",
        items: [
          { phrase: "（1）好後悔……", example: "我好後悔冇打電話話你知。" },
          { phrase: "（2）早知係咁就……", example: "早知係咁就唔畀佢啦。" },
          { phrase: "（3）早知問下人", example: "早知問下人就唔會蕩失路啦。" },
          { phrase: "（4）都係自己衰", example: "都係自己衰，貪平買埋啲流嘢。" },
          { phrase: "（5）都係我唔好", example: "都係我唔好，累你遲到添。" },
          { phrase: "（6）我真係懵嘅", example: "我真係懵嘅，少咗成百文都唔知。" },
          { phrase: "（7）仲估……點知", example: "我仲估佢晏晝至到，點知佢一早就嚟咗等我。" }
        ]
      },

      // 七、練習（含選擇題、填字題、機構名稱認讀與口語問答）
      exerciseGroups: [
        {
          title: "（一）請選出適當的粵語注音答案",
          instruction: "點擊你認為正確的粵語拼音選項。",
          type: "choice",
          items: [
            { question: "想像", options: ["sêng²zêng⁶", "sêng²zêng³", "hêng²zêng⁶", "sêng²sêng⁶"], answer: "sêng²zêng⁶" },
            { question: "幸運", options: ["xing⁶wen⁶", "xing⁶yun⁶", "hing⁶wen⁶", "heng⁶wen⁶"], answer: "hing⁶wen⁶" },
            { question: "鄉下", options: ["hêng¹ha⁶", "hêng¹ha²", "hêng¹sa⁶", "hêng¹sa²"], answer: "hêng¹ha²" },
            { question: "危險", options: ["wei⁴xin²", "wei⁴hin²", "wei⁴him²", "ngei⁴him²"], answer: "ngei⁴him²" },
            { question: "威脅", options: ["wai¹hib³", "wei¹hib³", "wai¹hid³", "wei¹xib³"], answer: "wei¹hib³" }
          ]
        },
        {
          title: "（二）寫出下列句子中用粵語拼音標出的詞語漢字",
          instruction: "請準確讀出句子，並在框內寫上拼音對應的詞語。",
          type: "fill-word",
          items: [
            { prompt: "（1-1）我哋坐 cêng¹heo²", answer: "窗口", accept: ["窗口"] },
            { prompt: "（1-2）go² zêng¹ toi²，好唔好？", answer: "嗰張枱", accept: ["嗰張枱", "嗰张枱"] },
            { prompt: "（2）佢嘅電話係 yi⁶-ced¹-séi³-bad³-ced¹-lug⁶-yi⁶-geo²。", answer: "27487629", accept: ["27487629", "二七四八七六二九"] },
            { prompt: "（3）Dei⁶yi⁶xi⁴ 先啦。", answer: "第二時", accept: ["第二時", "第二时"] },
            { prompt: "（4）你哋有冇 yu⁶xin¹ déng⁶wei²？", answer: "預先訂位", accept: ["預先訂位", "预先订位"] },
            { prompt: "（5-1）朝早 zung⁶ yeo⁵ yed⁶teo²，", answer: "仲有日頭", accept: ["仲有日頭", "仲有日头"] },
            { prompt: "（5-2）而且 sai³ dou³ séi²。", answer: "曬到死", accept: ["曬到死", "晒到死"] }
          ]
        },
        {
          title: "（三）請認讀下列粵語拼音，學習這些香港機構名稱",
          type: "contrast",
          pairs: [],
          items: [
            { char: "基督教", pinyin: "Gei¹dug¹gao³", words: [] },
            { char: "公益金", pinyin: "Gung¹yig¹gem¹", words: [] },
            { char: "鄉議局", pinyin: "Hêng¹yi⁵gug²", words: [] },
            { char: "家計會", pinyin: "Ga¹gei³wui²", words: [] }
          ]
        },
        {
          title: "（四）請回答下列問題",
          instruction: "試用粵語口頭回答下列各題。",
          type: "reveal",
          items: [
            { question: "你有冇試過打「九九九」？" },
            { question: "「九九九」係接駁去邊度㗎？" },
            { question: "你有冇遇到過劫案？" },
            { question: "你有冇遇到過意外？你當時點應付？" },
            { question: "你去過警署未？你對香港嘅警察印象點樣？" },
            { question: "消防員嘅職責係乜嘢？" },
            { question: "你有冇見過消防員執行職務？你覺得佢哋點樣？" },
            { question: "你知唔知救傷車又叫做乜嘢車？" },
            { question: "投訴啲乜嘢事可以打「九九九」？" },
            { question: "仲有係啲乜嘢情形底下，你會打「九九九」？" }
          ]
        }
      ],

      // 中編無粵字辨認，留空自動隱藏
      cantoneseChars: [],

      // 八、短文朗讀（預留 19-4.mp3）
      reading: {
        title: "短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "年晚嘅時候，通常啲劫案（gib³on³）都會多啲。遇到劫案嘅話，就應該即刻報警。報警可以親身去警署報，亦都可以打「九九九」。「九九九」係緊急救援電話，佢接駁去好多處地方：警署啦，消防局啦，仲有醫院。如果接到「九九九」嘅電話，有關嘅部門就會第一時間派車派人趕去意外現場。平時無論遇到乜嘢意外，譬如：漏煤氣（leo⁶ mui⁴héi³）啦，遇到可疑（ho²yi⁴）人物啦，或者投訴噪音（cou³yem¹），甚至老婆生仔，都可以打「九九九」。不過，報假案係要坐監同罰款㗎。",
            audio: ""
          }
        ]
      }
    },

    // ==================== 第 20 課：香港話（已完整填寫） ====================
    {
      id: 20,
      part: "中編",
      title: "香港話",
      pinyinTitle: "Hêng¹ gong² wa²",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "香港人講嘢成日都中西合璧，好多英文詞語都粵語化。",
        pinyin: "Hêng¹gong²yen⁴ gong²yé⁵ séng⁴yed⁶ dou¹ zung¹-sei¹ heb⁶big¹, hou² do¹ ying¹men² qi⁴yu⁵ dou¹ yud⁶yu⁵fa³.",
        mandarin: "香港人說話常常是中西合璧，很多英文詞語都粵語化了。"
      },

      // 一、課文與普通話對譯（預留 20-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "你識唔識講廣州話？",
          pinyin: "Néi⁵ xig¹ m⁴ xig¹ gong² Guong²zeo¹wa²?",
          mandarin: "你會不會說廣州話？",
          audio: ""
        },
        {
          cantonese: "我嚟香港之前，喺廣州做過嘢，所以識講。",
          pinyin: "Ngo⁵ lei⁴ Hêng¹gong² ji¹qin⁴, hei² Guong²zeo¹ zou⁶guo³ yé⁵, so²yi⁵ xig¹ gong².",
          mandarin: "我來香港之前，在廣州工作過，所以會說。",
          audio: ""
        },
        {
          cantonese: "其實喺香港都有好多人講唔正本地話㗎。",
          pinyin: "Kéi⁴sed⁶ hei² Hêng¹gong² dou¹ yeo⁵ hou² do¹ yen⁴ gong² m⁴ zéng³ bun²dei⁶wa² ga³.",
          mandarin: "其實在香港，也有很多人說不好本地話。",
          audio: ""
        },
        {
          cantonese: "啲外省人要講得好標準就好難㗎喇。",
          pinyin: "Di¹ ngoi⁶sang²yen⁴ yiu³ gong² deg¹ hou² biu¹zên² zeo⁶ hou² nan⁴ ga³la³.",
          mandarin: "外省人要說得很標準當然很難。",
          audio: ""
        },
        {
          cantonese: "就算係廣東人，老一輩嗰啲講慣自己啲鄉下話，口音都好難改。",
          pinyin: "Zeo⁶xun³ hei⁶ Guong²dung¹yen⁴, lou⁵ yed¹ bui³ go²di¹ gong²guan³ ji⁶géi² di¹ hêng¹ha²wa², heo²yem¹ dou¹ hou² nan⁴ goi².",
          mandarin: "就是廣東人，老一輩的說慣了自己的家鄉話，口音都很難改。",
          audio: ""
        },
        {
          cantonese: "我初嚟香港嗰陣，覺得香港人講嘅廣州話，好似係另一種話噉，同廣州嘅硬係唔多一樣。",
          pinyin: "Ngo⁵ co¹ lei⁴ Hêng¹gong² go²zen², gog³deg¹ Hêng¹gong²yen⁴ gong² gé³ Guong²zeo¹wa², hou²qi⁵ hei⁶ ling⁶ yed¹ zung² wa² gem², tung⁴ Guong²zeo¹ gé³ ngang²hei⁶ m⁴ do¹ yed¹yêng⁶.",
          mandarin: "我剛來香港的時候，覺得香港人說的廣州話，好像是另一種話那樣，跟廣州的就不怎麼一樣。",
          audio: ""
        },
        {
          cantonese: "香港人講嘅節奏快啲，聲調、語調都有啲唔同。",
          pinyin: "Hêng¹gong²yen⁴ gong² gé³ jid³zeo³ fai³ di¹, xing¹diu⁶, yu⁵diu⁶ dou¹ yeo⁵ di¹ m⁴ tung⁴.",
          mandarin: "香港人說話節奏快，聲調、語調都有點兒不同。",
          audio: ""
        },
        {
          cantonese: "不過，主要都係用詞嘅問題，廣州話嘅詞語好多都跟咗普通話，好似「上班」、「打球」就係啦，你哋都係講「返工」、「打波」。",
          pinyin: "Bed¹guo³, ju²yiu³ dou¹ hei⁶ yung⁶qi⁴ gé³ men⁶tei⁴, Guong²zeo¹wa² gé³ qi⁴yu⁵ hou² do¹ dou¹ gen¹zo² Pou²tung¹wa², hou²qi⁵ “sêng⁵ban¹”, “da²keo⁴” zeo⁶ hei⁶ la¹, néi⁵déi⁶ dou¹ hei⁶ gong² “fan¹gung¹”, “da²bo¹”.",
          mandarin: "不過，主要都是用詞的問題，廣州話的詞語很多都變得跟普通話一樣同化，好像「上班」、「打球」就是，你們還說「返工」、「打波」。",
          audio: ""
        },
        {
          cantonese: "係呀，香港人講嘢成日都中西合璧，好多英文詞語都粵語化，香港人用慣晒就唔多用原來嘅中文詞，好似「尺碼」就講「晒士」，「後備」就講「士啤」。",
          pinyin: "Hei⁶ a³, Hêng¹gong²yen⁴ gong²yé⁵ séng⁴yed⁶ dou¹ zung¹-sei¹ heb⁶big¹, hou² do¹ ying¹men² qi⁴yu⁵ dou¹ yud⁶yu⁵fa³, Hêng¹gong²yen⁴ yung⁶guan³sai³ zeo⁶ m⁴ do¹ yung⁶ yun⁴loi⁴ gé³ zung¹men²qi⁴, hou²qi⁵ “cég³ma⁵” zeo⁶ gong² “sai¹xi²”, “heo⁶béi⁶” zeo⁶ gong² “xi⁶bé¹”.",
          mandarin: "是啊，香港人說話常常是中西合璧，很多英文詞語都粵語化了，香港人用慣了就不怎麼用原來的中文詞了，好像「尺碼」就說成「晒士」，「後備」就說成「士啤」。",
          audio: ""
        },
        {
          cantonese: "有好多詞係表示新嘅事物，好似「電子貨幣」、「鐳射影碟」，呢啲詞當初都唔知係乜。",
          pinyin: "Yeo⁵ hou² do¹ qi⁴ hei⁶ biu²xi⁶ sen¹ gé³ xi⁶med⁶, hou²qi⁵ “din⁶ji² fo³bei⁶”, “lêu⁴sé⁶ ying²dib²”, ni¹di¹ qi⁴ dong¹co¹ dou¹ m⁴ ji¹ hei⁶ med¹.",
          mandarin: "有很多詞是表示新的事物，好像「電子貨幣」、「鐳射影碟」，這些詞，剛接觸時完全不明白它們的意思。",
          audio: ""
        },
        {
          cantonese: "呢啲嘢，第二度嚟嘅人唔識，就算係我哋父母嗰輩，都一樣係唔識㗎咋。",
          pinyin: "Ni¹di¹ yé⁵, dei⁶yi⁶dou⁶ lei⁴ gé³ yen⁴ m⁴ xig¹, zeo⁶xun³ hei⁶ ngo⁵déi⁶ fu⁶mou⁵ go² bui³, dou¹ yed¹yêng⁶ hei⁶ m⁴ xig¹ ga³za³.",
          mandarin: "這些東西，不僅別的地方來的人不明白，就是我們父母那一輩，也一樣不懂。",
          audio: ""
        },
        {
          cantonese: "就連「寫字樓」、「遊船河」，仲有乜嘢「打機」、「打簿」，呢啲詞以前喺廣州都唔會用到。",
          pinyin: "Zeo⁶ lin⁴ “sé²ji⁶leo⁴”, “yeo⁴xun⁴ho²”, zung⁶ yeo⁵ med¹yé⁵ “da²géi¹”, “da²bou²”, ni¹di¹ qi⁴ yi⁵qin⁴ hei² Guong²zeo¹ dou¹ m⁴ wui⁵ yung⁶dou³.",
          mandarin: "就連「寫字樓」、「遊船河」，還有什麼「打機」、「打簿」，這些詞以前在廣州都不會用到。",
          audio: ""
        },
        {
          cantonese: "好多香港詞語都慢慢傳入咗內地。",
          pinyin: "Hou² do¹ Hêng¹gong² qi⁴yu⁵ dou¹ man⁶man² qun⁴yeb⁶zo² noi⁶déi⁶.",
          mandarin: "很多香港的詞語都慢慢傳入了內地。",
          audio: ""
        },
        {
          cantonese: "而家傳播渠道多，喺內地，好多人都會識番啲香港詞語。",
          pinyin: "Yi⁴ga¹ qun⁴bo³ kêu⁴dou⁶ do¹, hei² noi⁶déi⁶, hou² do¹ yen⁴ dou¹ wui⁵ xig¹fan¹ di¹ Hêng¹gong² qi⁴yu⁵.",
          mandarin: "現在傳播渠道多，在內地，很多人都會一點兒香港詞語。",
          audio: ""
        },
        {
          cantonese: "香港詞語有啲都會納入規範，變成共同語嘅一部分，好似「爆棚」、「代溝」噉，喺有啲新出版嘅詞典度都可以查得到。",
          pinyin: "Hêng¹gong² qi⁴yu⁵ yeo⁵ di¹ dou¹ wui⁵ nab⁶yeb⁶ kuei¹fan⁶, bin³xing⁴ gung⁶tung⁴yu⁵ gé³ yed¹ bou⁶fen⁶, hou²qi⁵ “bao³pang⁴”, “doi⁶keo¹” gem², hei² yeo⁵ di¹ sen¹ cêd¹ban² gé³ qi⁴din² dou⁶ dou¹ ho²yi⁵ ca⁴ deg¹ dou².",
          mandarin: "香港詞語有的會納入規範，變成共同語的一部分，好像「爆棚」、「代溝」那樣，在有些新出版的詞典裏都可以查得到。",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 20-2.mp3、20-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "識", pinyin: "xig¹", meaning: "懂／會／認識", audio: "" },
          { word: "講唔正", pinyin: "gong² m⁴ zéng³", meaning: "說不準／不地道", audio: "" },
          { word: "硬係", pinyin: "ngang²hei⁶", meaning: "就是", audio: "" },
          { word: "成日", pinyin: "séng⁴yed⁶", meaning: "整天／常常", audio: "" },
          { word: "用慣晒", pinyin: "yung⁶guan³sai³", meaning: "都習慣了", audio: "" },
          { word: "唔多……", pinyin: "m⁴ do¹ ……", meaning: "不怎麼……", audio: "" },
          { word: "第二度", pinyin: "dei⁶yi⁶dou⁶", meaning: "別的地方", audio: "" },
          { word: "電子貨幣", pinyin: "din⁶ji² fo³bei⁶", meaning: "通過電子系統結賬所使用的卡", audio: "" },
          { word: "鐳射影碟 (LD)", pinyin: "lêu⁴sé⁶ ying²dib²", meaning: "激光錄像片", audio: "" },
          { word: "寫字樓", pinyin: "sé²ji⁶leo⁴", meaning: "辦公室／辦公樓", audio: "" },
          { word: "遊船河", pinyin: "yeo⁴xun⁴ho²", meaning: "坐船遊玩", audio: "" },
          { word: "打機", pinyin: "da²géi¹", meaning: "玩電子遊戲機", audio: "" },
          { word: "打簿", pinyin: "da²bou²", meaning: "拿活期存摺到銀行／櫃員機查賬", audio: "" },
          { word: "爆棚", pinyin: "bao³pang⁴", meaning: "過分擁擠／賣座", audio: "" },
          { word: "代溝", pinyin: "doi⁶keo¹", meaning: "兩代人的隔閡", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：方言與語言現象",
            layout: "grid",
            items: [
              { word: "廣州話", pinyin: "Guong²zeo¹wa²", meaning: "", audio: "" },
              { word: "上海話", pinyin: "Sêng⁶hoi²wa²", meaning: "", audio: "" },
              { word: "福建話", pinyin: "Fug¹gin³wa²", meaning: "", audio: "" },
              { word: "潮州話", pinyin: "Qiu⁴zeo¹wa²", meaning: "", audio: "" },
              { word: "中英夾雜", pinyin: "Zung¹-Ying¹ gab³zab⁶", meaning: "", audio: "" },
              { word: "半唐番", pinyin: "bun³tong⁴fan¹", meaning: "混血兒／說話半中半西", audio: "" },
              { word: "母語", pinyin: "mou⁵yu⁵", meaning: "", audio: "" },
              { word: "重英輕中", pinyin: "zung⁶ Ying¹ hing¹ Zung¹", meaning: "", audio: "" },
              { word: "移民", pinyin: "yi⁴men⁴", meaning: "", audio: "" },
              { word: "官方語言", pinyin: "gun¹fong¹ yu⁵yin⁴", meaning: "", audio: "" }
            ]
          },
          {
            category: "（二）句子",
            layout: "sentences",
            items: [
              {
                cantonese: "現代粵語有兩個代表方言。",
                pinyin: "Yin⁶doi⁶ yud⁶yu⁵ yeo⁵ lêng⁵ go³ doi⁶biu² fong¹yin⁴.",
                mandarin: "現代粵語有兩個代表方言。",
                audio: ""
              },
              {
                cantonese: "一個係廣州話，一個係香港話。",
                pinyin: "Yed¹ go³ hei⁶ Guong²zeo¹wa², yed¹ go³ hei⁶ Hêng¹gong²wa².",
                mandarin: "一個是廣州話，一個是香港話。",
                audio: ""
              },
              {
                cantonese: "兩者互通程度幾高下。",
                pinyin: "Lêng⁵ zé² wu⁶tung¹ qing⁴dou⁶ géi² gou¹ ha⁵.",
                mandarin: "兩者互通程度相當高。",
                audio: ""
              },
              {
                cantonese: "但係你一開口，人哋即刻知道你係乜誰打乜誰。",
                pinyin: "Dan⁶hei⁶ néi⁵ yed¹ hoi¹heo², yen⁴déi⁶ jig¹heg¹ ji¹dou³ néi⁵ hei⁶ med¹sêu² da² med¹sêu².",
                mandarin: "但是你一張嘴說話，人家馬上知道你是誰誰。",
                audio: ""
              },
              {
                cantonese: "走唔甩㗎。",
                pinyin: "Zeo² m⁴ led¹ ga³.",
                mandarin: "錯不了的。",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）「晒」",
          explanation: "「晒」字的基本義為「全部」，一般相當於普通話的「全部……」，主要有三種用法：",
          subBlocks: [
            {
              subtitle: "1. 本身作為動詞補語，意思涉及施事者名詞",
              pairs: [
                { cantonese: "個個都食晒，淨番你未食。", mandarin: "他們全都／人人都吃完了，就差你沒吃。" }
              ]
            },
            {
              subtitle: "2. 本身作為動詞補語，意思涉及受事者名詞",
              pairs: [
                { cantonese: "樣樣都食晒，連湯都冇得剩。", mandarin: "東西／菜全吃光了，連湯都沒剩。" }
              ]
            },
            {
              subtitle: "3. 放在動詞補語後面（如「去過晒」、「着埋晒」、「睇實晒」），意思並不一定是「全部」",
              pairs: [
                { cantonese: "我樣樣食勻晒，最好食仲係呢樣。", mandarin: "我每一種都／全都吃過，最好吃的還是這一種。" },
                { cantonese: "佢哋用慣晒英文，而家都唔識講中文嘞。", mandarin: "他們習慣了用英文，現在都不會講中文了。" }
              ]
            }
          ]
        },
        {
          title: "（二）「好似……噉」",
          explanation: "這是粵語的一種比況句式：中嵌名詞時相當於普通話「好像……那樣」；中嵌動詞／形容詞時相當於普通話「好像……似的」。",
          pairs: [
            { cantonese: "佢着成好似個男仔噉。", mandarin: "她穿得像個男孩。" },
            { cantonese: "佢好似講緊另一種話噉。", mandarin: "他好像在說另一種話似的。" }
          ]
        },
        {
          title: "（三）「乜」的用法",
          subBlocks: [
            {
              subtitle: "1. 「乜」是「乜嘢」的省略（什麼）；快速連讀作 mé¹，寫作「咩」",
              desc: "「做乜（咩）」、「為乜（咩）」常作為固定疑問形式，相當於「為什麼」。",
              pairs: [
                { cantonese: "食乜（嘢）？ ／ 玩乜（嘢）？", mandarin: "吃什麼？ ／ 玩什麼？" },
                { cantonese: "傾乜（嘢）？ ／ 做乜（嘢）？", mandarin: "談什麼？ ／ 做什麼？" },
                { cantonese: "你做乜唔叫埋我？", mandarin: "你為什麼不把我叫上？" }
              ]
            },
            {
              subtitle: "2. 作疑問詞「怎麼」（不跟「嘢」連用）",
              pairs: [
                { cantonese: "乜你而家先至嚟㗎？", mandarin: "你怎麼現在才來？" },
                { cantonese: "乜要交咗錢先嘅咩？", mandarin: "怎麼要先付錢呀？" }
              ]
            }
          ]
        },
        {
          title: "（四）「硬係」",
          explanation: "強調「係」的語氣，相當於普通話的「就是」、「偏偏」。",
          pairs: [
            { cantonese: "香港話同廣州話硬係唔多一樣。", mandarin: "香港話跟廣州話就是不太一樣。" },
            { cantonese: "佢硬係唔肯聽我講。", mandarin: "他偏偏不肯聽我的話。" }
          ]
        }
      ],

      // 五（一）語音講解：關於入聲韻母（無配套錄音）
      phonetics: {
        topic: "關於入聲韻母",
        fullAudio: "",
        chart: [
          { symbol: "普 a → 入聲", char: "答・雜・法", ipa: "dab³・zab⁶・fad³" },
          { symbol: "普 a → 入聲", char: "殺・達", ipa: "sad³・dad⁶" },
          { symbol: "普 ai → 入聲", char: "百・摘・拆・冊", ipa: "bag³・zag⁶・cag³・cag³" },
          { symbol: "普 e → 入聲", char: "責・特・客・喝", ipa: "zag³・deg⁶・hag³・hod³" },
          { symbol: "普 e → 入聲", char: "折・得・樂・測・合", ipa: "jid³・deg¹・log⁶・cag¹・heb⁶" },
          { symbol: "普 o → 入聲", char: "脖・潑・末", ipa: "bud⁶・pud³・mud⁶" },
          { symbol: "普 i → 入聲", char: "習・立・緝・十", ipa: "zab⁶・lab⁶・ceb¹・seb⁶" },
          { symbol: "普 i → 入聲", char: "筆・億・碧・日", ipa: "bed¹・yig¹・big¹・yed⁶" },
          { symbol: "普 i → 入聲", char: "食・力・績・式", ipa: "xig⁶・lig⁶・jig¹・xig¹" },
          { symbol: "普 ie → 入聲", char: "貼・結・頁・疊", ipa: "tib³・gid³・yib⁶・dib⁶" },
          { symbol: "普 ie → 入聲", char: "別・鐵・節", ipa: "bid⁶・tid³・jid³" },
          { symbol: "普 ü/u → 入聲", char: "律・恤・出・術", ipa: "lêd⁶・sêd³・cêd¹・sêd⁶" },
          { symbol: "普 ü/u → 入聲", char: "木・陸・獨・祝・叔", ipa: "mug⁶・lug⁶・dug⁶・zug¹・sug¹" },
          { symbol: "普 ü/u → 入聲", char: "族・玉・續・局", ipa: "zug⁶・yug⁶・zug⁶・gug⁶" },
          { symbol: "普 uo/üe → 入聲", char: "托・國・昨・岳・確", ipa: "tog³・guog³・zog⁶・ngog⁶・kog³" },
          { symbol: "普 uo/üe → 入聲", char: "弱・卓・削・約", ipa: "yêg⁶・cêg³・sêg³・yêg³" },
          { symbol: "普 uo/üe → 入聲", char: "奪・說・絕・月・決", ipa: "düd⁶・xud³・jud⁶・yud⁶・küd³" }
        ],
        chartFootnote: "* 粵語入聲韻母字主要對應普通話的單韻母及 ai、ie、uo、üe 等韻母字。",
        note: "粵語的入聲韻母有 17 個，分為收 -b、收 -d、收 -g 三類，普通話沒有這類韻尾。練習時可選擇以 b、d、g 為聲母的字放在入聲字後面連讀，以體會塞音收尾。",
        examples: [
          { label: "(1) 合", words: [{ word: "合拍", pinyin: "heb⁶pag³" }, { word: "組合", pinyin: "zou²heb⁶" }] },
          { label: "(2) 十", words: [{ word: "十倍", pinyin: "seb⁶pui⁵" }, { word: "十歲", pinyin: "seb⁶sêu³" }] },
          { label: "(3) 出", words: [{ word: "出頭", pinyin: "cêd¹teo⁴" }, { word: "出發", pinyin: "cêd¹fad³" }] },
          { label: "(4) 月", words: [{ word: "月台", pinyin: "yud⁶toi⁴" }, { word: "月尾", pinyin: "yud⁶méi⁵" }] },
          { label: "(5) 足", words: [{ word: "足球", pinyin: "zug¹keo⁴" }, { word: "手足", pinyin: "seo²zug¹" }] },
          { label: "(6) 國", words: [{ word: "國球", pinyin: "guog³keo⁴" }, { word: "中國", pinyin: "Zung¹guog³" }] }
        ],
        contrasts: [
          {
            title: "特別注意：下列十組入聲字在粵語裏是同音字",
            pairs: [
              "習 — 雜 — 集：習慣 zab⁶guan³ — 雜務 zab⁶mou⁶ — 集體 zab⁶tei²",
              "澤 — 宅 — 摘：沼澤 jiu²zag⁶ — 住宅 ju⁶zag² — 摘要 zag⁶yiu³",
              "密 — 物 — 襪：秘密 béi³med⁶ — 人物 yen⁴med⁶ — 絲襪 xi¹med⁶",
              "節 — 折 — 浙：節目 jid³mug⁶ — 折扣 jid³keo³ — 浙江 Jid³gong¹",
              "切 — 撤 — 設：切開 qid³hoi¹ — 撤退 qid³têu³ — 設計 qid³gei³",
              "寂 — 席 — 值：寂寞 jig⁶mog⁶ — 主席 ju²jig⁶ — 價值 ga³jig⁶",
              "色 — 飾 — 息：色彩 xig¹coi² — 粉飾 fen²xig¹ — 休息 yeo¹xig¹",
              "角 — 各 — 覺：北角 Beg¹gog³ — 各位 gog³wei² — 錯覺 co³gog³",
              "觸 — 燭 — 粥：接觸 jib³zug¹ — 蠟燭 lab⁶zug¹ — 白粥 bag⁶zug¹",
              "肉 — 辱 — 玉：豬肉 ju¹yug⁶ — 恥辱 qi²yug⁶ — 玉石 yug⁶ség⁶"
            ]
          }
        ],
        drills: {
          lessonWords: [],
          extra: [
            {
              text: "呢本攝影集六折，益讀者，冇計啦。",
              pinyin: "Ni¹ bun² xib³ying²zab⁶ lug⁶ jid³, yig¹ dug⁶zé², mou⁵ gei³ la¹."
            },
            {
              text: "麥先生用一百萬喺拍賣行買咗呢個招牌。",
              pinyin: "Meg⁶ xin¹sang¹ yung⁶ yed¹bag³man⁶ hei² pag³mai⁶hong² mai⁵zo² ni¹go³ jiu¹pai⁴."
            }
          ]
        }
      },

      // 五（二）語法講解：熟語單位
      grammar: [
        {
          title: "熟語單位",
          explanation: "所謂「熟語」，一般有兩個鑒別原則：一是知其字面義而不知其整體義；二是知其整體義而不知其如何運用（尤指感情色彩）。常見粵語口語熟語如下：",
          cards: [
            { term: "卸膊", mandarin: "撂挑子" },
            { term: "諗縮數", mandarin: "打小算盤" },
            { term: "跌眼鏡", mandarin: "判斷錯誤，走了眼" },
            { term: "捉字蝨", mandarin: "摳字眼兒" },
            { term: "唔啱牙", mandarin: "合不來" },
            { term: "唔過得骨", mandarin: "過不了關" },
            { term: "砌生豬肉", mandarin: "栽贓嫁禍" },
            { term: "兩頭唔到岸", mandarin: "上下夠不着" },
            { term: "捉到鹿唔識脫角", mandarin: "不會利用大好時機" },
            { term: "見高就拜見低就踩", mandarin: "軟的欺負硬的怕" }
          ]
        }
      ],

      // 五（三）粵語趣談
      cultureNote: {
        title: "飯桌上的忌諱與香港潮語",
        content: "1. 飯桌上的忌諱（設宴款待親朋好友時需留意）：\n• 喜慶筵席忌上七道菜式：習俗上後人祭奠設宴才「食七」。\n• 婚宴筵席忌上雀巢菜式：否則大家起筷戳破「愛巢」，大煞風景。\n• 壽宴滿月酒忌上「冬瓜盅」：因為香港話「死」俗稱「瓜」。\n• 紀律部隊（如海關、警察）宴餐忌上冬菇（香菇）菜式：俗語「燉冬菇」含有「降職」之意。\n\n2. 香港潮語（在青少年中出現率相當高）：",
        cards: [
          {
            term: "O晒嘴",
            mandarin: "表示驚訝、詫異",
            example: "佢着成噉行出嚟，個個都 O 晒嘴。（她穿成這樣走出來，人人都顯得非常驚訝。）"
          },
          {
            term: "上腦",
            mandarin: "表示沉迷於某事物",
            example: "我個仔唔讀書，打機打上腦。（我兒子不唸書，整天沉迷網上遊戲。）"
          },
          {
            term: "潛水",
            mandarin: "表示刻意躲藏",
            example: "你借咗我兩嚿水唔還啫，噉都要潛水？（你只借了我二百塊還沒還，用不着躲起來吧？）"
          },
          {
            term: "升呢",
            mandarin: "源自英語 level，表示等級提高",
            example: "系統升咗呢，好用好多。（系統升格，非常好用。）"
          }
        ]
      },

      // 六、傳意項目介紹：猜測（純閱讀，無音頻）
      communicative: {
        topic: "猜測",
        items: [
          { phrase: "【一般性估計】（1）我估", example: "我估而家十點度。" },
          { phrase: "【一般性估計】（2）睇個樣", example: "睇個樣晏晝會好天囉噃。" },
          { phrase: "【一般性估計】（3）話唔定", example: "話唔定仲有飛賣。" },
          { phrase: "【一般性估計】（4）似乎", example: "佢似乎聽唔明你講乜。" },
          { phrase: "【意想不到】（1）估唔到", example: "估唔到呢次考試咁難。" },
          { phrase: "【意想不到】（2）點知", example: "點知我搭車仲慢過你行路。" },
          { phrase: "【意想不到】（3）居然", example: "佢平時好守時，今日居然遲到。" }
        ]
      },

      // 七、練習（已依附錄三核對全部答案）
      exerciseGroups: [
        {
          title: "（一）請選出適當的粵語注音答案",
          instruction: "註：各詞普通話義為（1）形容事情嚴重或排場大；（2）浪費；（3）爸爸；（4）中年家庭婦女；（5）鋥亮。",
          type: "choice",
          items: [
            { question: "巴閉", options: ["ba¹béi³", "ba¹bei³", "ba¹bai³", "ba¹bai¹"], answer: "ba¹bei³" },
            { question: "大嘥", options: ["dai⁶sei¹", "dai³sei¹", "dai⁶sai¹", "dai³sai¹"], answer: "dai⁶sai¹" },
            { question: "爹哋", options: ["dé¹déi⁴", "dé¹di⁴", "dé¹dee⁴", "dé¹dêu⁴"], answer: "dé¹di⁴" },
            { question: "師奶", options: ["xi¹néi¹", "xi¹nei¹", "xi¹nai¹", "xi¹nai⁵"], answer: "xi¹nai¹" },
            { question: "獵獵拎", options: ["leb⁶leb⁶ling³", "lab⁶lab⁶ling³", "leb³leb³ling³", "leb³lab³ling³"], answer: "lab⁶lab⁶ling³" }
          ]
        },
        {
          title: "（二）寫出下列句子中用粵語拼音標出的詞語漢字",
          instruction: "請準確讀出句子，並在框內寫上拼音對應的詞語。",
          type: "fill-word",
          items: [
            { prompt: "（1-1）呢餐 ca⁴", answer: "茶", accept: ["茶"] },
            { prompt: "（1-2）我 yem²zo² yed¹bag³ sa¹a⁶ men¹。", answer: "飲咗一百卅呀文", accept: ["飲咗一百卅呀文", "饮咗一百卅呀文", "飲咗一百三十文", "饮咗一百三十文"] },
            { prompt: "（2）香港 déi⁶léi⁵ tiu⁴gin² 好好。", answer: "地理條件", accept: ["地理條件", "地理条件"] },
            { prompt: "（3）Ni¹go³ lei⁵bai³yed⁶ 得唔得閒呀？", answer: "呢個禮拜日", accept: ["呢個禮拜日", "呢个礼拜日"] },
            { prompt: "（4-1）我想 yêg³ néi⁵ hêu³ 大會堂", answer: "約你去", accept: ["約你去", "约你去"] },
            { prompt: "（4-2）téng¹ yem¹ngog⁶。", answer: "聽音樂", accept: ["聽音樂", "听音乐"] },
            { prompt: "（5-1）Néi⁵ gong² deg¹ ngam¹，", answer: "你講得啱", accept: ["你講得啱", "你讲得啱"] },
            { prompt: "（5-2）我唔可以 sêu¹ log⁶hêu³。", answer: "衰落去", accept: ["衰落去"] }
          ]
        },
        {
          title: "（三）請順序讀出下面幾組音標",
          instruction: "複習八組容易混淆的粵語韻母音節。",
          type: "contrast",
          pairs: [
            "ei：bei pei mei fei dei tei nei lei wei",
            "eo：zeo ceo seo yeo ngeo heo",
            "em：zem cem sem gem kem hem",
            "éng：zéng céng séng yéng géng héng",
            "ong：dong tong nong long zong cong song yong",
            "êu：dêu têu nêu lêu gêu kêu hêu",
            "ên：zên cên sên dên lên",
            "êng：zêng cêng sêng yêng gêng kêng hêng"
          ],
          items: []
        },
        {
          title: "（四）請回答下列問題",
          instruction: "試用粵語口頭回答下列各題。",
          type: "reveal",
          items: [
            { question: "你識唔識講香港話？" },
            { question: "除咗母語之外，你仲識講邊啲方言？" },
            { question: "香港人講嘅方言主要有邊啲？" },
            { question: "你對香港話嘅感覺點樣？" },
            { question: "學粵語難唔難？你覺得最難係乜嘢？" },
            { question: "學粵語，係唔係仲難過廣東人學普通話？" },
            { question: "香港話嘅詞語有乜嘢特點？" },
            { question: "你講嘢會唔會中西合璧？" },
            { question: "點解香港人咁鍾意中英夾雜？" },
            { question: "有邊啲香港詞語，你認為值得推廣到共同語？" }
          ]
        }
      ],

      // 中編無粵字辨認，留空自動隱藏
      cantoneseChars: [],

      // 八、短文朗讀（預留 20-4.mp3）
      reading: {
        title: "短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "喺香港，大多數人講嘅係廣州話，又即係粵語；不過一般人都話自己講嘅係廣東話。廣東話其實應該係包括晒廣東省之內嘅嗰啲地方方言，譬如：東莞話、汕頭話、台山話、順德（Sên⁶deg¹）話呀噉。我哋父母嗰輩，好多以前喺鄉下，講慣鄉下話，就算嚟咗香港幾呀（géi²a⁶）年，啲口音都好難改。外省人講粵語要講得正都係好唔容易。好多外地人，啱啱嚟到香港，都話好似去到另一個世界，語言完全唔可以溝通（keo¹tung¹）。就算係廣州人，都會有啲唔習慣。香港人講嘢鍾意中西合璧，又講得快，要好用心至聽得明。",
            audio: ""
          }
        ]
      }
    },

// ==================== 第 21 課：報紙（已完整填寫） ====================
    {
      id: 21,
      part: "下編",
      title: "報紙",
      pinyinTitle: "Bou³ ji²",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "啱先嚟香港嘅人，一般都會同意噉嘅睇法：香港報紙得個「多」字。",
        pinyin: "Ngam¹xin¹ lei⁴ Hêng¹gong² gé³ yen⁴, yed¹bun¹ dou¹ wui⁵ tung⁴yi³ gem² gé³ tei²fad³: Hêng¹gong² bou³ji² deg¹ go³ “do¹” ji⁶.",
        mandarin: "剛到香港的人，一般都會同意這樣的看法：香港報紙多得是。"
      },

      // 一、課文與普通話對譯（預留 21-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "俗語話齋：一百歲唔死都有新聞。",
          pinyin: "Zug⁶yu⁵ wa⁶zai¹: yed¹bag³ sêu³ m⁴ séi² dou¹ yeo⁵ sen¹men².",
          mandarin: "俗語說：活到一百歲也會碰上新鮮事。",
          audio: ""
        },
        {
          cantonese: "意思係講：而家嘅社會現象、人際關係複雜到極，",
          pinyin: "Yi³xi¹ hei⁶ gong²: yi⁴ga¹ gé³ sé⁵wui² yin⁶zêng⁶, yen⁴zei³ guan¹hei⁶ fug¹zab⁶ dou³ gig⁶,",
          mandarin: "意思是說，現在的社會現象、人際關係複雜極了，",
          audio: ""
        },
        {
          cantonese: "以至於發生乜事都有可能。",
          pinyin: "yi⁵ji³yu¹ fad³seng¹ med¹ xi⁶ dou¹ yeo⁵ ho²neng⁴.",
          mandarin: "以至於發生什麼事情都有可能。",
          audio: ""
        },
        {
          cantonese: "發生乜事，主要係通過大眾媒介去傳播，譬如講，報紙。",
          pinyin: "Fad³seng¹ med¹ xi⁶, ju²yiu³ hei⁶ tung¹guo³ dai⁶zung³ mui⁴gai³ hêu³ qun⁴bo³, péi³yu⁴ gong², bou³ji².",
          mandarin: "所發生的事，主要是通過大眾媒介去傳播，譬如說，報紙。",
          audio: ""
        },
        {
          cantonese: "啱先嚟香港嘅人，一般都會同意噉嘅睇法：香港報紙得個「多」字。",
          pinyin: "Ngam¹xin¹ lei⁴ Hêng¹gong² gé³ yen⁴, yed¹bun¹ dou¹ wui⁵ tung⁴yi³ gem² gé³ tei²fad³: Hêng¹gong² bou³ji² deg¹ go³ “do¹” ji⁶.",
          mandarin: "剛到香港的人，一般都會同意這樣的看法：香港報紙多得是。",
          audio: ""
        },
        {
          cantonese: "一多，係指種類多。中文、西文各種報紙大大話話都超過半百。",
          pinyin: "Yed¹ do¹, hei⁶ ji² zung²lêu⁶ do¹. Zung¹men⁴, Sei¹men⁴ gog³ zung² bou³ji² dai⁶dai⁶-wa⁶wa⁶ dou¹ qiu¹guo³ bun³bag³.",
          mandarin: "一多，是指種類多。中文、外文各種報紙少說也超過半百。",
          audio: ""
        },
        {
          cantonese: "二多，張數多。好似嗰啲綜合性大報，每日出成四五十張紙唔係冇噉嘅可能㗎。",
          pinyin: "Yi⁶ do¹, zêng¹sou³ do¹. Hou²qi⁵ go²di¹ zung¹heb⁶xing³ dai⁶bou³, mui⁵ yed⁶ cêd¹ séng⁴ séi³-ng⁵seb⁶ zêng¹ ji² m⁴ hei⁶ mou⁵ gem² gé³ ho²neng⁴ ga³.",
          mandarin: "二多，張數多。好像那些綜合性大報，每天印行四五十張紙一份並不是沒有可能。",
          audio: ""
        },
        {
          cantonese: "從頭睇到落尾，冇兩個鐘都唔掂。",
          pinyin: "Cung⁴teo⁴ tei² dou³ log⁶ méi⁵, mou⁵ lêng⁵ go³ zung¹ dou¹ m⁴ dim⁶.",
          mandarin: "從頭到尾看一遍，沒有兩個小時時間是不行的。",
          audio: ""
        },
        {
          cantonese: "三多，版面多，包含信息量大。",
          pinyin: "Sam¹ do¹, ban²min² do¹, bao¹hem⁴ sên³xig¹lêng⁶ dai⁶.",
          mandarin: "三多，版面多，包含信息量大。",
          audio: ""
        },
        {
          cantonese: "本地新聞、內地新聞、國際新聞，固然唔在講。",
          pinyin: "Bun²déi⁶ sen¹men⁴, noi⁶déi⁶ sen¹men⁴, guog³zei³ sen¹men⁴, gu³yin⁴ m⁴ zoi⁶ gong².",
          mandarin: "本地新聞、內地新聞、國際新聞，固然不用說。",
          audio: ""
        },
        {
          cantonese: "時事評論、風水馬經、娛樂影視，不一而足。",
          pinyin: "Xi⁴xi⁶ ping⁴lên⁶, fung¹sêu² ma⁵ging¹, yu⁴log⁶ ying²xi⁶, bed¹yed¹yi⁴zug¹.",
          mandarin: "時事評論、風水馬經、娛樂影視，不一而足。",
          audio: ""
        },
        {
          cantonese: "四多，內容多。特別要講嘅係分散喺報紙各個版面裏頭嘅專欄文化。",
          pinyin: "Séi³ do¹, noi⁶yung⁴ do¹. Deg⁶bid⁶ yiu³ gong² gé³ hei⁶ fen¹san³ hei² bou³ji² gog³ go³ ban²min² lêu⁵teo⁴ gé³ jun¹lan⁴ men⁴fa³.",
          mandarin: "四多，內容多。特別要講的是分散在報紙各個版面裏面的專欄文化。",
          audio: ""
        },
        {
          cantonese: "專欄文化基本上屬消費文化。",
          pinyin: "Jun¹lan⁴ men⁴fa³ géi¹bun²sêng⁶ sug⁶ xiu¹fei³ men⁴fa³.",
          mandarin: "專欄文化基本上屬消費文化。",
          audio: ""
        },
        {
          cantonese: "從飲食文化到情愛文化，從武俠文化到八卦新聞，",
          pinyin: "Cung⁴ yem²xig⁶ men⁴fa³ dou³ qing⁴oi³ men⁴fa³, cung⁴ mou⁵heb⁶ men⁴fa³ dou³ bad³gua³ sen¹men⁴,",
          mandarin: "從飲食文化到情愛文化，從武俠文化到逸事風聞，",
          audio: ""
        },
        {
          cantonese: "香港社會嘅生活特徵冚唪呤都包容喺呢度。",
          pinyin: "Hêng¹gong² sé⁵wui² gé³ seng¹wud⁶ deg⁶jing¹ hem⁶bang⁶lang⁶ dou¹ bao¹yung⁴ hei² ni¹dou⁶.",
          mandarin: "香港社會的生活特徵統統包容於此。",
          audio: ""
        },
        {
          cantonese: "五多，觀點多。香港政府容忍不同類型報紙嘅存在，既不干預又不支援。",
          pinyin: "Ng⁵ do¹, gun¹dim² do¹. Hêng¹gong² jing³fu² yung⁴yen² bed¹tung⁴ lêu⁶ying⁴ bou³ji² gé³ qun⁴zoi⁶, géi³ bed¹ gon¹yu⁶ yeo⁶ bed¹ ji¹wun⁴.",
          mandarin: "五多，觀點多。香港政府容忍不同類型報紙的存在，既不干預也不支援。",
          audio: ""
        },
        {
          cantonese: "噉就形成咗少有嘅「百家爭鳴」嘅局面。",
          pinyin: "Gem² zeo⁶ ying⁴xing⁴zo² xiu² yeo⁵ gé³ “bag³ ga¹ zeng¹ming⁴” gé³ gug⁶min⁶.",
          mandarin: "這樣就形成了少有的「百家爭鳴」的局面。",
          audio: ""
        },
        {
          cantonese: "六多，廣告多。搵工跳槽、旅行消遣、",
          pinyin: "Lug⁶ do¹, guong²gou³ do¹. Wen²gung¹-tiu³cou⁴, lêu⁵heng⁴ xiu¹hin²,",
          mandarin: "六多，廣告多。求職改行、旅行消遣、",
          audio: ""
        },
        {
          cantonese: "租售轉讓、徵購供應，無所不包。",
          pinyin: "zou¹seo⁶ jun²yêng⁶, jing¹geo³ gung¹ying³, mou⁴so²bed¹bao¹.",
          mandarin: "租售轉讓、徵購供應，無所不包。",
          audio: ""
        },
        {
          cantonese: "反正，報紙係商品，讀者係顧客：邊個滿足唔到顧客嘅要求就好難有生存嘅空間。",
          pinyin: "Fan²jing³, bou³ji² hei⁶ sêng¹ben², dug⁶zé² hei⁶ gu³hag³: bin¹go³ mun⁵zug¹ m⁴ dou² gu³hag³ gé³ yiu¹keo⁴ zeo⁶ hou² nan⁴ yeo⁵ seng¹qun⁴ gé³ hung¹gan¹.",
          mandarin: "反正，報紙是商品，讀者是顧客：誰滿足不了顧客的要求就很難有生存的空間。",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 21-2.mp3、21-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "俗語話齋", pinyin: "zug⁶yu⁵ wa⁶zai¹", meaning: "俗話說", audio: "" },
          { word: "……到極", pinyin: "…… dou³ gig⁶", meaning: "……極了", audio: "" },
          { word: "啱先", pinyin: "ngam¹xin¹", meaning: "剛才", audio: "" },
          { word: "得個「多」字", pinyin: "deg¹ go³ “do¹” ji⁶", meaning: "數量可觀", audio: "" },
          { word: "西文", pinyin: "Sei¹men⁴", meaning: "外文", audio: "" },
          { word: "大大話話", pinyin: "dai⁶dai⁶-wa⁶wa⁶", meaning: "少說（有）", audio: "" },
          { word: "從頭睇到落尾", pinyin: "cung⁴teo⁴ tei² dou³ log⁶ méi⁵", meaning: "從頭到尾看一遍", audio: "" },
          { word: "冇……（都）唔掂", pinyin: "mou⁵ …… (dou¹) m⁴ dim⁶", meaning: "沒有……不行", audio: "" },
          { word: "馬經", pinyin: "ma⁵ging¹", meaning: "賽馬資料", audio: "" },
          { word: "八卦新聞", pinyin: "bad³gua³ sen¹men⁴", meaning: "逸事風聞", audio: "" },
          { word: "冚唪呤", pinyin: "hem⁶bang⁶lang⁶", meaning: "統統", audio: "" },
          { word: "搵工跳槽", pinyin: "wen²gung¹-tiu³cou⁴", meaning: "求職改行", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：報業與新聞",
            layout: "grid",
            items: [
              { word: "通訊社", pinyin: "tung¹sên³sé⁵", meaning: "", audio: "" },
              { word: "報攤", pinyin: "bou³tan¹", meaning: "", audio: "" },
              { word: "報販", pinyin: "bou³fan²", meaning: "", audio: "" },
              { word: "訂報紙", pinyin: "déng⁶ bou³ji²", meaning: "", audio: "" },
              { word: "登廣告", pinyin: "deng¹ guong²gou³", meaning: "", audio: "" },
              { word: "投稿", pinyin: "teo⁴gou²", meaning: "", audio: "" },
              { word: "編輯", pinyin: "pin¹ceb¹", meaning: "", audio: "" },
              { word: "專欄作家", pinyin: "jun¹lan⁴ zog³ga¹", meaning: "", audio: "" },
              { word: "新聞人物", pinyin: "sen¹men⁴ yen⁴med²", meaning: "", audio: "" },
              { word: "政經論壇", pinyin: "jing³ging¹ lên⁶tan⁴", meaning: "", audio: "" },
              { word: "金融透視", pinyin: "gem¹yung⁴ teo³xi⁶", meaning: "", audio: "" },
              { word: "社會動向", pinyin: "sé⁵wui² dung⁶hêng³", meaning: "", audio: "" }
            ]
          },
          {
            category: "（二）句子（下編原書不設普通話對譯）",
            layout: "sentences",
            items: [
              {
                cantonese: "有人計過，香港報紙大約有成千多個專欄。",
                pinyin: "Yeo⁵ yen⁴ gei³guo³, Hêng¹gong² bou³ji² dai⁶yêg³ yeo⁵ séng⁴ qin¹ do¹ go³ jun¹lan⁴.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "唔好睇小呢啲豆腐膶咁大嘅專欄文章呀。",
                pinyin: "M⁴ hou² tei²xiu² ni¹di¹ deo⁶fu⁶yên² gem³ dai⁶ gé³ jun¹lan⁴ men⁴zêng¹ a³.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "有感而發嘅嘢唔使寫得咁複雜嘅。",
                pinyin: "Yeo⁵gem²yi⁴fad³ gé³ yé⁵ m⁴ sei² sé² deg¹ gem³ fug¹zab⁶ gé³.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "文章亦唔使有頭有尾，有自己嘅見解就得㗎喇。",
                pinyin: "Men⁴zêng¹ yig⁶ m⁴ sei² yeo⁵ teo⁴ yeo⁵ méi⁵, yeo⁵ ji⁶géi² gé³ gin³gai² zeo⁶ deg¹ ga³la³.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "只要能夠引起共鳴，讀者就會歡迎。",
                pinyin: "Ji²yiu³ neng⁴geo³ yen⁵héi² gung⁶ming⁴, dug⁶zé² zeo⁶ wui⁵ fun¹ying⁴.",
                mandarin: "",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）「俗語話齋」",
          explanation: "意為「正如俗語所說」。「正如……話齋」用於句首，表示引用某種說法或某人的說話。",
          pairs: [
            { cantonese: "正如阿陳話齋，……", mandarin: "正如小（老）陳所說的，……" }
          ]
        },
        {
          title: "（二）「啱先」",
          explanation: "副詞，意為「剛才」。注意：普通話的「剛才」可以修飾名詞，「啱先」不行，修飾名詞要用「頭先」。",
          pairs: [
            { cantonese: "啱先邊個打電話嚟呀？", mandarin: "剛才（是）誰打電話來呀？" },
            { cantonese: "佢啱先仲喺度，而家唔知去咗邊？", mandarin: "他剛才還在這裏，現在不知上哪兒去了？" },
            { cantonese: "佢唔記得頭先嘅事喇。", mandarin: "他把剛才的事忘了。" }
          ]
        },
        {
          title: "（三）「大大話話」",
          explanation: "表示約數（少說也／粗略地算）。",
          pairs: [
            { cantonese: "大大話話都使咗成千文。", mandarin: "粗略地算，也花了上千塊錢。" }
          ]
        },
        {
          title: "（四）「滿足唔到」",
          explanation: "意為「滿足不了」。「動詞＋『得到』／『唔到』」表示動作和結果可能與否。",
          pairs: [
            { cantonese: "照顧得到 ／ 照顧唔到（咁多人）。", mandarin: "照顧得了 ／ 照顧不了（那麼多人）。" },
            { cantonese: "聯繫得到 ／ 聯繫唔到（佢哋）。", mandarin: "聯繫得上 ／ 聯繫不上（他們）。" }
          ]
        }
      ],

      // 下編無語音講解（自動隱藏）
      phonetics: null,

      // 五（一）特有詞講解：語素詞
      grammar: [
        {
          title: "特有詞講解（一）：語素詞",
          explanation: "語素詞，指在粵語裏可以單用而在普通話裏不可單用的詞；相反，也有一些詞在普通話裏可以單用而在粵語裏不可單用。",
          subBlocks: [
            {
              subtitle: "1. 「話」（名詞指「話兒」，動詞指「說」）",
              pairs: [
                { cantonese: "佢嘅話你都信？", mandarin: "他的話兒你也相信？" },
                { cantonese: "佢話唔得。", mandarin: "他說不行。" }
              ]
            },
            {
              subtitle: "2. 「忍」（指「憋、忍受」）",
              pairs: [
                { cantonese: "忍住啖氣，昧落水。", mandarin: "憋着一口氣，潛入水中。" },
                { cantonese: "你咁都忍得佢嘅？", mandarin: "你竟然能忍受他這樣幹？" }
              ]
            },
            {
              subtitle: "3. 相反情況：普通話可單用而粵語不可單用（如「樂」）",
              pairs: [
                { cantonese: "佢高興到不得了。", mandarin: "他心裏樂得開了花。" }
              ]
            }
          ]
        }
      ],

      // 五（二）粵語趣談：髀
      cultureNote: {
        title: "粵語趣談：髀",
        content: "相信步入中年的廣州人還會記得這樣一首兒歌：\n「拍大髀，唱山歌，人人話我冇老婆，的起心肝娶番個。」（拍大腿，唱山歌，人人說我沒老婆，下定決心娶一個。）\n\n「髀」正是存留在粵語中的古漢語詞。《說文解字》：「髀，股也」，「股」即大腿；秦相李斯亦曾寫「彈箏搏髀而歌」。粵語中「髀」僅指大腿（小腿叫「腳骨」，如「打出腳骨」即露出小腿），亦可指動物的腿（如「大魚頭，鯇魚尾，塘蝨中間蛤乸髀」，「雞髀」、「鴨髀」、「雙髀飯」），並引申指像腿一樣的支撐部分（如「眼鏡髀」眼鏡腿兒、「狗髀架」牆壁／櫃壁三角形支架）。",
        cards: [
          { term: "我隻大髀抽筋。", mandarin: "我的大腿抽筋。" },
          { term: "女仔人家坐低唔好擘開隻髀。", mandarin: "女孩子坐着別叉開大腿。" },
          { term: "雞髀打人牙骹軟", mandarin: "吃了別人的嘴軟（「牙骹」指口腔的頜）。" },
          { term: "蚊髀點同牛髀比", mandarin: "實力相差懸殊，不可相提並論。" }
        ]
      },

      // 六、傳意項目介紹：可能（純閱讀，無音頻）
      communicative: {
        topic: "可能",
        items: [
          { phrase: "【一般可能性】（1）有可能", example: "三句鐘做齊晒啲嘢，有可能。" },
          { phrase: "【一般可能性】（2）唔係冇噉嘅可能㗎", example: "啲人等到最後一分鐘先決定，唔係冇噉嘅可能㗎。" },
          { phrase: "【較大可能性】（1）可能性都幾大下", example: "個會八月份開嘅可能性都幾大下。" },
          { phrase: "【較大可能性】（2）極之可能", example: "個會延期開，極之可能。" },
          { phrase: "【較小可能性】（1）可能性唔大", example: "個會提前開嘅可能性唔大。" },
          { phrase: "【較小可能性】（2）話唔埋", example: "個會能唔能夠如期開，都話唔埋。" },
          { phrase: "【較小可能性】（3）好難", example: "經已決定嘅嘢好難話改就改嘅。" },
          { phrase: "【不可能】（1）冇乜可能", example: "咁短時間約齊晒啲人，冇乜可能嘅噃。" },
          { phrase: "【不可能】（2）你就想", example: "五百文就搞掂呢條數，你就想。" },
          { phrase: "【不可能】（3）講笑搵第樣", example: "臨時又變，講笑搵第樣。" }
        ]
      },

      // 七、會話聆聽練習（預留 21-4.mp3 時間軸）
      listening: {
        title: "七、會話聆聽練習",
        fullAudio: "",
        groups: [
          {
            title: "會話（一）",
            lines: [
              { speaker: "甲", text: "你睇開乜嘢報紙㗎？", audio: "" },
              { speaker: "乙", text: "《成報》，你呢？", audio: "" },
              { speaker: "甲", text: "《明報》。點解你鍾意睇《成報》嘅？", audio: "" },
              { speaker: "乙", text: "追佢啲專欄小說囉。你又點解鍾意睇《明報》嘅？", audio: "" },
              { speaker: "甲", text: "佢逢星期三有「時事追擊」。我好鍾意呢個版㗎。", audio: "" },
              { speaker: "乙", text: "哦，「時事追擊」，我耐唔中會瞄下，都幾好㗎。", audio: "" },
              { speaker: "甲", text: "係呀。我鍾意睇啲有深度嘅現實報導，從中可以形成自己嘅觀點。", audio: "" },
              { speaker: "乙", text: "噉又係。", audio: "" }
            ]
          },
          {
            title: "會話（二）",
            lines: [
              { speaker: "甲", text: "我成盤生意喺內地，梗係睇《文匯報》。", audio: "" },
              { speaker: "乙", text: "貼士多呀？", audio: "" },
              { speaker: "甲", text: "冇錯。大嘅唔講，後日有冇直通車飛上廣州呀，你睇「文匯」咪知囉。", audio: "" },
              { speaker: "乙", text: "真係乜都有？", audio: "" },
              { speaker: "甲", text: "我唔敢講乜都有，但係，你知啦，同內地做生意，資料動態掌握得越多梗係越好㗎。", audio: "" },
              { speaker: "乙", text: "唔係淨係睇「文匯」咋呀？", audio: "" },
              { speaker: "甲", text: "除咗「文匯」，我每日仲要睇多三兩份報紙嘅。", audio: "" },
              { speaker: "乙", text: "香港就勝在信息靈通。", audio: "" }
            ]
          }
        ]
      },

      // 九、討論（透過現有 reveal 卡片組呈現）
      exerciseGroups: [
        {
          title: "九、討論",
          instruction: "結合本課內容，試用粵語口頭回答及討論下列問題。",
          type: "reveal",
          items: [
            { question: "講講你睇開邊份報紙？" },
            { question: "你鍾意睇佢裏頭嘅邊版？" },
            { question: "點解呢？" }
          ]
        }
      ],

      // 下編無粵字辨認，留空自動隱藏
      cantoneseChars: [],

      // 八、短文朗讀（預留 21-5.mp3）
      reading: {
        title: "八、短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "香港到底有幾多間報紙，各方統計不一。而且，點先至算係份報紙，講法亦不一。譬如講，馬經影視之類，你話係唔係報紙吖？總之，綜合各方嘅講法，香港每日嘅報紙發行量係喺二百萬至三百萬份之間。即係話，兩三個人就有份報紙。噉嚟睇，報業嘅競爭咪話唔激烈。激烈競爭嘅最大目標就係爭取最大嘅發行量。道理好簡單，發行量越大就越有人幫襯（bong¹cen³）你賣廣告，廣告賣得越多，利潤（léi⁶yên⁶）就越大。而香港報紙嘅收入，廣告一般要佔一半以上。擴大發行量，主要係靠內容吸引讀者，尤其係靠嗰啲同讀者嘅品味相符合、同讀者嘅生活息息相關嘅內容。於是乎，為咗搲料（wé²liu²），為咗搶先（cêng²xin¹）登出獨家新聞，啲記者夠晒辛苦，左撲右撲（zo²pog¹yeo⁶pog¹），由早撲到晚。無他，喺香港，報紙係商品，報館係企業，佢只能夠喺競爭中求生存，求發展。",
            audio: ""
          }
        ]
      }
    },

    // ==================== 第 22 課：交通運輸（已完整填寫） ====================
    {
      id: 22,
      part: "下編",
      title: "交通運輸",
      pinyinTitle: "Gao¹ tung¹ wen⁶ xu¹",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "香港嘅公共交通主要靠地鐵同埋巴士，仲有電車同渡海小輪。",
        pinyin: "Hêng¹gong² gé³ gung¹gung⁶ gao¹tung¹ ju²yiu³ kao³ déi⁶tid³ tung⁴mai⁴ ba¹xi², zung⁶ yeo⁵ din⁶cé¹ tung⁴ dou⁶hoi² xiu²lên⁴.",
        mandarin: "香港的公共交通主要靠地鐵和公共汽車，還有電車和渡海小輪。"
      },

      // 一、課文與普通話對譯（預留 22-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "香港係彈丸之地。",
          pinyin: "Hêng¹gong² hei⁶ dan⁶yun²ji¹déi⁶.",
          mandarin: "香港是彈丸之地。",
          audio: ""
        },
        {
          cantonese: "揸架車喺港島兜個𡃈都唔使一個鐘。",
          pinyin: "Za¹ ga³ cé¹ hei² gong²dou² deo¹ go³ kuag¹ dou¹ m⁴ sei² yed¹ go³ zung¹.",
          mandarin: "駕車在港島兜個圈子用不了一個小時。",
          audio: ""
        },
        {
          cantonese: "之不過，全港人口密度每平方公里拉勻嚟計有成七八千人。",
          pinyin: "Ji¹bed¹guo³, qun⁴gong² yen⁴heo² med⁶dou⁶ mui⁵ ping⁴fong¹ gung¹léi⁵ lai¹wen⁴ lei⁴ gei³ yeo⁵ xing⁴ ced¹-bad³ qin¹ yen⁴.",
          mandarin: "不過，全港人口密度每平方公里平均就有七八千人。",
          audio: ""
        },
        {
          cantonese: "再加上香港人素以節奏快見稱，",
          pinyin: "Zoi³ ga¹sêng⁵ Hêng¹gong²yen⁴ sou³ yi⁵ jid³zeo³ fai³ gin³qing¹,",
          mandarin: "再加上香港人素以節奏快見稱，",
          audio: ""
        },
        {
          cantonese: "佢哋對交通運輸嘅需求就特別高。",
          pinyin: "kêu⁵déi⁶ dêu³ gao¹tung¹ wen⁶xu¹ gé³ sêu¹keo⁴ zeo⁶ deg⁶bid⁶ gou¹.",
          mandarin: "他們對交通運輸的需求就特別高。",
          audio: ""
        },
        {
          cantonese: "除咗私家車之外，公共交通主要靠幾乎伸展到全港每個角落嘅地鐵同埋巴士。",
          pinyin: "Cêu⁴zo² xi¹ga¹cé¹ ji¹ngoi⁶, gung¹gung⁶ gao¹tung¹ ju²yiu³ kao³ géi¹fu⁴ sen¹jin² dou³ qun⁴gong² mui⁵ go³ gog³log⁶ gé³ déi⁶tid³ tung⁴mai⁴ ba¹xi².",
          mandarin: "除了私人小轎車之外，公共交通主要靠差不多伸展到全港每一個角落的地鐵和公共汽車。",
          audio: ""
        },
        {
          cantonese: "仲有電車同渡海小輪，雖然慢啲，但都好方便㗎。",
          pinyin: "Zung⁶ yeo⁵ din⁶cé¹ tung⁴ dou⁶hoi² xiu²lên⁴, sêu¹yin⁴ man⁶ di¹, dan⁶ dou¹ hou² fong¹bin⁶ ga³.",
          mandarin: "還有電車和渡海小輪，雖然速度慢點兒，卻相當方便。",
          audio: ""
        },
        {
          cantonese: "但係，方便得嚟亦問題多多。",
          pinyin: "Dan⁶hei⁶, fong¹bin⁶ deg¹lei⁴ yig⁶ men⁶tei⁴ do¹do¹.",
          mandarin: "可是，方便之餘也造成諸多問題。",
          audio: ""
        },
        {
          cantonese: "其中最突出嘅就係塞車。",
          pinyin: "Kéi⁴zung¹ zêu³ ded⁶cêd¹ gé³ zeo⁶ hei⁶ seg¹cé¹.",
          mandarin: "其中最突出的就是堵車。",
          audio: ""
        },
        {
          cantonese: "每日返工放工嘅高峰時間，好多地方嘅車直情好似蟻躝噉行。",
          pinyin: "Mui⁵ yed⁶ fan¹gung¹ fong³gung¹ gé³ gou¹fung¹ xi⁴gan³, hou² do¹ déi⁶fong¹ gé³ cé¹ jig⁶qing⁴ hou²qi⁵ ngei⁵lan¹ gem² hang⁴.",
          mandarin: "每天上下班的高峰時間，許多地方的車子簡直像螞蟻般爬行。",
          audio: ""
        },
        {
          cantonese: "如果撞啱有乜交通意外，甚至乎天雨路滑嗰陣，",
          pinyin: "Yu⁴guo² zong⁶ngam¹ yeo⁵ med¹ gao¹tung¹ yi³ngoi⁶, sem⁶ji³fu⁴ tin¹yu⁵-lou⁶wad⁶ go²zen²,",
          mandarin: "如果碰上發生什麼交通事故，甚至在雨天路滑的時候，",
          audio: ""
        },
        {
          cantonese: "成個地區就打晒困籠，簡直郁不得其正。",
          pinyin: "séng⁴ go³ déi⁶kêu¹ zeo⁶ da²sai³ kuen³lung², gan²jig⁶ yug¹ bed¹ deg¹ kéi⁴ jing³.",
          mandarin: "整個地區就嚴重堵塞，車子簡直動彈不得。",
          audio: ""
        },
        {
          cantonese: "對外嘅交通，講起上嚟就架勢咯。",
          pinyin: "Dêu³ngoi⁶ gé³ gao¹tung¹, gong² héi² sêng⁵lei⁴ zeo⁶ ga³sei³ lo³.",
          mandarin: "對外的交通，看起來真了不起。",
          audio: ""
        },
        {
          cantonese: "憑藉住優良嘅地理位置，香港嘅海運、陸運、空運，都非常之發達。",
          pinyin: "Peng⁴jig⁶ju⁶ yeo¹lêng⁴ gé³ déi⁶léi⁵ wei⁶ji³, Hêng¹gong² gé³ hoi²wen⁶, lug⁶wen⁶, hung¹wen⁶, dou¹ féi¹sêng⁴ ji¹ fad³dad⁶.",
          mandarin: "憑藉着優良的地理位置，香港的海運、陸運、空運都非常發達。",
          audio: ""
        },
        {
          cantonese: "海運嚟講，香港貨櫃碼頭嘅吞吐量連年世界第一。",
          pinyin: "Hoi²wen⁶ lei⁴ gong², Hêng¹gong² fo³guei⁶ ma⁵teo⁴ gé³ ten¹tou³lêng⁶ lin⁴nin⁴ sei³gai³ dei⁶-yed¹.",
          mandarin: "海運來講，香港貨櫃碼頭的吞吐量連年世界第一。",
          audio: ""
        },
        {
          cantonese: "陸運嚟講，本港往返深圳、廣州嘅直通火車、直通巴士日日都開成百幾班。",
          pinyin: "Lug⁶wen⁶ lei⁴ gong², bun²gong² wong⁵fan² Sem¹zen³, Guong²zeo¹ gé³ jig⁶tung¹ fo²cé¹, jig⁶tung¹ ba¹xi² yed⁶yed⁶ dou¹ hoi¹ séng⁴ bag³ géi² ban¹.",
          mandarin: "陸運來說，本港往返深圳、廣州的直通火車、直通巴士天天都有百多個班次。",
          audio: ""
        },
        {
          cantonese: "空運嚟講，香港雖然淨係得一個機場，",
          pinyin: "Hung¹wen⁶ lei⁴ gong², Hêng¹gong² sêu¹yin⁴ jing⁶hei⁶ deg¹ yed¹ go³ géi¹cêng⁴,",
          mandarin: "空運來說，香港雖然只有一個機場，",
          audio: ""
        },
        {
          cantonese: "平均每個鐘頭都有幾十個航班升降。",
          pinyin: "ping⁴guen¹ mui⁵ go³ zung¹teo⁴ dou¹ yeo⁵ géi²seb⁶ go³ hong⁴ban¹ xing¹gong³.",
          mandarin: "平均每個小時卻有幾十個航班升降。",
          audio: ""
        },
        {
          cantonese: "同全世界差唔多兩百個城市保持直接嘅聯繫。",
          pinyin: "Tung⁴ qun⁴ sei³gai³ ca¹m⁴do¹ lêng⁵bag³ go³ xing⁴xi⁵ bou²qi⁴ jig⁶jib³ gé³ lün⁴hei⁶.",
          mandarin: "跟全世界差不多二百個城市保持直接的聯繫。",
          audio: ""
        },
        {
          cantonese: "可以講，香港嘅成功同佢高效率嘅交通運輸係分唔開嘅。",
          pinyin: "Ho²yi⁵ gong², Hêng¹gong² gé³ xing⁴gung¹ tung⁴ kêu⁵ gou¹ hao⁶lêd² gé³ gao¹tung¹ wen⁶xu¹ hei⁶ fen¹ m⁴ hoi¹ gé³.",
          mandarin: "可以說，香港的成功跟她高效率的交通運輸是分不開的。",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 22-2.mp3、22-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "揸車", pinyin: "za¹cé¹", meaning: "駕駛（汽車）", audio: "" },
          { word: "兜個𡃈", pinyin: "deo¹ go³ kuag¹", meaning: "兜個圈子", audio: "" },
          { word: "唔使", pinyin: "m⁴ sei²", meaning: "不用；用不了", audio: "" },
          { word: "之不過", pinyin: "ji¹bed¹guo³", meaning: "不過", audio: "" },
          { word: "私家車", pinyin: "xi¹ga¹cé¹", meaning: "私人小轎車", audio: "" },
          { word: "角落頭", pinyin: "gog³log⁶teo²", meaning: "角落", audio: "" },
          { word: "三鐵", pinyin: "sam¹-tid³", meaning: "指地下鐵路、輕便鐵路和電氣化火車", audio: "" },
          { word: "（……）得嚟", pinyin: "(……) deg¹lei⁴", meaning: "（……）之餘", audio: "" },
          { word: "直情", pinyin: "jig⁶qing⁴", meaning: "簡直（表示強調）", audio: "" },
          { word: "好似蟻躝噉行", pinyin: "hou²qi⁵ ngei⁵lan¹ gem² hang⁴", meaning: "像螞蟻般爬行", audio: "" },
          { word: "撞啱", pinyin: "zong⁶ngam¹", meaning: "碰上", audio: "" },
          { word: "天雨路滑", pinyin: "tin¹yu⁵-lou⁶wad⁶", meaning: "雨天路滑", audio: "" },
          { word: "打困籠", pinyin: "da²kuen³lung²", meaning: "嚴重堵塞（指交通）", audio: "" },
          { word: "郁不得其正", pinyin: "yug¹ bed¹ deg¹ kéi⁴ jing³", meaning: "動彈不得", audio: "" },
          { word: "架勢", pinyin: "ga³sei³", meaning: "了不起", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：交通與道路",
            layout: "grid",
            items: [
              { word: "紅燈", pinyin: "hung⁴deng¹", meaning: "", audio: "" },
              { word: "綠燈", pinyin: "lug⁶deng¹", meaning: "", audio: "" },
              { word: "衝紅燈", pinyin: "cung¹ hung⁴deng¹", meaning: "", audio: "" },
              { word: "路障", pinyin: "lou⁶zêng³", meaning: "", audio: "" },
              { word: "泊車", pinyin: "pag³cé¹", meaning: "", audio: "" },
              { word: "雪糕筒", pinyin: "xud³gou¹tung²", meaning: "", audio: "" },
              { word: "交通警", pinyin: "gao¹tung¹ging²", meaning: "", audio: "" },
              { word: "救傷車", pinyin: "geo³sêng¹cé¹", meaning: "", audio: "" },
              { word: "行人路", pinyin: "hang⁴yen⁴lou⁶", meaning: "", audio: "" },
              { word: "紅色小巴", pinyin: "hung⁴xig¹ xiu²ba¹", meaning: "", audio: "" },
              { word: "綠色小巴", pinyin: "lug⁶xig¹ xiu²ba¹", meaning: "", audio: "" },
              { word: "冷氣巴", pinyin: "lang⁵héi³ba¹", meaning: "", audio: "" }
            ]
          },
          {
            category: "（二）句子（下編原書不設普通話對譯）",
            layout: "sentences",
            items: [
              {
                cantonese: "山頂纜車係來往山頂同中區嘅有軌纜車。",
                pinyin: "San¹déng² lam⁶cé¹ hei⁶ loi⁴wong⁵ san¹déng² tung⁴ Zung¹kêu¹ gé³ yeo⁵guei² lam⁶cé¹.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "喺一八八八年開始通車，到而家一百歲有多咯。",
                pinyin: "Hei² yed¹-bad³-bad³-bad³ nin⁴ hoi¹qi² tung¹cé¹, dou³ yi⁴ga¹ yed¹bag³ sêu³ yeo⁵do¹ lo³.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "佢日日由朝到晚載住一批批乘客上山落山。",
                pinyin: "Kêu⁵ yed⁶yed⁶ yeo⁴ jiu¹ dou³ man⁵ zoi³ju⁶ yed¹ pei¹ pei¹ xing⁴hag³ sêng⁵san¹ log⁶san¹.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "由下面嘅中區花園道一直上到山頂。",
                pinyin: "Yeo⁴ ha⁶min⁶ gé³ Zung¹kêu¹ Fa¹yun⁴ Dou⁶ yed¹jig⁶ sêng⁵ dou³ san¹déng².",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "全程十幾公里，行車十零分鐘，中途分五六個站。",
                pinyin: "Qun⁴qing⁴ seb⁶ géi² gung¹léi⁵, hang⁴cé¹ seb⁶ léng⁴ fen¹zung¹, zung¹tou⁴ fen¹ ng⁵-lug⁶ go³ zam⁶.",
                mandarin: "",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）「問題多多」",
          explanation: "問題成堆。「多多」後隨名詞表示數量大，而且各種各樣。",
          pairs: [
            { cantonese: "佢每次遲到都係理由多多。", mandarin: "他每次遲到都有大堆理由的。" }
          ]
        },
        {
          title: "（二）「撞啱」",
          explanation: "十分湊巧地（發生某事）。",
          pairs: [
            { cantonese: "琴晚佢撞啱出咗街，接唔到我嘅電話。", mandarin: "不巧他昨晚出了門，沒接到我的電話。" },
            { cantonese: "我去到佢哋屋企，撞啱佢哋喺度食飯，真係唔好意思。", mandarin: "我上他們那兒去，碰上他們正吃飯，真是有點兒尷尬。" }
          ]
        },
        {
          title: "（三）「甚至乎」",
          explanation: "甚至。粵語中保留着某些古漢語虛化成分，此為一例。",
          pairs: [
            { cantonese: "佢乜都食，甚至乎蝸牛都食。", mandarin: "他什麼都吃，連蝸牛也吃。" },
            { cantonese: "琴晚我哋成班人唱卡拉 OK，甚至乎平日唔多出聲嘅阿娟都唱埋一份。", mandarin: "昨晚我們一夥兒唱卡拉 OK，連平時不愛作聲的阿娟都來湊熱鬧。" }
          ]
        },
        {
          title: "（四）「郁不得其正」",
          explanation: "怎麼努力也動彈不得。",
          pairs: [
            { cantonese: "佢畀度門夾住，郁不得其正。", mandarin: "他被那道門夾住，動彈不得。" },
            { cantonese: "咁多人逼喺架巴士度，個個都郁不得其正。", mandarin: "那麼多人擠在公共汽車裏面，誰也動彈不了。" }
          ]
        },
        {
          title: "（五）「得」",
          explanation: "只有。用作限制事物的數量。",
          pairs: [
            { cantonese: "屋企得佢一個人。", mandarin: "家裏只有他一個人。" },
            { cantonese: "我個袋得三百文。", mandarin: "我口袋裏只有三百塊。" }
          ]
        }
      ],

      // 下編無語音講解（自動隱藏）
      phonetics: null,

      // 五（一）特有詞講解：南北詞
      grammar: [
        {
          title: "南北詞",
          explanation: "「南北詞」指那些由同義單音字構成的並列式雙音詞在具體運用中分拆單用時，粵語跟普通話所選用的不同：在「AB」式當中，一種情況是粵語取 A 而普通話取 B，另一種情況則相反。有些雙音詞雖不能跟分拆開的單義字互相替換使用，但這種南北方言各取一字的現象同樣明顯。",
          subBlocks: [
            {
              subtitle: "1. 粵語取前字（A），普通話取後字（B）",
              desc: "如「驚慌」（同類還有「溶化」）、「計算」：",
              pairs: [
                { cantonese: "定啲嚟，唔好驚。", mandarin: "沉住氣，不要慌。" },
                { cantonese: "計下條數睇下啱唔啱。", mandarin: "算算這筆賬看看對不對。" }
              ]
            },
            {
              subtitle: "2. 粵語取後字（B），普通話取前字（A）",
              desc: "如「躲避」（同類還有「堵塞」）、「碰撞」：",
              pairs: [
                { cantonese: "啲人企晒喺度避雨。", mandarin: "人們都站在那兒躲雨。" },
                { cantonese: "我琴日就喺呢度撞到佢。", mandarin: "我昨天就是在這兒碰見他。" }
              ]
            }
          ]
        }
      ],

      // 五（二）粵語趣談：「有冇搞錯」（六項言域改為卡片呈現）
      cultureNote: {
        title: "「有冇搞錯」",
        content: "粵語十分傳神，相當數量的句子都少不了種種話語成分（語氣詞或話語標記），離開特定情景往往不好對譯成恰當得體的共同語。「有冇搞錯」在大多數情況下並不跟「弄錯了吧」對等，以下姑且將其語用內容分成六項言域以供參考：",
        cards: [
          {
            term: "善意提示",
            desc: "個會九點先開，你咁早就到，有冇搞錯。",
            example: "對譯：會議九點才開，你那麼早就到，沒必要吧。"
          },
          {
            term: "輕度不滿",
            desc: "約好九點㗎啦，你而家成十點至到，有冇搞錯。",
            example: "對譯：都約好九點，你現在差不多十點才到，你幹嗎呢？"
          },
          {
            term: "中度不滿",
            desc: "大家都到齊，得你一個冇到，有冇搞錯。",
            example: "對譯：大家都來了，就你沒來，真寒碜。"
          },
          {
            term: "嚴重不滿",
            desc: "我同你講過幾多次啦，你仲係遲到，有冇搞錯！",
            example: "對譯：我跟你說過多少次了，你還是遲到，什麼毛病！"
          },
          {
            term: "嘲諷口吻",
            desc: "佢咁嘅水準去參加選美，有冇搞錯。",
            example: "對譯：她這樣的水平也參加選美，不害臊。"
          },
          {
            term: "嚴厲批評",
            desc: "咁嘅說話都講得出口，有冇搞錯！",
            example: "對譯：這樣的話也能說出來，去你的！"
          }
        ]
      },

      // 六、傳意項目介紹：必須及無須（純閱讀，無音頻）
      communicative: {
        topic: "必須及無須",
        items: [
          { phrase: "【必須 · 事實／情理必要】（1）一定要", example: "你一定要喺四點鐘之前返嚟。" },
          { phrase: "【必須 · 事實／情理必要】（2）應該", example: "你應該回番封信畀佢。" },
          { phrase: "【必須 · 較強必要性】（1）唔好唔（……）", example: "你唔好唔記得打個電話畀我呀。" },
          { phrase: "【必須 · 較強必要性】（2）有咁嘅必要", example: "趁未認真塞車嗰陣走人，實在有咁嘅必要。" },
          { phrase: "【必須 · 任何選擇同樣必要】（1）點（……）都", example: "你點都要睇下醫生至好呀。" },
          { phrase: "【必須 · 任何選擇同樣必要】（2）唔理（……）都", example: "唔理坐車定坐船，佢都要喺聽朝早趕番香港。" },
          { phrase: "【必須 · 沒有選擇餘地】（1）惟有", example: "今日嘅車飛賣晒，惟有買聽日嘅。" },
          { phrase: "【必須 · 沒有選擇餘地】（2）冇法子至（……）", example: "前面塞車塞到冚晒，我冇法子至揀呢條路行啫。" },
          { phrase: "【無須 · 事實／情理無須】（1）唔使", example: "你唔使親自嚟嘅，搵人代辦都可以。" },
          { phrase: "【無須 · 事實／情理無須】（2）冇咁嘅必要", example: "仲有成個月先去，咁早就買定晒啲飛，冇咁嘅必要。" },
          { phrase: "【無須 · 不必干涉限制】（1）隨便", example: "隨便去邊度都得。" },
          { phrase: "【無須 · 不必干涉限制】（2）由得（你）", example: "去唔去，由得你（佢）。" }
        ]
      },

      // 七、會話聆聽練習（預留 22-4.mp3 時間軸）
      listening: {
        title: "七、會話聆聽練習",
        fullAudio: "",
        groups: [
          {
            title: "會話（一）",
            lines: [
              { speaker: "甲", text: "考牌考成點呀？", audio: "" },
              { speaker: "乙", text: "得咗，算係夠運喇。", audio: "" },
              { speaker: "甲", text: "噉咪係要賀一賀？", audio: "" },
              { speaker: "乙", text: "冇問題，預咗你㗎嘞。", audio: "" },
              { speaker: "甲", text: "買咗車未呀？", audio: "" },
              { speaker: "乙", text: "買咗架二手車揸下先。", audio: "" },
              { speaker: "甲", text: "啱，揸車唔難，但係要揸熟架車，有道路意識就唔容易㗎。", audio: "" },
              { speaker: "乙", text: "我知嘞，安全第一吖嘛。", audio: "" }
            ]
          },
          {
            title: "會話（二）",
            lines: [
              { speaker: "甲", text: "你張機票搞掂未呀？", audio: "" },
              { speaker: "乙", text: "去程就有，回程候補。", audio: "" },
              { speaker: "甲", text: "嘩，噉你走唔走得成㗎。", audio: "" },
              { speaker: "乙", text: "連我自己都唔知。", audio: "" },
              { speaker: "甲", text: "第次你要早啲攞機位至得呀。", audio: "" },
              { speaker: "乙", text: "點鬼知咁爆棚㗎。", audio: "" },
              { speaker: "甲", text: "去澳洲幾時都係咁爆棚㗎啦。", audio: "" },
              { speaker: "乙", text: "而家冇計（mou⁵gei²）嘞，惟有一個「等」字。", audio: "" }
            ]
          }
        ]
      },

      // 九、討論
      exerciseGroups: [
        {
          title: "九、討論",
          instruction: "結合本課內容，試用粵語口頭回答及討論下列問題。",
          type: "reveal",
          items: [
            { question: "你返工嗰陣坐開邊種交通工具㗎？" },
            { question: "你鍾意坐巴士定係地鐵？" },
            { question: "塞車大家都怕怕，你有乜嘢改善嘅意見呢？" }
          ]
        }
      ],

      // 下編無粵字辨認，留空自動隱藏
      cantoneseChars: [],

      // 八、短文朗讀（預留 22-5.mp3）
      reading: {
        title: "八、短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "香港係東南亞最大嘅貿易港口。工商金融嘅活動十分之頻繁（pen⁴fan⁴）、活躍（wud⁶yêg⁶），而香港人又素以節奏快、效率高見稱，因此對於交通運輸嘅需求特別高。事實上，香港無論對內同對外嘅交通都好發達，交通設施相當先進。市內公共交通四通八達，服務手段之多、服務時間之長、服務費用之低廉（dei¹lim⁴）、服務管理之有效，連世界上好多先進國家都及唔上。對外交通，海運又好、陸運又好、空運又好，都日見頻繁。香港喺全世界貨櫃港中高踞首位。往返中國內地嘅陸運有增無減，而航空嘅直航航線連接住世界七十幾個大城市。可以噉講，香港嘅地理位置同經濟模式（mou⁴xig¹）決定咗佢必須大力發展交通運輸先至能夠生存落去。",
            audio: ""
          }
        ]
      }
    },

    // ==================== 第 23 課：海洋公園（已完整填寫） ====================
    {
      id: 23,
      part: "下編",
      title: "海洋公園",
      pinyinTitle: "Hoi² yêng⁴ gung¹ yun²",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "海洋公園喺七十年代中開放營業。",
        pinyin: "Hoi²yêng⁴ Gung¹yun² hei² ced¹seb⁶ nin⁴doi⁶ zung¹ hoi¹fong³ ying⁴yib⁶.",
        mandarin: "海洋公園在七十年代中開放營業。"
      },

      // 一、課文與普通話對譯（預留 23-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "嚟香港嘅遊客無論係嚟度假定係嚟公幹，",
          pinyin: "Lei⁴ Hêng¹gong² gé³ yeo⁴hag³ mou⁴lên⁶ hei⁶ lei⁴ dou⁶ga³ ding⁶hei⁶ lei⁴ gung¹gon³,",
          mandarin: "到香港來的遊客，無論是來度假還是辦理公事，",
          audio: ""
        },
        {
          cantonese: "都會畀呢度優美嘅旅遊環境所吸引。",
          pinyin: "dou¹ wui⁵ béi² ni¹dou⁶ yeo¹méi⁵ gé³ lêu⁵yeo⁴ wan⁴ging² so² keb¹yen⁵.",
          mandarin: "都會給這裏優美的旅遊環境所吸引。",
          audio: ""
        },
        {
          cantonese: "查實香港嘅旅遊環境大致上可分為港市風情，",
          pinyin: "Ca⁴sed⁶ Hêng¹gong² gé³ lêu⁵yeo⁴ wan⁴ging² dai⁶ji³sêng⁶ ho² fen¹wei⁴ gong²xi⁵ fung¹qing⁴,",
          mandarin: "其實，香港的旅遊環境大致上可分為港市風情、",
          audio: ""
        },
        {
          cantonese: "名勝古蹟，文化旅遊，海灣泳灘，",
          pinyin: "ming⁴xing³ gu²jig¹, men⁴fa³ lêu⁵yeo⁴, hoi²wan¹ wing⁶tan¹,",
          mandarin: "名勝古蹟、文化旅遊、海濱浴場、",
          audio: ""
        },
        {
          cantonese: "郊野風光同埋離島遊蹤等方面。",
          pinyin: "gao¹yé⁵ fung¹guong¹ tung⁴mai⁴ léi⁴dou² yeo⁴zung¹ deng² fong¹min⁶.",
          mandarin: "郊野風光和離島遊蹤等方面。",
          audio: ""
        },
        {
          cantonese: "譬如講，內地自由行抑或跟團嘅人士，",
          pinyin: "Péi³yu⁴ gong², noi⁶déi⁶ ji⁶yeo⁴heng⁴ yig¹wag⁶ gen¹ tün⁴ gé³ yen⁴xi⁶,",
          mandarin: "譬如說，內地自由行或者跟團的人士，",
          audio: ""
        },
        {
          cantonese: "實會有選擇噉睇勻晒呢六個方面。",
          pinyin: "sed⁶ wui⁵ yeo⁵ xun²zag⁶ gem² tei²wen⁴sai³ ni¹ lug⁶ go³ fong¹min⁶.",
          mandarin: "一定會有選擇地領略一番這六個方面的風味。",
          audio: ""
        },
        {
          cantonese: "其中，海洋公園、淺水灣、大嶼山寶蓮寺嘅天壇大佛更加係必遊之地。",
          pinyin: "Kéi⁴zung¹, Hoi²yêng⁴ Gung¹yun², Qin²sêu² Wan¹, Dai⁶yu⁴ San¹ Bou²lin⁴ Ji² gé³ Tin¹tan⁴ dai⁶fed⁶ geng³ga¹ hei⁶ bid¹ yeo⁴ ji¹ déi⁶.",
          mandarin: "其中，海洋公園、淺水灣、大嶼山寶蓮寺的天壇大佛更是必遊之地。",
          audio: ""
        },
        {
          cantonese: "海洋公園喺七十年代中開放營業，",
          pinyin: "Hoi²yêng⁴ Gung¹yun² hei² ced¹seb⁶ nin⁴doi⁶ zung¹ hoi¹fong³ ying⁴yib⁶,",
          mandarin: "海洋公園在七十年代中開放營業，",
          audio: ""
        },
        {
          cantonese: "目的係：一嚟向遊客提供一個具有園林勝景嘅娛樂天地，",
          pinyin: "mug⁶dig¹ hei⁶: yed¹ lei⁴ hêng³ yeo⁴hag³ tei⁴gung¹ yed¹ go³ gêu⁶yeo⁵ yun⁴lem⁴ xing³ging² gé³ yu⁴log⁶ tin¹déi⁶,",
          mandarin: "目的是：一來向遊客提供一個具有園林勝景的娛樂天地，",
          audio: ""
        },
        {
          cantonese: "二嚟係向佢哋展示環境保護同動物保育嘅趣味性。",
          pinyin: "yi⁶ lei⁴ hei⁶ hêng³ kêu⁵déi⁶ jin²xi⁶ wan⁴ging² bou²wu⁶ tung⁴ dung⁶med⁶ bou²yug⁶ gé³ cêu³méi⁶xing³.",
          mandarin: "二來是向他們展示環境保護和動物保育的趣味性。",
          audio: ""
        },
        {
          cantonese: "海洋公園環山而建，分山上、山下兩部分。",
          pinyin: "Hoi²yêng⁴ Gung¹yun² wan⁴san¹ yi⁴ gin³, fen¹ san¹sêng⁶, san¹ha⁶ lêng⁵ bou⁶fen⁶.",
          mandarin: "海洋公園環山而建，分山上、山下兩部分。",
          audio: ""
        },
        {
          cantonese: "兩部分之間遊客可以坐高空吊車往返，十分過癮。",
          pinyin: "Lêng⁵ bou⁶fen⁶ ji¹gan¹ yeo⁴hag³ ho²yi⁵ co⁵ gou¹hung¹ diu³cé¹ wong⁵fan², seb⁶fen¹ guo³yen⁵.",
          mandarin: "兩部分之間遊客可以乘高空吊車往返，十分刺激。",
          audio: ""
        },
        {
          cantonese: "山上值得一遊嘅包括以海洋動物為主題嘅海洋天地。",
          pinyin: "San¹sêng⁶ jig⁶deg¹ yed¹ yeo⁴ gé³ bao¹kud³ yi⁵ hoi²yêng⁴ dung⁶med⁶ wei⁴ ju²tei⁴ gé³ hoi²yêng⁴ tin¹déi⁶.",
          mandarin: "山上值得一遊的包括以海洋動物為主題的海洋天地。",
          audio: ""
        },
        {
          cantonese: "嗰度唔單止有海洋劇場，一家大細齊齊睇海豚表演，",
          pinyin: "Go²dou⁶ m⁴dan¹ji² yeo⁵ hoi²yêng⁴ kég⁶cêng⁴, yed¹ ga¹ dai⁶sei³ cei⁴cei⁴ tei² hoi²tün⁴ biu²yin²,",
          mandarin: "那裏不僅有海洋劇場，一家大小一起看海豚表演，",
          audio: ""
        },
        {
          cantonese: "仲有機動遊戲可以玩。",
          pinyin: "zung⁶ yeo⁵ géi¹dung⁶ yeo⁴hei³ ho²yi⁵ wan².",
          mandarin: "還有機動遊戲可以玩兒。",
          audio: ""
        },
        {
          cantonese: "你夠膽咪坐上瘋狂過山車，嚇自己一餐死。",
          pinyin: "Néi⁵ geo³dam² mei⁶ co⁵sêng⁵ fung¹kuong⁴ guo³san¹cé¹, hag³ ji⁶géi² yed¹ can¹ séi².",
          mandarin: "你膽子大可以登上瘋狂過山車，嚇自己半死。",
          audio: ""
        },
        {
          cantonese: "山下入口處有海洋奇觀水族館，養養埋埋 5000 條五顏六色嘅魚。",
          pinyin: "San¹ha⁶ yeb⁶heo² qu³ yeo⁵ Hoi²yêng⁴ Kéi⁴gun¹ Sêu²zug⁶gun², yêng⁵yêng⁵-mai⁴mai⁴ ng⁵qin¹ tiu⁴ ng⁵ngan⁴-lug⁶xig¹ gé³ yu².",
          mandarin: "山下入口處有海洋奇觀水族館，一共養了近 5000 條五顏六色的魚。",
          audio: ""
        },
        {
          cantonese: "遊客可以透過巨型嘅觀賞屏盡情欣賞。",
          pinyin: "Yeo⁴hag³ ho²yi⁵ teo³guo³ gêu⁶ying⁴ gé³ gun¹sêng²ping⁴ zên⁶qing⁴ yen¹sêng².",
          mandarin: "遊客可以透過巨型的觀賞屏盡情欣賞。",
          audio: ""
        },
        {
          cantonese: "山下另一頭係懷舊「香港老大街」，代表住五十年前香港人嘅集體回憶。",
          pinyin: "San¹ha⁶ ling⁶ yed¹ teo⁴ hei⁶ wai⁴geo⁶ “Hêng¹gong² Lou⁵ Dai⁶ Gai¹”, doi⁶biu²ju⁶ ng⁵seb⁶ nin⁴ qin⁴ Hêng¹gong²yen⁴ gé³ zab⁶tei² wui⁴yig¹.",
          mandarin: "山下另一端是懷舊「香港老大街」，代表着五十年前香港人的集體回憶。",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 23-2.mp3、23-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "公幹", pinyin: "gung¹gon³", meaning: "出差", audio: "" },
          { word: "查實", pinyin: "ca⁴sed⁶", meaning: "其實", audio: "" },
          { word: "遊樂", pinyin: "yeo⁴log⁶", meaning: "遊覽與娛樂相結合的活動", audio: "" },
          { word: "泳灘", pinyin: "wing⁶tan¹", meaning: "海濱浴場", audio: "" },
          { word: "離島", pinyin: "léi⁴dou²", meaning: "指行政上港島、九龍、新界以外的島嶼", audio: "" },
          { word: "實", pinyin: "sed⁶", meaning: "〔副詞〕一定", audio: "" },
          { word: "有選擇噉", pinyin: "yeo⁵ xun²zag⁶ gem²", meaning: "有選擇地", audio: "" },
          { word: "睇勻晒", pinyin: "tei²wen⁴sai³", meaning: "瀏覽一遍", audio: "" },
          { word: "一嚟（……）二嚟（……）", pinyin: "yed¹ lei⁴ (……) yi⁶ lei⁴ (……)", meaning: "一來（……）二來（……）", audio: "" },
          { word: "夠晒刺激", pinyin: "geo³sai³ qi³gig¹", meaning: "無比刺激", audio: "" },
          { word: "啱玩", pinyin: "ngam¹ wan²", meaning: "適於（某人）玩耍", audio: "" },
          { word: "海洋館", pinyin: "hoi²yêng⁴gun²", meaning: "水族館", audio: "" },
          { word: "養養埋埋", pinyin: "yêng⁵yêng⁵-mai⁴mai⁴", meaning: "總共養着（……）", audio: "" },
          { word: "雀仔", pinyin: "zêg³zei²", meaning: "小鳥", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：香港景點與消閒",
            layout: "grid",
            items: [
              { word: "游水", pinyin: "yeo⁴sêu²", meaning: "", audio: "" },
              { word: "踩單車", pinyin: "cai²dan¹cé¹", meaning: "", audio: "" },
              { word: "赤柱", pinyin: "Cég³qu⁵", meaning: "", audio: "" },
              { word: "太平山", pinyin: "Tai³ping⁴ San¹", meaning: "", audio: "" },
              { word: "老襯亭", pinyin: "Lou⁵cen³ting⁴", meaning: "", audio: "" },
              { word: "飛鵝山", pinyin: "Féi¹ngo⁴ San¹", meaning: "", audio: "" },
              { word: "黃大仙", pinyin: "Wong⁴dai⁶xin¹", meaning: "", audio: "" },
              { word: "郊野公園", pinyin: "gao¹yé⁵ gung¹yun²", meaning: "", audio: "" },
              { word: "虎豹別墅", pinyin: "Fu²pao³ Bid⁶sêu⁶", meaning: "", audio: "" },
              { word: "旋轉餐廳", pinyin: "xun⁴jun² can¹téng¹", meaning: "", audio: "" },
              { word: "平民夜總會", pinyin: "ping⁴men⁴ yé⁶zung²wui²", meaning: "", audio: "" }
            ]
          },
          {
            category: "（二）句子（下編原書不設普通話對譯）",
            layout: "sentences",
            items: [
              {
                cantonese: "淺水灣係香港嘅消暑勝地。",
                pinyin: "Qin²sêu² Wan¹ hei⁶ Hêng¹gong² gé³ xiu¹xu² xing³déi⁶.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "離市區搭十零廿分鐘巴士就到。",
                pinyin: "Léi⁴ xi⁵kêu¹ dab³ seb⁶ léng⁴ ya⁶ fen¹zung¹ ba¹xi² zeo⁶ dou³.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "嗰度有青山綠水，環境好靚。",
                pinyin: "Go²dou⁶ yeo⁵ qing¹san¹-lug⁶sêu², wan⁴ging² hou² léng³.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "一到夏天，啲人三五成群噉湧嚟。",
                pinyin: "Yed¹ dou³ ha⁶tin¹, di¹ yen⁴ sam¹ng⁵-xing⁴kuen⁴ gem² yung² lei⁴.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "游水啦，曬太陽啦，一家大細至啱玩。",
                pinyin: "Yeo⁴sêu² la¹, sai³ tai³yêng⁴ la¹, yed¹ga¹ dai⁶sei³ ji³ ngam¹ wan².",
                mandarin: "",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）「查實」",
          explanation: "副詞，意為「其實」。表示所說的情況屬實，常用於引出與上文相反的意思，進行修正或補充。",
          pairs: [
            { cantonese: "嗰啲花睇落好似真嘅噉，查實係塑膠做嘅。", mandarin: "那些花看上去好像真的那樣，其實是塑料做的。" },
            { cantonese: "聽人話揸車去要半個鐘頭，查實我哋用咗兩個字咋。", mandarin: "聽人說開車去得半個小時，可我們才用了十分鐘就到了。" }
          ]
        },
        {
          title: "（二）「實」；「夠」",
          explanation: "均為副詞。「實」表示肯定無疑，有時也說成「一實」，兩者意思和用法相同。「夠」一般跟「晒」字連用，強調某種性狀達相當的程度。",
          pairs: [
            { cantonese: "邊個嚟過？——仲使問嘅，實係佢啦。", mandarin: "誰來過？——這還要問，肯定是他。" },
            { cantonese: "夠晒冷。", mandarin: "可冷了。" },
            { cantonese: "夠晒快。", mandarin: "可快了。" }
          ]
        },
        {
          title: "（三）「勻」",
          explanation: "形容詞，表示周遍、全部的意義。一般跟動詞連用，充當補語。",
          pairs: [
            { cantonese: "搵勻晒個櫃桶都搵唔到。", mandarin: "把抽屜翻了個兒，也沒找着。" },
            { cantonese: "拉勻嚟計，每人出三百文。", mandarin: "平均計算，每人出三百塊。" }
          ]
        },
        {
          title: "（四）「唔單止」",
          explanation: "連詞，表示遞加，通常跟「仲」、「而且」、「而且仲」等詞語配合使用。也可以說成「唔淨止」，意思和用法相同。",
          pairs: [
            { cantonese: "唔單止我想去，佢都想去。", mandarin: "不光我想去，他也想去。" },
            { cantonese: "佢唔單止識英文，仲識埋德文添。", mandarin: "他不但會英文，而且也會德文。" }
          ]
        },
        {
          title: "（五）「AA埋埋」",
          explanation: "習用語。AA 是單音動詞重疊，表示多項的合計。",
          pairs: [
            { cantonese: "呢餐飯，連酒水，加加埋埋兩千文度啦。", mandarin: "這頓飯，連酒水，加起來總共兩千塊左右。" },
            { cantonese: "佢鍾意藏書，結果收收埋埋成萬冊咁多。", mandarin: "他喜歡藏書，結果搜集起來有上萬冊那麼多。" }
          ]
        }
      ],

      // 下編無語音講解（自動隱藏）
      phonetics: null,

      // 五（一）特有詞講解：誤導詞（甲）
      grammar: [
        {
          title: "誤導詞（甲）",
          explanation: "誤導詞指在粵語跟普通話之間，那些形態相同，但由於意義、用法、色彩有別而會引致誤解誤用的詞語。如本課文出現的「公幹」，粵語用作動詞，意謂「出差」（去北京公幹）；而普通話用作名詞，意謂「公事」（有何公幹？）。以下列舉一些形態相同、詞性相同而意義不同的詞語：",
          cards: [
            {
              term: "節目",
              mandarin: "粵：消遣活動的項目",
              desc: "普：文藝演出或廣播電台、電視台播送的項目。"
            },
            {
              term: "醒目",
              mandarin: "粵：機靈（指人）",
              desc: "普：形象明顯、容易看清（指文字、圖畫等）。"
            },
            {
              term: "密實",
              mandarin: "粵：（收藏得）嚴密或嚴守秘密",
              desc: "普：（針線活兒做得）細密。"
            },
            {
              term: "巡行",
              mandarin: "粵：群眾遊行",
              desc: "普：按一定路線到各處（活動）。"
            }
          ]
        }
      ],

      // 五（二）粵語趣談：生性
      cultureNote: {
        title: "生性",
        content: "「生性」一詞顧名思義指「生之所以然者謂之性」，即養成的習性（如「小孩兒生性好動，成年人生性耿直」）。粵語同樣有近似的用法，但添加了另一義項，強調特定社會環境下的要求——如表示小孩懂事、年輕人爭氣有出息，甚至以物作主語，表示希望某事對自己有利：",
        cards: [
          {
            term: "家庭環境：懂事",
            desc: "阿敏好生性，媽咪唔開心嗰陣，佢會氹媽咪。",
            example: "對譯：小敏很懂事，媽咪不開心的時候，會安慰媽咪。"
          },
          {
            term: "學習壓力：懂事主動",
            desc: "佢兩個仔女都好生性，讀書好勤力，好主動，唔識就問。",
            example: "對譯：他兩個小孩兒都很懂事，唸書很努力很主動，不懂就問。"
          },
          {
            term: "年輕人爭氣、有出息",
            desc: "你啱啱出嚟做嘢，要生生性性。／ 讀書唔成唔緊要，但係要生性做人。",
            example: "對譯：你剛參加工作，要好好幹，要爭氣。／ 成績不好不要緊，但是一定要做個規規矩矩的人。"
          },
          {
            term: "否定式：唔生性",
            desc: "佢真係唔生性嘅啫，成日群埋啲咁嘅人。",
            example: "對譯：他真沒出息，整天跟那些人瞎混。"
          },
          {
            term: "以物作主語",
            desc: "望啲馬仔今晚生性啲啦。",
            example: "對譯：但願我下了賭注的賽馬今晚能贏。"
          }
        ]
      },

      // 六、傳意項目介紹：囑咐（純閱讀，無音頻）
      communicative: {
        topic: "囑咐",
        items: [
          { phrase: "【帶提醒語氣】（1）快啲", example: "你快啲去快啲返至好呀。" },
          { phrase: "【帶提醒語氣】（2）因住", example: "你因住落雨噃，拎番把遮啦。／ 你因住時間噃，差唔多夠鐘㗎嘞。" },
          { phrase: "【帶期望語氣】（1）要（……）就快啲（……）", example: "要去就快啲去啦，唔係就咪去。" },
          { phrase: "【帶期望語氣】（2）好（……）囉噃，唔係（……）", example: "好瞓囉噃，唔係聽朝唔知醒都似。" }
        ]
      },

      // 七、會話聆聽練習（預留 23-4.mp3 時間軸）
      listening: {
        title: "七、會話聆聽練習",
        fullAudio: "",
        groups: [
          {
            title: "會話（一）",
            lines: [
              { speaker: "甲", text: "你話香港遊，邊度最好玩吖？", audio: "" },
              { speaker: "乙", text: "呢啲睇心水嘅啫。", audio: "" },
              { speaker: "甲", text: "你好似唔係第一次參加香港遊囉喎。", audio: "" },
              { speaker: "乙", text: "我呢次係第二次嚟嘞，上次走馬看花噉都叫做睇勻晒。", audio: "" },
              { speaker: "甲", text: "呢次呢？", audio: "" },
              { speaker: "乙", text: "呢次時間上他條（「他條」指工作清閒、生活寫意、環境好等，這裏指時間充裕）咗，最鍾意係去郊野公園。", audio: "" },
              { speaker: "甲", text: "哈，點解？", audio: "" },
              { speaker: "乙", text: "冇乜點解，年輕一族梗係鍾意空氣清新、無拘無束嘅大自然環境㗎啦。", audio: "" }
            ]
          },
          {
            title: "會話（二）",
            lines: [
              { speaker: "甲", text: "乜香港咁多節嘅？乜嘢美食節、藝術節又盛。", audio: "" },
              { speaker: "乙", text: "哦，香港嘅天然景點唔多，旅遊協會唔度定啲橋（「度橋」dog⁶kiu²，這裏指設計或謀算新花樣、新招兒）點會吸引到多啲外地遊客吖。", audio: "" },
              { speaker: "甲", text: "噉又係。照計本地旅遊係應該儘量突出香港所具有嘅中西文化結合嘅特點嘅。", audio: "" },
              { speaker: "乙", text: "梗係喇，呢啲無煙工業賺大錢㗎。", audio: "" },
              { speaker: "甲", text: "噉，嚟緊呢個六月又有乜嘢花臣（「花臣」音譯自英語 fashion，這裏指花樣）呀？", audio: "" },
              { speaker: "乙", text: "諗都諗到啦，國際龍舟邀請賽吖嘛。", audio: "" },
              { speaker: "甲", text: "國際龍舟邀請賽？", audio: "" },
              { speaker: "乙", text: "使乜講。你未見過番鬼佬扒龍船咩？", audio: "" }
            ]
          }
        ]
      },

      // 九、討論
      exerciseGroups: [
        {
          title: "九、討論",
          instruction: "結合本課內容，試用粵語口頭回答及討論下列問題。",
          type: "reveal",
          items: [
            { question: "你至鍾意行邊個山？去邊個沙灘游水？" },
            { question: "你朋友嚟香港兩日，你準備帶佢去邊度玩？" },
            { question: "澳門有乜嘢好玩？廣州呢？" }
          ]
        }
      ],

      // 下編無粵字辨認，留空自動隱藏
      cantoneseChars: [],

      // 八、短文朗讀（預留 23-5.mp3）
      reading: {
        title: "八、短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "維多利亞港係個繁華嘅港口，船隻穿梭（qun¹so¹）往來，兩岸商廈林立，五光十色，別具風格。可供觀光、飲食、購物嘅旅遊點唔少。先講講九龍嗰便。首先有傍海（bong⁶hoi²）築欄而成嘅尖東海濱公園。長長嘅散步走廊（zeo²long⁴），雅靜開敞（hoi¹cong²），係觀賞海港活動及港島容貌最理想嘅地方之一。海濱公園嘅一頭係原來象徵九龍嘅尖沙咀火車站鐘樓，隔籬（gag³léi⁴）冇幾遠就係天星碼頭同埋海洋中心。嗰度有度好：靜得嚟有動感。香港呢便呢，由東望去西，有銅鑼灣嘅鬧市，有坐落喺灣仔，樓高七十八層嘅智能大廈——中環廣場，然後係中環中銀大廈以及上環港澳碼頭。太平山就正正喺佢哋嘅上面。你同你嗰位朋友喺海拔 380 米嘅山頂餐廳𨂾（yang³）過枱腳未？未就第日快啲去新落成嘅山頂餐廳卜位（bug¹wei²），食完晚飯，居高臨下（gêu¹gou¹-lem⁴ha⁶）欣賞香港之夜嘅迷人景色真係邊度都唔使去咯。",
            audio: ""
          }
        ]
      }
    },

    // ==================== 第 24 課：黃大仙（已完整填寫） ====================
    {
      id: 24,
      part: "下編",
      title: "黃大仙",
      pinyinTitle: "Wong⁴ dai⁶ xin¹",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "喺香港，香火最盛嘅係九龍嘅黃大仙廟。",
        pinyin: "Hei² Hêng¹gong², hêng¹fo² zêu³ xing⁶ gé³ hei⁶ Geo²lung⁴ gé³ Wong⁴dai⁶xin¹ Miu².",
        mandarin: "在香港，香火最鼎盛的是九龍的黃大仙廟。"
      },

      // 一、課文與普通話對譯（預留 24-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "「無事不登三寶殿」，呢句說話係人都識講啦。",
          pinyin: "“Mou⁴ xi⁶ bed¹ deng¹ sam¹bou²din⁶”, ni¹ gêu³ xud³wa⁶ hei⁶ yen⁴ dou¹ xig¹ gong² la¹.",
          mandarin: "「無事不登三寶殿」，這句話是誰都知曉的。",
          audio: ""
        },
        {
          cantonese: "之所謂「三寶」係指佛寶、法寶同僧寶三位，",
          pinyin: "Ji¹so²wei⁶ “sam¹bou²” hei⁶ ji² fed⁶bou², fad³bou² tung⁴ zeng¹bou² sam¹ wei²,",
          mandarin: "所謂「三寶」是指佛寶、法寶和僧寶三位，",
          audio: ""
        },
        {
          cantonese: "分別象徵過去、現在同將來噉話喎。",
          pinyin: "fen¹bid⁶ zêng⁶jing¹ guo³hêu³, yin⁶zoi⁶ tung⁴ zêng¹loi⁴ gem² wa⁶ wo⁵.",
          mandarin: "據說分別象徵過去、現在和將來。",
          audio: ""
        },
        {
          cantonese: "反正世間遇上疑難事，啲人都會登殿參拜。",
          pinyin: "Fan²jing³ sei³gan¹ yu⁶sêng⁵ yi⁴nan⁴ xi⁶, di¹ yen⁴ dou¹ wui⁵ deng¹ din⁶ cam¹bai³.",
          mandarin: "反正，世間遇上疑難事，人們都會登殿參拜。",
          audio: ""
        },
        {
          cantonese: "有事必求神，無事求保佑吖嘛。",
          pinyin: "Yeo⁵ xi⁶ bid¹ keo⁴ sen⁴, mou⁴ xi⁶ keo⁴ bou²yeo⁶ a¹ma³.",
          mandarin: "那是有事必求神，無事求保佑。",
          audio: ""
        },
        {
          cantonese: "喺香港人生活當中，宗教活動始終佔據住重要地位。",
          pinyin: "Hei² Hêng¹gong²yen⁴ seng¹wud⁶ dong¹zung¹, zung¹gao³ wud⁶dung⁶ qi²zung¹ jim³gêu³ju⁶ zung⁶yiu³ déi⁶wei⁶.",
          mandarin: "在香港人的生活中，宗教活動畢竟佔據着重要地位。",
          audio: ""
        },
        {
          cantonese: "供奉菩薩嘅廟宇就有成千座，名目多不勝數。",
          pinyin: "Gung¹fung⁶ pou⁴sad³ gé³ miu⁶yu⁵ zeo⁶ yeo⁵ séng⁴ qin¹ zo⁶, ming⁴mug⁶ do¹bed¹xing¹sou².",
          mandarin: "供佛敬神的廟宇就有上千座，名目多不勝數。",
          audio: ""
        },
        {
          cantonese: "香火最盛嘅係九龍嘅黃大仙廟。",
          pinyin: "Hêng¹fo² zêu³ xing⁶ gé³ hei⁶ Geo²lung⁴ gé³ Wong⁴dai⁶xin¹ Miu².",
          mandarin: "香火鼎盛的是九龍的黃大仙廟。",
          audio: ""
        },
        {
          cantonese: "每年嘅香油錢收入達八位數字。",
          pinyin: "Mui⁵ nin⁴ gé³ hêng¹yeo⁴qin² seo¹yeb⁶ dad⁶ bad³ wei² sou³ji⁶.",
          mandarin: "每年售賣出去的香和燈油所帶來的收入高達千萬元。",
          audio: ""
        },
        {
          cantonese: "逢年過節，前嚟參拜嘅善男信女逼到冚晒。",
          pinyin: "Fung⁴ nin⁴ guo³ jid³, qin⁴ lei⁴ cam¹bai³ gé³ xin⁶nam⁴-sên³nêu⁵ big¹ dou³ hem⁶sai³.",
          mandarin: "逢年過節，前來參拜的善男信女擠得水泄不通。",
          audio: ""
        },
        {
          cantonese: "佢哋個個搦住啲香燭、生果、佳餚，甚至乎成隻燒豬，",
          pinyin: "Kêu⁵déi⁶ go³go³ lig¹ju⁶ di¹ hêng¹zug¹, sang¹guo², gai¹ngao⁴, sem⁶ji³fu⁴ séng⁴ zég³ xiu¹ju¹,",
          mandarin: "他們人人提着香燭、水果、佳餚，甚至整隻烤豬，",
          audio: ""
        },
        {
          cantonese: "擺喺廟前嘅空地度上香跪拜。",
          pinyin: "bai² hei² miu² qin⁴ gé³ hung¹déi⁶ dou⁶ sêng⁵hêng¹ guei⁶bai³.",
          mandarin: "在廟前的空地上擺開，然後上香跪拜。",
          audio: ""
        },
        {
          cantonese: "久而久之，「有求必應黃大仙」嘅名就不脛而走。",
          pinyin: "Geo²yi⁴geo²ji¹, “yeo⁵keo⁴bid¹ying³ Wong⁴dai⁶xin¹” gé³ méng² zeo⁶ bed¹ging³yi⁴zeo².",
          mandarin: "久而久之，「有求必應黃大仙」的名稱就不脛而走。",
          audio: ""
        },
        {
          cantonese: "噉，啲人求乜嘢呢？",
          pinyin: "Gem², di¹ yen⁴ keo⁴ med¹yé⁵ né¹?",
          mandarin: "那麼，人們求些什麼呢？",
          audio: ""
        },
        {
          cantonese: "大老闆求發大財，小市民求發橫財，",
          pinyin: "Dai⁶lou⁵ban² keo⁴ fad³ dai⁶coi⁴, xiu²xi⁵men⁴ keo⁴ fad³ wang⁴coi⁴,",
          mandarin: "大老闆求發大財，小市民求發橫財，",
          audio: ""
        },
        {
          cantonese: "學生哥求升入名校，警察大佬求逢凶化吉、立功受獎。",
          pinyin: "hog⁶sang¹go¹ keo⁴ xing¹yeb⁶ ming⁴hao⁶, ging²cad³ dai⁶lou² keo⁴ fung⁴hung¹-fa³ged¹, lab⁶gung¹ seo⁶zêng².",
          mandarin: "學生求考上名校，警察求逢凶化吉、立功受獎。",
          audio: ""
        },
        {
          cantonese: "上香膜拜之後，例牌去求籤。",
          pinyin: "Sêng⁵hêng¹ mou⁴bai³ ji¹heo⁶, lei⁶pai² hêu³ keo⁴qim¹.",
          mandarin: "上香膜拜之後，慣常去求籤。",
          audio: ""
        },
        {
          cantonese: "好彩嘅，求到上上籤。",
          pinyin: "Hou²coi² gé³, keo⁴ dou² sêng⁶sêng⁶ qim¹.",
          mandarin: "幸運的話，可求得上上籤。",
          audio: ""
        },
        {
          cantonese: "運氣欠佳嘅，可能求到下下籤。",
          pinyin: "Wen⁶héi³ him³gai¹ gé³, ho²neng⁴ keo⁴ dou² ha⁶ha⁶ qim¹.",
          mandarin: "運氣欠佳的，可能求得下下籤。",
          audio: ""
        },
        {
          cantonese: "靈唔靈驗，大家係心知肚明嘅。",
          pinyin: "Ling⁴ m⁴ ling⁴yim⁶, dai⁶ga¹ hei⁶ sem¹ji¹-tou⁵ming⁴ gé³.",
          mandarin: "是否靈驗，大家心裏明白就是了。",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 24-2.mp3、24-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "之所謂", pinyin: "ji¹so²wei⁶", meaning: "所謂", audio: "" },
          { word: "噉話喎", pinyin: "gem² wa⁶ wo⁵", meaning: "據說（用於句末）", audio: "" },
          { word: "香港地", pinyin: "Hêng¹gong²déi²", meaning: "香港這個地方（尤其指人文意義）", audio: "" },
          { word: "香油錢", pinyin: "hêng¹yeo⁴qin²", meaning: "花費在祭祀神佛用的香燭和燈油的金錢", audio: "" },
          { word: "八位數字", pinyin: "bad³ wei² sou³ji⁶", meaning: "指多於一千萬塊錢", audio: "" },
          { word: "逼到冚晒", pinyin: "big¹ dou³ hem⁶sai³", meaning: "擠得水泄不通", audio: "" },
          { word: "搦", pinyin: "lig¹", meaning: "提、拿", audio: "" },
          { word: "生果", pinyin: "sang¹guo²", meaning: "水果", audio: "" },
          { word: "燒豬", pinyin: "xiu¹ju¹", meaning: "烤豬", audio: "" },
          { word: "（……）度", pinyin: "dou⁶", meaning: "處、地方（處所詞綴）", audio: "" },
          { word: "橫財", pinyin: "wang⁴coi⁴", meaning: "意外得來的錢財（並不意味着用不正當的手段獲得）", audio: "" },
          { word: "學生哥", pinyin: "hog⁶sang¹go¹", meaning: "學生（昵稱）", audio: "" },
          { word: "警察大佬", pinyin: "ging²cad³ dai⁶lou²", meaning: "警察（畏稱）", audio: "" },
          { word: "例牌", pinyin: "lei⁶pai²", meaning: "一向的做法、老例", audio: "" },
          { word: "好彩", pinyin: "hou²coi²", meaning: "幸虧；走運", audio: "" },
          { word: "隔籬", pinyin: "gag³léi⁴", meaning: "隔壁；附近", audio: "" },
          { word: "解神籤", pinyin: "gai² sen⁴qim¹", meaning: "解說神賜的籤", audio: "" },
          { word: "心知肚明", pinyin: "sem¹ji¹-tou⁵ming⁴", meaning: "心中有數", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：宗教、廟宇與民俗",
            layout: "grid",
            items: [
              { word: "神仙", pinyin: "sen⁴xin¹", meaning: "", audio: "" },
              { word: "還神", pinyin: "wan⁴sen⁴", meaning: "", audio: "" },
              { word: "頭炷香", pinyin: "teo⁴ju⁶hêng¹", meaning: "", audio: "" },
              { word: "道教", pinyin: "Dou⁶Gao³", meaning: "", audio: "" },
              { word: "佛教", pinyin: "Fed⁶Gao³", meaning: "", audio: "" },
              { word: "儒教", pinyin: "Yu⁴Gao³", meaning: "", audio: "" },
              { word: "睇相", pinyin: "tei²sêng³", meaning: "", audio: "" },
              { word: "算命", pinyin: "xun³méng⁶", meaning: "", audio: "" },
              { word: "車公廟", pinyin: "Cé¹gung¹ Miu²", meaning: "", audio: "" },
              { word: "天后廟", pinyin: "Tin¹heo⁶ Miu²", meaning: "", audio: "" },
              { word: "觀音廟", pinyin: "Gun¹yem¹ Miu²", meaning: "", audio: "" },
              { word: "蓮花宮", pinyin: "Lin⁴fa¹ Gung¹", meaning: "", audio: "" }
            ]
          },
          {
            category: "（二）句子（下編原書不設普通話對譯）",
            layout: "sentences",
            items: [
              {
                cantonese: "天壇大佛係喺大嶼山嘅木魚峰上高。",
                pinyin: "Tin¹tan⁴ dai⁶fed⁶ hei⁶ hei² Dai⁶yu⁴ San¹ gé³ Mug⁶yu⁴ Fung¹ sêng⁶gou¹.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "佛像高二十三米，係當今世界上最大嘅露天青銅坐像。",
                pinyin: "Fed⁶zêng⁶ gou¹ yi⁶seb⁶sam¹ mei⁵, hei⁶ dong¹gem¹ sei³gai³ sêng⁶ zêu³ dai⁶ gé³ lou⁶tin¹ qing¹tung⁴ zo⁶zêng⁶.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "一九九三年舉行開光大典。",
                pinyin: "Yed¹-geo²-geo²-sam¹ nin⁴ gêu²heng⁴ hoi¹guong¹ dai⁶din².",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "大佛底座有個大鐘，每日敲一百零八下，",
                pinyin: "Dai⁶fed⁶ dei²zo⁶ yeo⁵ go³ dai⁶zung¹, mui⁵ yed⁶ hao¹ yed¹bag³ ling⁴ bad³ ha⁵,",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "供人「消除一百零八種煩惱」。",
                pinyin: "gung¹ yen⁴ “xiu¹cêu⁴ yed¹bag³ ling⁴ bad³ zung² fan⁴nou⁵”.",
                mandarin: "",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）「係人都識」",
          explanation: "習用語。更常用的為「係人都知」，表示對某些人和事很熟悉。",
          pairs: [
            { cantonese: "係人都知佢上慣電視㗎啦。", mandarin: "誰都知道他經常上電視。" },
            { cantonese: "佢結過三次婚，又離過三次婚，係人都知啦。", mandarin: "她結過三次婚，又離過三次婚，誰不知道。" }
          ]
        },
        {
          title: "（二）「之（不過）」",
          explanation: "「之」是個連詞，表示轉折，只用於連接句子，不連接詞語。又可與「所謂」、「不過」連用。",
          pairs: [
            { cantonese: "我夠想去旅行咯，之我冇晒啲假期咋嘛。", mandarin: "我也挺想去旅行，可是我的假期用光了。" },
            { cantonese: "香港話好有用㗎，之不過唔容易學。", mandarin: "香港話挺有用的，但是不容易學。" }
          ]
        },
        {
          title: "（三）「噉話喎」",
          explanation: "用於句末，以提醒對方或傳達別人的說話。",
          pairs: [
            { cantonese: "年初三去車公廟買個風車係求轉運噉話喎。", mandarin: "年初三上車公廟買個風車據說是為了轉轉運。" },
            { cantonese: "佢返嚟就打電話畀你噉話喎。", mandarin: "他說他回來就給你打電話。" }
          ]
        },
        {
          title: "（四）「×位數字」",
          explanation: "「×位數字」是對款項數額的一種婉稱。",
          pairs: [
            { cantonese: "佢哋咁嘅薪級，年薪都有成六位數字嘅。", mandarin: "按他們的工資級別，一年能拿上幾十萬塊吧。" }
          ]
        },
        {
          title: "（五）「例牌」",
          explanation: "表示一向的做法。",
          pairs: [
            { cantonese: "食完飯，例牌睇睇電視。", mandarin: "吃完飯，慣常看看電視。" },
            { cantonese: "嗰啲建議，例牌菜嚟啫。", mandarin: "那些建議，純屬老例。" }
          ]
        }
      ],

      // 下編無語音講解（自動隱藏）
      phonetics: null,

      // 五（一）特有詞講解：誤導詞（乙）
      grammar: [
        {
          title: "誤導詞（乙）",
          explanation: "誤導詞不光牽涉到詞的指稱義不同（見第二十三課），形態相同的粵語詞和普通話詞在詞義寬窄、感情色彩乃至語法功能方面都有差別：",
          cards: [
            {
              term: "逼（詞義寬窄）",
              mandarin: "粵語多「擠塞」義",
              desc: "普通話三個常用義（逼迫、強迫、逼近），粵語不但都有，還添了「擠塞」義。",
              example: "常用搭配：逼車、逼𨋢（擠電梯）。"
            },
            {
              term: "橫財（感情色彩）",
              mandarin: "粵語屬中性詞",
              desc: "指意外得來的錢財。普通話暗含貶義（多指用不正當手段得來）；粵語卻是中性的，如通過合法博彩和中獎得來。"
            },
            {
              term: "夜（語法功能）",
              mandarin: "粵語可作形容詞",
              desc: "普通話只能作名詞（從天黑到天亮的一段時間）；粵語也可充當形容詞用。",
              example: "咁夜仲出街？（那麼晚還出去？）"
            }
          ]
        }
      ],

      // 五（二）粵語趣談：「沙塵」的演變
      cultureNote: {
        title: "「沙塵」的演變",
        content: "共同語裏「沙塵」指空氣中懸浮的沙粒和塵土，粵語也有此義（如「汽車經過，沙塵滾滾」）。但早在上世紀三四十年代，「沙塵」已由「輕」和「浮」轉化為「好出風頭」的比喻義；其後數十年間，這組形容傲慢輕浮的香港俗語隨社會心態不斷更迭：",
        cards: [
          {
            term: "三四十年代：沙塵白醭",
            pinyin: "sa¹cen⁴ beg⁶fog³",
            mandarin: "俗寫「白霍」",
            desc: "「沙塵」浮於空中、「白醭」附於液體表面，相輔相成給人誇張的壓迫感，形容好出風頭。"
          },
          {
            term: "五十年代：牙擦／牙擦擦",
            mandarin: "驕傲輕浮、愛吹牛",
            desc: "趾高氣揚之人謔稱「牙擦友」。",
            example: "咪喺度牙擦擦，做出嚟睇過至知。（別吹，做出來看看。）"
          },
          {
            term: "六十年代：招積",
            pinyin: "jiu¹jig¹",
            mandarin: "自大囂張",
            desc: "取代「牙擦」，指某人自大囂張。"
          },
          {
            term: "七十年代：大鼻",
            pinyin: "dai⁶béi⁶",
            mandarin: "傲氣十足、嗤之以鼻",
            desc: "香港經濟起飛，不少人發跡後對不順眼的人和事嗤之以鼻，喻為「獅子咁大個鼻」。至此為止僅表露瞧不起別人的態度，尚無侵犯性。"
          },
          {
            term: "八十年代：串（串到飛起）",
            pinyin: "cün³",
            mandarin: "驕氣十足、帶挑釁意味",
            desc: "逐鹿名利者日多，詞義多了一份惹事生非、具侵犯性的意圖。"
          }
        ]
      },

      // 六、傳意項目介紹：安慰（純閱讀，無音頻）
      communicative: {
        topic: "安慰",
        items: [
          { phrase: "【對失敗者】（1）唔好灰心", example: "唔理做乜，冇失敗點有成功吖，最緊要係唔好灰心。" },
          { phrase: "【對失敗者】（2）睇開啲", example: "睇開啲啦，呢次唔得，第次再嚟過。" },
          { phrase: "【對失戀者】（1）唔使傷心", example: "唔使咁傷心，你仲後生，慌冇人追你咩？！" },
          { phrase: "【對失戀者】（2）緣份未到", example: "你同佢緣份未到，呢個唔成，點知第日冇個更加好嘅等住你呀。" },
          { phrase: "【對病人】（1）唔使擔心", example: "中西醫結合，醫好嘅把握好大，你唔使咁擔心嘅。" },
          { phrase: "【對病人】（2）既來之，則安之", example: "既來之，則安之；靜心調養，慢慢（man⁶man²）會好番嘅。" }
        ]
      },

      // 七、會話聆聽練習（預留 24-4.mp3 時間軸）
      listening: {
        title: "七、會話聆聽練習",
        fullAudio: "",
        groups: [
          {
            title: "會話（一）",
            lines: [
              { speaker: "甲", text: "琴日初三「赤口」冇喺車公廟撞見你嘅？", audio: "" },
              { speaker: "乙", text: "哦，我一家大細費事去沙田同人逼，咪去咗濠涌嗰間車公廟囉。", audio: "" },
              { speaker: "甲", text: "點解會諗到去到天腳底咁遠㗎？", audio: "" },
              { speaker: "乙", text: "嗰度唔錯吖，照樣可以轉風車行大運。", audio: "" },
              { speaker: "甲", text: "噉又係。", audio: "" },
              { speaker: "乙", text: "嗰度雖然靜局啲，但勝在環境優美，成家人寓拜神於旅行之中添。", audio: "" },
              { speaker: "甲", text: "哈，你又諗得到嘅。", audio: "" },
              { speaker: "乙", text: "仲有嗰度簡樸得多，拜神祈福講誠意咋嘛，唔使下下搶住買「大炷香」嘅。", audio: "" }
            ]
          },
          {
            title: "會話（二）",
            lines: [
              { speaker: "甲", text: "你識唔識睇相㗎？", audio: "" },
              { speaker: "乙", text: "你睇我個樣似唔似識睇相吖。", audio: "" },
              { speaker: "甲", text: "琴晚我無意中去咗油麻地嗰條「相命街」度。", audio: "" },
              { speaker: "乙", text: "係咩？", audio: "" },
              { speaker: "甲", text: "同啲人傾下發覺香港地嘅相命市場都幾可觀下。", audio: "" },
              { speaker: "乙", text: "講嚟聽下吖。", audio: "" },
              { speaker: "甲", text: "分上中下三種，上有「相命大亨」要卜定位㗎，中有「相館」，下就係相命攤檔嘞。", audio: "" },
              { speaker: "乙", text: "哦，冇嘢嘅，正所謂「大廟有靈，細廟有準」吖嘛。", audio: "" }
            ]
          }
        ]
      },

      // 九、討論
      exerciseGroups: [
        {
          title: "九、討論",
          instruction: "結合本課內容，試用粵語口頭回答及討論下列問題。",
          type: "reveal",
          items: [
            { question: "你興唔興去黃大仙求籤㗎？點解？" },
            { question: "試用十句說話描寫一下新蒲崗嗰間黃大仙或者赤柱嗰間天后廟。" },
            { question: "你知唔知「打小人」嘅習俗？問下人然後同大家講講。" }
          ]
        }
      ],

      // 下編無粵字辨認，留空自動隱藏
      cantoneseChars: [],

      // 八、短文朗讀（預留 24-5.mp3）
      reading: {
        title: "八、短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "政府登記註冊顯示（hin²xi⁶），香港廟宇有六百幾座，再加上未登記嘅「私家廟」，大大話話有近千座。以七百萬人口嚟計，呢個數字足以說明拜神喺市民生活中所佔據（jim³gêu³）嘅位置。喺名目繁多嘅廟宇中，數量最多嘅就係「天后廟」，差唔多遍佈港九各地。廟齡近則百年，年代最久遠嘅有成七百幾年，係喺赤柱嗰度。供奉嘅天后娘娘據講係福建省莆田縣（Pou⁴tin⁴ Yun²）人氏，專門保佑出海漁民漁獲豐收，平安歸來。以愛民護民嘅傳記人物為名興建嘅廟宇仲有「車公廟」。相傳宋朝有位車大元帥，不特（只）平賊（cag⁶）有功，而且仲會鎮疫症（zen³ yig⁶jing³）。喺明末嗰陣，新界疫症流行，為害鄉人。大家於是集資興建車公廟，而廟成之日，疫症絕跡（jud⁶jig¹）。從此，為保平安、免疾病（zed⁶béng⁶）嘅人士都會擇吉造訪（zag⁶ged¹ cou³fong²），許願求福。",
            audio: ""
          }
        ]
      }
    },
// ==================== 第 25 課：電視文化（已完整填寫） ====================
    {
      id: 25,
      part: "下編",
      title: "電視文化",
      pinyinTitle: "Din⁶ xi⁶ men⁴ fa³",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "電視仍然係目前香港居民嘅重要文化生活同消遣。",
        pinyin: "Din⁶xi⁶ ying⁴yin⁴ hei⁶ mug⁶qin⁴ Hêng¹gong² gêu¹men⁴ gé³ zung⁶yiu³ men⁴fa³ seng¹wud⁶ tung⁴ xiu¹hin².",
        mandarin: "電視仍然是目前香港居民的重要文化生活和消遣。"
      },

      // 一、課文與普通話對譯（預留 25-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "香港商辦電視台數目好少，免費電視台一直只有兩間，有幾間係有線廣播嘅，都要收費。",
          pinyin: "Hêng¹gong² sêng¹ban⁶ din⁶xi⁶toi⁴ sou³mug⁶ hou² xiu², min⁵fei³ din⁶xi⁶toi⁴ yed¹jig⁶ ji² yeo⁵ lêng⁵ gan¹, yeo⁵ géi² gan¹ hei⁶ yeo⁵xin³ guong²bo³ gé³, dou¹ yiu³ seo¹fei³.",
          mandarin: "香港商辦電視台數目很少，免費電視台一直只有兩家，有幾家是有線廣播的，都要收費。",
          audio: ""
        },
        {
          cantonese: "最主要嘅兩個台「無線」同「亞視」*都設有中英文台，「無線」嘅分別稱為「翡翠台」同「明珠台」，",
          pinyin: "Zêu³ ju²yiu³ gé³ lêng⁵ go³ toi⁴ “Mou⁴xin³” tung⁴ “A³xi⁶” dou¹ qid³yeo⁵ Zung¹-Ying¹ men⁴ toi⁴, “Mou⁴xin³” gé³ fen¹bid⁶ qing¹wei⁴ “Féi²cêu³toi⁴” tung⁴ “Ming⁴ju¹toi⁴”,",
          mandarin: "最主要的兩個台「無線」和「亞視」都設有中、英文節目台，「無線」的分別稱為「翡翠台」和「明珠台」，（* 原書註：2015年4月1日，亞視的本地免費電視牌照未獲續期。）",
          audio: ""
        },
        {
          cantonese: "「亞視」嘅分別稱為「本港台」同「國際台」。",
          pinyin: "“A³xi⁶” gé³ fen¹bid⁶ qing¹wei⁴ “Bun²gong²toi⁴” tung⁴ “Guog³zei³toi⁴”.",
          mandarin: "「亞視」的分別稱為「本港台」和「國際台」。",
          audio: ""
        },
        {
          cantonese: "呢兩個大台就吸納咗大部分嘅電視觀眾。",
          pinyin: "Ni¹ lêng⁵ go³ dai⁶ toi⁴ zeo⁶ keb¹nab⁶zo² dai⁶bou⁶fen⁶ gé³ din⁶xi⁶ gun¹zung³.",
          mandarin: "這兩個大台就吸納了大部分的電視觀眾。",
          audio: ""
        },
        {
          cantonese: "不過，而家啲觀眾多數唔係後生仔女。",
          pinyin: "Bed¹guo³, yi⁴ga¹ di¹ gun¹zung³ do¹sou³ m⁴ hei⁶ heo⁶sang¹ zei²nêu⁵.",
          mandarin: "不過，現在的觀眾大多不是年輕人。",
          audio: ""
        },
        {
          cantonese: "噉樣講一啲都唔出奇，事關佢哋上網成風，唔得閒又冇興趣再睇乜嘢電視嘞。",
          pinyin: "Gem²yêng² gong² yed¹di¹ dou¹ m⁴ cêd¹kéi⁴, xi⁶guan¹ kêu⁵déi⁶ sêng⁵mong⁵ xing⁴fung¹, m⁴ deg¹han⁴ yeo⁶ mou⁵ hing³cêu³ zoi³ tei² med¹yé⁵ din⁶xi⁶ lag³.",
          mandarin: "這樣說沒有什麼可奇怪的，因為他們上網成風，沒時間也沒興趣再看什麼電視了。",
          audio: ""
        },
        {
          cantonese: "但電視仍然係目前香港居民嘅重要文化生活同消遣。",
          pinyin: "Dan⁶ din⁶xi⁶ ying⁴yin⁴ hei⁶ mug⁶qin⁴ Hêng¹gong² gêu¹men⁴ gé³ zung⁶yiu³ men⁴fa³ seng¹wud⁶ tung⁴ xiu¹hin².",
          mandarin: "但電視仍然是目前香港居民的重要文化生活和消遣。",
          audio: ""
        },
        {
          cantonese: "當然，喺一個商業社會裏頭，下下都照顧齊咁多人嘅觀點、品味、需求係冇乜可能。",
          pinyin: "Dong¹yin⁴, hei² yed¹ go³ sêng¹yib⁶ sé⁵wui² lêu⁵teo⁴, ha⁵ha⁵ dou¹ jiu³gu³ cei⁴ gem³ do¹ yen⁴ gé³ gun¹dim², ben²méi⁶, sêu¹keo⁴ hei⁶ mou⁵ med¹ ho²neng⁴.",
          mandarin: "當然，在一個商業社會裏面，事事處處都照顧上那麼些人的觀點、品味、需求是不大可能的。",
          audio: ""
        },
        {
          cantonese: "但係大家都好難想像一下間冇咗電視，成個社會會變成點。",
          pinyin: "Dan⁶hei⁶ dai⁶ga¹ dou¹ hou² nan⁴ sêng²zêng⁶ yed¹ha⁵gan¹ mou⁵zo² din⁶xi⁶, séng⁴ go³ sé⁵wui² wui⁵ bin³ séng⁴ dim².",
          mandarin: "但是，大家都很難想像一下子沒有電視的時候，整個社會會變成怎麼樣。",
          audio: ""
        },
        {
          cantonese: "首先係外部信息嘅需求，中國新聞、國際新聞，大家都會留心睇。",
          pinyin: "Seo²xin¹ hei⁶ ngoi⁶bou⁶ sên³xig¹ gé³ sêu¹keo⁴, Zung¹guog³ sen¹men⁴, guog³zei³ sen¹men⁴, dai⁶ga¹ dou¹ wui⁵ leo⁴sem¹ tei².",
          mandarin: "首先是外部信息的需求，中國新聞、國際新聞，大家都會留心看。",
          audio: ""
        },
        {
          cantonese: "其次係內部信息嘅需求，凡係本港市民關注嘅民生問題，",
          pinyin: "Kéi⁴qi³ hei⁶ noi⁶bou⁶ sên³xig¹ gé³ sêu¹keo⁴, fan⁴hei⁶ bun²gong² xi⁵men⁴ guan¹ju³ gé³ men⁴seng¹ men⁶tei⁴,",
          mandarin: "其次是內部信息的需求，凡是本港市民關注的民生問題，",
          audio: ""
        },
        {
          cantonese: "各台都以新聞節目、時事論壇、專題訪問等形式第一時間報導。",
          pinyin: "gog³ toi⁴ dou¹ yi⁵ sen¹men⁴ jid³mug⁶, xi⁴xi⁶ lên⁶tan⁴, jun¹tei⁴ fong²men⁶ deng² ying⁴xig¹ dei⁶-yed¹ xi⁴gan³ bou³dou⁶.",
          mandarin: "各台都以新聞節目、時事論壇、專題訪問等形式第一時間報導。",
          audio: ""
        },
        {
          cantonese: "譬如話，股市行情、物價升跌、治安秩序、交通情況等等。",
          pinyin: "Péi³yu⁴ wa⁶, gu²xi⁵ hong⁴qing⁴, med⁶ga³ xing¹did³, ji⁶on¹ did⁶zêu⁶, gao¹tung¹ qing⁴fong³, deng²deng².",
          mandarin: "譬如說，股市行情、物價升跌、治安秩序、交通情況等等。",
          audio: ""
        },
        {
          cantonese: "另外，消閒節目，好似體育節目、動物世界、異國風情、時裝表演等，",
          pinyin: "Ling⁶ngoi⁶, xiu¹han⁴ jid³mug⁶, hou²qi⁵ tei²yug⁶ jid³mug⁶, dung⁶med⁶ sei³gai³, yi⁶guog³ fung¹qing⁴, xi⁴zong¹ biu²yin² deng²,",
          mandarin: "另外，消閒節目，如：體育節目、動物世界、異國風情、時裝表演等，",
          audio: ""
        },
        {
          cantonese: "既增長知識，又陶冶心境，深得觀眾嘅受落。",
          pinyin: "géi³ zeng¹zêng² ji³xig¹, yeo⁶ tou⁴yé⁵ sem¹ging², sem¹deg¹ gun¹zung³ gé³ seo⁶log⁶.",
          mandarin: "既增長知識，又陶冶心境，深得觀眾的歡迎。",
          audio: ""
        },
        {
          cantonese: "最後值得一提嘅係電視廣告，",
          pinyin: "Zêu³heo⁶ jig⁶deg¹ yed¹ tei⁴ gé³ hei⁶ din⁶xi⁶ guong²gou³,",
          mandarin: "最後值得一提的是電視廣告，",
          audio: ""
        },
        {
          cantonese: "形式繁多：套裝廣告啦、廣告雜誌啦、購物熱線啦，",
          pinyin: "ying⁴xig¹ fan⁴do¹: tou³zong¹ guong²gou³ la¹, guong²gou³ zab⁶ji³ la¹, geo³med⁶ yid⁶xin³ la¹,",
          mandarin: "形式繁多：套裝廣告啦、廣告雜誌啦、購物熱線啦，",
          audio: ""
        },
        {
          cantonese: "而且意念新穎，一句「不在乎天長地久，只在乎曾經擁有」風魔全港。",
          pinyin: "yi⁴cé² yi³nim⁶ sen¹wing⁶, yed¹ gêu³ “bed¹ zoi⁶fu⁴ tin¹cêng⁴-déi⁶geo², ji² zoi⁶fu⁴ ceng⁴ging¹ yung²yeo⁵” fung¹mo¹ qun⁴gong².",
          mandarin: "而且意念新穎，一句「不在乎天長地久，只在乎曾經擁有」風靡全港。",
          audio: ""
        },
        {
          cantonese: "可見成功嘅電視廣告係同收視率息息相關。",
          pinyin: "Ho²gin³ xing⁴gung¹ gé³ din⁶xi⁶ guong²gou³ hei⁶ tung⁴ seo¹xi⁶lêd² xig¹xig¹-sêng¹guan¹.",
          mandarin: "可見成功的電視廣告是跟收視率息息相關。",
          audio: ""
        },
        {
          cantonese: "而收視率高低就係一間電視台辦得是否成功嘅主要標誌。",
          pinyin: "Yi⁴ seo¹xi⁶lêd² gou¹dei¹ zeo⁶ hei⁶ yed¹ gan¹ din⁶xi⁶toi⁴ ban⁶ deg¹ xi⁶feo² xing⁴gung¹ gé³ ju²yiu³ biu¹ji³.",
          mandarin: "而收視率高低就是一家電視台辦得是否成功的主要標誌。",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 25-2.mp3、25-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "商辦", pinyin: "sêng¹ban⁶", meaning: "商業化經營（指牟利機構）", audio: "" },
          { word: "收睇", pinyin: "seo¹tei²", meaning: "收看", audio: "" },
          { word: "出奇", pinyin: "cêd¹kéi⁴", meaning: "奇怪；奇異", audio: "" },
          { word: "事關", pinyin: "xi⁶guan¹", meaning: "因為", audio: "" },
          { word: "下下（都）", pinyin: "ha⁵ha⁵ (dou¹)", meaning: "事事處處（都）", audio: "" },
          { word: "冇乜可能", pinyin: "mou⁵ med¹ ho²neng⁴", meaning: "不大可能", audio: "" },
          { word: "一下間", pinyin: "yed¹ha⁵gan¹", meaning: "一下子", audio: "" },
          { word: "第一時間", pinyin: "dei⁶-yed¹ xi⁴gan³", meaning: "即時；儘可能快地", audio: "" },
          { word: "升跌", pinyin: "xing¹did³", meaning: "上漲和下跌（指物價）", audio: "" },
          { word: "受落", pinyin: "seo⁶log⁶", meaning: "接受、歡迎", audio: "" },
          { word: "套裝廣告", pinyin: "tou³zong¹ guong²gou³", meaning: "系列化廣告", audio: "" },
          { word: "熱線", pinyin: "yid⁶xin³", meaning: "服務性行業設立的、旨在方便顧客的專線電話", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：電視與影視",
            layout: "grid",
            items: [
              { word: "閂機", pinyin: "san¹géi¹", meaning: "", audio: "" },
              { word: "轉台", pinyin: "jun³toi⁴", meaning: "", audio: "" },
              { word: "錄影", pinyin: "lug⁶ying²", meaning: "", audio: "" },
              { word: "放帶／影碟", pinyin: "fong³dai² / ying²dib⁶", meaning: "", audio: "" },
              { word: "倒帶", pinyin: "dou³dai²", meaning: "", audio: "" },
              { word: "翻帶", pinyin: "fan¹dai²", meaning: "", audio: "" },
              { word: "電視劇集", pinyin: "din⁶xi⁶kég⁶zab⁶", meaning: "", audio: "" },
              { word: "追（劇集）", pinyin: "zêu¹ (kég⁶zab⁶)", meaning: "", audio: "" },
              { word: "中（英）文字幕", pinyin: "Zung¹ (Ying¹) men⁴ ji⁶mog⁶", meaning: "", audio: "" },
              { word: "武打片", pinyin: "mou⁵da²pin²", meaning: "", audio: "" },
              { word: "科幻片", pinyin: "fo¹wan⁶pin²", meaning: "", audio: "" },
              { word: "紀錄片", pinyin: "géi²lug⁶pin²", meaning: "", audio: "" }
            ]
          },
          {
            category: "（二）句子（下編原書不設普通話對譯）",
            layout: "sentences",
            items: [
              {
                cantonese: "「香港小姐」係指喺選美活動中得冠軍榮銜嘅佳麗。",
                pinyin: "“Hêng¹gong² xiu²zé²” hei⁶ ji² hei² xun²méi⁵ wud⁶dung⁶ zung¹ deg¹ gun³guen¹ wing⁴ham⁴ gé³ gai¹lei⁶.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "香港選美活動由一九四六年開始，到而家都經已有成六七十屆嘞。",
                pinyin: "Hêng¹gong² xun²méi⁵ wud⁶dung⁶ yeo⁴ yed¹-geo²-séi³-lug⁶ nin⁴ hoi¹qi², dou³ yi⁴ga¹ dou¹ ging¹yi⁵ yeo⁵ séng⁴ lug⁶-ced¹seb⁶ gai³ lag³.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "選美查實係美貌同智慧並重。",
                pinyin: "Xun²méi⁵ ca⁴sed⁶ hei⁶ méi⁵mao⁶ tung⁴ ji³wei³ bing⁶zung⁶.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "美貌包括面貌，外形比例同儀態，",
                pinyin: "Méi⁵mao⁶ bao¹kud³ min⁶mao⁶, ngoi⁶ying⁴ béi²lei⁶ tung⁴ yi⁴tai³,",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "而智慧就包括談吐對應，脾性品格，仲要有埋啲幽默感添。",
                pinyin: "yi⁴ ji³wei³ zeo⁶ bao¹kud³ tam⁴tou³ dêu³ying³, péi⁴xing³ ben²gag³, zung⁶ yiu³ yeo⁵mai⁴ di¹ yeo¹meg⁶gem² tim¹.",
                mandarin: "",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）「出奇」",
          explanation: "奇怪，奇異。多用來指罕見或始料不及的現象。",
          pairs: [
            { cantonese: "真係出奇嘞，隻杯係噉跌落地都唔爛喎。", mandarin: "真奇怪了，那隻杯子就這樣掉在地上也沒破。" },
            { cantonese: "踩單車唔扶住車把，有乜出奇啫。", mandarin: "蹬自行車不用把把兒，算什麼新鮮事兒？" }
          ]
        },
        {
          title: "（二）「事關」",
          explanation: "因為，表示原因或理由。",
          pairs: [
            { cantonese: "我冇打電話過嚟，事關我一下間搵唔到公共電話。", mandarin: "我沒有打電話過來，因為我一下子找不到公共電話。" },
            { cantonese: "我哋架車兜咗個大嗶先至入到新界，事關屯門嗰度大塞車。", mandarin: "我們的車子兜了個大圈兒才進入新界，因為屯門那邊堵車堵得慌。" }
          ]
        },
        {
          title: "（三）「下下」",
          explanation: "泛指事事、處處、任何時候，或表示動作行為的經常性。",
          pairs: [
            { cantonese: "自己要親自郁手做下，唔好下下都求人。", mandarin: "自己要動手試試，別事事處處都求人。" },
            { cantonese: "要預早啲買飛，旅遊旺季下下都買唔到㗎。", mandarin: "要早點買票，旅遊旺季買不到票是常有的事。" }
          ]
        },
        {
          title: "（四）「受落」",
          explanation: "接受、歡迎。指觀眾或聽眾接受、認同某種新的事物（如：節目的品味、球隊的打法、演員的風格、廣告的噱頭、報刊報導的手法乃至社會各方面新人的出現及其形象）。一般用於被動語式：",
          pairs: [
            { cantonese: "球隊嘅外援球員開始畀球迷受落。", mandarin: "球隊裏的外援球員開始為球迷接受、讚賞。" }
          ]
        },
        {
          title: "（五）「一下間」",
          explanation: "一時，表示臨時性或偶然性。",
          pairs: [
            { cantonese: "我一下間諗唔起佢係邊個。", mandarin: "我一時想不起他是誰。" },
            { cantonese: "佢一下間醒起有個電話要打。", mandarin: "他突然想起有一個電話要打。" }
          ]
        }
      ],

      // 下編無語音講解（自動隱藏）
      phonetics: null,

      // 五（一）特有詞講解：文化詞（甲）
      grammar: [
        {
          title: "文化詞（甲）",
          explanation: "文化詞指在特定社會或社區環境中使用的詞語。兩種語言（方言）之間往往因經濟發展程度、社會態度或文化習慣的不同而出現指稱缺項，這類詞在另一種語言中往往沒有等值詞語，要麼整個吸收，要麼加以說明：",
          cards: [
            {
              term: "轆爆咭",
              mandarin: "關乎經濟發展程度",
              desc: "指由於信用卡的信用額已超過，持有者無法再通過自動櫃員機取款或到商店購物。"
            },
            {
              term: "混合語",
              mandarin: "關乎社會態度",
              desc: "指學校授課夾雜使用中、英雙語，或者採用英文課本而用中文教授。"
            },
            {
              term: "手信",
              mandarin: "關乎文化習慣",
              desc: "專指外遊者從旅遊地帶回的土特產，以作為饋贈親友的禮品。"
            }
          ]
        }
      ],

      // 五（二）粵語趣談：阿燦
      cultureNote: {
        title: "阿燦",
        content: "香港話充滿活力，影視界是其重要養料來源，「阿燦」便是由影視滲透到社會層面的代表。上世紀六十年代末大批內地年輕人抵港，面對陌生環境與文化產生種種不協調；1979 年香港無線電視台長篇劇集《網中人》中廖偉雄飾演的主角，取名受粵語喜劇型音響效果「喳撐篤撐」（ca¹cang³-dug¹cang³）、「程程撐撐」（qing⁴qing⁴-cang⁴cang⁴）啟發而定為「程燦」，昵稱「阿燦」。隨時代與形勢演變，這個稱呼亦衍生出多組對照詞：",
        cards: [
          {
            term: "阿燦",
            mandarin: "1979 年《網中人》角色",
            desc: "因劇集收視極高，由悲喜劇人物演變為當時社會對新移民的泛稱。"
          },
          {
            term: "燦哥／燦妹 vs 表哥／表妹",
            mandarin: "衍生仿稱",
            desc: "由「阿燦」衍生出「燦哥」、「燦妹」，與品位稍高的「表哥」、「表妹」相對。"
          },
          {
            term: "港燦／加燦／美燦",
            mandarin: "新形勢下的反譏調侃",
            desc: "事過境遷，在「人仔（人民幣）大過港紙（港幣）」的新形勢下出現調侃意味的「港燦」，而從加拿大、美國回流香港者則被反譏為「加燦」、「美燦」。"
          }
        ]
      },

      // 六、傳意項目介紹：責備（純閱讀，無音頻）
      communicative: {
        topic: "責備",
        items: [
          { phrase: "【直接的責備】（1）點搞㗎", example: "點搞㗎，我明明叫你琴日搞掂晒啲嘢㗎嘛，而家至做咗一半！" },
          { phrase: "【直接的責備】（2）乜咁烏龍㗎", example: "乜咁烏龍㗎，叫你買十二號嘅車飛，你買咗十一號。" },
          { phrase: "【直接的責備】（3）點解咁漏氣㗎", example: "點解咁漏氣㗎，架車都開走咗咯。" },
          { phrase: "【委婉的責備】（1）有冇搞錯呀", example: "有冇搞錯呀，遲到咗成個鐘頭。" },
          { phrase: "【委婉的責備】（2）我都唔明你點搞嘅", example: "我都唔明你點搞嘅，借本書畀你又會唔見咗嘅。" },
          { phrase: "【委婉的責備】（3）噉似乎唔係幾好嘞", example: "明明係你唔啱，仲理由多多，噉似乎唔係幾好嘞。" }
        ]
      },

      // 七、會話聆聽練習（預留 25-4.mp3 時間軸）
      listening: {
        title: "七、會話聆聽練習",
        fullAudio: "",
        groups: [
          {
            title: "會話（一）",
            lines: [
              { speaker: "甲", text: "電視你睇邊個台多？", audio: "" },
              { speaker: "乙", text: "我不樓睇開「亞視」嘅，不過，耐唔耐都轉下台。", audio: "" },
              { speaker: "甲", text: "我都係。", audio: "" },
              { speaker: "乙", text: "噉你鍾意睇邊啲節目多啲㗎？", audio: "" },
              { speaker: "甲", text: "足球啦，英國足球、意大利足球……", audio: "" },
              { speaker: "乙", text: "我鍾意睇動物世界，覺得佢哋好可愛。", audio: "" },
              { speaker: "甲", text: "舊時我都追下《包青天》嘅，而家都睇到厭晒。", audio: "" },
              { speaker: "乙", text: "我奉旨唔追劇，成日唔係打打殺殺，就係又喊又笑，無厘頭。", audio: "" }
            ]
          },
          {
            title: "會話（二）",
            lines: [
              { speaker: "甲", text: "我睇電視鍾意睇廣告。", audio: "" },
              { speaker: "乙", text: "噉都好睇嘅。", audio: "" },
              { speaker: "甲", text: "幾好㗎。香港電視嘅廣告有番一定水準㗎。", audio: "" },
              { speaker: "乙", text: "你鍾意睇邊條廣告呢？", audio: "" },
              { speaker: "甲", text: "啱睇就睇，睇佢哋嘅意念囉、手法囉……", audio: "" },
              { speaker: "乙", text: "哈，有隻啤酒廣告畀人鋤，話歧視女性喎。", audio: "" },
              { speaker: "甲", text: "歧視女性幾時都唔啱，但係人哋廣告有冇真係歧視就好難講。", audio: "" },
              { speaker: "乙", text: "動機與效果問題，好多時都係見仁見智嘅啫。", audio: "" }
            ]
          }
        ]
      },

      // 九、討論
      exerciseGroups: [
        {
          title: "九、討論",
          instruction: "結合本課內容，試用粵語口頭回答及討論下列問題。",
          type: "reveal",
          items: [
            { question: "呢排邊隻電視廣告你至鍾意㗎？" },
            { question: "你有冇試過追劇集㗎？係追邊套呀？" },
            { question: "試比較一下本港幾家電視台。" }
          ]
        }
      ],

      // 下編無粵字辨認，留空自動隱藏
      cantoneseChars: [],

      // 八、短文朗讀（預留 25-5.mp3）
      reading: {
        title: "八、短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "而家香港幾家電視台嘅收視率（seo¹xi⁶lêd²），都唔係自己調查公佈嘅，都係委託專業嘅市場調查機構去調查。呢啲機構頗有聲譽（xing¹yu⁶），唔會立亂發佈虛假（hêu¹ga²）結果。佢哋會堅持循（cên⁴）正途賺錢，斷斷唔會為咗些少收買錢而使自己今後喺同行中永遠無法立足。電視收視率通常係一個季度調查一次。調查辦法係將全香港劃分成幾個大區，然後根據各區人口嘅密度比例計出每區嘅被訪人數，再按照被調查者嘅性別、年齡、文化程度、職業、愛好、家庭收入、家居環境等因素作適當嘅調整。調查嘅內容主要係：你琴日有冇收睇電視節目？睇嘅係邊個台嘅節目？睇咗幾耐？睇咗邊啲節目？間中有冇轉下台睇第啲節目？等等。咁樣嘅調查係有其可信度嘅。",
            audio: ""
          }
        ]
      }
    },

    // ==================== 第 26 課：食在香港（已完整填寫） ====================
    {
      id: 26,
      part: "下編",
      title: "食在香港",
      pinyinTitle: "Xig⁶ zoi⁶ Hêng¹gong²",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "朝早有早茶，晏晝有飯市，三點以後下午茶，四點開始設雀局，六點晚飯小菜，直落到三更半夜。",
        pinyin: "Jiu¹zou² yeo⁵ zou²ca⁴, an³zeo³ yeo⁵ fan⁶xi⁵, sam¹ dim² yi⁵heo⁶ ha⁶ng⁵ca⁴, séi³ dim² hoi¹qi² qid³ zêg³gug⁶, lug⁶ dim² man⁵fan⁶-xiu²coi³, jig⁶log⁶ dou³ sam¹gang¹-bun³yé⁶.",
        mandarin: "早上有早茶，中午有正餐，三點以後下午茶，四點開始有麻將供消遣，六點晚飯炒菜，一直盡興到午夜。"
      },

      // 一、課文與普通話對譯（預留 26-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "俗語有話：「民以食為天。」",
          pinyin: "Zug⁶yu⁵ yeo⁵ wa⁶: “men⁴ yi⁵ xig⁶ wei⁴ tin¹.”",
          mandarin: "俗話說：「民以食為天。」",
          audio: ""
        },
        {
          cantonese: "香港人特別講究口福。",
          pinyin: "Hêng¹gong²yen⁴ deg⁶bid⁶ gong²geo³ heo²fug¹.",
          mandarin: "香港人特別講究口福。",
          audio: ""
        },
        {
          cantonese: "首先講究食得好。",
          pinyin: "Seo²xin¹ gong²geo³ xig⁶ deg¹ hou².",
          mandarin: "首先講究吃得好。",
          audio: ""
        },
        {
          cantonese: "喺香港主要係粵菜，菜式口味一般以清、鮮、嫩、滑、爽為主。",
          pinyin: "Hei² Hêng¹gong² ju²yiu³ hei⁶ yud⁶coi³, coi³xig¹ heo²méi⁶ yed¹bun¹ yi⁵ qing¹, xin¹, nün⁶, wad⁶, song² wei⁴ ju².",
          mandarin: "香港流行的主要是粵菜，菜式口味一般以清、鮮、嫩、滑和爽口為主。",
          audio: ""
        },
        {
          cantonese: "炮製嗰陣又講究色、香、味、形，冇花冇假。",
          pinyin: "Pao³zei³ go²zen² yeo⁶ gong²geo³ xig¹, hêng¹, méi⁶, ying⁴, mou⁵fa¹ mou⁵ga².",
          mandarin: "製作的時候又講究色、香、味、形，沒有半點虛假。",
          audio: ""
        },
        {
          cantonese: "務求整出嚟嘅菜又好睇又好食，一啲都唔肥膩。",
          pinyin: "Mou⁶keo⁴ jing² cêd¹lei⁴ gé³ coi³ yeo⁶ hou²tei² yeo⁶ hou²xig⁶, yed¹di¹ dou¹ m⁴ féi⁴néi⁶.",
          mandarin: "務求做出來的菜又好看又好吃，一點兒也不膩。",
          audio: ""
        },
        {
          cantonese: "講到湯水，更加冇得彈。",
          pinyin: "Gong²dou³ tong¹sêu², geng³ga¹ mou⁵ deg¹ tan⁴.",
          mandarin: "說到湯水，更是美味無窮，無可挑剔。",
          audio: ""
        },
        {
          cantonese: "春夏以清潤為主，秋冬就重滋補。",
          pinyin: "Cên¹-ha⁶ yi⁵ qing¹yên⁶ wei⁴ ju², ceo¹-dung¹ zeo⁶ zung⁶ ji¹bou².",
          mandarin: "春夏以清潤為主，秋冬則重滋補。",
          audio: ""
        },
        {
          cantonese: "其次，就係要食得自在，食得方便。",
          pinyin: "Kéi⁴qi³, zeo⁶hei⁶ yiu³ xig⁶ deg¹ ji⁶zoi⁶, xig⁶ deg¹ fong¹bin⁶.",
          mandarin: "其次，就是要吃得自在，吃得方便。",
          audio: ""
        },
        {
          cantonese: "通街啲酒樓裝修得鬼火咁靚，",
          pinyin: "Tung¹gai¹ di¹ zeo²leo⁴ zong¹seo¹ deg¹ guei²fo² gem³ léng³,",
          mandarin: "不管在哪兒的飯館都裝修得非常漂亮，",
          audio: ""
        },
        {
          cantonese: "無非係迎合香港人食「情調」嘅文化要求啫。",
          pinyin: "mou⁴féi¹ hei⁶ ying⁴heb⁶ Hêng¹gong²yen⁴ xig⁶ “qing⁴diu⁶” gé³ men⁴fa³ yiu¹keo⁴ zé¹.",
          mandarin: "這無非為了迎合香港人吃「情調」的文化要求罷了。",
          audio: ""
        },
        {
          cantonese: "食肆通常每日營業十五六個鐘。",
          pinyin: "Xig⁶xi³ tung¹sêng⁴ mui⁵ yed⁶ ying⁴yib⁶ seb⁶ng⁵-lug⁶ go³ zung¹.",
          mandarin: "茶樓酒肆通常每天營業十五六個小時。",
          audio: ""
        },
        {
          cantonese: "朝早有早茶，晏晝有飯市，三點以後下午茶，四點開始設雀局，六點晚飯小菜，直落到三更半夜。",
          pinyin: "Jiu¹zou² yeo⁵ zou²ca⁴, an³zeo³ yeo⁵ fan⁶xi⁵, sam¹ dim² yi⁵heo⁶ ha⁶ng⁵ca⁴, séi³ dim² hoi¹qi² qid³ zêg³gug⁶, lug⁶ dim² man⁵fan⁶-xiu²coi³, jig⁶log⁶ dou³ sam¹gang¹-bun³yé⁶.",
          mandarin: "早上有早茶，中午有正餐，三點以後下午茶，四點開始有麻將供消遣，六點晚飯炒菜，一直盡興到午夜。",
          audio: ""
        },
        {
          cantonese: "撞啱擺酒，場面之墟冚畀人嘅印象係香港人正一係識飲識食嘅一族。",
          pinyin: "Zong⁶ngam¹ bai²zeo², cêng⁴min² ji¹ hêu¹hem⁶ béi² yen⁴ gé³ yen³zêng⁶ hei⁶ Hêng¹gong²yen⁴ jing³yed¹ hei⁶ xig¹yem² xig¹xig⁶ gé³ yed¹ zug⁶.",
          mandarin: "遇上宴會，場面之熱鬧給人的印象是香港人不愧為美食一族。",
          audio: ""
        },
        {
          cantonese: "最後就係乜嘢菜式喺香港都會食得到。",
          pinyin: "Zêu³heo⁶ zeo⁶hei⁶ med¹yé⁵ coi³xig¹ hei² Hêng¹gong² dou¹ wui⁵ xig⁶ deg¹ dou².",
          mandarin: "最後就是什麼菜式在香港都會嚐得到。",
          audio: ""
        },
        {
          cantonese: "中餐嚟講，除咗粵菜，仲有正宗嘅京、滬、川、潮呢啲地方菜。",
          pinyin: "Zung¹can¹ lei⁴ gong², cêu⁴zo² yud⁶coi³, zung⁶ yeo⁵ jing³zung¹ gé³ ging¹, wu⁶, qun¹, qiu⁴ ni¹di¹ déi⁶fong¹ coi³.",
          mandarin: "中餐來說，除了粵菜，還有正宗的京、滬、川、潮這些地方菜。",
          audio: ""
        },
        {
          cantonese: "西餐嚟講就多咯，總之形容香港為「國際食街」就啱到極。",
          pinyin: "Sei¹can¹ lei⁴ gong² zeo⁶ do¹ lo³, zung²ji¹ ying⁴yung⁴ Hêng¹gong² wei⁴ “guog³zei³ xig⁶gai¹” zeo⁶ ngam¹ dou³ gig⁶.",
          mandarin: "西餐來說，種類可多了；總之，形容香港為「國際食街」就一點沒錯。",
          audio: ""
        },
        {
          cantonese: "美國麥當勞漢堡包同意大利薄餅唔在講，",
          pinyin: "Méi⁵guog³ Meg⁶dong¹lou¹ hon³bou²bao¹ tung⁴ Yi³dai⁶léi⁶ bog⁶béng² m⁴ zoi⁶ gong²,",
          mandarin: "美國麥當勞漢堡包和意大利比薩餅自不待言，",
          audio: ""
        },
        {
          cantonese: "喺香港大行其道嘅，仲有日本菜、韓國菜、泰國菜等等。",
          pinyin: "hei² Hêng¹gong² dai⁶heng⁴ kéi⁴ dou⁶ gé³, zung⁶ yeo⁵ Yed⁶bun²coi³, Hon⁴guog³coi³, Tai³guog³coi³ deng²deng².",
          mandarin: "在香港大行其道的，還有日本菜、韓國菜、泰國菜，等等。",
          audio: ""
        },
        {
          cantonese: "而歐洲菜餚嗰啲法國菜、意大利菜嘅水準一啲都唔輸蝕過「祖家」。",
          pinyin: "Yi⁴ Eo¹zeo¹ coi³ngao⁴ go²di¹ Fad³guog³coi³, Yi³dai⁶léi⁶coi³ gé³ sêu²zên² yed¹di¹ dou¹ m⁴ xu¹xid⁶ guo³ “zou²ga¹”.",
          mandarin: "而（本地所見的）歐洲菜餚中那些法國菜、意大利菜的水平並不遜色於其「原產地」的。",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 26-2.mp3、26-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "爽", pinyin: "song²", meaning: "爽口（指食物）", audio: "" },
          { word: "炮製", pinyin: "pao³zei³", meaning: "製作（不含貶義）", audio: "" },
          { word: "冇花冇假", pinyin: "mou⁵fa¹ mou⁵ga²", meaning: "真實的；沒有半點虛假", audio: "" },
          { word: "整", pinyin: "jing²", meaning: "弄；做", audio: "" },
          { word: "肥膩", pinyin: "féi⁴néi⁶", meaning: "油膩", audio: "" },
          { word: "通街", pinyin: "tung¹gai¹", meaning: "到處；滿街", audio: "" },
          { word: "酒樓", pinyin: "zeo²leo⁴", meaning: "大飯館", audio: "" },
          { word: "鬼火咁靚", pinyin: "guei²fo² gem³ léng³", meaning: "非常漂亮", audio: "" },
          { word: "啫", pinyin: "zé¹", meaning: "〔助詞〕罷了", audio: "" },
          { word: "食肆", pinyin: "xig⁶xi³", meaning: "茶樓酒肆", audio: "" },
          { word: "飯市", pinyin: "fan⁶xi⁵", meaning: "飯館中午供應主食的服務", audio: "" },
          { word: "雀局", pinyin: "zêg³gug⁶", meaning: "大飯館設立的有麻將娛樂的飯局", audio: "" },
          { word: "直落", pinyin: "jig⁶log⁶", meaning: "延續下去（指活動）", audio: "" },
          { word: "擺酒", pinyin: "bai²zeo²", meaning: "設宴", audio: "" },
          { word: "墟冚", pinyin: "hêu¹hem⁶", meaning: "盛大（指場面）", audio: "" },
          { word: "正一", pinyin: "jing³yed¹", meaning: "真正的；名副其實", audio: "" },
          { word: "識飲識食", pinyin: "xig¹yem² xig¹xig⁶", meaning: "會吃會喝", audio: "" },
          { word: "一族", pinyin: "yed¹ zug⁶", meaning: "興趣、習慣相近的一群人", audio: "" },
          { word: "啱到極", pinyin: "ngam¹ dou³ gig⁶", meaning: "一點兒沒錯", audio: "" },
          { word: "意大利薄餅", pinyin: "Yi³dai⁶léi⁶ bog⁶béng²", meaning: "比薩餅（pizza）", audio: "" },
          { word: "唔在講", pinyin: "m⁴ zoi⁶ gong²", meaning: "自不待言", audio: "" },
          { word: "水準", pinyin: "sêu²zên²", meaning: "水平", audio: "" },
          { word: "輸蝕", pinyin: "xu¹xid⁶", meaning: "遜色；比不上", audio: "" },
          { word: "祖家", pinyin: "zou²ga¹", meaning: "原產地；原出處", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：香港飲食與食肆",
            layout: "grid",
            items: [
              { word: "加一", pinyin: "ga¹yed¹", meaning: "", audio: "" },
              { word: "貼士", pinyin: "tib¹xi²", meaning: "", audio: "" },
              { word: "埋單", pinyin: "mai⁴dan¹", meaning: "", audio: "" },
              { word: "卡位", pinyin: "ka¹wei²", meaning: "", audio: "" },
              { word: "鋸扒", pinyin: "gêu³pa²", meaning: "", audio: "" },
              { word: "𨂾枱腳", pinyin: "yang³ toi²gêg³", meaning: "", audio: "" },
              { word: "下午茶", pinyin: "ha⁶ng⁵ca⁴", meaning: "", audio: "" },
              { word: "食「蒲飛（buffet）」", pinyin: "xig⁶ “bou⁶féi¹”", meaning: "", audio: "" },
              { word: "打邊爐", pinyin: "da²bin¹lou⁴", meaning: "", audio: "" },
              { word: "茶餐廳", pinyin: "ca⁴can¹téng¹", meaning: "", audio: "" },
              { word: "大排檔", pinyin: "dai⁶pai⁴dong³", meaning: "", audio: "" },
              { word: "快餐店", pinyin: "fai³can¹dim³", meaning: "", audio: "" }
            ]
          },
          {
            category: "（二）句子（下編原書不設普通話對譯）",
            layout: "sentences",
            items: [
              {
                cantonese: "香港通街都係食肆，好難搵到一條街係冇嘅。",
                pinyin: "Hêng¹gong² tung¹gai¹ dou¹ hei⁶ xig⁶xi³, hou² nan⁴ wen²dou² yed¹ tiu⁴ gai¹ hei⁶ mou⁵ gé³.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "茶樓飯店、餐室酒廊、糖水屋、咖啡館，林林總總。",
                pinyin: "Ca⁴leo⁴-fan⁶dim³, can¹sed¹-zeo²long⁴, tong⁴sêu²ug¹, ga³féi¹gun², lem⁴lem⁴-zung²zung².",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "而食品豐富，加工講究，服務周到，豐儉由人。",
                pinyin: "Yi⁴ xig⁶ben² fung¹fu³, ga¹gung¹ gong²geo³, fug⁶mou⁶ zeo¹dou³, fung¹gim⁶ yeo⁴yen⁴.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "正所謂乜都有得食，點食法都得；而且乜嘢價錢，乜嘢時間都有得食。",
                pinyin: "Jing³so²wei⁶ med¹ dou¹ yeo⁵ deg¹ xig⁶, dim² xig⁶fad³ dou¹ deg¹; yi⁴cé² med¹yé⁵ ga³qin⁴, med¹yé⁵ xi⁴gan³ dou¹ yeo⁵ deg¹ xig⁶.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "若將香港叫做大食街，實不為過。",
                pinyin: "Yêg⁶ zêng¹ Hêng¹gong² giu³zou⁶ dai⁶xig⁶gai¹, sed⁶ bed¹ wei⁴ guo³.",
                mandarin: "",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）「俗語有話」",
          explanation: "用於引用俗語來強調自己的看法。",
          pairs: [
            { cantonese: "着番件靚衫啦，俗語有話，「人要衣裝，佛要金裝」嘛。", mandarin: "穿套漂亮的衣服吧，俗語說，「人要衣裝，佛要金裝」。" },
            { cantonese: "俗語有話，「一人計短二人計長」，大家諗下計。", mandarin: "俗話說，「一人計短二人計長」，大家出出主意吧。" }
          ]
        },
        {
          title: "（二）「冇花冇假」",
          explanation: "沒有半點作偽虛假的成分。",
          pairs: [
            { cantonese: "呢套茶具冇崩冇爛、冇花冇假。", mandarin: "這套茶具，完整無缺，絕對是真品。" },
            { cantonese: "佢點講我就點話你知，冇花冇假。", mandarin: "他怎麼說我就怎麼說給你聽，沒有半點摻假。" }
          ]
        },
        {
          title: "（三）「爽」",
          explanation: "普通話的「爽」有三個意思：一、清亮（秋高氣爽）；二、率直（性格直爽）；三、舒服（身體不爽，不常用）。粵語裏這三個均為常用義，並且還有第四個意義，即「爽口」義。",
          pairs: [
            { cantonese: "做完嘢沖個涼，真係夠晒爽。（表「舒服」）", mandarin: "工作完了洗個澡，那個美勁兒就別提啦。" },
            { cantonese: "呢碌蔗食落真係爽。（表「爽口」）", mandarin: "這根甘蔗吃着很爽口。" }
          ]
        },
        {
          title: "（四）「啫」",
          explanation: "語氣助詞。表示事物的性質、程度、數量等的低限，即「僅此而已」的意思，相當於普通話的「罷了」。可跟「先至、無非」等詞前後呼應。",
          pairs: [
            { cantonese: "佢有啲感冒啫，唔緊要。（表示性質）", mandarin: "他不過有點兒感冒罷了，不要緊的。" },
            { cantonese: "對皮鞋唔算貴，三百零文啫。（表示數量）", mandarin: "那對皮鞋不算貴，才三百來塊而已。" }
          ]
        },
        {
          title: "（五）「輸蝕」",
          explanation: "比不上。常用於表示比較的句子裏。",
          pairs: [
            { cantonese: "佢咁高，你咁矮，打籃球肯定你輸蝕啦。", mandarin: "他那麼高，你那麼矮，打籃球肯定你輸。" },
            { cantonese: "你以為唱歌我會輸蝕過你咩？", mandarin: "你以為唱歌我會比不上你嗎？" }
          ]
        }
      ],

      // 下編無語音講解（自動隱藏）
      phonetics: null,

      // 五（一）特有詞講解：文化詞（乙）
      grammar: [
        {
          title: "文化詞（乙）",
          explanation: "香港話裏的「飯市」、「雀局」所代表的指稱在內地飲食業中並不存在，因此沒有相應的等值詞語；「祖家」亦屬因歷史背景產生的文化詞：",
          cards: [
            {
              term: "飯市",
              mandarin: "上午十一時至下午三時",
              desc: "飯館在這段服務時間內基本上只供應點心（如蝦餃、燒賣等）和廉價的粥粉麵飯（「飯」尤指「盅頭飯」即蓋飯及「碟飯」），顧客亦可點菜喝酒。"
            },
            {
              term: "雀局",
              mandarin: "下午四時至九時或更晚",
              desc: "飯館在這段服務時間，把部分廳堂隔開成大小不一的房間，以供顧客吃飯前後有麻將消遣。"
            },
            {
              term: "祖家",
              mandarin: "本義「宗主國」／引申「來源地」",
              desc: "本課文取其引申義指「來源地」；回歸之前的香港用來代稱英國，「回祖家去」即指英國人離港回英國。"
            }
          ]
        }
      ],

      // 五（二）粵語趣談：鑊
      cultureNote: {
        title: "鑊",
        content: "共同語的「鍋」是統稱；粵語則按形狀細分為二：有壁底平的叫「煲」，無壁底圓的叫「鑊」。《淮南子·說山訓》注：「有足曰鼎，無足曰鑊」，可見「鑊」是存留在粵語中的古漢語詞。二百多年前廣東沿海移民赴美西，令「鑊」直接音譯為英語 wok，收入各大英語辭典。傳統生鐵大深鑊炒菜能炒出「鑊氣」（大火炒菜時菜肉帶出的油香氣味，吃起來夠「香口」）。配套有鑊鏟、鑊蓋、大鑊細鑊；當今潮語中的「鑊」則多具負面比喻義：",
        cards: [
          {
            term: "大鑊",
            mandarin: "棘手的麻煩事",
            desc: "字面指大號的鑊，比喻事態不妙、大禍臨頭。",
            example: "大鑊！（糟極了！）／ 呢件事好大鑊！（這件事情非常棘手。）"
          },
          {
            term: "孭鑊",
            mandarin: "背黑鍋",
            example: "畀個鑊佢孭。（讓他背上黑鍋。）"
          },
          {
            term: "補鑊",
            mandarin: "亡羊補牢",
            example: "佢知道衰咗，諗計補鑊。（他知道糟了，趕緊想辦法補救。）"
          },
          {
            term: "炒鑊",
            mandarin: "吵架",
            example: "唉，琴日同老婆炒鑊勁嘅。（唉，昨天跟太太吵架吵得很厲害。）"
          }
        ]
      },

      // 六、傳意項目介紹：讚賞（純閱讀，無音頻）
      communicative: {
        topic: "讚賞",
        items: [
          { phrase: "【對人的讚賞】（1）真係得人鍾意", example: "你個女好趣致，真係得人鍾意。" },
          { phrase: "【對人的讚賞】（2）確實人見人愛", example: "你個女好趣致，確實人見人愛。" },
          { phrase: "【對人的讚賞】（3）夠晒威水", example: "你着起呢件衫，夠晒威水。" },
          { phrase: "【對人的讚賞】（4）零舍有型有款", example: "你着起呢件衫，零舍有型有款。" },
          { phrase: "【對事物的讚賞】（1）好食到飛起", example: "嗰間酒樓啲菜，好食到飛起。" },
          { phrase: "【對事物的讚賞】（2）零舍唔同過人", example: "嗰間酒樓啲菜，零舍唔同過人。" },
          { phrase: "【對事物的讚賞】（3）一流", example: "嗰度啲風景一流。" },
          { phrase: "【對事物的讚賞】（4）冇得彈", example: "嗰度啲風景冇得彈。" },
          { phrase: "【對讚賞的應答】（1）唔敢當", example: "——你香港話講得幾好噃。 ——唔敢當。" },
          { phrase: "【對讚賞的應答】（2）過獎", example: "——你整啲餸真係好味道嘞。 ——你過獎啫。" },
          { phrase: "【對讚賞的應答】（3）乜說話", example: "——冇見咁耐，你仲係咁後生噃。 ——乜說話吖。" }
        ]
      },

      // 七、會話聆聽練習（預留 26-4.mp3 時間軸）
      listening: {
        title: "七、會話聆聽練習",
        fullAudio: "",
        groups: [
          {
            title: "會話（一）",
            lines: [
              { speaker: "甲", text: "嘩，呢度又開多間「阿二靚湯」。", audio: "" },
              { speaker: "乙", text: "咦，係喎。早幾日我淨係見啲工人喺度裝修。當時唔在意，亦冇打探係咪。", audio: "" },
              { speaker: "甲", text: "而家興開專門店，你睇連湯水都可以搞專門店嘅。", audio: "" },
              { speaker: "乙", text: "「民以食為天」吖嘛。", audio: "" },
              { speaker: "甲", text: "話時話，「阿二靚湯」喺香港地都約莫開咗十零間分店㗎喇。", audio: "" },
              { speaker: "乙", text: "聽講仲開到上廣州添。", audio: "" },
              { speaker: "甲", text: "呢啲就係叫做生意眼嘞。", audio: "" },
              { speaker: "乙", text: "品質從佳、管理從嚴、經營有方，抵佢發嘅。", audio: "" }
            ]
          },
          {
            title: "會話（二）",
            lines: [
              { speaker: "甲", text: "聽日老細請飲，究竟去邊度食？", audio: "" },
              { speaker: "乙", text: "咪去西貢食海鮮囉。", audio: "" },
              { speaker: "甲", text: "嘩，海鮮膽固醇好高個噃。", audio: "" },
              { speaker: "乙", text: "怕膽固醇高咪飲啲酒囉。", audio: "" },
              { speaker: "甲", text: "酒可以解膽固醇，你係喺邊度聽返嚟㗎？", audio: "" },
              { speaker: "乙", text: "報紙囉。嗱，呢份報紙嘅飲食版有介紹。", audio: "" },
              { speaker: "甲", text: "哈，以前真係未諗過呢樣嘢啫。", audio: "" },
              { speaker: "乙", text: "聽講聽日提早一句鐘放工，自己揸車去，喺西貢公路迴旋處度等。", audio: "" }
            ]
          }
        ]
      },

      // 九、討論
      exerciseGroups: [
        {
          title: "九、討論",
          instruction: "結合本課內容，試用粵語口頭回答及討論下列問題。",
          type: "reveal",
          items: [
            { question: "你晚黑係出街食飯定係自己煮呀？" },
            { question: "香港前一輪興素菜館，你試過未呀？" },
            { question: "你有冇話去開邊間茶樓飲茶㗎？" }
          ]
        }
      ],

      // 下編無粵字辨認，留空自動隱藏
      cantoneseChars: [],

      // 八、短文朗讀（預留 26-5.mp3）
      reading: {
        title: "八、短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "香港人興（hing³）飲茶，平日返工之前上茶樓「一盅兩件」兼夾嘆冷氣睇報紙。節日假日更帶埋一家大細歡聚一堂，敍下天倫之樂。其實香港飲茶嘅人幾時都咁多，親朋相聚、商務活動、工作午餐、午後消閒，都好興約埋一齊去飲茶。講到飲乜嘢茶，香港人以前一路都係飲開紅茶，有一排興飲「菊普」，即係普洱茶摳（keo¹）埋啲杭菊落去。早市飲茶以點心為主，品種多多。鹹點心有蝦餃、燒賣、鳳爪，等等；甜點心有蓮蓉包、馬蹄糕、芒果布甸，等等。總之，多到你唔知揀乜。之外，仲有腸粉同粥品，皮蛋瘦肉粥呀，柴魚花生粥呀，叫一碗滾熱辣嘅粥，糁（sem²）啲薄脆同胡椒粉落去，食起上嚟唔知幾和味（wo⁴méi⁶）。午市除咗有點心供應之外，仲有粉、麵、飯。幾個人叫三兩籠點心，整個窩麵或者炒碟飯就夠晒皮，又經濟又實惠。所以話啫，飲茶呢樣嘢經已成咗香港人飲食習慣嘅一部分。",
            audio: ""
          }
        ]
      }
    },
    // ==================== 第 27 課：「女人街」（已完整填寫） ====================
    {
      id: 27,
      part: "下編",
      title: "「女人街」",
      pinyinTitle: "“Nêu⁵ yen² gai¹”",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "「女人街」直到而家仲係通菜街嗰段最旺。",
        pinyin: "“Nêu⁵ yen²gai¹” jig⁶ dou³ yi⁴ga¹ zung⁶ hei⁶ Tung¹coi³ Gai¹ go² dün⁶ zêu³ wong⁶.",
        mandarin: "「女人街」直到現在還是通菜街那一段最興盛。"
      },

      // 一、課文與普通話對譯（預留 27-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "香港係商品極之豐富嘅消費城市，有「購物天堂」之稱。",
          pinyin: "Hêng¹gong² hei⁶ sêng¹ben² gig⁶ji¹ fung¹fu³ gé³ xiu¹fei³ xing⁴xi⁵, yeo⁵ “geo³med⁶ tin¹tong⁴” ji¹ qing¹.",
          mandarin: "香港是商品十分豐富的消費城市，有「購物天堂」之稱。",
          audio: ""
        },
        {
          cantonese: "大商場、小商店假假地都過萬間。",
          pinyin: "Dai⁶ sêng¹cêng⁴, xiu² sêng¹dim³ ga²ga²déi² dou¹ guo³ man⁶ gan¹.",
          mandarin: "大商場、小商店少說也超過一萬家。",
          audio: ""
        },
        {
          cantonese: "各式各樣嘅招牌幾乎遮天蔽日。",
          pinyin: "Gog³xig¹-gog³yêng⁶ gé³ jiu¹pai⁴ géi¹fu⁴ zé¹tin¹-bei³yed⁶.",
          mandarin: "各式各樣的招牌幾乎遮天蔽日。",
          audio: ""
        },
        {
          cantonese: "店舖出售嘅貨物嚟自全世界，",
          pinyin: "Dim³pou³ cêd¹seo⁶ gé³ fo³med⁶ lei⁴ ji⁶ qun⁴ sei³gai³,",
          mandarin: "店舖出售的貨物來自全世界，",
          audio: ""
        },
        {
          cantonese: "品種繁多、色彩斑斕，令人眼花繚亂，目不暇接。",
          pinyin: "ben²zung² fan⁴do¹, xig¹coi² ban¹lan⁴, ling⁶ yen⁴ ngan⁵fa¹-liu⁴lün⁶, mug⁶bed¹ha⁴jib³.",
          mandarin: "品種繁多、色彩斑斕，使人眼花繚亂，目不暇接。",
          audio: ""
        },
        {
          cantonese: "喺鬧市，有為富裕階層開設嘅豪華商場。",
          pinyin: "Hei² nao⁶xi⁵, yeo⁵ wei⁶ fu³yu⁶ gai¹ceng⁴ hoi¹qid³ gé³ hou⁴wa⁴ sêng¹cêng⁴.",
          mandarin: "在鬧市，有為富裕階層開設的豪華商場。",
          audio: ""
        },
        {
          cantonese: "亦有面向一般市民嘅價廉物美嘅露天攤檔，譬如講，「女人街」。",
          pinyin: "Yig⁶ yeo⁵ min⁶hêng³ yed¹bun¹ xi⁵men⁴ gé³ ga³lim⁴-med⁶méi⁵ gé³ lou⁶tin¹ tan¹dong³, péi³yu⁴ gong², “Nêu⁵yen²gai¹”.",
          mandarin: "也有面向一般市民的、價廉物美的露天攤市，譬如說，「女人街」。",
          audio: ""
        },
        {
          cantonese: "打開九龍地圖，你係搵唔到「女人街」呢個街名嘅。",
          pinyin: "Da²hoi¹ Geo²lung⁴ déi⁶tou⁴, néi⁵ hei⁶ wen² m⁴ dou² “Nêu⁵yen²gai¹” ni¹ go³ gai¹méng² gé³.",
          mandarin: "打開九龍地圖，你是找不到「女人街」這個街名的。",
          audio: ""
        },
        {
          cantonese: "事關呢個名係泛指通菜街左近嘅露天市場。",
          pinyin: "Xi⁶guan¹ ni¹ go³ méng² hei⁶ fan³ji² Tung¹coi³ Gai¹ zo²gen² gé³ lou⁶tin¹ xi⁵cêng⁴.",
          mandarin: "因為這個名稱是泛指通菜街附近的露天市場。",
          audio: ""
        },
        {
          cantonese: "由於初初大部分嘅攤檔都係賣女性用品、衣物、服飾為主，",
          pinyin: "Yeo⁴yu¹ co¹co¹ dai⁶bou⁶fen⁶ gé³ tan¹dong³ dou¹ hei⁶ mai⁶ nêu⁵xing³ yung⁶ben², yi¹med⁶, fug⁶xig¹ wei⁴ ju²,",
          mandarin: "由於大部分的攤檔初期都是賣女性用品、衣物服飾為主，",
          audio: ""
        },
        {
          cantonese: "「女人街」呢個名就不脛而走。",
          pinyin: "“Nêu⁵yen²gai¹” ni¹go³ méng² zeo⁶ bed¹ging³yi⁴zeo².",
          mandarin: "「女人街」這個名稱就不脛而走。",
          audio: ""
        },
        {
          cantonese: "不少外地遊客甚至慕名而來。",
          pinyin: "Bed¹xiu² ngoi⁶déi⁶ yeo⁴hag³ sem⁶ji³ mou⁶ming⁴yi⁴loi⁴.",
          mandarin: "不少外地遊客甚至慕名而來。",
          audio: ""
        },
        {
          cantonese: "「女人街」嘅「街頭」靠近亞皆老街，「街尾」落到去登打士街。",
          pinyin: "“Nêu⁵yen²gai¹” gé³ “gai¹teo⁴” kao³gen⁶ A³gai¹lou⁵ Gai¹, “gai¹méi⁵” log⁶ dou³ hêu³ Deng¹da²xi⁶ Gai¹.",
          mandarin: "「女人街」的「街頭」靠近亞皆老街，「街尾」一直到登打士街。",
          audio: ""
        },
        {
          cantonese: "直到而家仲係通菜街嗰段最旺。",
          pinyin: "Jig⁶ dou³ yi⁴ga¹ zung⁶ hei⁶ Tung¹coi³ Gai¹ go² dün⁶ zêu³ wong⁶.",
          mandarin: "直到現在，還是通菜街那一段最興盛。",
          audio: ""
        },
        {
          cantonese: "總共有攤檔四百幾個，而店舖就有百幾間。",
          pinyin: "Zung²gung⁶ yeo⁵ tan¹dong³ séi³bag³ géi² go³, yi⁴ dim³pou³ zeo⁶ yeo⁵ bag³ géi² gan¹.",
          mandarin: "總共有攤檔四百多個，而商店則有一百來家。",
          audio: ""
        },
        {
          cantonese: "啲攤檔一般中午十二點鐘先至開，一直到午夜過後仲大有「檔」在。",
          pinyin: "Di¹ tan¹dong³ yed¹bun¹ zung¹ng⁵ seb⁶yi⁶ dim²zung¹ xin¹ji³ hoi¹, yed¹jig⁶ dou³ ng⁵yé⁶ guo³heo⁶ zung⁶ dai⁶yeo⁵ “dong³” zoi⁶.",
          mandarin: "攤檔一般中午十二點鐘才開始營業，一直過了午夜還大有「檔」在。",
          audio: ""
        },
        {
          cantonese: "佢哋賣嘅嘢，勝在一個「平」字，而且有價講。",
          pinyin: "Kêu⁵déi⁶ mai⁶ gé³ yé⁵, xing³ zoi⁶ yed¹ go³ “péng⁴” ji⁶, yi⁴cé² yeo⁵ ga³ gong².",
          mandarin: "他們售賣的東西，以「便宜」取勝，而且可以討價還價。",
          audio: ""
        },
        {
          cantonese: "近幾年嚟，「女人街」開始以售賣適合於後生仔女嘅平價服裝為主。",
          pinyin: "Gen⁶ géi² nin⁴ lei⁴, “Nêu⁵yen²gai¹” hoi¹qi² yi⁵ seo⁶mai⁶ xig¹heb⁶ yu¹ heo⁶sang¹ zei²nêu² gé³ péng⁴ga³ fug⁶zong¹ wei⁴ ju².",
          mandarin: "近年來，「女人街」開始以售賣適合於年青人的廉價衣服為主。",
          audio: ""
        },
        {
          cantonese: "無論係服裝定係飾物，都標榜新潮。",
          pinyin: "Mou⁴lên⁶ hei⁶ fug⁶zong¹ ding⁶hei⁶ xig¹med⁶, dou¹ biu¹bong² sen¹qiu⁴.",
          mandarin: "無論是服裝還是飾物，都標榜新潮。",
          audio: ""
        },
        {
          cantonese: "令到咁耐歷史嘅「女人街」依然朝氣勃勃。",
          pinyin: "Ling⁶dou³ gem³ noi⁶ lig⁶xi² gé³ “Nêu⁵yen²gai¹” yi¹yin⁴ jiu¹héi³-bud⁶bud⁶.",
          mandarin: "使得歷史那麼久的「女人街」依然朝氣勃勃。",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 27-2.mp3、27-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "極之", pinyin: "gig⁶ji¹", meaning: "十分；非常", audio: "" },
          { word: "假假地", pinyin: "ga²ga²déi²", meaning: "少說", audio: "" },
          { word: "攤檔", pinyin: "tan¹dong³", meaning: "攤子；攤市", audio: "" },
          { word: "左近", pinyin: "zo²gen²", meaning: "附近", audio: "" },
          { word: "初初", pinyin: "co¹co¹", meaning: "初期", audio: "" },
          { word: "落到去", pinyin: "log⁶ dou³ hêu³", meaning: "一直到", audio: "" },
          { word: "旺", pinyin: "wong⁶", meaning: "興盛；火紅", audio: "" },
          { word: "開", pinyin: "hoi¹", meaning: "開始營業", audio: "" },
          { word: "勝在", pinyin: "xing³ zoi⁶", meaning: "以（……）取勝；優點在於（……）", audio: "" },
          { word: "有價講", pinyin: "yeo⁵ ga³ gong²", meaning: "可以討價還價", audio: "" },
          { word: "後生仔女", pinyin: "heo⁶sang¹-zei²nêu²", meaning: "青年男女；晚輩", audio: "" },
          { word: "平價", pinyin: "péng⁴ga³", meaning: "廉價", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：購物與消費",
            layout: "grid",
            items: [
              { word: "呃稱", pinyin: "ngag¹qing³", meaning: "", audio: "" },
              { word: "折頭", pinyin: "jid³teo⁴", meaning: "", audio: "" },
              { word: "找錢", pinyin: "zao²qin²", meaning: "", audio: "" },
              { word: "收順啲", pinyin: "seo¹sên⁶di¹", meaning: "", audio: "" },
              { word: "買貴咗", pinyin: "mai⁵guei³zo²", meaning: "", audio: "" },
              { word: "走鬼", pinyin: "zeo²guei²", meaning: "", audio: "" },
              { word: "大減價", pinyin: "dai⁶gam²ga³", meaning: "", audio: "" },
              { word: "優惠價", pinyin: "yeo¹wei⁶ga³", meaning: "", audio: "" },
              { word: "特價發售", pinyin: "deg⁶ga³ fad³seo⁶", meaning: "", audio: "" },
              { word: "公司貨", pinyin: "gung¹xi¹fo³", meaning: "", audio: "" },
              { word: "街邊貨", pinyin: "gai¹bin¹fo³", meaning: "", audio: "" },
              { word: "購物中心", pinyin: "geo³med⁶ zung¹sem¹", meaning: "", audio: "" }
            ]
          },
          {
            category: "（二）句子（下編原書不設普通話對譯）",
            layout: "sentences",
            items: [
              {
                cantonese: "所謂「賊店」係指嗰啲慣常呃顧客嘅舖頭。",
                pinyin: "So²wei⁶ “cag⁶dim³” hei⁶ ji² go²di¹ guan³sêng⁴ ngag¹ gu³hag³ gé³ pou³teo².",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "佢哋一般係賣音響、攝影器材同電器為主。",
                pinyin: "Kêu⁵déi⁶ yed¹bun¹ hei⁶ mai⁶ yem¹hêng², xib³ying² héi³coi⁴ tung⁴ din⁶héi³ wei⁴ ju².",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "呃人嘅手法極之卑鄙，如同搶錢。",
                pinyin: "Ngag¹yen⁴ gé³ seo²fad³ gig⁶ji¹ béi¹péi², yu⁴tung⁴ cêng²qin².",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "市民如發現被騙，應該立即向消委會舉報，",
                pinyin: "Xi⁵men⁴ yu⁴ fad³yin⁶ béi⁶ pin³, ying¹goi¹ lab⁶jig¹ hêng³ xiu¹wei²wui² gêu²bou³,",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "以保護香港「購物天堂」嘅聲譽。",
                pinyin: "yi⁵ bou²wu⁶ Hêng¹gong² “geo³med⁶ tin¹tong⁴” gé³ xing¹yu⁶.",
                mandarin: "",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）「極之」",
          explanation: "副詞。表示程度很高，用在形容詞和心理動詞之前，相當於普通話的「很、非常」。",
          pairs: [
            { cantonese: "嗰日大家玩得極之開心。", mandarin: "那天大家玩得非常開心。" },
            { cantonese: "等極你都唔嚟，大家極之失望。", mandarin: "等了半天你也不來，大家非常失望。" }
          ]
        },
        {
          title: "（二）「假假地」",
          explanation: "副詞。含「往少裏說」、「最低限度」、「至少」等意思，常用作狀語。",
          pairs: [
            { cantonese: "而家一層樓假假地都賣成二三百萬㗎。", mandarin: "現在一個住宅單位少說也賣二三百萬。" },
            { cantonese: "佢假假地都叫做留過學，唔憂搵唔到嘢做嘅。", mandarin: "不管怎麼說，他也算留過學，不愁找不到工作。" }
          ]
        },
        {
          title: "（三）「旺」",
          explanation: "形容詞。普通話的基本義為「旺盛」；粵語的「旺」用法較多，除「火燒得很旺」外，常見用法多指「營業旺盛」，如「旺月」、「旺舖」、「生意好旺」（相對於「淡」）、「做旺個市」（相對於「衰」）。",
          pairs: [
            { cantonese: "嗰度唔就腳，一直旺唔起嚟。", mandarin: "那兒交通不方便，生意一直沒起色。" }
          ]
        },
        {
          title: "（四）「勝在……」",
          explanation: "謂詞性短語。表示「雙方比較之下，一方獲勝或成功的主要原因之所在」。",
          pairs: [
            { cantonese: "佢見成呢份工，係勝在資歷高啲。", mandarin: "他獲聘的主要因素是資歷高些。" },
            { cantonese: "佢間公司生意幾旺，勝在售後服務好。", mandarin: "他的公司生意不錯，主要原因在於售後服務好。" }
          ]
        },
        {
          title: "（五）「令到」",
          explanation: "連詞。用於說明事情所產生的結果，後面只能跟句子，相當於普通話的「使得」。",
          pairs: [
            { cantonese: "佢冇嚟到，令到我哋開會都開唔成。", mandarin: "他沒有來，結果我們開不成會。" },
            { cantonese: "佢哋出便嘈喧巴閉，令到我想睇書都睇唔落去。", mandarin: "他們在外面吵吵鬧鬧的，使得我想看書都看不下去。" }
          ]
        }
      ],

      // 下編無語音講解（自動隱藏）
      phonetics: null,

      // 五（一）特有詞講解：外來詞
      grammar: [
        {
          title: "外來詞",
          explanation: "外來詞指從他種語言吸收過來的詞語，一般分為音譯和意譯兩種吸收方式。香港話的外來詞比普通話為多，常見類別如下（前者為香港話，後者為普通話）：",
          subBlocks: [
            {
              subtitle: "1（1）香港話用音譯，普通話也用音譯（但用詞不同）",
              pairs: [
                { cantonese: "〔英〕sofa → 梳化", mandarin: "沙發" },
                { cantonese: "〔英〕ounce → 安士", mandarin: "盎司" }
              ]
            },
            {
              subtitle: "1（2）香港話用音譯，普通話用意譯",
              pairs: [
                { cantonese: "哩（英美制長度單位，香港慣用）", mandarin: "英里" },
                { cantonese: "〔英〕postcard → 甫士咭", mandarin: "明信片" }
              ]
            },
            {
              subtitle: "2（1）香港話用意譯，普通話也用意譯（但用詞不同）",
              pairs: [
                { cantonese: "家庭計劃", mandarin: "計劃生育（漢語詞）" },
                { cantonese: "唱片騎師", mandarin: "唱片節目播音員" }
              ]
            },
            {
              subtitle: "2（2）香港話用意譯，普通話用音譯",
              pairs: [
                { cantonese: "一罐咖啡", mandarin: "一聽（〔英〕tin）咖啡" },
                { cantonese: "紙皮石", mandarin: "馬賽克（〔英〕mosaic）" }
              ]
            }
          ]
        }
      ],

      // 五（二）粵語趣談：八卦
      cultureNote: {
        title: "八卦",
        content: "共同語將「八卦」標注為「沒有根據的」或「荒誕低俗的」，其實未必符合香港人的使用習慣。粵語的「八卦」側重於以「捕風捉影」的方式傳遞信息，並非單純否定真實性或指涉道德標準，延伸出多種詞性與用法：",
        cards: [
          {
            term: "作形容詞：多管閒事／愛說閒話",
            desc: "唔使你咁八卦。（用不着你多管閒事。）",
            example: "最好就乜嘢都唔同佢講，你都知佢幾八卦。（最好別跟她說些什麼，她總愛說人閒話。）"
          },
          {
            term: "作動詞：問這問那／探聽私事",
            desc: "佢開始八卦起嚟，想知道我點解鍾意李小姐。（她開始問這問那，想知道我為什麼喜歡李小姐。）",
            example: "佢點解會離婚？我唔想八卦問人。（她怎麼會離婚？我不想探聽人家的私事。）"
          },
          {
            term: "重疊式：八八卦卦",
            mandarin: "搬弄是非",
            example: "佢成日八八卦卦，整到人哋好唔自在。（她就愛搬弄是非，令人感覺很不舒服。）"
          },
          {
            term: "縮略為「八」：（1）瞎聊",
            example: "有冇時間呀？八兩句咧？（有沒有時間？聊兩句，怎麼樣？）"
          },
          {
            term: "縮略為「八」：（2）打聽",
            example: "有冇同佢八到啲乜嘢呀？（有沒有從她那裏打聽到什麼？）"
          }
        ]
      },

      // 六、傳意項目介紹：道歉（純閱讀，無音頻）
      communicative: {
        topic: "道歉",
        items: [
          { phrase: "【一般性道歉】（1）對唔住", example: "對唔住，我出一出去就返嚟。" },
          { phrase: "【一般性道歉】（2）唔好意思", example: "唔好意思，我嚟遲咗。" },
          { phrase: "【感到有所不周】（1）唔好見怪", example: "招呼唔到，你唔好見怪噃。" },
          { phrase: "【感到有所不周】（2）多多包涵", example: "你咁賞面嚟食飯，冇乜好餸，請你多多包涵。" },
          { phrase: "【做錯事或引起誤會】（1）請你原諒", example: "我琴日唔記得打電話畀你，阻咗你好多時間喺度等我，請你原諒。" },
          { phrase: "【做錯事或引起誤會】（2）請你唔好介意", example: "嗰日我講啲說話係冇心嘅，請你唔好介意。" },
          { phrase: "【事後表示歉意】（1）麻煩晒", example: "我成日嚟問問題，真係麻煩晒。" },
          { phrase: "【事後表示歉意】（2）滾攪晒", example: "我哋本來想坐一坐就走，結果一坐就坐咗咁耐，真係滾攪晒。" },
          { phrase: "【對道歉的應答】（1）咪客氣啦", example: "你使乜買咁多嘢嚟呀，咪咁客氣啦。" },
          { phrase: "【對道歉的應答】（2）唔緊要", example: "——唔見咗你支筆，對唔住。 ——唔緊要。" }
        ]
      },

      // 七、會話聆聽練習（預留 27-4.mp3 時間軸）
      listening: {
        title: "七、會話聆聽練習",
        fullAudio: "",
        groups: [
          {
            title: "會話（一）",
            lines: [
              { speaker: "甲", text: "都咁夜咯，去邊度買啫？", audio: "" },
              { speaker: "乙", text: "唓，「七·十一」吖嘛。", audio: "" },
              { speaker: "甲", text: "講係噉講，呢度左近有冇先？", audio: "" },
              { speaker: "乙", text: "「梗有一間喺左近」啦。", audio: "" },
              { speaker: "甲", text: "喂，真係有冇啫？", audio: "" },
              { speaker: "乙", text: "有呀！我同你一齊去吖，好唔好？", audio: "" },
              { speaker: "甲", text: "好，好。等我開定張購物清單先。", audio: "" },
              { speaker: "乙", text: "行喇，嗰度乜都有。", audio: "" }
            ]
          },
          {
            title: "會話（二）",
            lines: [
              { speaker: "甲", text: "哈，你個泳鏡幾好睇喎，同你前幾日嗰個唔同嘅。", audio: "" },
              { speaker: "乙", text: "哦，呢個我琴日先買之嘛。", audio: "" },
              { speaker: "甲", text: "睇睇點好法先。", audio: "" },
              { speaker: "乙", text: "我貪佢防霧功能好。", audio: "" },
              { speaker: "甲", text: "即係點呀？可以吸收晒個鏡裏頭嘅水氣呀？", audio: "" },
              { speaker: "乙", text: "係呀，我試過㗎嘞，咪喺游水嗰陣睇嘢睇清楚啲囉。", audio: "" },
              { speaker: "甲", text: "我呢個唔好，游得兩游就入水，入咗水就正一係矇查查嘞。", audio: "" },
              { speaker: "乙", text: "呢隻係新嘢嚟㗎，一於去買番隻啦。", audio: "" }
            ]
          }
        ]
      },

      // 九、討論
      exerciseGroups: [
        {
          title: "九、討論",
          instruction: "結合本課內容，試用粵語口頭回答及討論下列問題。",
          type: "reveal",
          items: [
            { question: "人哋話，香港係「購物天堂」，你同唔同意吖？" },
            { question: "香港嘅女人街你行勻未呀？" },
            { question: "近你屋企嗰間「七·十一」便利店你有冇幫襯過？你會向佢哋提啲乜嘢意見改善一下服務呢？" }
          ]
        }
      ],

      // 下編無粵字辨認，留空自動隱藏
      cantoneseChars: [],

      // 八、短文朗讀（預留 27-5.mp3）
      reading: {
        title: "八、短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "1981 年，香港出現咗第一間「七·十一」便利店。時至今日，佢已經超過二百卅呀間分店，遍及港九。呢類廿四小時營業嘅商店啱啱出現嗰陣，香港唔少人對佢嘅發展都唔樂觀。首先，由於間舖頭要維持廿四小時服務，皮費肯定比較高，貨品售價相應亦會貴一啲。其次，半夜三更舂（zung¹）去買啲零碎嘢嘅人有幾多，大家心中都冇乜數。不過事實終於說明一切，便利店好快企穩腳跟，而且有得賺。分店不斷增加就印證咗佢哋自己嘅宣傳口號：梗有一間喺左近。便利店嘅成功，原因固然係多方面嘅，但最重要嗰條就係佢哋能夠自始至終貫徹（gun³qid³）「顧客第一」嘅原則。從選址靠近繁盛街道到從不間斷嘅服務都令到一般市民對佢哋產生親切感。另外，佢哋仲設有其他零售商店冇嘅服務，譬如：買咖啡可以自斟自飲，買公仔點心亦可以自己加溫調味食用，方便得嚟又夠晒梳乎（so¹fu⁴）。",
            audio: ""
          }
        ]
      }
    },

    // ==================== 第 28 課：「居者有其屋」（已完整填寫） ====================
    {
      id: 28,
      part: "下編",
      title: "「居者有其屋」",
      pinyinTitle: "“Gêu¹ zé² yeo⁵ kéi⁴ ug¹”",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "而家香港人大概有一半入住政府嘅公屋。",
        pinyin: "Yi⁴ga¹ Hêng¹gong²yen⁴ dai⁶koi³ yeo⁵ yed¹ bun³ yeb⁶ju⁶ jing³fu² gé³ gung¹ug¹.",
        mandarin: "現在大概有一半香港人入住政府的公屋。"
      },

      // 一、課文與普通話對譯（預留 28-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "「居者有其屋」係大家都識嘅香港文化詞。",
          pinyin: "“Gêu¹zé² yeo⁵ kéi⁴ ug¹” hei⁶ dai⁶ga¹ dou¹ xig¹ gé³ Hêng¹gong² men⁴fa³qi⁴.",
          mandarin: "「居者有其屋」是大家都懂的香港文化詞。",
          audio: ""
        },
        {
          cantonese: "查實佢係來源於孫中山先生嘅「耕者有其田，居者有其屋」嘅大同思想。",
          pinyin: "Ca⁴sed⁶ kêu⁵ hei⁶ loi⁴yun⁴yu¹ Xun¹ Zung¹san¹ xin¹sang¹ gé³ “gang¹zé² yeo⁵ kéi⁴ tin⁴, gêu¹zé² yeo⁵ kéi⁴ ug¹” gé³ dai⁶tung⁴ xi¹sêng².",
          mandarin: "其實它是來源於孫中山的「耕者有其田，居者有其屋」的大同思想。",
          audio: ""
        },
        {
          cantonese: "香港人口稠密，",
          pinyin: "Hêng¹gong² yen⁴heo² ceo⁴med⁶,",
          mandarin: "香港人口稠密，",
          audio: ""
        },
        {
          cantonese: "喺一千零七十四平方公里嘅土地上，常住人口高達八百幾萬。",
          pinyin: "hei² yed¹qin¹ ling⁴ ced¹seb⁶séi³ ping⁴fong¹ gung¹léi⁵ gé³ tou²déi⁶ sêng⁶, sêng⁴ju⁶ yen⁴heo² gou¹ dad⁶ bad³bag³ géi² man⁶.",
          mandarin: "在一千零七十四平方公里的土地上，常住人口高達八百多萬。",
          audio: ""
        },
        {
          cantonese: "房屋緊缺狀況一直相當嚴重，",
          pinyin: "Fong⁴ug¹ gen²küd³ zong⁶fong³ yed¹jig⁶ sêng¹dong¹ yim⁴zung⁶,",
          mandarin: "房屋緊缺狀況一直相當嚴重，",
          audio: ""
        },
        {
          cantonese: "再加上樓價一直高企不下，",
          pinyin: "zoi³ ga¹sêng⁵ leo⁴ga³ yed¹jig⁶ gou¹ kéi² bed¹ ha⁶,",
          mandarin: "再加上樓價一直居高不下，",
          audio: ""
        },
        {
          cantonese: "對於一般打工仔嚟講，淨係靠個人所得嚟買樓，",
          pinyin: "dêu³yu¹ yed¹bun¹ da²gung¹zei² lei⁴gong², jing⁶hei⁶ kao³ go³yen⁴ so² deg¹ lei⁴ mai⁵ leo²,",
          mandarin: "對於一般工薪階層來說，光靠個人收入來買房子，",
          audio: ""
        },
        {
          cantonese: "實在係居者難有其屋。",
          pinyin: "sed⁶zoi⁶ hei⁶ gêu¹zé² nan⁴ yeo⁵ kéi⁴ ug¹.",
          mandarin: "實在是居者難有其屋。",
          audio: ""
        },
        {
          cantonese: "由一九七八年開始，政府學新加坡，",
          pinyin: "Yeo⁴ yed¹-geo²-ced¹-bad³ nin⁴ hoi¹qi², jing³fu² hog⁶ Sen¹ga³bo¹,",
          mandarin: "自一九七八年開始，政府向新加坡學習，",
          audio: ""
        },
        {
          cantonese: "慢慢噉形成咗一套較為完善嘅公屋制度。",
          pinyin: "man⁶man²gem² ying⁴xing⁴zo² yed¹ tou³ gao³wei⁴ yun⁴xin⁶ gé³ gung¹ug¹ zei³dou⁶.",
          mandarin: "慢慢形成了一套較為完善的公屋制度。",
          audio: ""
        },
        {
          cantonese: "而家香港人大概有一半入住政府嘅公屋。",
          pinyin: "Yi⁴ga¹ Hêng¹gong²yen⁴ dai⁶koi³ yeo⁵ yed¹ bun³ yeb⁶ju⁶ jing³fu² gé³ gung¹ug¹.",
          mandarin: "現在大概有一半香港人入住政府的公屋。",
          audio: ""
        },
        {
          cantonese: "至於私人樓，普通打工仔真係好難買得起。",
          pinyin: "Ji³yu¹ xi¹yen⁴ leo², pou²tung¹ da²gung¹zei² zen¹ hei⁶ hou² nan⁴ mai⁵ deg¹ héi².",
          mandarin: "至於私人樓宇，普通打工仔實在負擔不起。",
          audio: ""
        },
        {
          cantonese: "事關樓價貴得交關。",
          pinyin: "Xi⁶guan¹ leo⁴ga³ guei³ deg¹ gao¹guan¹.",
          mandarin: "因為樓價貴得厲害，",
          audio: ""
        },
        {
          cantonese: "而且貴到同一般市民嘅購買能力脫咗節。",
          pinyin: "Yi⁴cé² guei³ dou³ tung⁴ yed¹bun¹ xi⁵men⁴ gé³ geo³mai⁵ neng⁴lig⁶ tüd³zo² jid³.",
          mandarin: "而且貴得跟一般市民的購買能力脫了節。",
          audio: ""
        },
        {
          cantonese: "況且銀行按揭極其限得七成，",
          pinyin: "Fong³cé² ngen⁴hong⁴ on³kid³ gig⁶kéi⁴han⁶ deg¹ ced¹ xing⁴,",
          mandarin: "況且銀行的抵押充其量只有七成，",
          audio: ""
        },
        {
          cantonese: "剩低三成嘅錢，再加上律師費又盛，你分分鐘要即刻攞得出一大筆嘅現金。",
          pinyin: "jing⁶dei¹ sam¹xing⁴ gé³ qin², zoi³ ga¹sêng⁵ lêd⁶xi¹fei³ yeo⁶ xing⁶, néi⁵ fen¹fen¹zung¹ yiu³ jig¹heg¹ lo² deg¹ cêd¹ yed¹ dai⁶ bed¹ gé³ yin⁶gem¹.",
          mandarin: "餘下三成的錢，再加上律師費什麼的，你隨時要立刻掏得出一大筆現金。",
          audio: ""
        },
        {
          cantonese: "等到你攞到鎖匙嗰陣，你就要準備節衣縮食去供樓。",
          pinyin: "Deng²dou³ néi⁵ lo²dou² so²xi⁴ go²zen², néi⁵ zeo⁶ yiu³ zên²béi⁶ jid³yi¹-sug¹xig⁶ hêu³ gung¹leo².",
          mandarin: "待到你拿了鑰匙那會兒，你就要準備節衣縮食去供樓。",
          audio: ""
        },
        {
          cantonese: "一般家庭一個月閒閒地都要攞出成半嘅薪水，",
          pinyin: "Yed¹bun¹ ga¹ting⁴ yed¹ go³ yud⁶ han⁴han²déi² dou¹ yiu³ lo² cêd¹ séng⁴ bun³ gé³ sen¹sêu²,",
          mandarin: "一般家庭一個月拿出一半的收入不為多，",
          audio: ""
        },
        {
          cantonese: "捱騾仔都要㗎嘞，仲要好搏添呀。",
          pinyin: "ngai⁴lêu⁴zei² dou¹ yiu³ ga³lag³, zung⁶ yiu³ hou² bog³ tim¹ a³.",
          mandarin: "辛辛苦苦地去掙錢不在說，還要有股拚勁兒才成呀。",
          audio: ""
        },
        {
          cantonese: "供唔起樓嘅話，銀行收樓，踎街都有份。",
          pinyin: "Gung¹ m⁴ héi² leo² gé³ wa⁶, ngen⁴hong⁴ seo¹leo², meo¹gai¹ dou¹ yeo⁵ fen².",
          mandarin: "萬一供不起樓，銀行收樓，那時連窩也沒有一個。",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 28-2.mp3、28-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "飈升", pinyin: "biu⁶xing¹", meaning: "急升（價格）", audio: "" },
          { word: "打工仔", pinyin: "da²gung¹zei²", meaning: "工薪階層", audio: "" },
          { word: "淨係", pinyin: "jing⁶hei⁶", meaning: "光是", audio: "" },
          { word: "貴得交關", pinyin: "guei³ deg¹ gao¹guan¹", meaning: "貴得厲害", audio: "" },
          { word: "按揭", pinyin: "on³kid³", meaning: "抵押", audio: "" },
          { word: "分分鐘", pinyin: "fen¹fen¹zung¹", meaning: "隨時", audio: "" },
          { word: "攞", pinyin: "lo²", meaning: "拿、取", audio: "" },
          { word: "鎖匙", pinyin: "so²xi⁴", meaning: "鑰匙", audio: "" },
          { word: "供樓", pinyin: "gung¹leo²", meaning: "用分期付款方式買房子", audio: "" },
          { word: "閒閒地", pinyin: "han⁴han²déi²", meaning: "隨便；不為多", audio: "" },
          { word: "捱騾仔", pinyin: "ngai⁴lêu⁴zei²", meaning: "辛辛苦苦地謀生", audio: "" },
          { word: "搏", pinyin: "bog³", meaning: "拚命（幹活兒）", audio: "" },
          { word: "收樓", pinyin: "seo¹leo²", meaning: "收回業權", audio: "" },
          { word: "踎街", pinyin: "meo¹gai¹", meaning: "露宿", audio: "" },
          { word: "（……）都有份", pinyin: "dou¹ yeo⁵ fen²", meaning: "可能", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：租賃、買樓與物業",
            layout: "grid",
            items: [
              { word: "租住", pinyin: "zou¹ju⁶", meaning: "", audio: "" },
              { word: "交租", pinyin: "gao¹zou¹", meaning: "", audio: "" },
              { word: "差餉", pinyin: "cai¹hêng²", meaning: "", audio: "" },
              { word: "物業", pinyin: "med⁶yib⁶", meaning: "", audio: "" },
              { word: "田土廳", pinyin: "tin⁴tou²téng¹", meaning: "", audio: "" },
              { word: "地產經紀", pinyin: "déi⁶can² ging¹géi²", meaning: "", audio: "" },
              { word: "管理費", pinyin: "gun²léi⁵fei³", meaning: "", audio: "" },
              { word: "釐印費", pinyin: "léi⁴yen¹fei³", meaning: "", audio: "" },
              { word: "手續費", pinyin: "seo²zug⁶fei³", meaning: "", audio: "" },
              { word: "居住環境", pinyin: "gêu¹ju⁶ wan⁴ging²", meaning: "", audio: "" },
              { word: "房屋津貼", pinyin: "fong⁴ug¹ zên¹tib³", meaning: "", audio: "" },
              { word: "自置居屋", pinyin: "ji⁶ji³ gêu¹ug¹", meaning: "", audio: "" }
            ]
          },
          {
            category: "（二）句子（下編原書不設普通話對譯）",
            layout: "sentences",
            items: [
              {
                cantonese: "供樓有甜有苦。",
                pinyin: "Gung¹leo² yeo⁵ tim⁴ yeo⁵ fu².",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "甜嘅就係唔止有瓦遮頭咁簡單，",
                pinyin: "Tim⁴ gé³ zeo⁶ hei⁶ m⁴ji² yeo⁵ nga⁵ zé¹ teo⁴ gem³ gan²dan¹,",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "身份象徵啦，社會地位啦，親友讚賞啦，等等。",
                pinyin: "sen¹fen² zêng⁶jing¹ la¹, sé⁵wui² déi⁶wei⁶ la¹, cen¹yeo⁵ zan³sêng² la¹, deng²deng².",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "苦嘅就係孭上一身債，而且債期長，",
                pinyin: "Fu² gé³ zeo⁶ hei⁶ mé¹sêng⁵ yed¹ sen¹ zai³, yi⁴cé² zai³kéi⁴ cêng⁴,",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "啲錢一下周轉唔到就如同跌落氹度浸死。",
                pinyin: "di¹ qin² yed¹ha⁵ zeo¹jun² m⁴ dou² zeo⁶ yu⁴tung⁴ did³ log⁶ tem⁵ dou⁶ zem⁶ séi².",
                mandarin: "",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）「交關」",
          explanation: "表示負面程度高，帶誇張色彩，一般由「得」字引出作程度補語，相當於普通話的「得很」：",
          pairs: [
            { cantonese: "熱得交關", mandarin: "熱得很" },
            { cantonese: "惡得（好）交關", mandarin: "兇極了" },
            { cantonese: "懵得（咁）交關", mandarin: "糊塗到了極點" }
          ]
        },
        {
          title: "（二）「分分鐘」",
          explanation: "副詞。表示隨時有意想不到的負面的事情發生。",
          pairs: [
            { cantonese: "你煙酒過量，身體分分鐘會唔掂㗎。", mandarin: "你煙酒過量，當心身體隨時會垮。" },
            { cantonese: "你咁聽佢嘅說話，分分鐘領嘢。", mandarin: "你盡聽他說的，沒準上了他的當也不知道哩。" },
            { cantonese: "近排股市唔明朗，價格分分鐘會下瀉。", mandarin: "這幾天股市不明朗，價格隨時會下瀉。" }
          ]
        },
        {
          title: "（三）「閒閒地」",
          explanation: "副詞。表示在當事人沒有察覺的情況下花費金錢或時間，相當於普通話的「不經意」。",
          pairs: [
            { cantonese: "而家啲嘢咁貴，食餐飯閒閒地都要三幾百文喇。", mandarin: "現在東西那麼貴，上一次館子也得三百來塊錢。" },
            { cantonese: "呢單嘢好棘手㗎，閒閒地嘥你兩三日都唔一定做得完。", mandarin: "這活兒挺麻煩的，你泡上兩三天工夫也不見得能把它幹完。" }
          ]
        },
        {
          title: "（四）「搏」",
          explanation: "動詞。表示希望得到更佳結果而拚命去做或嘗試去做。",
          pairs: [
            { cantonese: "我諗住趁後生搏一搏。", mandarin: "我想趁年青時候闖練闖練。" },
            { cantonese: "因住下，唔好搏到咁盡，搏壞身體噃。", mandarin: "當心點兒，不要透支過度，弄壞身體。" }
          ]
        },
        {
          title: "（五）「……都有份」",
          explanation: "口頭習用語，用在短語或小句之後強調預設的、負面的可能性。",
          pairs: [
            { cantonese: "仲唔走，遲到都有份。", mandarin: "還不走，要遲到啦。" },
            { cantonese: "咁樣經營法，佢哋間公司執笠都有份。", mandarin: "這樣經營下去，他們那家公司不倒閉才怪呢。" }
          ]
        }
      ],

      // 下編無語音講解（自動隱藏）
      phonetics: null,

      // 五（一）特有詞講解：口語詞
      grammar: [
        {
          title: "口語詞",
          explanation: "口語詞指口頭交際使用的語言形式。這些簡短靈活的語言形式，意義一般不能憑構成成分的語義和語法上的邏輯義推導出來，在學習上往往構成難點。例如「有冇搞錯」，其含義遠比字面上的「有沒有弄錯」豐富得多：",
          cards: [
            {
              term: "表示規勸",
              mandarin: "不至於吧／沒必要／犯不着",
              desc: "往往抱有善意，委婉地表示懷疑行為的必要性或合理性。",
              example: "咁早去排隊，有冇搞錯？"
            },
            {
              term: "表示不贊成",
              mandarin: "我才不會呢／沒頭腦／幹嗎？！",
              desc: "明白地表示不贊成，但可以是一種「不介入」的中立態度。",
              example: "咁夜仲去街，有冇搞錯？"
            },
            {
              term: "表示不滿／指責／喝罵",
              mandarin: "討厭／缺德／去你的",
              desc: "表達反感、指責甚至喝罵。",
              example: "咁嘅嘢都講得出口，有冇搞錯？！"
            }
          ]
        }
      ],

      // 五（二）粵語趣談：執生
      cultureNote: {
        title: "執生",
        content: "眾所周知，香港成功之經驗有三：法制基礎、廉潔而高效的公務員隊伍以及香港人的拚搏精神。談「拚搏」，還得談談「執生」。「執生」原是戲班術語：由於戲班多是現場演出，臨場突變之事無法預料，惟有靠前線人員隨機應變。「執」是把持，「生」是生機，合起來指在被動情況下不放過任何機會、爭取主動，以「有危就有機」的態度擺脫困境。「拚搏」代表進取意識，「執生」代表危機意識，折射到語言運用上有三層意思：",
        cards: [
          {
            term: "（1）告誡義",
            mandarin: "好自為之",
            desc: "呢件事冇人幫到你，你自己執生啦。",
            example: "這件事情沒人能夠幫得上你，好自為之吧。"
          },
          {
            term: "（2）警告義",
            mandarin: "提高警覺",
            desc: "車站人多秩序亂，大家注意執生。",
            example: "提高警覺，不要讓小偷有機可乘。"
          },
          {
            term: "（3）應變義",
            mandarin: "靈活應付／隨機應變／自己決定",
            desc: "你有壓力，我有壓力，大家執生啦。（靈活應付，自謀生路）\n呢個課程冇人教過，而家畀你去教，自己執生嘞。（隨機應變，完成任務）",
            example: "條數點還，問銀行借又好，問私人借又好，自己執生嘞。（這筆賬怎麼償還，向銀行借還是向私人借，自己決定好了。）"
          }
        ]
      },

      // 六、傳意項目介紹：催促（純閱讀，無音頻）
      communicative: {
        topic: "催促",
        items: [
          { phrase: "【帶提醒語氣】（1）快啲", example: "要買就快啲買，舖頭就嚟閂門嘞。" },
          { phrase: "【帶提醒語氣】（2）因住時間噃", example: "你因住時間噃，爭一個字夠鐘㗎嘞。" },
          { phrase: "【帶期望語氣】（1）要……就快啲……", example: "要去就快啲去，唔去就咪去。" },
          { phrase: "【帶期望語氣】（2）好……囉噃，唔係……", example: "好瞓覺囉噃，唔係聽朝起唔到身都似。" },
          { phrase: "【帶埋怨語氣】（1）乜咁漏氣㗎", example: "乜你咁漏氣㗎，過晒鐘至嚟。" },
          { phrase: "【帶埋怨語氣】（2）唔好再抌時間嘞", example: "人哋等住你嘅報告個喎，唔好再抌時間嘞。" },
          { phrase: "【帶委婉語氣】（1）當然係快啲好啦", example: "當然係快啲好啦，噉大家都方便吖嘛。" },
          { phrase: "【帶委婉語氣】（2）大家等緊你嘅噃", example: "大家等緊你嘅噃，唔該快手啲。" }
        ]
      },

      // 七、會話聆聽練習（預留 28-4.mp3 時間軸）
      listening: {
        title: "七、會話聆聽練習",
        fullAudio: "",
        groups: [
          {
            title: "會話（一）",
            lines: [
              { speaker: "甲", text: "你而家住嗰層樓係租定係買㗎？", audio: "" },
              { speaker: "乙", text: "買嘅，而家咪供緊囉。", audio: "" },
              { speaker: "甲", text: "月供幾多呀？", audio: "" },
              { speaker: "乙", text: "我嗰層樓實用面積七百呎唔到，月供要成萬三銀㗎。", audio: "" },
              { speaker: "甲", text: "唔係嘢少噃，噉唔係使咗你成半薪水？", audio: "" },
              { speaker: "乙", text: "唔係你估。", audio: "" },
              { speaker: "甲", text: "你點搞掂條數呀？", audio: "" },
              { speaker: "乙", text: "開 O.T. 囉。（O.T. 係英語 overtime 的簡稱，意指超時工作、加班。）", audio: "" }
            ]
          },
          {
            title: "會話（二）",
            lines: [
              { speaker: "甲", text: "嚟緊呢個禮拜六有冇時間呀？嚟我新搬嗰度坐坐吖。", audio: "" },
              { speaker: "乙", text: "好呃。你嗰度環境點呀？", audio: "" },
              { speaker: "甲", text: "大啲囉。不過對住個商場，嘈啲。", audio: "" },
              { speaker: "乙", text: "噉你又搬？", audio: "" },
              { speaker: "甲", text: "我係貪佢近個女嘅學校之嘛。", audio: "" },
              { speaker: "乙", text: "你頭先話地方大啲，係點大法呀。", audio: "" },
              { speaker: "甲", text: "建築面積爭啲九百呎，一廳三房。", audio: "" },
              { speaker: "乙", text: "你哋一家四口住都唔錯嘞。", audio: "" }
            ]
          }
        ]
      },

      // 九、討論
      exerciseGroups: [
        {
          title: "九、討論",
          instruction: "結合本課內容，試用粵語口頭回答及討論下列問題。",
          type: "reveal",
          items: [
            { question: "你鍾意點嘅居住環境呀？" },
            { question: "畀你揀嘅話，買樓好定係租樓住好？" },
            { question: "時下唔少人返內地買樓，你點睇？" }
          ]
        }
      ],

      // 下編無粵字辨認，留空自動隱藏
      cantoneseChars: [],

      // 八、短文朗讀（預留 28-5.mp3）
      reading: {
        title: "八、短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "香港人口稠密（ceo⁴med⁶）住屋緊缺。長期以嚟，冇人過問。直到 1953 年九龍石硤尾一場大火先至使到香港政府開始正視同埋着手解決呢個社會民生問題。佢首先致力幫助最困難嘅家庭，建造咗一批批嘅「廉租屋」，然後開始有計劃噉興建新型屋邨。設計嘅要求係：（一）每個家庭擁有自己嘅單位；（二）全部單位都係獨立式，即水、電、廁、廚齊備；（三）每個人居住面積唔少於 32 呎半。不過，申請入住呢類公屋，一般都有入息同人口嘅限制。到咗七十年代末，政府提出「居者有其屋」嘅規劃，目標係滿足嗰啲入息超過申請公屋標準而又無力購買私人樓宇嘅中下層人士嘅需求。過咗十年之後，政府又公佈「長遠房屋政策」，主動鼓勵自置居所，希望喺廿一世紀基本上解決居民嘅住屋問題。當然，香港嘅公屋政策仲有不盡人意嘅地方，但係取得嘅成績係有目共睹嘅。",
            audio: ""
          }
        ]
      }
    },

    // ==================== 第 29 課：貪字變貧字（已完整填寫） ====================
    {
      id: 29,
      part: "下編",
      title: "貪字變貧字",
      pinyinTitle: "Tam¹ ji⁶ bin³ pen⁴ ji⁶",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "跑馬嗰日，馬迷一入到馬場，就馬上排隊落注買番隻熱門馬。",
        pinyin: "Pao²ma⁵ go² yed⁶, ma⁵mei⁴ yed¹ yeb⁶ dou³ ma⁵cêng⁴, zeo⁶ ma⁵sêng⁶ pai⁴dêu² log⁶ju³ mai⁵ fan¹ zég³ yid⁶mun⁵ ma⁵.",
        mandarin: "比賽那天，馬迷一進入馬場，就馬上排隊下賭注，賭一賭熱門馬。"
      },

      // 一、課文與普通話對譯（預留 29-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "香港跑馬，除咗夏季唞暑之外，",
          pinyin: "Hêng¹gong² pao²ma⁵, cêu⁴zo² ha⁶guei³ teo²xu² ji¹ngoi⁶,",
          mandarin: "香港賽馬，除了夏季歇伏之外，",
          audio: ""
        },
        {
          cantonese: "一年三季，每周兩次，即每逢禮拜三、六，或禮拜日都有馬跑。",
          pinyin: "yed¹ nin⁴ sam¹ guei³, mui⁵ zeo¹ lêng⁵ qi³, jig¹ mui⁵ fung⁴ lei⁵bai³sam¹, lug⁶, wag⁶ lei⁵bai³yed⁶ dou¹ yeo⁵ ma⁵ pao².",
          mandarin: "一年三季，每周兩次，即每逢星期三、六，或者星期日都有賽事。",
          audio: ""
        },
        {
          cantonese: "跑馬嗰日，馬迷一族都暫時拋開一切，湧去馬場，希望財神照顧，掘番啲「草皮」。",
          pinyin: "Pao²ma⁵ go² yed⁶, ma⁵mei⁴ yed¹zug⁶ dou¹ zam⁶xi⁴ pao¹hoi¹ yed¹cei³, yung² hêu³ ma⁵cêng⁴, héi¹mong⁶ coi⁴sen⁴ jiu³gu³, gued⁶ fan¹ di¹ “cou²péi⁴”.",
          mandarin: "比賽那天，馬迷一族都暫時拋開一切，紛紛到賽馬場去，希望財神照顧，發點橫財。",
          audio: ""
        },
        {
          cantonese: "一入到去，就馬上排隊落注買番隻熱門馬。",
          pinyin: "Yed¹ yeb⁶ dou³ hêu³, zeo⁶ ma⁵sêng⁶ pai⁴dêu² log⁶ju³ mai⁵ fan¹ zég³ yid⁶mun⁵ ma⁵.",
          mandarin: "一進去，就馬上排隊下賭注，賭一賭熱門馬。",
          audio: ""
        },
        {
          cantonese: "等到閘門一開，群馬飛奔向前，",
          pinyin: "Deng²dou³ zab⁶mun⁴ yed¹ hoi¹, kuen⁴ ma⁵ féi¹ben¹ hêng³qin⁴,",
          mandarin: "等到閘門一開，群馬飛奔向前，",
          audio: ""
        },
        {
          cantonese: "馬迷嘅心，就跟住馬蹄的得聲一齊跳動，",
          pinyin: "ma⁵mei⁴ gé³ sem¹, zeo⁶ gen¹ju⁶ ma⁵tei⁴ dig¹deg¹séng¹ yed¹cei⁴ tiu³dung⁶,",
          mandarin: "馬迷的心就隨着響亮的馬蹄聲一齊跳動，",
          audio: ""
        },
        {
          cantonese: "眼都唔眨一下噉望實自己隻心水馬，",
          pinyin: "ngan⁵ dou¹ m⁴ zam² yed¹ ha² gem² mong⁶sed⁶ ji⁶géi² zég³ sem¹sêu²ma⁵,",
          mandarin: "眼睛也不眨一眨，死巴巴地盯着自己選定的馬，",
          audio: ""
        },
        {
          cantonese: "個個都狂熱等待住命運嘅眷顧，",
          pinyin: "go³go³ dou¹ kuong⁴yid⁶ deng²doi⁶ju⁶ ming⁶wen⁶ gé³ gün³gu³,",
          mandarin: "每個人都狂熱地等待着命運的眷顧，",
          audio: ""
        },
        {
          cantonese: "等待住以小博大嘅實現。",
          pinyin: "deng²doi⁶ju⁶ yi⁵xiu²-bog³dai⁶ gé³ sed⁶yin⁶.",
          mandarin: "等待着以一本而圖萬利的實現。",
          audio: ""
        },
        {
          cantonese: "忘形之時真係老豆姓乜都唔知。",
          pinyin: "Mong⁴ying⁴ ji¹ xi⁴ zen¹ hei⁶ lou⁵deo⁶ xing³ med¹ dou¹ m⁴ ji¹.",
          mandarin: "忘形之時真是老爹姓什麼都忘了。",
          audio: ""
        },
        {
          cantonese: "總之，馬季一開鑼，差唔多成個香港都畀「有馬則生，冇馬則死」嘅心態所麻醉。",
          pinyin: "Zung²ji¹, ma⁵guei³ yed¹ hoi¹lo⁴, ca¹m⁴do¹ séng⁴ go³ Hêng¹gong² dou¹ béi² “yeo⁵ ma⁵ zeg¹ sang¹, mou⁵ ma⁵ zeg¹ séi²” gé³ sem¹tai³ so² ma⁴zêu³.",
          mandarin: "總之，賽馬季節一開始，差不多整個香港都被「有馬則生，無馬則死」的心態所麻醉。",
          audio: ""
        },
        {
          cantonese: "一場賽事之後，當然有輸有贏。",
          pinyin: "Yed¹ cêng⁴ coi³xi⁶ ji¹heo⁶, dong¹yin⁴ yeo⁵ xu¹ yeo⁵ yéng⁴.",
          mandarin: "一場賽事之後，當然有輸有贏。",
          audio: ""
        },
        {
          cantonese: "但係正所謂小數怕長計，成年累月噉計，則實係輸多贏少。",
          pinyin: "Dan⁶hei⁶ jing³so²wei⁶ xiu² sou³ pa³ cêng⁴ gei³, xing⁴nin⁴ lêu⁶yud⁶ gem² gei³, zeg¹ sed⁶ hei⁶ xu¹ do¹ yéng⁴ xiu².",
          mandarin: "但是，小數目加起來就成大數目，成年累月地算起來，那肯定是輸多贏少。",
          audio: ""
        },
        {
          cantonese: "嚟「掘草皮」嘅馬迷更多嘅係嚟「鋪草皮」就真。",
          pinyin: "Lei⁴ “gued⁶ cou²péi⁴” gé³ ma⁵mei⁴ geng³ do¹ gé³ hei⁶ lei⁴ “pou¹ cou²péi⁴” zeo⁶ zen¹.",
          mandarin: "夢想贏錢的馬迷其實往往更多的是來輸錢。",
          audio: ""
        },
        {
          cantonese: "「嚡！又會咁懵嘅，好買唔買買咗嗰隻曳馬，搞到呢鋪又輸埋。」",
          pinyin: "“Hai⁴! Yeo⁶ wui⁵ gem³ mung² gé², hou² mai⁵ m⁴ mai⁵ mai⁵zo² go² zég³ yei⁵ ma⁵, gao² dou³ ni¹ pou¹ yeo⁶ xu¹ mai⁴.”",
          mandarin: "唉，怎麼會那麼糊塗的呢，偏偏買上了那匹次馬，弄得這回又輸掉。",
          audio: ""
        },
        {
          cantonese: "呢啲噉嘅說話，講咗等於冇講。",
          pinyin: "Ni¹di¹ gem² gé³ xud³wa⁶, gong²zo² deng²yu¹ mou⁵ gong².",
          mandarin: "這樣的話，說了等於沒說。",
          audio: ""
        },
        {
          cantonese: "事關對於啲賭仔嚟講，今次輸咗，下次再嚟過。",
          pinyin: "Xi⁶guan¹ dêu³yu¹ di¹ dou²zei² lei⁴ gong², gem¹ qi³ xu¹zo², ha⁶ qi³ zoi³ lei⁴ guo³.",
          mandarin: "因為對於那些賭徒來說，這次輸了，下次再賭。",
          audio: ""
        },
        {
          cantonese: "只要佢哋一日諗住「總會有一次中啩，話唔埋就係呢次添」，",
          pinyin: "Ji² yiu³ kêu⁵déi⁶ yed¹ yed⁶ nem²ju⁶ “zung²wui⁵ yeo⁵ yed¹ qi³ zung³ gua³, wa⁶ m⁴ mai⁴ zeo⁶ hei⁶ ni¹ qi³ tim¹”,",
          mandarin: "只要他們一天老想着「總會有一次中吧，說不定就是這一回呢」，",
          audio: ""
        },
        {
          cantonese: "噉，求財若渴嘅香港人就離唔開跑馬。",
          pinyin: "gem², keo⁴coi⁴yêg⁶hod³ gé³ Hêng¹gong²yen⁴ zeo⁶ léi⁴ m⁴ hoi¹ pao²ma⁵.",
          mandarin: "那麼，求財若渴的香港人就離不開賽馬。",
          audio: ""
        },
        {
          cantonese: "正所謂「馬照跑」，就構成香港文化嘅一個重要部分。",
          pinyin: "Jing³so²wei⁶ “ma⁵ jiu³ pao²”, zeo⁶ geo³xing⁴ Hêng¹gong² men⁴fa³ gé³ yed¹ go³ zung⁶yiu³ bou⁶fen⁶.",
          mandarin: "所謂「馬照跑」，就構成香港文化的一個重要部分。",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 29-2.mp3、29-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "跑馬", pinyin: "pao²ma⁵", meaning: "賽馬", audio: "" },
          { word: "唞暑", pinyin: "teo²xu²", meaning: "歇伏", audio: "" },
          { word: "湧去", pinyin: "yung²hêu³", meaning: "紛紛去", audio: "" },
          { word: "掘草皮", pinyin: "gued⁶ cou²péi⁴", meaning: "〔慣用語〕指在賭馬中贏錢", audio: "" },
          { word: "落注", pinyin: "log⁶ju³", meaning: "下賭注", audio: "" },
          { word: "的得聲", pinyin: "dig¹deg¹séng¹", meaning: "〔象聲詞〕嘚（形容馬蹄踏地的聲音）", audio: "" },
          { word: "望實", pinyin: "mong⁶sed⁶", meaning: "（眼睛）盯着", audio: "" },
          { word: "心水", pinyin: "sem¹sêu²", meaning: "符合自己心意的", audio: "" },
          { word: "以小博大", pinyin: "yi⁵xiu²-bog³dai⁶", meaning: "以一本而圖萬利", audio: "" },
          { word: "老豆姓乜都唔知", pinyin: "lou⁵deo⁶ xing³ med¹ dou¹ m⁴ ji¹", meaning: "〔習用語〕「老豆（竇）」即爸爸，形容因沉迷於某事以至於忘記一切", audio: "" },
          { word: "開鑼", pinyin: "hoi¹lo⁴", meaning: "開始（活動）", audio: "" },
          { word: "正所謂", pinyin: "jing³so²wei⁶", meaning: "〔開首語〕用來引出諺俗語，指出言之有理", audio: "" },
          { word: "小數怕長計", pinyin: "xiu² sou³ pa³ cêng⁴ gei³", meaning: "〔習用語〕小數目加起來就成大數目", audio: "" },
          { word: "鋪草皮", pinyin: "pou¹ cou²péi⁴", meaning: "〔慣用語〕在賭馬中輸錢", audio: "" },
          { word: "（……）就真", pinyin: "zeo⁶ zen¹", meaning: "才對（用於小句後說明小句內容的真確性）", audio: "" },
          { word: "嚡", pinyin: "hai⁴", meaning: "〔感嘆詞〕唉", audio: "" },
          { word: "懵", pinyin: "mung²", meaning: "糊塗", audio: "" },
          { word: "說話", pinyin: "xud³wa⁶", meaning: "〔名詞〕話", audio: "" },
          { word: "賭仔", pinyin: "dou²zei²", meaning: "賭徒", audio: "" },
          { word: "再嚟過", pinyin: "zoi³ lei⁴ guo³", meaning: "再嘗試一次", audio: "" },
          { word: "諗住", pinyin: "nem²ju⁶", meaning: "想着；以為", audio: "" },
          { word: "啩", pinyin: "gua³", meaning: "〔語氣詞〕表示猜測", audio: "" },
          { word: "話唔埋", pinyin: "wa⁶ m⁴ mai⁴", meaning: "說不定", audio: "" },
          { word: "照", pinyin: "jiu³", meaning: "按照慣例或情理（做某事）", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：博彩與麻雀",
            layout: "grid",
            items: [
              { word: "六合彩", pinyin: "lug⁶heb⁶coi²", meaning: "", audio: "" },
              { word: "投注站", pinyin: "teo⁴ju³zam⁶", meaning: "", audio: "" },
              { word: "中獎", pinyin: "zung³zêng²", meaning: "", audio: "" },
              { word: "多寶獎金", pinyin: "do¹bou² zêng²gem¹", meaning: "", audio: "" },
              { word: "爛賭", pinyin: "lan⁶dou²", meaning: "", audio: "" },
              { word: "戒賭", pinyin: "gai³dou²", meaning: "", audio: "" },
              { word: "非法聚賭", pinyin: "féi¹fad³ zêu⁶dou²", meaning: "", audio: "" },
              { word: "打麻雀", pinyin: "da² ma⁴zêg³", meaning: "", audio: "" },
              { word: "（麻雀）腳", pinyin: "(ma⁴zêg³) gêg³", meaning: "", audio: "" },
              { word: "打四圈", pinyin: "da² séi³ hün¹", meaning: "", audio: "" },
              { word: "食糊", pinyin: "xig⁶wu²", meaning: "", audio: "" },
              { word: "食詐糊", pinyin: "xig⁶ za⁶wu²", meaning: "", audio: "" }
            ]
          },
          {
            category: "（二）句子（下編原書不設普通話對譯）",
            layout: "sentences",
            items: [
              {
                cantonese: "香港地有「麻雀癮」嘅，大有人在。",
                pinyin: "Hêng¹gong²déi² yeo⁵ “ma⁴zêg³yen⁵” gé³, dai⁶ yeo⁵ yen⁴ zoi⁶.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "或者喺屋企打，約埋親朋戚友，忙裏偷閒，閉門竹戰。",
                pinyin: "Wag⁶zé² hei² ug¹kéi² da², yêg³mai⁴ cen¹peng⁴-qig¹yeo⁵, mong⁴lêu⁵teo¹han⁴, bei³ mun⁴ zug¹jin³.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "或者喺聯誼會開房打，「劈嚦啪嘞」打個通宵。",
                pinyin: "Wag⁶zé² hei² lün⁴yi⁴wui² hoi¹fong² da², “pig¹lig¹pag¹lag¹” da² go³ tung¹xiu¹.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "酒樓嘅喜慶宴會亦唔少得一番麻雀耍樂。",
                pinyin: "Zeo²leo⁴ gé³ héi²hing³ yin³wui⁶ yig⁶ m⁴ xiu² deg¹ yed¹ fan¹ ma⁴zêg³ sa²log⁶.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "講到明係「五時恭候，九時入席」吖嘛。",
                pinyin: "Gong² dou³ ming⁴ hei⁶ “ng⁵ xi⁴ gung¹heo⁶, geo² xi⁴ yeb⁶jig⁶” a¹ma³.",
                mandarin: "",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）「AA 聲」",
          explanation: "粵語中，「AA 聲」構成的形容詞多描述情狀、聲狀等。「蹬蹬聲」（deng⁴deng² séng¹）表行走速度較快；「嗱嗱聲」（la⁴la² séng¹）表動作迅速快捷；「媽媽聲」（ma¹ma¹ séng¹）表用粗言穢語大聲罵人；「哽哽聲」（ngeng⁴ngeng² séng¹）表病中呻吟或發牢騷。",
          pairs: [
            { cantonese: "爭兩個字就夠鐘，你仲唔嗱嗱聲去？", mandarin: "差十分鐘就到點了，你還不趕緊去？" },
            { cantonese: "佢琴晚痛到哽哽聲，咪即刻同佢去醫院睇睇囉。", mandarin: "他昨晚痛得不斷呻吟，就馬上陪他到醫院看看唄。" }
          ]
        },
        {
          title: "（二）「心水」",
          subBlocks: [
            {
              subtitle: "1. 形容詞：表示符合自己心意",
              pairs: [
                { cantonese: "電台啱啱播緊我隻心水歌。", mandarin: "電台正播送我喜愛的歌曲。" }
              ]
            },
            {
              subtitle: "2. 名詞：表示心意或思考能力",
              pairs: [
                { cantonese: "嗰架車有型有款，啱晒你心水啦啩。", mandarin: "那部車外形優美，稱你的心了吧。" },
                { cantonese: "佢心水清，呃唔到佢㗎。", mandarin: "他心中有數，騙不了他的。" }
              ]
            }
          ]
        },
        {
          title: "（三）「啩」",
          explanation: "語氣助詞。表示懷疑、猜測，不十分肯定。",
          pairs: [
            { cantonese: "嗰日係禮拜三啩。", mandarin: "那天恐怕是星期三。" },
            { cantonese: "聽日唔會落雨啩。", mandarin: "看起來明天不會下雨吧。" }
          ]
        },
        {
          title: "（四）「好 A 唔 A」",
          explanation: "口語裏「好 A 唔 A」格式中的 A 往往是單音節、不帶賓語的動詞，表示不應該做的事情倒做了，或者不應該選擇的倒選擇了。",
          pairs: [
            { cantonese: "好請唔請，請到個噉嘅人返嚟做嘢。", mandarin: "居然會請了這樣的人回來幹活。" },
            { cantonese: "好點唔點，點埋晒啲咁辣嘅菜嚟食。", mandarin: "怎麼點的竟都是那麼辣的菜。" }
          ]
        },
        {
          title: "（五）名詞＋「照」＋動詞",
          explanation: "這種格式中的「照」表示某種活動照常進行，不受別的因素影響，相當於普通話的「照＋動詞＋不誤」。",
          pairs: [
            { cantonese: "馬照跑 ／ 病假人工照發", mandarin: "馬照跑不誤 ／ 病假工資照發不誤" },
            { cantonese: "唔理人事點變動，工作照做。", mandarin: "不管人事怎樣變動，工作照做不誤。" }
          ]
        }
      ],

      // 下編無語音講解（自動隱藏）
      phonetics: null,

      // 五（一）特有詞講解：慣用語
      grammar: [
        {
          title: "慣用語",
          explanation: "慣用語由於其產生的社會文化背景及明顯的口語風格，往往構成學習難點。如本課「掘草皮」（贏錢）、「鋪草皮」（輸錢），正是以昔日賽馬場的草皮為喻體。另有一些跟普通話相仿而用詞不同（如：呷醋 → 吃醋），也有內地特有環境的產物香港人一般不理解（如：吃大鍋飯）。以「食」為例：",
          cards: [
            { term: "食腦", mandarin: "以腦力勞動謀生" },
            { term: "食死貓", mandarin: "吃啞巴虧" },
            { term: "食貓麵", mandarin: "捱吡兒" },
            { term: "食穀種", mandarin: "吃老本兒" },
            { term: "食塞米", mandarin: "窩囊廢" }
          ]
        }
      ],

      // 五（二）粵語趣談：颱風
      cultureNote: {
        title: "颱風",
        content: "美國《華盛頓郵報》2013 年 2 月 7 日撰文談及已融入美國文化而具有中華色彩的詞語，當中提到「颱風」（typhoon）。經查究，漢語典籍並無「颱風」記載，倒是「大風」作為熱帶風暴屢屢出現：《新唐書》記唐貞元十四年（798 年）嶺南地區「大風，壞屋覆舟」；明正德十一年（1516 年）文獻明指廣州府「夏四月，大風，大水（鬧水災）」。現代粵語沿用至今，說「打大風」而不說「＊打颱風」。\n\n這個似外非外的外來詞，其實是英國人摹擬粵語「大風」，經由 tai fung 音譯定型為 typhoon 進入英語，國人再把 typhoon 譯作「颱風」吸收回漢語（詳見英國傳教士羅伯特·馬禮遜 1828 年出版的《廣東省土話字彙》）。乾隆二十二年（1757 年）廣州一口通商，對外貿易以海運為主且英船佔多數，雙方往來中借用粵語「大風」十分自然。跟「鑊」（wok）一樣，英語辭典皆為 typhoon 保留詞條，只是讀音、字形異化後，其來源（「大風」）反倒模糊了。"
      },

      // 六、傳意項目介紹：抱怨（純閱讀，無音頻）
      communicative: {
        topic: "抱怨",
        items: [
          { phrase: "【抱怨別人 · 一般抱怨】（1）乜咁……㗎", example: "乜咁遲先至嚟㗎，都成十點鐘咯。" },
          { phrase: "【抱怨別人 · 一般抱怨】（2）都冇解嘅", example: "都冇解嘅，等咗成半個鐘頭都冇架車嚟。" },
          { phrase: "【抱怨別人 · 強烈抱怨】（1）……到乜嘢噉", example: "佢寫嘅報告亂到乜嘢噉，冇厘條理，睇極唔明。" },
          { phrase: "【抱怨別人 · 強烈抱怨】（2）鬼死咁……", example: "佢做嘢鬼死咁拖拉，到而家都未做好一半。" },
          { phrase: "【埋怨自己 · 做錯事自責】都係自己衰啦", example: "都係自己衰啦，好揀唔揀揀咗啲咁嘅流嘢。" },
          { phrase: "【埋怨自己 · 估計錯誤自責】又會咁懵嘅", example: "吓，又會咁懵嘅，條數計少咗成百文喎。" },
          { phrase: "【埋怨自己 · 對不起別人自責】都怪我唔好", example: "都怪我唔好，唔記得打電話話畀你知個會改咗期。" }
        ]
      },

      // 七、會話聆聽練習（預留 29-4.mp3 時間軸）
      listening: {
        title: "七、會話聆聽練習",
        fullAudio: "",
        groups: [
          {
            title: "會話（一）",
            lines: [
              { speaker: "甲", text: "你買唔買六合彩㗎？", audio: "" },
              { speaker: "乙", text: "一時時啦。大賭傷財，小賭怡情噉解啦。", audio: "" },
              { speaker: "甲", text: "我都係噉話。逢係有金多寶嗰陣，我就去買佢幾張電腦飛試試。", audio: "" },
              { speaker: "乙", text: "乜唔係你自己揀冧巴嘅咩？", audio: "" },
              { speaker: "甲", text: "六合彩嘅嘢，跑馬射蚊鬚啫，我就唔信嗰啲乜嘢旺碼乜嘢衰碼嘞。", audio: "" },
              { speaker: "乙", text: "我淨係信我自己嘅心水碼，買親都係嗰幾個冧巴。", audio: "" },
              { speaker: "甲", text: "噉你試過中未吖？", audio: "" },
              { speaker: "乙", text: "精誠所至，神靈保佑，梗有中獎嗰一日嘅。", audio: "" }
            ]
          },
          {
            title: "會話（二）",
            lines: [
              { speaker: "甲", text: "又去澳門搏殺呀？", audio: "" },
              { speaker: "乙", text: "嚡，又係全軍覆沒……", audio: "" },
              { speaker: "甲", text: "你噉樣唔係辦法個噃，賭親就輸，輸咗又借錢去賭過。", audio: "" },
              { speaker: "乙", text: "「人無橫財不富」吖嘛。", audio: "" },
              { speaker: "甲", text: "富貴榮華，身外物啫。成日信埋晒「小富由儉、大富由天」嘅道理唔得嘅。", audio: "" },
              { speaker: "乙", text: "唔得又點？做人嘅嘢得個「搏」字。", audio: "" },
              { speaker: "甲", text: "因住「貪字得個貧」呀。", audio: "" },
              { speaker: "乙", text: "好嘞，好嘞，借住幾嚿水嚟開飯，得唔得呀？", audio: "" }
            ]
          }
        ]
      },

      // 九、討論
      exerciseGroups: [
        {
          title: "九、討論",
          instruction: "結合本課內容，試用粵語口頭回答及討論下列問題。",
          type: "reveal",
          items: [
            { question: "講講「小賭怡情，大賭傷財」嘅心得。" },
            { question: "由於爛賭而造成種種悲劇，香港無日無之，試講出一兩個最近發生嘅例子。" },
            { question: "舉例說明一下「貪字變貧字」點解。" }
          ]
        }
      ],

      // 下編無粵字辨認，留空自動隱藏
      cantoneseChars: [],

      // 八、短文朗讀（預留 29-5.mp3）
      reading: {
        title: "八、短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "舊底有句老話：香港嘅權力機構三位一體，即馬會、滙豐同埋港督。滙豐銀行代表經濟勢力，港督代表政治勢力，噉馬會又代表乜嘢以至於放喺第一位咁巴閉呢？本來香港法例禁賭，但係賭馬卻係惟一合法嘅賭博。既然合法，大家都可以去賭。當然唔係話香港地個個都去賭，但係喺七百萬人嘅香港，假假地都有成百幾萬馬迷。呢啲馬迷抱住發財加埋求刺激嘅心理，喺一九九〇年至一九九一年度總共落咗四百七十幾億港紙嘅賭注。當中香港政府抽咗差唔多六十幾億港紙嘅博彩稅，佔咗當年政府稅收總額嘅百分之八。噉，你話唔巴閉就假。馬會唔單止係全港最大嘅納稅人，又係除港府之外全港最大嘅雇主，全職同兼職員工約莫有成二萬人。馬會仲係全港最大嘅慈善家，成億成億噉捐出嚟起乜起物。最後，馬會係求財若渴嘅香港人嘅精神支柱之一。噉樣睇馬會，上面嗰句講馬會、滙豐同港督嘅說話，就一啲都唔奇嘞。",
            audio: ""
          }
        ]
      }
    },

    // ==================== 第 30 課：話說移民（已完整填寫） ====================
    {
      id: 30,
      part: "下編",
      title: "話說移民",
      pinyinTitle: "Wa⁶ xud³ yi⁴ men⁴",

      // 扉頁引句（純展示，無音頻）
      leadSentence: {
        cantonese: "對於香港人，移民點講都係一種搏得就搏嘅選擇。",
        pinyin: "Dêu³yu¹ Hêng¹gong²yen⁴, yi⁴men⁴ dim² gong² dou¹ hei⁶ yed¹ zung² bog³ deg¹ zeo⁶ bog³ gé³ xun²zag⁶.",
        mandarin: "對於香港人，移民無論怎麼說還是一種心存僥倖的選擇。"
      },

      // 一、課文與普通話對譯（預留 30-1.mp3 時間軸）
      dialogues: [
        {
          cantonese: "香港係個神奇嘅地方，成日有人係噉遷出遷入。",
          pinyin: "Hêng¹gong² hei⁶ go³ sen⁴kéi⁴ gé³ déi⁶fong¹, séng⁴yed⁶ yeo⁵ yen⁴ hei⁶ gem² qin¹ cêd¹ qin¹ yeb⁶.",
          mandarin: "香港是一個神奇的地方，整天有人忙於遷出遷入。",
          audio: ""
        },
        {
          cantonese: "正係呢種源源不斷嘅人口多向遷移，令到香港保持活力同興旺。",
          pinyin: "Jing³hei⁶ ni¹ zung² yun⁴yun⁴bed¹dün⁶ gé³ yen⁴heo² do¹hêng³ qin¹yi⁴, ling⁶dou³ Hêng¹gong² bou²qi⁴ wud⁶lig⁶ tung⁴ hing¹wong⁶.",
          mandarin: "正是這種源源不斷的人口多向遷移，使得香港保持活力和興盛。",
          audio: ""
        },
        {
          cantonese: "喺過去，香港嘅歷史離唔開移民史；喺將來，移民仍然會係香港社會生活嘅重要話題。",
          pinyin: "Hei² guo³hêu³, Hêng¹gong² gé³ lig⁶xi² léi⁴ m⁴ hoi¹ yi⁴men⁴xi²; hei² zêng¹loi⁴, yi⁴men⁴ ying⁴yin⁴ wui⁵ hei⁶ Hêng¹gong² sé⁵wui² seng¹wud⁶ gé³ zung⁶yiu³ wa⁶tei⁴.",
          mandarin: "在過去，香港的歷史離不開移民史；在將來，移民仍然是香港社會生活的重要話題。",
          audio: ""
        },
        {
          cantonese: "八十年代末期，香港人口開始有咗急劇嘅變化。",
          pinyin: "Bad³seb⁶ nin⁴doi⁶ mud⁶kéi⁴, Hêng¹gong² yen⁴heo² hoi¹qi² yeo⁵zo² geb¹kég⁶ gé³ bin³fa³.",
          mandarin: "八十年代末期，香港人口開始有了急劇的變化。",
          audio: ""
        },
        {
          cantonese: "到外國嘅「海外移民」人數逐年上升：一九八七年係三萬人，到一九九一年就有六萬人。",
          pinyin: "Dou³ ngoi⁶guog³ gé³ “hoi²ngoi⁶ yi⁴men⁴” yen⁴sou³ zug⁶ nin⁴ sêng⁶xing¹: yed¹-geo²-bad³-ced¹ nin⁴ hei⁶ sam¹man⁶ yen⁴, dou³ yed¹-geo²-geo²-yed¹ nin⁴ zeo⁶ yeo⁵ lug⁶man⁶ yen⁴.",
          mandarin: "到外國的「海外移民」人數逐年上升：一九八七年是三萬人，到了一九九一年就有六萬人。",
          audio: ""
        },
        {
          cantonese: "原因呢，比較複雜，粗略計起上嚟無非有兩條。",
          pinyin: "Yun⁴yen¹ né¹, béi²gao³ fug¹zab⁶, cou¹lêg⁶ gei³ héi² sêng⁵lei⁴ mou⁴féi¹ yeo⁵ lêng⁵ tiu⁴.",
          mandarin: "原因呢，比較複雜，粗略地算起來無非有兩條。",
          audio: ""
        },
        {
          cantonese: "一條係香港人適應性強，素有到國外搵食嘅傳統；",
          pinyin: "Yed¹ tiu⁴ hei⁶ Hêng¹gong²yen⁴ xig¹ying³xing³ kêng⁴, sou³yeo⁵ dou³ guog³ngoi⁶ wen²xig⁶ gé³ qun⁴tung²;",
          mandarin: "一條是香港人適應性強，素有到國外謀生的傳統；",
          audio: ""
        },
        {
          cantonese: "另一條係有啲人對一九九七年香港回歸有憂慮，想喺國外搵個「太平門」。",
          pinyin: "ling⁶ yed¹ tiu⁴ hei⁶ yeo⁵di¹ yen⁴ dêu³ yed¹-geo²-geo²-ced¹ nin⁴ Hêng¹gong² wui⁴guei¹ yeo⁵ yeo¹lêu⁶, sêng² hei² guog³ngoi⁶ wen² go³ “tai³ping⁴mun⁴”.",
          mandarin: "另一條是有些人對一九九七年香港回歸有所憂慮，想在國外找個「太平門」。",
          audio: ""
        },
        {
          cantonese: "由於走嘅多數係中青年專業人士，",
          pinyin: "Yeo⁴yu¹ zeo² gé³ do¹sou³ hei⁶ zung¹-qing¹nin⁴ jun¹yib⁶ yen⁴xi⁶,",
          mandarin: "由於走的大多是中青年專業人士，",
          audio: ""
        },
        {
          cantonese: "對香港社會帶嚟嘅表面影響就係人口老化同勞動力短缺。",
          pinyin: "dêu³ Hêng¹gong² sé⁵wui² dai³lei⁴ gé³ biu²min⁶ ying²hêng² zeo⁶ hei⁶ yen⁴heo² lou⁵fa³ tung⁴ lou⁴dung⁶lig⁶ dün²küd³.",
          mandarin: "對香港社會帶來的表面影響就是人口老化和勞動力短缺。",
          audio: ""
        },
        {
          cantonese: "而深一層嘅影響就關乎社會結構，甚至係價值觀念嘞。",
          pinyin: "Yi⁴ sem¹ yed¹ ceng⁴ gé³ ying²hêng² zeo⁶ guan¹fu⁴ sé⁵wui² gid³geo³, sem⁶ji³ hei⁶ ga³jig⁶ gun¹nim⁶ lag³.",
          mandarin: "而深一層的影響就關乎社會結構，甚至是價值觀念了。",
          audio: ""
        },
        {
          cantonese: "譬如講，而家有啲後生嘅夫婦，由於顧慮到移民後嘅適應問題，直情唔想生仔。",
          pinyin: "Péi³yu⁴ gong², yi⁴ga¹ yeo⁵di¹ heo⁶sang¹ gé³ fu¹fu⁵, yeo⁴yu¹ gu³lêu⁶ dou³ yi⁴men⁴ heo⁶ gé³ xig¹ying³ men⁶tei⁴, jig⁶qing⁴ m⁴ sêng² sang¹ zei².",
          mandarin: "譬如說，現在有些青年夫婦，由於顧慮到移民後的適應問題，乾脆不想生小孩。",
          audio: ""
        },
        {
          cantonese: "對於「生於斯長於斯」嘅香港人，移民點講都係一種搏得就搏嘅選擇。",
          pinyin: "Dêu³yu¹ “seng¹ yu¹ xi¹ zêng² yu¹ xi¹” gé³ Hêng¹gong²yen⁴, yi⁴men⁴ dim² gong² dou¹ hei⁶ yed¹ zung² bog³ deg¹ zeo⁶ bog³ gé³ xun²zag⁶.",
          mandarin: "對於「生於斯長於斯」的香港人，移民無論怎麼說還是一種心存僥倖的選擇。",
          audio: ""
        },
        {
          cantonese: "但係，俗語有話：「物離鄉貴，人離鄉賤」，",
          pinyin: "Dan⁶hei⁶, zug⁶yu⁵ yeo⁵ wa⁶: “med⁶ léi⁴ hêng¹ guei³, yen⁴ léi⁴ hêng¹ jin⁶”,",
          mandarin: "但是，正如俗語所說，「物離鄉貴，人離鄉賤」，",
          audio: ""
        },
        {
          cantonese: "到咗彼國，好多時只有見步行步，正所謂：「馬死落地行」。",
          pinyin: "dou³zo² béi² guog³, hou² do¹ xi⁴ ji² yeo⁵ gin³ bou⁶ hang⁴ bou⁶, jing³so²wei⁶: “ma⁵ séi² log⁶ déi⁶ hang⁴”.",
          mandarin: "到了彼國，很多時候只能見步走步，屈從於現實環境。",
          audio: ""
        },
        {
          cantonese: "撞啱經濟不景氣，惟有回流返香港。",
          pinyin: "Zong⁶ngam¹ ging¹zei³ bed¹ ging²héi³, wei⁴ yeo⁵ wui⁴leo⁴ fan¹ Hêng¹gong².",
          mandarin: "碰上經濟不景氣，只好回流返回香港。",
          audio: ""
        },
        {
          cantonese: "至於遷入嘅「新移民」，七十年代以後嚟到香港嘅就超過百萬。",
          pinyin: "Ji³yu¹ qin¹yeb⁶ gé³ “sen¹yi⁴men⁴”, ced¹seb⁶ nin⁴doi⁶ yi⁵heo⁶ lei⁴ dou³ Hêng¹gong² gé³ zeo⁶ qiu¹guo³ bag³man⁶.",
          mandarin: "至於遷入的「新移民」，七十年代以後到達香港的就超過一百萬。",
          audio: ""
        },
        {
          cantonese: "直到而家，七百萬人口之中，就有四成幾唔係喺香港出生嘅。",
          pinyin: "Jig⁶dou³ yi⁴ga¹, ced¹bag³man⁶ yen⁴heo² ji¹zung¹, zeo⁶ yeo⁵ séi³xing⁴ géi² m⁴ hei⁶ hei² Hêng¹gong² cêd¹seng¹ gé³.",
          mandarin: "直到現在，七百萬人口之中，就有四成多不是在香港出生的。",
          audio: ""
        },
        {
          cantonese: "要呢啲新移民適應香港嘅社會生活，無疑需要時間、耐心同幫助。",
          pinyin: "Yiu³ ni¹di¹ sen¹yi⁴men⁴ xig¹ying³ Hêng¹gong² gé³ sé⁵wui² seng¹wud⁶, mou⁴yi⁴ sêu¹yiu³ xi⁴gan³, noi⁶sem¹ tung⁴ bong¹zo⁶.",
          mandarin: "要使這些新移民適應香港的社會生活，無疑需要時間、耐心和幫助。",
          audio: ""
        },
        {
          cantonese: "政府積極制定相應嘅政策，正係解決問題嘅關鍵。",
          pinyin: "Jing³fu² jig¹gig⁶ zei³ding⁶ sêng¹ying³ gé³ jing³cag³, jing³ hei⁶ gai²küd³ men⁶tei⁴ gé³ guan¹gin⁶.",
          mandarin: "政府積極制定相應的政策，正是解決問題的關鍵。",
          audio: ""
        }
      ],

      // 二、重點詞彙 & 三、補充語彙（預留 30-2.mp3、30-3.mp3 時間軸）
      vocabulary: {
        core: [
          { word: "搵食", pinyin: "wen²xig⁶", meaning: "謀生", audio: "" },
          { word: "太平門", pinyin: "tai³ping⁴mun⁴", meaning: "（供緊急情況下使用的）出口、出路", audio: "" },
          { word: "後生", pinyin: "heo⁶sang¹", meaning: "年青", audio: "" },
          { word: "直情", pinyin: "jig⁶qing⁴", meaning: "乾脆", audio: "" },
          { word: "點講", pinyin: "dim² gong²", meaning: "不管怎麼說", audio: "" },
          { word: "生仔", pinyin: "sang¹ zei²", meaning: "生小孩", audio: "" },
          { word: "搏得就搏", pinyin: "bog³ deg¹ zeo⁶ bog³", meaning: "心存僥倖而嘗試（做某事）", audio: "" },
          { word: "俗語有話", pinyin: "zug⁶yu⁵ yeo⁵ wa⁶", meaning: "正如俗語所說", audio: "" },
          { word: "好多時", pinyin: "hou² do¹ xi⁴", meaning: "經常", audio: "" },
          { word: "馬死落地行", pinyin: "ma⁵ séi² log⁶ déi⁶ hang⁴", meaning: "〔俗語〕屈從於現實環境", audio: "" }
        ],
        supplementary: [
          {
            category: "（一）詞語：移民與出入境",
            layout: "grid",
            items: [
              { word: "歸化", pinyin: "guei¹fa³", meaning: "", audio: "" },
              { word: "護照", pinyin: "wu⁶jiu³", meaning: "", audio: "" },
              { word: "居留權", pinyin: "gêu¹leo⁴kün⁴", meaning: "", audio: "" },
              { word: "華裔", pinyin: "wa⁴yêu⁶", meaning: "", audio: "" },
              { word: "華僑", pinyin: "wa⁴kiu⁴", meaning: "", audio: "" },
              { word: "太空人", pinyin: "tai³hung¹yen⁴", meaning: "", audio: "" },
              { word: "坐移民監", pinyin: "co⁵ yi⁴men⁴ gam¹", meaning: "", audio: "" },
              { word: "歸屬感", pinyin: "guei¹sug⁶gem²", meaning: "", audio: "" },
              { word: "單程證", pinyin: "dan¹qing⁴jing³", meaning: "", audio: "" },
              { word: "雙程證", pinyin: "sêng¹qing⁴jing³", meaning: "", audio: "" },
              { word: "偷渡", pinyin: "teo¹dou⁶", meaning: "", audio: "" },
              { word: "人蛇", pinyin: "yen⁴sé⁴", meaning: "", audio: "" }
            ]
          },
          {
            category: "（二）句子（下編原書不設普通話對譯）",
            layout: "sentences",
            items: [
              {
                cantonese: "點解要移民，呢個係「人各有志」嘅問題。",
                pinyin: "Dim²gai² yiu³ yi⁴men⁴, ni¹go³ hei⁶ “yen⁴ gog³ yeo⁵ ji³” gé³ men⁶tei⁴.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "其實好多人都係抱住照顧下一代嘅心理嚟考慮問題。",
                pinyin: "Kéi⁴sed⁶ hou² do¹ yen⁴ dou¹ hei⁶ pou⁵ju⁶ jiu³gu³ ha⁶ yed¹ doi⁶ gé³ sem¹léi⁵ lei⁴ hao²lêu⁶ men⁶tei⁴.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "之不過到頭來下一代領唔領情，呢層就冇人知嘞。",
                pinyin: "Ji¹bed¹guo³ dou³teo⁴loi⁴ ha⁶ yed¹ doi⁶ ling⁵ m⁴ ling⁵qing⁴, ni¹ ceng⁴ zeo⁶ mou⁵ yen⁴ ji¹ lag³.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "作為炎黃子孫，大家都希望祖國安定富強。",
                pinyin: "Zog³wei⁴ Yim⁴-Wong⁴ ji²xun¹, dai⁶ga¹ dou¹ héi¹mong⁶ zou²guog³ on¹ding⁶ fu³kêng⁴.",
                mandarin: "",
                audio: ""
              },
              {
                cantonese: "因為噉樣，喺外國生活行步路都理直氣壯一啲。",
                pinyin: "Yen¹wei⁶ gem²yêng², hei² ngoi⁶guog³ seng¹wud⁶ hang⁴ bou⁶ lou⁶ dou¹ léi⁵jig⁶-héi³zong³ yed¹di¹.",
                mandarin: "",
                audio: ""
              }
            ]
          }
        ]
      },

      // 四、重點理解
      keyPoints: [
        {
          title: "（一）「係噉」＋動詞",
          explanation: "習用格式。表示動作的持續。",
          pairs: [
            { cantonese: "佢係噉噏，噏咗成半個鐘頭。", mandarin: "他在那裏喋喋不休，說了有半個小時。" },
            { cantonese: "佢係噉瞓係噉瞓，瞓足一日。", mandarin: "他在那裏死睡，足足睡了一整天。" }
          ]
        },
        {
          title: "（二）「計起上嚟」",
          explanation: "插入語。表示估計或着眼於某方面的意思，可置於句子之前或之中。此類插入語還有：「睇起上嚟」、「計起上嚟」、「諗起上嚟」等。",
          pairs: [
            { cantonese: "計起上嚟，要用成萬幾文至得。", mandarin: "算起來得花上萬把塊錢。" },
            { cantonese: "嗰件事講起上嚟係我唔啱嘅。", mandarin: "那件事說起來是我不對。" }
          ]
        },
        {
          title: "（三）「直情」",
          explanation: "副詞。表示不必懷疑，有加強語氣的作用。",
          pairs: [
            { cantonese: "學講香港話唔多啲練習直情唔得啦。", mandarin: "學講香港話不多加練習當然不行嘍。" },
            { cantonese: "仲爭半個鐘頭就開車嘞，直情趕唔到啦。", mandarin: "離開車時間只有半個小時，敢情趕不上啦。" }
          ]
        },
        {
          title: "（四）「點講」",
          explanation: "習用語。用來承接上文的事實，不論條件或情況不同，結論不變：",
          pairs: [
            { cantonese: "你噉樣做，點講都唔通。", mandarin: "你這樣做，無論如何不合情理。" },
            { cantonese: "呢種辦法亦有缺點，但係點講都不失為一種應變辦法。", mandarin: "這種辦法也有缺點，但不管怎樣仍不失為一種應變辦法。" }
          ]
        },
        {
          title: "（五）「見步行步」",
          explanation: "表示做事沒有長遠計劃和安排，只能一步一步做着看。",
          pairs: [
            { cantonese: "計劃未完全落實，而家只能夠見步行步。", mandarin: "計劃還沒有完全落實，現在只能走一步看一步。" },
            { cantonese: "而家啲嘢成日都改嘅，見步行步算嘞。", mandarin: "現在的安排經常改動，只能看着辦吧。" }
          ]
        }
      ],

      // 下編無語音講解（自動隱藏）
      phonetics: null,

      // 五（一）特有詞講解：四言格
      grammar: [
        {
          title: "四言格",
          explanation: "「四言格」，即成語。粵語四言格的構成大體與現代漢語普通話相仿，但在造詞、搭配、修辭功能以及特定格式的使用頻率上往往有所不同，學習上應予足夠注意：",
          subBlocks: [
            {
              subtitle: "1. 選詞方面（以「食」為例）",
              pairs: [
                { cantonese: "食西北風", mandarin: "喝西北風" },
                { cantonese: "食人隻車（gêu¹）", mandarin: "要人家老命" },
                { cantonese: "食正條水", mandarin: "（經營方面）措置得宜" }
              ]
            },
            {
              subtitle: "2. 搭配方面（單音動詞／形容詞配「咁」或「到」引出修飾語，普通話所無）",
              pairs: [
                { cantonese: "一字咁淺", mandarin: "淺顯易懂" },
                { cantonese: "七國咁亂", mandarin: "亂作一團" },
                { cantonese: "豆丁咁大", mandarin: "形容面積、體型之小" },
                { cantonese: "做到氣咳", mandarin: "忙得喘不過氣來" },
                { cantonese: "平到飛起", mandarin: "便宜得很" },
                { cantonese: "激到彈起", mandarin: "勃然大怒" }
              ]
            },
            {
              subtitle: "3. 修飾方面（雙音墊字格式，普通話所無）",
              pairs: [
                { cantonese: "老友鬼鬼", mandarin: "形容老朋友的交情" },
                { cantonese: "新年流流", mandarin: "「流流」即「正當……的時候」，指「現正新年」" },
                { cantonese: "官仔骨骨", mandarin: "形容男士衣着講究，舉止文雅的樣子" }
              ]
            },
            {
              subtitle: "4. 使用頻率（「有 A 有 B」格式頗為突出）",
              pairs: [
                { cantonese: "有時有候", mandarin: "表示準時（做某事）" },
                { cantonese: "有規有矩", mandarin: "循規蹈矩" },
                { cantonese: "有毛有翼", mandarin: "羽毛已豐，即成長壯大" }
              ]
            }
          ]
        }
      ],

      // 五（二）粵語趣談：辛苦
      cultureNote: {
        title: "辛苦",
        content: "共同語將「辛苦」標注為「身心勞苦」。看粵語裏兩條結構特殊但很生動的口頭習用語：\n• 辛苦搵嚟自在食（工作之餘，要懂得享受生活）。\n• 有自唔在，攞苦嚟辛（不懂得自我享受，自找苦吃）。\n\n原來，粵語的「辛苦」與「自在（安閒舒適）」相對，涵蓋「勞累」、「難受」、「不舒服」三層意思：",
        cards: [
          {
            term: "（1）勞累義",
            desc: "差唔多晚晚加班，做得好辛苦。（差不多每天晚上都加班，工作得很辛苦。）",
            example: "要一個鐘頭做好晒啲嘢，辛苦死我嘞。（得一個小時內把這些活全幹完，真夠嗆。）"
          },
          {
            term: "（2）難受義",
            desc: "食咗藥，冇咁辛苦嘞。（吃了藥，沒那麼難受了。）\n頭痛發燒，覺得好辛苦。（頭疼腦熱，真難受。）",
            example: "冷氣壞咗，熱得好辛苦。（空調壞了，熱死人了。）"
          },
          {
            term: "（3）不舒服義",
            desc: "張凳太矮，坐到我好辛苦。（很不舒服。）\n隻鞋夾腳，着住行好辛苦。（鞋子夾腳，穿着走很不舒服。）",
            example: "啲字咁細，睇得好辛苦。（字太小，看得很吃力。）"
          }
        ]
      },

      // 六、傳意項目介紹：懷疑（純閱讀，無音頻）
      communicative: {
        topic: "懷疑",
        items: [
          { phrase: "【直接表示懷疑】（1）我懷疑", example: "呢排佢成日咳，心口又痛。我懷疑佢個肺有問題。" },
          { phrase: "【直接表示懷疑】（2）我唔係幾信", example: "佢咁快搞掂晒啲嘢？我唔係幾信。" },
          { phrase: "【保留懷疑態度】（1）我睇未必", example: "咁晏都未見佢人影，我睇佢未必會嚟㗎嘞。" },
          { phrase: "【保留懷疑態度】（2）我唔係噉諗噃", example: "呢個辦法就一定得？我唔係噉諗噃。" },
          { phrase: "【略帶驚訝語氣】（1）唔係啩？", example: "佢聽日就返嚟，唔係啩？" },
          { phrase: "【略帶驚訝語氣】（2）有冇呃我呀？", example: "呢件衫要成七百文，有冇呃我呀？" }
        ]
      },

      // 七、會話聆聽練習（預留 30-4.mp3 時間軸）
      listening: {
        title: "七、會話聆聽練習",
        fullAudio: "",
        groups: [
          {
            title: "會話（一）",
            lines: [
              { speaker: "甲", text: "琴晚打電話去你屋企，搵你唔到嘅？", audio: "" },
              { speaker: "乙", text: "哦，琴晚去咗飲，我老婆嗰便有人移民吖嘛。", audio: "" },
              { speaker: "甲", text: "又移民，我就冇諗住移民嘞。", audio: "" },
              { speaker: "乙", text: "嗱，呢個環境，移又唔係，唔移又唔係。", audio: "" },
              { speaker: "甲", text: "移乜鬼民吖。香港仲有大把機會㗎。", audio: "" },
              { speaker: "乙", text: "望係噉望啦。", audio: "" },
              { speaker: "甲", text: "望係冇用嘅，要大家同心協力去做至得㗎。", audio: "" },
              { speaker: "乙", text: "噉又係嘅。", audio: "" }
            ]
          },
          {
            title: "會話（二）",
            lines: [
              { speaker: "甲", text: "嚟咗香港幾耐喇？", audio: "" },
              { speaker: "乙", text: "半年咁上下啦。", audio: "" },
              { speaker: "甲", text: "你嘅廣州話唔錯噃。喺邊度學返嚟㗎？", audio: "" },
              { speaker: "乙", text: "先排咪參加咗個新移民適應課程囉。", audio: "" },
              { speaker: "甲", text: "學啲乜嘢㗎？", audio: "" },
              { speaker: "乙", text: "首先係要補廣州話啦，然後係瞭解一下香港社會生活各個方面嘅有關知識。", audio: "" },
              { speaker: "甲", text: "你覺得自己適應咗香港嘅環境未呀？", audio: "" },
              { speaker: "乙", text: "而家仲未講得上完全適應，但係我好有信心好快就會適應㗎嘞。", audio: "" }
            ]
          }
        ]
      },

      // 九、討論
      exerciseGroups: [
        {
          title: "九、討論",
          instruction: "結合本課內容，試用粵語口頭回答及討論下列問題。",
          type: "reveal",
          items: [
            { question: "假設你係一個新移民，你最鍾意香港嘅係乜嘢？最唔鍾意香港嘅又係乜嘢？" },
            { question: "新移民點樣先至可以儘快融入香港呢個社會裏頭呢？" },
            { question: "畀着你移民海外，你首選係邊個國家？點解？" }
          ]
        }
      ],

      // 下編無粵字辨認，留空自動隱藏
      cantoneseChars: [],

      // 八、短文朗讀（預留 30-5.mp3）
      reading: {
        title: "八、短文朗讀",
        fullAudio: "",
        paragraphs: [
          {
            text: "近幾年嚟，香港產生咗唔少反映人口外流嘅新名詞。比如：「內在美」啦（即係內子喺美國噉解）、「太空人」啦（即係老婆仔女去晒外國，自己留喺香港打工，靠搭飛機往返聯繫）、「坐移民監」啦（即係要喺外國住一排先攞到護照自由離開），等等。呢啲詞語生動噉反映出啲香港移民嘅處境同心態。八十年代末期以來，香港人口外流問題引起咗社會各界嘅廣泛關注。事關嗰個時期嘅移民唔單止數量多，而且走嘅多數係中青年專業人士。所以亦都可以講係人才外流。呢股人才外流潮對香港社會嘅影響可謂廣泛而深刻。表面上睇係人口老化同勞動力不足。深一層嚟睇會影響到香港嘅社會結構，包括埋價值觀念。而家啲香港人唔鍾意生仔。鍾意生仔嘅反而係啲新移民。由七十年代開始，嚟到香港嘅新移民超過百萬。佢哋無疑係建設未來香港嘅新嘅勞動大軍。",
            audio: ""
          }
        ]
      }
    }

  ]
};
