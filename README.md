# PLC

A typing-first language learning app for beginner Polish, Lithuanian, and Hungarian.

## Start learning

Open `index.html` in a modern browser. No build step or package installation is required. Choose a language from the always-visible selector, open a lesson, review examples, and type the translated answers. Lesson progress and your selected language are saved in the browser.

Pronunciation uses bundled audio and does not require installing a language voice on your device.

## Lessons

Lessons and the Practice Hub ask one question at a time. Vocabulary rounds test translation in both directions; grammar rounds can focus on cases, gender, or present, past, and future conjugation. Polish and Lithuanian guides cover all seven grammatical cases; Hungarian focuses on common case suffixes grouped by meaning. Guides also explain noun gender and show present, past, and future verb paradigms, including Hungarian indefinite and definite conjugations. Each language has 13 guided lessons with typing exercises.

The app bundles short, synthetic Polish, Hungarian, and Lithuanian pronunciation clips, so it does not depend on a voice being installed in your browser or phone. The clips were generated with [eSpeak NG](https://github.com/espeak-ng/espeak-ng); the voice is computer-generated, not a native-speaker recording.

Grammar notes were checked against [PolskiCert's Polish grammar reference](https://polskicert.pl/en/gramatyka/), [Wspell's Lithuanian grammar guide](https://wspell.com/courses/lithuanian/grammar), and [Elon.io's Hungarian A1 learner path](https://elon.io/grammar/hungarian/learner-paths/a1). Examples in PLC are a compact beginner guide, not a complete grammar. Endings and usage vary by word, context, and exception; use the linked references or a teacher for a deeper explanation.

Vocabulary lists are PLC's curated beginner practice prompts, not an exhaustive dictionary. If you share your course PDFs, they can be used to tailor future lessons to the material you're studying.

## Rebuild pronunciation audio

With Node.js, [eSpeak NG](https://github.com/espeak-ng/espeak-ng), and LAME installed, run:

```sh
node scripts/build-audio.mjs
```

This rebuilds the three audio sprites and their clip index from the in-app vocabulary, lessons, and grammar data.

## Deploy

This is a static site. It can be hosted with GitHub Pages by enabling Pages for the repository and publishing from the default branch's root directory.
