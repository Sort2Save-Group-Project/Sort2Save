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

// ===========================================================================
// ErrorScreen styles (used by src/screens/ErrorScreen.jsx)
// ===========================================================================

export const errorScreenStyles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
  },
  screen: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    gap: 8,
    paddingHorizontal: 16,
    paddingTop: 8,
    // extra space so the bottom tab bar does not cover the buttons
    paddingBottom: 100,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 28,
    lineHeight: 30,
    color: '#10264D',
  },
  header: {
    alignItems: 'center',
  },
  errorBadge: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#E5484D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorBadgeText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  headline: {
    marginTop: 6,
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700',
    color: '#10264D',
  },
  description: {
    marginTop: 2,
    fontSize: 12,
    lineHeight: 16,
    textAlign: 'center',
    color: '#52685F',
  },
  detectedCard: {
    padding: 10,
    borderRadius: 16,
    backgroundColor: '#FDE3E3',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  itemImage: {
    width: 64,
    height: 72,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemImageIcon: {
    fontSize: 32,
  },
  detectedText: {
    flex: 1,
  },
  smallLabel: {
    fontSize: 10,
    color: '#52685F',
  },
  itemName: {
    marginBottom: 4,
    fontSize: 14,
    fontWeight: '700',
    color: '#10264D',
  },
  categoryName: {
    fontSize: 12,
    fontWeight: '700',
    color: '#3B82F6',
  },
  pointsBox: {
    width: 70,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#F8C8C8',
    alignItems: 'center',
  },
  pointsValue: {
    fontSize: 22,
    fontWeight: '700',
    color: '#C62828',
  },
  pointsLabel: {
    fontSize: 10,
    color: '#C62828',
  },
  binRow: {
    flexDirection: 'row',
    gap: 8,
  },
  binCard: {
    flex: 1,
    padding: 10,
    borderRadius: 14,
  },
  binCardWrong: {
    backgroundColor: '#FDE3E3',
  },
  binCardRight: {
    backgroundColor: '#DDF1E3',
  },
  binTag: {
    fontSize: 11,
    fontWeight: '700',
    color: '#C62828',
  },
  binTagRight: {
    fontSize: 11,
    fontWeight: '700',
    color: '#008F4C',
  },
  binName: {
    marginTop: 4,
    fontSize: 14,
    fontWeight: '700',
    color: '#10264D',
  },
  binText: {
    marginTop: 2,
    fontSize: 10,
    lineHeight: 14,
    color: '#52685F',
  },
  whyCard: {
    padding: 10,
    borderRadius: 14,
    backgroundColor: '#E3EEFB',
  },
  tipsCard: {
    padding: 10,
    borderRadius: 14,
    backgroundColor: '#E6F4E9',
    gap: 2,
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#10264D',
  },
  cardText: {
    fontSize: 11,
    lineHeight: 16,
    color: '#18332A',
  },
  spacer: {
    flexGrow: 1,
    minHeight: 4,
  },
  primaryButton: {
    minHeight: 48,
    paddingHorizontal: 18,
    borderRadius: 24,
    backgroundColor: '#0B6B3A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  outlineButton: {
    minHeight: 48,
    paddingHorizontal: 18,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: '#0B6B3A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0B6B3A',
  },
  pressed: {
    opacity: 0.7,
  },
});


// ===========================================================================
// FindBins styles (used by src/screens/FindBins.jsx)
// ===========================================================================

