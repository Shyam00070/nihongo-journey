
const n1 = require("./n1.json");

const lessonDefinitions = [
  {
    lessonNumber: 1,
    title: "People & Relationships",
    keywords: [
      "person", "people", "human", "friend", "family", "relationship",
      "husband", "wife", "parent", "child", "relative", "cousin",
      "neighbor", "acquaintance", "colleague", "individual", "citizen",
      "adult", "elderly", "youth", "generation", "couple", "marriage",
      "birth", "death", "personality", "character", "humanity"
    ],
  },
  {
    lessonNumber: 2,
    title: "Feelings & Emotions",
    keywords: [
      "feeling", "emotion", "happy", "sad", "angry", "fear", "afraid",
      "anxiety", "worry", "love", "hate", "jealous", "envy", "proud",
      "ashamed", "embarrassed", "lonely", "nervous", "disappointed",
      "regret", "satisfaction", "pleasure", "sorrow", "grief",
      "sympathy", "affection", "passion", "resentment", "despair",
      "relief", "impatience", "confidence", "hope", "desire"
    ],
  },
  {
    lessonNumber: 3,
    title: "Personality & Human Behaviour",
    keywords: [
      "kind", "gentle", "polite", "rude", "honest", "dishonest",
      "brave", "courageous", "coward", "selfish", "generous",
      "stubborn", "careless", "serious", "cheerful", "friendly",
      "shy", "modest", "arrogant", "lazy", "diligent", "clever",
      "foolish", "wise", "sensible", "sincere", "impudent",
      "shameless", "behaviour", "behavior", "attitude", "habit",
      "manner", "conduct", "temper", "nature"
    ],
  },
  {
    lessonNumber: 4,
    title: "Home & Daily Life",
    keywords: [
      "house", "home", "room", "household", "furniture", "kitchen",
      "bathroom", "bedroom", "roof", "ceiling", "floor", "wall",
      "door", "window", "garden", "rent", "apartment", "residence",
      "living", "housework", "cleaning", "washing", "storage",
      "electricity", "water", "daily life", "domestic", "household goods"
    ],
  },
  {
    lessonNumber: 5,
    title: "Food & Cooking",
    keywords: [
      "food", "eat", "drink", "meal", "cooking", "cook", "rice",
      "bread", "meat", "fish", "vegetable", "fruit", "taste",
      "flavor", "flavour", "dish", "ingredient", "restaurant",
      "soup", "sugar", "salt", "oil", "sweet", "bitter", "sour",
      "spicy", "boil", "fry", "roast", "bake", "appetite",
      "hungry", "thirsty", "nutrition", "delicious", "noodles"
    ],
  },
  {
    lessonNumber: 6,
    title: "Shopping & Finance",
    keywords: [
      "buy", "sell", "shopping", "shop", "price", "money", "cost",
      "payment", "pay", "purchase", "cheap", "expensive", "cash",
      "bank", "market", "store", "discount", "bill", "fee",
      "income", "profit", "loss", "debt", "loan", "tax", "budget",
      "account", "coin", "currency", "salary", "wage", "financial",
      "investment", "business transaction", "sales"
    ],
  },
  {
    lessonNumber: 7,
    title: "Work & Occupations",
    keywords: [
      "work", "job", "occupation", "employee", "employer", "office",
      "company", "business", "career", "profession", "worker",
      "boss", "colleague", "staff", "personnel", "salary",
      "employment", "unemployment", "retire", "resign", "factory",
      "industry", "management", "responsibility", "workplace",
      "professional", "labor", "labour", "trade"
    ],
  },
  {
    lessonNumber: 8,
    title: "Education & Knowledge",
    keywords: [
      "school", "education", "study", "learn", "student", "teacher",
      "class", "lesson", "lecture", "exam", "test", "university",
      "college", "knowledge", "subject", "research", "academic",
      "training", "instruction", "textbook", "homework", "teach",
      "educate", "graduation", "degree", "scholarship", "intelligence",
      "learning", "experiment", "science"
    ],
  },
  {
    lessonNumber: 9,
    title: "Communication & Language",
    keywords: [
      "speak", "talk", "say", "tell", "language", "word", "meaning",
      "conversation", "question", "answer", "message", "letter",
      "write", "read", "explain", "communication", "pronunciation",
      "accent", "expression", "translate", "translation", "announce",
      "report", "reply", "respond", "discuss", "argue", "describe",
      "mention", "notify", "interview", "speech", "dialogue"
    ],
  },
  {
    lessonNumber: 10,
    title: "Travel & Transportation",
    keywords: [
      "travel", "trip", "train", "bus", "car", "transport",
      "station", "airport", "flight", "road", "drive", "ride",
      "vehicle", "journey", "destination", "ticket", "passenger",
      "railway", "airplane", "ship", "boat", "bicycle", "traffic",
      "departure", "arrival", "route", "luggage", "parking",
      "accident", "tour", "tourist", "commute", "transportation"
    ],
  },
  {
    lessonNumber: 11,
    title: "Places & Geography",
    keywords: [
      "place", "location", "direction", "north", "south", "east",
      "west", "street", "building", "city", "town", "country",
      "area", "region", "address", "village", "capital", "district",
      "boundary", "border", "position", "distance", "entrance",
      "exit", "center", "corner", "neighborhood", "continent",
      "latitude", "longitude", "canal", "waterway", "island"
    ],
  },
  {
    lessonNumber: 12,
    title: "Nature & Environment",
    keywords: [
      "nature", "environment", "weather", "rain", "snow", "wind",
      "sun", "cloud", "mountain", "river", "sea", "ocean", "tree",
      "flower", "animal", "plant", "earth", "pollution", "forest",
      "lake", "field", "soil", "stone", "rock", "grass", "insect",
      "bird", "wildlife", "earthquake", "storm", "flood", "climate",
      "temperature", "natural resource", "ecology", "environmental"
    ],
  },
  {
    lessonNumber: 13,
    title: "Health & Medicine",
    keywords: [
      "health", "body", "head", "eye", "ear", "mouth", "hand",
      "foot", "heart", "blood", "pain", "sick", "illness", "disease",
      "hospital", "doctor", "medicine", "medical", "treatment",
      "injury", "fever", "cough", "skin", "bone", "muscle",
      "stomach", "breath", "tired", "fatigue", "recovery",
      "surgery", "patient", "nurse", "physical", "mental health"
    ],
  },
  {
    lessonNumber: 14,
    title: "Time & Events",
    keywords: [
      "time", "day", "week", "month", "year", "morning", "afternoon",
      "evening", "night", "today", "tomorrow", "yesterday", "event",
      "schedule", "period", "season", "future", "past", "dawn",
      "midnight", "noon", "deadline", "date", "occasion", "festival",
      "ceremony", "anniversary", "temporary", "duration", "recently",
      "eventually", "meanwhile", "simultaneous", "suddenly"
    ],
  },
  {
    lessonNumber: 15,
    title: "Society & Politics",
    keywords: [
      "society", "social", "culture", "tradition", "custom",
      "government", "politics", "political", "community", "religion",
      "history", "war", "peace", "public", "citizen", "nation",
      "national", "organization", "association", "administration",
      "authority", "rights", "law", "regulation", "public service",
      "population", "democracy", "election", "policy"
    ],
  },
  {
    lessonNumber: 16,
    title: "Law, Crime & Safety",
    keywords: [
      "law", "legal", "illegal", "crime", "criminal", "police",
      "prison", "arrest", "court", "judge", "punishment", "justice",
      "safety", "danger", "dangerous", "emergency", "disaster",
      "rescue", "damage", "victim", "violence", "attack", "defend",
      "protect", "security", "permission", "prohibition", "fine",
      "offense", "offence", "violation", "evidence"
    ],
  },
  {
    lessonNumber: 17,
    title: "Technology & Science",
    keywords: [
      "computer", "technology", "machine", "system", "internet",
      "electric", "phone", "device", "engine", "data", "program",
      "digital", "science", "scientific", "experiment", "chemical",
      "physics", "biology", "energy", "electronic", "equipment",
      "instrument", "software", "file", "network", "technical",
      "automation", "gravity", "electricity", "radio", "antenna"
    ],
  },
  {
    lessonNumber: 18,
    title: "Arts, Music & Entertainment",
    keywords: [
      "music", "song", "movie", "film", "art", "painting", "book",
      "literature", "theatre", "television", "entertainment",
      "performance", "actor", "actress", "artist", "novel",
      "magazine", "newspaper", "broadcast", "radio", "photograph",
      "picture", "design", "fashion", "dance", "concert", "stage",
      "audience", "game", "sport", "sports", "orchestra", "organ"
    ],
  },
  {
    lessonNumber: 19,
    title: "Appearance & Physical Description",
    keywords: [
      "beautiful", "ugly", "large", "small", "long", "short", "high",
      "low", "wide", "narrow", "appearance", "shape", "color",
      "colour", "size", "similar", "different", "thick", "thin",
      "deep", "shallow", "pale", "bright", "dark", "rough", "smooth",
      "hard", "soft", "clear", "vague", "plain", "visible",
      "invisible", "dim", "gloomy", "lively", "vivid"
    ],
  },
  {
    lessonNumber: 20,
    title: "Materials & Objects",
    keywords: [
      "material", "metal", "wood", "plastic", "glass", "paper",
      "fabric", "cloth", "iron", "steel", "gold", "silver",
      "product", "goods", "tool", "container", "package", "object",
      "item", "piece", "part", "surface", "weight", "volume",
      "structure", "equipment", "liquid", "fluid", "wool", "ink",
      "apron", "chimney", "overcoat", "receipt", "antenna"
    ],
  },
  {
    lessonNumber: 21,
    title: "Thoughts, Opinions & Ideas",
    keywords: [
      "idea", "thought", "opinion", "believe", "think", "reason",
      "meaning", "knowledge", "understand", "decision", "purpose",
      "possibility", "problem", "solution", "memory", "imagination",
      "plan", "consider", "judge", "judgment", "conclusion",
      "suggestion", "proposal", "theory", "principle", "concept",
      "assumption", "expect", "doubt", "recognize", "realize",
      "impression", "interpretation", "philosophy"
    ],
  },
  {
    lessonNumber: 22,
    title: "Actions & Movement",
    keywords: [
      "move", "movement", "run", "walk", "stand", "sit", "open",
      "close", "put", "take", "give", "receive", "carry", "hold",
      "throw", "pull", "push", "lift", "raise", "lower", "drop",
      "fall", "rise", "turn", "bend", "shake", "touch", "hit",
      "strike", "catch", "escape", "chase", "follow", "approach",
      "enter", "leave", "pass", "cross", "flow", "wander", "float"
    ],
  },
  {
    lessonNumber: 23,
    title: "Work Processes & Changes",
    keywords: [
      "cause", "result", "effect", "change", "condition", "situation",
      "state", "quality", "value", "method", "difference",
      "importance", "apply", "adapt", "fit", "suitable", "fulfill",
      "achieve", "complete", "continue", "remain", "increase",
      "decrease", "reduce", "improve", "develop", "establish",
      "maintain", "manage", "control", "prevent", "avoid",
      "allow", "permit", "require", "depend", "succeed", "fail",
      "transfer", "expand", "revise", "release", "compensate"
    ],
  },
  {
    lessonNumber: 24,
    title: "Abstract Concepts & General Vocabulary",
    keywords: [
      "abstract", "concept", "factor", "aspect", "element", "feature",
      "type", "kind", "sort", "form", "case", "example", "matter",
      "subject", "whole", "total", "particular", "general",
      "specific", "individual", "basic", "fundamental", "actual",
      "real", "existence", "role", "standard", "level", "degree",
      "extent", "range", "limit", "lack", "shortage", "excess",
      "average", "normal", "usual", "equal", "fixed", "definite"
    ],
  },
  {
    lessonNumber: 25,
    title: "Everyday Expressions & Manners",
    keywords: [
      "good bye", "see you", "please", "excuse me", "thank you",
      "sorry", "my sympathies", "condolences", "wait a moment",
      "let me see", "etiquette", "respect", "honour", "honor",
      "greeting", "reception", "apology", "thanks", "welcome",
      "manner", "bow", "good morning", "good evening", "good night",
      "congratulations", "farewell", "regards"
    ],
  },
  {
    lessonNumber: 26,
    title: "Actions, States & Descriptions",
    keywords: [
      "to become", "to make", "to cause", "to change", "to move",
      "to float", "to dilute", "to deny", "to negate", "to contradict",
      "to forecast", "to predict", "to envy", "to compensate",
      "to teach", "to be taught", "to scratch", "to smell",
      "to starve", "to release", "to remodel", "to revise",
      "to expand", "to send back", "to be convinced",
      "to act violently", "to struggle", "to show respect",
      "to transfer", "to approach", "to maintain", "to establish",
      "to improve", "to develop", "to remain", "to continue"
    ],
  },
  {
    lessonNumber: 27,
    title: "N1 Review & Miscellaneous",
    keywords: [],
  },
];

