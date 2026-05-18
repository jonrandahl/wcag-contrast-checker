# WCAG Contrast Checker

A Pen created on CodePen.

Original URL: [https://codepen.io/editor/jonrandahl/pen/019e25b8-38f8-75b4-bd36-204689d0cba7/3d1e714ab4f7316dfdcd622a903a3eb0](https://codepen.io/editor/jonrandahl/pen/019e25b8-38f8-75b4-bd36-204689d0cba7/3d1e714ab4f7316dfdcd622a903a3eb0).

## Testing

This project includes both unit tests and end-to-end tests.

- Unit tests validate contrast maths and WCAG grading logic.
- End-to-end tests validate the user interface behaviour using Playwright.

### Commands

Run all tests:

```bash
pnpm test
```

Run unit tests only:

```bash
pnpm run test:unit
```

Run Playwright end-to-end tests only:

```bash
pnpm run test:e2e
```

Run Playwright in UI mode:

```bash
pnpm run test:e2e:ui
```
