// IMPORTS

import {
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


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

//STYLING BELOW

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
  },
  screen: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    gap: 8,
    paddingHorizontal: 16,
    paddingTop: 8,
    // extra space so the bottom tab bar does not cover the buttons
    paddingBottom: 100,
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
  header: {
    alignItems: 'center',
  },
  errorBadge: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#E5484D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorBadgeText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  headline: {
    marginTop: 6,
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700',
    color: '#10264D',
  },
  description: {
    marginTop: 2,
    fontSize: 12,
    lineHeight: 16,
    textAlign: 'center',
    color: '#52685F',
  },
  detectedCard: {
    padding: 10,
    borderRadius: 16,
    backgroundColor: '#FDE3E3',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  itemImage: {
    width: 64,
    height: 72,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemImageIcon: {
    fontSize: 32,
  },
  detectedText: {
    flex: 1,
  },
  smallLabel: {
    fontSize: 10,
    color: '#52685F',
  },
  itemName: {
    marginBottom: 4,
    fontSize: 14,
    fontWeight: '700',
    color: '#10264D',
  },
  categoryName: {
    fontSize: 12,
    fontWeight: '700',
    color: '#3B82F6',
  },
  pointsBox: {
    width: 70,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#F8C8C8',
    alignItems: 'center',
  },
  pointsValue: {
    fontSize: 22,
    fontWeight: '700',
    color: '#C62828',
  },
  pointsLabel: {
    fontSize: 10,
    color: '#C62828',
  },
  binRow: {
    flexDirection: 'row',
    gap: 8,
  },
  binCard: {
    flex: 1,
    padding: 10,
    borderRadius: 14,
  },
  binCardWrong: {
    backgroundColor: '#FDE3E3',
  },
  binCardRight: {
    backgroundColor: '#DDF1E3',
  },
  binTag: {
    fontSize: 11,
    fontWeight: '700',
    color: '#C62828',
  },
  binTagRight: {
    fontSize: 11,
    fontWeight: '700',
    color: '#008F4C',
  },
  binName: {
    marginTop: 4,
    fontSize: 14,
    fontWeight: '700',
    color: '#10264D',
  },
  binText: {
    marginTop: 2,
    fontSize: 10,
    lineHeight: 14,
    color: '#52685F',
  },
  whyCard: {
    padding: 10,
    borderRadius: 14,
    backgroundColor: '#E3EEFB',
  },
  tipsCard: {
    padding: 10,
    borderRadius: 14,
    backgroundColor: '#E6F4E9',
    gap: 2,
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#10264D',
  },
  cardText: {
    fontSize: 11,
    lineHeight: 16,
    color: '#18332A',
  },
  spacer: {
    flexGrow: 1,
    minHeight: 4,
  },
  primaryButton: {
    minHeight: 48,
    paddingHorizontal: 18,
    borderRadius: 24,
    backgroundColor: '#0B6B3A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  outlineButton: {
    minHeight: 48,
    paddingHorizontal: 18,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: '#0B6B3A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0B6B3A',
  },
  pressed: {
    opacity: 0.7,
  },
});