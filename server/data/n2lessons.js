
const n2 = require("./n2vocab.json");

const lessonDefinitions = [
  {
    lessonNumber: 1,
    title: "People & Relationships",
    keywords: [
      "person", "people", "human", "friend", "family", "relationship",
      "husband", "wife", "child", "parent", "mother", "father",
      "brother", "sister", "couple", "member", "neighbor", "guest",
      "customer", "relative", "acquaintance", "colleague", "lover",
      "marriage", "birth", "death", "adult", "youth", "generation"
    ],
  },
  {
    lessonNumber: 2,
    title: "Feelings & Personality",
    keywords: [
      "feeling", "emotion", "happy", "sad", "angry", "afraid", "fear",
      "love", "hate", "worry", "anxiety", "personality", "character",
      "kind", "friendly", "serious", "calm", "excited", "jealous",
      "shy", "proud", "ashamed", "surprised", "amazed", "shocked",
      "disgusted", "lonely", "nervous", "impatient", "generous",
      "selfish", "rude", "polite", "gentle", "stubborn", "confidence",
      "admire", "long for", "yearn", "desire", "wish", "hope"
    ],
  },
  {
    lessonNumber: 3,
    title: "Home & Daily Life",
    keywords: [
      "home", "house", "room", "daily", "life", "living", "sleep",
      "wake", "bath", "clean", "wash", "household", "furniture",
      "clothes", "clothing", "kitchen", "door", "window", "floor",
      "ceiling", "roof", "garden", "yard", "rent", "neighbor",
      "apartment", "bed", "curtain", "electricity", "water supply",
      "storage", "vacant", "empty space", "housework"
    ],
  },
  {
    lessonNumber: 4,
    title: "School & Education",
    keywords: [
      "school", "education", "study", "learn", "student", "teacher",
      "class", "lesson", "lecture", "exam", "test", "university",
      "college", "knowledge", "subject", "research", "academic",
      "training", "instruction", "textbook", "homework", "scholar",
      "teach", "educate", "graduation", "degree", "experiment"
    ],
  },
  {
    lessonNumber: 5,
    title: "Work & Business",
    keywords: [
      "work", "job", "business", "company", "office", "employee",
      "employer", "salary", "boss", "career", "industry", "management",
      "professional", "employment", "colleague", "occupation", "factory",
      "production", "manufacture", "trade", "enterprise", "staff",
      "personnel", "resign", "retire", "appointment", "contract",
      "meeting", "project", "operation", "responsibility"
    ],
  },
  {
    lessonNumber: 6,
    title: "Food & Cooking",
    keywords: [
      "food", "eat", "drink", "meal", "cook", "cooking", "rice",
      "bread", "meat", "fish", "vegetable", "fruit", "restaurant",
      "taste", "dish", "kitchen", "ingredient", "flavor", "flavour",
      "soup", "oil", "fat", "sugar", "salt", "sweet", "sour",
      "bitter", "spicy", "fry", "roast", "grill", "boil", "bake",
      "appetite", "delicious", "nutrition", "hungry", "thirsty"
    ],
  },
  {
    lessonNumber: 7,
    title: "Shopping & Money",
    keywords: [
      "buy", "sell", "shopping", "shop", "price", "money", "cost",
      "pay", "purchase", "cheap", "expensive", "cash", "bank",
      "market", "store", "discount", "bill", "fee", "charge",
      "income", "profit", "loss", "debt", "loan", "tax", "budget",
      "account", "coin", "currency", "wage", "save money", "spend",
      "payment", "deposit", "withdraw"
    ],
  },
  {
    lessonNumber: 8,
    title: "Travel & Transportation",
    keywords: [
      "travel", "trip", "train", "bus", "car", "transport",
      "station", "airport", "flight", "road", "drive", "ride",
      "vehicle", "journey", "destination", "ticket", "passenger",
      "railway", "airplane", "ship", "boat", "bicycle", "traffic",
      "departure", "arrival", "route", "luggage", "baggage",
      "parking", "accident", "tour", "tourist", "commute"
    ],
  },
  {
    lessonNumber: 9,
    title: "Places & Directions",
    keywords: [
      "place", "location", "direction", "north", "south", "east",
      "west", "street", "building", "city", "town", "country",
      "area", "region", "address", "village", "capital", "district",
      "boundary", "border", "site", "position", "nearby", "distance",
      "entrance", "exit", "inside", "outside", "center", "corner",
      "neighborhood", "surrounding"
    ],
  },
  {
    lessonNumber: 10,
    title: "Nature & Environment",
    keywords: [
      "nature", "environment", "weather", "rain", "snow", "wind",
      "sun", "cloud", "mountain", "river", "sea", "ocean", "tree",
      "flower", "animal", "plant", "earth", "pollution", "forest",
      "lake", "field", "soil", "stone", "rock", "grass", "insect",
      "bird", "wildlife", "earthquake", "storm", "flood", "fire",
      "temperature", "climate", "natural resource", "energy"
    ],
  },
  {
    lessonNumber: 11,
    title: "Health & Body",
    keywords: [
      "health", "body", "head", "eye", "ear", "mouth", "hand",
      "foot", "heart", "blood", "pain", "sick", "illness", "disease",
      "hospital", "doctor", "medicine", "medical", "treatment",
      "injury", "fever", "cough", "skin", "bone", "muscle",
      "stomach", "breath", "sleep", "tired", "fatigue", "pregnant",
      "physical", "mental health", "recovery", "surgery"
    ],
  },
  {
    lessonNumber: 12,
    title: "Communication & Language",
    keywords: [
      "speak", "talk", "say", "tell", "language", "word", "meaning",
      "conversation", "question", "answer", "message", "letter",
      "write", "read", "explain", "communication", "information",
      "pronunciation", "accent", "intonation", "expression",
      "translate", "translation", "announce", "report", "reply",
      "respond", "discuss", "argue", "claim", "describe", "mention",
      "notify", "address (on an envelope)"
    ],
  },
  {
    lessonNumber: 13,
    title: "Actions & Movement",
    keywords: [
      "move", "movement", "run", "walk", "stand", "sit", "open",
      "close", "put", "take", "give", "receive", "carry", "hold",
      "throw", "pull", "push", "lift", "raise", "lower", "drop",
      "fall", "rise", "turn", "bend", "shake", "touch", "hit",
      "strike", "catch", "escape", "chase", "follow", "approach",
      "enter", "leave", "pass", "cross", "flow", "overflow"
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
      "ceremony", "anniversary", "temporary", "forever", "duration",
      "meanwhile", "recently", "eventually"
    ],
  },
  {
    lessonNumber: 15,
    title: "Society & Culture",
    keywords: [
      "society", "culture", "tradition", "custom", "government",
      "law", "politics", "community", "religion", "history", "war",
      "peace", "social", "public", "citizen", "nation", "national",
      "organization", "association", "ceremony", "festival",
      "customary", "rule", "regulation", "authority", "administration",
      "public service", "rights", "crime", "criminal", "prison"
    ],
  },
  {
    lessonNumber: 16,
    title: "Technology & Science",
    keywords: [
      "computer", "technology", "machine", "system", "internet",
      "electric", "phone", "device", "engine", "data", "program",
      "digital", "science", "scientific", "research", "experiment",
      "chemical", "physics", "biology", "energy", "electronic",
      "equipment", "instrument", "software", "file", "information",
      "compression", "network", "technical", "manufacture"
    ],
  },
  {
    lessonNumber: 17,
    title: "Thoughts, Opinions & Ideas",
    keywords: [
      "idea", "thought", "opinion", "believe", "think", "reason",
      "meaning", "knowledge", "understand", "decision", "purpose",
      "possibility", "problem", "solution", "memory", "imagination",
      "plan", "consider", "judge", "judgment", "conclusion",
      "suggestion", "proposal", "theory", "principle", "concept",
      "assumption", "expect", "doubt", "recognize", "realize"
    ],
  },
  {
    lessonNumber: 18,
    title: "Appearance & Description",
    keywords: [
      "beautiful", "ugly", "large", "small", "long", "short", "high",
      "low", "wide", "narrow", "appearance", "shape", "color",
      "colour", "size", "similar", "different", "description",
      "thick", "thin", "deep", "shallow", "pale", "bright", "dark",
      "rough", "smooth", "hard", "soft", "clear", "vague", "plain",
      "ordinary", "common", "visible", "invisible"
    ],
  },
  {
    lessonNumber: 19,
    title: "Actions, Change & Conditions",
    keywords: [
      "cause", "result", "effect", "change", "condition", "situation",
      "state", "quality", "value", "method", "difference",
      "importance", "apply", "adapt", "fit", "suitable", "fulfill",
      "achieve", "complete", "continue", "remain", "increase",
      "decrease", "reduce", "improve", "develop", "establish",
      "maintain", "manage", "control", "prevent", "avoid",
      "allow", "permit", "require", "depend", "succeed", "fail"
    ],
  },
  {
    lessonNumber: 20,
    title: "Arts, Media & Entertainment",
    keywords: [
      "music", "song", "movie", "film", "art", "painting", "book",
      "literature", "theatre", "television", "entertainment",
      "performance", "actor", "actress", "artist", "novel",
      "magazine", "newspaper", "broadcast", "radio", "photograph",
      "photo", "picture", "design", "fashion", "dance", "concert",
      "stage", "audience", "game", "sport", "sports"
    ],
  },
  {
    lessonNumber: 21,
    title: "Nature, Materials & Objects",
    keywords: [
      "material", "metal", "wood", "plastic", "glass", "paper",
      "fabric", "cloth", "iron", "steel", "gold", "silver",
      "product", "goods", "tool", "container", "package", "object",
      "item", "piece", "part", "surface", "inside", "outside",
      "weight", "volume", "shape", "structure", "equipment"
    ],
  },
  {
    lessonNumber: 22,
    title: "Law, Safety & Emergencies",
    keywords: [
      "safety", "danger", "dangerous", "emergency", "disaster",
      "rescue", "police", "crime", "criminal", "arrest", "prison",
      "accident", "damage", "injure", "victim", "violence",
      "attack", "defend", "protect", "security", "rule", "regulation",
      "permission", "prohibition", "fine", "court", "legal", "illegal"
    ],
  },
  {
    lessonNumber: 23,
    title: "Abstract Concepts & General Vocabulary",
    keywords: [
      "abstract", "concept", "factor", "aspect", "element", "feature",
      "type", "kind", "sort", "form", "case", "example", "matter",
      "subject", "object", "whole", "total", "particular", "general",
      "specific", "individual", "basic", "fundamental", "actual",
      "real", "existence", "nature", "role", "standard", "level",
      "degree", "extent", "range", "limit", "lack", "shortage",
      "excess", "average", "normal", "usual"
    ],
  },
  {
    lessonNumber: 24,
    title: "Everyday Expressions & Manners",
    keywords: [
      "good bye", "see you", "please", "excuse me", "thank you",
      "sorry", "my sympathies", "condolences", "wait a moment",
      "kept you waiting", "let me see", "well", "bow", "etiquette",
      "respect", "honour", "honor", "greeting", "reception",
      "receiving", "dealing with", "interview", "assistance",
      "aid", "help", "support", "encouragement", "response",
      "reply", "apology", "thanks", "welcome", "manner"
    ],
  },
  {
    lessonNumber: 25,
    title: "General Actions & States",
    keywords: [
      "to fan", "to flap", "to knit", "knitting", "to become",
      "to float", "to dilute", "to deny", "to negate", "to contradict",
      "to forecast", "to predict", "to envy", "to loiter", "wandering",
      "to compensate", "to teach", "to be taught", "to scratch",
      "to perspire", "to sniff", "to smell", "to starve", "to release",
      "to remodel", "to revise", "to alter", "to expand", "to send back",
      "to be convinced", "to be under impression", "to warm", "to dry",
      "to overflow", "to act violently", "to struggle", "to show respect",
      "to take care", "to look after", "to keep", "to receive",
      "to assist", "to reinforce", "to turn", "to move", "to transfer"
    ],
  },
  {
    lessonNumber: 26,
    title: "Objects, Materials & General Descriptions",
    keywords: [
      "antenna", "ink", "wool", "apron", "overcoat", "chimney",
      "organ", "orchestra", "well", "canal", "waterway", "hot spring",
      "spa", "liquid", "fluid", "circumference", "curve", "hedge",
      "fence", "shutter", "storm door", "sliding door", "receipt",
      "lost property", "property", "footprints", "trace", "outline",
      "summary", "equal", "fixed", "settled", "definite", "somewhat",
      "vividly", "lively", "dim", "gloomy", "brave", "valiant",
      "grateful", "thankful", "regrettable", "precious", "ordinary",
      "usual", "commonplace", "empty", "vacancy", "space", "room",
      "latitude", "gravity", "temperate zone", "mosquito"
    ],
  },
  {
    lessonNumber: 27,
    title: "N2 Review & Miscellaneous",
    keywords: [],
  },
];

