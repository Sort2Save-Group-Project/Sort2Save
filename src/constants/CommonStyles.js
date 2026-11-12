// IMPORTS

import { StyleSheet } from 'react-native';
import { colors } from './Theme';


// COMMON STYLES: styles that several screens share
//
// How to use them in a screen:
//   import { commonStyles } from '../constants/CommonStyles';
//   <View style={commonStyles.screen}>
//
// To add your own change on one screen, put your style AFTER the shared one:
//   style={[commonStyles.primaryButton, styles.myChange]}
//
// Each style below says what it is and which screens use it.
// Layout that belongs to one screen only (card sizes, spacing) stays in that screen's own file.

export const commonStyles = StyleSheet.create({

  // =====================================================================
  // SCREEN BASICS
  // =====================================================================

  // Fills the whole screen. Used as the outer SafeAreaView / View on almost every screen.
  screen: {
    flex: 1,
  },

  // Light green fill behind a background image.
  // Used on: Welcome, SignUp, Home, FindBins, ScanItemFindBins, NfcVerification, NfcVerificationInfo, ErrorScreen.
  background: {
    flex: 1,
    backgroundColor: colors.background,
  },

  // White wash laid over the background image so text is easier to read.
  // Used on the same screens as "background". Opacity differs a little between screens
  // (Welcome/Home 0.35, SignUp 0.2, Error 0.8), so override backgroundColor where needed:
  //   style={[commonStyles.overlay, { backgroundColor: 'rgba(255, 255, 255, 0.2)' }]}
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
  },

  // Fade applied while a button is being pressed.
  // Used on every screen with buttons: style={({ pressed }) => [..., pressed && commonStyles.pressed]}
  pressed: {
    opacity: 0.7,
  },

  // =====================================================================
  // HEADER
  // =====================================================================

  // Round white back button in the top-left corner.
  // Used on: SignUp, FindBins, ScanWaste, ScanDetail, ScanItemFindBins, NfcVerification,
  // NfcVerificationInfo, Success, Error.
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // The "‹" arrow inside the back button.
  backIcon: {
    fontSize: 28,
    lineHeight: 30,
    color: colors.navy,
  },

  // Small centred page title in the header (for example "NFC Verification").
  // Used on: NfcVerification, NfcVerificationInfo, ScanItemFindBins, ScanWaste (white there).
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.navy,
  },

  // =====================================================================
  // TEXT
  // =====================================================================

  // Green words inside a navy heading, for example the "Hello," in "Hello, Laxc!".
  // Used on: Welcome, Home, FindBins, SignUp.
  greenText: {
    color: colors.green,
  },

  // Small grey-green helper text under a heading.
  // Used on: Welcome, FindBins, Home, ScanDetail, NFC screens, Error.
  description: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.textMuted,
  },

  // Small green link text such as "View all ›".
  // Used on: Home, FindBins, ScanWaste (permission screen).
  link: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.linkGreen,
  },

  // Touch area around a link so it is easy to tap (at least 44 high).
  linkButton: {
    minHeight: 44,
    paddingHorizontal: 6,
    justifyContent: 'center',
  },

  // =====================================================================
  // BUTTONS
  // =====================================================================

  // Large green button with centred text.
  // Used on: ScanWaste, Success, Error, ScanDetail, ScanItemFindBins, NfcVerification, NfcVerificationInfo.
  primaryButton: {
    minHeight: 52,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 14,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Rounder "pill" version of the button, used in the scan flow screens.
  // Add it after primaryButton: style={[commonStyles.primaryButton, commonStyles.pill]}
  pill: {
    borderRadius: 26,
  },

  // White bold text inside a green button.
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.white,
  },

  // Adds the layout for a button with text on the left and an arrow on the right.
  // Add it after primaryButton: style={[commonStyles.primaryButton, commonStyles.buttonWithArrow]}
  // Used on: Welcome ("Get started"), SignUp ("Create Account"), Login ("Log In").
  buttonWithArrow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  // The "→" arrow at the right of a button with an arrow.
  arrow: {
    marginLeft: 12,
    fontSize: 24,
    color: colors.white,
  },

  // Button with a green outline and no fill, for secondary actions.
  // Used on: Success ("Continue"), Error ("Scan Another Item"). Success/Error use darkGreen.
  outlineButton: {
    minHeight: 52,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Green text inside an outline button.
  outlineButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.green,
  },

  // Small green button used inside cards, for example "Get Directions" on the Home screen.
  // Used on: Home (two places).
  smallButton: {
    minHeight: 40,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // White text inside a small button.
  smallButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.white,
  },

  // =====================================================================
  // CARDS AND PANELS
  // =====================================================================

  // Rounded white-ish panel that holds a group of content over the background image.
  // Used on: Welcome (bottom panel), SignUp (card), Home, FindBins.
  panel: {
    padding: 12,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.88)',
  },

  // Light card with rounded TOP corners that sits at the bottom of the screen like a sheet.
  // Used on: ScanDetail, NfcVerification, NfcVerificationInfo, ScanItemFindBins (bottom area).
  // Reserves space at the bottom for the tab bar.
  sheetCard: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 100,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: colors.surface,
  },

  // Round pale-green circle that holds an emoji or icon.
  // Used on: Welcome, Home, ScanDetail, Success, FindBins.
  iconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.lightGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // =====================================================================
  // FORMS
  // =====================================================================

  // Single-line text box with a light background.
  // Used on: SignUp (name and email). Login uses its own larger version.
  input: {
    minHeight: 46,
    marginBottom: 8,
    paddingHorizontal: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    fontSize: 15,
    color: colors.textDark,
  },

  // Container for a password box with a Show/Hide button on the right.
  // Used on: SignUp (two places), Login.
  passwordRow: {
    minHeight: 46,
    marginBottom: 8,
    paddingLeft: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
  },

  // The text box inside the password container (takes all the free width).
  passwordInput: {
    flex: 1,
    minHeight: 46,
    fontSize: 15,
    color: colors.textDark,
  },

  // Touch area for the Show/Hide button.
  toggleButton: {
    minWidth: 52,
    minHeight: 46,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // The green "Show" / "Hide" word.
  toggleText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.green,
  },
});