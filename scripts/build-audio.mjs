import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const page = fs.readFileSync(path.join(root, "index.html"), "utf8");
const courseMatch = page.match(/const courses = (\{[\s\S]*?\n\});\nconst \$ =/);
if (!courseMatch) throw new Error("Could not read course lessons from index.html");

const context = vm.createContext({ window: {} });
vm.runInNewContext(fs.readFileSync(path.join(root, "vocabulary.js"), "utf8"), context);
vm.runInNewContext(fs.readFileSync(path.join(root, "vocabulary-extra.js"), "utf8"), context);
vm.runInNewContext(fs.readFileSync(path.join(root, "grammar.js"), "utf8"), context);
vm.runInNewContext(fs.readFileSync(path.join(root, "intermediate.js"), "utf8"), context);
vm.runInNewContext(fs.readFileSync(path.join(root, "lesson-formats.js"), "utf8"), context);
const missingOnly = process.argv.includes("--missing-only");
if (missingOnly) vm.runInNewContext(fs.readFileSync(path.join(root, "audio-index.js"), "utf8"), context);
const courses = vm.runInNewContext(`(${courseMatch[1]})`);
const languages = ["pl", "hu", "lt"];
for (const file of ["sentences.js", "words.js", "home.js"]) {
  if (fs.existsSync(path.join(root, file))) vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context);
}
Object.assign(context, { courses, normalize, lessonsFor: lang => [...courses[lang].lessons, ...context.window.PLC_GRAMMAR[lang].lessons] });
const audioIndex = {};
const python = process.env.PIPER_PYTHON || "python3";
if (!process.env.PIPER_VOICES || !process.env.REGINUTE_DIR) {
  throw new Error("Set PIPER_VOICES and REGINUTE_DIR (see README).");
}
const audioVersion = createHash("sha256");

function normalize(text) {
  return text.normalize("NFC").trim().toLocaleLowerCase().replace(/[.!?]+$/g, "").replace(/\s+/g, " ");
}

function spoken(text) {
  return text.replace(/ → | \/ /g, ", ").trim();
}