export const findBinsStyles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#E4F1E7',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
  },
  screen: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
    // space reserved for the bottom tab bar
    paddingBottom: 90,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 28,
    lineHeight: 30,
    color: '#10264D',
  },
  headingGroup: {
    flex: 1,
  },
  headline: {
    fontSize: 26,
    lineHeight: 30,
    fontWeight: '700',
    color: '#10264D',
  },
  greenText: {
    color: '#008F4C',
  },
  description: {
    fontSize: 12,
    lineHeight: 16,
    color: '#52685F',
  },
  searchRow: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchBox: {
    flex: 1,
    minHeight: 44,
    paddingHorizontal: 12,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchIcon: {
    fontSize: 14,
  },
  searchInput: {
    flex: 1,
    minHeight: 44,
    fontSize: 13,
    color: '#18332A',
  },
  locationButton: {
    minHeight: 44,
    paddingHorizontal: 12,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationIcon: {
    fontSize: 16,
    color: '#3B82F6',
  },
  locationText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#10264D',
  },
  chipScroll: {
    flexGrow: 0,
    marginTop: 10,
  },
  chipRow: {
    gap: 8,
    paddingRight: 8,
  },
  chip: {
    minHeight: 36,
    paddingHorizontal: 12,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  chipSelected: {
    backgroundColor: '#008F4C',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#18332A',
  },
  chipTextSelected: {
    color: '#FFFFFF',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  map: {
    flex: 1,
    minHeight: 120,
    marginTop: 10,
    borderRadius: 20,
    backgroundColor: '#CFE8D6',
    overflow: 'hidden',
  },
  mapLabel: {
    position: 'absolute',
    left: 12,
    bottom: 8,
    fontSize: 11,
    color: '#52685F',
  },
  pin: {
    position: 'absolute',
    width: 34,
    height: 34,
    marginLeft: -17,
    marginTop: -17,
    borderRadius: 17,
    backgroundColor: '#008F4C',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinIcon: {
    fontSize: 16,
  },
  userDot: {
    position: 'absolute',
    left: '50%',
    top: '50%',
    width: 44,
    height: 44,
    marginLeft: -22,
    marginTop: -22,
    borderRadius: 22,
    backgroundColor: 'rgba(59, 130, 246, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userDotCore: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#3B82F6',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  zoomColumn: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    gap: 6,
  },
  zoomButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  zoomText: {
    fontSize: 20,
    lineHeight: 22,
    color: '#10264D',
  },
  sheet: {
    marginTop: 10,
    padding: 10,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sheetTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#10264D',
  },
  linkButton: {
    minHeight: 32,
    paddingHorizontal: 4,
    justifyContent: 'center',
  },
  link: {
    fontSize: 12,
    fontWeight: '700',
    color: '#006B39',
  },
  binCard: {
    marginTop: 6,
    padding: 8,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  binImage: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#D1F1D9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  binImageIcon: {
    fontSize: 22,
  },
  binInfo: {
    flex: 1,
  },
  binName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#10264D',
  },
  distance: {
    marginTop: 1,
    fontSize: 11,
    color: '#52685F',
  },
  dotRow: {
    marginTop: 3,
    flexDirection: 'row',
    gap: 4,
  },
  chevron: {
    fontSize: 24,
    color: '#18332A',
  },
  pressed: {
    opacity: 0.7,
  },
});


// ===========================================================================
// HomeScreen styles (used by src/screens/HomeScreen.jsx)
// ===========================================================================

export const homeScreenStyles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#E4F1E7',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
  },
  screen: {
    flex: 1,
  },
  content: {
    // flexGrow + space-between spreads the cards over the whole screen, so nothing needs scrolling
    flexGrow: 1,
    justifyContent: 'space-between',
    gap: 8,
    paddingHorizontal: 16,
    paddingTop: 8,
    // space reserved for the bottom tab bar
    paddingBottom: 90,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  headline: {
    flex: 1,
    fontSize: 26,
    lineHeight: 30,
    fontWeight: '700',
    color: '#10264D',
  },
  greenText: {
    color: '#008F4C',
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  roundButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  roundButtonIcon: {
    fontSize: 18,
  },
  unreadDot: {
    position: 'absolute',
    top: 9,
    right: 10,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#F2994A',
  },
  avatarText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#006B39',
  },
  pointsCard: {
    padding: 12,
    borderRadius: 20,
    backgroundColor: '#0E3B2B',
  },
  pointsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  pointsIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pointsIconText: {
    fontSize: 18,
  },
  pointsLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  pointsValue: {
    fontSize: 26,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  progressLabel: {
    marginBottom: 4,
    fontSize: 11,
    color: '#D1F1D9',
  },
  progressTrack: {
    height: 7,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  progressFill: {
    height: 7,
    borderRadius: 4,
    backgroundColor: '#2ECC71',
  },
  panel: {
    padding: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.88)',
  },
  quickRow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  feature: {
    flexGrow: 1,
    flexBasis: '25%',
    alignItems: 'center',
    paddingHorizontal: 3,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#D1F1D9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  featureIcon: {
    fontSize: 20,
  },
  featureLabel: {
    fontSize: 10,
    lineHeight: 12,
    textAlign: 'center',
    color: '#18332A',
  },
  panelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  panelTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#10264D',
  },
  linkButton: {
    minHeight: 32,
    paddingHorizontal: 4,
    justifyContent: 'center',
  },
  link: {
    fontSize: 12,
    fontWeight: '700',
    color: '#006B39',
  },
  binRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  mapPlaceholder: {
    width: 120,
    height: 76,
    borderRadius: 14,
    backgroundColor: '#CFE8D6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  binInfo: {
    flex: 1,
  },
  binName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#10264D',
  },
  description: {
    marginTop: 1,
    marginBottom: 4,
    fontSize: 11,
    lineHeight: 14,
    color: '#52685F',
  },
  smallButton: {
    minHeight: 36,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: '#008F4C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  banner: {
    padding: 12,
    borderRadius: 20,
    backgroundColor: '#DDF1C9',
    flexDirection: 'row',
    alignItems: 'center',
  },
  bannerText: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '700',
    color: '#10264D',
  },
  bannerButton: {
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  bannerEmoji: {
    marginLeft: 8,
    fontSize: 34,
  },
  activityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  activityIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#D1F1D9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  activityText: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#10264D',
  },
  activityPoints: {
    alignItems: 'flex-end',
  },
  activityValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#008F4C',
  },
  pressed: {
    opacity: 0.7,
  },
});


// ===========================================================================
// LoginScreen styles (used by src/screens/LoginScreen.jsx)
// ===========================================================================

