/* Dictionary data: dotted-underline word popups, grammar tips and word-form practice.
   Loaded before the page script. Data comes from glossary/{pl,hu,lt}.json (see scripts/build-glossary.py). */
const PRONOUNS = {
  pl:["ja","ty","on / ona / ono","my","wy","oni / one"],
  hu:["én","te","ő","mi","ti","ők"],
  lt:["aš","tu","jis / ji","mes","jūs","jie / jos"]
};
const ENGLISH_PERSONS = ["I","you","he / she","we","you (plural)","they"];
const WORD_PATTERN = /\p{L}+(?:-\p{L}+)*/gu;
const glossaries = {};
const glossaryLoads = {};

function loadGlossary(lang) {
  if (!glossaryLoads[lang]) {
    glossaryLoads[lang] = fetch(`glossary/${lang}.json`)
      .then(response => { if (!response.ok) throw new Error(response.status); return response.json(); })
      .then(data => (glossaries[lang] = data))
      .catch(() => { delete glossaryLoads[lang]; return null; });
  }
  return glossaryLoads[lang];
}

const lookupWord = (glossary, word) => glossary?.forms[word.normalize("NFC").toLocaleLowerCase()];

// Wrap every known noun and verb inside target-language elements (marked .tl).
function annotate(root, lang = language) {
  const glossary = glossaries[lang];
  if (!glossary || !root) return;
  const targets = root.matches?.(".tl") ? [root] : [...root.querySelectorAll(".tl")];
  for (const element of targets) {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const texts = [];
    while (walker.nextNode()) if (!walker.currentNode.parentElement.closest(".w,small")) texts.push(walker.currentNode);
    for (const node of texts) {
      const parts = node.textContent.split(/(\([^)]*\))/);
      const fragment = document.createDocumentFragment();
      let found = false;
      for (const part of parts) {
        if (part.startsWith("(")) { fragment.append(part); continue; }
        let last = 0;
        for (const match of part.matchAll(WORD_PATTERN)) {
          const key = lookupWord(glossary, match[0]);
          if (!key) continue;
          found = true;
          const span = document.createElement("span");
          span.className = "w";
          span.dataset.w = key;
          span.textContent = match[0];
          fragment.append(part.slice(last, match.index), span);
          last = match.index + match[0].length;
        }
        fragment.append(part.slice(last));
      }
      if (found) node.replaceWith(fragment);
    }
  }
}

const entryOf = (glossary, key) => {
  const [lemma, pos] = key.split("|");
  return {key, lemma, pos, ...glossary.words[key]};
};

function formCell(text, highlight) {
  const match = highlight && text.toLocaleLowerCase().split(/[\s/]+/).includes(highlight);
  return match ? `<mark>${escapeHTML(text)}</mark>` : escapeHTML(text);
}

function formTables(entry, lang = language, highlight = "") {
  if (entry.pos === "N") {
    return `<table class="forms-table"><thead><tr><th>Case</th><th>One</th><th>Many</th></tr></thead><tbody>${entry.cases.map(([name, one, many]) =>
      `<tr><th>${escapeHTML(name)}</th><td>${formCell(one, highlight)}</td><td>${formCell(many, highlight)}</td></tr>`).join("")}</tbody></table>`;
  }
  return entry.tables.map(([title, cells], i) => `<details ${i === 0 ? "open" : ""}><summary>${escapeHTML(title)}</summary><table class="forms-table"><tbody>${cells.map((form, person) =>
    `<tr><th>${PRONOUNS[lang][person]} <small>${ENGLISH_PERSONS[person]}</small></th><td>${formCell(form, highlight)}</td></tr>`).join("")}</tbody></table></details>`).join("");
}

function wordSummary(entry) {
  const facts = [entry.pos === "N" ? "noun" : "verb", entry.g, entry.aspect].filter(Boolean).join(" · ");
  return `<p class="word-facts">${escapeHTML(facts)}</p><p class="word-meaning">${escapeHTML(entry.m)}</p>
    <p>${entry.pos === "V" ? "Infinitive" : "Dictionary form"}: <strong>${escapeHTML(entry.lemma)}</strong></p>`;
}

function openWord(key, form) {
  const glossary = glossaries[language];
  if (!glossary?.words[key]) return;
  const entry = entryOf(glossary, key);
  const sheet = document.getElementById("word-sheet");
  sheet.innerHTML = `<div class="sheet-card" role="dialog" aria-modal="true" aria-label="${escapeHTML(form)}">
    <button type="button" class="sheet-close" aria-label="Close">✕</button><h2>${escapeHTML(form)}</h2>
    ${wordSummary(entry)}${formTables(entry, language, form.toLocaleLowerCase())}</div>`;
  sheet.classList.remove("hidden");
  sheet.querySelector(".sheet-close").focus();
}

function closeWord() { document.getElementById("word-sheet").classList.add("hidden"); }

// While a question is open, tapping an answer tile answers; otherwise underlined words open their forms.
function setupWordSheet() {
  document.addEventListener("click", event => {
    const word = event.target.closest(".w");
    if (word) {
      const choice = word.closest("button[data-answer-choice]");
      if (!choice || choice.closest("form")?.dataset.answered) {
        event.preventDefault();
        event.stopPropagation();
        openWord(word.dataset.w, word.textContent);
      }
    }
    if (event.target.id === "word-sheet" || event.target.closest(".sheet-close")) closeWord();
  }, true);
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeWord(); });
}

