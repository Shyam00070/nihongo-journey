const n1Kanji = require("./n1kanji.json");

const kanjiLessonDefinitions = [
  {
    lessonNumber: 1,
    title: "N1 Kanji 1",
    characters: [
      "氏", "統", "保", "第", "結",
      "派", "案", "策", "基", "価",
      "提", "挙", "応", "企", "検",
      "藤", "沢", "裁", "証", "援"
    ],
  },

  {
    lessonNumber: 2,
    title: "N1 Kanji 2",
    characters: [
      "施", "井", "護", "展", "態",
      "鮮", "視", "条", "幹", "独",
      "宮", "率", "衛", "張", "監",
      "環", "審", "義", "訴", "株"
    ],
  },

  {
    lessonNumber: 3,
    title: "N1 Kanji 3",
    characters: [
      "姿", "閣", "韓", "衆", "評",
      "岡", "影", "松", "撃", "佐",
      "核", "整", "融", "製", "票",
      "渉", "響", "阪", "推", "請"
    ],
  },

  {
    lessonNumber: 4,
    title: "N1 Kanji 4",
    characters: [
      "器", "士", "討", "攻", "崎",
      "督", "授", "催", "及", "憲",
      "離", "激", "摘", "系", "批",
      "郎", "健", "盟", "従", "修"
    ],
  },

  {
    lessonNumber: 5,
    title: "N1 Kanji 5",
    characters: [
      "隊", "織", "拡", "故", "振",
      "弁", "就", "異", "献", "厳",
      "維", "浜", "遺", "塁", "団",
      "逆", "減", "輸", "限", "厚"
    ],
  },

  {
    lessonNumber: 6,
    title: "N1 Kanji 6",
    characters: [
      "裁", "補", "監", "察", "導",
      "制", "権", "政", "議", "務",
      "際", "認", "報", "責", "任",
      "領", "局", "省", "庁", "署"
    ],
  },

  {
    lessonNumber: 7,
    title: "N1 Kanji 7",
    characters: [
      "経", "済", "営", "財", "税",
      "貿", "易", "資", "産", "株",
      "券", "融", "貸", "借", "預",
      "額", "率", "損", "益", "価"
    ],
  },

  {
    lessonNumber: 8,
    title: "N1 Kanji 8",
    characters: [
      "製", "造", "築", "設", "建",
      "構", "材", "鋼", "鉄", "鉱",
      "燃", "油", "液", "酸", "素",
      "圧", "熱", "温", "冷", "凍"
    ],
  },

  {
    lessonNumber: 9,
    title: "N1 Kanji 9",
    characters: [
      "環", "境", "汚", "染", "廃",
      "棄", "資", "源", "保", "護",
      "破", "壊", "災", "害", "震",
      "防", "避", "難", "救", "援"
    ],
  },

  {
    lessonNumber: 10,
    title: "N1 Kanji 10",
    characters: [
      "医", "療", "診", "察", "患",
      "症", "薬", "毒", "衛", "生",
      "健", "康", "臓", "器", "血",
      "脈", "骨", "筋", "皮", "膚"
    ],
  },

  {
    lessonNumber: 11,
    title: "N1 Kanji 11",
    characters: [
      "教", "育", "授", "講", "師",
      "修", "習", "研", "究", "論",
      "説", "証", "評", "批", "判",
      "著", "述", "誌", "刊", "編"
    ],
  },

  {
    lessonNumber: 12,
    title: "N1 Kanji 12",
    characters: [
      "職", "務", "勤", "労", "雇",
      "採", "募", "退", "就", "任",
      "昇", "降", "給", "賃", "働",
      "技", "術", "能", "率", "績"
    ],
  },

  {
    lessonNumber: 13,
    title: "N1 Kanji 13",
    characters: [
      "交", "通", "輸", "運", "航",
      "船", "港", "陸", "路", "線",
      "駅", "停", "駐", "乗", "降",
      "移", "転", "往", "復", "途"
    ],
  },

  {
    lessonNumber: 14,
    title: "N1 Kanji 14",
    characters: [
      "国", "際", "外", "交", "条",
      "約", "協", "定", "盟", "派",
      "軍", "隊", "兵", "武", "争",
      "攻", "撃", "防", "衛", "裁"
    ],
  },

  {
    lessonNumber: 15,
    title: "N1 Kanji 15",
    characters: [
      "民", "衆", "党", "派", "政",
      "治", "選", "挙", "票", "議",
      "会", "議", "員", "候", "補",
      "法", "憲", "権", "義", "務"
    ],
  },

  {
    lessonNumber: 16,
    title: "N1 Kanji 16",
    characters: [
      "情", "報", "伝", "達", "信",
      "頼", "応", "答", "返", "報",
      "告", "訴", "問", "答", "談",
      "議", "論", "批", "評", "判"
    ],
  },

  {
    lessonNumber: 17,
    title: "N1 Kanji 17",
    characters: [
      "感", "情", "喜", "怒", "悲",
      "恐", "憂", "悩", "恥", "憎",
      "愛", "恋", "慕", "尊", "敬",
      "誇", "驚", "疑", "惑", "迷"
    ],
  },

  {
    lessonNumber: 18,
    title: "N1 Kanji 18",
    characters: [
      "性", "格", "態", "度", "姿",
      "容", "貌", "形", "状", "様",
      "優", "劣", "厳", "寛", "穏",
      "純", "潔", "汚", "鮮", "麗"
    ],
  },

  {
    lessonNumber: 19,
    title: "N1 Kanji 19",
    characters: [
      "現", "象", "実", "際", "状",
      "況", "態", "勢", "変", "化",
      "増", "減", "拡", "縮", "進",
      "退", "成", "敗", "果", "結"
    ],
  },

  {
    lessonNumber: 20,
    title: "N1 Kanji 20",
    characters: [
      "思", "考", "想", "念", "意",
      "識", "知", "覚", "悟", "察",
      "推", "測", "予", "想", "判",
      "断", "決", "定", "企", "案"
    ],
  },

  {
    lessonNumber: 21,
    title: "N1 Kanji 21",
    characters: [
      "自", "由", "独", "立", "個",
      "別", "共", "同", "協", "力",
      "競", "争", "勝", "敗", "優",
      "劣", "比", "較", "均", "衡"
    ],
  },

  {
    lessonNumber: 22,
    title: "N1 Kanji 22",
    characters: [
      "農", "林", "漁", "牧", "耕",
      "穀", "米", "麦", "菜", "果",
      "花", "草", "樹", "森", "枝",
      "幹", "根", "葉", "種", "苗"
    ],
  },

  {
    lessonNumber: 23,
    title: "N1 Kanji 23",
    characters: [
      "芸", "術", "美", "術", "絵",
      "画", "彫", "刻", "陶", "芸",
      "演", "劇", "舞", "踊", "奏",
      "楽", "響", "音", "歌", "映"
    ],
  },

  {
    lessonNumber: 24,
    title: "N1 Kanji 24",
    characters: [
      "寺", "宮", "神", "仏", "宗",
      "教", "祭", "祈", "祝", "礼",
      "儀", "典", "墓", "葬", "霊",
      "魂", "尊", "敬", "慈", "恵"
    ],
  },

  {
    lessonNumber: 25,
    title: "N1 Kanji 25",
    characters: [
      "島", "岸", "浜", "崎", "谷",
      "峰", "岳", "丘", "坂", "崖",
      "洞", "穴", "泉", "滝", "湖",
      "河", "川", "沢", "池", "沼"
    ],
  },

  {
    lessonNumber: 26,
    title: "N1 Kanji 26",
    characters: [
      "誼", "諄", "諒", "諧", "謁",
      "貌", "貪", "賂", "賦", "踪",
      "辣", "迪", "遵", "酎", "醒",
      "采", "銑", "錘", "錮", "鞠"
    ],
  },

  {
    lessonNumber: 27,
    title: "N1 Kanji 27",
    characters: [
      "頌", "頓", "頰", "顎", "颯"
    ],
  },
];

const kanjiLessons = kanjiLessonDefinitions.map((definition) => {
  const kanji = n1Kanji.filter((item) =>
    definition.characters.includes(item.character)
  );

  return {
    level: "N1",
    lessonNumber: definition.lessonNumber,
    title: definition.title,
    kanji,
  };
});

module.exports = kanjiLessons;