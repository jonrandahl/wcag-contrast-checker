/**
 * @fileOverview Colour utility functions for hex parsing and conversion.
 * Note: currently supports six-character hex only.
 * Todo: extend to handle HSL, RGB and named colour values.
 */

/**
 * Converts a hex colour string to its RGB channel values.
 * Trusts its input -- callers are responsible for passing a valid,
 * normalised hex string via normaliseHex before calling this.
 * @param {string} hex - A valid six-character hex colour including the # prefix.
 * @returns {{ r: number, g: number, b: number }} The red, green and blue channel values (0-255).
 */
export const hexToRgb = hex => ({
  r: parseInt(hex.slice(1, 3), 16),
  g: parseInt(hex.slice(3, 5), 16),
  b: parseInt(hex.slice(5, 7), 16)
});
