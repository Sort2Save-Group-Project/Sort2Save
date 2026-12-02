import { requireSupabase } from '../services/supabase';
import { useRef, useState } from 'react';
import {
  Alert, ImageBackground, KeyboardAvoidingView, Platform, Pressable,
  ScrollView, StyleSheet, Text, TextInput, View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Svg, { Path } from 'react-native-svg';


function Leaf() {
  return (
    <Svg width={30} height={38} viewBox="0 0 30 38" accessible={false}>
      <Path d="M3 32C-3 15 10 5 29 2C30 20 23 34 7 34Z" fill="#008F4C" />
      <Path d="M3 37L23 10M10 27L10 18M15 21L23 20" stroke="#FFFFFF" strokeWidth="1.2" fill="none" />
    </Svg>
  );
}

function PasswordEye({ visible }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" accessible={false}>
      <Path d="M2 12S5.5 5 12 5S22 12 22 12S18.5 19 12 19S2 12 2 12Z" stroke="#00A640" strokeWidth="1.5" fill="none" />
      <Path d="M15.5 12A3.5 3.5 0 1 1 8.5 12A3.5 3.5 0 1 1 15.5 12" stroke="#00A640" strokeWidth="1.5" fill="none" />
      {!visible && <Path d="M4 21L21 3" stroke="#00A640" strokeWidth="1.8" />}
    </Svg>
  );
}

function GoogleMark() {
  return (
    <Svg width={26} height={26} viewBox="0 0 48 48" accessible={false}>
      <Path fill="#FFC107" d="M43.6 20.5H42V20H24V28H35.3C33.65 32.66 29.22 36 24 36C17.37 36 12 30.63 12 24S17.37 12 24 12C27.06 12 29.84 13.15 31.96 15.04L37.62 9.38C34.05 6.05 29.28 4 24 4C12.95 4 4 12.95 4 24S12.95 44 24 44S44 35.05 44 24C44 22.66 43.86 21.49 43.6 20.5Z" />
      <Path fill="#FF3D00" d="M6.3 14.69L12.87 19.51C14.65 15.11 18.95 12 24 12C27.06 12 29.84 13.15 31.96 15.04L37.62 9.38C34.05 6.05 29.28 4 24 4C16.32 4 9.66 8.34 6.3 14.69Z" />
      <Path fill="#4CAF50" d="M24 44C29.17 44 33.86 42.02 37.41 38.81L31.22 33.57C29.21 35.09 26.71 36 24 36C18.8 36 14.38 32.68 12.71 28.05L6.19 33.07C9.5 39.56 16.23 44 24 44Z" />
      <Path fill="#1976D2" d="M43.6 20.5H42V20H24V28H35.3C34.51 30.24 33.07 32.17 31.21 33.57L37.41 38.81C36.97 39.21 44 34 44 24C44 22.66 43.86 21.49 43.6 20.5Z" />
    </Svg>
  );
}

