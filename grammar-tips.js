/* The "Conjugation" and "Grammatical cases" notes shown with every lesson. Uses words.js helpers. */
const CONJUGATIONS = {
  pl:{
    intro:"Polish verbs conjugate according to the person who is speaking or being spoken about. In the present tense there are 4 types, named after the “I” and “you” endings.",
    types:[
      ["-ę, -esz","pisać",["piszę","piszesz","pisze","piszemy","piszecie","piszą"]],
      ["-ę, -isz / -ysz","mówić",["mówię","mówisz","mówi","mówimy","mówicie","mówią"]],
      ["-am, -asz","czytać",["czytam","czytasz","czyta","czytamy","czytacie","czytają"]],
      ["-em, -esz","rozumieć",["rozumiem","rozumiesz","rozumie","rozumiemy","rozumiecie","rozumieją"]]
    ],
    typeOf([i, you]) {
      if (/am$/.test(i) && /asz$/.test(you)) return 2;
      if (/em$/.test(i) && /esz$/.test(you)) return 3;
      if (/ę( się)?$/.test(i) && /[iy]sz( się)?$/.test(you)) return 1;
      if (/ę( się)?$/.test(i) && /esz( się)?$/.test(you)) return 0;
      return -1;
    }
  },
  lt:{
    intro:"Lithuanian verbs conjugate according to the person. There are 3 types, named after the ending of the “he / she” form.",
    types:[
      ["-a","dirbti",["dirbu","dirbi","dirba","dirbame","dirbate","dirba"]],
      ["-i","mylėti",["myliu","myli","myli","mylime","mylite","myli"]],
      ["-o","skaityti",["skaitau","skaitai","skaito","skaitome","skaitote","skaito"]]
    ],
    typeOf([, , third], lemma) {
      if (/^būti/.test(lemma)) return -1;
      return ["a","i","o"].indexOf(third.replace(/si$/, "").slice(-1));
    }
  },
  hu:{
    intro:"Hungarian verbs conjugate according to the person. These are the main present-tense patterns.",
    types:[
      ["regular: -ok/-ek/-ök, -sz","várni",["várok","vársz","vár","várunk","vártok","várnak"]],
      ["after s, sz, z: -ol/-el/-öl","olvasni",["olvasok","olvasol","olvas","olvasunk","olvastok","olvasnak"]],
      ["-ik verbs: -om/-em/-öm","dolgozni",["dolgozom","dolgozol","dolgozik","dolgozunk","dolgoztok","dolgoznak"]],
      ["definite (“the …”): -om, -od","olvasni",["olvasom","olvasod","olvassa","olvassuk","olvassátok","olvassák"]]
    ],
    typeOf([, you, third]) {
      if (/ik$/.test(third)) return 2;
      if (/[oeö]l$/.test(you)) return 1;
      return /sz$/.test(you) ? 0 : -1;
    }
  }
};

const notNegation = word => word !== "nie" && word !== "ne";
const isVerb = (entry, ...lemmas) => entry?.pos === "V" && (!lemmas.length || lemmas.includes(entry.lemma));