const usedIds = new Set();

const lessons = lessonDefinitions.map((definition) => {
  const vocabulary = [];

  // The final lesson receives all words not matched by previous lessons.
  if (definition.lessonNumber === 27) {
    for (const item of n1) {
      if (!usedIds.has(item.id)) {
        vocabulary.push(item);
        usedIds.add(item.id);
      }
    }
  } else {
    for (const item of n1) {
      if (usedIds.has(item.id)) continue;

      // Check both meanings and dictionary sense glosses.
      const meaningText = [
        ...(item.meanings || []),
        ...(item.senses || []).flatMap((sense) => sense.glosses || []),
      ]
        .join(" ")
        .toLowerCase();

      const matched = definition.keywords.some((keyword) =>
        meaningText.includes(keyword.toLowerCase())
      );

      if (matched) {
        vocabulary.push(item);
        usedIds.add(item.id);
      }
    }
  }

  return {
    level: "N1",
    lessonNumber: definition.lessonNumber,
    title: definition.title,
    vocabulary,
  };
});

// Display classification summary.
console.log("N1 Vocabulary Classification Complete!");
console.log("Total source words:", n1.length);

const categorizedCount = lessons.reduce(
  (total, lesson) => total + lesson.vocabulary.length,
  0
);

console.log("Total categorized words:", categorizedCount);
console.log("Unassigned words:", n1.length - categorizedCount);

lessons.forEach((lesson) => {
  console.log(
    `Lesson ${lesson.lessonNumber}: ${lesson.title} - ${lesson.vocabulary.length} words`
  );
});

module.exports = lessons;
