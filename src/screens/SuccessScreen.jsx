// IMPORTS

import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { successScreenStyles as styles } from '../constants/CommonStyles';


// PLACEHOLDER DATA
// This is fake data so the design works without a backend.
// API TODO 1: replace with the result of the disposal check, passed in from the previous screen,
// for example navigation.navigate('ScanSuccess', { result }).
// Fields needed: pointsEarned, wasteItem, category, binLocation and the date and time.
// The SERVER decides if the disposal was correct and awards the points, once per disposal
// attempt. This screen only shows the result and must never add points itself.
// Put the calls in src/services/ (for example scanService.js).
const result = {
  pointsEarned: 30,
  wasteItem: 'Plastic Bottle',
  category: 'Recycling',
  binLocation: 'Eldon Square Bin #05',
  dateTime: '05 Nov 2026, 10:30 AM',
};

const details = [
  { id: 'item', label: 'Waste Item', value: result.wasteItem },
  { id: 'category', label: 'Category', value: result.category },
  { id: 'location', label: 'Bin Location', value: result.binLocation },
  { id: 'time', label: 'Date & Time', value: result.dateTime },
];




// Success screen function to return JSX describing the interface


// ---------------------------------------------------------------------------
// WHAT THIS SCREEN DOES
// The 'Disposal Successful' screen. It shows the points earned and the details of the
// disposal (item, category, bin and time). The numbers are placeholders until the scan
// result comes from the server.
// ---------------------------------------------------------------------------
export default function SuccessScreen({navigation}) {

  // Runs when the back arrow is tapped. Goes back to the start of the scan flow, the
  // camera.
  function handleBack() {
    navigation.popToTop();
  }

  // Runs when 'View My Rewards' is tapped. Opens the Rewards tab.
  function handleViewRewards() {
    // navigation TODO: opens the Rewards tab (your teammate is building that screen)
    navigation.navigate('Rewards');
  }

  // Runs when 'Continue' is tapped. Goes back to Home.
  function handleContinue() {
    navigation.navigate('Home');
  }

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.top}>
          <SafeAreaView edges={['top']} style={styles.topContent}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Go back"
              onPress={handleBack}
              style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
            >
              <Text accessible={false} style={styles.backIcon}>‹</Text>
            </Pressable>

            <View style={styles.badge}>
              <View style={styles.badgeInner}>
                <Text accessible={false} style={styles.badgeTick}>✓</Text>
              </View>
            </View>

            <Text accessibilityRole="header" style={styles.headline}>Disposal Successful!</Text>
            <Text style={styles.description}>
              You've disposed of your waste in the correct bin.
            </Text>

            <View style={styles.earnedCard}>
              <Text accessible={false} style={styles.coins}>🪙</Text>
              <View style={styles.earnedDivider} />
              <View>
                <Text style={styles.earnedLabel}>You Earned</Text>
                <Text style={styles.earnedValue}>
                  +{result.pointsEarned}
                  <Text style={styles.earnedUnit}> EcoPoints</Text>
                </Text>
              </View>
            </View>
          </SafeAreaView>
        </View>

        <View style={styles.bottom}>
          <View style={styles.detailsCard}>
            <View style={styles.detailsText}>
              <Text accessibilityRole="header" style={styles.detailsTitle}>Disposal Details</Text>
              {details.map((detail) => (
                <View key={detail.id} style={styles.detailRow}>
                  <Text style={styles.detailLabel}>{detail.label}</Text>
                  <Text style={styles.detailValue}>{detail.value}</Text>
                </View>
              ))}
            </View>

            <View style={styles.binImage}>
              <Text accessible={false} style={styles.binImageIcon}>🖥️</Text>
            </View>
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
            onPress={handleContinue}
            style={({ pressed }) => [styles.outlineButton, pressed && styles.pressed]}
          >
            <Text style={styles.outlineButtonText}>Continue</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}