const usedIds = new Set();

const lessons = lessonDefinitions.map((definition) => {
  const vocabulary = [];

  // The final lesson receives every word not matched above.
  if (definition.lessonNumber === 27) {
    for (const item of n2) {
      if (!usedIds.has(item.id)) {
        vocabulary.push(item);
        usedIds.add(item.id);
      }
    }
  } else {
    for (const item of n2) {
      if (usedIds.has(item.id)) continue;

      const meanings = (item.meanings || [])
        .join(" ")
        .toLowerCase();

      const matched = definition.keywords.some((keyword) =>
        meanings.includes(keyword.toLowerCase())
      );

      if (matched) {
        vocabulary.push(item);
        usedIds.add(item.id);
      }
    }
  }

  return {
    level: "N2",
    lessonNumber: definition.lessonNumber,
    title: definition.title,
    vocabulary,
  };
});

// Summary helps verify how many words went into each topic.
console.log("N2 Vocabulary Classification Complete!");
console.log("Total source words:", n2.length);
console.log(
  "Categorized words:",
  lessons.reduce((total, lesson) => total + lesson.vocabulary.length, 0)
);

lessons.forEach((lesson) => {
  console.log(
    `Lesson ${lesson.lessonNumber}: ${lesson.title} - ${lesson.vocabulary.length} words`
  );
});

module.exports = lessons;