/* ---------- Grammar in each lesson ---------- */
// The first noun and verb among a lesson's words, then its sentence.
function lessonWords(glossary, texts) {
  const found = {};
  for (const text of texts) {
    for (const match of text.replace(/\([^)]*\)/g, "").matchAll(WORD_PATTERN)) {
      const key = lookupWord(glossary, match[0]);
      if (!key) continue;
      const entry = entryOf(glossary, key);
      if (entry.pos === "N" && entry.cases.filter(row => row[1] !== "–").length < 2) continue;
      found[entry.pos] ||= entry;
    }
    if (found.N && found.V) break;
  }
  return [found.N, found.V].filter(Boolean);
}

const caseRow = (entry, name) => entry.cases.find(row => row[0].startsWith(name));

function grammarNote(entry, lang = language) {
  if (entry.pos === "V") {
    const [title, forms] = entry.tables[0];
    const aspect = entry.aspect === "perfective" ? " It is perfective: it describes a finished action, so these forms talk about the future."
      : entry.aspect === "imperfective" ? " It is imperfective: an ongoing or repeated action." : "";
    return `Verb endings show who does the action. ${title} of “${entry.lemma}” (${entry.m}): ${PRONOUNS[lang][0]} ${forms[0]}, ${PRONOUNS[lang][1]} ${forms[1]}, ${PRONOUNS[lang][3]} ${forms[3]}.${aspect}`;
  }
  if (lang === "hu") {
    return `Hungarian adds endings instead of words like “in” or “with”. “${entry.lemma}” (${entry.m}): ${caseRow(entry, "Accusative")[1]} (as the object), ${caseRow(entry, "Inessive")[1]} (in it), ${caseRow(entry, "Instrumental")[1]} (with it).`;
  }
  const gender = entry.g ? ` is ${entry.g}.` : ".";
  const object = caseRow(entry, "Accusative")[1], of = caseRow(entry, "Genitive")[1];
  return `Nouns change their ending depending on their job in the sentence (cases). “${entry.lemma}” (${entry.m})${gender}` +
    (object !== "–" ? ` As the object of a verb it is “${object}” (accusative); to say “of it” or “none of it” use “${of}” (genitive).` : "");
}

function grammarTip(entries, lang = language) {
  return entries.map(entry => `<section class="tip-word"><h3>${entry.pos === "V" ? "Conjugation" : "Grammatical cases"}: <span class="tl">${escapeHTML(entry.lemma)}</span></h3><p>${escapeHTML(grammarNote(entry, lang))}</p>
    <details><summary>${entry.pos === "V" ? "See conjugation forms" : "See case forms"}</summary>${formTables(entry, lang)}</details></section>`).join("");
}

// "Change the word form" questions built from the dictionary tables.
function formQuestions(entries, lang = language) {
  return entries.flatMap(entry => {
    const note = grammarNote(entry, lang);
    const base = {type:"form", promptTL:true, explanation:note, tables:entry.key};
    if (entry.pos === "N") {
      const nominative = entry.cases[0][1];
      const row = [caseRow(entry, "Accusative"), caseRow(entry, "Genitive"), caseRow(entry, "Instrumental"), caseRow(entry, "Inessive")]
        .find(cells => cells && cells[1] !== "–" && cells[1] !== nominative);
      if (!row) return [];
      return [{...base, direction:`Type the ${row[0].toLocaleLowerCase()} form`, prompt:`${entry.lemma} (${entry.m})`, answer:row[1], audioText:row[1]}];
    }
    const [title, forms] = entry.tables[0];
    const usable = [...new Set(forms.filter(form => form !== "–" && !form.includes("/")))];
    const question = (person, type) => ({...base, type, answer:forms[person], audioText:forms[person],
      direction:`${type === "form" ? "Type" : "Tap"} the “${ENGLISH_PERSONS[person]}” form (${title.toLocaleLowerCase()})`,
      prompt:`${entry.lemma} (${entry.m}): ${PRONOUNS[lang][person]}`,
      alternatives:[forms[person], ...PRONOUNS[lang][person].split(" / ").map(pronoun => `${pronoun} ${forms[person]}`)]});
    const questions = [];
    if (usable.length >= 3 && forms[3] !== "–") {
      questions.push({...question(3, "formchoice"), options:shuffled([forms[3], ...shuffled(usable.filter(form => form !== forms[3])).slice(0, 3)])});
    }
    if (forms[0] !== "–" && !forms[0].includes("/")) questions.push(question(0, "form"));
    return questions;
  });
}

// Which case or person each changed word in a sentence is using.
function explainSentence(glossary, text, lang = language) {
  if (!glossary) return "";
  const notes = [];
  for (const match of text.matchAll(WORD_PATTERN)) {
    const key = lookupWord(glossary, match[0]);
    if (!key) continue;
    const entry = entryOf(glossary, key), word = match[0].toLocaleLowerCase();
    const is = form => form.toLocaleLowerCase() === word;
    let use = "";
    if (entry.pos === "N") {
      const row = entry.cases.find(cells => is(cells[1]) || is(cells[2]));
      if (row) use = `${row[0].toLocaleLowerCase().replace(/ \(.*/, "")}${is(row[1]) ? "" : ", plural"} of “${entry.lemma}” (${entry.m})`;
    } else {
      for (const [title, forms] of entry.tables) {
        const person = forms.findIndex(form => form.split(/[\s/]+/).some(is));
        if (person < 0) continue;
        use = `${ENGLISH_PERSONS[person]} form, ${title.toLocaleLowerCase().replace(/ \(.*/, "")}, of “${entry.lemma}” (${entry.m})`;
        break;
      }
    }
    if (use && !is(entry.lemma)) notes.push(`${match[0]}: ${use}.`);
  }
  return notes.join(" ");
}
