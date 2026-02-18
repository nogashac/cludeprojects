# CLAUDE.md

This file provides guidance for AI assistants (including Claude) working in this repository.

## Repository Overview

**Repository:** `nogashac/cludeprojects`
**Purpose:** A simple frontend Todo web application — no build tools, no framework dependencies.
**Stack:** Vanilla HTML, CSS, JavaScript with `localStorage` persistence.

## Repository Structure

```
cludeprojects/
├── CLAUDE.md          # This file — AI assistant guidance
├── index.html         # App entry point and markup
├── style.css          # All styles
└── app.js             # All application logic
```

### Key files

| File | Responsibility |
|---|---|
| `index.html` | Page structure, form, filter buttons, todo list container |
| `style.css` | Layout, component styles, responsive design |
| `app.js` | State management, DOM rendering, localStorage persistence |

## Development Workflow

### Branching Strategy

- **Main branch:** `main` (or `master`) — stable, deployable code
- **Feature branches:** `feature/<description>` — new features
- **Fix branches:** `fix/<description>` — bug fixes
- **Claude branches:** `claude/<task-id>` — AI-assisted work sessions

### Git Commit Conventions

Use clear, descriptive commit messages:

```
<type>: <short summary>

<optional body explaining why, not what>
```

**Types:** `feat`, `fix`, `docs`, `refactor`, `test`, `chore`

**Examples:**
```
feat: add user authentication module
fix: resolve null pointer in data parser
docs: update CLAUDE.md with project structure
```

### Pull Requests

- Keep PRs focused — one feature or fix per PR
- Include a summary of what changed and why
- Reference related issues when applicable

## AI Assistant Instructions

### General Guidelines

1. **Read before writing.** Always read existing files before modifying them. Understand the existing code style and patterns.
2. **Minimal changes.** Only make changes directly requested or clearly necessary. Avoid scope creep.
3. **No unnecessary files.** Do not create new files unless required. Prefer editing existing ones.
4. **No speculative features.** Do not add logging, error handling, or abstractions for hypothetical future scenarios.
5. **No unused code.** Delete rather than comment out unused code.

### Code Style

- Prefer clarity over cleverness
- Keep functions small and single-purpose — each function does one thing
- Use meaningful variable and function names
- Avoid deep nesting — return early or extract functions
- No frameworks — stay with vanilla JS, HTML, CSS unless explicitly asked to add a dependency

### App Architecture

The app uses a simple unidirectional flow:

```
user action → update todos[] → save() → render()
```

- `todos` is the single source of truth (an array in memory, synced to `localStorage`)
- `render()` is always called after any state mutation — it rebuilds the DOM from scratch
- No virtual DOM, no reactive system — keep it simple

### When Adding New Files

- Place files in logical directories matching the project's existing structure
- Match the naming conventions (snake_case, camelCase, PascalCase) already in use
- Do not add boilerplate comments or docstrings to code you did not write

### Security

- Never hardcode secrets, credentials, or API keys
- Do not commit `.env` files or files containing sensitive data
- Validate all external inputs at system boundaries
- Follow OWASP Top 10 guidelines when writing web code

## Testing

No test framework is set up yet. The app can be tested manually by opening `index.html` directly in a browser — no server required.

```bash
# Open locally (macOS)
open index.html

# Open locally (Linux)
xdg-open index.html
```

Add a test framework (e.g. Vitest, Jest) only if explicitly requested.

## Environment Setup

No build step or dependencies required.

```bash
# Clone the repo
git clone <repo-url>
cd cludeprojects

# Open the app
open index.html
```

## Key Conventions Summary

| Convention | Rule |
|---|---|
| Branch names | `feature/`, `fix/`, `claude/` prefixes |
| Commit messages | `type: short summary` format |
| Code changes | Only what is asked or necessary |
| Secrets | Never committed to the repo |
| Unused code | Deleted, not commented out |

---

*Last updated: 2026-02-18*
