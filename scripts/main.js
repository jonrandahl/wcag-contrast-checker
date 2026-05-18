/**
 * @fileOverview DOM wiring, event handling and result rendering
 * for the WCAG Contrast Checker tool.
 * Imports calculation utilities from contrast.js and depends on
 * the HTML structure defined in the pen.
 */

import { contrastRatio, wcagLevel } from './contrast.js';

// DOM references
const foregroundPicker = document.getElementById('foreground-picker');
const foregroundHex = document.getElementById('foreground-hex');
const backgroundPicker = document.getElementById('background-picker');
const backgroundHex = document.getElementById('background-hex');
const swapButton = document.querySelector('button[aria-label="Swap foreground and background colours"]');
const preview = document.querySelector('.preview');
const output = document.querySelector('output');
const wcagReference = document.getElementById('wcag-reference');

/**
 * Normalises a hex colour string, ensuring it has a # prefix.
 * Acts as a second validation layer after the HTML pattern attribute.
 * Returns null for values that cannot be normalised, allowing
 * callers to bail early without penalising the user.
 * @param {string} hex - A raw hex colour string, with or without # prefix.
 * @returns {string|null} A normalised hex string with # prefix, or null if invalid.
 */
const normaliseHex = hex => {
  if (/^#[0-9A-Fa-f]{6}$/.test(hex)) return hex;
  if (/^[0-9A-Fa-f]{6}$/.test(hex)) return `#${hex}`;
  return null;
};

/**
 * Updates the CSS custom properties on the preview element
 * so the colour combination is reflected instantly as the user picks.
 * @param {string} fg - The foreground hex colour.
 * @param {string} bg - The background hex colour.
 * @returns {void}
 */
const updatePreview = (fg, bg) => {
  preview.style.setProperty('--preview-fg', fg);
  preview.style.setProperty('--preview-bg', bg);
};

/**
 * Builds and injects the contrast results into the output element
 * as a definition list, pairing each text category with its WCAG level
 * and required ratio. Uses createElement throughout to keep data and
 * markup separate. Links open the WCAG reference in the footer on click.
 * Smooth scroll behaviour is suppressed when prefers-reduced-motion is set.
 * @param {number} ratio - The calculated contrast ratio.
 * @returns {void}
 */
const renderResults = ratio => {
  output.innerHTML = '';

  const dl = document.createElement('dl');

  // Contrast ratio
  const ratioTerm = document.createElement('dt');
  ratioTerm.textContent = 'Contrast ratio';

  const ratioDef = document.createElement('dd');
  ratioDef.textContent = `${ratio}:1`;

  dl.appendChild(ratioTerm);
  dl.appendChild(ratioDef);

  // Compute levels once so each result can reference the correct anchor
  const normalLevel = wcagLevel(ratio);
  const largeLevel = wcagLevel(ratio, true);

  // Result data
  const results = [
    {
      label: 'Normal text',
      level: normalLevel,
      required: '4.5:1',
      // AAA result links to the AAA definition; AA and Fail link to the AA floor
      href: normalLevel === 'AAA' ? '#wcag-term-aaa' : '#wcag-term-aa'
    },
    {
      label: 'Large text',
      level: largeLevel,
      required: '3:1',
      href: '#wcag-term-large'
    }
  ];

  results.forEach(({ label, level, required, href }) => {
    const term = document.createElement('dt');
    term.textContent = label;

    const def = document.createElement('dd');
    def.className = level === 'Fail' ? '-fail' : '-pass';

    const link = document.createElement('a');
    link.href = href;
    link.textContent = level;
    link.setAttribute('aria-describedby', 'level-link-hint');

    link.addEventListener('click', e => {
      e.preventDefault();
      wcagReference.open = true;
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.querySelector(href).scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth'
      });
    });

    const requiredText = document.createTextNode(` (${required} required)`);

    def.appendChild(link);
    def.appendChild(requiredText);

    dl.appendChild(term);
    dl.appendChild(def);
  });

  output.appendChild(dl);
};

/**
 * Orchestrates the update cycle on every input change.
 * Normalises both colour values, bails early on invalid input,
 * then delegates to updatePreview and renderResults.
 * @returns {void}
 */
const update = () => {
  const fg = normaliseHex(foregroundPicker.value);
  const bg = normaliseHex(backgroundPicker.value);

  if (!fg || !bg) return;

  const ratio = contrastRatio(fg, bg);

  updatePreview(fg, bg);
  renderResults(ratio);
};

/**
 * Synchronises a colour picker input with its paired hex text input.
 * Changes to either field trigger a full update cycle.
 * @param {HTMLInputElement} picker - The colour picker input element.
 * @param {HTMLInputElement} hex - The paired hex text input element.
 * @returns {void}
 */
const syncInputs = (picker, hex) => {
  picker.addEventListener('change', () => {
    hex.value = picker.value;
    update();
  });

  hex.addEventListener('input', () => {
    const normalised = normaliseHex(hex.value);
    if (!normalised) return;
    picker.value = normalised;
    update();
  });
};

// Swap foreground and background colours
swapButton.addEventListener('click', () => {
  const tempFg = foregroundPicker.value;
  foregroundPicker.value = backgroundPicker.value;
  foregroundHex.value = backgroundPicker.value;
  backgroundPicker.value = tempFg;
  backgroundHex.value = tempFg;
  update();
});

// Initialise
syncInputs(foregroundPicker, foregroundHex);
syncInputs(backgroundPicker, backgroundHex);
update();
