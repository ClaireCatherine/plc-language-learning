const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "..", "lesson-formats.js"), "utf8"), context);
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "..", "audio-index.js"), "utf8"), context);

for (const language of ["pl", "hu", "lt"]) {
  test(`${language} workshop progresses from pictures to sentence and word form`, () => {
    const lesson = context.sentenceWorkshop(language);
    assert.deepEqual(Array.from(lesson.questions, question => question.type), ["picture", "bank", "bank", "typing", "case"]);
    const picture = lesson.questions[0];
    assert.equal(picture.options.length, 4);
    assert.equal(new Set(picture.options.map(option => option[0])).size, 4);
    assert.equal(picture.options.filter(option => option[0] === picture.answer).length, 1);
    assert.equal(lesson.questions[2].answer, lesson.examples[0][0]);
    assert.equal(lesson.questions[3].answer, lesson.examples[0][0]);
    assert.ok(lesson.questions[4].explanation.includes(lesson.questions[4].answer));
    for (const text of [lesson.examples[0][0], ...lesson.questions.map(question => question.audioText).filter(Boolean)]) {
      const key = text.normalize("NFC").trim().toLocaleLowerCase().replace(/[.!?]+$/g, "").trim().replace(/\s+/g," ");
      assert.ok(context.window.PLC_AUDIO_INDEX[language][key], `missing audio for ${text}`);
    }
  });
}
