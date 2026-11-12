// IMPORTS

import {
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProgressSteps from '../components/ProgressSteps';


// Steps shown at the top (fixed list, no API needed)
const steps = [
  { id: 'verified', label: 'Verified', icon: '📱', state: 'done' },
  { id: 'item', label: 'Select Item\n(At smart bin)', icon: '🗑️', state: 'active' },
  { id: 'dispose', label: 'Dispose Waste', icon: '♻️', state: 'todo' },
  { id: 'earn', label: 'Dispose & Earn', icon: '🌱', state: 'todo' },
];




// NFC verification info screen function to return JSX describing the interface


export default function NfcVerificationInfo({navigation}) {

  function handleBack() {
    navigation.goBack();
  }

  function handleClose() {
    navigation.goBack();
  }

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