function collect(language, texts) {
  const unique = new Map();
  const add = value => {
    if (typeof value !== "string" || !value.trim()) return;
    const text = spoken(value);
    const key = normalize(value);
    if (!unique.has(key)) unique.set(key, text);
  };
  const column = { pl: 2, hu: 3, lt: 4 }[language];

  for (const entry of context.window.PLC_VOCABULARY) {
    add(entry[column]);
    add(entry[column].replace(/\s*\([^)]*\)/g, "")); // noun-gender questions play the bare word
  }
  // Gender questions play the noun's dictionary form.
  for (const noun of Object.keys(context.window.PLC_EXTRA_NOUNS[language])) add(noun);
  for (const noun of Object.values(context.window.PLC_NOUN_FORMS[language])) add(noun);
  for (const lesson of courses[language].lessons) {
    for (const [example] of lesson.examples) add(example);
    for (const [, answer] of lesson.exercises) add(answer);
  }

  const guide = context.window.PLC_GRAMMAR[language];
  for (const [example] of guide.gender.examples) add(example);
  for (const row of guide.cases) add(language === "hu" ? row[3] : row[4]);
  for (const verb of guide.verbs) for (const [, form] of verb.rows) add(form);
  for (const [, , answer, type, audioText] of guide.drills) { if(type!=="gender")add(answer); add(audioText); }
  for (const lesson of guide.lessons) {
    for (const [example] of lesson.examples) add(example);
    for (const [, answer, type] of lesson.exercises) if(type!=="gender")add(answer);
  }
  for (const entry of Object.values(context.window.PLC_SENTENCES || {})) add(entry[column - 1]);
  // Word-form answers are chosen from the dictionary in the same way the lessons choose them.
  const glossaryFile = path.join(root, "glossary", `${language}.json`);
  if (context.buildUnits && fs.existsSync(glossaryFile)) {
    const glossary = JSON.parse(fs.readFileSync(glossaryFile, "utf8"));
    for (const { lesson } of context.buildUnits(language).flatMap(unit => unit.nodes)) {
      for (const question of context.formQuestions(context.lessonEntries(glossary, lesson, language), language)) add(question.audioText);
    }
  }

  for (const [key, text] of unique) if(!missingOnly||!context.window.PLC_AUDIO_INDEX[language]?.[key])texts.push([key, text]);
}

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { ...options, maxBuffer: 16 * 1024 * 1024 });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${command} failed: ${result.stderr?.toString() || result.status}`);
  return result;
}

function parseWave(buffer) {
  if (buffer.toString("ascii", 0, 4) !== "RIFF" || buffer.toString("ascii", 8, 12) !== "WAVE") {
    throw new Error("Speech synthesizer did not return a WAV file");
  }
  let offset = 12, format;
  while (offset + 8 <= buffer.length) {
    const name = buffer.toString("ascii", offset, offset + 4);
    const length = buffer.readUInt32LE(offset + 4);
    const start = offset + 8;
    if (start + length > buffer.length) throw new Error("Speech synthesizer returned a truncated WAV file");
    if (name === "fmt ") {
      if (length < 16 || buffer.readUInt16LE(start) !== 1) throw new Error("Speech synthesizer returned a non-PCM WAV file");
      format = { channels: buffer.readUInt16LE(start + 2), rate: buffer.readUInt32LE(start + 4), bits: buffer.readUInt16LE(start + 14) };
    }
    if (name === "data") {
      if (!format || !length) throw new Error("WAV is missing a format or audio data");
      return { format, pcm: buffer.subarray(start, start + length) };
    }
    offset = start + length + (length % 2);
  }
  throw new Error("WAV is missing an audio data chunk");
}

const audioDirectory = path.join(root, "audio");
fs.mkdirSync(audioDirectory, { recursive: true });
run("lame", ["--version"]);
const temporaryDirectory = fs.mkdtempSync(path.join(os.tmpdir(), "plc-audio-"));
try {
for (const language of languages) {
  const phrases = [];
  collect(language, phrases);
  if (!phrases.length) {
    if (!missingOnly) throw new Error(`No audio clips for ${language}`);
    audioIndex[language] = {};
    fs.writeFileSync(path.join(temporaryDirectory, `${language}.mp3`), Buffer.alloc(0));
    console.log(`${language}: no missing clips`);
    continue;
  }
  const segments = [];
  let format, offset = 0;
  const silenceFrames = 2205;
  const silence = Buffer.alloc(silenceFrames * 2);
  const parts = [];

  const clipDirectory = fs.mkdtempSync(path.join(temporaryDirectory, `${language}-`));
  run(python, [path.join(root, "scripts", "piper_synthesize.py"), language, clipDirectory],
    { input: JSON.stringify(phrases.map(([, text]) => text)) });

  for (const [index, [key]] of phrases.entries()) {
    const sample = parseWave(fs.readFileSync(path.join(clipDirectory, `${index}.wav`)));
    if (!format) format = sample.format;
    if (sample.format.rate !== 22050 || sample.format.channels !== 1 || sample.format.bits !== 16) {
      throw new Error(`Unexpected WAV format for ${language}: ${JSON.stringify(sample.format)}`);
    }
    const start = offset / (format.rate * format.channels * format.bits / 8);
    parts.push(sample.pcm, silence);
    offset += sample.pcm.length + silence.length;
    const end = offset / (format.rate * format.channels * format.bits / 8);
    segments.push([key, [Number(start.toFixed(3)), Number(end.toFixed(3))]]);
  }

  const wavPath = path.join(temporaryDirectory, `${language}.wav`);
  const mp3Path = path.join(temporaryDirectory, `${language}.mp3`);
  const pcm = Buffer.concat(parts);
  const wav = Buffer.alloc(44 + pcm.length);
  wav.write("RIFF", 0);
  wav.writeUInt32LE(wav.length - 8, 4);
  wav.write("WAVEfmt ", 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(format.channels, 22);
  wav.writeUInt32LE(format.rate, 24);
  wav.writeUInt32LE(format.rate * format.channels * format.bits / 8, 28);
  wav.writeUInt16LE(format.channels * format.bits / 8, 32);
  wav.writeUInt16LE(format.bits, 34);
  wav.write("data", 36);
  wav.writeUInt32LE(pcm.length, 40);
  pcm.copy(wav, 44);
  fs.writeFileSync(wavPath, wav);
  run("lame", ["--silent", "-b", "48", "-m", "m", wavPath, mp3Path]);
  fs.unlinkSync(wavPath);
  audioVersion.update(fs.readFileSync(mp3Path));

  audioIndex[language] = Object.fromEntries(segments);
  console.log(`${language}: ${phrases.length} clips generated (${(fs.statSync(mp3Path).size / 1024).toFixed(0)} KB)`);
}

const indexName=missingOnly?"audio-extra-index.js":"audio-index.js";
const prefix=missingOnly?"PLC_EXTRA_AUDIO":"PLC_AUDIO";
fs.writeFileSync(path.join(temporaryDirectory,indexName),
  `window.${prefix}_VERSION = "${audioVersion.digest("hex").slice(0, 8)}";\nwindow.${prefix}_INDEX = ${JSON.stringify(audioIndex)};\n`);
for (const language of languages) fs.copyFileSync(path.join(temporaryDirectory, `${language}.mp3`), path.join(audioDirectory, `${language}${missingOnly?"-extra":""}.mp3`));
fs.copyFileSync(path.join(temporaryDirectory,indexName),path.join(root,indexName));
} finally {
  fs.rmSync(temporaryDirectory, { recursive: true, force: true });
}