export const loginScreenStyles = StyleSheet.create({
  screen: { flex: 1 },
  background: { flex: 1, backgroundColor: '#E4F1E7' },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(255,255,255,0.25)' },
  content: { flexGrow: 1, paddingTop: 12 },
  backButton: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: '#FFFFFF',
    alignItems: 'center', justifyContent: 'center', marginLeft: 2,
  },
  backArrow: { fontSize: 32, lineHeight: 36, color: '#84928A' },
  photoSpace: { flexGrow: 1, minHeight: 150 },
  card: {
    width: '100%', maxWidth: 480, alignSelf: 'center', paddingHorizontal: 24,
    paddingTop: 30, paddingBottom: 24, borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.98)',
  },
  brandRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 7 },
  brand: { fontSize: 38, fontWeight: '700', color: '#10264D', letterSpacing: -1 },
  brandGreen: { color: '#008F4C' },
  tagline: { marginTop: 16, marginBottom: 40, fontSize: 12, lineHeight: 18, textAlign: 'center', color: '#60786D' },
  field: {
    minHeight: 54, borderRadius: 16, borderWidth: 1, borderColor: '#E0E7E3',
    backgroundColor: '#F4F7F5', shadowColor: '#256444', shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.08, shadowRadius: 8, elevation: 2,
  },
  emailInput: { paddingHorizontal: 18, paddingVertical: 14, fontSize: 16, color: '#18332A', marginBottom: 12 },
  passwordRow: { flexDirection: 'row', alignItems: 'center' },
  passwordInput: { flex: 1, minWidth: 0, minHeight: 54, paddingLeft: 18, paddingVertical: 14, color: '#18332A', fontSize: 16 },
  focused: { borderColor: '#008F4C' },
  eyeButton: { minWidth: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  forgotButton: { alignSelf: 'flex-end', minHeight: 44, justifyContent: 'center', paddingLeft: 12 },
  link: { fontSize: 13, fontWeight: '600', color: '#008F4C' },
  primaryButton: {
    minHeight: 54, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 16,
    backgroundColor: '#008F4C', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  primaryText: { flex: 1, fontSize: 16, fontWeight: '600', color: '#FFFFFF' },
  arrow: { marginLeft: 12, fontSize: 24, color: '#FFFFFF' },
  divider: { flexDirection: 'row', alignItems: 'center', marginVertical: 24, gap: 18 },
  line: { flex: 1, height: 1, backgroundColor: '#DADFDA' },
  orText: { fontSize: 13, fontWeight: '600', color: '#888E89' },
  googleButton: {
    minHeight: 54, paddingVertical: 12, paddingHorizontal: 16, borderRadius: 16,
    borderWidth: 1, borderColor: '#008F4C', backgroundColor: '#F5F8F6',
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 18,
  },
  googleText: { flexShrink: 1, fontSize: 16, fontWeight: '600', color: '#111111', textAlign: 'center' },
  footer: { marginTop: 16, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center' },
  footerText: { fontSize: 12, color: '#60786D' },
  signUpButton: { minHeight: 44, minWidth: 48, paddingHorizontal: 5, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.7 },
});


// ===========================================================================
// NfcVerification styles (used by src/screens/NfcVerification.jsx)
// ===========================================================================

export const nfcVerificationStyles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#E4F1E7',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
  },
  screen: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 28,
    lineHeight: 30,
    color: '#10264D',
  },
  headline: {
    fontSize: 18,
    fontWeight: '700',
    color: '#10264D',
  },
  headerSpace: {
    width: 40,
  },
  stepsWrap: {
    marginTop: 12,
    paddingHorizontal: 16,
  },
  card: {
    flex: 1,
    marginTop: 14,
    paddingHorizontal: 20,
    paddingTop: 16,
    // space reserved for the bottom tab bar
    paddingBottom: 100,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: '#F4F7F5',
  },
  image: {
    flex: 1,
    minHeight: 100,
    borderRadius: 16,
    backgroundColor: '#CFE8D6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageIcon: {
    fontSize: 64,
  },
  title: {
    marginTop: 14,
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '700',
    textAlign: 'center',
    color: '#10264D',
  },
  description: {
    marginTop: 4,
    fontSize: 12,
    lineHeight: 17,
    textAlign: 'center',
    color: '#52685F',
  },
  benefitRow: {
    marginTop: 12,
    flexDirection: 'row',
    gap: 6,
  },
  benefit: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#DDF1E3',
    alignItems: 'center',
  },
  benefitIcon: {
    fontSize: 16,
  },
  benefitLabel: {
    marginTop: 2,
    fontSize: 10,
    color: '#18332A',
  },
  primaryButton: {
    marginTop: 14,
    minHeight: 52,
    paddingHorizontal: 18,
    borderRadius: 26,
    backgroundColor: '#008F4C',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  nfcIcon: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  pressed: {
    opacity: 0.7,
  },
});


// ===========================================================================
// NfcVerificationInfo styles (used by src/screens/NfcVerificationInfo.jsx)
// ===========================================================================

export const nfcVerificationInfoStyles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#E4F1E7',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
  },
  screen: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 28,
    lineHeight: 30,
    color: '#10264D',
  },
  headline: {
    fontSize: 18,
    fontWeight: '700',
    color: '#10264D',
  },
  headerSpace: {
    width: 40,
  },
  card: {
    flex: 1,
    marginTop: 14,
    paddingHorizontal: 20,
    paddingTop: 12,
    // space reserved for the bottom tab bar
    paddingBottom: 100,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: '#F4F7F5',
  },
  closeButton: {
    alignSelf: 'flex-end',
    minWidth: 40,
    minHeight: 32,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  closeText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#008F4C',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  titleIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#8BC9A0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleIconText: {
    fontSize: 22,
  },
  titleText: {
    flex: 1,
  },
  title: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '700',
    color: '#10264D',
  },
  description: {
    marginTop: 8,
    fontSize: 12,
    lineHeight: 17,
    color: '#52685F',
  },
  image: {
    flex: 1,
    minHeight: 90,
    marginTop: 12,
    borderRadius: 16,
    backgroundColor: '#CFE8D6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageIcon: {
    fontSize: 60,
  },
  stepsWrap: {
    marginTop: 12,
  },
  primaryButton: {
    marginTop: 14,
    minHeight: 52,
    paddingHorizontal: 18,
    borderRadius: 26,
    backgroundColor: '#008F4C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  pressed: {
    opacity: 0.7,
  },
});


// ===========================================================================
// ScanDetailScreen styles (used by src/screens/ScanDetailScreen.jsx)
// ===========================================================================

export const scanDetailScreenStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#E4F1E7',
  },
  photoArea: {
    flex: 1,
    minHeight: 140,
  },
  photo: {
    ...StyleSheet.absoluteFillObject,
  },
  photoPlaceholder: {
    flex: 1,
    backgroundColor: '#CFE8D6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoEmoji: {
    fontSize: 72,
  },
  backWrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 28,
    lineHeight: 30,
    color: '#10264D',
  },
  card: {
    marginTop: -24,
    paddingHorizontal: 20,
    paddingTop: 20,
    // space reserved for the bottom tab bar
    paddingBottom: 100,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: '#F4F7F5',
  },
  headline: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '700',
    color: '#10264D',
  },
  description: {
    marginTop: 2,
    marginBottom: 12,
    fontSize: 14,
    lineHeight: 20,
    color: '#52685F',
  },
  binRow: {
    minHeight: 56,
    paddingHorizontal: 12,
    borderRadius: 28,
    backgroundColor: '#BFD6F2',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  binIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  binIcon: {
    fontSize: 20,
  },
  binText: {
    flex: 1,
  },
  binSmall: {
    fontSize: 11,
    color: '#10264D',
  },
  binName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#10264D',
  },
  chevron: {
    fontSize: 26,
    color: '#10264D',
  },
  instruction: {
    marginTop: 8,
    minHeight: 40,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
  },
  instructionText: {
    fontSize: 13,
    color: '#18332A',
  },
  primaryButton: {
    marginTop: 16,
    minHeight: 52,
    paddingHorizontal: 18,
    borderRadius: 26,
    backgroundColor: '#008F4C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  pressed: {
    opacity: 0.7,
  },
});


