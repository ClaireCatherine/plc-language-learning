# PLC

A typing-first language learning app for beginner Polish, Lithuanian, and Hungarian.

## Start learning

Open `index.html` in a modern browser. No build step or package installation is required. Pick a language from the menu in the top bar, and use the Learn, Practice, Grammar and Words tools beside it. The Learn roadmap teaches 1,289 words in small lessons alongside grammar lessons.

Every Polish and Lithuanian noun is labelled with its gender and quizzed on it. Hungarian has no grammatical gender.

## Streaks and trees

Each language has its own flowering tree, which grows one day for each day you visit with that language selected, up to 365. After more than 7 days away it wilts, and starting a lesson plants a new seed. Lesson progress, streak and trees are saved only in the current browser.

Pronunciation uses bundled audio and does not require installing a language voice on your device.

## Lessons

Lessons introduce examples before exercises, including word-bank choices and typing. In the Practice Hub, vocabulary rounds introduce their words first, while focused grammar practice covers cases, gender and conjugation. The verb-table exercise lets learners fill in and check an entire model paradigm; it is available from the Practice and Grammar tabs. Polish and Lithuanian guides cover all seven grammatical cases; Hungarian focuses on common case suffixes grouped by meaning. Each language has 13 grammar lessons.

The app bundles short, synthetic Polish, Hungarian, and Lithuanian pronunciation clips, so it does not depend on a voice being installed in your browser or phone. The clips were generated with [eSpeak NG](https://github.com/espeak-ng/espeak-ng); the voice is computer-generated, not a native-speaker recording.

Grammar notes were checked against [PolskiCert's Polish grammar reference](https://polskicert.pl/en/gramatyka/), [Wspell's Lithuanian grammar guide](https://wspell.com/courses/lithuanian/grammar), and [Elon.io's Hungarian A1 learner path](https://elon.io/grammar/hungarian/learner-paths/a1). Examples in PLC are a compact beginner guide, not a complete grammar. Endings and usage vary by word, context, and exception; use the linked references or a teacher for a deeper explanation.

Vocabulary lists are PLC's beginner practice prompts, not an exhaustive dictionary. Notes in parentheses are optional in answers, and supported subject pronouns can be included with verb forms. If you share your course PDFs, they can be used to tailor future lessons to the material you're studying.

## Rebuild pronunciation audio

With Node.js, [eSpeak NG](https://github.com/espeak-ng/espeak-ng), and LAME installed, run:

```sh
node scripts/build-audio.mjs
```

This rebuilds the three audio sprites and their clip index from the in-app vocabulary, lessons, and grammar data.

## Deploy

This is a static site. It can be hosted with GitHub Pages by enabling Pages for the repository and publishing from the default branch's root directory.
