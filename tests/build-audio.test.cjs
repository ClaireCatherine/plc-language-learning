const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const vm = require("node:vm");

test("builds sprites and an aligned index, without replacing them on synthesis failure", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "plc-build-test-"));
  try {
    fs.mkdirSync(path.join(dir, "scripts"));
    fs.mkdirSync(path.join(dir, "audio"));
    for (const file of ["build-audio.mjs", "azure-speech.mjs"]) {
      fs.copyFileSync(path.join(__dirname, "..", "scripts", file), path.join(dir, "scripts", file));
    }
    const write = (file, contents) => fs.writeFileSync(path.join(dir, file), contents);
    write("index.html", 'const courses = {\npl:{lessons:[]},hu:{lessons:[]},lt:{lessons:[]}\n};\nconst $ =');
    write("vocabulary.js", 'window.PLC_VOCABULARY = [["Food","water","woda","víz","vanduo"]];');
    write("vocabulary-extra.js", 'window.PLC_EXTRA_NOUNS = {pl:{},hu:{},lt:{}}; window.PLC_NOUN_FORMS = {pl:{},hu:{},lt:{}};');
    write("grammar.js", 'const guide = {gender:{examples:[]},cases:[],verbs:[],drills:[],lessons:[]}; window.PLC_GRAMMAR = {pl:guide,hu:guide,lt:guide};');
    write("preload.mjs", `
globalThis.fetch = async () => {
  if (process.env.FAIL_SPEECH) return new Response("", {status: 401});
  const wav = Buffer.alloc(4844);
  wav.write("RIFF", 0); wav.writeUInt32LE(4836, 4); wav.write("WAVEfmt ", 8);
  wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(24000, 24); wav.writeUInt32LE(48000, 28);
  wav.writeUInt16LE(2, 32); wav.writeUInt16LE(16, 34);
  wav.write("data", 36); wav.writeUInt32LE(4800, 40);
  return new Response(wav);
};`);
    write("lame", `#!/usr/bin/env node
if (process.argv[2] !== "--version") require("node:fs").copyFileSync(process.argv.at(-2), process.argv.at(-1));
`);
    fs.chmodSync(path.join(dir, "lame"), 0o755);
    const run = extra => spawnSync(process.execPath, ["--import", path.join(dir, "preload.mjs"), path.join(dir, "scripts/build-audio.mjs")], {
      encoding: "utf8",
      env: { ...process.env, PATH: `${dir}${path.delimiter}${process.env.PATH}`, AZURE_SPEECH_KEY: "test-key", AZURE_SPEECH_REGION: "westeurope", ...extra }
    });
    const result = run({});
    assert.equal(result.status, 0, result.stderr);
    const context = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(dir, "audio-index.js"), "utf8"), context);
    assert.deepEqual(Array.from(context.window.PLC_AUDIO_INDEX.pl.woda), [0, 0.2]);
    for (const language of ["pl", "hu", "lt"]) assert.ok(fs.statSync(path.join(dir, "audio", `${language}.mp3`)).size > 0);

    const before = fs.readFileSync(path.join(dir, "audio-index.js"));
    const failed = run({ FAIL_SPEECH: "1" });
    assert.notEqual(failed.status, 0);
    assert.match(failed.stderr, /HTTP 401/);
    assert.deepEqual(fs.readFileSync(path.join(dir, "audio-index.js")), before);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
