# KotoPath (言葉道) — Visual Japanese N5–N1 Mastery Studio

An interactive, visual, offline-first Japanese learning web application guiding learners from absolute zero (Hiragana & Katakana) through JLPT N5, N4, N3, N2, and N1 with an authentic SM-2 spaced repetition engine and in-depth progress tracking.

## Features

- **Stage 0 — Kana Lab (`仮名`)**: All 46 Hiragana, 46 Katakana, 25 Dakuten/Handakuten, and 33 Yōon blends with mnemonics, mouth/pronunciation tips, visual look-alike confusion cards (`シ/ツ`, `ソ/ン`, `ぬ/め`, `る/ろ`), quick drills, audio playback, 7 golden stroke-order rules, and an interactive tracing pad.
- **Kanji Studio (`漢字`)**: Level-filtered core high-yield Kanji across **N5–N1** with semantic/radical/phonetic component trees, memory stories, stroke-order guides, animated stroke demos on foundational N5 kanji, compound pitch-accent graphs, and a touch/mouse/stylus tracing canvas.
- **Vocabulary Studio (`語彙`)**: Pitch-accented vocabulary across N5–N1 with inline SVG Tokyo pitch contour graphs (`Heiban`, `Atamadaka`, `Nakadaka`, `Odaka`), register & part-of-speech badges, normal & slow (`0.65×`) Japanese TTS audio, card/table layouts, and quick drill mode.
- **Grammar Studio (`文法`) + Visual Labs**:
  - Color-coded **Sentence Anatomy** token blocks and formation slot blueprints across N5–N1, with common mistakes and nuance comparisons.
  - **Spatial Particle Diagrams** (`は`, `が`, `を`, `に`, `へ`, `で`, `から・まで`, `の`, `と・や・も`) with concept check quizzes.
  - **Live Conjugation Lab** transforming Ichidan, Godan (all 9 endings + `行く` exception), irregulars (`する`, `来る`), い-adjectives (`いい` exception), and な-adjectives, plus typing drills.
- **Immersion Reader (`読解`)**: 15 graded reading passages (3 per JLPT level) with sentence-by-sentence audio read-along highlight, furigana/romaji/English scaffold toggles, vocabulary glossary drawer, and comprehension questions.
- **SM-2 Spaced Repetition (`復習`)**: Real ease-factor & interval scheduling (`Again`, `Hard`, `Good`, `Easy`) with live interval previews, keyboard shortcuts (`Space`, `1–4`, `A`), `JP→EN`, `EN→JP`, and `Audio` modes, weak/leech filtering, and custom card creation.
- **Mock Exams (`模擬試験`)**: Timed JLPT N5–N1 diagnostics covering Kanji, Vocabulary, Grammar, Reading, and TTS Audio Listening, with section breakdown and one-click "Add Missed to SRS".
- **In-Depth Progress Tracker (`学習記録`)**: Weighted N5–N1 readiness rings, mastery stage stacked bars (`Unseen` / `Learning` / `Reviewing` / `Mastered`), 16-week activity heatmap, 5-axis skill radar, 14-day SRS review forecast, weak-spot leech detector, built-in Pomodoro focus study timer, exam history, and 12 collectible Hanko milestone stamps (`達成印`).
- **Accessible & Shared-Device Ready**: Zero-barrier onboarding with placement quiz, multi-profile switching, Washi Light & Sumi Dark themes, adjustable Japanese font scale, `Ctrl+K` / `/` spotlight search, JSON progress backup/restore, and custom JSON deck importing.

## Quick Start

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check & build production bundle
npm run preview  # Preview optimized production build
```

## Architecture & Optimization

- **Zero backend required**: 100% client-side `localStorage` persistence with safe multi-profile schema versioning and JSON backup/restore.
- **Code splitting**: Route views use `React.lazy()` and each JLPT level pack (`n5.ts`–`n1.ts`) loads dynamically on demand as its own chunk.
- **Lightweight visuals**: Custom theme-aware inline SVG charts (rings, heatmap, radar, forecast, pitch contours, spatial particle diagrams) and HTML5 Canvas tracing pad — no heavy charting or NLP dependencies.
