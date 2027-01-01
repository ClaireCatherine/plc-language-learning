/* Home screen: garden, roadmap, word lessons and noun genders. Loaded before the page script, used by it. */
const UNIT_SIZE = 8;
const UNIT_ORDER = ["Greetings","Useful phrases","People & family","Little words","Questions & numbers","Food","Drinks","Animals","Home","Kitchen","Colors","Numbers & calendar","Describing things","Useful verbs","Clothes","Colors & body","Body","Health","Fruit & vegetables","Time & nature","Weather & seasons","Calendar","Places & travel","Around town","School & work","Jobs","Feelings & directions","Feelings & ideas","More verbs","Technology","Hobbies & sport","Countries & languages"];
const UNIT_ICONS = {"Greetings":"👋","Useful phrases":"💬","People & family":"👨‍👩‍👧","Little words":"🧩","Questions & numbers":"❓","Food":"🍲","Drinks":"☕","Animals":"🐾","Home":"🏡","Kitchen":"🍳","Colors":"🎨","Numbers & calendar":"🔢","Describing things":"✨","Useful verbs":"🏃","Clothes":"👗","Colors & body":"🖐️","Health":"🩺","Fruit & vegetables":"🍓","Time & nature":"🌳","Weather & seasons":"🌦️","Calendar":"📅","Places & travel":"🧳","Around town":"🏙️","School & work":"📚","Jobs":"🧑‍🍳","Feelings & directions":"🧭","Feelings & ideas":"💖","More verbs":"🤸","Technology":"💻","Hobbies & sport":"⚽","Countries & languages":"🌍"};
const UNIT_TINTS = ["#8b6cf6","#f2739c","#35b39a","#f59a45","#4f9df0","#d065c8"];
const MOTIVATION = [
  "Every word you water grows. Let's learn a few today!",
  "Tiny steps make tall trees. You've got this.",
  "Mistakes are fertiliser. Type it again and watch it stick.",
  "Your future self will order coffee in another language. Keep going!",
  "Showing up is the hardest part, and you just did it.",
  "Five minutes today beats an hour someday.",
  "You know more than you did yesterday.",
  "Slow is fine. Stopping is the only way to stay still.",
  "Say it out loud. Your tree loves the sound of practice.",
  "Curious minds bloom. Go on, open the next lesson."
];

const columnFor = lang => ({pl:2, hu:3, lt:4})[lang];
const GENDER_NAMES = {m:"masculine", f:"feminine", n:"neuter", p:"plural only", M:"masculine plural", F:"feminine plural"};
const nounCache = {};

function nounTable(lang) {
  if (nounCache[lang]) return nounCache[lang];
  const table = new Map(), column = columnFor(lang);
  for (const row of window.PLC_VOCABULARY) {
    const code = window.PLC_NOUN_GENDERS[row[1]];
    if (!code) continue;
    const word = row[column].replace(/\s*\([^)]*\)/g, "");
    table.set(normalize(word), {base:word, gender: lang === "hu" ? "no gender" : GENDER_NAMES[code[lang === "pl" ? 0 : 1]]});
  }
  for (const [word, code] of Object.entries(window.PLC_EXTRA_NOUNS[lang])) table.set(word, {base:word, gender: lang === "hu" ? "no gender" : GENDER_NAMES[code]});
  return (nounCache[lang] = table);
}

// Every noun in a word, phrase or sentence, including inflected lesson forms.
function nounsIn(text, lang = language) {
  const table = nounTable(lang), forms = window.PLC_NOUN_FORMS[lang];
  const clean = normalize(String(text).replace(/\s*\([^)]*\)/g, ""));
  if (table.has(clean)) return [{word:clean, ...table.get(clean)}];
  const found = new Map();
  for (const word of clean.split(/[^\p{L}-]+/u).filter(Boolean)) {
    const noun = table.get(normalize(forms[word] || word));
    if (noun && !found.has(noun.base)) found.set(noun.base, {word, ...noun});
  }
  return [...found.values()];
}

