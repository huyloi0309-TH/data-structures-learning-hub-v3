# AGENTS.md — Data Structures Learning Hub (繁體中文 + Tiếng Việt)

This file tells AI coding agents how this project works. Read it fully before changing anything.
This file itself is written in English because it is an instruction file for agents. The website and the README follow the language rules in section 1.

## 1. Project Overview

**Data Structures Learning Hub** is an educational website that helps beginners understand data structures and basic algorithms through visual explanations, interactive demonstrations, real-world examples, and multiple-choice practice.

- **Audience:** beginners with little or no prior knowledge of data structures. Learners read Traditional Chinese, Vietnamese, or both.
- **Language of the website:** every visible text is **bilingual: 繁體中文 (Traditional Chinese) + Tiếng Việt (Vietnamese)**. The learner can switch between `中文`, `Tiếng Việt`, and `中文 + Tiếng Việt` (default: both).
- **Language of documentation:** `README.md` is written in Tiếng Việt. Code comments are in simple English.
- **Content source:** `CauTrucDuLieu_TracNghiem_KhaiNiem.docx` (kept in `tools/source/`). Part A has 127 multiple-choice questions (Chinese original + Vietnamese translation). Part B has 24 theory topics. The source book is "Cấu trúc dữ liệu – dùng ngôn ngữ C".
- **Learning flow:** Learn → Observe → Practice → Test → Review.

### Goals

- Make complex concepts easy to understand.
- Explain *how* and *why* each data structure works.
- Visualize how data is stored, organized, and changed by operations.
- Connect theory with real-world applications.
- Let learners practice with the 127 source questions and review the related theory.
- Keep the architecture expandable so new topics can be added quickly.

## 2. Technology Rules

| Allowed | Not allowed |
|---|---|
| HTML, CSS, vanilla JavaScript (ES modules) | React, Vue, or any framework |
| GitHub, GitHub Pages | Backend, database, build tools for the website |
| Local files in this repository | CDN links, npm packages, external fonts |
| Python and Node scripts in `tools/` (offline, for creating and checking data only) | The website depending on any script at runtime |

- The site must work as a static site on GitHub Pages with no build step. Generated data files are committed to the repository.
- Use **relative paths only** (for example `../assets/css/base.css`). Never start a path with `/`, because GitHub Pages serves the site from a sub-path.
- ES modules need a local server to test. Run `python -m http.server 8000` in the project root and open `http://localhost:8000`.
- **Fonts:** system fonts only. The font stack must include Traditional Chinese fonts: `"Microsoft JhengHei", "PingFang TC", "Noto Sans TC", "Heiti TC"`, then `system-ui, sans-serif`.
- Every HTML page declares `<meta charset="utf-8">`. Every text element carries the correct language: `lang="zh-Hant"` for Chinese and `lang="vi"` for Vietnamese.

## 3. Site Structure

| Area | Path | Purpose |
|---|---|---|
| Home | `index.html` | Introduction, goals, and learning roadmap |
| Learning Modules | `modules/index.html` | List of module groups and their lessons |
| Lessons | `lessons/<slug>.html` | One page per topic (24 topics) |
| Interactive Playground | `playground/index.html` | Free experimenting with structures |
| Practice & Quiz | `practice/index.html` | Practice by module or lesson, and a full mock exam |
| Glossary | `glossary/index.html` | Chinese, Vietnamese, and English terms |

Every page shares the same header navigation: Home, Modules, Playground, Practice, Glossary, plus the language switcher.

## 4. Folder Structure

