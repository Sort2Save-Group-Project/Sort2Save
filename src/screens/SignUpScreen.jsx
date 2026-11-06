// IMPORTS

import { useState } from 'react';
import {
  Alert,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Sign up screen function to return JSX describing the interface

export default function SignUpScreen({ navigation }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed] = useState(false);

  function handleBack() {
    navigation.goBack();
  }

  function handleCreateAccount() {
    const name = fullName.trim();
    const address = email.trim();

    if (!name || !address || !password || !confirmPassword) {
      Alert.alert('Missing details', 'Please fill in every field.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(address)) {
      Alert.alert('Invalid email', 'Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Weak password', 'Your password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Passwords do not match', 'Please check both passwords and try again.');
      return;
    }
    if (!agreed) {
      Alert.alert('Terms required', 'Please agree to the Terms and Conditions and Privacy Policy.');
      return;
    }

    // TODO: call Supabase sign up here, and only go to Home if it succeeds
navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
  }

  function handleGoogle() {
    Alert.alert('Google', 'connect Google sign in next');
  }

  function handleLogIn() {
    navigation.navigate('Login');
  }

  function handleTerms() {
    Alert.alert('Terms and Conditions', 'add the terms page or link here');
  }

  function handlePrivacy() {
    Alert.alert('Privacy Policy', 'add the privacy policy page or link here');
  }

  return (
    <ImageBackground
      // Swap for your sign up image if you have one, e.g. signup-background.png
      source={require('../../assets/images/welcome-background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View pointerEvents="none" style={styles.overlay} />

      <SafeAreaView style={styles.screen}>
        <KeyboardAvoidingView
          style={styles.screen}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Go back"
              onPress={handleBack}
              style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
            >
              <Text accessible={false} style={styles.backIcon}>‹</Text>
            </Pressable>

            <View style={styles.spacer} />

            <View style={styles.card}>
              <Text accessibilityRole="header" style={styles.title}>
                <Text style={styles.greenText}>Create Your </Text>
                <Text style={styles.navyText}>Account</Text>
              </Text>
              <Text style={styles.subtitle}>
                Join Sort2Save and make a positive impact.
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Full Name"
                placeholderTextColor="#8A9A92"
                value={fullName}
                onChangeText={setFullName}
                autoCapitalize="words"
                autoComplete="name"
              />

              <TextInput
                style={styles.input}
                placeholder="Email Address"
                placeholderTextColor="#8A9A92"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                keyboardType="email-address"
              />

              <View style={styles.passwordRow}>
                <TextInput
                  style={styles.passwordInput}
                  placeholder="Password"
                  placeholderTextColor="#8A9A92"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="password-new"
                />
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
                  onPress={() => setShowPassword((value) => !value)}
                  style={styles.toggleButton}
                >
                  <Text style={styles.toggleText}>{showPassword ? 'Hide' : 'Show'}</Text>
                </Pressable>
              </View>

              <View style={styles.passwordRow}>
                <TextInput
                  style={styles.passwordInput}
                  placeholder="Confirm Password"
                  placeholderTextColor="#8A9A92"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry={!showConfirm}
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="password-new"
                />
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                  onPress={() => setShowConfirm((value) => !value)}
                  style={styles.toggleButton}
                >
                  <Text style={styles.toggleText}>{showConfirm ? 'Hide' : 'Show'}</Text>
                </Pressable>
              </View>

              <View style={styles.termsRow}>
                <Pressable
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: agreed }}
                  accessibilityLabel="Agree to the Terms and Conditions and Privacy Policy"
                  onPress={() => setAgreed((value) => !value)}
                  style={styles.checkboxHit}
                >
                  <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
                    {agreed && <Text style={styles.checkmark}>✓</Text>}
                  </View>
                </Pressable>
                <Text style={styles.termsText}>
                  I agree to the{' '}
                  <Text style={styles.termsLink} onPress={handleTerms}>
                    Terms and Conditions
                  </Text>{' '}
                  and{' '}
                  <Text style={styles.termsLink} onPress={handlePrivacy}>
                    Privacy Policy
                  </Text>
                  .
                </Text>
              </View>

              <Pressable
                accessibilityRole="button"
                onPress={handleCreateAccount}
                style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
              >
                <Text style={styles.primaryButtonText}>Create Account</Text>
                <Text accessible={false} style={styles.arrow}>→</Text>
              </Pressable>

              <View style={styles.dividerRow}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>OR</Text>
                <View style={styles.dividerLine} />
              </View>

              <Pressable
                accessibilityRole="button"
                onPress={handleGoogle}
                style={({ pressed }) => [styles.googleButton, pressed && styles.pressed]}
              >
                <Text accessible={false} style={styles.googleLogo}>G</Text>
                <Text style={styles.googleButtonText}>Continue with Google</Text>
              </Pressable>

              <View style={styles.logInRow}>
                <Text style={styles.logInPrompt}>Already have an account?</Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={handleLogIn}
                  style={({ pressed }) => [styles.logInButton, pressed && styles.pressed]}
                >
                  <Text style={styles.logInLink}>Log In</Text>
                </Pressable>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ImageBackground>
  );
}

//STYLING BELOW
// Sizes are kept small on purpose so the whole form fits on one phone screen.

const styles = StyleSheet.create({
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