// IMPORTS

import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


// PLACEHOLDER DATA
// This is fake data so the design works without a backend.
// API TODO 1: replace with the result of the AI check. The scan screen should pass it in,
// for example navigation.navigate('ScanDetail', { photoUri, result }).
// Fields needed: name, material, recommended bin (label and icon), and a list of instructions.
// The AI key stays on the server. Put the calls in src/services/ (for example scanService.js).
const scanResult = {
  name: 'Plastic Bottle',
  material: 'Made of PET plastic',
  binLabel: 'Recycling',
  binIcon: '♻️',
  instructions: [
    'Empty any liquid from the bottle',
    'Remove the cap and label if you can',
    'Place it in the recycling bin',
  ],
};




// Scan detail screen function to return JSX describing the interface


export default function ScanDetailScreen({navigation, route}) {
  // The photo taken on the scan screen (if there is one)
  const photoUri = route.params ? route.params.photoUri : null;

  function handleBack() {
    navigation.goBack();
  }

  function handleBinInfo() {
    // navigation TODO: open a screen that explains this bin type
    Alert.alert(scanResult.binLabel, 'connect the bin information screen next');
  }

  function handleFindNearestBin() {
    // API TODO 2: pass the bin type so the next screen can find the nearest matching bin
    navigation.navigate('ScanItemFindBins');
  }

  return (
    <View style={styles.screen}>
      <View style={styles.photoArea}>
        {photoUri ? (
          <Image source={{ uri: photoUri }} style={styles.photo} resizeMode="cover" />
        ) : (
          <View style={styles.photoPlaceholder}>
            <Text accessible={false} style={styles.photoEmoji}>🧴</Text>
          </View>
        )}
      </View>

      <SafeAreaView edges={['top']} pointerEvents="box-none" style={styles.backWrap}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={handleBack}
          style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
        >
          <Text accessible={false} style={styles.backIcon}>‹</Text>
        </Pressable>
      </SafeAreaView>

      <View style={styles.card}>
        <Text accessibilityRole="header" style={styles.headline}>{scanResult.name}</Text>
        <Text style={styles.description}>{scanResult.material}</Text>

        <Pressable
          accessibilityRole="button"
          onPress={handleBinInfo}
          style={({ pressed }) => [styles.binRow, pressed && styles.pressed]}
        >
          <View style={styles.binIconCircle}>
            <Text accessible={false} style={styles.binIcon}>{scanResult.binIcon}</Text>
          </View>
          <View style={styles.binText}>
            <Text style={styles.binSmall}>Recommended Bin</Text>
            <Text style={styles.binName}>{scanResult.binLabel}</Text>
          </View>
          <Text accessible={false} style={styles.chevron}>›</Text>
        </Pressable>

        {scanResult.instructions.map((instruction) => (
          <View key={instruction} style={styles.instruction}>
            <Text style={styles.instructionText}>{instruction}</Text>
          </View>
        ))}

        <Pressable
          accessibilityRole="button"
          onPress={handleFindNearestBin}
          style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
        >
          <Text style={styles.primaryButtonText}>Find Nearest Bin</Text>
        </Pressable>
      </View>
    </View>
  );
}

//STYLING BELOW

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#E4F1E7',
  },
  photoArea: {
    flex: 1,
    minHeight: 140,
  },
  photo: {
    ...StyleSheet.absoluteFillObject,
  },
  photoPlaceholder: {
    flex: 1,
    backgroundColor: '#CFE8D6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoEmoji: {
    fontSize: 72,
  },
  backWrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingTop: 8,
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
  card: {
    marginTop: -24,
    paddingHorizontal: 20,
    paddingTop: 20,
    // space reserved for the bottom tab bar
    paddingBottom: 100,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: '#F4F7F5',
  },
  headline: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '700',
    color: '#10264D',
  },
  description: {
    marginTop: 2,
    marginBottom: 12,
    fontSize: 14,
    lineHeight: 20,
    color: '#52685F',
  },
  binRow: {
    minHeight: 56,
    paddingHorizontal: 12,
    borderRadius: 28,
    backgroundColor: '#BFD6F2',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  binIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  binIcon: {
    fontSize: 20,
  },
  binText: {
    flex: 1,
  },
  binSmall: {
    fontSize: 11,
    color: '#10264D',
  },
  binName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#10264D',
  },
  chevron: {
    fontSize: 26,
    color: '#10264D',
  },
  instruction: {
    marginTop: 8,
    minHeight: 40,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
  },
  instructionText: {
    fontSize: 13,
    color: '#18332A',
  },
  primaryButton: {
    marginTop: 16,
    minHeight: 52,
    paddingHorizontal: 18,
    borderRadius: 26,
    backgroundColor: '#008F4C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  pressed: {
    opacity: 0.7,
  },
});