// ---------------------------------------------------------------------------
// WHAT THIS SCREEN DOES
// The sign-in screen for people who already have an account. They enter their email and
// password and tap Log In. The form is checked first, and a successful sign in takes
// them to the Home screen.
// ---------------------------------------------------------------------------
export default function LoginScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const passwordInput = useRef(null);
  const submitting = useRef(false);
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  // Runs when 'Log In' is tapped (or when the keyboard's go key is pressed). Checks the
  // email and password boxes, then signs the person in.
  async function handleLogIn() {
    if (submitting.current) return;
    if (!email.trim() || !password) {
      Alert.alert('Missing details', 'Please enter your email address and password.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      Alert.alert('Check your email', 'Please enter a valid email address.');
      return;
    }
    submitting.current = true;
    setBusy(true);
    try {
      const { error } = await requireSupabase().auth.signInWithPassword({ email: email.trim(), password });
      if (error) throw error;
      // AuthProvider receives the session and opens Home; never navigate on validation alone.
    } catch (error) {
      if (error.code === 'email_not_confirmed') {
        Alert.alert('Account not confirmed', 'This account still requires email confirmation. Follow the link in your existing confirmation email, then log in.');
      } else {
        Alert.alert('Could not log in', error.message || 'Check your connection and try again.');
      }
    } finally { submitting.current = false; setBusy(false); }
  }

  // Runs when 'Forgot Password?' is tapped. Password reset is not connected yet.
  function handleForgotPassword() {
    if (process.env.EXPO_PUBLIC_PASSWORD_RESET_ENABLED !== 'true') {
      Alert.alert('Password reset unavailable', 'Password reset is not enabled for this prototype yet.');
      return;
    }
    navigation.navigate('ResetPassword', { email: email.trim() });
  }

  // Runs when 'Continue with Google' is tapped. Google sign in is not connected yet.
  function handleGoogle() {
    // visual placeholder
  }

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      {/* Colour the real status-bar area rather than drawing fake system icons. */}
      <View style={{ height: insets.top, backgroundColor: '#008F4C' }} />
      <ImageBackground
        source={require('../../assets/images/welcome-background.png')}
        resizeMode="cover"
        style={styles.background}
      >
        <View pointerEvents="none" style={styles.overlay} />
        <KeyboardAvoidingView
          style={styles.screen}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={insets.top}
        >
          <ScrollView
            contentContainerStyle={[
              styles.content,
              { paddingBottom: Math.max(insets.bottom, 16),
                paddingLeft: Math.max(insets.left, 12),
                paddingRight: Math.max(insets.right, 12) },
            ]}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            showsVerticalScrollIndicator={false}
          >
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Go back"
              onPress={() => navigation.goBack()}
              style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
            >
              <Text accessible={false} style={styles.backArrow}>‹</Text>
            </Pressable>

            <View style={styles.photoSpace} />

            <View style={styles.card}>
              <View style={styles.brandRow}>
                <Text accessibilityRole="header" style={styles.brand}>
                  <Text style={styles.brandGreen}>Sort</Text>2Save
                </Text>
                <Leaf />
              </View>
              <Text style={styles.tagline}>Smart Waste. Cleaner Cities. Real Rewards.</Text>

              <TextInput
                accessibilityLabel="Email address"
                placeholder="Email Address"
                placeholderTextColor="#858D89"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                returnKeyType="next"
                onSubmitEditing={() => passwordInput.current?.focus()}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                style={[styles.field, styles.emailInput, focusedField === 'email' && styles.focused]}
              />
              <View style={[styles.field, styles.passwordRow, focusedField === 'password' && styles.focused]}>
                <TextInput
                  ref={passwordInput}
                  accessibilityLabel="Password"
                  placeholder="Password"
                  placeholderTextColor="#858D89"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="current-password"
                  returnKeyType="go"
                  onSubmitEditing={handleLogIn}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  style={styles.passwordInput}
                />
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
                  onPress={() => setShowPassword((previous) => !previous)}
                  style={styles.eyeButton}
                >
                  <PasswordEye visible={showPassword} />
                </Pressable>
              </View>
              <Pressable
                accessibilityRole="button"
                onPress={handleForgotPassword}
                style={({ pressed }) => [styles.forgotButton, pressed && styles.pressed]}
              >
                <Text style={styles.link}>Forgot Password?</Text>
              </Pressable>

              <Pressable
                accessibilityRole="button"
                disabled={busy}
                accessibilityState={{ disabled: busy, busy }}
                onPress={handleLogIn}
                style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
              >
                <Text style={styles.primaryText}>{busy ? 'Logging in…' : 'Log In'}</Text>
                <Text accessible={false} style={styles.arrow}>→</Text>
              </Pressable>

              <View style={styles.divider}>
                <View style={styles.line} />
                <Text style={styles.orText}>OR</Text>
                <View style={styles.line} />
              </View>

              <Pressable
                accessibilityRole="button"
                accessibilityHint="Visual placeholder; Google sign-in is not available yet."
                onPress={handleGoogle}
                style={({ pressed }) => [styles.googleButton, pressed && styles.pressed]}
              >
                <GoogleMark />
                <Text style={styles.googleText}>Continue with Google</Text>
              </Pressable>

              <View style={styles.footer}>
                <Text style={styles.footerText}>Don't have an account?</Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => navigation.navigate('SignUp')}
                  style={({ pressed }) => [styles.signUpButton, pressed && styles.pressed]}
                >
                  <Text style={styles.link}>Sign up</Text>
                </Pressable>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  background: { flex: 1, backgroundColor: '#E4F1E7' },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(255,255,255,0.25)' },
  content: { flexGrow: 1, paddingTop: 12 },
  backButton: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: '#FFFFFF',
    alignItems: 'center', justifyContent: 'center', marginLeft: 2,
  },

  backArrow: { fontSize: 32, lineHeight: 36, color: '#84928A' },
  photoSpace: { flexGrow: 1, minHeight: 150 },
  card: {
    width: '100%', maxWidth: 480, alignSelf: 'center', paddingHorizontal: 24,
    paddingTop: 30, paddingBottom: 24, borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.98)',
  },

  brandRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 7 },
  brand: { fontSize: 38, fontWeight: '700', color: '#10264D', letterSpacing: -1 },
  brandGreen: { color: '#008F4C' },
  tagline: { marginTop: 16, marginBottom: 40, fontSize: 12, lineHeight: 18, textAlign: 'center', color: '#60786D' },
  field: {
    minHeight: 54, borderRadius: 16, borderWidth: 1, borderColor: '#E0E7E3',
    backgroundColor: '#F4F7F5', shadowColor: '#256444', shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.08, shadowRadius: 8, elevation: 2,
  },

  emailInput: { paddingHorizontal: 18, paddingVertical: 14, fontSize: 16, color: '#18332A', marginBottom: 12 },
  passwordRow: { flexDirection: 'row', alignItems: 'center' },
  passwordInput: { flex: 1, minWidth: 0, minHeight: 54, paddingLeft: 18, paddingVertical: 14, color: '#18332A', fontSize: 16 },
  focused: { borderColor: '#008F4C' },
  eyeButton: { minWidth: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  forgotButton: { alignSelf: 'flex-end', minHeight: 44, justifyContent: 'center', paddingLeft: 12 },
  link: { fontSize: 13, fontWeight: '600', color: '#008F4C' },
  primaryButton: {
    minHeight: 54, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 16,
    backgroundColor: '#008F4C', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },

  primaryText: { flex: 1, fontSize: 16, fontWeight: '600', color: '#FFFFFF' },
  arrow: { marginLeft: 12, fontSize: 24, color: '#FFFFFF' },
  divider: { flexDirection: 'row', alignItems: 'center', marginVertical: 24, gap: 18 },
  line: { flex: 1, height: 1, backgroundColor: '#DADFDA' },
  orText: { fontSize: 13, fontWeight: '600', color: '#888E89' },
  googleButton: {
    minHeight: 54, paddingVertical: 12, paddingHorizontal: 16, borderRadius: 16,
    borderWidth: 1, borderColor: '#008F4C', backgroundColor: '#F5F8F6',
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 18,
  },

  googleText: { flexShrink: 1, fontSize: 16, fontWeight: '600', color: '#111111', textAlign: 'center' },
  footer: { marginTop: 16, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center' },
  footerText: { fontSize: 12, color: '#60786D' },
  signUpButton: { minHeight: 44, minWidth: 48, paddingHorizontal: 5, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.7 },
});
