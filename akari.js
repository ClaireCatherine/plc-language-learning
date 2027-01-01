"use strict";

(function () {
  const REPO = "ClaireCatherine/plc-language-learning";
  const API = `https://api.github.com/repos/${REPO}`;
  const BRANCH = "main";
  const MANIFEST = "akari/lessons.json";
  const AUDIO_PATH = /^akari\/audio\/[a-f0-9-]+\.(mp3|wav|ogg|m4a|webm)$/;
  const MAX_AUDIO = 5 * 1024 * 1024;
  const MAX_TOTAL_AUDIO = 20 * 1024 * 1024;
  const MAX_MANIFEST = 750 * 1024;
  const TYPES = {word: "Word", noun: "Noun & gender", sentence: "Sentence", conjugation: "Verb conjugation / tense", question: "Custom question", note: "Grammar note"};
  const LANGUAGES = {pl: "Polish", hu: "Hungarian", lt: "Lithuanian", other: "Other"};
  const normalize = value => value.normalize("NFC").trim().toLocaleLowerCase().replace(/[.!?]+$/g, "").replace(/\s+/g, " ");
  const bankWords = item => [item.answer, ...(item.choices || [])].flatMap(value => value.trim().split(/\s+/).filter(Boolean));
  const encode = bytes => {
    let binary = "";
    for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(binary);
  };
  const decode = base64 => Uint8Array.from(atob(base64.replace(/\s/g, "")), char => char.charCodeAt(0));
  const manifestValid = data => data && data.version === 1 && Array.isArray(data.lessons);

  function mergeLesson(manifest, original, lesson) {
    if (!manifestValid(manifest)) throw new Error("The lesson library has an unsupported format.");
    const id = (lesson || original).id;
    const current = manifest.lessons.find(item => item.id === id);
    if (original ? JSON.stringify(current) !== JSON.stringify(original) : Boolean(current)) {
      throw new Error("This lesson changed since you opened it. Cancel, reload the page, and try again.");
    }
    return {version: 1, lessons: lesson
      ? current ? manifest.lessons.map(item => item.id === id ? lesson : item) : [...manifest.lessons, lesson]
      : manifest.lessons.filter(item => item.id !== id)};
  }

  async function github(path, token, options = {}) {
    const response = await fetch(API + path, {
      ...options,
      headers: {"Accept": "application/vnd.github+json", "Content-Type": "application/json", "Authorization": `Bearer ${token}`,
        "X-GitHub-Api-Version": "2022-11-28", ...(options.headers || {})}
    });
    const result = await response.json().catch(() => null);
    if (!response.ok) throw new Error(`GitHub returned ${response.status}: ${result?.message || response.statusText}`);
    return result;
  }

  async function publish(token, original, lesson, files) {
    const ref = await github(`/git/ref/heads/${BRANCH}`, token);
    const head = ref.object.sha;
    const commit = await github(`/git/commits/${head}`, token);
    const remote = await github(`/contents/${MANIFEST}?ref=${head}`, token);
    if (remote.encoding !== "base64" || !remote.content) throw new Error("The lesson library is too large to update through GitHub.");
    const latest = JSON.parse(new TextDecoder().decode(decode(remote.content)));
    const next = mergeLesson(latest, original, lesson);
    const bytes = new TextEncoder().encode(JSON.stringify(next, null, 2) + "\n");
    if (bytes.length > MAX_MANIFEST) throw new Error("The lesson library has reached its size limit.");
    const tree = [];
    for (const {path, file} of files) {
      const blob = await github("/git/blobs", token, {method: "POST", body: JSON.stringify({content: encode(new Uint8Array(await file.arrayBuffer())), encoding: "base64"})});
      tree.push({path, mode: "100644", type: "blob", sha: blob.sha});
    }
    const blob = await github("/git/blobs", token, {method: "POST", body: JSON.stringify({content: encode(bytes), encoding: "base64"})});
    tree.push({path: MANIFEST, mode: "100644", type: "blob", sha: blob.sha});
    const retained = new Set(next.lessons.flatMap(item => (item.items || []).map(entry => entry.audio).filter(Boolean)));
    for (const path of new Set((original?.items || []).map(item => item.audio).filter(Boolean))) {
      if (AUDIO_PATH.test(path) && !retained.has(path)) tree.push({path, mode: "100644", type: "blob", sha: null});
    }
    const createdTree = await github("/git/trees", token, {method: "POST", body: JSON.stringify({base_tree: commit.tree.sha, tree})});
    const createdCommit = await github("/git/commits", token, {method: "POST", body: JSON.stringify({
      message: lesson ? `Publish Akari Learn lesson: ${lesson.title}` : `Remove Akari Learn lesson: ${original.title}`,
      tree: createdTree.sha, parents: [head]
    })});
    await github(`/git/refs/heads/${BRANCH}`, token, {method: "PATCH", body: JSON.stringify({sha: createdCommit.sha, force: false})});
    return next;
  }

  if (typeof module !== "undefined" && module.exports) module.exports = {mergeLesson, normalize, publish, bankWords};
  if (typeof document === "undefined") return;

  const $ = id => document.getElementById(id);
  const el = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  const button = (text, action, className = "secondary") => {
    const node = el("button", text, className);
    node.type = "button";
    node.addEventListener("click", action);
    return node;
  };
  const show = section => {
    for (const name of ["library", "study", "editor"]) $(name).hidden = name !== section;
    window.scrollTo(0, 0);
  };
  const status = (message, error = false) => {
    $("status").textContent = message;
    $("status").classList.toggle("error", error);
    if (error) $("status").scrollIntoView({block: "center"});
  };
  let library = {version: 1, lessons: []};
  let original = null;
  let editing = false;
  let busy = false;
  const form = $("editor-form");

  function cardAudio(path, parent) {
    if (!path) return;
    if (!AUDIO_PATH.test(path)) {
      parent.append(el("p", "This audio path is invalid.", "error"));
      return;
    }
    const audio = el("audio");
    audio.controls = true;
    audio.preload = "none";
    audio.src = path;
    parent.append(audio);
  }

  function renderLibrary() {
    const list = $("lesson-list");
    list.replaceChildren();
    const lessons = library.lessons.filter(lesson => $("language-filter").value === "all" || lesson.language === $("language-filter").value);
    if (!lessons.length) list.append(el("p", "No lessons here yet. Create one to get started!", "muted"));
    for (const lesson of lessons) {
      const card = el("article", undefined, "card");
      card.append(el("span", LANGUAGES[lesson.language] || "Other", "tag"), el("h3", lesson.title), el("p", lesson.description || "", "preserve"));
      const controls = el("div", undefined, "controls");
      controls.append(button("Open lesson", () => renderStudy(lesson), ""), button("Edit", () => openEditor(lesson)));
      card.append(controls); list.append(card);
    }
  }

  function renderStudy(lesson) {
    const container = $("study");
    container.replaceChildren(button("← All lessons", () => {show("library"); renderLibrary();}), el("h2", lesson.title),
      el("p", LANGUAGES[lesson.language] || "Other", "tag"), el("p", lesson.description, "preserve"));
    for (const item of lesson.items) {
      const card = el("article", undefined, "card");
      card.append(el("span", TYPES[item.type] || "Content", "tag"), el("h3", item.prompt, "preserve"));
      if (item.detail) card.append(el("p", item.detail, "preserve muted"));
      if (item.answer) card.append(el("p", item.answer, "preserve"));
      cardAudio(item.audio, card);
      container.append(card);
    }
    const questions = lesson.items.filter(item => item.type !== "note" && item.answer);
    if (questions.length) {
      const actions = el("div", undefined, "controls");
      actions.append(button("Start typing test", () => renderQuiz(lesson, questions, "typing"), ""));
      actions.append(button("Start word bank", () => renderQuiz(lesson, questions, "bank")));
      container.append(actions);
    }
    show("study");
  }

  function renderQuiz(lesson, questions, mode) {
    let index = 0, correct = 0;
    const container = $("study");
    function question() {
      container.replaceChildren(button("← Back to lesson", () => renderStudy(lesson)), el("h2", mode === "typing" ? "Typing test" : "Word bank"));
      if (index === questions.length) {
        container.append(el("p", `Finished! ${correct} of ${questions.length} correct.`), button("Try again", () => renderQuiz(lesson, questions, mode), ""));
        return;
      }
      const item = questions[index];
      container.append(el("p", `${index + 1} / ${questions.length}`, "tag"), el("h3", item.prompt, "preserve"));
      if (item.detail) container.append(el("p", item.detail, "muted preserve"));
      cardAudio(item.audio, container);
      const feedback = el("p", "", "feedback");
      feedback.setAttribute("role", "status");
      const controls = el("div", undefined, "controls");
      const next = button("Next →", () => {index++; question();}, "");
      next.hidden = true;
      const finish = value => {
        const right = normalize(value) === normalize(item.answer);
        if (right) correct++;
        feedback.textContent = right ? "Correct! ✨" : `The answer is: ${item.answer}`;
        for (const input of controls.querySelectorAll("button,input")) input.disabled = true;
        next.hidden = false;
        next.focus();
      };
      if (mode === "typing") {
        const answerForm = el("form");
        const label = el("label", "Your answer");
        const input = el("input"); input.required = true; input.autocomplete = "off";
        label.append(input);
        const submit = el("button", "Check"); submit.type = "submit";
        answerForm.append(label, submit);
        answerForm.addEventListener("submit", event => {event.preventDefault(); finish(input.value);});
        controls.append(answerForm);
      } else {
        const choices = bankWords(item).map((word, id) => ({word, id}));
        for (let i = choices.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1)); [choices[i], choices[j]] = [choices[j], choices[i]];
        }
        const selected = [];
        const answer = el("div", undefined, "controls");
        answer.setAttribute("aria-label", "Selected words");
        const bank = el("div", undefined, "controls");
        bank.setAttribute("aria-label", "Word bank");
        const draw = () => {
          answer.replaceChildren();
          if (!selected.length) answer.append(el("p", "Tap words to build your answer.", "muted"));
          for (const id of selected) {
            const word = choices.find(choice => choice.id === id);
            answer.append(button(`${word.word} ×`, () => {selected.splice(selected.indexOf(id), 1); draw();}));
          }
          bank.replaceChildren();
          for (const choice of choices) {
            const tile = button(choice.word, () => {selected.push(choice.id); draw();});
            tile.disabled = selected.includes(choice.id);
            bank.append(tile);
          }
        };
        draw();
        controls.append(answer, bank, button("Check", () => {
          if (!selected.length) {feedback.textContent = "Tap words to build your answer first."; return;}
          finish(selected.map(id => choices.find(choice => choice.id === id).word).join(" "));
        }, ""));
      }
      container.append(controls, feedback, next);
    }
    question(); show("study");
  }

  function field(parent, labelText, name, value = "", multiline = false) {
    const label = el("label", labelText);
    const input = el(multiline ? "textarea" : "input");
    input.name = name;
    input.value = value || "";
    input.maxLength = multiline ? 10000 : 1000;
    if (multiline) input.rows = 3;
    label.append(input); parent.append(label);
    return input;
  }

  function addItem(item = {}) {
    const card = el("div", undefined, "entry");
    const top = el("div", undefined, "heading");
    top.append(el("h3", "Content"), button("Remove", () => card.remove(), "danger"));
    const label = el("label", "Content type");
    const type = el("select"); type.name = "type";
    for (const [value, text] of Object.entries(TYPES)) {
      const option = el("option", text); option.value = value; type.append(option);
    }
    type.value = item.type || "word"; label.append(type);
    card.append(top, label);
    const prompt = field(card, "Word, sentence, question or note", "prompt", item.prompt, true); prompt.required = true;
    const answer = field(card, "Meaning or correct answer (leave blank for notes)", "answer", item.answer, true);
    field(card, "Extra details: gender, tense, person, explanation, etc.", "detail", item.detail, true);
    field(card, "Word-bank choices (one incorrect choice per line, optional)", "choices", (item.choices || []).join("\n"), true);
    const audioLabel = el("label", "Audio file (MP3, WAV, OGG, M4A or WebM, up to 5 MB)");
    const audio = el("input"); audio.type = "file"; audio.name = "audio"; audio.accept = ".mp3,.wav,.ogg,.m4a,.webm,audio/*";
    audioLabel.append(audio); card.append(audioLabel);
    if (item.audio && AUDIO_PATH.test(item.audio)) {
      card.dataset.audio = item.audio;
      const removeLabel = el("label", "Remove existing audio");
      const remove = el("input"); remove.type = "checkbox"; remove.name = "removeAudio";
      removeLabel.append(remove); card.append(removeLabel);
      cardAudio(item.audio, card);
    }
    type.addEventListener("change", () => {answer.required = type.value !== "note";});
    answer.required = type.value !== "note";
    $("editor-items").append(card);
  }

  function openEditor(lesson = null) {
    original = lesson ? structuredClone(lesson) : null;
    form.reset(); $("editor-items").replaceChildren();
    form.elements.title.value = lesson?.title || "";
    form.elements.language.value = lesson?.language || "pl";
    form.elements.description.value = lesson?.description || "";
    for (const item of lesson?.items || []) addItem(item);
    if (!lesson?.items?.length) addItem();
    $("editor-title").textContent = lesson ? "Edit lesson" : "Create a lesson";
    const oldDelete = $("delete-lesson"); if (oldDelete) oldDelete.remove();
    if (lesson) {
      const del = button("Delete published lesson", deleteLesson, "danger");
      del.id = "delete-lesson"; form.querySelector(".publish-box").append(del);
    }
    editing = true; status(""); show("editor");
  }

  function readEditor() {
    const items = [], files = [];
    let total = 0;
    for (const card of $("editor-items").children) {
      const get = name => card.querySelector(`[name="${name}"]`);
      const type = get("type").value, prompt = get("prompt").value.trim(), answer = get("answer").value.trim();
      if (!prompt || (type !== "note" && !answer)) throw new Error("Each item needs content and, except for grammar notes, an answer.");
      const item = {type, prompt, answer: type === "note" ? "" : answer, detail: get("detail").value.trim(),
        choices: type === "note" ? [] : [...new Set(get("choices").value.split("\n").map(v => v.trim()).filter(v => v && normalize(v) !== normalize(answer)))]};
      const file = get("audio").files[0];
      if (file) {
        const extension = file.name.split(".").pop().toLowerCase();
        if (!/^(mp3|wav|ogg|m4a|webm)$/.test(extension) || (file.type && !file.type.startsWith("audio/") && file.type !== "video/webm")) throw new Error("Use an MP3, WAV, OGG, M4A or WebM audio file.");
        if (!file.size || file.size > MAX_AUDIO) throw new Error("Each audio file must be nonempty and no larger than 5 MB.");
        total += file.size;
        item.audio = `akari/audio/${crypto.randomUUID()}.${extension}`;
        files.push({path: item.audio, file});
      } else if (card.dataset.audio && !get("removeAudio")?.checked) item.audio = card.dataset.audio;
      items.push(item);
    }
    if (!items.length) throw new Error("Add at least one piece of lesson content.");
    if (total > MAX_TOTAL_AUDIO) throw new Error("Upload at most 20 MB of audio at a time.");
    return {lesson: {id: original?.id || crypto.randomUUID(), title: form.elements.title.value.trim(),
      language: form.elements.language.value, description: form.elements.description.value.trim(), items}, files};
  }

  async function save(lesson, files) {
    if (busy) return;
    const token = form.elements.token.value.trim();
    if (!token) {status("Enter your GitHub token to publish.", true); return;}
    form.elements.token.value = "";
    busy = true;
    for (const node of form.querySelectorAll("button")) node.disabled = true;
    status("Publishing to GitHub… Please keep this page open.");
    try {
      library = await publish(token, original, lesson, files);
      editing = false;
      status("Published! GitHub Pages may take a few minutes to update for everyone. Reload later to see the live version.");
      renderLibrary(); show("library");
    } catch (error) {
      status(`Could not publish: ${error.message}`, true);
    } finally {
      busy = false;
      for (const node of form.querySelectorAll("button")) node.disabled = false;
    }
  }
  function deleteLesson() {
    if (!confirm("Delete this published lesson and its audio for everyone?")) return;
    save(null, []);
  }

  $("create").addEventListener("click", () => openEditor());
  $("language-filter").addEventListener("change", renderLibrary);
  $("add-item").addEventListener("click", () => addItem());
  $("cancel-editor").addEventListener("click", () => {
    if (busy || !confirm("Discard your unpublished changes?")) return;
    editing = false; form.elements.token.value = ""; status(""); renderLibrary(); show("library");
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    try {
      const {lesson, files} = readEditor();
      if (!lesson.title) throw new Error("Enter a lesson title.");
      save(lesson, files);
    } catch (error) {status(error.message, true);}
  });
  window.addEventListener("beforeunload", event => {if (editing || busy) event.preventDefault();});
  fetch(`${MANIFEST}?v=${Date.now()}`, {cache: "no-store"}).then(response => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  }).then(data => {
    if (!manifestValid(data)) throw new Error("Unsupported lesson library format.");
    library = data; $("create").disabled = false; renderLibrary();
  }).catch(error => {
    $("create").disabled = true;
    status(`Could not load published lessons: ${error.message}. Check your connection and reload.`, true);
  });
})();
