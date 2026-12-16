# UI / UX Audit ("Before" Baseline)

Audited at **1280×800**, **768×1024**, and **375×812** across all pages (`index`, `modules`, `lessons/*`, `quiz`, `code-lab/*`, `networks/*`, `playground`, `glossary`). Representative screenshots are saved in [docs/ui-review/before/](ui-review/before/).

## Key Issues Identified

1. **Oversized multi-row sticky header (no mobile drawer)**
   - Inline bilingual labels (`中文 · Tiếng Việt`) wrap the top nav into 3 rows at 1280px, 4 rows at 768px, and **7 rows (~380px tall)** at 375px, consuming nearly half the mobile viewport and clipping headings on scroll.
2. **Color clutter, rainbow accents, and gradient banners**
   - Saturated purple-indigo gradient hero (`index.html`), 6 different rainbow module top-borders + emoji pills (`modules/index.html`), and an abrupt teal-vs-purple clash on `networks/*`.
   - `networks/review.html` uses a bright mint-green card fill that reduces contrast and feels jarring.
3. **Emoji inconsistency**
   - Mixed emojis (`🔁 🚶 📋 🌳 ↕️ 🔍 ⌨ 🌐 ⚠`) instead of a unified stroke SVG icon system.
4. **Mobile horizontal overflow (375×812)**
   - `lessons/factorial.html` warning badge (`⚠ 內容不完整...`) and `networks/index.html` trigger horizontal page overflow at 375px.
5. **Bilingual typography & density**
   - Chinese and Vietnamese text share nearly identical size and weight in dual-language mode, reducing scannability.
   - Long bilingual pill buttons wrap awkwardly onto two lines on narrow screens.
   - Raw inline backticks (`` `n <= 1` ``) render literally in some annotations and explanations.
6. **Code blocks & quiz presentation**
   - C code blocks lack syntax highlighting and dark-theme support.
   - Quiz result breakdown lacks a visual score ring, and option states rely heavily on flat borders rather than unified icon + color + label feedback.
   - No dark theme (`prefers-color-scheme`) and no dedicated `print.css`.
