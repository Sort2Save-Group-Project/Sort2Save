// IMPORTS

import {
  ImageBackground,
  Pressable,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProgressSteps from '../components/ProgressSteps';
import { nfcVerificationInfoStyles as styles } from '../constants/CommonStyles';


// Steps shown at the top (fixed list, no API needed)
const steps = [
  { id: 'verified', label: 'Verified', icon: '📱', state: 'done' },
  { id: 'item', label: 'Select Item\n(At smart bin)', icon: '🗑️', state: 'active' },
  { id: 'dispose', label: 'Dispose Waste', icon: '♻️', state: 'todo' },
  { id: 'earn', label: 'Dispose & Earn', icon: '🌱', state: 'todo' },
];




// NFC verification info screen function to return JSX describing the interface


// ---------------------------------------------------------------------------
// WHAT THIS SCREEN DOES
// Shown after verification. It explains that the person is verified and should now
// choose the waste item on the smart bin's own screen. The step tracker is one step
// further along.
// ---------------------------------------------------------------------------
export default function NfcVerificationInfo({navigation}) {

  // Runs when the back arrow is tapped. Returns to the previous screen.
  function handleBack() {
    navigation.goBack();
  }

  // Runs when the X is tapped. Closes this screen and goes back.
  function handleClose() {
    navigation.goBack();
  }

  // Runs when 'Continue' is tapped. For now it opens the Success screen. In the finished
  // app the server's result would decide between Success and Wrong Bin.
  function handleContinue() {
    // API TODO: the server should confirm the verification before this step.
    // The next step is the disposal check (scanning the bin's QR code). Points are awarded
    // by the server once per disposal attempt, never by the phone.
    // For now this opens the success screen. Use 'ScanError' to preview the wrong bin screen.
    // In the finished app the server's disposal result decides which one opens.
    navigation.navigate('ScanSuccess');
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

        <View style={styles.card}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close"
            onPress={handleClose}
            style={styles.closeButton}
          >
            <Text style={styles.closeText}>✕</Text>
          </Pressable>

          <View style={styles.titleRow}>
            <View style={styles.titleIcon}>
              <Text accessible={false} style={styles.titleIconText}>📋</Text>
            </View>
            <View style={styles.titleText}>
              <Text accessibilityRole="header" style={styles.title}>
                Select your waste item at the smart bin
              </Text>
            </View>
          </View>

          <Text style={styles.description}>
            Your identity is verified. Now use the smart bin screen to choose the correct waste category.
          </Text>

          <View style={styles.image}>
            <Text accessible={false} style={styles.imageIcon}>🖥️</Text>
          </View>

          <View style={styles.stepsWrap}>
            <ProgressSteps steps={steps} />
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={handleContinue}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
          >
            <Text style={styles.primaryButtonText}>Continue</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}
