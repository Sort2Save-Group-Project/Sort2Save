// IMPORTS

import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import useLoad from '../hooks/useLoad';
import { fetchBalance } from '../services/pointsService';
import { infoRewardScreenStyles as styles } from '../constants/CommonStyles';




// Reward details screen function to return JSX describing the interface
// The reward is passed in from the Rewards screen: navigation.navigate('InfoReward', { reward })


// ---------------------------------------------------------------------------
// WHAT THIS SCREEN DOES
// Reward Details. It shows one reward's picture, name, the points it costs, its type
// and how to redeem it. 'Continue' starts the redeem step. The real redeeming must be
// done by the server.
// ---------------------------------------------------------------------------
export default function InfoRewardScreen({navigation, route}) {
  // The reward is passed in from the Rewards screen. The balance is loaded fresh from Supabase.
  const reward = route.params ? route.params.reward : null;
  const { data: totalPoints } = useLoad(fetchBalance, 0);

  // Runs when the back arrow is tapped. Returns to the list of rewards.
  function handleBack() {
    navigation.goBack();
  }

  // Runs when 'View My Rewards' is tapped. Goes back to the list of rewards.
  function handleViewMyRewards() {
    // navigation TODO: open a "My Rewards" screen with the vouchers the user already redeemed.
    // For now this goes back to the list of rewards.
    navigation.popToTop();
  }

  // Runs when 'Continue' is tapped. First checks the person has enough EcoPoints and says
  // so if not, then asks them to confirm. The actual redeeming is not connected yet,
  // because the server has to do it.
  function handleContinue() {
    // This check only helps the user. The server must check the balance again.
    if (totalPoints < reward.points) {
      Alert.alert(
        'Not enough EcoPoints',
        'You need ' + (reward.points - totalPoints) + ' more EcoPoints for this reward.'
      );
      return;
    }

    Alert.alert(
      reward.name,
      'Redeem for ' + reward.points + ' EcoPoints?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Redeem',
          onPress: () => {
            // API TODO: call a Supabase function that, in ONE step on the server, checks the
            // balance, takes the points off, saves the redemption and returns the voucher.
            // The phone must never change the points itself. Then show the voucher.
            Alert.alert('Redeem', 'connect redeeming next');
          },
        },
      ]
    );
  }

  // Opened without a reward (for example by mistake): show a short message instead of crashing
  if (!reward) {
    return (
      <SafeAreaView style={styles.screen}>
        <View style={styles.body}>
          <Text accessibilityRole="header" style={styles.title}>Reward not found</Text>
          <Text style={styles.description}>Go back and choose a reward from the list.</Text>
          <Pressable
            accessibilityRole="button"
            onPress={handleBack}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
          >
            <Text style={styles.primaryButtonText}>Go back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.top}>
          <SafeAreaView edges={['top']} style={styles.topContent}>
            <View style={styles.header}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Go back"
                onPress={handleBack}
                style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
              >
                <Text accessible={false} style={styles.backIcon}>‹</Text>
              </Pressable>
              <Text accessibilityRole="header" style={styles.headline}>Reward Details</Text>
              <View style={styles.headerSpace} />
            </View>
            <Text style={styles.subtitle}>
              Check the reward, points, and how to redeem it.
            </Text>

            {/* API TODO: show the reward image (imageUrl) here instead of the icon */}
            <View style={[styles.hero, { backgroundColor: reward.color }]}>
              <Text accessible={false} style={styles.heroIcon}>{reward.icon}</Text>
            </View>
          </SafeAreaView>
        </View>

        <View style={styles.body}>
          <Text accessibilityRole="header" style={styles.title}>{reward.name}</Text>
          <Text style={styles.description}>{reward.subtitle}</Text>

          <View style={styles.infoRow}>
            <View style={styles.infoBox}>
              <Text style={styles.infoLabel}>Required Points</Text>
              <Text style={styles.infoValue}>
                {reward.points} <Text style={styles.infoUnit}>EcoPoints</Text>
              </Text>
            </View>
            <View style={styles.infoBox}>
              <Text style={styles.infoLabel}>Reward Type</Text>
              <Text style={styles.infoValue}>{reward.type}</Text>
            </View>
          </View>

          <View style={styles.detailsCard}>
            <Text style={styles.detailsText}>{reward.details}</Text>

            <Text accessibilityRole="header" style={styles.detailsTitle}>How to redeem</Text>
            {reward.steps.map((step, index) => (
              <View key={step} style={styles.stepRow}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{index + 1}</Text>
                </View>
                <Text style={styles.stepText}>{step}</Text>
              </View>
            ))}
          </View>

          <View style={styles.spacer} />

          <Pressable
            accessibilityRole="button"
            onPress={handleViewMyRewards}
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
