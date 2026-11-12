// IMPORTS

import {
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProgressSteps from '../components/ProgressSteps.jsx';


// Steps shown at the top (fixed list, no API needed)
const steps = [
  { id: 'scan', label: 'Scan Item', icon: '📷', state: 'done' },
  { id: 'verify', label: 'Verify (NFC)', icon: '📱', state: 'active' },
  { id: 'category', label: 'Select Category', icon: '🗑️', state: 'todo' },
  { id: 'earn', label: 'Dispose & Earn', icon: '🌱', state: 'todo' },
];

const benefits = [
  { id: 'secure', icon: '🛡️', label: 'Secure' },
  { id: 'quick', icon: '⚡', label: 'Quick' },
  { id: 'earn', icon: '🌿', label: 'Earn EcoPoints' },
];




// NFC verification screen function to return JSX describing the interface


export default function NfcVerification({navigation}) {

  function handleBack() {
    navigation.goBack();
  }

  function handleTapToVerify() {
    // API TODO 1: read the NFC tag or card. This needs a package such as react-native-nfc-manager
    // and a development build. NFC does NOT work in Expo Go, so the real reader needs a build.
    // API TODO 2: send the result to a Supabase function that confirms this user is at the
    // smart bin. Verification must be decided by the server, never by the phone.
    // Put the calls in src/services/ (for example verifyService.js).
    // For now this just opens the next screen so the flow can be tested.
    navigation.navigate('NfcVerificationInfo');
  }

  return (
    <ImageBackground
      source={require('../../assets/images/welcome-background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View pointerEvents="none" style={styles.overlay} />

      <SafeAreaView style={styles.screen}>
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={handleBack}
            style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
          >
            <Text accessible={false} style={styles.backIcon}>‹</Text>
          </Pressable>
          <Text accessibilityRole="header" style={styles.headline}>NFC Verification</Text>
          <View style={styles.headerSpace} />
        </View>

        <View style={styles.stepsWrap}>
          <ProgressSteps steps={steps} />
        </View>

        <View style={styles.card}>
          <View style={styles.image}>
            <Text accessible={false} style={styles.imageIcon}>🖥️</Text>
          </View>

          <Text accessibilityRole="header" style={styles.title}>Identify Yourself at the Smart Bin</Text>
          <Text style={styles.description}>
            Tap your phone or registered NFC card on the reader to continue
          </Text>

          <View style={styles.benefitRow}>
            {benefits.map((benefit) => (
              <View key={benefit.id} style={styles.benefit}>
                <Text accessible={false} style={styles.benefitIcon}>{benefit.icon}</Text>
                <Text style={styles.benefitLabel}>{benefit.label}</Text>
              </View>
            ))}
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={handleTapToVerify}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
          >
            <Text accessible={false} style={styles.nfcIcon}>)))</Text>
            <Text style={styles.primaryButtonText}>Tap to Verify</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

//STYLING BELOW

const styles = StyleSheet.create({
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