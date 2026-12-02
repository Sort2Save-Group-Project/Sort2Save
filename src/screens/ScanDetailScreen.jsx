// IMPORTS

import { Alert, Image, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { scanDetailScreenStyles as styles } from '../constants/CommonStyles';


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


// ---------------------------------------------------------------------------
// WHAT THIS SCREEN DOES
// Shows the result of scanning an item: the photo, the item name, what it is made of,
// the recommended bin and a few disposal tips. The result is placeholder text until the
// AI check is connected. 'Find Nearest Bin' moves on to the next step.
// ---------------------------------------------------------------------------
export default function ScanDetailScreen({navigation, route}) {
  // The photo taken on the scan screen (if there is one)
  const photoUri = route.params ? route.params.photoUri : null;

  // Runs when the back arrow is tapped. Returns to the camera.
  function handleBack() {
    navigation.goBack();
  }

  // Runs when the blue 'Recommended Bin' row is tapped. A bin information screen is not
  // built yet.
  function handleBinInfo() {
    // navigation TODO: open a screen that explains this bin type
    Alert.alert(scanResult.binLabel, 'connect the bin information screen next');
  }

  // Runs when 'Find Nearest Bin' is tapped. Opens the Find a Smart Bin screen.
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
