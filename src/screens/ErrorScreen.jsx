// IMPORTS

import {
  ImageBackground,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { errorScreenStyles as styles } from '../constants/CommonStyles';


// PLACEHOLDER DATA
// This is fake data so the design works without a backend.
// API TODO 1: replace with the result of the disposal check, passed in from the previous screen,
// for example navigation.navigate('ScanError', { result }).
// Fields needed: the detected item, the correct bin (name and what it accepts), the bin the item
// was put in, and the explanation.
// The SERVER decides the bin was wrong. This screen only shows the result.
// No points are awarded for a wrong bin, so the points here are always 0.
// Put the calls in src/services/ (for example scanService.js).
const result = {
  item: 'Plastic Bottle',
  correctCategory: 'Recycling',
  pointsEarned: 0,
  wrongBin: { name: 'General Waste', accepts: 'Where the item was placed' },
  correctBin: { name: 'Recycling', accepts: 'Plastic bottles, cans, clean paper' },
  why: 'This is a plastic bottle, which can be recycled and turned into new products.',
};

// Fixed advice (no API needed)
const tips = [
  'Check the material of the item (plastic, paper, metal).',
  'Look at the category icons on the smart bin screen.',
  'When in doubt, scan the item again for guidance.',
];




// Error screen function to return JSX describing the interface


export default function ErrorScreen({navigation}) {

  function handleBack() {
    navigation.popToTop();
  }

  function handleViewRewards() {
    // navigation TODO: opens the Rewards tab (your teammate is building that screen)
    navigation.navigate('Rewards');
  }

  function handleScanAnother() {
    // goes back to the camera at the start of the scan flow
    navigation.popToTop();
  }

  return (
    <ImageBackground
      source={require('../../assets/images/welcome-background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View pointerEvents="none" style={styles.overlay} />

      <SafeAreaView style={styles.screen}>
        <ScrollView
          contentContainerStyle={styles.content}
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

          <View style={styles.header}>
            <View style={styles.errorBadge}>
              <Text accessible={false} style={styles.errorBadgeText}>✕</Text>
            </View>
            <Text accessibilityRole="header" style={styles.headline}>Oops! Wrong Bin</Text>
            <Text style={styles.description}>
              This item was placed in the wrong bin. No EcoPoints have been awarded.
            </Text>
          </View>

          <View style={styles.detectedCard}>
            <View style={styles.itemImage}>
              <Text accessible={false} style={styles.itemImageIcon}>🧴</Text>
            </View>
            <View style={styles.detectedText}>
              <Text style={styles.smallLabel}>Detected Item</Text>
              <Text style={styles.itemName}>{result.item}</Text>
              <Text style={styles.smallLabel}>Correct Category</Text>
              <Text style={styles.categoryName}>{result.correctCategory}</Text>
            </View>
            <View style={styles.pointsBox}>
              <Text style={styles.pointsValue}>{result.pointsEarned}</Text>
              <Text style={styles.pointsLabel}>EcoPoints</Text>
            </View>
          </View>

          <View style={styles.binRow}>
            <View style={[styles.binCard, styles.binCardWrong]}>
              <Text style={styles.binTag}>✕ Wrong Bin</Text>
              <Text style={styles.binName}>{result.wrongBin.name}</Text>
              <Text style={styles.binText}>{result.wrongBin.accepts}</Text>
            </View>

            <View style={[styles.binCard, styles.binCardRight]}>
              <Text style={styles.binTagRight}>✓ Correct Bin</Text>
              <Text style={styles.binName}>{result.correctBin.name}</Text>
              <Text style={styles.binText}>{result.correctBin.accepts}</Text>
            </View>
          </View>

          <View style={styles.whyCard}>
            <Text style={styles.cardTitle}>Why?</Text>
            <Text style={styles.cardText}>{result.why}</Text>
          </View>

          <View style={styles.tipsCard}>
            <Text style={styles.cardTitle}>Tips for Next Time</Text>
            {tips.map((tip) => (
              <Text key={tip} style={styles.cardText}>• {tip}</Text>
            ))}
          </View>

          <View style={styles.spacer} />

          <Pressable
            accessibilityRole="button"
            onPress={handleViewRewards}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
          >
            <Text style={styles.primaryButtonText}>View My Rewards</Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={handleScanAnother}
            style={({ pressed }) => [styles.outlineButton, pressed && styles.pressed]}
          >
            <Text style={styles.outlineButtonText}>Scan Another Item</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}