// Each rule: which word decides the case, an example, and how to spot it in a lesson.
const CASE_RULES = {
  pl:[
    {after:"z (from)", name:"Genitive", words:["z","ze"], example:["Jestem z Anglii.","I am from England."]},
    {after:"z (with)", name:"Instrumental", words:["z","ze"], example:["Kawa z mlekiem.","Coffee with milk."]},
    {after:"do (to)", name:"Genitive", words:["do"], example:["Idę do szkoły.","I am going to school."]},
    {after:"bez (without)", name:"Genitive", words:["bez"], example:["Kawa bez cukru.","Coffee without sugar."]},
    {after:"dla (for)", name:"Genitive", words:["dla"], example:["Prezent dla mamy.","A present for mum."]},
    {after:"w (in)", name:"Locative", words:["w","we"], example:["Mieszkam w Polsce.","I live in Poland."]},
    {after:"na (on, at)", name:"Locative", words:["na"], example:["Książka jest na stole.","The book is on the table."]},
    {after:"na (to, or in set phrases)", name:"Accusative", words:["na"], example:["Mam na imię Anna.","My name is Anna."]},
    {after:"o (about)", name:"Locative", words:["o"], example:["Mówię o pracy.","I am talking about work."]},
    {after:"pod (under)", name:"Instrumental", words:["pod"], example:["Kot śpi pod stołem.","The cat sleeps under the table."]},
    {after:"a verb with an object (mieć, lubić, jeść, pić…)", name:"Accusative", verb:entry => isVerb(entry) && entry.lemma !== "być", example:["Mam kawę.","I have coffee."]},
    {after:"nie + verb", name:"Genitive", negated:"nie", example:["Nie mam kawy.","I don't have coffee."]},
    {after:"być (to be) + who or what you are", name:"Instrumental", verb:entry => isVerb(entry, "być"), example:["Jestem studentem.","I am a student."]}
  ],
  lt:[
    {after:"iš (from)", name:"Genitive", words:["iš"], example:["Aš esu iš Anglijos.","I am from England."]},
    {after:"be (without)", name:"Genitive", words:["be"], example:["Kava be cukraus.","Coffee without sugar."]},
    {after:"ant (on)", name:"Genitive", words:["ant"], example:["Knyga ant stalo.","The book is on the table."]},
    {after:"į (into, to)", name:"Accusative", words:["į"], example:["Einu į mokyklą.","I am going to school."]},
    {after:"apie (about)", name:"Accusative", words:["apie"], example:["Kalbu apie darbą.","I am talking about work."]},
    {after:"su (with)", name:"Instrumental", words:["su"], example:["Kava su pienu.","Coffee with milk."]},
    {after:"po (under)", name:"Instrumental", words:["po"], example:["Katė miega po stalu.","The cat sleeps under the table."]},
    {after:"a verb with an object", name:"Accusative", verb:entry => isVerb(entry) && entry.lemma !== "būti", example:["Turiu knygą.","I have a book."]},
    {after:"ne + verb", name:"Genitive", negated:"ne", example:["Neturiu knygos.","I don't have a book."]}
  ],
  hu:[
    {after:"the object of a verb: add -t", name:"Accusative", example:["Kérek egy kávét.","I'd like a coffee."]},
    {after:"“in”: add -ban / -ben", name:"Inessive", example:["A házban vagyok.","I am in the house."]},
    {after:"“into”: add -ba / -be", name:"Illative", example:["Az iskolába megyek.","I am going to school."]},
    {after:"“out of, from”: add -ból / -ből", name:"Elative", example:["Angliából jöttem.","I came from England."]},
    {after:"“on”: add -n / -on / -en / -ön", name:"Superessive", example:["Az asztalon van.","It is on the table."]},
    {after:"“with”: add -val / -vel", name:"Instrumental", example:["Tejjel iszom.","I drink it with milk."]},
    {after:"“to, for”: add -nak / -nek", name:"Dative", example:["A gyereknek adom.","I give it to the child."]}
  ]
};

// The phrase in the lesson that uses this rule, or "".
function ruleInLesson(rule, texts, lang, glossary) {
  for (const text of texts) {
    const words = text.replace(/\([^)]*\)/g, "").match(WORD_PATTERN) || [];
    for (let i = 0; i < words.length; i++) {
      const key = lookupWord(glossary, words[i]);
      if (!key?.endsWith("|N")) continue;
      const row = caseRow(entryOf(glossary, key), rule.name), word = words[i].toLocaleLowerCase();
      if (!row || !row.slice(1).some(form => form.toLocaleLowerCase() === word)) continue;
      if (lang === "hu") {
        if (word !== entryOf(glossary, key).cases[0][1].toLocaleLowerCase()) return words[i];
        continue;
      }
      const before = (words[i - 1] || "").toLocaleLowerCase();
      const verbKey = before && lookupWord(glossary, before);
      const verb = verbKey ? entryOf(glossary, verbKey) : null;
      const negated = isVerb(verb) && (words[i - 2]?.toLocaleLowerCase() === rule.negated ||
        (lang === "lt" && before.startsWith("ne")));
      const phrase = from => words.slice(Math.max(0, from), i + 1).join(" ");
      if (rule.words?.includes(before)) return phrase(i - 1);
      if (rule.negated && negated) return phrase(i - (lang === "lt" ? 1 : 2));
      if (rule.verb?.(verb) && notNegation(words[i - 2]?.toLocaleLowerCase()) && !(lang === "lt" && before.startsWith("ne"))) return phrase(i - 1);
    }
  }
  return "";
}

