import { useRef, useState } from 'react';
import { ActivityIndicator, Button, Linking, StyleSheet, Text, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useIsFocused } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { scanCategories, verifyWasteQr } from '../services/scanService';

export default function ScanBinQrScreen({ navigation, route }) {
  const { attemptId, category } = route.params ?? {};
  const bin = scanCategories[category];
  const isFocused = useIsFocused();
  const [permission, requestPermission] = useCameraPermissions();
  const [message, setMessage] = useState('');
  const [checking, setChecking] = useState(false);
  const [expired, setExpired] = useState(false);
  // Expo may emit the same QR in consecutive frames before the UI rerenders.
  const paused = useRef(false);

  async function onScan({ data }) {
    if (paused.current || !navigation.isFocused()) return;
    paused.current = true;
    setChecking(true);
    try {
      const receipt = await verifyWasteQr(attemptId, data);
      if (!navigation.isFocused()) {
        paused.current = false;
        return;
      }
      if (receipt.status === 'confirmed') {
        navigation.replace('ScanSuccess', { result: receipt });
      } else if (receipt.status === 'expired') {
        setMessage('This scan has expired. Take a new photo to start again.');
        setExpired(true);
      } else if (receipt.status === 'wrong_bin') {
        setMessage(`Wrong bin. Scan the ${bin.label} QR code.`);
      } else {
        setMessage('This QR code is not an active Sort2Save demo bin.');
      }
    } catch (error) {
      setMessage(error.message || 'Could not check this QR code. Please try again.');
    } finally {
      setChecking(false);
    }
  }

  function retry() {
    paused.current = false;
    setMessage('');
  }

  const canScan = isFocused && !!bin && !!attemptId && permission?.granted;
  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <Text accessibilityRole="header" style={styles.heading}>{bin ? `Scan the ${bin.label} QR` : 'Take a waste photo first'}</Text>
      {canScan && (
        <View style={styles.cameraFrame}>
          <CameraView
            style={StyleSheet.absoluteFill}
            facing="back"
            barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
            onBarcodeScanned={checking || message || expired ? undefined : onScan}
          />
        </View>
      )}
      {!!bin && !!attemptId && permission && !permission.granted && (
        <Button title={permission.canAskAgain ? 'Allow camera' : 'Open settings'} onPress={permission.canAskAgain ? requestPermission : Linking.openSettings} />
      )}
      {checking ? <ActivityIndicator color="#008F4C" accessibilityLabel="Checking bin" /> : null}
      {message ? <Text accessibilityLiveRegion="polite" style={styles.message}>{message}</Text> : null}
      {!checking && message && !expired && <Button title="Scan again" onPress={retry} />}
      <Button title="Take another photo" onPress={() => navigation.popToTop()} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 80, gap: 12, backgroundColor: '#F4F7F5' },
  heading: { color: '#10264D', fontWeight: '700', fontSize: 24 },
  cameraFrame: { flex: 1, borderRadius: 20, overflow: 'hidden', backgroundColor: '#18332A' },
  message: { color: '#10264D', fontSize: 16 },
});
