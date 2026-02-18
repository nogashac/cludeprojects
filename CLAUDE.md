# CLAUDE.md

This file provides guidance for AI assistants (including Claude) working in this repository.

## Repository Overview

**Repository:** `nogashac/cludeprojects`
**Purpose:** A frontend Todo web application with dark mode, tags, due dates, drag-to-reorder, PWA support, and an optional Node.js sync backend.
**Stack:** Vanilla HTML, CSS, JavaScript — no build tools, no framework dependencies.

## Repository Structure

```
cludeprojects/
├── CLAUDE.md          # This file — AI assistant guidance
├── index.html         # App entry point and markup
├── style.css          # All styles (CSS custom properties for theming)
├── todo-core.js       # Pure state functions — no DOM, fully testable
├── app.js             # UI layer (depends on todo-core.js)
├── manifest.json      # PWA manifest
├── sw.js              # Service worker (offline caching)
├── server.js          # Optional Node.js REST backend (no npm needed)
├── todos.json         # Created by server.js at runtime — do not commit
└── tests/
    └── index.html     # Browser-based unit tests for todo-core.js
```

### Key files

| File | Responsibility |
|---|---|
| `index.html` | Page structure, form with due-date/tags, filter buttons |
| `style.css` | CSS custom properties, light/dark themes, animations |
| `todo-core.js` | Pure functions: `addTodo`, `toggleTodo`, `deleteTodo`, `editTodo`, `clearCompleted`, `reorderTodos`, `filterTodos`, `getAllTags`, `isOverdue`, `formatDate`, `parseTags`, `ensureOrder` |
| `app.js` | DOM rendering, event wiring, storage, theme, service worker registration |
| `server.js` | `GET /api/todos` and `PUT /api/todos` backed by `todos.json` |

## App Architecture

### Data flow (unidirectional)

```
user action → pure function (todo-core.js) → update todos[] → save() → render()
```

- `todos` is the single source of truth — an in-memory array synced to `localStorage` and (optionally) the backend.
- `render()` is called after every mutation; it rebuilds the list from scratch.
- No virtual DOM, no reactive system — keep it simple.

### Todo data model

```js
{
  id:        number,    // Date.now() at creation time
  text:      string,    // todo text
  completed: boolean,
  dueDate:   string,    // ISO date "YYYY-MM-DD" or ""
  tags:      string[],  // lowercase tag names
  order:     number     // for drag-and-drop ordering
}
```

### Storage strategy

The app tries the backend first (1.5 s timeout), then falls back to `localStorage`. Both are always kept in sync on every save.

### Script loading order

`index.html` loads scripts in this order:
1. `todo-core.js` — defines pure functions in global scope
2. `app.js` — uses those functions, wires up the DOM

## Features

| Feature | How it works |
|---|---|
| Add todos | Form submit; optional due date + comma-separated tags |
| Complete todos | Checkbox; strikethrough + dimmed text |
| Delete todos | `✕` button (visible on hover); slides out with animation |
| Edit todos | Double-click the label; `Enter` to save, `Escape` to cancel |
| Filter by status | All / Active / Completed buttons |
| Filter by tag | Tag pills in header filter area; click to toggle |
| Drag to reorder | HTML5 drag-and-drop; swaps `order` values |
| Due dates | Displayed below text; highlighted red if overdue |
| Dark mode | CSS custom properties; toggles with 🌙/☀️; respects `prefers-color-scheme`; persisted to `localStorage` |
| Animations | Fade-in on add, slide-out on delete |
| Keyboard shortcut | Press `/` anywhere (not in an input) to focus the add field |
| PWA | `manifest.json` + `sw.js`; installs on mobile, works offline |
| Backend sync | `node server.js` → REST API on port 4000; app auto-detects |

## Development Workflow

### Running locally

```bash
# No build step — open directly or serve statically
python3 -m http.server 3000
# → http://localhost:3000
```

### Running the backend

```bash
node server.js
# → API at http://localhost:4000/api/todos
# The frontend auto-detects and syncs to it
```

### Running tests

```bash
python3 -m http.server 3000
# → open http://localhost:3000/tests/
```

Or open `tests/index.html` directly in a browser (file:// works because the tests only load `todo-core.js` with no fetch calls).

### Branching strategy

- **Main branch:** `main` — stable code
- **Feature branches:** `feature/<description>`
- **Fix branches:** `fix/<description>`
- **Claude branches:** `claude/<task-id>` — AI-assisted sessions

### Git commit conventions

```
<type>: <short summary>
```

**Types:** `feat`, `fix`, `docs`, `refactor`, `test`, `chore`

## AI Assistant Instructions

### General guidelines

1. **Read before writing.** Always read existing files before modifying them.
2. **Minimal changes.** Only make changes directly requested or clearly necessary.
3. **No unnecessary files.** Prefer editing existing files over creating new ones.
4. **No speculative features.** Do not add logging, abstractions, or error handling for hypothetical scenarios.
5. **No unused code.** Delete rather than comment out.

### Code style

- Clarity over cleverness
- Small, single-purpose functions
- `todo-core.js` must stay pure — no DOM, no fetch, no side effects
- No frameworks — stay with vanilla JS, HTML, CSS unless explicitly asked
- CSS uses custom properties for all colors; add new color tokens to both `:root` and `[data-theme="dark"]`

### When adding new features

1. If the logic is pure (no DOM), add it to `todo-core.js` and write a test in `tests/index.html`.
2. Wire up the DOM in `app.js`.
3. Style in `style.css` using existing custom properties.

### Security

- Never hardcode secrets, credentials, or API keys
- Do not commit `todos.json` (runtime data file)
- Validate all external inputs at system boundaries
- Follow OWASP Top 10 guidelines

## Key Conventions Summary

| Convention | Rule |
|---|---|
| Branch names | `feature/`, `fix/`, `claude/` prefixes |
| Commit messages | `type: short summary` format |
| Pure logic | Always in `todo-core.js`, never in `app.js` |
| CSS colors | CSS custom properties only — no hardcoded hex in rules |
| Code changes | Only what is asked or necessary |
| Secrets / data | Never committed to the repo |

---

*Last updated: 2026-02-18*
