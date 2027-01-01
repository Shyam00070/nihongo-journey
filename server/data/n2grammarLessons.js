const n2Grammar = require("./n2grammar.json");

const grammarLessonDefinitions = [
  {
    lessonNumber: 1,
    title: "Time, Occasions & Sequence",
    grammarIds: [
      "ni-saishite",
      "sai-ni",
      "ni-atatte",
      "ni-sakidatte",
      "ni-watatte",
      "te-irai",
      "shidai",
      "ue-de",
      "ta-tokoro",
      "ta-tokoro-de",
      "ka-to-omottara-ka-to-omou-to",
      "ka-nai-ka-no-uchi-ni",
      "kiri",
    ],
  },
  {
    lessonNumber: 2,
    title: "Change, Results & Consequences",
    grammarIds: [
      "ni-tomonatte",
      "o-kikkake-ni",
      "ageku",
      "sue-ni",
      "bakari-da",
      "bakari-ni",
      "amari-ni",
      "tsutsu-aru",
      "nuku",
      "ppanashi",
    ],
  },
  {
    lessonNumber: 3,
    title: "Basis, Standards & Relationships",
    grammarIds: [
      "ni-motozuite",
      "ni-sotte",
      "ni-oujite",
      "kara-shite",
      "kara-suru-to-kara-sureba",
      "kara-miru-to-kara-mireba",
      "kara-iu-to-kara-itte",
      "no-moto-de-no-moto-ni",
      "o-moto-ni",
      "ni-kakawaru",
      "ni-tsuki",
    ],
  },
  {
    lessonNumber: 4,
    title: "Addition, Inclusion & Exclusion",
    grammarIds: [
      "ni-kuwaete",
      "ue-ni",
      "bakari-ka",
      "wa-mochiron-wa-motoyori",
      "ni-kagirazu",
      "o-hajime",
      "o-nozoite",
      "nuki-de-nuki-ni",
      "o-towazu",
      "ni-kagiri",
    ],
  },
  {
    lessonNumber: 5,
    title: "Contrast, Concession & Comparison",
    grammarIds: [
      "ni-hanshite",
      "mono-no",
      "koto-wa-ga",
      "wa-tomokaku",
      "wa-sateoki",
      "hanmen",
      "nagara-mo",
      "tsutsu-tsutsu-mo",
      "ni-shiro-ni-seyo",
      "ni-mo-kakawarazu",
      "ni-kakawarazu",
      "dokoro-ka",
      "to-itte-mo",
      "tatoe-te-mo",
      "dokoro-de-wa-nai",
    ],
  },
  {
    lessonNumber: 6,
    title: "Conditions, Limits & Requirements",
    grammarIds: [
      "mono-nara",
      "kurai-nara-gurai-nara",
      "nai-koto-ni-wa",
      "kagiri",
      "nai-kagiri",
      "te-kara-de-nai-to",
      "you-de-wa",
      "to-wa-kagiranai",
      "shidai-da-shidai-de",
      "ni-kagiru",
      "ni-kagitte",
      "ni-kakete-wa",
      "ni-sureba-ni-shitara",
      "you-ni-yotte-wa",
    ],
  },
  {
    lessonNumber: 7,
    title: "Reasons, Causes & Judgments",
    grammarIds: [
      "koto-dakara",
      "koto-kara",
      "ijou-wa",
      "kara-ni-wa",
      "kara-koso",
      "sei-ka",
      "dake-atte-dake-ni",
      "dake-no-koto-wa-aru",
      "osore-ga-aru",
      "te-koso",
    ],
  },
  {
    lessonNumber: 8,
    title: "Possibility, Ability & Impossibility",
    grammarIds: [
      "kanenai",
      "kaneru",
      "uru-enai",
      "gatai",
      "you-ga-nai",
      "kko-nai",
      "ni-soui-nai",
    ],
  },
  {
    lessonNumber: 9,
    title: "Obligation, Necessity & Avoidance",
    grammarIds: [
      "zaru-o-enai",
      "te-wa-irarenai",
      "hoka-nai",
      "zu-ni-sumu-naide-sumu",
      "koto-naku",
      "mai",
    ],
  },
  {
    lessonNumber: 10,
    title: "Emotion, Impression & Emphasis",
    grammarIds: [
      "zu-ni-wa-irarenai",
      "mono-ka",
      "mono-ga-aru",
      "koto-ka",
      "koto-ni-wa",
      "te-naranai",
      "o-komete",
      "ge",
      "mo-kamawazu",
    ],
  },
  {
    lessonNumber: 11,
    title: "Topics, Viewpoints & Means",
    grammarIds: [
      "o-megutte",
      "o-tsuujite-o-tooshite",
      "ni-oite-ni-okeru",
      "ni-mukete",
      "o-chuushin-ni",
      "o-to-shite",
      "jou",
      "ni-kotaete",
      "ni-suginai",
      "ni-hoka-naranai",
      "ni-koshita-koto-wa-nai",
    ],
  },
  {
    lessonNumber: 12,
    title: "Appearance, Quotation & Explanation",
    grammarIds: [
      "ka-no-you-da",
      "ka-to-iu-to",
      "to-iu-mono-da",
      "to-iu-mono-de-wa-nai",
      "to-ieba-to-iu-to",
    ],
  },
  {
    lessonNumber: 13,
    title: "Intention, Invitation & Examples",
    grammarIds: [
      "you-de-wa-nai-ka",
      "yara-yara",
    ],
  },
];

// Build lessons using the original grammar objects.
const grammarLessons = grammarLessonDefinitions.map((definition) => {
  const grammar = definition.grammarIds.map((id) => {
    const item = n2Grammar.find((item) => item.id === id);

    if (!item) {
      throw new Error(`N2 grammar ID not found: ${id}`);
    }

    return item;
  });

  return {
    level: "N2",
    lessonNumber: definition.lessonNumber,
    title: definition.title,
    grammar,
  };
});

// Validate that every grammar entry is assigned exactly once.
const assignedIds = grammarLessonDefinitions.flatMap(
  (lesson) => lesson.grammarIds
);

const duplicateIds = assignedIds.filter(
  (id, index) => assignedIds.indexOf(id) !== index
);

const missingIds = n2Grammar
  .filter((item) => !assignedIds.includes(item.id))
  .map((item) => item.id);

if (duplicateIds.length > 0) {
  throw new Error(
    `Duplicate N2 grammar IDs: ${[...new Set(duplicateIds)].join(", ")}`
  );
}

if (missingIds.length > 0) {
  throw new Error(
    `Unassigned N2 grammar IDs: ${missingIds.join(", ")}`
  );
}

console.log(`N2 grammar entries: ${n2Grammar.length}`);
console.log(`N2 lessons created: ${grammarLessons.length}`);
console.log("All grammar entries assigned successfully!");

module.exports = grammarLessons;