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
for (const file of ["vocabulary.js", "vocabulary-extra.js", "grammar.js", "intermediate.js", "audio-index.js", "audio-extra-index.js", "lesson-formats.js", "sentences.js", "words.js"]) {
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

  test(`${language} lesson practice stays tied to its material`, () => {
    context.language = language;
    for (const node of nodes()) {
      const questions = node.lesson.kind === "words"
        ? context.wordQuestions(node.lesson, language, glossary)
        : context.grammarQuestions(node.key, node.lesson, language, glossary);
      const forms = questions.filter(question => question.tables);
      for (const question of forms) assert.ok(audioExists(language, question.answer), `missing form audio: ${question.answer}`);
      const sentence = context.lessonSentence(node.lesson, language);
      if (node.lesson.kind === "words") {
        assert.ok(sentence, `no sentence: ${node.key}`);
        assert.ok(questions.some(question => question.type === "typing" && question.answer === sentence.target), `no sentence: ${node.key}`);
        assert.ok(audioExists(language, sentence.target), `missing sentence audio: ${sentence.target}`);
        const lessonEntries = context.lessonWords(glossary, context.lessonTexts(node.lesson, language));
        assert.ok(forms.every(question => lessonEntries.some(entry => entry.key === question.tables)), `unrelated word form: ${node.key}`);
      } else {
        assert.equal(sentence, null);
        assert.ok(questions.every(question => node.lesson.exercises.some(([prompt, answer]) => question.type === "meaning"
          ? answer === question.prompt && prompt === question.answer : answer === question.answer)), `unrelated exercise: ${node.key}`);
      }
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
});

function audioExists(language, text) {
  const key = context.normalize(text);
  return Boolean(context.window.PLC_AUDIO_INDEX[language][key] || context.window.PLC_EXTRA_AUDIO_INDEX[language][key]);
}
