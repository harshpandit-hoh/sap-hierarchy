/**
 * ============================================================================
 *  HOUSE OF HIRANANDANI · BRAND & DATA SOURCE CONFIG
 * ============================================================================
 *
 *  👉  TO POINT THE "EXCEL SHEET" BUTTON AT YOUR LIVE SOURCE,
 *      PASTE THE SHARE URL INTO `EXCEL_SHEET_URL` BELOW.
 *
 *  Example:
 *    export const EXCEL_SHEET_URL =
 *      "https://docs.google.com/spreadsheets/d/1VpzKDcs7N1VQYAICJIxUrtiOBpNvRp4pxPfxa2oygAw/edit";
 *
 *  Until a value is set, the button stays hidden — no broken links.
 * ============================================================================
 */

export const EXCEL_SHEET_URL =
  "https://docs.google.com/spreadsheets/d/1VpzKDcs7N1VQYAICJIxUrtiOBpNvRp4pxPfxa2oygAw/";

/** House of Hiranandani brand colors — sampled directly from the logo. */
export const HOH_BRAND = {
  maroon: "#901040",
  maroonDark: "#6e0c31",
  maroonLight: "#f5e6ec",
  gold: "#c09050",
  goldLight: "#f7ecd9",
  cream: "#faf7f2",
  ink: "#2a1d20",
} as const;

/**
 * Chart palette ordered by visual weight — the maroon reads first,
 * then the gold, then the muted neutrals. Suitable for an 8-slice donut
 * without losing the brand feel.
 */
export const HOH_CHART_PALETTE = [
  "#901040", // maroon
  "#c09050", // gold
  "#b89a7e", // taupe
  "#6b5d63", // warm gray
  "#d9c3a8", // sand
  "#8a6d52", // bronze
  "#a8704c", // copper
  "#5c4a55", // plum gray
];