function genderChips(text, lang = language) {
  return nounsIn(text, lang).map(noun => {
    const form = noun.word === normalize(noun.base) ? "" : ` <small>from ${escapeHTML(noun.base)}</small>`;
    return `<span class="gender-chip ${noun.gender.split(" ")[0]}">${escapeHTML(noun.word)} · ${noun.gender}${form}</span>`;
  }).join("");
}

function genderQuestion(noun, meaning = "") {
  return {prompt: meaning ? `${noun.base} (${meaning})` : noun.base, answer:noun.gender, type:"gender", promptTL:!meaning, direction:language === "lt" ? "Is this noun masculine or feminine?" : "Is this noun masculine, feminine or neuter?", audioText:noun.base};
}

function categories() {
  const present = new Set(window.PLC_VOCABULARY.map(row => row[0]));
  return [...UNIT_ORDER.filter(name => present.has(name)), ...[...present].filter(name => !UNIT_ORDER.includes(name))];
}

function categoryChunks(category) {
  const rows = window.PLC_VOCABULARY.filter(row => row[0] === category), chunks = [];
  for (let i = 0; i < rows.length; i += UNIT_SIZE) chunks.push(rows.slice(i, i + UNIT_SIZE));
  if (chunks.length > 1 && chunks[chunks.length - 1].length < 4) { const rest = chunks.pop(); chunks[chunks.length - 1].push(...rest); }
  return chunks;
}

// Each unit teaches one topic's words; the first units also end with a grammar lesson.
function buildUnits(lang = language) {
  const grammar = lessonsFor(lang), column = columnFor(lang);
  const units = categories().map(category => ({
    title:category, icon:UNIT_ICONS[category] || "📘",
    nodes: categoryChunks(category).map((rows, n) => ({
      key:`w:${category}:${n}`, icon:UNIT_ICONS[category] || "📘",
      lesson:{title:`${category} ${n + 1}`, subtitle:`${rows.length} new words`, kind:"words", rows, sentenceKey:`${category}:${n}`,
        intro:"Pick pictures, tap words, type them and change their forms.",
        examples:rows.map(row => [row[column], row[1]]), exercises:[]}
    }))
  }));
  grammar.forEach((lesson, i) => units[(i + 1) % units.length].nodes.push({key:i, icon:lesson.icon, grammar:true, lesson}));
  return units;
}

const shuffled = items => { const result = [...items]; for (let i = result.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [result[i], result[j]] = [result[j], result[i]]; } return result; };

const plainWord = text => text.replace(/\s*\([^)]*\)/g, "");

// Four tiles: a picture, the word in the new language and (for nouns) its gender.
function pictureOption(row, lang) {
  const word = row[columnFor(lang)], gender = nounTable(lang).get(normalize(plainWord(word)))?.gender;
  return [row[1], window.PLC_PICTURES[row[1]], word, gender && gender !== "no gender" ? gender : ""];
}

// Word lessons have their own sentence. Prefer a grammar lesson's own examples.
function lessonSentence(lesson, lang = language) {
  let entry = window.PLC_SENTENCES?.[lesson.sentenceKey];
  if (!entry && lesson.kind !== "words" && window.PLC_SENTENCES) {
    const examples = lesson.examples.map(([target, text]) => {
      const [translation, ...notes] = text.split(/\s+·\s+/);
      const first = translation.split(/\s+\/\s+/)[0];
      const parenthetical = [...first.matchAll(/\(([^)]*)\)/g)].map(match => match[1]);
      return {target, english:first.replace(/\s*\([^)]*\)/g, "").trim(), note:[...parenthetical, ...notes].join("; ")};
    });
    const example = examples.find(({target, english}) =>
      !/[()\/·→]/.test(target) && /\s/.test(english));
    if (example) return example;
    const column = columnFor(lang) - 1, all = Object.values(window.PLC_SENTENCES);
    const words = new Set(lesson.examples.flatMap(([text]) => tokenize(normalize(text))).filter(word => word.length > 2));
    entry = all.find(row => tokenize(normalize(row[column])).some(word => words.has(word))) || all[lesson.title.length % all.length];
  }
  return entry ? {english:entry[0], target:entry[columnFor(lang) - 1]} : null;
}