// ===========================================================================
// ScanItemFindBins styles (used by src/screens/ScanItemFindBins.jsx)
// ===========================================================================

export const scanItemFindBinsStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#E4F1E7',
  },
  top: {
    backgroundColor: '#E4F1E7',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
  },
  topContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 28,
    lineHeight: 30,
    color: '#10264D',
  },
  headline: {
    fontSize: 18,
    fontWeight: '700',
    color: '#10264D',
  },
  headerSpace: {
    width: 40,
  },
  searchRow: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchBox: {
    flex: 1,
    minHeight: 44,
    paddingHorizontal: 16,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    justifyContent: 'center',
  },
  searchInput: {
    minHeight: 44,
    fontSize: 13,
    color: '#18332A',
  },
  roundButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  roundIcon: {
    fontSize: 20,
    color: '#3B82F6',
  },
  map: {
    flex: 1,
    minHeight: 120,
    backgroundColor: '#CFE8D6',
    overflow: 'hidden',
  },
  mapLabel: {
    position: 'absolute',
    left: 12,
    bottom: 8,
    fontSize: 11,
    color: '#52685F',
  },
  pin: {
    position: 'absolute',
    left: '40%',
    top: '14%',
    width: 38,
    height: 38,
    marginLeft: -19,
    marginTop: -19,
    borderRadius: 19,
    backgroundColor: '#008F4C',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinIcon: {
    fontSize: 18,
  },
  userDot: {
    position: 'absolute',
    left: '50%',
    top: '50%',
    width: 64,
    height: 64,
    marginLeft: -32,
    marginTop: -32,
    borderRadius: 32,
    backgroundColor: 'rgba(59, 130, 246, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userDotCore: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#3B82F6',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  sheet: {
    paddingHorizontal: 16,
    paddingTop: 12,
    // space reserved for the bottom tab bar
    paddingBottom: 100,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: '#F4F0F0',
  },
  binCard: {
    padding: 8,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  binImage: {
    width: 64,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#D1F1D9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  binImageIcon: {
    fontSize: 28,
  },
  binInfo: {
    flex: 1,
  },
  binName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#10264D',
  },
  distance: {
    marginTop: 1,
    fontSize: 11,
    color: '#52685F',
  },
  typeDot: {
    marginTop: 4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#D6E6FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  typeIcon: {
    fontSize: 11,
  },
  chevronCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F4F7F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chevron: {
    fontSize: 18,
    lineHeight: 20,
    color: '#18332A',
  },
  primaryButton: {
    marginTop: 12,
    minHeight: 52,
    paddingHorizontal: 18,
    borderRadius: 26,
    backgroundColor: '#008F4C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  pressed: {
    opacity: 0.7,
  },
});


// ===========================================================================
// ScanWasteScreen styles (used by src/screens/ScanWasteScreen.jsx)
// ===========================================================================

export const scanWasteScreenStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#000000',
  },
  overlay: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
    // space reserved for the bottom tab bar
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 28,
    lineHeight: 30,
    color: '#10264D',
  },
  headingGroup: {
    flex: 1,
    paddingRight: 50,
  },
  headline: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowRadius: 4,
  },
  description: {
    marginTop: 2,
    fontSize: 12,
    lineHeight: 16,
    textAlign: 'center',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowRadius: 4,
  },
  frameArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  frame: {
    width: 240,
    height: 240,
  },
  corner: {
    position: 'absolute',
    width: 48,
    height: 48,
    borderColor: '#FFFFFF',
  },
  cornerTopLeft: {
    top: 0,
    left: 0,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderTopLeftRadius: 20,
  },
  cornerTopRight: {
    top: 0,
    right: 0,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderTopRightRadius: 20,
  },
  cornerBottomLeft: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderBottomLeftRadius: 20,
  },
  cornerBottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderBottomRightRadius: 20,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
  },
  sideButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sideIcon: {
    fontSize: 22,
  },
  shutter: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#2E9E5B',
    borderWidth: 4,
    borderColor: 'rgba(255, 255, 255, 0.9)',
  },
  disabled: {
    opacity: 0.5,
  },
  pressed: {
    opacity: 0.7,
  },
  permissionScreen: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#E4F1E7',
  },
  permissionCard: {
    padding: 20,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
  },
  permissionTitle: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
    textAlign: 'center',
    color: '#10264D',
  },
  permissionText: {
    marginTop: 8,
    marginBottom: 16,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    color: '#52685F',
  },
  primaryButton: {
    minHeight: 52,
    paddingHorizontal: 18,
    borderRadius: 14,
    backgroundColor: '#008F4C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  linkButton: {
    minHeight: 48,
    marginTop: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  link: {
    fontSize: 13,
    fontWeight: '700',
    color: '#006B39',
  },
});


// ===========================================================================
// SignUpScreen styles (used by src/screens/SignUpScreen.jsx)
// ===========================================================================

