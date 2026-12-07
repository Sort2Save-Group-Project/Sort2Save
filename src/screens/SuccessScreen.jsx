// IMPORTS

import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { successScreenStyles as styles } from '../constants/CommonStyles';


export default function SuccessScreen({ navigation, route }) {
  const result = route.params?.result;
  if (result?.status !== 'confirmed') {
    return (
      <SafeAreaView style={styles.screen}>
        <View style={styles.bottom}>
          <Text style={styles.detailsTitle}>Disposal not verified</Text>
          <Pressable accessibilityRole="button" onPress={() => navigation.popToTop()} style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Start a waste scan</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const details = [
    { id: 'item', label: 'Waste Item', value: result.wasteItem },
    { id: 'category', label: 'Category', value: result.category },
    { id: 'location', label: 'Bin', value: result.binLocation },
    { id: 'time', label: 'Date & Time', value: new Date(result.createdAt).toLocaleString('en-GB') },
  ];

  // Runs when the back arrow is tapped. Goes back to the start of the scan flow, the
  // camera.
  function handleBack() {
    navigation.popToTop();
  }

  // Runs when 'View My Rewards' is tapped. Opens the Rewards tab.
  function handleViewRewards() {
    navigation.popToTop();
    navigation.navigate('Rewards');
  }

  // Runs when 'Continue' is tapped. Goes back to Home.
  function handleContinue() {
    navigation.popToTop();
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
              You scanned the matching demo bin.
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
