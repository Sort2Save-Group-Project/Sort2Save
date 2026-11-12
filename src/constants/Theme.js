// THEME: shared colours for the whole app
//
// Every colour used on more than one screen is named here once.
// To change a colour across the app, change it in this file only.
//
// How to use it in a screen:
//   import { colors } from '../constants/Theme';
//   ...
//   backgroundColor: colors.green,

export const colors = {
  // ---------- GREENS (brand colours) ----------
  green: '#008F4C',        // Main brand green. Buttons, links, selected chips, highlights.
  darkGreen: '#0B6B3A',    // Darker green. Success/Error screen buttons and the success header.
  deepGreen: '#0E3B2B',    // Very dark green. Home screen points card background.
  linkGreen: '#006B39',    // Green for small text links such as "View all" and "Log In".
  brightGreen: '#2ECC71',  // Bright green. Progress bar fill on the points card.
  leafGreen: '#2E9E5B',    // Mid green. Camera shutter button and the "Food Waste" dot.
  lightGreen: '#D1F1D9',   // Pale green. Backgrounds of round icon circles.
  paleGreen: '#DDF1E3',    // Very pale green. Benefit tiles, "correct bin" card.
  mapGreen: '#CFE8D6',     // Soft green. Fake map and photo placeholders.

  // ---------- TEXT COLOURS ----------
  navy: '#10264D',         // Dark navy. Headings and titles.
  textDark: '#18332A',     // Near-black green. Normal body text and input text.
  textMuted: '#52685F',    // Grey-green. Descriptions and small helper text.
  placeholder: '#8A9A92',  // Grey. Placeholder text inside empty inputs.

  // ---------- BACKGROUNDS AND LINES ----------
  background: '#E4F1E7',   // Light green screen background (shows while images load).
  surface: '#F4F7F5',      // Off-white. Inputs, bottom sheets, light cards.
  border: '#E0E8E3',       // Light grey-green border for inputs and cards.
  white: '#FFFFFF',        // White.

  // ---------- STATUS AND EXTRA COLOURS ----------
  red: '#E5484D',          // Error red. Wrong-bin X badge.
  darkRed: '#C62828',      // Dark red text on pink error cards.
  pink: '#FDE3E3',         // Pale red. Error screen cards.
  blue: '#3B82F6',         // Blue. "You are here" map dot and Recycling category.
  lightBlue: '#E3EEFB',    // Pale blue. "Why?" card on the error screen.
  amber: '#E0A33A',        // Amber. "Paper/Card" bin dot.
  notification: '#F2994A', // Orange. Unread notification dot.
  gold: '#F6C945',         // Gold. Ring around the success tick.
};