export const signUpScreenStyles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#E4F1E7',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  screen: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 28,
    lineHeight: 30,
    color: '#10264D',
  },
  spacer: {
    flexGrow: 1,
    minHeight: 8,
  },
  card: {
    padding: 16,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
  },
  title: {
    fontSize: 26,
    lineHeight: 32,
    fontWeight: '700',
    textAlign: 'center',
  },
  greenText: {
    color: '#008F4C',
  },
  navyText: {
    color: '#10264D',
  },
  subtitle: {
    marginTop: 2,
    marginBottom: 12,
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
    color: '#52685F',
  },
  input: {
    minHeight: 46,
    marginBottom: 8,
    paddingHorizontal: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E0E8E3',
    backgroundColor: '#F4F7F5',
    fontSize: 15,
    color: '#18332A',
  },
  passwordRow: {
    minHeight: 46,
    marginBottom: 8,
    paddingLeft: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E0E8E3',
    backgroundColor: '#F4F7F5',
    flexDirection: 'row',
    alignItems: 'center',
  },
  passwordInput: {
    flex: 1,
    minHeight: 46,
    fontSize: 15,
    color: '#18332A',
  },
  toggleButton: {
    minWidth: 52,
    minHeight: 46,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#008F4C',
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkboxHit: {
    minWidth: 36,
    minHeight: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: '#9AAEA3',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    borderColor: '#008F4C',
    backgroundColor: '#008F4C',
  },
  checkmark: {
    fontSize: 14,
    lineHeight: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  termsText: {
    flex: 1,
    marginLeft: 4,
    fontSize: 11,
    lineHeight: 15,
    color: '#52685F',
  },
  termsLink: {
    fontWeight: '700',
    color: '#008F4C',
  },
  primaryButton: {
    marginTop: 4,
    minHeight: 50,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 14,
    backgroundColor: '#008F4C',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  primaryButtonText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  arrow: {
    marginLeft: 12,
    fontSize: 24,
    color: '#FFFFFF',
  },
  dividerRow: {
    marginVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#DCE5DF',
  },
  dividerText: {
    marginHorizontal: 12,
    fontSize: 12,
    fontWeight: '600',
    color: '#52685F',
  },
  googleButton: {
    minHeight: 48,
    paddingHorizontal: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#008F4C',
    backgroundColor: '#F4F7F5',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  googleLogo: {
    marginRight: 12,
    fontSize: 22,
    fontWeight: '800',
    color: '#4285F4',
  },
  googleButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#10264D',
  },
  logInRow: {
    marginTop: 4,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logInPrompt: {
    fontSize: 12,
    color: '#52685F',
  },
  logInButton: {
    minWidth: 48,
    minHeight: 44,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logInLink: {
    fontSize: 12,
    fontWeight: '700',
    color: '#006B39',
  },
  pressed: {
    opacity: 0.7,
  },
});


// ===========================================================================
// SuccessScreen styles (used by src/screens/SuccessScreen.jsx)
// ===========================================================================

export const successScreenStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flexGrow: 1,
  },
  top: {
    backgroundColor: '#0B6B3A',
  },
  topContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
    alignItems: 'center',
  },
  backButton: {
    alignSelf: 'flex-start',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 28,
    lineHeight: 30,
    color: '#10264D',
  },
  badge: {
    marginTop: 4,
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#F6C945',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeInner: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeTick: {
    fontSize: 30,
    fontWeight: '700',
    color: '#008F4C',
  },
  headline: {
    marginTop: 10,
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  description: {
    marginTop: 2,
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
    color: '#D1F1D9',
  },
  earnedCard: {
    alignSelf: 'stretch',
    marginTop: 14,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 16,
    backgroundColor: '#CDEBD3',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  coins: {
    fontSize: 36,
  },
  earnedDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#8BC9A0',
  },
  earnedLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#10264D',
  },
  earnedValue: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '700',
    color: '#008F4C',
  },
  earnedUnit: {
    fontSize: 15,
    color: '#10264D',
  },
  bottom: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
    // space reserved for the bottom tab bar
    paddingBottom: 100,
  },
  detailsCard: {
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DCE5DF',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    gap: 12,
  },
  detailsText: {
    flex: 1,
  },
  detailsTitle: {
    marginBottom: 6,
    fontSize: 14,
    fontWeight: '700',
    color: '#10264D',
  },
  detailRow: {
    flexDirection: 'row',
    paddingVertical: 2,
    gap: 8,
  },
  detailLabel: {
    width: 78,
    fontSize: 11,
    color: '#52685F',
  },
  detailValue: {
    flex: 1,
    fontSize: 11,
    fontWeight: '700',
    color: '#10264D',
  },
  binImage: {
    width: 84,
    borderRadius: 12,
    backgroundColor: '#D1F1D9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  binImageIcon: {
    fontSize: 36,
  },
  spacer: {
    flexGrow: 1,
    minHeight: 12,
  },
  primaryButton: {
    minHeight: 50,
    paddingHorizontal: 18,
    borderRadius: 25,
    backgroundColor: '#0B6B3A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  outlineButton: {
    marginTop: 10,
    minHeight: 50,
    paddingHorizontal: 18,
    borderRadius: 25,
    borderWidth: 1.5,
    borderColor: '#0B6B3A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0B6B3A',
  },
  pressed: {
    opacity: 0.7,
  },
});


// ===========================================================================
// WelcomeScreen styles (used by src/screens/WelcomeScreen.jsx)
// ===========================================================================

export const welcomeScreenStyles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#E4F1E7',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
  },
  screen: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    padding: 16,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
  },
  headingGroup: {
    flex: 1,
  },
  headline: {
    fontSize: 28,
    lineHeight: 32,
    fontWeight: '700',
    color: '#10264D',
  },
  greenText: {
    color: '#008F4C',
  },
  description: {
    marginTop: 12,
    fontSize: 14,
    lineHeight: 20,
    color: '#52685F',
  },
  spacer: {
    flexGrow: 1,
    minHeight: 120,
  },
  bottomPanel: {
    padding: 12,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
  },
  featurePanel: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 4,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
  },
  feature: {
    flexGrow: 1,
    flexBasis: '25%',
    minWidth: 64,
    alignItems: 'center',
    paddingHorizontal: 3,
    paddingVertical: 4,
  },
  iconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#D1F1D9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  featureIcon: {
    fontSize: 23,
  },
  featureLabel: {
    fontSize: 10,
    lineHeight: 14,
    textAlign: 'center',
    color: '#18332A',
  },
  primaryButton: {
    marginTop: 24,
    minHeight: 52,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 14,
    backgroundColor: '#008F4C',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  primaryButtonText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  arrow: {
    marginLeft: 12,
    fontSize: 24,
    color: '#FFFFFF',
  },
  pressed: {
    opacity: 0.7,
  },
  signInRow: {
    marginTop: 8,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
  },
  signInPrompt: {
    fontSize: 12,
    color: '#52685F',
  },
  signInButton: {
    minWidth: 48,
    minHeight: 48,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signInLink: {
    fontSize: 12,
    fontWeight: '700',
    color: '#006B39',
  },
});


