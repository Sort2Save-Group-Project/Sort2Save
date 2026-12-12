// IMPORTS

import {
  Alert,
  ImageBackground,
  StyleSheet,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import useLoad from '../hooks/useLoad';
import { fetchBalance } from '../services/pointsService';
import { fetchDisplayName, fetchMemberId } from '../services/profileService';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Path, Circle } from 'react-native-svg';


// The name, member id and EcoPoints come from Supabase (profileService.js and pointsService.js).

// The two big buttons under the card (fixed list, no API needed)
const actions = [
  { id: 'qr', icon: '▦', title: 'Show QR Code', subtitle: 'Scan at smart bin' },
  { id: 'nfc', icon: ')))', title: 'Tap with NFC', subtitle: 'Hold your phone near the bin' },
];

// The card options list (fixed list, no API needed)
const options = [
  { id: 'activity', title: 'Card Activity', subtitle: 'View your scans, disposals and earn points' },
  { id: 'security', title: 'Security & Privacy', subtitle: 'Manage card security and data usage' },
  { id: 'settings', title: 'Card Settings', subtitle: 'Rename, deactivate or refresh your card' },
];


// ---------------------------------------------------------------------------
// WHAT THIS SCREEN DOES
// My Card. It shows the person's virtual Sort2Save card with their name, member id and
// EcoPoints. It is meant to be used at smart bins with a QR code or by tapping NFC. The
// QR, NFC and wallet buttons are not connected yet.
// ---------------------------------------------------------------------------
export default function MyCardScreen({navigation}) {
  const { data: name } = useLoad(fetchDisplayName, '');
  const { data: memberId } = useLoad(fetchMemberId, '');
  const { data: totalPoints } = useLoad(fetchBalance, 0);

  // Runs when the back arrow is tapped. Goes back, or to Home if there is nothing to go
  // back to.
  function handleBack() {
    // If this screen was opened from Home it is the first screen of the Scan tab,
    // so there is nothing to go back to. In that case go to Home.
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Home');
    }
  }

  // Runs when 'Show QR Code' or 'Tap with NFC' is tapped. Neither is built yet. The QR
  // code should come from the server as a short-lived code.
  function handleAction(id) {
    if (id === 'qr') {
      // API TODO 2: ask the server for a short-lived QR code for this user and draw it
      // (for example with the react-native-qrcode-svg package). The QR code must NOT be the
      // plain member id: the server should issue a token that expires and can be refreshed.
      Alert.alert('Show QR Code', 'connect the QR code next');
    } else {
      // API TODO 3: NFC needs a package such as react-native-nfc-manager and a development
      // build. It does NOT work in Expo Go. The server must check the result.
      navigation.navigate('NfcVerification');
    }
  }

  // Runs when a card option row is tapped. Those screens are not built yet.
  function handleOption(option) {
    // navigation TODO: open each screen (card activity, security and privacy, card settings).
    // API TODO 4: "refresh your card" and "deactivate" must be done by the server.
    Alert.alert(option.title, 'connect the ' + option.title + ' screen next');
  }

  // Runs when 'Add to Apple Wallet' or 'Add to Google Wallet' is tapped. Not connected
  // yet.
  function handleWallet(name) {
    // API TODO 5: Apple Wallet and Google Wallet need a signed pass issued by the server
    // and a native build. They do not work in Expo Go.
    Alert.alert(name, 'connect ' + name + ' next');
  }

  // Runs when 'Continue' is tapped. Goes back to Home.
  function handleContinue() {
    navigation.navigate('Home');
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={handleBack} style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
            <Ionicons name="chevron-back" size={21} color="#777F7B"/>
          </Pressable>
          <Text accessibilityRole="header" style={styles.headline}><Text style={styles.greenText}>My </Text>Card</Text>
          <Text style={styles.subtitle}>Your Sort2Save virtual card for NFC/QR{"\n"}verification at smart bins.</Text>
        </View>

        <ImageBackground source={require('../../assets/images/my-card-background.png')} resizeMode="cover" style={styles.card} imageStyle={styles.cardImage}>
          <View style={styles.cardTop}>
            <Text style={styles.cardBrand}><Text style={styles.cardBrandGreen}>Sort</Text>2Save</Text>
            <NfcSymbol color="#FFFFFF" size={27}/>
          </View>
          <Text style={styles.cardName} numberOfLines={1}>{name}</Text>
          <View style={styles.cardBottom}>
            <View style={styles.cardField}>
              <Text style={styles.cardLabel}>Member ID</Text>
              <Text style={styles.cardValue} numberOfLines={1}>{memberId}</Text>
            </View>
            <View style={styles.cardDivider}/>
            <View style={styles.cardField}>
              <Text style={styles.cardLabel}>EcoPoints</Text>
              <Text style={styles.cardValue} numberOfLines={1}>{totalPoints.toLocaleString('en-GB')}</Text>
            </View>
          </View>
        </ImageBackground>

        <View style={styles.actionRow}>
          {actions.map((action) => (
            <Pressable key={action.id} accessibilityRole="button" onPress={() => handleAction(action.id)} style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}>
              {action.id === 'qr' ? <Ionicons accessible={false} name="qr-code-outline" size={25} color="#075638"/> : <NfcSymbol size={25} color="#075638"/>}
              <View style={styles.actionText}>
                <Text style={styles.actionTitle}>{action.title}</Text>
                <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
              </View>
            </Pressable>
          ))}
        </View>

        <Text accessibilityRole="header" style={styles.sectionTitle}>Card Options</Text>
        <View style={styles.options}>
          {options.map((option) => (
            <Pressable key={option.id} accessibilityRole="button" onPress={() => handleOption(option)} style={({ pressed }) => [styles.optionRow, pressed && styles.pressed]}>
              <View style={styles.optionText}>
                <Text style={styles.optionTitle}>{option.title}</Text>
                <Text style={styles.optionSubtitle}>{option.subtitle}</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#66736A"/>
            </Pressable>
          ))}
        </View>

        <View style={styles.walletGroup}>
          <Pressable accessibilityRole="button" onPress={() => handleWallet('Apple Wallet')} style={({ pressed }) => [styles.walletDark, pressed && styles.pressed]}>
            <View style={styles.appleLogo}><Ionicons name="logo-apple" size={29} color="#FFFFFF"/></View>
            <Text style={styles.walletTextLight}>Add to Apple Wallet</Text>
            <Ionicons name="chevron-forward" size={17} color="#FFFFFF"/>
          </Pressable>
          <Pressable accessibilityRole="button" onPress={() => handleWallet('Google Wallet')} style={({ pressed }) => [styles.walletLight, pressed && styles.pressed]}>
            <GoogleWalletMark/>
            <Text style={styles.walletTextDark}>Add to Google Wallet</Text>
            <Ionicons name="chevron-forward" size={17} color="#68736D"/>
          </Pressable>
        </View>

        <View style={styles.spacer}/>
        <Pressable accessibilityRole="button" onPress={handleContinue} style={({ pressed }) => [styles.outlineButton, pressed && styles.pressed]}>
          <Text style={styles.outlineButtonText}>Continue</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

