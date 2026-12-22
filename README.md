# JEE Study Hub

A free, static study website for JEE Main and JEE Advanced, covering Physics (20 chapters), Chemistry (29) and Mathematics (14).
The chapters follow the official **JEE Main 2027** syllabus (NTA, October 2026) and **JEE Advanced 2026** syllabus (IIT Roorkee):
the 54 JEE Main units, plus 9 chemistry chapters that are only in JEE Advanced (States of Matter, Hydrogen, s-Block, Environmental
Chemistry, Solid State, Surface Chemistry, Isolation of Metals, Polymers, Chemistry in Everyday Life).

Every chapter lists its **complete syllabus: all 527 topics and 1255 subtopics**, with anything that is only in JEE Main or only in
JEE Advanced marked. The list appears in the chapter index on the left of each chapter page, at the top of the Theory tab, and on the
Syllabus page.
Every chapter page has an **"All chapters" index** on the left (a slide-in drawer on phones) listing every chapter of all three
subjects, with your completed chapters ticked; open any chapter in it to see all its topics and subtopics, so you can jump anywhere.
Each chapter works like a coaching-centre app, with six tabs:

- **Theory**: a full textbook-style **book chapter** (all 63 chapters have one). It has numbered sections covering every topic and
  subtopic of the chapter's outline, simple explanations with analogies, diagrams and graphs (drawn organic structures in the organic
  chemistry chapters), derivations, worked illustrations, common mistakes, quick checks, "JEE tip" and "JEE Advanced" boxes, a
  "Chapter at a glance" summary and a **Further reading** list of free OpenStax and Wikipedia pages, with a Print / Save as PDF button.
  Every chapter has at least 4,000 words, 10 figures and 12 worked illustrations; in all the book has about 289,000 words, 780
  figures, 1,637 illustrations and 540 derivations
- **Examples**: solved examples ordered from Basic → JEE Main → JEE Advanced, with a level filter
- **Practice**: 40 multiple-choice and numerical questions per chapter (2,520 in all, about a third numerical, at three levels), with instant right/wrong feedback, full solutions and a saved score
- **PYQs**: 1,063 real questions from past papers, covering every chapter and 479 of the 481 syllabus topics: JEE Advanced (2016 to
  2023, plus a few from 2014, 2025 and 2026) and JEE Main (2013 to 2024, with some AIEEE questions from before that). They are grouped by
  topic with the exam, year and paper on each, a topic and year filter, and a worked solution. Handles single-correct, one-or-more-correct
  and numerical questions, and saves your answers and score
