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
    fs.copyFileSync(path.join(__dirname, "..", "scripts", "build-audio.mjs"), path.join(dir, "scripts", "build-audio.mjs"));
    const write = (file, contents) => fs.writeFileSync(path.join(dir, file), contents);
    write("index.html", 'const courses = {\npl:{lessons:[]},hu:{lessons:[]},lt:{lessons:[]}\n};\nconst $ =');
    write("vocabulary.js", 'window.PLC_VOCABULARY = [["Food","water","woda","víz","vanduo"]];');
    write("vocabulary-extra.js", 'window.PLC_EXTRA_NOUNS = {pl:{},hu:{},lt:{}}; window.PLC_NOUN_FORMS = {pl:{},hu:{},lt:{}};');
    write("grammar.js", 'const guide = {gender:{examples:[]},cases:[],verbs:[],drills:[],lessons:[]}; window.PLC_GRAMMAR = {pl:guide,hu:guide,lt:guide};');
    write("intermediate.js", 'window.PLC_VOCABULARY.push(["More","test","proba","proba","proba"]);');
    write("lesson-formats.js", 'function sentenceWorkshop() { return {examples:[["sample sentence","meaning"]],questions:[{audioText:"sample form"}]}; }');
    write("python", `#!/usr/bin/env node
const fs = require("node:fs");
if (process.env.FAIL_SPEECH) { console.error("synthesis failed"); process.exit(1); }
const output = process.argv.at(-1);
JSON.parse(fs.readFileSync(0, "utf8")).forEach((_, index) => {
  const wav = Buffer.alloc(4454);
  wav.write("RIFF", 0); wav.writeUInt32LE(4446, 4); wav.write("WAVEfmt ", 8);
  wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(22050, 24); wav.writeUInt32LE(44100, 28);
  wav.writeUInt16LE(2, 32); wav.writeUInt16LE(16, 34);
  wav.write("data", 36); wav.writeUInt32LE(4410, 40);
  fs.writeFileSync(output + "/" + index + ".wav", wav);
});
`);
    write("lame", `#!/usr/bin/env node
if (process.argv[2] !== "--version") require("node:fs").copyFileSync(process.argv.at(-2), process.argv.at(-1));
`);
    for (const tool of ["python", "lame"]) fs.chmodSync(path.join(dir, tool), 0o755);
    const run = extra => spawnSync(process.execPath, [path.join(dir, "scripts/build-audio.mjs")], {
      encoding: "utf8",
      env: { ...process.env, PATH: `${dir}${path.delimiter}${process.env.PATH}`, PIPER_PYTHON: path.join(dir, "python"), PIPER_VOICES: dir, REGINUTE_DIR: dir, ...extra }
    });
    const result = run({});
    assert.equal(result.status, 0, result.stderr);
    const context = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(dir, "audio-index.js"), "utf8"), context);
    assert.deepEqual(Array.from(context.window.PLC_AUDIO_INDEX.pl.woda), [0, 0.2]);
    assert.ok(context.window.PLC_AUDIO_INDEX.pl["sample sentence"]);
    assert.ok(context.window.PLC_AUDIO_INDEX.pl["sample form"]);
    assert.ok(context.window.PLC_AUDIO_INDEX.pl.proba);
    assert.match(context.window.PLC_AUDIO_VERSION, /^[0-9a-f]{8}$/);
    for (const language of ["pl", "hu", "lt"]) assert.ok(fs.statSync(path.join(dir, "audio", `${language}.mp3`)).size > 0);

    const before = fs.readFileSync(path.join(dir, "audio-index.js"));
    const failed = run({ FAIL_SPEECH: "1" });
    assert.notEqual(failed.status, 0);
    assert.match(failed.stderr, /synthesis failed/);
    assert.deepEqual(fs.readFileSync(path.join(dir, "audio-index.js")), before);
    write("intermediate.js", 'window.PLC_VOCABULARY.push(["More","test","new pl","víz","new lt"]);');
    const extra = spawnSync(process.execPath, [path.join(dir, "scripts/build-audio.mjs"), "--missing-only"], {
      encoding: "utf8",
      env: { ...process.env, PATH: `${dir}${path.delimiter}${process.env.PATH}`, PIPER_PYTHON: path.join(dir, "python"), PIPER_VOICES: dir, REGINUTE_DIR: dir }
    });
    assert.equal(extra.status, 0, extra.stderr);
    vm.runInNewContext(fs.readFileSync(path.join(dir, "audio-extra-index.js"), "utf8"), context);
    assert.ok(context.window.PLC_EXTRA_AUDIO_INDEX.pl["new pl"]);
    assert.equal(context.window.PLC_EXTRA_AUDIO_INDEX.pl.woda, undefined);
    assert.equal(Object.keys(context.window.PLC_EXTRA_AUDIO_INDEX.hu).length, 0);
    assert.equal(fs.statSync(path.join(dir, "audio", "hu-extra.mp3")).size, 0);
    assert.deepEqual(fs.readFileSync(path.join(dir, "audio-index.js")), before);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
