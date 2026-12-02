// IMPORTS

import {
  ImageBackground,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { welcomeScreenStyles as styles } from '../constants/CommonStyles'; 


const features = [
  { id: 'points', icon: '🌱', label: 'Earn EcoPoints' },
  { id: 'bins', icon: '📍', label: 'Find Nearby Smart Bins' },
  { id: 'rewards', icon: '🎁', label: 'Redeem Rewards' },
  { id: 'learn', icon: '♻️', label: 'Learn & Recycle' },
];




// Welcome screen function to return JSX describing the interface


// ---------------------------------------------------------------------------
// WHAT THIS SCREEN DOES
// This is the first screen people see. It introduces the app with a short tagline, four
// feature icons and two buttons: 'Get started' to create an account and 'Sign in' for
// people who already have one.
// ---------------------------------------------------------------------------
export default function WelcomeScreen({navigation}) {

  // Runs when the person taps 'Get started'. Opens the Sign Up screen.
  function handleGetStarted() {
    navigation.navigate('SignUp');
  }

  // Runs when the person taps 'Sign in'. Opens the Login screen.
  function handleSignIn() {
    navigation.navigate('Login');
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
