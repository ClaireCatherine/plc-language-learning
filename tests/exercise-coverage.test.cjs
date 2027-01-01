const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const page = fs.readFileSync(path.join(root, "index.html"), "utf8");
const context = {
  window: {}, language: "pl",
  localStorage: { getItem: () => null },
  normalize: text => text.normalize("NFC").trim().toLocaleLowerCase().replace(/[.!?]+$/g, "").trim().replace(/\s+/g, " ")
};
for (const file of ["vocabulary.js", "vocabulary-extra.js", "grammar.js", "intermediate.js", "audio-index.js", "audio-extra-index.js", "lesson-formats.js", "sentences.js", "words.js", "grammar-tips.js"]) {
  vm.runInNewContext(fs.readFileSync(path.join(root, file), "utf8"), context);
}
const courseMatch = page.match(/const courses = (\{[\s\S]*?\n\});\nconst \$ =/);
assert.ok(courseMatch);
context.courses = vm.runInNewContext(`(${courseMatch[1]})`, context);
context.lessonsFor = language => [...context.courses[language].lessons, ...context.window.PLC_GRAMMAR[language].lessons];
vm.runInNewContext(fs.readFileSync(path.join(root, "home.js"), "utf8"), context);

for (const [language, column] of [["pl", 2], ["hu", 3], ["lt", 4]]) {
  const glossary = JSON.parse(fs.readFileSync(path.join(root, "glossary", `${language}.json`), "utf8"));
  const nodes = () => context.buildUnits(language).flatMap(unit => unit.nodes);

  test(`${language} vocabulary lessons include pictures, choices and typing`, () => {
    context.language = language;
    for (const node of nodes().filter(node => node.lesson.kind === "words")) {
      const questions = context.wordQuestions(node.lesson, language, glossary);
      for (const row of node.lesson.rows) {
        assert.ok(questions.some(question => question.prompt === row[1] && question.answer === row[column] && ["bank", "choice"].includes(question.type)), `missing bank: ${row[1]}`);
        assert.ok(questions.some(question => question.prompt === row[1] && question.answer === row[column] && question.type === "typing"), `missing typing: ${row[1]}`);
        assert.ok(audioExists(language, row[column]), `missing vocabulary audio: ${row[column]}`);
      }
      for (const question of questions.filter(question => question.type === "picture")) {
        assert.equal(question.options.length, 4);
        assert.equal(new Set(question.options.map(option => option[1])).size, 4);
        assert.equal(question.options.filter(option => option[2] === question.answer).length, 1);
      }
      for (const question of questions.filter(question => question.type === "meaning")) {
        assert.ok(question.options.includes(question.answer) && question.options.length > 1, question.prompt);
      }
    }
  });

  test(`${language} every lesson practises a sentence and a word form with audio`, () => {
    context.language = language;
    for (const node of nodes()) {
      const questions = node.lesson.kind === "words"
        ? context.wordQuestions(node.lesson, language, glossary)
        : context.grammarQuestions(node.key, node.lesson, language, glossary);
      const forms = questions.filter(question => question.tables);
      assert.ok(forms.length, `no word form: ${node.key}`);
      for (const question of forms) assert.ok(audioExists(language, question.answer), `missing form audio: ${question.answer}`);
      const sentence = context.lessonSentence(node.lesson, language);
      assert.ok(questions.some(question => question.type === "typing" && question.answer === sentence.target), `no sentence: ${node.key}`);
      assert.ok(audioExists(language, sentence.target), `missing sentence audio: ${sentence.target}`);
    }
  });

  test(`${language} intermediate lessons include sentence, form and audio practice`, () => {
    const lessons = context.window.PLC_GRAMMAR[language].lessons.filter(lesson => lesson.subtitle.startsWith("Intermediate"));
    assert.ok(lessons.length >= 6);
    for (const lesson of lessons) {
      assert.ok(lesson.examples.length && lesson.exercises.length);
      for (const [text] of lesson.examples) assert.ok(audioExists(language, text), `missing audio: ${text}`);
      for (const [, answer, type] of lesson.exercises) {
        if (type !== "gender") assert.ok(audioExists(language, answer), `missing audio: ${answer}`);
      }
    }
    for (const title of ["Although and contrast", "Reporting what someone says", "Giving a reason"]) {
      const lesson = lessons.find(entry => entry.title === title);
      assert.ok(lesson && lesson.exercises.some(([, , type]) => type === "form"), `${title}: missing form practice`);
    }
  });

}

test("sentence grammar names the case that was used", () => {
  const glossary = JSON.parse(fs.readFileSync(path.join(root, "glossary", "pl.json"), "utf8"));
  assert.match(context.explainSentence(glossary, "Piję kawę.", "pl"), /kawę: accusative of “kawa”/);
  assert.doesNotMatch(context.explainSentence(glossary, "Mam brata.", "pl"), /brata: genitive/);
});

test("sentence translations are built word by word and tips use the same lesson", () => {
  const glossary = JSON.parse(fs.readFileSync(path.join(root, "glossary", "pl.json"), "utf8"));
  const node = context.buildUnits("pl").flatMap(unit => unit.nodes).find(item => item.key === "w:Useful phrases:1");
  const question = context.wordQuestions(node.lesson, "pl", glossary)
    .find(item => item.prompt === "Mam na imię Anna." && item.answer === "My name is Anna.");
  assert.equal(question.type, "bank");
  assert.deepEqual(Array.from(vm.runInNewContext('tokenize("My name is Anna.")', context)), ["My", "name", "is", "Anna"]);
  const entries = context.lessonWords(glossary, context.lessonTexts(node.lesson, "pl"));
  assert.deepEqual(Array.from(entries, entry => entry.lemma), ["imię", "mieć"]);
  context.escapeHTML = text => String(text);
  context.language = "pl";
  const tip = context.grammarTip(node.lesson, "pl", glossary);
  assert.match(tip, /<h3>Conjugation<\/h3>/);
  assert.match(tip, /mieć<\/span>[^]*?Type 3/);
  assert.match(tip, /z \(from\) → Genitive<em>In this lesson: z Anglii/);
  assert.match(tip, /set phrases\) → Accusative<em>In this lesson: na imię/);
  assert.doesNotMatch(tip, /z \(with\) → Instrumental<em>/);
});

test("grammar lesson sentence practice uses the lesson's own examples", () => {
  const lessons = context.lessonsFor("pl");
  for (const [title, target] of [
    ["Meet the accusative", "Mam kawę."],
    ["Talking about yesterday", "czytałem"],
    ["Calling someone by name", "Anno, jak się masz?"]
  ]) {
    const lesson = lessons.find(item => item.title === title);
    assert.equal(context.lessonSentence(lesson, "pl").target, target);
  }
});

function audioExists(language, text) {
  const key = context.normalize(text);
  return Boolean(context.window.PLC_AUDIO_INDEX[language][key] || context.window.PLC_EXTRA_AUDIO_INDEX[language][key]);
}
