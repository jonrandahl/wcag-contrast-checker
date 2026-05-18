# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## Unreleased

### Added

- Implemented WCAG contrast ratio calculation with luminance-based formula
- Developed hex-to-RGB colour conversion utility for colour input handling
- Set up initial web application structure with Vite dev server, Vitest, and
  Playwright
- Created UI with real-time contrast ratio display and colour input controls
- Implemented CSS-only theme selector supporting System, Light, Dark, and High
  Contrast modes
- Added unit and Playwright end-to-end test suites covering ratio calculations,
  WCAG grading, and UI interactions

### Changed

- Styled WCAG contrast checker component and base layout with token-based design
  system
- Defined global styles, theme tokens, and utility patterns using CSS custom
  properties
- Replaced checkbox theme toggle with radio button selector for multi-mode
  theming
- Tuned pass-colour palette to meet AAA contrast requirements across all theme
  modes
- Migrated from npm to pnpm as the package manager, with strict dependency
  management

### Fixed

- Corrected pass colour contrast ratios to consistently meet AAA standards in
  Light, Dark, and High Contrast themes
