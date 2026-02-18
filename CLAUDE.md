# CLAUDE.md

This file provides guidance for AI assistants (including Claude) working in this repository.

## Repository Overview

**Repository:** `nogashac/cludeprojects`
**Purpose:** This is a workspace for AI-assisted development projects.

> This repository was initialized as an empty project. Update this section as the codebase grows.

## Repository Structure

```
cludeprojects/
├── CLAUDE.md          # This file — AI assistant guidance
└── (project files)    # To be added
```

Update this section as the project structure evolves.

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

Until a specific stack is established, follow these general conventions:

- Prefer clarity over cleverness
- Keep functions small and single-purpose
- Use meaningful variable and function names
- Avoid deep nesting — return early or extract functions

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

Document the test framework and test commands here as the project is built out.

**Placeholder:**
```bash
# Run tests (update this command when a test framework is added)
# npm test / pytest / go test ./... / etc.
```

## Environment Setup

Document environment setup steps here as the project grows.

**Placeholder:**
```bash
# Clone and enter the repo
git clone <repo-url>
cd cludeprojects

# Install dependencies (update when applicable)
# npm install / pip install -r requirements.txt / etc.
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

*This CLAUDE.md was generated on 2026-02-18 for an empty repository. Update it as the project evolves.*
