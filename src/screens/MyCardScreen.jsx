// IMPORTS

import {
  Alert,
  ImageBackground,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import useLoad from '../hooks/useLoad';
import { fetchBalance } from '../services/pointsService';
import { fetchDisplayName, fetchMemberId } from '../services/profileService';
import { myCardScreenStyles as styles } from '../constants/CommonStyles';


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




// My card screen function to return JSX describing the interface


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
      Alert.alert('Tap with NFC', 'connect NFC next');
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
    <ImageBackground
      source={require('../../assets/images/welcome-background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View pointerEvents="none" style={styles.overlay} />

      <SafeAreaView style={styles.screen}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Go back"
              onPress={handleBack}
              style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
            >
              <Text accessible={false} style={styles.backIcon}>‹</Text>
            </Pressable>

            <View style={styles.headerText}>
              <Text accessibilityRole="header" style={styles.headline}>
                <Text style={styles.greenText}>My </Text>
                <Text style={styles.navyText}>Card</Text>
              </Text>
              <Text style={styles.subtitle}>
                Your Sort2Save virtual card for NFC/QR verification at smart bins.
              </Text>
            </View>
          </View>

          <View style={styles.card}>
            <View style={styles.cardCircle} />

            <View style={styles.cardTop}>
              <Text style={styles.cardBrand}>Sort2Save</Text>
              <Text accessible={false} style={styles.cardNfc}>)))</Text>
            </View>
            <Text style={styles.cardName}>{name}</Text>

            <View style={styles.cardBottom}>
              <View>
                <Text style={styles.cardLabel}>Member ID</Text>
                <Text style={styles.cardValue}>{memberId}</Text>
              </View>
              <View>
                <Text style={styles.cardLabel}>EcoPoints</Text>
                <Text style={styles.cardValue}>{totalPoints.toLocaleString('en-GB')}</Text>
              </View>
            </View>
          </View>

          <View style={styles.actionRow}>
            {actions.map((action) => (
              <Pressable
                key={action.id}
                accessibilityRole="button"
                onPress={() => handleAction(action.id)}
                style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
              >
                <Text accessible={false} style={styles.actionIcon}>{action.icon}</Text>
                <View style={styles.actionText}>
                  <Text style={styles.actionTitle}>{action.title}</Text>
                  <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
                </View>
              </Pressable>
            ))}
          </View>

          <Text accessibilityRole="header" style={styles.sectionTitle}>Card Options</Text>
          {options.map((option) => (
            <Pressable
              key={option.id}
              accessibilityRole="button"
              onPress={() => handleOption(option)}
              style={({ pressed }) => [styles.optionRow, pressed && styles.pressed]}
            >
              <View style={styles.optionText}>
                <Text style={styles.optionTitle}>{option.title}</Text>
                <Text style={styles.optionSubtitle}>{option.subtitle}</Text>
              </View>
              <Text accessible={false} style={styles.chevron}>›</Text>
            </Pressable>
          ))}

          <Pressable
            accessibilityRole="button"
            onPress={() => handleWallet('Apple Wallet')}
            style={({ pressed }) => [styles.walletDark, pressed && styles.pressed]}
          >
            <Text accessible={false} style={styles.walletIcon}>👛</Text>
            <Text style={styles.walletTextLight}>Add to Apple Wallet</Text>
            <Text accessible={false} style={styles.walletChevronLight}>›</Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={() => handleWallet('Google Wallet')}
            style={({ pressed }) => [styles.walletLight, pressed && styles.pressed]}
          >
            <Text accessible={false} style={styles.walletIcon}>👛</Text>
            <Text style={styles.walletTextDark}>Add to Google Wallet</Text>
            <Text accessible={false} style={styles.walletChevronDark}>›</Text>
          </Pressable>

          <View style={styles.spacer} />

          <Pressable
            accessibilityRole="button"
            onPress={handleContinue}
            style={({ pressed }) => [styles.outlineButton, pressed && styles.pressed]}
          >
            <Text style={styles.outlineButtonText}>Continue</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}