// ===========================================================================
// ProgressSteps styles (used by src/components/ProgressSteps.jsx)
// ===========================================================================

export const progressStepsStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  step: {
    width: 64,
    alignItems: 'center',
  },
  circle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#CBD5CF',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleDone: {
    borderColor: '#008F4C',
    backgroundColor: '#008F4C',
  },
  circleActive: {
    borderColor: '#008F4C',
  },
  icon: {
    fontSize: 14,
    color: '#52685F',
  },
  iconDone: {
    fontWeight: '700',
    color: '#FFFFFF',
  },
  label: {
    marginTop: 4,
    fontSize: 9,
    lineHeight: 12,
    textAlign: 'center',
    color: '#18332A',
  },
  line: {
    flex: 1,
    height: 2,
    marginTop: 15,
    backgroundColor: '#CBD5CF',
  },
  lineDone: {
    backgroundColor: '#008F4C',
  },
});


// ===========================================================================
// RewardScreen styles (used by src/screens/RewardScreen.jsx)
// ===========================================================================

export const rewardScreenStyles = StyleSheet.create({
  messageText: {
    paddingVertical: 16,
    fontSize: 13,
    textAlign: 'center',
    color: '#52685F',
  },
  background: {
    flex: 1,
    backgroundColor: '#E4F1E7',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
  },
  screen: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 8,
    // extra space so the bottom tab bar does not cover the last cards
    paddingBottom: 110,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  headline: {
    fontSize: 28,
    lineHeight: 32,
    fontWeight: '700',
    color: '#10264D',
  },
  pointsPill: {
    minHeight: 48,
    paddingHorizontal: 12,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  pointsIcon: {
    fontSize: 20,
  },
  pointsLabel: {
    fontSize: 10,
    color: '#52685F',
  },
  pointsValue: {
    fontSize: 18,
    lineHeight: 20,
    fontWeight: '700',
    color: '#008F4C',
  },
  chevron: {
    fontSize: 22,
    color: '#18332A',
  },
  panel: {
    paddingVertical: 12,
    paddingHorizontal: 6,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  category: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 2,
  },
  iconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#EEF3F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  iconCircleSelected: {
    backgroundColor: '#008F4C',
  },
  categoryIcon: {
    fontSize: 22,
  },
  categoryLabel: {
    fontSize: 10,
    lineHeight: 13,
    textAlign: 'center',
    color: '#18332A',
  },
  banner: {
    minHeight: 110,
    padding: 16,
    borderRadius: 24,
    backgroundColor: '#DDF1C9',
    flexDirection: 'row',
    alignItems: 'center',
  },
  bannerText: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 17,
    lineHeight: 23,
    fontWeight: '700',
    color: '#10264D',
  },
  bannerButton: {
    alignSelf: 'flex-start',
    marginTop: 10,
    minHeight: 40,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: '#0E3B2B',
    justifyContent: 'center',
  },
  bannerButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  bannerEmoji: {
    marginLeft: 8,
    fontSize: 54,
  },
  section: {
    gap: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#10264D',
  },
  linkButton: {
    minHeight: 40,
    paddingHorizontal: 4,
    justifyContent: 'center',
  },
  link: {
    fontSize: 12,
    fontWeight: '700',
    color: '#006B39',
  },
  cardRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  card: {
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  cardImage: {
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardIcon: {
    fontSize: 30,
  },
  cardBody: {
    padding: 6,
  },
  cardName: {
    fontSize: 11,
    fontWeight: '700',
    color: '#10264D',
  },
  cardSubtitle: {
    marginBottom: 4,
    fontSize: 9,
    color: '#52685F',
  },
  costChip: {
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    backgroundColor: '#D1F1D9',
  },
  costText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#006B39',
  },
  pressed: {
    opacity: 0.7,
  },
});


// ===========================================================================
// InfoRewardScreen styles (used by src/screens/InfoRewardScreen.jsx)
// ===========================================================================