```
data-structures-learning-hub-v3/
├── AGENTS.md
├── CLAUDE.md                 # contains only: @AGENTS.md
├── README.md                 # in Tiếng Việt
├── .gitignore
├── index.html
├── modules/index.html
├── lessons/
│   ├── _template.html        # copy this for every new lesson
│   └── <slug>.html           # small stub, content comes from data
├── playground/index.html
├── practice/index.html
├── glossary/index.html
├── assets/
│   ├── css/
│   │   ├── base.css          # variables, reset, typography
│   │   ├── layout.css        # header, footer, grid
│   │   ├── components.css    # buttons, cards, quiz, visual boxes
│   │   └── lesson.css        # lesson page styles
│   ├── js/
│   │   ├── structures/       # pure logic, no DOM (queue.js, sorting.js)
│   │   ├── visuals/          # rendering and animation (queue-view.js)
│   │   ├── lesson/           # renderer.js (builds a lesson from data), sims.js (simulation registry)
│   │   ├── pages/            # per-page wiring (modules-page.js)
│   │   └── shared/           # nav.js, lang.js, dom.js, quiz.js, progress.js, step-player.js
│   └── data/
│       ├── i18n.js           # bilingual UI strings
│       ├── lessons.js        # lesson registry (generated from tools/topic-map.json)
│       ├── glossary.js       # glossary terms
│       ├── topics/           # one theory file per topic (recursion.js)
│       ├── quizzes/          # one quiz file per topic (recursion-quiz.js)
│       └── code/             # Code Lab C topics & exercises (factorial.js, index.js)
├── code-lab/                 # Code Lab (index.html, topic.html, exam.html)
└── tools/                    # offline scripts, never loaded by the website
    ├── source/               # the original .docx
    ├── extract-docx.py       # docx → tools/generated/ (raw.txt, questions.json, topics.json)
    ├── build-data.py         # generated JSON + topic-map.json → lessons.js, quiz files, lesson stubs
    ├── topic-map.json        # question → topic mapping (by source page)
    ├── answers.json          # AI-made answers and explanations
    ├── verify-answers.mjs    # checks computed answers by simulation
    ├── verify-code.mjs       # compiles Code Lab C topics & variants with GCC
    ├── test-codelab.mjs      # unit tests for Code Lab matching & exam pool
    ├── check-data.mjs        # validates registry, quizzes, Code Lab, bilingual fields
    ├── check-links.mjs       # validates paths and rule violations
    └── data-issues.md        # errors and doubts found in the source
```

### Naming rules

- All file and folder names are lowercase English with hyphens: `linked-list.html`, `linked-list-view.js`.
- A topic uses the same slug everywhere. Example for `binary-search-tree`:
  - `lessons/binary-search-tree.html`
  - `assets/data/topics/binary-search-tree.js`
  - `assets/data/quizzes/binary-search-tree-quiz.js`
- **Exception for shared logic:** when several topics share one algorithm family, one file may serve the whole family and is named after the family (for example `structures/sorting.js` serves the four sorting lessons, `visuals/array-view.js` serves sorting and searching). Do not duplicate code between topics.
- JavaScript: `camelCase` for variables and functions, `PascalCase` for classes.
- CSS classes: lowercase with hyphens (`.visual-box`, `.quiz-option`).

## 5. Learning Scope

Version 1 covers **6 modules and 24 lessons**, matching the source file.

| Module | Lessons (slug) | Source questions |
|---|---|---|
| Recursion 遞迴 / Đệ quy | `recursion`, `recursive-function`, `factorial`, `fibonacci`, `gcd`, `tower-of-hanoi` | 19 |
| Queue 佇列 / Hàng đợi | `queue`, `array-queue` | 16 |
| List 串列 / Danh sách | `list`, `array-vs-list`, `dynamic-memory`, `linked-list` | 13 |
| Tree 樹 / Cây | `tree`, `tree-representation`, `binary-tree` | 21 |
| Sorting 排序 / Sắp xếp | `sorting-overview`, `bubble-sort`, `selection-sort`, `insertion-sort`, `quick-sort` | 22 |
| Searching 搜尋 / Tìm kiếm | `searching-overview`, `sequential-search`, `binary-search`, `binary-tree-search` | 36 |

Out of scope for V1 (do not add without being asked): Stack lesson, Graph, Heap, Trie, Hash Table, DSU, Segment Tree.

### Second Subject: Computer Network (`networks/`, `assets/data/networks/`)

- **Scope:** 13 chapters (`ch01`–`ch15`, excluding `ch04` and `ch06` per source `1151_ComputerNetwork_OnThi.docx`), 105 concepts, and 293 multiple-choice questions.
- **Answer & wording rule:** When the source file provides an original answer key, **that original key is the standard**; AI only adds a neutral note if textbook text differs and **never overrides the source answer**. Keep Traditional Chinese, Vietnamese, and English terms as written in the source. Printing-defect questions (`ch01` Q11, `ch07` Q17) keep `needsReview: true` and `reviewNote`.
- **Progress isolation:** `localStorage` uses the `net:` prefix (`net:quiz-progress-v1`) so it never collides with Data Structures progress.

### Implementation status

Update this table whenever a lesson is finished. The website reads `assets/data/lessons.js`, which is **generated** from `tools/topic-map.json` by `python tools/build-data.py`. Change a lesson's status in `topic-map.json`, run the script, then update this table.

