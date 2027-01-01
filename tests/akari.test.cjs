const {test} = require("node:test");
const assert = require("node:assert/strict");
const {mergeLesson, normalize, publish, bankWords} = require("../akari.js");

const existing = {id: "one", title: "First", items: []};
const other = {id: "two", title: "Second", items: []};

test("merges independent lessons and rejects stale edits or deletes", () => {
  const remote = {version: 1, lessons: [existing, other]};
  assert.deepEqual(mergeLesson(remote, existing, {...existing, title: "Updated"}).lessons.map(l => l.title), ["Updated", "Second"]);
  assert.deepEqual(mergeLesson(remote, existing, null).lessons, [other]);
  assert.deepEqual(mergeLesson(remote, null, {id: "three", title: "New"}).lessons.map(l => l.id), ["one", "two", "three"]);
  assert.throws(() => mergeLesson(remote, {...existing, title: "Old"}, null), /changed/);
  assert.throws(() => mergeLesson(remote, null, existing), /changed/);
  assert.throws(() => mergeLesson({version: 2, lessons: []}, null, existing), /unsupported/);
});

test("answer matching ignores case and final punctuation but preserves accents", () => {
  assert.equal(normalize("  Dzień  DOBRY! "), normalize("dzień dobry"));
  assert.notEqual(normalize("dzień"), normalize("dzien"));
});

test("word banks split answers and distractors into individual tiles, preserving duplicates", () => {
  assert.deepEqual(bankWords({answer:"What is your name Anna?", choices:["are my", "is"]}),
    ["What", "is", "your", "name", "Anna?", "are", "my", "is"]);
  assert.deepEqual(bankWords({answer:"very very good"}), ["very", "very", "good"]);
});

test("publishes text and audio atomically, removing only unreferenced old audio", async () => {
  const oldAudio = "akari/audio/00000000-0000-0000-0000-000000000001.mp3";
  const newAudio = "akari/audio/00000000-0000-0000-0000-000000000002.mp3";
  const original = {...existing, items: [{audio: oldAudio}]};
  const lesson = {...original, title: "Changed", items: [{audio: newAudio}]};
  const remote = {version: 1, lessons: [original, other]};
  const calls = [];
  const previous = global.fetch;
  global.fetch = async (url, options) => {
    const body = options.body && JSON.parse(options.body);
    calls.push({url, options, body});
    let data;
    if (url.endsWith("/git/ref/heads/main")) data = {object: {sha: "head"}};
    else if (url.endsWith("/git/commits/head")) data = {tree: {sha: "base-tree"}};
    else if (url.includes("/contents/")) data = {encoding: "base64", content: Buffer.from(JSON.stringify(remote)).toString("base64")};
    else if (url.endsWith("/git/blobs")) data = {sha: `blob-${calls.length}`};
    else if (url.endsWith("/git/trees")) data = {sha: "new-tree"};
    else if (url.endsWith("/git/commits")) data = {sha: "new-commit"};
    else if (url.endsWith("/git/refs/heads/main")) data = {object: {sha: "new-commit"}};
    else throw new Error(`Unexpected request: ${url}`);
    return new Response(JSON.stringify(data), {status: 200});
  };
  try {
    const result = await publish("example-token", original, lesson, [{path: newAudio, file: new Blob(["audio"])}]);
    assert.deepEqual(result.lessons, [lesson, other]);
    assert.ok(calls.every(call => call.options.headers.Authorization === "Bearer example-token"));
    const blobs = calls.filter(call => call.url.endsWith("/git/blobs"));
    assert.equal(Buffer.from(blobs[0].body.content, "base64").toString(), "audio");
    assert.deepEqual(JSON.parse(Buffer.from(blobs[1].body.content, "base64")), result);
    const tree = calls.find(call => call.url.endsWith("/git/trees")).body;
    assert.equal(tree.base_tree, "base-tree");
    assert.deepEqual(tree.tree.map(({path, sha}) => [path, sha]), [[newAudio, "blob-4"], ["akari/lessons.json", "blob-5"], [oldAudio, null]]);
    assert.deepEqual(calls.at(-1).body, {sha: "new-commit", force: false});
  } finally { global.fetch = previous; }
});

test("refuses a stale edit before creating blobs", async () => {
  const previous = global.fetch;
  const calls = [];
  global.fetch = async url => {
    calls.push(url);
    const data = url.endsWith("/git/ref/heads/main") ? {object: {sha: "head"}}
      : url.endsWith("/git/commits/head") ? {tree: {sha: "base"}}
        : {encoding: "base64", content: Buffer.from(JSON.stringify({version: 1, lessons: [{...existing, title: "Remote edit"}]})).toString("base64")};
    return new Response(JSON.stringify(data), {status: 200});
  };
  try {
    await assert.rejects(publish("example-token", existing, {...existing, title: "My edit"}, []), /changed/);
    assert.equal(calls.length, 3);
  } finally { global.fetch = previous; }
});
