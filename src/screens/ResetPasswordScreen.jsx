import { useEffect, useRef, useState } from 'react';
import { Alert, Button, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createRecoveryClient } from '../services/supabase';
import { createPasswordRecovery } from '../services/passwordRecovery';

// ---------------------------------------------------------------------------
// WHAT THIS SCREEN DOES
// The password reset screen, opened from 'Forgot Password?' on the Login screen. It works
// in three steps on one page: enter your email to ask for a reset email, type the code
// from that email, then choose and confirm a new password. When the new password is saved
// the person goes back to the Login screen.
// ---------------------------------------------------------------------------

export default function ResetPasswordScreen({ navigation, route }) {
  const [email, setEmail] = useState(route.params?.email ?? "");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  // Which of the three steps is showing: 'email', 'code' or 'password'.
  const [step, setStep] = useState("email");
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const recovery = useRef(null);

  // Sets up the password reset helper when the screen opens, and tidies it up when it closes.
  useEffect(() => {
    recovery.current = createPasswordRecovery(createRecoveryClient());
    const current = recovery.current;
    return () => {
      void current.dispose();
    };
  }, []);

  // Runs when the main button is tapped, or when 'Resend reset email' is tapped (then
  // resend is true). What it does depends on the step the person is on:
  //   email    - checks the address and asks for a reset email
  //   code     - checks the code from the email
  //   password - saves the new password, then goes back to the Login screen
  // The lock stops a second tap from sending the request twice.

  async function submit(resend = false) {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    try {
      if (step === "email" || resend) {
        if (!/^\S+@\S+\.\S+$/.test(email.trim()))
          throw new Error("Enter a valid email address.");
        await recovery.current.request(email);
        setStep("code");
        // The message is the same whether or not the account exists, so nobody can use it
        // to find out who has an account.
        Alert.alert(
          "Check your email",
          "If an eligible account exists, a reset email has been requested.",
        );
      } else if (step === "code") {
        if (!code.trim())
          throw new Error("Enter the reset code from your email.");
        await recovery.current.verify(email, code);
        setCode("");
        setStep("password");
      } else {
        await recovery.current.update(password, confirmation);
        setPassword("");
        setConfirmation("");
        Alert.alert("Password updated", "Log in with your new password.");
        navigation.popTo("Login");
      }
    } catch (error) {
      Alert.alert(
        "Could not reset password",
        error.message || "Please try again.",
      );
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView
        style={styles.screen}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.content}
        >
          <Text accessibilityRole="header" style={styles.title}>
            Reset your password
          </Text>
          {step === "email" && (
            <>
              <Text>Enter the email address you used for Sort2Save.</Text>
              <TextInput
                accessibilityLabel="Email address"
                placeholder="Email address"
                value={email}
                onChangeText={setEmail}
                editable={!busy}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                style={styles.input}
              />
            </>
          )}
          {step === "code" && (
            <>
              <Text>Enter the reset code sent to {email.trim()}.</Text>
              <TextInput
                accessibilityLabel="Password reset code"
                placeholder="Reset code"
                value={code}
                onChangeText={setCode}
                editable={!busy}
                keyboardType="number-pad"
                autoComplete="one-time-code"
                style={styles.input}
              />
              <Button
                title="Resend reset email"
                disabled={busy}
                onPress={() => submit(true)}
              />
              <Button
                title="Use another email"
                disabled={busy}
                onPress={() => {
                  setCode("");
                  setStep("email");
                }}
              />
            </>
          )}
          {step === "password" && (
            <>
              <Text>Choose your new password.</Text>
              <TextInput
                accessibilityLabel="New password"
                placeholder="New password"
                value={password}
                onChangeText={setPassword}
                editable={!busy}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="password-new"
                style={styles.input}
              />
              <TextInput
                accessibilityLabel="Confirm new password"
                placeholder="Confirm new password"
                value={confirmation}
                onChangeText={setConfirmation}
                editable={!busy}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="password-new"
                style={styles.input}
              />
            </>
          )}
          <Button
            color="#008F4C"
            title={
              busy
                ? "Please wait…"
                : step === "email"
                  ? "Send reset email"
                  : step === "code"
                    ? "Verify code"
                    : "Save new password"
            }
            disabled={busy}
            onPress={() => submit()}
          />
          <Button
            title="Back to log in"
            disabled={busy}
            onPress={() => navigation.goBack()}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F4F7F5' },
  content: { padding: 24, gap: 16 },
  title: { fontSize: 28, fontWeight: '700', color: '#008F4C' },
  input: { padding: 16, borderWidth: 1, borderColor: '#008F4C', borderRadius: 12, backgroundColor: 'white', color: '#10264D' },
});