export const infoRewardScreenStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flexGrow: 1,
  },
  // Dark green header area at the top (back button, title, subtitle and the reward picture)
  top: {
    backgroundColor: '#0B6B3A',
  },
  topContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 28,
    lineHeight: 30,
    color: '#10264D',
  },
  headline: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  headerSpace: {
    width: 40,
  },
  subtitle: {
    marginTop: 6,
    fontSize: 12,
    lineHeight: 16,
    textAlign: 'center',
    color: '#D1F1D9',
  },
  hero: {
    marginTop: 12,
    height: 120,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroIcon: {
    fontSize: 60,
  },
  body: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 14,
    // space reserved for the bottom tab bar
    paddingBottom: 100,
  },
  title: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700',
    color: '#10264D',
  },
  description: {
    marginTop: 2,
    fontSize: 13,
    color: '#52685F',
  },
  infoRow: {
    marginTop: 12,
    flexDirection: 'row',
    gap: 10,
  },
  infoBox: {
    flex: 1,
    padding: 10,
    borderRadius: 12,
    backgroundColor: '#EAF6EE',
  },
  infoLabel: {
    fontSize: 11,
    color: '#52685F',
  },
  infoValue: {
    marginTop: 2,
    fontSize: 15,
    fontWeight: '700',
    color: '#10264D',
  },
  infoUnit: {
    fontSize: 11,
    fontWeight: '600',
    color: '#52685F',
  },
  detailsCard: {
    marginTop: 12,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#DCE5DF',
    backgroundColor: '#FFFFFF',
  },
  detailsText: {
    fontSize: 12,
    lineHeight: 17,
    color: '#18332A',
  },
  detailsTitle: {
    marginTop: 10,
    marginBottom: 6,
    fontSize: 13,
    fontWeight: '700',
    color: '#10264D',
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 3,
  },
  stepNumber: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#008F4C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumberText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  stepText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 16,
    color: '#18332A',
  },
  spacer: {
    flexGrow: 1,
    minHeight: 12,
  },
  primaryButton: {
    minHeight: 50,
    paddingHorizontal: 18,
    borderRadius: 25,
    backgroundColor: '#0B6B3A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  outlineButton: {
    marginTop: 10,
    minHeight: 50,
    paddingHorizontal: 18,
    borderRadius: 25,
    borderWidth: 1.5,
    borderColor: '#0B6B3A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0B6B3A',
  },
  pressed: {
    opacity: 0.7,
  },
});


// ===========================================================================
// ProfileScreen styles (used by src/screens/ProfileScreen.jsx)
// ===========================================================================

export const profileScreenStyles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#E4F1E7',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
  },
  screen: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 8,
    // extra space so the bottom tab bar does not cover the last card
    paddingBottom: 110,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#D1F1D9',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#006B39',
  },
  headerText: {
    flex: 1,
  },
  headline: {
    fontSize: 22,
    lineHeight: 26,
    fontWeight: '700',
    color: '#10264D',
  },
  description: {
    fontSize: 12,
    lineHeight: 16,
    color: '#52685F',
  },
  pointsCard: {
    padding: 14,
    borderRadius: 20,
    backgroundColor: '#0B6B3A',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  pointsIcon: {
    fontSize: 30,
  },
  pointsText: {
    flex: 1,
  },
  pointsLabel: {
    fontSize: 12,
    color: '#D1F1D9',
  },
  pointsValue: {
    fontSize: 28,
    lineHeight: 32,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  smallButton: {
    minHeight: 40,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0B6B3A',
  },
  panel: {
    padding: 12,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
  },
  statRow: {
    flexDirection: 'row',
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 20,
  },
  statValue: {
    marginTop: 2,
    fontSize: 15,
    fontWeight: '700',
    color: '#10264D',
  },
  statLabel: {
    fontSize: 9,
    lineHeight: 12,
    textAlign: 'center',
    color: '#52685F',
  },
  levelRow: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E3ECE6',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  levelIcon: {
    fontSize: 26,
  },
  levelText: {
    flex: 1,
  },
  levelName: {
    marginBottom: 6,
    fontSize: 13,
    fontWeight: '700',
    color: '#10264D',
  },
  progressTrack: {
    height: 7,
    borderRadius: 4,
    backgroundColor: '#E3ECE6',
    overflow: 'hidden',
  },
  progressFill: {
    height: 7,
    borderRadius: 4,
    backgroundColor: '#008F4C',
  },
  levelHint: {
    marginTop: 4,
    fontSize: 10,
    color: '#52685F',
  },
  menuRow: {
    minHeight: 52,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  menuRowBorder: {
    borderTopWidth: 1,
    borderTopColor: '#E3ECE6',
  },
  menuIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#D1F1D9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIconText: {
    fontSize: 16,
  },
  menuText: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#10264D',
  },
  menuSubtitle: {
    fontSize: 10,
    lineHeight: 14,
    color: '#52685F',
  },
  chevron: {
    fontSize: 22,
    color: '#18332A',
  },
  panelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  panelTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#10264D',
  },
  linkButton: {
    minHeight: 40,
    paddingHorizontal: 4,
    justifyContent: 'center',
  },
  link: {
    fontSize: 12,
    fontWeight: '700',
    color: '#006B39',
  },
  previewRow: {
    flexDirection: 'row',
    gap: 8,
  },
  previewCard: {
    flex: 1,
  },
  previewImage: {
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewIcon: {
    fontSize: 26,
  },
  previewName: {
    marginTop: 4,
    fontSize: 10,
    fontWeight: '700',
    color: '#10264D',
  },
  previewPoints: {
    fontSize: 10,
    fontWeight: '700',
    color: '#006B39',
  },
  pressed: {
    opacity: 0.7,
  },
});


// ===========================================================================
// MyCardScreen styles (used by src/screens/MyCardScreen.jsx)
// ===========================================================================

