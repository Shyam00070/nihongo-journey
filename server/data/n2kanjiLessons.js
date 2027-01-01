const n2Kanji = require("./n2kanji.json");

const kanjiLessonDefinitions = [
  {
    lessonNumber: 1,
    title: "N2 Kanji 1",
    characters: [
      "党", "協", "総", "区", "領",
      "県", "設", "改", "府", "査",
      "委", "軍", "団", "各", "島",
      "革", "村", "勢", "減", "再"
    ],
  },

  {
    lessonNumber: 2,
    title: "N2 Kanji 2",
    characters: [
      "税", "営", "比", "防", "補",
      "境", "導", "副", "算", "輸",
      "述", "線", "農", "州", "武",
      "象", "域", "額", "欧", "担"
    ],
  },

  {
    lessonNumber: 3,
    title: "N2 Kanji 3",
    characters: [
      "準", "賞", "辺", "造", "被",
      "技", "低", "復", "移", "個",
      "門", "課", "脳", "極", "含",
      "蔵", "量", "型", "況", "針"
    ],
  },

  {
    lessonNumber: 4,
    title: "N2 Kanji 4",
    characters: [
      "専", "谷", "史", "階", "管",
      "兵", "接", "細", "効", "丸",
      "湾", "録", "省", "旧", "橋",
      "岸", "周", "材", "戸", "央"
    ],
  },

  {
    lessonNumber: 5,
    title: "N2 Kanji 5",
    characters: [
      "券", "編", "捜", "竹", "超",
      "並", "療", "採", "森", "競",
      "介", "根", "販", "歴", "将",
      "幅", "般", "貿", "講", "林"
    ],
  },

  {
    lessonNumber: 6,
    title: "N2 Kanji 6",
    characters: [
      "装", "諸", "劇", "河", "航",
      "鉄", "児", "禁", "印", "逆",
      "換", "久", "短", "油", "暴",
      "輪", "占", "植", "清", "倍"
    ],
  },

  {
    lessonNumber: 7,
    title: "N2 Kanji 7",
    characters: [
      "均", "億", "圧", "芸", "署",
      "伸", "停", "爆", "陸", "玉",
      "波", "狙", "帯", "延", "羽",
      "固", "則", "乱", "普", "測"
    ],
  },

  {
    lessonNumber: 8,
    title: "N2 Kanji 8",
    characters: [
      "豊", "厚", "齢", "囲", "卒",
      "略", "承", "順", "岩", "練",
      "軽", "了", "庁", "城", "患",
      "層", "版", "令", "角", "絡"
    ],
  },

  {
    lessonNumber: 9,
    title: "N2 Kanji 9",
    characters: [
      "損", "募", "裏", "仏", "績",
      "築", "貨", "混", "昇", "池",
      "血", "温", "季", "星", "永",
      "著", "誌", "庫", "刊", "像"
    ],
  },

  {
    lessonNumber: 10,
    title: "N2 Kanji 10",
    characters: [
      "香", "坂", "底", "布", "寺",
      "宇", "巨", "震", "希", "触",
      "依", "籍", "汚", "枚", "複",
      "郵", "仲", "栄", "札", "板"
    ],
  },

  {
    lessonNumber: 11,
    title: "N2 Kanji 11",
    characters: [
      "骨", "傾", "届", "巻", "燃",
      "跡", "包", "駐", "弱", "紹",
      "雇", "替", "預", "焼", "簡",
      "章", "臓", "律", "贈", "照"
    ],
  },

  {
    lessonNumber: 12,
    title: "N2 Kanji 12",
    characters: [
      "薄", "群", "秒", "奥", "詰",
      "双", "孝", "刺", "純", "翌",
      "快", "片", "敬", "悩", "泉",
      "皮", "漁", "荒", "貯", "硬"
    ],
  },

  {
    lessonNumber: 13,
    title: "N2 Kanji 13",
    characters: [
      "埋", "柱", "祭", "袋", "筆",
      "訓", "浴", "童", "宝", "封",
      "胸", "砂", "塩", "賢", "腕",
      "兆", "床", "毛", "緑", "尊"
    ],
  },

  {
    lessonNumber: 14,
    title: "N2 Kanji 14",
    characters: [
      "祝", "柔", "殿", "濃", "液",
      "衣", "肩", "零", "幼", "荷",
      "泊", "黄", "寿", "甘", "臣",
      "浅", "掃", "雲", "掘", "捨"
    ],
  },

  {
    lessonNumber: 15,
    title: "N2 Kanji 15",
    characters: [
      "軟", "沈", "凍", "乳", "恋",
      "紅", "郊", "腰", "炭", "踊",
      "冊", "勇", "械", "菜", "珍",
      "卵", "湖", "喫", "干", "虫"
    ],
  },

  {
    lessonNumber: 16,
    title: "N2 Kanji 16",
    characters: [
      "刷", "湯", "溶", "鉱", "涙",
      "匹", "孫", "鋭", "枝", "塗",
      "軒", "毒", "叫", "拝", "氷",
      "乾", "棒", "祈", "拾", "粉"
    ],
  },

  {
    lessonNumber: 17,
    title: "N2 Kanji 17",
    characters: [
      "糸", "綿", "汗", "銅", "湿",
      "瓶", "咲", "召", "缶", "隻",
      "脂", "蒸", "肌", "耕", "鈍",
      "泥", "隅", "灯", "辛", "磨"
    ],
  },

  {
    lessonNumber: 18,
    title: "N2 Kanji 18",
    characters: [
      "麦", "姓", "筒", "鼻", "粒",
      "詞", "胃", "畳", "机", "膚",
      "濯", "塔", "沸", "灰", "菓",
      "帽", "枯", "釜", "涼", "舟"
    ],
  },

  {
    lessonNumber: 19,
    title: "N2 Kanji 19",
    characters: [
      "貝", "符", "憎", "皿", "肯",
      "燥", "畜", "瓦", "挟", "曇",
      "滴", "爪", "枕", "丼", "斬",
      "餅", "芯", "伺", "匂", "麓"
    ],
  },

  {
    lessonNumber: 20,
    title: "N2 Kanji 20",
    characters: [
      "稽", "蹴", "蓋", "拭", "煎",
      "嗅", "塞", "宛", "巾", "捻",
      "桁", "潰", "箋", "羨", "肘",
      "遜", "遡", "隙"
    ],
  },
];

const kanjiLessons = kanjiLessonDefinitions.map((definition) => {
  const kanji = n2Kanji.filter((item) =>
    definition.characters.includes(item.character)
  );

  return {
    level: "N2",
    lessonNumber: definition.lessonNumber,
    title: definition.title,
    kanji,
  };
});

module.exports = kanjiLessons;