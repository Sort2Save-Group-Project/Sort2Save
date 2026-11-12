import { useRef, useState } from 'react';
import {
  Alert, ImageBackground, KeyboardAvoidingView, Platform, Pressable,
  ScrollView, Text, TextInput, View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Svg, { Path } from 'react-native-svg';
import { loginScreenStyles as styles } from '../constants/CommonStyles';

// Small vector graphics stay sharp at different screen sizes.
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

export default function LoginScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const passwordInput = useRef(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  function handleLogIn() {
    if (!email.trim() || !password) {
      Alert.alert('Missing details', 'Please enter your email address and password.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      Alert.alert('Check your email', 'Please enter a valid email address.');
      return;
    }
        // Replace this with the Supabase sign-in request when authentication is ready.
    // Only go to Home once that request succeeds.
    navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
  }

  function handleForgotPassword() {
    Alert.alert('Password reset not connected yet', 'No reset email has been sent.');
  }

  function handleGoogle() {
    // Intentionally a no-op: visual placeholder requested for this prototype.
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
                onPress={handleLogIn}
                style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
              >
                <Text style={styles.primaryText}>Log In</Text>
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
