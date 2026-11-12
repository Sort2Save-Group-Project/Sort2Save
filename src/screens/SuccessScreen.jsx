// IMPORTS

import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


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


export default function SuccessScreen({navigation}) {

  function handleBack() {
    navigation.popToTop();
  }

  function handleViewRewards() {
    // navigation TODO: opens the Rewards tab (your teammate is building that screen)
    navigation.navigate('Rewards');
  }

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

//STYLING BELOW

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flexGrow: 1,
  },
  top: {
    backgroundColor: '#0B6B3A',
  },
  topContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
    alignItems: 'center',
  },
  backButton: {
    alignSelf: 'flex-start',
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
  badge: {
    marginTop: 4,
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#F6C945',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeInner: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeTick: {
    fontSize: 30,
    fontWeight: '700',
    color: '#008F4C',
  },
  headline: {
    marginTop: 10,
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  description: {
    marginTop: 2,
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
    color: '#D1F1D9',
  },
  earnedCard: {
    alignSelf: 'stretch',
    marginTop: 14,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 16,
    backgroundColor: '#CDEBD3',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  coins: {
    fontSize: 36,
  },
  earnedDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#8BC9A0',
  },
  earnedLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#10264D',
  },
  earnedValue: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '700',
    color: '#008F4C',
  },
  earnedUnit: {
    fontSize: 15,
    color: '#10264D',
  },
  bottom: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
    // space reserved for the bottom tab bar
    paddingBottom: 100,
  },
  detailsCard: {
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DCE5DF',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    gap: 12,
  },
  detailsText: {
    flex: 1,
  },
  detailsTitle: {
    marginBottom: 6,
    fontSize: 14,
    fontWeight: '700',
    color: '#10264D',
  },
  detailRow: {
    flexDirection: 'row',
    paddingVertical: 2,
    gap: 8,
  },
  detailLabel: {
    width: 78,
    fontSize: 11,
    color: '#52685F',
  },
  detailValue: {
    flex: 1,
    fontSize: 11,
    fontWeight: '700',
    color: '#10264D',
  },
  binImage: {
    width: 84,
    borderRadius: 12,
    backgroundColor: '#D1F1D9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  binImageIcon: {
    fontSize: 36,
  },
  spacer: {
    flexGrow: 1,
    minHeight: 12,
  },
  primaryButton: {
    minHeight: 50,
    paddingHorizontal: 18,
    borderRadius: 25,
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
    marginTop: 10,
    minHeight: 50,
    paddingHorizontal: 18,
    borderRadius: 25,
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