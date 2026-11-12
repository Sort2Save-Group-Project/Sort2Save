// IMPORTS

import { useRef, useState } from 'react';
import {
  Alert,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useIsFocused } from '@react-navigation/native';

/*
 * API TODO LIST FOR THE BACKEND DEVELOPER (see handleCapture below)
 * 1. Upload the photo to a private Supabase Storage bucket (one folder per user).
 * 2. Call a Supabase Edge Function that sends the photo to the image AI service.
 *    The AI key stays on the server, never in this app. It should return the item name,
 *    the waste category, the recommended bin and a confidence value.
 * 3. Create one "disposal attempt" row so points can only be awarded once per attempt.
 *    Points are awarded by the server, never by the phone.
 * 4. Open the scan detail screen with the result.
 * Put the calls in src/services/ (for example scanService.js).
 */




// Scan waste screen function to return JSX describing the interface


export default function ScanWaste({navigation}) {
  const cameraRef = useRef(null);
  const isFocused = useIsFocused();
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState('back');
  const [cameraReady, setCameraReady] = useState(false);
  const [capturing, setCapturing] = useState(false);

  function handleBack() {
    navigation.navigate('Home');
  }

  function handleGallery() {
    // API TODO: let the user pick a photo from the gallery.
    // Needs the expo-image-picker package (npx expo install expo-image-picker), not installed yet.
    Alert.alert('Gallery', 'connect the photo gallery next');
  }

  function handleFlip() {
    setFacing((current) => (current === 'back' ? 'front' : 'back'));
  }

  async function handleCapture() {
    // Stop double taps so one scan cannot be counted twice
    if (!cameraRef.current || !cameraReady || capturing) {
      return;
    }

    setCapturing(true);
    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.7 });

      if (!photo || !photo.uri) {
        Alert.alert('Camera error', 'Could not take the photo. Please try again.');
        return;
      }

      // API TODO 1 to 3: upload photo.uri, ask the AI which waste category applies
      // and create the disposal attempt. Then pass the result on, for example
      // navigation.navigate('ScanDetail', { photoUri: photo.uri, result }).
      navigation.navigate('ScanDetail', { photoUri: photo.uri });
    } catch (error) {
      Alert.alert('Camera error', 'Could not take the photo. Please try again.');
    } finally {
      setCapturing(false);
    }
  }

  // 1. Still asking the phone about camera permission
  if (!permission) {
    return <View style={styles.permissionScreen} />;
  }

  // 2. Permission not given yet, or refused
  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.permissionScreen}>
        <View style={styles.permissionCard}>
          <Text accessibilityRole="header" style={styles.permissionTitle}>
            Camera access needed
          </Text>
          <Text style={styles.permissionText}>
            Sort2Save uses your camera to scan waste items and find the correct bin.
          </Text>

          <Pressable
            accessibilityRole="button"
            onPress={permission.canAskAgain ? requestPermission : () => Linking.openSettings()}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
          >
            <Text style={styles.primaryButtonText}>
              {permission.canAskAgain ? 'Allow camera' : 'Open settings'}
            </Text>
          </Pressable>

          <Pressable accessibilityRole="button" onPress={handleBack} style={styles.linkButton}>
            <Text style={styles.link}>Go back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  // 3. Camera allowed
  return (
    <View style={styles.screen}>
      {/* The camera only runs while this tab is open, to save battery */}
      {isFocused && (
        <CameraView
          ref={cameraRef}
          style={StyleSheet.absoluteFill}
          facing={facing}
          onCameraReady={() => setCameraReady(true)}
        />
      )}

      <SafeAreaView style={styles.overlay} pointerEvents="box-none">
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={handleBack}
            style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
          >
            <Text accessible={false} style={styles.backIcon}>‹</Text>
          </Pressable>

          <View style={styles.headingGroup}>
            <Text accessibilityRole="header" style={styles.headline}>Scan Waste Item</Text>
            <Text style={styles.description}>
              Point your camera at the waste item to identify the correct bin.
            </Text>
          </View>
        </View>

        <View style={styles.frameArea} pointerEvents="none">
          <View style={styles.frame}>
            <View style={[styles.corner, styles.cornerTopLeft]} />
            <View style={[styles.corner, styles.cornerTopRight]} />
            <View style={[styles.corner, styles.cornerBottomLeft]} />
            <View style={[styles.corner, styles.cornerBottomRight]} />
          </View>
        </View>

        <View style={styles.controls}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Choose from gallery"
            onPress={handleGallery}
            style={({ pressed }) => [styles.sideButton, pressed && styles.pressed]}
          >
            <Text accessible={false} style={styles.sideIcon}>🖼️</Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Take photo"
            onPress={handleCapture}
            disabled={capturing || !cameraReady}
            style={({ pressed }) => [
              styles.shutter,
              (capturing || !cameraReady) && styles.disabled,
              pressed && styles.pressed,
            ]}
          />

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Flip camera"
            onPress={handleFlip}
            style={({ pressed }) => [styles.sideButton, pressed && styles.pressed]}
          >
            <Text accessible={false} style={styles.sideIcon}>🔄</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}

//STYLING BELOW

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#000000',
  },
  overlay: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
    // space reserved for the bottom tab bar
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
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
  headingGroup: {
    flex: 1,
    paddingRight: 50,
  },
  headline: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowRadius: 4,
  },
  description: {
    marginTop: 2,
    fontSize: 12,
    lineHeight: 16,
    textAlign: 'center',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowRadius: 4,
  },
  frameArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  frame: {
    width: 240,
    height: 240,
  },
  corner: {
    position: 'absolute',
    width: 48,
    height: 48,
    borderColor: '#FFFFFF',
  },
  cornerTopLeft: {
    top: 0,
    left: 0,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderTopLeftRadius: 20,
  },
  cornerTopRight: {
    top: 0,
    right: 0,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderTopRightRadius: 20,
  },
  cornerBottomLeft: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderBottomLeftRadius: 20,
  },
  cornerBottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderBottomRightRadius: 20,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
  },
  sideButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sideIcon: {
    fontSize: 22,
  },
  shutter: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#2E9E5B',
    borderWidth: 4,
    borderColor: 'rgba(255, 255, 255, 0.9)',
  },
  disabled: {
    opacity: 0.5,
  },
  pressed: {
    opacity: 0.7,
  },
  permissionScreen: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#E4F1E7',
  },
  permissionCard: {
    padding: 20,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
  },
  permissionTitle: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
    textAlign: 'center',
    color: '#10264D',
  },
  permissionText: {
    marginTop: 8,
    marginBottom: 16,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    color: '#52685F',
  },
  primaryButton: {
    minHeight: 52,
    paddingHorizontal: 18,
    borderRadius: 14,
    backgroundColor: '#008F4C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  linkButton: {
    minHeight: 48,
    marginTop: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  link: {
    fontSize: 13,
    fontWeight: '700',
    color: '#006B39',
  },
});