const speakable = (target, english) => `<p class="rule-example"><strong class="tl">${escapeHTML(target)}</strong><small>${escapeHTML(english)}</small></p>`;

function conjugationSection(verbs, lang) {
  if (!verbs.length) return "";
  const {intro, types, typeOf} = CONJUGATIONS[lang];
  const typeIndex = verbs.map(entry => typeOf(entry.tables[0][1], entry.lemma));
  const used = index => verbs.filter((entry, i) => typeIndex[i] === index).map(entry => entry.lemma);
  const typeRows = types.map(([ending, example, forms], index) => `<details><summary>Type ${index + 1}: ${escapeHTML(ending)} (${escapeHTML(example)})${used(index).length ? `<em>In this lesson: ${escapeHTML(used(index).join(", "))}</em>` : ""}</summary>
    <table class="forms-table"><tbody>${forms.map((form, person) => `<tr><th>${PRONOUNS[lang][person]} <small>${ENGLISH_PERSONS[person]}</small></th><td class="tl">${escapeHTML(form)}</td></tr>`).join("")}</tbody></table></details>`).join("");
  const verbRows = verbs.map((entry, i) => `<details><summary><span>${escapeHTML(entry.lemma)}</span> — ${escapeHTML(entry.m)}<em>${typeIndex[i] < 0 ? "Irregular" : `Type ${typeIndex[i] + 1}`}</em></summary>${formTables(entry, lang)}</details>`).join("");
  return `<section class="tip-word"><h3>Conjugation</h3><p>${escapeHTML(intro)}</p>${typeRows}
    <h4>Verbs in this lesson</h4>${verbRows}</section>`;
}

function caseSection(nouns, lang, texts, glossary) {
  const rules = CASE_RULES[lang].map(rule => ({...rule, found:ruleInLesson(rule, texts, lang, glossary)}))
    .sort((a, b) => Boolean(b.found) - Boolean(a.found));
  const rows = rules.map(({after, name, example, found}) => {
    const title = lang === "hu" ? after : `${after} → ${name}`;
    const text = lang === "hu" ? `For ${after}. This is the ${name.toLocaleLowerCase()} case.` : `After ${after}, nouns take the ${name.toLocaleLowerCase()} case.`;
    return `<details><summary>${escapeHTML(title)}${found ? `<em>In this lesson: ${escapeHTML(found)}</em>` : ""}</summary><p>${escapeHTML(text)}</p>${speakable(...example)}</details>`;
  }).join("");
  const nounRows = nouns.map(entry => `<details><summary><span>${escapeHTML(entry.lemma)}</span> — ${escapeHTML(entry.m)}${entry.g ? `<em>${escapeHTML(entry.g)}</em>` : ""}</summary>${formTables(entry, lang)}</details>`).join("");
  const intro = lang === "hu" ? "Hungarian nouns change their ending to show their job in the sentence."
    : "A noun changes its ending depending on the word that comes before it. After these words, nouns take this case:";
  return `<section class="tip-word"><h3>Grammatical cases</h3><p>${escapeHTML(intro)}</p>${rows}
    ${nouns.length ? `<h4>Nouns in this lesson</h4>${nounRows}` : ""}</section>`;
}

// Every noun and verb of the lesson's sentence, plus whatever the word-form questions practise.
function tipEntries(glossary, lesson, lang) {
  if (!glossary) return [];
  const found = new Map(lessonEntries(glossary, lesson, lang).map(entry => [entry.key, entry]));
  const sentence = lessonSentence(lesson, lang);
  for (const match of (sentence?.target || "").matchAll(WORD_PATTERN)) {
    const key = lookupWord(glossary, match[0]);
    if (key && !found.has(key)) found.set(key, entryOf(glossary, key));
  }
  return [...found.values()];
}

function grammarTip(lesson, lang, glossary) {
  if (!glossary) return "";
  const entries = tipEntries(glossary, lesson, lang);
  return conjugationSection(entries.filter(entry => entry.pos === "V"), lang) +
    caseSection(entries.filter(entry => entry.pos === "N"), lang, lessonTexts(lesson, lang), glossary);
}
