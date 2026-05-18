# Contributing to WCAG Contrast Checker

This guide covers the development workflow for the WCAG Contrast Checker project.

## Getting Started

After cloning the repository:

### Install Dependencies

```sh
pnpm install
```

This installs all required development tools and dependencies via pnpm.

## Development Workflow

### Available Commands

- `pnpm run dev` — Start the Vite development server with hot reload
- `pnpm run build` — Build the application for production
- `pnpm run preview` — Preview the production build locally
- `pnpm test` — Run all tests (unit and end-to-end)
- `pnpm run test:unit` — Run Vitest unit tests
- `pnpm run test:e2e` — Run Playwright end-to-end tests
- `pnpm run test:e2e:ui` — Run Playwright tests in interactive UI mode

### Project Structure

- `index.html` — Application entry point
- `script.js` — Main application logic
- `style.css` — Global styles
- `scripts/` — Modular JavaScript utilities
  - `contrast.js` — WCAG contrast ratio calculation
  - `main.js` — Application bootstrap and event handling
  - `utils.js` — Helper functions
- `styles/` — Modular CSS
  - `base.css` — Theme tokens and design system
  - `component.css` — Reusable component styles
  - `patterns.css` — Layout and pattern utilities
  - `utilities.css` — Utility classes
- `tests/` — Test suites
  - `unit/` — Vitest unit tests
  - `e2e/` — Playwright end-to-end tests

## Testing

Before committing, run the full test suite:

```sh
pnpm test
```

Tests validate:

- **Unit tests** — Contrast calculation accuracy, WCAG grading logic, colour
  conversion
- **End-to-end tests** — User interactions, theme switching, real-time UI
  updates, accessibility across themes

If a test fails, the output will indicate which test and why. Use
`pnpm run test:e2e:ui` to debug end-to-end tests interactively.

## Code Standards

- Use **British English** spelling and phrasing (colour, not color; organise, not
  organize)
- Write **semantic HTML** with proper ARIA labels where needed
- Use **CSS custom properties** for design tokens
- Keep **JavaScript functional** where possible, avoiding unnecessary state
- Test **new features** with both unit and end-to-end tests

## Before You Commit

1. Run `pnpm test` and ensure all tests pass
2. Review your changes align with the project's British English and accessibility
   standards
3. Update [CHANGELOG.md](CHANGELOG.md) with a concise entry describing what you
   changed (see [Keep a Changelog](https://keepachangelog.com/) format)
4. Commit with a clear, conventional commit message (e.g. `feat(theme): add
   custom mode`, `fix(contrast): correct AAA ratio`)

## Project Status

This is a pre-release project. For version history and planned changes, see
[CHANGELOG.md](CHANGELOG.md).
