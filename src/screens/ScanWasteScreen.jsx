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
import { scanWasteScreenStyles as styles } from '../constants/CommonStyles';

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


// ---------------------------------------------------------------------------
// WHAT THIS SCREEN DOES
// The camera screen, the first step of scanning. It asks for camera permission, shows
// the live camera with a frame to line the item up in, and lets the person take a photo
// or flip the camera. After a photo is taken it opens the Scan Detail screen.
// ---------------------------------------------------------------------------
export default function ScanWaste({navigation}) {
  const cameraRef = useRef(null);
  const isFocused = useIsFocused();
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState('back');
  const [cameraReady, setCameraReady] = useState(false);
  const [capturing, setCapturing] = useState(false);

  // Runs when the back arrow is tapped. Goes back to Home.
  function handleBack() {
    navigation.navigate('Home');
  }

  // Runs when the gallery button is tapped. Picking a photo from the gallery is not
  // connected yet.
  function handleGallery() {
    // API TODO: let the user pick a photo from the gallery.
    // Needs the expo-image-picker package (npx expo install expo-image-picker), not installed yet.
    Alert.alert('Gallery', 'connect the photo gallery next');
  }

  // Switches between the back camera and the front camera.
  function handleFlip() {
    setFacing((current) => (current === 'back' ? 'front' : 'back'));
  }

  // Runs when the green shutter button is tapped. Takes the photo, ignores extra taps so
  // one scan cannot be counted twice, then opens the Scan Detail screen with the photo.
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
