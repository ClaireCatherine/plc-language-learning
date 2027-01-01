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
  return {prompt: meaning ? `${noun.base} (${meaning})` : noun.base, answer:noun.gender, type:"gender", direction:language === "lt" ? "Is this noun masculine or feminine?" : "Is this noun masculine, feminine or neuter?", audioText:noun.base};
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
      lesson:{title:`${category} ${n + 1}`, subtitle:`${rows.length} new words`, kind:"words", rows,
        intro:"Meet each word first: read it, listen, and say it aloud. Then you'll choose, build and type.",
        examples:rows.map(row => [row[column], row[1]]), exercises:[]}
    }))
  }));
  grammar.forEach((lesson, i) => units[(i + 1) % units.length].nodes.push({key:i, icon:lesson.icon, grammar:true, lesson}));
  return units;
}

const shuffled = items => { const result = [...items]; for (let i = result.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [result[i], result[j]] = [result[j], result[i]]; } return result; };

function relatedSentence(lesson, lang = language) {
  const column=columnFor(lang), forms=window.PLC_NOUN_FORMS[lang];
  const tokens=text=>(normalize(text).match(/[\p{L}]+(?:[-’'][\p{L}]+)*/gu)||[]);
  const words=lesson.rows.filter(row=>/^[\p{L}-]+$/u.test(row[1])&&/^[\p{L}-]+$/u.test(row[column]))
    .map(row=>[normalize(row[1]),normalize(row[column])]);
  if(!words.length)return null;
  const examples=lessonsFor(lang).flatMap(grammar=>grammar.examples.map(([target,english])=>({target,english,explanation:grammar.intro})));
  const phrases=window.PLC_VOCABULARY.filter(row=>["Useful phrases","Intermediate sentences"].includes(row[0]))
    .map(row=>({target:row[column],english:row[1]}));
  for(const entry of [...examples,...phrases]) {
    if(!/\s/.test(entry.target)||!/[.!?]$/.test(entry.target)||!/[.!?]$/.test(entry.english)
      ||!/^[\p{L}\d\s,.'’!?-]+$/u.test(entry.english)||!/^[\p{L}\d\s,.'’!?-]+$/u.test(entry.target))continue;
    const englishWords=tokens(entry.english), targetWords=tokens(entry.target).map(word=>normalize(forms[word]||word));
    if(words.some(([english,target])=>englishWords.includes(english)&&targetWords.includes(target)))return entry;
  }
  return null;
}

function wordFormQuestions(lesson, lang = language) {
  const column=columnFor(lang), words=new Set(lesson.rows.map(row=>normalize(row[column].replace(/\s*\([^)]*\)/g,""))));
  const questions=[], seen=new Set();
  for(const grammar of lessonsFor(lang)) for(const [example,meaning] of grammar.examples) {
    const match=example.match(/^([\p{L}-]+)\s*→\s*([\p{L}-]+)$/u);
    if(!match||!words.has(normalize(match[1]))||seen.has(normalize(match[2])))continue;
    seen.add(normalize(match[2]));
    questions.push({type:"form",direction:"Change the word form",prompt:`${match[1]}: ${meaning}`,answer:match[2],audioText:match[2],explanation:grammar.intro});
  }
  const guide=window.PLC_GRAMMAR[lang];
  for(const [topic,prompt,answer,type] of guide.drills) {
    const base=window.PLC_NOUN_FORMS[lang][normalize(answer)], caseInfo=guide.cases.find(row=>row[0]===topic);
    if(type!=="case"||!base||!caseInfo||!words.has(normalize(base))||seen.has(normalize(answer)))continue;
    seen.add(normalize(answer));
    const use=lang==="hu"?caseInfo[2]:caseInfo[3];
    questions.push({type:"form",direction:"Change the word form",prompt,answer,audioText:answer,
      explanation:`The ${topic.toLowerCase()} can express ${use}. The ending depends on the word and its pattern.`});
  }
  for(const verb of guide.verbs) {
    if(!words.has(normalize(verb.infinitive)))continue;
    const row=verb.rows.find(([person,form])=>person==="I"&&!/[\/()]/.test(form));
    if(!row||seen.has(normalize(row[1])))continue;
    seen.add(normalize(row[1]));
    questions.push({type:"form",direction:"Change the word form",prompt:`${verb.infinitive} (${verb.meaning}): ${row[0]}`,answer:row[1],audioText:row[1],
      explanation:`This is the ${row[0]} form of ${verb.infinitive} (${verb.meaning}). Verb forms change with the subject and pattern.`});
  }
  return questions;
}

function wordQuestions(lesson, lang = language) {
  const column = columnFor(lang), name = courses[lang].name;
  const sameWord = word => window.PLC_VOCABULARY.filter(row => normalize(row[column]) === normalize(word)).map(row => row[1]);
  const pictures = Object.entries(window.PLC_PICTURES);
  const meanings = shuffled(lesson.rows).map(row => {
    const alternatives=sameWord(row[column]);
    if (window.PLC_PICTURES[row[1]]) {
      const used = new Set([window.PLC_PICTURES[row[1]]]);
      const distractors = shuffled(pictures).filter(([name, picture]) => {
        if (alternatives.includes(name) || used.has(picture)) return false;
        used.add(picture); return true;
      }).slice(0, 3);
      const options = shuffled([[row[1], window.PLC_PICTURES[row[1]]], ...distractors]);
      return {prompt:row[column], answer:row[1], alternatives, type:"picture", direction:"Select the correct image", audioText:row[column], options};
    }
    return {prompt:row[column], answer:row[1], alternatives, type:"meaning", direction:"What does this mean?", audioText:row[column]};
  });
  const translations = shuffled(lesson.rows).flatMap(row => {
    const answer=row[column], words=answer.replace(/[.!?]+$/g,"").split(/\s+/);
    const candidates=shuffled(lesson.rows.filter(other=>other!==row).map(other=>other[column]));
    const item={prompt:row[1], answer, audioText:answer};
    const practice=/^[\p{L}\d\s,.'’!?-]+$/u.test(answer)
      ? {...item,type:"bank",direction:`Build the answer in ${name}`,
          distractors:[...new Set(candidates.flatMap(value=>value.replace(/[.!?]+$/g,"").split(/\s+/))
            .filter(value=>/^[\p{L}-]+$/u.test(value)&&!words.some(word=>normalize(word)===normalize(value))))].slice(0,3)}
      : {...item,type:"choice",direction:`Choose the answer in ${name}`,
          options:shuffled([answer,...new Set(candidates.filter(value=>normalize(value)!==normalize(answer)))].slice(0,4))};
    const english = /\s/.test(row[1]) && /^[\p{L}\d\s,.'’!?-]+$/u.test(row[1])
      ? [{prompt:answer,answer:row[1],type:"bank",direction:"Build the English translation",audioText:answer,
          distractors:[...new Set(lesson.rows.filter(other=>other!==row).flatMap(other=>other[1].replace(/[.!?]+$/g,"").split(/\s+/))
            .filter(value=>/^[\p{L}-]+$/u.test(value)&&!row[1].split(/\s+/).some(word=>normalize(word)===normalize(value))))].slice(0,3)}] : [];
    return [...english, practice, {...item,type:"typing",direction:`Type in ${name}`}];
  });
  const genders = lang === "hu" ? [] : lesson.rows.flatMap(row => window.PLC_NOUN_GENDERS[row[1]] ? nounsIn(row[column], lang).slice(0, 1).map(noun => ({...genderQuestion(noun, row[1]),explanation:window.PLC_GRAMMAR[lang].gender.note})) : []);
  const sentencePractice = lesson.rows.some(row => row[0] === "Drinks" && row[1] === "coffee")
    ? sentenceWorkshop(lang).questions : [];
  const sentence=sentencePractice.length?null:relatedSentence(lesson,lang);
  const related=sentence ? [
    {prompt:sentence.target,answer:sentence.english,type:"bank",direction:"Build the English sentence",audioText:sentence.target,distractors:[],explanation:sentence.explanation},
    {prompt:sentence.english,answer:sentence.target,type:"bank",direction:`Build the sentence in ${name}`,distractors:[],explanation:sentence.explanation},
    {prompt:sentence.english,answer:sentence.target,type:"typing",direction:`Type the sentence in ${name}`,audioText:sentence.target,explanation:sentence.explanation}
  ] : [];
  return [...meanings, ...translations, ...shuffled(genders), ...wordFormQuestions(lesson,lang), ...sentencePractice, ...related];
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

function renderRoadmap() {
  const units = buildUnits();
  let step = 0, current = false;
  const all = units.flatMap(unit => unit.nodes), done = all.filter(node => completed(language, node.key)).length;
  $("roadmap-summary").textContent = `${done} of ${all.length} lessons · ${window.PLC_VOCABULARY.length} words`;
  $("unit-jump").innerHTML = '<option value="">Jump to a unit…</option>' + units.map((unit, i) => `<option value="${i}">${i + 1}. ${escapeHTML(unit.title)}</option>`).join("");
  $("roadmap").innerHTML = units.map((unit, u) => {
    const points = unit.nodes.map(() => ROAD_X[step++ % ROAD_X.length]);
    const height = unit.nodes.length * ROW;
    const road = points.map((x, i) => {
      const px = 150 + x, py = i * ROW + 52;
      if (!i) return `M${px} 0 L${px} ${py}`;
      return `C${150 + points[i - 1]} ${py - ROW / 2} ${px} ${py - ROW / 2} ${px} ${py}`;
    }).join(" ") + ` L${150 + points[points.length - 1]} ${height}`;
    const nodes = unit.nodes.map((node, i) => {
      const finished = completed(language, node.key), here = !finished && !current;
      if (here) current = true;
      const x = points[i];
      const friend = i % 3 === 1 ? `<div class="road-friend" style="top:${i * ROW + 20}px;left:calc(50% + ${x > 0 ? -112 : 112}px)">${critter(MASCOTS[(u + i) % MASCOTS.length])}</div>` : "";
      return `${friend}<button class="road-node ${finished ? "done" : ""} ${here ? "current" : ""} ${node.grammar ? "grammar" : ""}" style="top:${i * ROW + 14}px;left:calc(50% + ${x}px)" data-unit="${u}" data-node="${i}" aria-label="${escapeHTML(node.lesson.title)}${finished ? ", completed" : ""}">${here ? '<span class="start-tag">START</span>' : ""}<span class="node-circle">${finished ? "⭐" : node.icon}</span><span class="node-label">${escapeHTML(node.grammar ? node.lesson.title : `Words ${i + 1}`)}</span></button>`;
    }).join("");
    const count = unit.nodes.filter(node => completed(language, node.key)).length;
    return `<section class="unit" id="unit-${u}" style="--tint:${UNIT_TINTS[u % UNIT_TINTS.length]}"><header class="unit-banner"><span>${unit.icon}</span><div><small>Unit ${u + 1} · ${count}/${unit.nodes.length}</small><h2>${escapeHTML(unit.title)}</h2></div></header><div class="road" style="height:${height}px"><svg class="road-line" viewBox="0 0 300 ${height}" width="300" height="${height}" aria-hidden="true"><path class="road-edge" d="${road}"/><path class="road-fill" d="${road}"/><path class="road-dash" d="${road}"/></svg>${nodes}</div></section>`;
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