- **Formulas**: the chapter's formula sheet, each formula under a short label
- **Revise**: **flashcards** made from the chapter's quick checks and short-answer questions, and a **formula drill** (the label
  is shown; recall the formula, then check). Mark each card "I knew it" or "Review again"; your progress is saved in the browser.
  Shuffle, "Not known yet" (only the cards you haven't marked as known) and Reset are on the bar above the card. Keyboard: Space
  shows the answer, K / R mark it, ← / → move between cards.

**Mock tests** (`#/tests`, "Tests" in the top bar): timed tests in the JEE Main format, built fresh from the practice bank each
time. A **full JEE Main mock** has 75 questions in 3 hours (for each subject, 20 single-correct and 5 numerical-value questions, 300
marks), a **subject test** has 25 questions in 1 hour, a **chapter test** has 15 questions in 30 minutes (also started from any
chapter's Practice tab), and a **custom test** lets you pick subjects, length, difficulty and minutes per question. Marking is +4 for a
right answer and −1 for a wrong one (both sections); unanswered questions score 0. The exam screen works like the NTA computer-based
test: a countdown timer, Physics / Chemistry / Maths sections, a question palette in the NTA colours (not visited, not answered,
answered, marked for review, answered and marked) that becomes a drawer on phones, Save & Next, Mark for Review, Clear Response, and
keys 1–4, N, P, M. Nothing is marked right or wrong until you submit; the test submits itself when time runs out, and it is saved if
you close the page (the clock runs only while the test page is open). The result page shows the score, right / wrong / unanswered,
accuracy, a per-subject and per-chapter breakdown (weakest chapters first, each linked to its Practice and Theory), the time spent on
each question, and every question with your answer, the correct answer and the full solution. Past attempts and a chart of your scores
are kept on the Tests page. Questions you have already seen are picked last. Numerical answers have a **±** button, since phone number
pads have no minus key.

**Interactive Lab** (`#/lab`, "Lab" in the top bar): 15 live simulations you can drag and play with, each also embedded in the
matching section of its book chapter ("Try it yourself"): a projectile launcher, a pendulum with live energy bars and
displacement–time graph, superposition and standing waves, a draggable lens ray diagram, Young's double slit, the photoelectric
effect, the hydrogen spectrum, molecules in a box with a piston, an acid–base titration with indicator colours, reaction order and
half-life, the unit circle, secant to tangent, Riemann sums, conics from eccentricity, and dice and probability. Every number they
show comes from the standard formulas (the titration solves the exact charge balance; the pendulum is integrated without the
small-angle shortcut).

**Study progress and rewards** (the level badge in the top bar opens `#/me`): XP for correct answers (+10 / +15 / +25 by level,
once per question), flashcards you know (+3), finished chapters (+50), a perfect chapter (+100), the daily problem (+15), each new
simulation (+5) and +20 for each day you study. Levels from Beginner to IIT Material, a day streak, a run-of-correct-answers
streak, 16 achievements and an 18-week study calendar. The home page shows a greeting, your level, "Continue" to the last chapter
you opened, and a **problem of the day** (the same for everyone on a given date) solved step by step.

**Animations**: pages glide in, blocks rise into view as you scroll, the tab highlight slides between tabs, buttons ripple,
correct answers burst into confetti with floating "+XP", wrong ones shake, flashcards flip (tap) and can be swiped right (knew it)
or left (review again), solutions in the Examples tab can be revealed one step at a time, a reading-progress bar runs along the top
of each book chapter, and the theme switch spreads out in a circle. With "reduce motion" switched on in the operating system all
of this movement is turned off.

**Search** (the magnifier in the top bar, or press `/` anywhere) looks through every chapter title, topic and subtopic, key
concept, formula, solved example and short-answer question. Every word you type must match; results are grouped by kind and each
one opens the exact section, formula or example. The search is kept in the address (`#/search/<words>`), so it can be shared
and the Back button returns to it.

## Run it locally
Open `index.html` in a browser, or run:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000. No internet connection is needed: the math renderer (KaTeX 0.16.9, MIT licence)
is bundled in `vendor/katex/`, and the organic-structure drawer (SmilesDrawer 2.4.1, MIT licence) in `vendor/smiles-drawer/`.
Your "done" progress is saved in the browser you use.

## Live site
The site is published at **https://jee.yatharth.org** from the GitHub repo `YSurolia/jee`.
Every push to `main` runs `.github/workflows/pages.yml`, which deploys the repository root to GitHub Pages
(Settings → Pages → Source: GitHub Actions; custom domain `jee.yatharth.org`, a DNS CNAME record pointing to `ysurolia.github.io`).
You can also re-run it by hand from the repo's Actions tab ("Deploy to GitHub Pages" → Run workflow).

Other free options: drag and drop this folder at https://app.netlify.com/drop

## Add or edit content
Content lives in four places:

1. `js/data/physics.js`, `chemistry.js` and `maths.js`: the chapter index (syllabus, key concepts, formulas, topic-wise examples, short-answer questions). These load with every page.
2. `js/lessons/<subject>/<chapter-id>.js`: one "lesson" per chapter (deep theory, extra examples, practice questions). Each loads only when its chapter is opened.
3. `js/data/outline-physics.js`, `outline-chemistry.js` and `outline-maths.js`: the complete topic and subtopic list of every chapter (see below).
4. `js/book/<subject>/<chapter-id>.js` (optional): a full book chapter with diagrams, listed in `js/book/index.js`. When a chapter has one, its Theory tab shows the book instead of the lesson's short theory.

### Complete syllabus outline (`js/data/outline-*.js`)
Each chapter's outline is a block of plain text: a `#` line for each topic, followed by `-` lines for its subtopics.

```
# Projectile motion @8 >12
- Time of flight, maximum height and horizontal range
- Projectile thrown horizontally from a height
# Doppler effect [A]
- Doppler effect in sound: moving source and moving observer
```

- `[A]` marks something only in the JEE Advanced syllabus, `[M]` something only in JEE Main; no tag means both.
- `@k` links the topic (or subtopic) to topic `k` of the chapter's `syllabus` list, which opens its solved examples.
- `>n` links it to section `n` of the chapter's book chapter, for chapters that have one.
- A whole chapter that is only in JEE Advanced has `adv: true` in its data (see `js/data/chemistry-advanced.js`); chapters without a
  lesson file have `lesson: false`.

### Chapter index (`js/data/*.js`)
Each chapter is one object:

```js
{ id, title, cls: 11 | 12,
  syllabus: [...],                       // topic chips
  concepts: [{ h, body }],               // short notes
  formulas: [...],                       // formula sheet: every entry starts with a short label, "Lens formula: \(...\)"
  examples: [{ topic, level, q, steps: [...], ans }],
  practice: [{ q, ans }] }
```

Every formula needs its label (the text before the first `: ` outside the math); the Formulas tab prints it as a heading
and the formula drill on the Revise tab uses it as the front of the card.

Every syllabus topic has at least one solved example. An example's `topic` must be **exactly** one of the strings in that chapter's
`syllabus` array; tapping a topic chip on the Theory tab jumps to that topic's first example. `level` is `'Main'` or `'Advanced'`.

### Lessons (`js/lessons/<subject>/<chapter-id>.js`)
Each file registers one lesson; the subject and chapter id must match the chapter index:

```js
var R = String.raw;
JEE.lesson('physics', 'kinematics', {
  theory: [
    { h: R`Heading`, body: [R`paragraph`, R`paragraph`],
      analogy: R`...`, points: [R`...`], mistake: R`...`,   // all three optional
      check: { q: R`...`, ans: R`...` } }                     // optional
  ],
  examples: [                       // added to the chapter's examples
    { level: 1, t: 3, q: R`...`, steps: [R`...`], ans: R`...` }
  ],
  practice: [                       // add new questions at the END: saved answers are keyed by position (the tab sorts by level)
    { level: 1, type: 'mcq', q: R`...`, options: [R`A`, R`B`, R`C`, R`D`], correct: 1, solution: R`...` },
    { level: 2, type: 'num', q: R`...`, answer: 24, tol: 0.01, unit: 'm', solution: R`...` }
  ]
});
```

- `level`: 1 = Basic, 2 = JEE Main, 3 = JEE Advanced. On the Examples tab, index examples count as level 2 (`'Main'`) or 3 (`'Advanced'`).
- `t` is the **index** of the topic in the chapter's `syllabus` array (0 = first topic).
- `correct` is the index of the right option (0 = A … 3 = D).
- `tol` is how far a typed numerical answer may be from `answer` and still count as correct.
- If a lesson file is missing, the chapter still works using only its index content.

### PYQs (`js/pyq/<subject>/<chapter-id>.js`)
Real previous-year questions. Only add a question you can check against the official paper, and never put a year on one from memory.

```js
JEE.pyq('physics', 'kinematics', [
  { y: 2018, p: 2, n: 14, t: 2, type: 'num', q: R`...`, answer: 30, tol: 0.01, unit: 'm', solution: R`...` },
  { y: 2020, p: 2, n: 12, t: 7, type: 'multi', q: R`...`, options: [R`A`, R`B`, R`C`, R`D`], correct: [1, 2], solution: R`...` },
  { x: 'M', y: 2024, s: '31 Jan Shift 1', k: '1lsgxnho5', t: 0, type: 'mcq', q: R`...`, options: [...], correct: 0, solution: R`...` }
]);
```

- `y`, `p`, `n`: year, paper and question number (JEE Advanced). For JEE Main use `x: 'M'` and `s`, the session, instead of `p`;
  years before 2013 are shown as AIEEE. `k` is a fixed id, used in place of `n` when the question number is not known.
- `t` is the index of the topic in the chapter's `syllabus` array. `type` is `'mcq'` (one right option), `'multi'` (one or more; `correct` is a
  list in ascending order) or `'num'`.
- Put the number of questions in `js/pyq/index.js`; a chapter that isn't listed there shows "No previous-year questions here yet".
- Answers are saved under `k`, or else the exam, year, paper and question number, so questions can be added or reordered freely.

### Book chapters (`js/book/<subject>/<chapter-id>.js`)
Add the chapter to the list in `js/book/index.js` (for example `'physics/kinematics'`), then create the file:

```js
var R = String.raw, D = JEE.D;
JEE.book('physics', 'kinematics', {
  intro: [R`opening paragraph`, R`...`],
  sections: [
    { h: R`Section heading`, t: [0, 1],          // syllabus topic indices this section covers
      blocks: [
        R`a paragraph (HTML allowed)`,
        { h3: R`Sub-heading` },
        { fig: D.plot({ ... }), cap: R`caption` },          // numbered automatically: Fig. 2.1, 2.2 ...
        { derive: R`Deriving ...`, steps: [R`...`], open: false },   // collapsible derivation
        { ex: { q: R`...`, steps: [R`...`], ans: R`...` } },          // worked "Illustration"
        { table: { head: [R`...`], rows: [[R`...`]] } },
        { analogy: R`...` }, { points: [R`...`] }, { mistake: R`...` },
        { note: R`...`, title: 'Good to know' }, { check: { q: R`...`, ans: R`...` } },
        { tip: R`...` },                                       // "JEE tip" box
        { adv: R`...` },                                       // "JEE Advanced" box (a string or an array of paragraphs)
        { mol: [['CC(=O)O', 'acetic acid'], ['c1ccccc1', 'benzene', 180, 120]], cap: R`...` }  // skeletal structures from SMILES
      ] }
  ],
  summary: [R`...`],                               // "Chapter at a glance"
  refs: [{ t: R`OpenStax ... §1.2 ...`, url: 'https://openstax.org/...' }]   // "Further reading"
});
```

Diagrams come from `js/diagrams.js` (`JEE.D`). Every helper returns an SVG string, so figures work offline and follow the light/dark theme:

- `D.plot({ x, y, fns, param, pts, segs, shade, guides, texts, xticks, yticks, eq })`: graphs in data coordinates (`eq: true` keeps both axes at the same scale)
- `D.svg(w, h, parts)` with `D.line`, `D.arrow`, `D.circle`, `D.rect`, `D.path`, `D.dot`, `D.text`, `D.angle`, `D.ground`, `D.block`, `D.lobe`: free drawings in pixel coordinates
- `D.molecule({ atoms, bonds })` / `D.mol(...)`: Lewis structures and 3-D shapes (bond types 1, 2, 3, `'w'` wedge, `'h'` hashed, `'hb'` hydrogen bond)
- `D.levels({ cols, links })`: energy-level and molecular-orbital diagrams
- `D.row([[svg, 'caption'], ...])`: several small figures side by side
- `mol` blocks (not a `D` helper): skeletal formulas drawn from SMILES strings by SmilesDrawer, which loads only on pages that use them.
  Each entry is `[SMILES, label, width?, height?]`; every structure is drawn at the same bond length, with atom colours that follow the theme.

Colours are keys: `'k'` ink, `'c'` subject colour, `'m'` muted, `'o'` orange, `'b'` blue, `'g'` green, `'r'` red, `'p'` purple. Labels accept `v_0`, `x^2` and `*italic*`.

Write math as LaTeX inside `\( ... \)` (inline) or `\[ ... \]` (display). Strings are wrapped in `R\`...\`` (String.raw), so you can type
single backslashes. Don't use a backtick or `${` inside these strings. A superscript at the start of an expression needs a placeholder: `{}^nC_r`.

## Files
- `LICENSE`: MIT licence for the site's own code and content
- `index.html`: page shell (single-page app with hash routes such as `#/s/physics/kinematics`)
- `js/app.js`: routing, rendering (including the chapter index sidebar), lesson loading, the practice engine, the Revise tab (flashcards and formula drill), site-wide search, the home page, the Lab and progress pages, dark mode, and progress, practice scores and flashcard progress (saved in the browser's localStorage under `jee-done`, `jee-practice`, `jee-cards` and `jee-last`)
- `js/fx.js`: animations and rewards: XP, levels, streaks and achievements (saved under `jee-stats`), confetti, toasts, count-up numbers and reveal on scroll
- `js/tests.js` and `css/tests.css`: mock tests (attempts are saved in localStorage under `jee-tests`; `js/app.js` passes
  `#/tests…` routes to it and shares its helpers as `JEE.app`)
- `js/sims.js`: the 15 simulations (loaded only when one is on screen); `SIMS` in `js/app.js` lists them and the book sections they appear in
- `css/fx.css`: the animation, Lab, progress-page and simulation styles
- `js/lessons/`: one lesson file per chapter (63 in total)
- `js/data/outline-*.js`: the complete topic and subtopic outline of every chapter
- `js/data/chemistry-advanced.js`: the 9 chemistry chapters that are only in JEE Advanced
- `js/book/`: full book chapters with diagrams (`index.js` lists which chapters have one)
- `js/diagrams.js`: the SVG diagram helpers used by the book chapters
- `css/style.css`: styles (light and dark themes, mobile-friendly)
- `vendor/katex/`: local copy of KaTeX so formulas work offline
- `vendor/smiles-drawer/`: local copy of SmilesDrawer (with its MIT licence) for the organic structures
- `js/icons.js`: the Lucide icons used on the home page (ISC licence), stored locally so they work offline

## Licence
MIT: see `LICENSE`. The bundled KaTeX, SmilesDrawer and Lucide icons keep their own licences.

The MIT licence does not cover the text of the previous-year questions in `js/pyq/`, which belongs to the exam bodies (the IITs for JEE
Advanced, NTA for JEE Main) and is reproduced for study. The solutions there are written for this site. The JEE Advanced 2016 to 2023
questions and official answers were taken from [JEEBench](https://github.com/dair-iitd/jeebench) (MIT licence, © 2023 DAIR Group, IIT
Delhi; Arora, Singh and Mausam, EMNLP 2023), with misprints corrected; the few from 2014, 2025 and 2026 come from the official papers.
The JEE Main and AIEEE questions, their session labels and answers were taken from the
[grafite JEE Main question set](https://huggingface.co/datasets/ruh-ai/grafite-jee-mains-qna-no-img), and each answer was checked by
solving the question again.
