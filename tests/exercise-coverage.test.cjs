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
for (const file of ["vocabulary.js", "vocabulary-extra.js", "grammar.js", "intermediate.js", "audio-index.js", "audio-extra-index.js", "lesson-formats.js"]) {
  vm.runInNewContext(fs.readFileSync(path.join(root, file), "utf8"), context);
}
const courseMatch = page.match(/const courses = (\{[\s\S]*?\n\});\nconst \$ =/);
assert.ok(courseMatch);
context.courses = vm.runInNewContext(`(${courseMatch[1]})`, context);
context.lessonsFor = language => [...context.courses[language].lessons, ...context.window.PLC_GRAMMAR[language].lessons];
vm.runInNewContext(fs.readFileSync(path.join(root, "home.js"), "utf8"), context);

for (const [language, column] of [["pl", 2], ["hu", 3], ["lt", 4]]) {
  test(`${language} vocabulary lessons include choices and typing throughout`, () => {
    context.language = language;
    for (const node of context.buildUnits(language).flatMap(unit => unit.nodes).filter(node => node.lesson.kind === "words")) {
      const questions = context.wordQuestions(node.lesson, language);
      for (const row of node.lesson.rows) {
        assert.ok(questions.some(question => question.prompt === row[1] && question.answer === row[column] && ["bank", "choice"].includes(question.type)), `missing bank: ${row[1]}`);
        assert.ok(questions.some(question => question.prompt === row[1] && question.answer === row[column] && question.type === "typing"), `missing typing: ${row[1]}`);
        assert.ok(audioExists(language, row[column]), `missing vocabulary audio: ${row[column]}`);
      }
      for (const question of questions.filter(question => question.type === "picture")) {
        assert.equal(question.options.length, 4);
        assert.equal(new Set(question.options.map(option => option[1])).size, 4);
        assert.equal(question.options.filter(option => option[0] === question.answer).length, 1);
      }
      for (const question of questions.filter(question => question.type === "form")) {
        assert.ok(question.explanation && audioExists(language, question.answer), `missing form explanation or audio: ${question.answer}`);
      }
      const related = context.relatedSentence(node.lesson, language);
      if (related && !node.lesson.rows.some(row => row[0] === "Drinks" && row[1] === "coffee")) {
        assert.ok(questions.some(question => question.type === "bank" && question.answer === related.target));
        assert.ok(questions.some(question => question.type === "typing" && question.answer === related.target));
        assert.ok(audioExists(language, related.target), `missing sentence audio: ${related.target}`);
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

  test(`${language} related vocabulary forms are introduced with an explanation`, () => {
    const node = context.buildUnits(language).flatMap(unit => unit.nodes)
      .find(node => node.lesson.kind === "words" && node.lesson.rows.some(row => row[1] === "coffee"));
    const expected = { pl: "kawę", hu: "kávét", lt: "kavą" }[language];
    const forms = context.wordFormQuestions(node.lesson, language);
    assert.ok(forms.some(question => question.answer === expected && question.explanation));
    assert.equal(new Set(forms.map(question => context.normalize(question.answer))).size, forms.length);
  });
}

function audioExists(language, text) {
  const key = context.normalize(text);
  return Boolean(context.window.PLC_AUDIO_INDEX[language][key] || context.window.PLC_EXTRA_AUDIO_INDEX[language][key]);
}