| Module | Status |
|---|---|
| Project skeleton, navigation, language switcher, data tools (M0) | Done |
| Recursion (6 lessons) | Done |
| Queue (2 lessons) | Done |
| List (4 lessons) | Done |
| Tree (3 lessons) | Done |
| Sorting (5 lessons) | Done |
| Searching (4 lessons) | Done |
| Full mock exam, glossary, playground (M4) | Done |
| Code Lab (18 C topics, 90 exercises, exam) | Done |
| Computer Network (13 chapters, 105 concepts, 293 questions) | Done |

Statuses: `Not started` → `Planned` → `In progress` → `Done`. A lesson is `Done` only after the checklist in section 11 passes.

**Rule:** a site with many entries that mostly do not work is a failure. Lessons that are not built yet must appear as "Coming soon", never as a broken page.

## 6. Lesson Page Structure

Every lesson page must follow `lessons/_template.html` and contain these sections **in this order**:

1. **Concept Explanation:** What is it? What problem does it solve? What is its core rule?
2. **Visual Explanation:** a diagram of how the data is organized.
3. **Step-by-step Animation:** each operation shown one step at a time, with a short text caption for each step.
4. **Interactive Operations:** buttons and inputs so the learner can try operations.
5. **Real-world Applications:** two to four concrete examples.
6. **Practice & Knowledge Check:** at least 3 quiz questions with feedback after each answer.
7. **Footer navigation:** Previous lesson, Back to Modules, Next lesson.

Each lesson also lists its time and space complexity for the main operations, and shows its source pages (for example `tr.211–217`).

Purely conceptual lessons (for example `dynamic-memory`, `sorting-overview`, `searching-overview`) use a diagram plus the step player on a worked example for sections 3 and 4. They must still have controls the learner can use.

## 7. Design Rules

- Priority: visual learning, simplicity, clarity, easy navigation.
- Define all colors, spacing, and font sizes as CSS variables in `base.css`. Do not hard-code colors in other files.
- Layout is centered, with content width up to 960px, and must work on mobile screens.
- Use system fonts (see section 2), body text 16px, line height 1.6. Chinese text must stay readable at the same size.
- **Language switcher:** a control in the header with three modes (`中文`, `Tiếng Việt`, `中文 + Tiếng Việt`). The choice is saved in `localStorage` and applied on every page. In "both" mode, Chinese appears first and Vietnamese below or beside it, with a clear visual difference.
- Use color and shape consistently in visuals: the same color for the "active/top" element, another for "highlighted", another for "error".
- Each animation must have Play/Next/Reset controls, or step buttons, so learners can follow at their own pace.
- Text must have enough contrast; interactive elements must be reachable with the keyboard and have visible focus.
- Do not use inline `style` attributes or inline `onclick` handlers.

## 8. Code Rules

- **Separate logic from display.** Files in `structures/` implement the data structure only and never touch the DOM. Files in `visuals/` draw the state. Files in `pages/` connect buttons to both.
- Data structure operations must be **correct** first: check empty and full cases, return clear results, and never silently fail.
- Visuals must match the real behavior. Example: a queue adds at the rear and removes from the front. Never draw something that breaks the rule of the structure.
- Keep files short and functions small. Add a short comment above each non-obvious function.
- Do not duplicate code between topics. Put shared behavior in `assets/js/shared/`.
- **Content lives in data, not in HTML.** Quiz, glossary, lesson text, and UI strings live in `assets/data/`.
- **Bilingual data format.** Every learner-visible string is an object `{ zh: "…", vi: "…" }`. A string with only one language is a data error. Code identifiers, numbers, and code samples may be shared by both languages (use a plain string or the same text in both fields).
- Never put visible text in HTML except through `data-i18n` keys that point to `assets/data/i18n.js`.

### Quiz data format

```js
{
  id: "rec-008",                   // chapter prefix + number
  topic: "factorial",              // lesson slug
  page: 221,                       // source page, or null
  source: "book",                  // "book" = from the docx, "ai" = written by the AI
  question: { zh: "…", vi: "…" },
  code: "int f(int n){…}",         // optional, plain text
  options: [ { zh: "…", vi: "…" } /* 4 options, A to D */ ],
  answer: 2,                       // index of the correct option
  explanation: { zh: "…", vi: "…" },
  confidence: "high",              // "high" | "medium" | "low"
  needsReview: false               // true for blurry pages (⚠) and source errors
}
```

