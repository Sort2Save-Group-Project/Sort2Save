// IMPORTS

import {
  ImageBackground,
  Pressable,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProgressSteps from '../components/ProgressSteps.jsx';
import { nfcVerificationStyles as styles } from '../constants/CommonStyles';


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


// ---------------------------------------------------------------------------
// WHAT THIS SCREEN DOES
// The step before disposing. The person is asked to tap their phone or card on the
// smart bin's reader to show they are at the bin. A step tracker shows progress. Real
// NFC reading is not built yet and needs a development build.
// ---------------------------------------------------------------------------
export default function NfcVerification({navigation}) {

  // Runs when the back arrow is tapped. Returns to the previous screen.
  function handleBack() {
    navigation.goBack();
  }

  // Runs when 'Tap to Verify' is tapped. For now it only opens the next screen so the
  // flow can be tested. Real verification must be decided by the server.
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
