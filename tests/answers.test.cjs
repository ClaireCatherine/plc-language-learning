const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const page = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const start = page.indexOf("function normalize(text)");
const end = page.indexOf("function renderHome()", start);
assert.ok(start !== -1 && end !== -1, "answer matcher must be present in the app");
const context = { language: "pl" };
vm.runInNewContext(page.slice(start, end), context);

test("notes and slash-separated meanings are optional", () => {
  assert.equal(context.answerMatches("hi", "Hi / bye (informal)"), true);
  assert.equal(context.answerMatches("hello", "hello (informal)"), true);
  assert.equal(context.answerMatches("hello", "Hi (informal)"), true);
  assert.equal(context.answerMatches("neutral", "neuter"), true);
  assert.equal(context.answerMatches("goodbye", "hello (informal)"), false);
  assert.equal(context.answerMatches("at school", "at / in school"), true);
  assert.equal(context.answerMatches("in school", "at / in school"), true);
  assert.equal(context.answerMatches("at", "at / in school"), false);
  assert.equal(context.answerMatches("he speaks", "he / she speaks"), true);
  assert.equal(context.answerMatches("he", "he / she speaks"), false);
});

test("accepts the correct optional subject without accepting another person", () => {
  assert.equal(context.answerMatches("My mówimy", "mówimy", "we speak"), true);
  assert.equal(context.answerMatches("oni mówimy", "mówimy", "we speak"), false);
  assert.equal(context.answerMatches("mowimy", "mówimy", "we speak"), false);
  context.language = "hu";
  assert.equal(context.answerMatches("mi beszélünk", "beszélünk", "we speak"), true);
  context.language = "lt";
  assert.equal(context.answerMatches("mes kalbame", "kalbame", "we speak"), true);
  assert.equal(context.answerMatches("ji kalba", "kalba", "he speaks"), false);
  assert.equal(context.answerMatches("ji kalba", "kalba", "he / she speaks"), true);
});