### Answers and explanations (AI-made)

The source has **no answer key**. The AI creates answers and explanations and makes the final decision. There is no manual review step. To keep this honest:

- Computed and trace questions (factorial, Fibonacci, GCD call count, Tower of Hanoi, queue operations, sorting passes, tree traversal, search comparisons) must be **verified by simulation** with `tools/verify-answers.mjs`. A mismatch must be fixed before the data is used.
- Concept questions and blurry (⚠) questions are decided by the AI from the source theory. If the question text is incomplete, state the assumption in the explanation and set `confidence: "low"`.
- Errors in the source (wrong function name, extra option line) are recorded in `tools/data-issues.md`. The explanation says which reading was used.
- The quiz page shows a small note: "答案與解析由 AI 產生 / Đáp án và lời giải do AI tạo".
- Questions written by the AI (to reach at least 3 per lesson) use `source: "ai"`.

## 9. Workflow: Adding a New Lesson

When asked to add a topic, follow these steps in order:

1. Read this file and check the status table in section 5.
2. **Explain the plan first** (what files will be created and what the lesson will show) and wait for approval on larger topics.
3. Copy `lessons/_template.html` to `lessons/<slug>.html`.
4. Write or check the logic in `structures/` and test it with Node.
5. Create the visual in `visuals/` and register the simulation in `lesson/sims.js`.
6. Write the topic content in `assets/data/topics/<slug>.js` following section 6, in both languages, in **original wording**.
7. Add quiz data in `assets/data/quizzes/<slug>-quiz.js` (at least 3 questions, all with answers and explanations).
8. Set the lesson status in `tools/topic-map.json` and run `python tools/build-data.py`. The modules page and Previous/Next links use the generated registry `assets/data/lessons.js`.
9. Add new terms to `assets/data/glossary.js`.
10. Update the status table in section 5.
11. Run the checklist in section 11 (`tools/check-data.mjs`, `tools/verify-answers.mjs`, `tools/check-links.mjs`, and a browser check).
12. Report which files were created or changed.

## 10. AI Behavior Rules

1. Do not change the project goal or scope without being asked.
2. Do not build the whole website in one step. Work in small parts (milestones M0 to M4). Stop for review after M0 and M1.
3. Explain what a feature does before implementing it.
4. Prefer readable, maintainable code over clever code.
5. Do not create visuals that contradict how the data structure really works.
6. Test each feature after building it.
7. Do not delete or overwrite existing content before checking what it affects. The folders `data-structures-learning-hub` (v1) and `data-structures-learning-hub-v2` are older projects: do not modify them.
8. For a major architecture change, explain the reason and wait for approval.
9. Website text is bilingual (繁體中文 + Tiếng Việt), simple and clear in both languages. Use standard Traditional Chinese terms (not Simplified).
10. Questions and options come from the user's source file and may be reused. Theory explanations must be **written in new words**, not copied from the book or other websites.
11. If a request is unclear or conflicts with this file, ask instead of guessing.
12. Do not add libraries, frameworks, or external links that were not approved.
13. Never claim a page works unless it was really opened in a browser or the logic was run. Say clearly what was and was not verified.

## 11. Done Checklist

Before saying a task is finished, confirm every item:

- [ ] File names and folders follow section 4.
- [ ] The lesson follows `_template.html` and the section order in section 6.
- [ ] Every operation works, including empty-structure cases (for example dequeue on an empty queue).
- [ ] The visual matches the real behavior of the structure.
- [ ] Every visible string has both `zh` and `vi`, and Chinese text displays correctly.
- [ ] The language switcher works on the page and the choice is remembered.
- [ ] The quiz works, shows feedback, and every question has an answer and an explanation.
- [ ] Computed answers pass `tools/verify-answers.mjs`.
- [ ] The lesson is registered in `lessons.js`, and Previous/Next links work.
- [ ] No broken links, no absolute paths, no console errors.
- [ ] The page is readable on a mobile screen.
- [ ] The status table in this file is updated.
- [ ] A summary of changed files was given to the user.

## 12. Git and Deployment

- Hosting: GitHub Pages, branch `main`, root folder.
- Commit messages are short and in English, for example `Add recursion module` or `Fix queue animation`.
- Make one commit per finished milestone or feature. Commit locally; push only when the user asks.
- Never commit secrets, API keys, or personal data.
