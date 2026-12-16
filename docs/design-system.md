# Design System — Data Structures & Computer Network Learning Hub

## 1. Design Tokens (`assets/css/tokens.css`)

All colors, typography, spacing, radii, shadows, and motion timings are defined in `assets/css/tokens.css`. No other CSS file hard-codes hex colors.

### Color Palette

| Role | Light Theme (`:root`) | Dark Theme (`[data-theme="dark"]`) |
|---|---|---|
| Page background (`--color-bg`) | `#faf8f4` (Warm Ivory) | `#0b1020` (Deep Ink Navy) |
| Card surface (`--color-surface`) | `#ffffff` | `#121a2e` |
| Alt surface (`--color-surface-alt`) | `#f3efe6` | `#18223a` |
| Primary text (`--color-text`) | `#14171f` | `#f4f1ea` |
| Muted text (`--color-muted`) | `#4b5565` | `#a3adc2` |
| Border (`--color-border`) | `#e2ddd2` | `#25304d` |
| Primary accent (`--color-primary`) | `#0f766e` (Deep Teal) | `#2dd4bf` (Teal) |
| Secondary accent (`--color-accent`) | `#9a6b1f` (Champagne Gold) | `#e5b869` (Gold) |
| Correct / Active (`--color-active`) | `#15803d` | `#4ade80` |
| Warning / Highlight (`--color-highlight`) | `#b45309` | `#fbbf24` |
| Error (`--color-error`) | `#b91c1c` | `#f87171` |

### Typography

- **Sans stack (`--font-sans`)**: `"PingFang TC", "Microsoft JhengHei", "Noto Sans TC", "Heiti TC", system-ui, -apple-system, sans-serif`
- **Monospace stack (`--font-mono`)**: `ui-monospace, "Cascadia Code", "Fira Code", Consolas, monospace`
- **Scale**: `0.78rem` (`--text-xs`) → `0.875rem` (`--text-sm`) → `1rem` (`--text-base`) → `1.125rem` (`--text-lg`) → `1.35rem` (`--text-xl`) → `1.75rem` (`--text-2xl`) → `2.25rem` (`--text-3xl`)
- **Bilingual hierarchy**: Traditional Chinese (`.zh`) renders at full contrast (`line-height: 1.8`, `font-weight: 500`); Vietnamese (`.vi`) renders slightly smaller (`0.93em`) and softer (`--color-muted`, `line-height: 1.6`).

### Spacing, Radii & Motion

- **Spacing**: 4/8px scale (`4px`, `8px`, `16px`, `24px`, `40px`, `64px`).
- **Container**: `--container-max: 1120px`, `--prose-max: 70ch`, `--touch-size: 44px`.
- **Radii**: `8px` (`--radius-sm`), `12px` (`--radius-md`), `16px` (`--radius-lg`), `999px` (`--radius-pill`).
- **Motion**: `--dur-fast: 150ms`, `--dur-med: 240ms`, `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`. Disabled automatically under `prefers-reduced-motion: reduce`.

## 2. Shared Components

- **Theme Switcher (`theme-init.js` + `theme.js`)**: Sets `data-theme` in `<head>` before first paint (zero FOUC), defaults to `prefers-color-scheme`, persists in `localStorage` (`dshub-theme`), updates `<meta name="theme-color">`, paired with SVG favicon (`assets/img/favicon.svg`).
- **Language Switcher (`lang.js` + `dom.js` + `i18n.js`)**: 4-mode segmented control (`中+越`, `中文`, `Việt`, `EN`), with `EN` translating all UI chrome while preserving source-accurate `zh`/`vi` quiz & textbook content.
- **Lesson Reading Bar & Sticky TOC (`lesson/renderer.js` + `lesson.css`)**: Top 3px scroll progress bar, wide-screen sticky 6-section outline (`>= 1060px`), and accent left-bordered Definition callouts.
- **Code Lab Frame & Segmented Modes (`code-lab-topic.js` + `code-lab.css`)**: Compact topic header, pill segmented mode tabs, and `.cl-code-head` bar with filename + Copy button.
- **SVG Icon Sprite (`assets/img/icons.svg`)**: 18 thin-stroke icons (`#i-home`, `#i-book`, `#i-code`, `#i-play`, `#i-check`, `#i-glossary`, `#i-network`, `#i-sun`, `#i-moon`, `#i-menu`, `#i-close`, `#i-alert`, `#i-recursion`, `#i-queue`, `#i-list`, `#i-tree`, `#i-sorting`, `#i-searching`).
- **C Syntax Highlighter (`assets/js/shared/c-highlight.js`)**: Pure DOM tokenizer for keywords, types, preprocessor directives, strings, numbers, and comments.
- **Print Stylesheet (`assets/css/print.css`)**: Clean black-on-white output hiding navigation, buttons, and toolbars.
