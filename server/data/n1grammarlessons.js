
const n1Grammar = require("./n1grammar.json");

// Number of grammar points in each lesson
const grammarPerLesson = 12;

const grammarLessons = [];

for (let i = 0; i < n1Grammar.length; i += grammarPerLesson) {
  const lessonNumber = Math.floor(i / grammarPerLesson) + 1;

  const grammar = n1Grammar.slice(
    i,
    i + grammarPerLesson
  );

  grammarLessons.push({
    level: "N1",
    lessonNumber,
    title: `N1 Grammar - Lesson ${lessonNumber}`,
    grammar,
  });
}

console.log(`Total N1 grammar lessons: ${grammarLessons.length}`);
console.log(
  `Total N1 grammar points: ${
    grammarLessons.reduce(
      (total, lesson) => total + lesson.grammar.length,
      0
    )
  }`
);

module.exports = grammarLessons;
