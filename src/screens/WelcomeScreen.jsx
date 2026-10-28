// IMPORTS

import {
  Alert,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'; 


const features = [
  { id: 'points', icon: '🌱', label: 'Earn EcoPoints' },
  { id: 'bins', icon: '📍', label: 'Find Nearby Smart Bins' },
  { id: 'rewards', icon: '🎁', label: 'Redeem Rewards' },
  { id: 'learn', icon: '♻️', label: 'Learn & Recycle' },
];




// Welcome screen function to return JSX describing the interface

export default function WelcomeScreen() {
  function handleGetStarted() {
    Alert.alert('Get started', 'connect this button to sign up next');
  }

  function handleSignIn() {
    Alert.alert('Sign in', 'connect this link to sign in next');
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
            <View style={styles.headingGroup}>
              <Text accessibilityRole="header" style={styles.headline}>
                Small Actions.{'\n'}
                <Text style={styles.greenText}>Cleaner Cities.</Text>
                {'\n'}Real Rewards.
              </Text>

              <Text style={styles.description}>
                Dispose of waste correctly, earn EcoPoints and make a greener future together.
              </Text>
            </View>

          </View>

          <View style={styles.spacer} />

          <View style={styles.bottomPanel}>
            <View style={styles.featurePanel}>
              {features.map((feature) => (
                <View key={feature.id} style={styles.feature}>
                  <View style={styles.iconCircle}>
                    <Text accessible={false} style={styles.featureIcon}>
                      {feature.icon}
                    </Text>
                  </View>
                  <Text style={styles.featureLabel}>{feature.label}</Text>
                </View>
              ))}
            </View>

            <Pressable
              accessibilityRole="button"
              onPress={handleGetStarted}
              style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
            >
              <Text style={styles.primaryButtonText}>Get started</Text>
              <Text accessible={false} style={styles.arrow}>→</Text>
            </Pressable>

            <View style={styles.signInRow}>
              <Text style={styles.signInPrompt}>Already have an account?</Text>
              <Pressable
                accessibilityRole="button"
                onPress={handleSignIn}
                style={({ pressed }) => [styles.signInButton, pressed && styles.pressed]}
              >
                <Text style={styles.signInLink}>Sign in</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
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