// Words a lesson's grammar tip and word-form practice are based on.
function lessonTexts(lesson, lang = language) {
  const column = columnFor(lang), sentence = lessonSentence(lesson, lang);
  const examples = lesson.kind === "words" ? lesson.rows.map(row => row[column]) : lesson.examples.map(([target]) => target);
  return [...(sentence ? [sentence.target] : []), ...examples];
}

// The noun and verb to practise; lessons without one borrow a common verb.
function lessonEntries(glossary, lesson, lang = language) {
  if (!glossary) return [];
  const entries = lessonWords(glossary, lessonTexts(lesson, lang));
  if (formQuestions(entries, lang).length) return entries;
  const verbs = window.PLC_VOCABULARY.filter(row => row[0] === "Useful verbs").map(row => row[columnFor(lang)]);
  const start = [...lesson.title].reduce((sum, letter) => sum + letter.codePointAt(0), 0) % verbs.length;
  return [...entries, ...lessonWords(glossary, [...verbs.slice(start), ...verbs.slice(0, start)]).filter(entry => entry.pos === "V")];
}

function wordQuestions(lesson, lang = language, glossary = glossaries[lang]) {
  const column = columnFor(lang), name = courses[lang].name;
  const sameWord = word => window.PLC_VOCABULARY.filter(row => normalize(row[column]) === normalize(word)).map(row => row[1]);
  const pictured = window.PLC_VOCABULARY.filter(row => window.PLC_PICTURES[row[1]]);
  const recognition = shuffled(lesson.rows).map(row => {
    if (window.PLC_PICTURES[row[1]]) {
      const used = new Set([window.PLC_PICTURES[row[1]]]), words = new Set([normalize(row[column])]);
      const distractors = shuffled(pictured).filter(other => {
        const picture = window.PLC_PICTURES[other[1]], word = normalize(other[column]);
        if (used.has(picture) || words.has(word)) return false;
        used.add(picture); words.add(word); return true;
      }).slice(0, 3);
      return {prompt:row[1], answer:row[column], type:"picture", direction:`Which one is “${row[1]}”?`, audioText:row[column],
        options:shuffled([row, ...distractors]).map(option => pictureOption(option, lang))};
    }
    const meanings = sameWord(row[column]);
    const others = [...new Set(shuffled([...lesson.rows, ...shuffled(window.PLC_VOCABULARY).slice(0, 8)]).map(other => other[1]))].filter(value => !meanings.includes(value));
    if (/\s/.test(row[1]) && /^[\p{L}\d\s,.'’!?-]+$/u.test(row[1])) {
      const used = new Set(tokenize(row[1]).map(normalize));
      const distractors = [...new Set(others.flatMap(tokenize).filter(word =>
        /^[\p{L}-]+$/u.test(word) && !used.has(normalize(word))))].slice(0, 4);
      return {prompt:row[column], answer:row[1], alternatives:meanings, type:"bank", english:true, promptTL:true,
        direction:"Build the English translation", audioText:row[column], distractors};
    }
    return {prompt:row[column], answer:row[1], alternatives:meanings, type:"meaning", promptTL:true, direction:"What does this mean?", audioText:row[column],
      options:shuffled([row[1], ...others.slice(0, 3)])};
  });
  const translations = shuffled(lesson.rows).flatMap(row => {
    const answer=row[column], words=answer.replace(/[.!?]+$/g,"").split(/\s+/);
    const candidates=shuffled(lesson.rows.filter(other=>other!==row).map(other=>other[column]));
    const item={prompt:row[1], answer, audioText:answer};
    const practice=/^[\p{L}\d\s,.'’!?-]+$/u.test(answer)
      ? {...item,type:"bank",direction:`Tap the words in ${name}`,
          distractors:[...new Set(candidates.flatMap(value=>value.replace(/[.!?]+$/g,"").split(/\s+/))
            .filter(value=>/^[\p{L}-]+$/u.test(value)&&!words.some(word=>normalize(word)===normalize(value))))].slice(0,3)}
      : {...item,type:"choice",direction:`Choose the answer in ${name}`,
          options:shuffled([answer,...new Set(candidates.filter(value=>normalize(value)!==normalize(answer)))].slice(0,4))};
    return [practice, {...item,type:"typing",direction:`Type in ${name}`}];
  });
  const genders = lang === "hu" ? [] : lesson.rows.flatMap(row => window.PLC_NOUN_GENDERS[row[1]] ? nounsIn(row[column], lang).slice(0, 1).map(noun => ({...genderQuestion(noun, row[1]),explanation:window.PLC_GRAMMAR[lang].gender.note})) : []);
  const forms = formQuestions(lessonEntries(glossary, lesson, lang), lang);
  return [...recognition, ...translations, ...shuffled(genders).slice(0, 3), ...forms, ...sentenceQuestions(lessonSentence(lesson, lang), lang, glossary)];
}

function sentenceQuestions(sentence, lang = language, glossary = glossaries[lang]) {
  if (!sentence) return [];
  const name = courses[lang].name, {english, target, note} = sentence;
  const prompt = note ? `${english} (${note})` : english;
  const explanation = explainSentence(glossary, target, lang);
  const others = Object.values(window.PLC_SENTENCES || {}).filter(entry => entry[columnFor(lang) - 1] !== target);
  const distractors = index => {
    const words = new Set(tokenize((index ? target : english)));
    return shuffled([...new Set(shuffled(others).slice(0, 4).flatMap(entry => tokenize(entry[index])))].filter(word => !words.has(word))).slice(0, 3);
  };
  return [
    {prompt:target, answer:english, type:"bank", english:true, promptTL:true, direction:"Build the English translation", audioText:target, distractors:distractors(0), explanation},
    {prompt, answer:target, type:"bank", direction:`Build the translation in ${name}`, audioText:target, distractors:distractors(columnFor(lang) - 1), explanation},
    {prompt, answer:target, type:"typing", direction:`Type the translation in ${name}`, audioText:target, explanation}
  ];
}

const tokenize = text => text.replace(/[.!?,;]+/g, "").split(/\s+/).filter(Boolean);

function grammarQuestions(key, lesson, lang = language, glossary = glossaries[lang]) {
  const name = courses[lang].name;
  const answers = lesson.exercises.filter(([,,type]) => type !== "gender").map(([,answer]) => answer);
  const bankPool = answers.flatMap(answer => answer.split(/\s+/)).map(word => word.replace(/[.!?,]+$/g,"")).filter(word => /^[\p{L}-]+$/u.test(word));
  const tapVersion = item => {
    if (/\s/.test(item.answer) && !/[()/]/.test(item.answer)) {
      const used = tokenize(item.answer);
      return {...item, type:"bank", direction:`Tap the words in ${name}`, distractors:shuffled([...new Set(bankPool.filter(word => !used.includes(word)))]).slice(0, 3)};
    }
    const others = shuffled([...new Set(answers.filter(value => normalize(value) !== normalize(item.answer)))]).slice(0, 3);
    return others.length ? {...item, type:"choice", direction:`Tap the ${name} answer`, options:shuffled([item.answer, ...others])} : null;
  };
  let questions = lesson.exercises.flatMap(([prompt,answer,type]) => {
    if (type === "gender") return [{prompt,answer,type,direction:"Identify the grammatical gender"}];
    const item = {prompt, answer, audioText:answer, type:"typing", direction:`Type in ${name}`};
    if (type && type !== "translation") return [{...item, type, direction:type === "form" ? "Change the word form" : `Type the correct ${name} form`}];
    const englishBank = /\s/.test(prompt) && /^[\p{L}\d\s,.'’!?-]+$/u.test(prompt);
    const used = new Set(tokenize(prompt).map(normalize));
    const meaning = key < 2 ? [englishBank
      ? {prompt:answer, answer:prompt, type:"bank", english:true, promptTL:true, direction:"Build the English translation", audioText:answer,
          distractors:shuffled([...new Set(lesson.exercises.flatMap(([other]) => tokenize(other)).filter(word => /^[\p{L}-]+$/u.test(word) && !used.has(normalize(word))))]).slice(0, 4)}
      : {prompt:answer, answer:prompt, type:"meaning", promptTL:true, direction:"What does this mean?", audioText:answer,
          options:shuffled([prompt, ...shuffled(lesson.exercises.map(([other]) => other).filter(other => other !== prompt)).slice(0, 3)])}] : [];
    return [...meaning, tapVersion(item), item].filter(Boolean);
  });
  if (lang !== "hu") {
    const asked = new Set(questions.filter(q => q.type === "gender").flatMap(q => nounsIn(q.prompt.replace(/[()?]/g," "), lang).map(noun => noun.base)));
    const nouns = new Map(lesson.examples.flatMap(([word]) => nounsIn(word, lang)).map(noun => [noun.base, noun]));
    questions.push(...[...nouns.values()].filter(noun => !asked.has(noun.base)).map(noun => genderQuestion(noun)));
  }
  const forms = formQuestions(lessonEntries(glossary, lesson, lang), lang);
  return [...questions.map(item => ({...item, explanation:lesson.intro})), ...forms, ...sentenceQuestions(lessonSentence(lesson, lang), lang, glossary)];
}

/* ---------- Garden ---------- */
let garden = {trees:{}};
try { const saved = JSON.parse(localStorage.getItem("plc-garden") || "null"); if (saved?.trees) garden = saved; } catch (_) { /* progress notice covers blocked storage */ }
const today = () => PLCGarden.dayNumber(new Date());
function saveGarden() { try { localStorage.setItem("plc-garden", JSON.stringify(garden)); } catch (_) { /* kept in memory for this visit */ } }
function waterGarden() {
  garden.streak = PLCGarden.visitStreak(garden.streak, today());
  garden.trees[language] = PLCGarden.visitTree(garden.trees[language], today());
  saveGarden();
}
function plantForLesson() {
  garden.streak = PLCGarden.visitStreak(garden.streak, today());
  garden.trees[language] = PLCGarden.startLesson(garden.trees[language], today());
  saveGarden();
}

/* ---------- Characters (original art) ---------- */
function critter(kind) {
  const face = y => `<circle cx="38" cy="${y}" r="4" fill="#3b2b45"/><circle cx="62" cy="${y}" r="4" fill="#3b2b45"/><circle cx="39.5" cy="${y - 1.5}" r="1.4" fill="#fff"/><circle cx="63.5" cy="${y - 1.5}" r="1.4" fill="#fff"/><path d="M45 ${y + 10}q5 6 10 0" stroke="#3b2b45" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="29" cy="${y + 9}" r="5" fill="#ff8fa3" opacity=".6"/><circle cx="71" cy="${y + 9}" r="5" fill="#ff8fa3" opacity=".6"/>`;
  const art = {
    bunny:`<ellipse cx="36" cy="22" rx="10" ry="24" fill="#fff"/><ellipse cx="64" cy="22" rx="10" ry="24" fill="#fff"/><ellipse cx="36" cy="22" rx="4.5" ry="17" fill="#ffc2d1"/><ellipse cx="64" cy="22" rx="4.5" ry="17" fill="#ffc2d1"/><circle cx="50" cy="62" r="34" fill="#fff"/>${face(58)}`,
    fox:`<path d="M16 16l30 20-28 18zM84 16L54 36l28 18z" fill="#f28c45"/><circle cx="50" cy="60" r="35" fill="#f9a15a"/><path d="M17 66q19 0 33 8q14-8 33-8q-8 29-33 29T17 66z" fill="#fff4e6"/>${face(54)}`,
    cat:`<path d="M18 18l28 18-28 18zM82 18L54 36l28 18z" fill="#8f86b8"/><circle cx="50" cy="60" r="34" fill="#a9a1d0"/>${face(56)}<path d="M8 62h18M8 72l18-4M92 62H74M92 72l-18-4" stroke="#6d6499" stroke-width="2"/>`,
    bear:`<circle cx="24" cy="32" r="14" fill="#a9744f"/><circle cx="76" cy="32" r="14" fill="#a9744f"/><circle cx="24" cy="32" r="7" fill="#e3b28c"/><circle cx="76" cy="32" r="7" fill="#e3b28c"/><circle cx="50" cy="60" r="35" fill="#bd855c"/><ellipse cx="50" cy="68" rx="18" ry="14" fill="#f0cfae"/>${face(55)}`
  }[kind];
  return `<svg class="critter ${kind}" viewBox="0 0 100 100" aria-hidden="true">${art}</svg>`;
}
const MASCOTS = ["bunny","fox","cat","bear"];

function renderGarden() {
  const tree = garden.trees[language] || PLCGarden.visitTree(undefined, today()), dead = PLCGarden.isDead(tree, today());
  const course = courses[language], streak = garden.streak?.count || 1;
  const stage = dead ? "Your tree wilted" : PLCGarden.stageName(tree.days);
  const message = dead ? `It was thirsty for more than ${PLCGarden.WILT_AFTER} days. Start a lesson and you'll earn a new seed!` : MOTIVATION[(today() + tree.days) % MOTIVATION.length];
  $("garden").innerHTML = `<div class="garden-tree ${dead ? "wilted" : ""}">${PLCGarden.treeSVG(language, tree.days, dead)}</div>
    <div class="garden-info">
      <div class="streak"><span class="flame">🔥</span><strong>${streak}</strong><span>day streak<small>best ${garden.streak?.best || streak}</small></span></div>
      <h1 class="tree-title">${course.flag} ${stage}</h1>
      <div class="bar" role="progressbar" aria-label="Tree growth" aria-valuemin="0" aria-valuemax="365" aria-valuenow="${tree.days}"><span style="width:${Math.max(1, tree.days / 3.65)}%"></span></div>
      <p class="tree-days">Day ${tree.days} of 365 · seed #${tree.seed} · visit within ${PLCGarden.WILT_AFTER} days to keep it alive</p>
      <div class="speech">${critter(MASCOTS[today() % MASCOTS.length])}<p>${message}</p></div>
      <button class="primary" id="continue">${dead ? "Plant a new seed 🌱" : "Continue learning →"}</button>
    </div>`;
  $("continue").onclick = startNext;
}

/* ---------- Roadmap ---------- */
const ROAD_X = [0, 58, 82, 48, -8, -62, -84, -46];
const ROW = 118;

// Footprints along the curve between the lesson circles; walked ones are solid.
function footprints(points, doneUpTo) {
  const paths = ["", ""];
  let side = 1, carried = 0;
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1], [x3, y3] = points[i], middle = (y0 + y3) / 2;
    let [px, py] = [x0, y0];
    for (let step = 1; step <= 24; step++) {
      const t = step / 24, u = 1 - t;
      const x = u*u*u*x0 + 3*u*u*t*x0 + 3*u*t*t*x3 + t*t*t*x3;
      const y = u*u*u*y0 + 3*u*u*t*middle + 3*u*t*t*middle + t*t*t*y3;
      carried += Math.hypot(x - px, y - py);
      if (carried >= 22) {
        carried = 0; side = -side;
        const angle = Math.atan2(y - py, x - px), turn = Math.round(angle * 180 / Math.PI) - 90;
        const cx = x - Math.sin(angle) * 8 * side, cy = y + Math.cos(angle) * 8 * side;
        const ellipse = (ex, ey, rx, ry) => `M${(ex - rx).toFixed(1)} ${ey.toFixed(1)}a${rx} ${ry} ${turn} 1 0 ${rx * 2} 0a${rx} ${ry} ${turn} 1 0 ${-rx * 2} 0`;
        paths[i <= doneUpTo ? 0 : 1] += ellipse(cx, cy, 5, 7) + ellipse(cx + Math.cos(angle) * 10, cy + Math.sin(angle) * 10, 3, 3);
      }
      [px, py] = [x, y];
    }
  }
  return `<path class="steps-walked" d="${paths[0]}"/><path class="steps-ahead" d="${paths[1]}"/>`;
}

function renderRoadmap() {
  const units = buildUnits();
  let step = 0, current = false;
  const all = units.flatMap(unit => unit.nodes), done = all.filter(node => completed(language, node.key)).length;
  $("roadmap-summary").textContent = `${done} of ${all.length} lessons · ${window.PLC_VOCABULARY.length} words`;
  $("unit-jump").innerHTML = '<option value="">Jump to a unit…</option>' + units.map((unit, i) => `<option value="${i}">${i + 1}. ${escapeHTML(unit.title)}</option>`).join("");
  $("roadmap").innerHTML = units.map((unit, u) => {
    const points = unit.nodes.map(() => ROAD_X[step++ % ROAD_X.length]);
    const height = unit.nodes.length * ROW;
    const centres = points.map((x, i) => [150 + x, i * ROW + 47]);
    const doneUpTo = unit.nodes.reduce((last, node, i) => completed(language, node.key) ? i : last, 0);
    const nodes = unit.nodes.map((node, i) => {
      const finished = completed(language, node.key), here = !finished && !current;
      if (here) current = true;
      const x = points[i];
      const friend = i % 3 === 1 ? `<div class="road-friend" style="top:${i * ROW + 20}px;left:calc(50% + ${x > 0 ? -112 : 112}px)">${critter(MASCOTS[(u + i) % MASCOTS.length])}</div>` : "";
      return `${friend}<button class="road-node ${finished ? "done" : ""} ${here ? "current" : ""} ${node.grammar ? "grammar" : ""}" style="top:${i * ROW + 14}px;left:calc(50% + ${x}px)" data-unit="${u}" data-node="${i}" aria-label="${escapeHTML(node.lesson.title)}${finished ? ", completed" : ""}">${here ? '<span class="start-tag">START</span>' : ""}<span class="node-circle">${finished ? "⭐" : node.icon}</span><span class="node-label">${escapeHTML(node.grammar ? node.lesson.title : `Words ${i + 1}`)}</span></button>`;
    }).join("");
    const count = unit.nodes.filter(node => completed(language, node.key)).length;
    return `<section class="unit" id="unit-${u}" style="--tint:${UNIT_TINTS[u % UNIT_TINTS.length]}"><header class="unit-banner"><span>${unit.icon}</span><div><small>Unit ${u + 1} · ${count}/${unit.nodes.length}</small><h2>${escapeHTML(unit.title)}</h2></div></header><div class="road" style="height:${height}px"><svg class="road-line" viewBox="0 0 300 ${height}" width="300" height="${height}" aria-hidden="true">${footprints(centres, doneUpTo)}</svg>${nodes}</div></section>`;
  }).join("");
  $("roadmap").querySelectorAll("[data-unit]").forEach(button => button.onclick = () => {
    const node = units[button.dataset.unit].nodes[button.dataset.node];
    openLesson(node.key, node.lesson);
  });
  $("unit-jump").onchange = event => { if (event.target.value !== "") $(`unit-${event.target.value}`).scrollIntoView({behavior:"smooth"}); };
}

function startNext() {
  const all = buildUnits().flatMap(unit => unit.nodes);
  const next = all.find(node => !completed(language, node.key)) || all[0];
  openLesson(next.key, next.lesson);
}