export const myCardScreenStyles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#E4F1E7',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.55)',
  },
  screen: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 8,
    // extra space so the bottom tab bar does not cover the Continue button
    paddingBottom: 110,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 28,
    lineHeight: 30,
    color: '#10264D',
  },
  headerText: {
    flex: 1,
    paddingRight: 50,
    alignItems: 'center',
  },
  headline: {
    fontSize: 26,
    lineHeight: 32,
    fontWeight: '700',
  },
  greenText: {
    color: '#008F4C',
  },
  navyText: {
    color: '#10264D',
  },
  subtitle: {
    marginTop: 2,
    fontSize: 12,
    lineHeight: 16,
    textAlign: 'center',
    color: '#52685F',
  },
  // The green membership card
  card: {
    height: 170,
    padding: 16,
    borderRadius: 18,
    backgroundColor: '#0B8A4A',
    overflow: 'hidden',
    justifyContent: 'space-between',
  },
  // Decorative lighter circle in the corner of the card
  cardCircle: {
    position: 'absolute',
    right: -40,
    bottom: -60,
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardBrand: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  cardNfc: {
    fontSize: 18,
    fontWeight: '700',
    color: '#D1F1D9',
  },
  cardName: {
    marginTop: -28,
    fontSize: 14,
    color: '#D1F1D9',
  },
  cardBottom: {
    flexDirection: 'row',
    gap: 28,
  },
  cardLabel: {
    fontSize: 10,
    color: '#D1F1D9',
  },
  cardValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  // The two big buttons under the card (Show QR Code and Tap with NFC)
  actionRow: {
    flexDirection: 'row',
    gap: 10,
  },
  actionButton: {
    flex: 1,
    minHeight: 52,
    padding: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionIcon: {
    fontSize: 20,
    fontWeight: '700',
    color: '#008F4C',
  },
  actionText: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#10264D',
  },
  actionSubtitle: {
    fontSize: 9,
    lineHeight: 12,
    color: '#52685F',
  },
  sectionTitle: {
    marginTop: 4,
    fontSize: 14,
    fontWeight: '700',
    color: '#10264D',
  },
  // One row in the Card Options list
  optionRow: {
    minHeight: 48,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: '#CDEBD3',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  optionText: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#10264D',
  },
  optionSubtitle: {
    fontSize: 10,
    lineHeight: 13,
    color: '#52685F',
  },
  chevron: {
    fontSize: 22,
    color: '#18332A',
  },
  // "Add to Apple Wallet" (dark) and "Add to Google Wallet" (light) buttons
  walletDark: {
    minHeight: 48,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: '#3A3A3C',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  walletLight: {
    minHeight: 48,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DCE5DF',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  walletIcon: {
    fontSize: 20,
  },
  walletTextLight: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  walletTextDark: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    color: '#10264D',
  },
  walletChevronLight: {
    fontSize: 22,
    color: '#FFFFFF',
  },
  walletChevronDark: {
    fontSize: 22,
    color: '#18332A',
  },
  spacer: {
    flexGrow: 1,
    minHeight: 8,
  },
  outlineButton: {
    minHeight: 50,
    paddingHorizontal: 18,
    borderRadius: 25,
    borderWidth: 1.5,
    borderColor: '#0B6B3A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0B6B3A',
  },
  pressed: {
    opacity: 0.7,
  },
});



// ===========================================================================
// MyActivity styles (used by src/screens/MyActivity.jsx)
// ===========================================================================

export const myActivityStyles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#E4F1E7',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
  },
  screen: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 8,
    // extra space so the bottom tab bar does not cover the last rows
    paddingBottom: 110,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 28,
    lineHeight: 30,
    color: '#10264D',
  },
  headerText: {
    flex: 1,
  },
  headline: {
    fontSize: 24,
    lineHeight: 28,
    fontWeight: '700',
  },
  greenText: {
    color: '#008F4C',
  },
  navyText: {
    color: '#10264D',
  },
  subtitle: {
    fontSize: 10,
    lineHeight: 14,
    color: '#52685F',
  },
  // "Total EcoPoints" pill at the top right
  pointsPill: {
    minHeight: 44,
    paddingHorizontal: 10,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  pointsIcon: {
    fontSize: 18,
  },
  pointsLabel: {
    fontSize: 9,
    color: '#52685F',
  },
  pointsValue: {
    fontSize: 16,
    lineHeight: 18,
    fontWeight: '700',
    color: '#008F4C',
  },
  chevron: {
    fontSize: 20,
    color: '#18332A',
  },
  // Row of filter chips (All, Food Waste, Recycling, Paper/Card, General)
  chipScroll: {
    flexGrow: 0,
  },
  chipRow: {
    gap: 8,
    paddingRight: 8,
  },
  chip: {
    minHeight: 36,
    paddingHorizontal: 12,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  chipSelected: {
    backgroundColor: '#008F4C',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#18332A',
  },
  chipTextSelected: {
    color: '#FFFFFF',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  panel: {
    padding: 12,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
  },
  panelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  panelTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#10264D',
  },
  // "This Month" button that changes the period
  periodButton: {
    minHeight: 36,
    paddingHorizontal: 6,
    justifyContent: 'center',
  },
  periodText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#008F4C',
  },
  linkButton: {
    minHeight: 36,
    paddingHorizontal: 4,
    justifyContent: 'center',
  },
  link: {
    fontSize: 12,
    fontWeight: '700',
    color: '#006B39',
  },
  // The four "Your Impact" numbers
  impactRow: {
    flexDirection: 'row',
  },
  impactItem: {
    flex: 1,
    alignItems: 'center',
  },
  impactIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#D1F1D9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  impactIcon: {
    fontSize: 20,
  },
  impactValue: {
    marginTop: 4,
    fontSize: 15,
    fontWeight: '700',
    color: '#10264D',
  },
  impactLabel: {
    fontSize: 9,
    lineHeight: 12,
    textAlign: 'center',
    color: '#52685F',
  },
  emptyText: {
    paddingVertical: 12,
    fontSize: 12,
    textAlign: 'center',
    color: '#52685F',
  },
  // One row of the Recent Activity list
  activityRow: {
    marginTop: 6,
    padding: 10,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  activityIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activityIcon: {
    fontSize: 20,
  },
  activityText: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#10264D',
  },
  activityMeta: {
    fontSize: 10,
    lineHeight: 14,
    color: '#52685F',
  },
  activityPoints: {
    alignItems: 'flex-end',
  },
  activityValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#008F4C',
  },
  activityUnit: {
    fontSize: 9,
    color: '#52685F',
  },
  pressed: {
    opacity: 0.7,
  },
});
// ---------------------------------------------------------------------------
// Shared "header box": a see-through white box behind the title area at the top of a
// screen, so the text is readable over the background picture. Change it here and every
// screen that uses it changes. Use it like:  style={[styles.header, headerBoxStyle]}
// ---------------------------------------------------------------------------
export const headerBoxStyle = {
  backgroundColor: 'rgba(255, 255, 255, 0.92)',
  borderRadius: 20,
  paddingHorizontal: 14,
  paddingVertical: 10,
};
