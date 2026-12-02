import { requireSupabase } from '../services/supabase';
// IMPORTS

import { useRef, useState } from 'react';
import {
  Alert,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { signUpScreenStyles as styles } from '../constants/CommonStyles';

// Sign up screen function to return JSX describing the interface

// ---------------------------------------------------------------------------
// WHAT THIS SCREEN DOES
// The create-account form. The person enters their name, email and a password, confirms
// the password and agrees to the terms. The form is checked before anything is sent,
// and once it passes the person is taken into the app.
// ---------------------------------------------------------------------------
export default function SignUpScreen({ navigation }) {
  const submitting = useRef(false);
  const [busy, setBusy] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed] = useState(false);

  // Runs when the back arrow is tapped. Returns to the previous screen.
  function handleBack() {
    navigation.goBack();
  }

  // Runs when 'Create Account' is tapped. Checks that every field is filled in, the email
  // looks valid, the password has at least 6 characters, both passwords match and the
  // terms box is ticked. If something is wrong a message says what to fix. If everything
  // is fine the account is created.
  async function handleCreateAccount() {
    if (submitting.current) return;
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

    submitting.current = true;
    setBusy(true);
    try {
      const { data, error } = await requireSupabase().auth.signUp({
        email: address, password,
        options: { data: { full_name: name } },
      });
      if (error) throw error;
      // With Confirm Email disabled in Supabase, signup supplies the session.
      // AuthProvider opens Home only after Supabase actually signs the user in.
      if (!data.session) {
        Alert.alert('Email confirmation still required', 'Check your inbox for a confirmation link, then log in.');
      }
    } catch (error) {
      Alert.alert('Could not create account', error.message || 'Check your connection and try again.');
    } finally { submitting.current = false; setBusy(false); }

  }

  // Runs when 'Continue with Google' is tapped. Google sign in is not connected yet.
  function handleGoogle() {
    Alert.alert('Google', 'connect Google sign in next');
  }

  // Runs when 'Log In' is tapped. Opens the Login screen for people who already have an
  // account.
  function handleLogIn() {
    navigation.navigate('Login');
  }

  // Runs when 'Terms and Conditions' is tapped. This is a placeholder: the real page
  // still needs to be added.
  function handleTerms() {
    Alert.alert('Terms and Conditions', 'add the terms page or link here');
  }

  // Runs when 'Privacy Policy' is tapped. This is a placeholder: the real page still
  // needs to be added.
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
                disabled={busy}
                accessibilityState={{ disabled: busy, busy }}
                onPress={handleCreateAccount}
                style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
              >
                <Text style={styles.primaryButtonText}>{busy ? 'Creating account…' : 'Create Account'}</Text>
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
