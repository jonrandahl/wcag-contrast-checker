/**
 * @fileOverview WCAG contrast ratio calculation utilities.
 * Implements the relative luminance and contrast ratio formulae
 * as defined by the W3C Web Content Accessibility Guidelines.
 * @see https://www.w3.org/TR/WCAG21/#dfn-relative-luminance
 */

import { hexToRgb } from './utils.js';

const WCAG_AA_NORMAL = 4.5;
const WCAG_AA_LARGE = 3;
const WCAG_AAA_NORMAL = 7;
const WCAG_AAA_LARGE = 4.5;

/**
 * Linearises a single sRGB channel value for use in luminance calculation.
 * Applies the piecewise function defined in the WCAG 2.1 spec.
 * @param {number} channel - A raw sRGB channel value between 0 and 255.
 * @returns {number} The linearised channel value.
 */
const linearise = channel => {
  const sRGB = channel / 255;
  return sRGB <= 0.04045
    ? sRGB / 12.92
    : Math.pow((sRGB + 0.055) / 1.055, 2.4);
};

/**
 * Calculates the relative luminance of a colour.
 * Luminance represents perceived brightness, weighted by how human
 * eyes respond differently to red, green and blue light.
 * @param {string} hex - A valid six-character hex colour including the # prefix.
 * @returns {number} The relative luminance value between 0 (black) and 1 (white).
 */
export const relativeLuminance = hex => {
  const { r, g, b } = hexToRgb(hex);
  return (
    0.2126 * linearise(r) +
    0.7152 * linearise(g) +
    0.0722 * linearise(b)
  );
};

/**
 * Calculates the WCAG contrast ratio between two colours.
 * The 0.05 offset in the formula accounts for ambient light
 * in a typical viewing environment.
 * @param {string} hex1 - A valid six-character hex colour including the # prefix.
 * @param {string} hex2 - A valid six-character hex colour including the # prefix.
 * @returns {number} The contrast ratio rounded to two decimal places.
 */
export const contrastRatio = (hex1, hex2) => {
  const l1 = relativeLuminance(hex1);
  const l2 = relativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return parseFloat(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
};

/**
 * Determines the WCAG compliance level for a given contrast ratio.
 * Large text is defined as 18pt (24px) regular or 14pt (18.67px) bold.
 * @param {number} ratio - The contrast ratio to evaluate.
 * @param {boolean} [isLarge=false] - Whether the text qualifies as large.
 * @returns {string} The WCAG level: 'AAA', 'AA', or 'Fail'.
 */
export const wcagLevel = (ratio, isLarge = false) => {
  if (isLarge) {
    if (ratio >= WCAG_AAA_LARGE) return 'AAA';
    if (ratio >= WCAG_AA_LARGE) return 'AA';
    return 'Fail';
  }
  if (ratio >= WCAG_AAA_NORMAL) return 'AAA';
  if (ratio >= WCAG_AA_NORMAL) return 'AA';
  return 'Fail';
};
