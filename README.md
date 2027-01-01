# PLC

A language learning app for beginner Polish, Lithuanian, and Hungarian.

## Start learning

Open `index.html` in a modern browser. No build step or package installation is required. Pick a language from the menu in the top bar, and use the Learn, Practice, Grammar and Words tools beside it. The Learn roadmap teaches 1,289 words in small lessons alongside grammar lessons.

Every Polish and Lithuanian noun is labelled with its gender and quizzed on it. Hungarian has no grammatical gender.

## Streaks and trees

Each language has its own flowering tree, which grows one day for each day you visit with that language selected, up to 365. After more than 7 days away it wilts, and starting a lesson plants a new seed. Lesson progress, streak and trees are saved only in the current browser.

Pronunciation uses bundled audio and does not require installing a language voice on your device.

## Lessons

Lessons introduce examples before exercises, with four-picture choices for selected concrete vocabulary, word banks, and typing. Near the start of each learning path, **Build a sentence** walks through a picture, sentence building, typing, a grammar explanation, and changing a noun's form. Grammar lessons also explain their focus alongside answers. In the Practice Hub, vocabulary rounds introduce their words first, while focused grammar practice covers cases, gender and conjugation. The verb-table exercise lets learners fill in and check an entire model paradigm; it is available from the Practice and Grammar tabs. Polish and Lithuanian guides cover all seven grammatical cases; Hungarian focuses on common case suffixes grouped by meaning. Each language has 13 grammar lessons.

The app bundles short, synthetic Polish, Hungarian, and Lithuanian pronunciation clips, so it does not depend on a voice being installed in your browser or phone. The clips were generated with [Piper](https://github.com/OHF-Voice/piper1-gpl); the voice is computer-generated, not a native-speaker recording.

Grammar notes were checked against [PolskiCert's Polish grammar reference](https://polskicert.pl/en/gramatyka/), [Wspell's Lithuanian grammar guide](https://wspell.com/courses/lithuanian/grammar), and [Elon.io's Hungarian A1 learner path](https://elon.io/grammar/hungarian/learner-paths/a1). Examples in PLC are a compact beginner guide, not a complete grammar. Endings and usage vary by word, context, and exception; use the linked references or a teacher for a deeper explanation.

Vocabulary lists are PLC's beginner practice prompts, not an exhaustive dictionary. Notes in parentheses are optional in answers, and supported subject pronouns can be included with verb forms. If you share your course PDFs, they can be used to tailor future lessons to the material you're studying.

## Akari Learn

Select **📚 Akari Learn** to study or create your own public lessons. Add words, nouns and gender, sentences, grammar notes, conjugation forms and custom questions. Each item can have an audio file (MP3, WAV, OGG, M4A or WebM, at most 5 MB each and 20 MB per publication). Items with answers generate typing questions; adding incorrect choices, one per line, also creates word-bank practice. Use the details field for gender, person, tense or explanation. Upload only audio you have permission to publish.

To publish, edit or delete a lesson, create a [fine-grained GitHub personal access token](https://github.com/settings/personal-access-tokens/new) for **only this repository**, with **Contents: Read and write** permission. Enter it in the editor each time you publish; it is sent to GitHub and not saved. A token with write access can change the repository, so protect it, use a short expiration, and revoke it if exposed. Never put it in a lesson or share it. Readers do not need a token.

Publishing updates the repository's `main` branch and GitHub Pages; other visitors normally see the change after the Pages deployment finishes. Published text and audio are public, and may remain accessible in Git history after deletion. Unpublished edits and selected files are lost if you leave or reload the editor. If a lesson was changed by another editor, reload before editing it again. The lesson library is limited to 750 KiB of text; audio files are stored separately. An internet connection and a running web server (including GitHub Pages) are required; opening `akari.html` directly as a file does not load the library.

## Rebuild pronunciation audio

The bundled clips are generated offline with [Piper](https://github.com/OHF-Voice/piper1-gpl), which is free and needs no account. The app itself needs none of the tools below.

1. Install Node.js, LAME and `pip install piper-tts==1.9.3` (Python 3.9 or later).
2. Put each voice's `.onnx` and `.onnx.json` files in one directory:
   - `pl_PL-gosia-medium` and `hu_HU-anna-medium` from [piper-voices](https://huggingface.co/rhasspy/piper-voices)
   - `lt_LT-reginute1-medium` from [Reginutė's releases](https://github.com/RobertasTa/reginute/releases)
3. Clone [RobertasTa/reginute](https://github.com/RobertasTa/reginute), which provides the Lithuanian phonemizer.
4. Run:

```sh
PIPER_VOICES=/path/to/voices REGINUTE_DIR=/path/to/reginute node scripts/build-audio.mjs
```

Set `PIPER_PYTHON` if Piper is installed in a virtual environment.

### Voice credits and licensing

- Polish (`gosia`) and Hungarian (`anna`): Piper voices trained on CC0 datasets.
- Lithuanian: [Reginutė](https://github.com/RobertasTa/reginute) by RobertasTa, CC BY 4.0, trained on Vilnius University's LIEPA corpus.

All three voices were fine-tuned (directly or indirectly) from Piper's English Lessac voice, whose Blizzard 2013 source recordings are licensed for research only. Whether that restriction carries over to derived voices is unsettled. Treat these clips as non-commercial, and replace them before any commercial use.

## Deploy

This is a static site. It can be hosted with GitHub Pages by enabling Pages for the repository and publishing from the default branch's root directory.
