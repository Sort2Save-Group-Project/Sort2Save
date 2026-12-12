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
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Svg, { Path } from 'react-native-svg';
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
// The create-account form. The person enters their name, email and a password, confirms
// the password and agrees to the terms. The form is checked before anything is sent,
// and once it passes the person is taken into the app.
// ---------------------------------------------------------------------------
export default function SignUpScreen({ navigation }) {
  const insets = useSafeAreaInsets();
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
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <View style={{ height: insets.top, backgroundColor: '#008A42' }} />
      <ImageBackground
      source={require('../../assets/images/welcome-background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View pointerEvents="none" style={styles.overlay} />

        <KeyboardAvoidingView
          style={styles.screen}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={insets.top}
        >
          <ScrollView
            contentContainerStyle={[styles.content, { paddingBottom: Math.max(insets.bottom, 16), paddingLeft: Math.max(insets.left, 10), paddingRight: Math.max(insets.right, 10) }]}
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
                  <PasswordEye visible={showPassword} />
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
                  <PasswordEye visible={showConfirm} />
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
                <GoogleMark />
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
      </ImageBackground>
    </View>
  );
}

const field={minHeight:48,borderRadius:14,borderWidth:1,borderColor:'#E0E7E3',backgroundColor:'#F4F7F5',shadowColor:'#256444',shadowOffset:{width:0,height:4},shadowOpacity:.08,shadowRadius:5,elevation:2};
const styles=StyleSheet.create({
 screen:{flex:1},background:{flex:1,backgroundColor:'#E4F1E7'},overlay:{position:'absolute',top:0,left:0,right:0,bottom:0,backgroundColor:'rgba(255,255,255,.30)'},
 content:{flexGrow:1,paddingTop:12},backButton:{width:30,height:30,borderRadius:17,backgroundColor:'#FFF',alignItems:'center',justifyContent:'center',shadowColor:'#000',shadowOpacity:.09,shadowRadius:4,elevation:2},backIcon:{fontSize:25,lineHeight:27,color:'#84928A'},
 spacer:{flexGrow:1,minHeight:20},card:{width:'100%',maxWidth:480,alignSelf:'center',paddingHorizontal:24,paddingTop:19,paddingBottom:23,borderRadius:26,backgroundColor:'rgba(255,255,255,.985)'},
 title:{fontSize:27,lineHeight:32,fontWeight:'800',textAlign:'center',letterSpacing:-.4},greenText:{color:'#008F4C'},navyText:{color:'#10264D'},subtitle:{marginTop:3,marginBottom:24,fontSize:12,lineHeight:17,textAlign:'center',color:'#60786D'},
 input:{...field,marginBottom:10,paddingHorizontal:18,paddingVertical:10,fontSize:14,color:'#18332A'},passwordRow:{...field,flexDirection:'row',alignItems:'center',marginBottom:10,paddingLeft:18},passwordInput:{flex:1,minWidth:0,minHeight:48,paddingVertical:10,fontSize:14,color:'#18332A'},toggleButton:{minWidth:44,minHeight:44,alignItems:'center',justifyContent:'center'},
 termsRow:{flexDirection:'row',alignItems:'center',marginTop:1},checkboxHit:{minWidth:32,minHeight:44,alignItems:'center',justifyContent:'center'},checkbox:{width:15,height:15,borderRadius:4,borderWidth:1,borderColor:'#9AAEA3',backgroundColor:'#FFF',alignItems:'center',justifyContent:'center'},checkboxChecked:{backgroundColor:'#008F4C',borderColor:'#008F4C'},checkmark:{fontSize:11,color:'#FFF',fontWeight:'700'},termsText:{flex:1,fontSize:10,lineHeight:14,color:'#52685F'},termsLink:{fontWeight:'700',color:'#008F4C'},
 primaryButton:{minHeight:49,paddingHorizontal:20,paddingVertical:10,borderRadius:13,backgroundColor:'#008F4C',flexDirection:'row',alignItems:'center',justifyContent:'space-between'},primaryButtonText:{flex:1,fontSize:15,fontWeight:'600',color:'#FFF'},arrow:{marginLeft:12,fontSize:23,color:'#FFF'},
 dividerRow:{flexDirection:'row',alignItems:'center',marginTop:23,marginBottom:15,gap:14},dividerLine:{flex:1,height:1,backgroundColor:'#DADFDA'},dividerText:{fontSize:12,fontWeight:'600',color:'#888E89'},
 googleButton:{minHeight:49,paddingHorizontal:16,borderRadius:13,borderWidth:1,borderColor:'#008F4C',backgroundColor:'#F4F7F5',flexDirection:'row',alignItems:'center',justifyContent:'center',gap:15},googleButtonText:{flexShrink:1,fontSize:14,fontWeight:'600',color:'#111',textAlign:'center'},
 logInRow:{marginTop:10,flexDirection:'row',flexWrap:'wrap',alignItems:'center',justifyContent:'center'},logInPrompt:{fontSize:11,color:'#60786D'},logInButton:{minHeight:44,minWidth:44,paddingHorizontal:5,alignItems:'center',justifyContent:'center'},logInLink:{fontSize:12,fontWeight:'600',color:'#008F4C'},pressed:{opacity:.7}
});