function NfcSymbol({ color, size }) {
  return <Svg width={size} height={size} viewBox="0 0 32 32"><Circle cx="6" cy="16" r="1.5" fill={color}/><Path d="M11 12Q14 16 11 20M17 7Q24 16 17 25M23 3Q33 16 23 29" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round"/></Svg>;
}

function GoogleWalletMark() {
  return <Svg width="40" height="40" viewBox="0 0 50 50"><Path d="M7 11 Q25 24 18 42" stroke="#4285F4" strokeWidth="10" fill="none" strokeLinecap="round"/><Path d="M19 7 Q32 23 24 42" stroke="#EA4335" strokeWidth="10" fill="none" strokeLinecap="round"/><Path d="M28 7 Q40 23 32 43" stroke="#FBBC04" strokeWidth="10" fill="none" strokeLinecap="round"/><Path d="M39 7 Q49 23 41 44" stroke="#34A853" strokeWidth="10" fill="none" strokeLinecap="round"/></Svg>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { flexGrow: 1, paddingTop: 16, paddingHorizontal: 22, paddingBottom: 113 },
  header: { position: 'relative', alignItems: 'center', paddingHorizontal: 20, marginBottom: 32 },
  backButton: { position: 'absolute', left: -12, top: 3, width: 31, height: 31, borderRadius: 16, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', shadowColor: '#000000', shadowOpacity: 0.13, shadowOffset: { width: 0, height: 2 }, shadowRadius: 4, elevation: 3 },
  headline: { fontSize: 29, lineHeight: 36, fontWeight: '800', color: '#10264D', textAlign: 'center' },
  greenText: { color: '#008F4C' },
  subtitle: { color: '#17201A', fontSize: 12, lineHeight: 15, textAlign: 'center', marginTop: 4 },
  card: { alignSelf: 'center', width: '67%', maxWidth: 290, aspectRatio: 1.68, borderRadius: 13, overflow: 'hidden', backgroundColor: '#075638', paddingHorizontal: 14, paddingVertical: 13 },
  cardImage: { borderRadius: 13 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardBrand: { color: '#FFFFFF', fontSize: 23, fontWeight: '800', letterSpacing: -.5 },
  cardBrandGreen: { color: '#4BFFAE' },
  cardName: { color: '#FFFFFF', fontSize: 13, fontWeight: '500', marginTop: 1 },
  cardBottom: { marginTop: 'auto', flexDirection: 'row', alignItems: 'center', gap: 10 },
  cardField: { flex: 1, minWidth: 0 },
  cardDivider: { height: 25, width: 1, backgroundColor: 'rgba(255,255,255,0.44)' },
  cardLabel: { fontSize: 10, color: '#FFFFFF', marginBottom: 3 },
  cardValue: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  actionRow: { flexDirection: 'row', gap: 8, marginTop: 20 },
  actionButton: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 7, paddingHorizontal: 9, paddingVertical: 8, minHeight: 43, borderRadius: 9, backgroundColor: '#DCF6E6', shadowColor: '#438B68', shadowOpacity: .19, shadowOffset: { width: 0, height: 2 }, shadowRadius: 3, elevation: 2 },
  actionText: { flex: 1, minWidth: 0 },
  actionTitle: { fontSize: 10.8, color: '#075638', fontWeight: '600' },
  actionSubtitle: { fontSize: 9.5, lineHeight: 12, color: '#5D7165' },
  sectionTitle: { fontWeight: '700', fontSize: 15, color: '#141D17', marginTop: 19, marginBottom: 6 },
  options: { marginLeft: 20, gap: 7 },
  optionRow: { minHeight: 35, paddingVertical: 6, paddingLeft: 22, paddingRight: 9, borderRadius: 7, backgroundColor: '#C4EFD2', flexDirection: 'row', alignItems: 'center', gap: 4 },
  optionText: { flex: 1, minWidth: 0 },
  optionTitle: { fontSize: 10.5, fontWeight: '700', color: '#14211A' },
  optionSubtitle: { fontSize: 10, color: '#50625A', lineHeight: 12 },
  walletGroup: { marginTop: 26, gap: 10 },
  walletDark: { minHeight: 45, paddingHorizontal: 8, flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 13, backgroundColor: '#414141', shadowColor: '#000000', shadowOpacity: .15, shadowOffset: { width: 0, height: 2 }, shadowRadius: 4, elevation: 3 },
  appleLogo: { width: 40, height: 40, borderRadius: 10, backgroundColor: '#1C1C1C', alignItems: 'center', justifyContent: 'center' },
  walletTextLight: { flex: 1, fontSize: 13, color: '#FFFFFF', fontWeight: '600' },
  walletLight: { minHeight: 45, paddingHorizontal: 8, flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 13, backgroundColor: '#FFFFFF', borderWidth: StyleSheet.hairlineWidth, borderColor: '#EBEEEB', shadowColor: '#000000', shadowOpacity: .12, shadowOffset: { width: 0, height: 2 }, shadowRadius: 4, elevation: 2 },
  walletTextDark: { flex: 1, fontSize: 13, color: '#151C17', fontWeight: '600' },
  spacer: { minHeight: 38, flexGrow: 1 },
  outlineButton: { minHeight: 50, borderWidth: 1.8, borderColor: '#075638', borderRadius: 27, justifyContent: 'center', alignItems: 'center', marginHorizontal: 8 },
  outlineButtonText: { color: '#075638', fontSize: 20, fontWeight: '700' },
  pressed: { opacity: .72 },
});
