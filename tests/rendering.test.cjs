const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const page = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
function loadFunction(start, end, context) {
  const first = page.indexOf(start), last = page.indexOf(end, first);
  assert.ok(first !== -1 && last !== -1);
  vm.runInNewContext(page.slice(first, last), context);
}

test("the roadmap is reused until progress or language changes", () => {
  let renders = 0;
  const elements = { "global-language": {}, "storage-notice": {} };
  const context = {
    language: "pl", roadmapLanguage: null, roadmapDirty: true, storageAvailable: true,
    $: id => elements[id], renderGarden() {}, renderRoadmap() { renders++; }
  };
  loadFunction("function renderHome()", "function setLanguage(", context);
  context.renderHome();
  context.renderHome();
  assert.equal(renders, 1);
  context.roadmapDirty = true;
  context.renderHome();
  assert.equal(renders, 2);
  context.language = "hu";
  context.renderHome();
  assert.equal(renders, 3);
  assert.equal(elements["global-language"].value, "hu");
});

test("the hub renders the word list and grammar guide only when needed", () => {
  let words = 0, grammar = 0, cleared = 0;
  const elements = {};
  const $ = id => elements[id] ||= {
    value: "all", classList: { add() {}, remove() {} },
    replaceChildren() { cleared++; }
  };
  const context = {
    $, language: "pl", hubTab: "practice",
    courses: { pl: { flag: "🇵🇱", name: "Polish" } },
    window: { PLC_VOCABULARY: [["Food"]], PLC_GRAMMAR: { pl: { drills: [] } }, scrollTo() {} },
    document: { querySelectorAll: () => [] },
    lessonsFor: () => [], setActiveTool() {}, escapeHTML: value => value,
    renderVocabularyList() { words++; }, renderGrammarGuide() { grammar++; }
  };
  loadFunction("function renderHub()", "let hubTab =", context);
  context.renderHub();
  assert.equal(words, 0);
  assert.equal(grammar, 0);
  context.hubTab = "words";
  context.renderHub();
  assert.equal(words, 1);
  assert.equal(grammar, 0);
  context.hubTab = "grammar";
  context.renderHub();
  assert.equal(words, 1);
  assert.equal(grammar, 1);
  assert.equal(cleared, 2);
});

test("returning home resets the unit jump so the same unit can be selected again", () => {
  const elements = {};
  const $ = id => elements[id] ||= { value: "3", classList: { add() {}, remove() {} }, replaceChildren() {} };
  const context = { $, stopAudio() {}, closeWord() {}, setActiveTool() {}, renderHome() {}, window: { scrollTo() {} } };
  loadFunction("function showHome()", '$("global-language").onchange', context);
  context.showHome();
  assert.equal($("unit-jump").value, "");
});

test("grammar lesson tips show their own rule and examples rather than unrelated dictionary forms", () => {
  const context = {
    lessonEntries() { throw new Error("grammar lessons should not add dictionary tips"); },
    lessonSentence: () => null, grammarTip: entries => entries.map(entry => entry.lemma).join(""),
    escapeHTML: value => value
  };
  loadFunction("function tipHTML(", "function renderTip(", context);
  const html = context.tipHTML({kind:"grammar", subtitle:"Dative", intro:"Use the dative for a recipient.",
    examples:[["pomagam mamie", "I help my mother"]]}, "pl", {});
  assert.match(html, /Dative/);
  assert.match(html, /Use the dative for a recipient/);
  assert.match(html, /pomagam mamie/);
});
