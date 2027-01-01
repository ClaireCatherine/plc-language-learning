// Prints the course's target-language words and sentences as JSON for build-glossary.py.
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = file => readFileSync(new URL(file, root), "utf8");
const context = { window: {} };
for (const file of ["vocabulary.js", "grammar.js", "vocabulary-extra.js", "intermediate.js", "lesson-formats.js", "sentences.js"]) {
  vm.runInNewContext(read(file), context);
}
const courses = vm.runInNewContext(`(${read("index.html").match(/const courses = (\{[\s\S]*?\n\});\nconst \$ =/)[1]})`);
const { window } = context;
const output = {};
for (const [lang, column] of [["pl", 2], ["hu", 3], ["lt", 4]]) {
  const texts = window.PLC_VOCABULARY.map(row => row[column]);
  for (const lesson of [...courses[lang].lessons, ...window.PLC_GRAMMAR[lang].lessons]) {
    texts.push(...lesson.examples.map(([text]) => text));
    texts.push(...lesson.exercises.filter(([, , type]) => type !== "gender").map(([, answer]) => answer));
  }
  const guide = window.PLC_GRAMMAR[lang];
  texts.push(...guide.drills.filter(([, , , type]) => type !== "gender").map(([, , answer]) => answer));
  texts.push(...guide.verbs.map(verb => verb.infinitive));
  texts.push(...Object.values(window.PLC_SENTENCES).map(row => row[column - 1]));
  const genders = {};
  for (const row of window.PLC_VOCABULARY) {
    const code = window.PLC_NOUN_GENDERS[row[1]];
    if (code) genders[row[column].replace(/\s*\([^)]*\)/g, "").toLowerCase()] = code[lang === "pl" ? 0 : 1];
  }
  const extraNouns = {};
  for (const [word, code] of Object.entries(window.PLC_EXTRA_NOUNS[lang])) {
    const row = window.PLC_VOCABULARY.find(entry => entry[column].toLowerCase() === word);
    extraNouns[word] = row ? row[1] : "";
    genders[word.toLowerCase()] = code;
  }
  output[lang] = {
    texts,
    vocab: window.PLC_VOCABULARY.map(row => [row[1], row[column], genders[row[column].toLowerCase()] || ""]),
    extraNouns, genders
  };
}
console.log(JSON.stringify(output));
