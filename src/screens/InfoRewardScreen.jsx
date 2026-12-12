// IMPORTS

import { useState } from 'react';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { G, Path } from 'react-native-svg';
import { SafeAreaView } from 'react-native-safe-area-context';
import useLoad from '../hooks/useLoad';
import { fetchBalance } from '../services/pointsService';



// ---------------------------------------------------------------------------
// WHAT THIS SCREEN DOES
// Reward Details. It shows one reward's picture, name, the points it costs, its type
// and how to redeem it. 'Continue' starts the redeem step. The real redeeming must be
// done by the server.
// ---------------------------------------------------------------------------
export default function InfoRewardScreen({navigation, route}) {
  // The reward is passed in from the Rewards screen. The balance is loaded fresh from Supabase.
  const reward = route.params ? route.params.reward : null;
  const previewOnly = route.params?.previewOnly === true;
  const [imageFailed, setImageFailed] = useState(null);
  const { data: totalPoints } = useLoad(fetchBalance, 0);

  // Runs when the back arrow is tapped. Returns to the list of rewards.
  function handleBack() {
    navigation.goBack();
  }

  // Runs when 'View My Rewards' is tapped. Goes back to the list of rewards.
  function handleViewMyRewards() {
    // navigation TODO: open a "My Rewards" screen with the vouchers the user already redeemed.
  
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

  const costa = /costa/i.test(reward.name || '');
  const imageUrl = typeof reward.imageUrl === 'string' && /^https?:\/\//i.test(reward.imageUrl) ? reward.imageUrl : null;
  const drinks = ['Tea', 'Latte', 'Americano', 'Mocha', 'Cappuccino'];

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.top}>
          <View pointerEvents="none" style={styles.headerLeaves}>
            <Svg width="100%" height="100%" viewBox="0 0 100 100">
              <G opacity=".38"><Path d="M5 57Q34 15 97 20Q78 66 5 57Z" fill="#428F35"/><Path d="M62 47Q97 48 79 93Q53 79 62 47Z" fill="#64A43D"/><Path d="M5 57L97 20M62 47L79 93" stroke="#7BB45D" strokeWidth="1.8"/></G>
            </Svg>
          </View>
          <SafeAreaView edges={['top']} style={styles.topContent}>
            <View style={styles.header}>
              <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={handleBack} style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
                <Ionicons name="chevron-back" size={20} color="#73817A"/>
              </Pressable>
              <View style={styles.headerText}>
                <Text accessibilityRole="header" style={styles.headline}>Reward Details</Text>
                <Text style={styles.subtitle}>Check the reward, points, and how to redeem it.</Text>
              </View>
              <View style={styles.decorationIcons} accessible={false}>
                <View style={styles.topIcon}><Ionicons name="heart-outline" size={15} color="#FFFFFF"/></View>
                <View style={styles.topIcon}><Ionicons name="share-social-outline" size={15} color="#FFFFFF"/></View>
              </View>
            </View>
            <View style={[styles.hero, { backgroundColor: reward.color || '#E7F3E9' }]}>
              {imageUrl && imageFailed !== imageUrl ?
                <Image accessible={false} source={{ uri: imageUrl }} resizeMode="cover" style={styles.heroImage} onError={() => setImageFailed(imageUrl)}/> :
                costa ? <CostaArtwork row={0}/> : <Text accessible={false} style={styles.heroIcon}>{reward.icon || '🎁'}</Text>}
            </View>
          </SafeAreaView>
        </View>

        <View style={styles.body}>
          <Text accessibilityRole="header" style={styles.title}>{previewOnly && costa ? 'Free Hot Drink at Costa Coffee' : reward.name}</Text>
          {!previewOnly && !!reward.subtitle && <Text style={styles.description}>{reward.subtitle}</Text>}
          {previewOnly && <Text style={styles.previewNotice}>Design example only · not redeemable</Text>}

          <View style={styles.infoRow}>
            <View style={styles.infoBox}>
              <Ionicons name="leaf" size={25} color="#49A64D"/>
              <View>
                <Text style={styles.infoLabel}>Required Points</Text>
                <Text style={styles.points}>{reward.points.toLocaleString('en-GB')} <Text style={styles.infoUnit}>EcoPoints</Text></Text>
              </View>
            </View>
            <View style={[styles.infoBox, styles.infoDivider]}>
              <Ionicons name="gift" size={25} color="#78B932"/>
              <View style={styles.typeText}>
                <Text style={styles.infoLabel}>Reward Type</Text>
                <Text numberOfLines={2} style={styles.infoValue}>{reward.type}</Text>
              </View>
            </View>
          </View>

          {previewOnly && costa ? (
            <>
              <View style={styles.detailsCard}>
                <Text style={styles.detailsTitle}>What You'll Get</Text>
                <Text style={styles.detailsText}>One regular hot drink of your choice, including:</Text>
                <View style={styles.drinksLabels}>
                  {drinks.map((drink, index) => (
                    <View key={drink} style={[styles.drinkLabel, index > 0 && styles.drinkDivider]}>
                      <View style={styles.drinkThumb}>
                        <Image accessible={false} source={require('../../assets/images/costa-reward-artwork.png')} resizeMode="stretch" style={[styles.drinkSprite, { left: (-index * 100) + '%' }]} />
                      </View>
                      <Text style={styles.drinkText}>{drink}</Text>
                    </View>
                  ))}
                </View>
              </View>
              <View style={styles.termsRow}>
                <View style={[styles.detailsCard, styles.termBox]}>
                  <Text style={styles.termTitle}>Where to use</Text>
                  <Text style={styles.detailsText}>At any participating Costa Coffee store across the UK.</Text>
                </View>
                <View style={[styles.detailsCard, styles.termBox]}>
                  <Text style={styles.termTitle}>Valid for</Text>
                  <Text style={styles.validity}>18 Days</Text>
                  <Text style={styles.detailsText}>From the date of redemption.</Text>
                </View>
              </View>
              <View style={styles.detailsCard}>
                <Text style={styles.termsHeading}>Redemption Conditions</Text>
                {['Requires ' + reward.points.toLocaleString('en-GB') + ' EcoPoints.', 'One voucher per user per redemption.', 'Valid at participating Costa Coffee stores in the UK.', 'Show the in-app QR code at the till to claim your reward.'].map((condition) => (
                  <View key={condition} style={styles.condition}><Ionicons name="checkmark" size={11} color="#19A74D"/><Text style={styles.conditionText}>{condition}</Text></View>
                ))}
              </View>
            </>
          ) : (
            <View style={styles.detailsCard}>
              <Text style={styles.detailsTitle}>What You'll Get</Text>
              <Text style={styles.detailsText}>{reward.details}</Text>
              <Text accessibilityRole="header" style={styles.termsHeading}>How to redeem</Text>
              {(reward.steps || []).map((step, index) => (
                <View key={step} style={styles.condition}><View style={styles.stepNumber}><Text style={styles.stepNumberText}>{index + 1}</Text></View><Text style={styles.conditionText}>{step}</Text></View>
              ))}
            </View>
          )}

          <Pressable accessibilityRole="button" accessibilityState={{ disabled: previewOnly }} disabled={previewOnly} onPress={handleContinue} style={({ pressed }) => [styles.primaryButton, previewOnly && styles.disabled, pressed && styles.pressed]}>
            <Ionicons name="gift-outline" size={21} color="#FFFFFF"/>
            <Text style={styles.primaryButtonText}>Redeem Reward</Text>
            <Ionicons name="chevron-forward" size={19} color="#FFFFFF"/>
          </Pressable>
          <Pressable accessibilityRole="button" onPress={handleViewMyRewards} style={({ pressed }) => [styles.outlineButton, pressed && styles.pressed]}>
            <Ionicons name="qr-code-outline" size={19} color="#075638"/>
            <Text style={styles.outlineButtonText}>View My Vouchers</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

function CostaArtwork({ row }) {
  return <View style={styles.artClip}><Image accessible={false} source={require('../../assets/images/costa-reward-artwork.png')} resizeMode="stretch" style={[styles.artSprite, { top: row === 0 ? '0%' : '-100%' }]}/></View>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { paddingBottom: 108 },
  top: { backgroundColor: '#075638', position: 'relative', overflow: 'hidden' },
  headerLeaves: { position: 'absolute', right: -12, top: 53, width: 82, height: 105 },
  topContent: { paddingHorizontal: 11, paddingBottom: 8, paddingTop: 4 },
  header: { flexDirection: 'row', alignItems: 'flex-start', gap: 5, marginBottom: 12 },
  backButton: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', marginTop: 1 },
  headerText: { flex: 1, alignItems: 'center', minWidth: 0, paddingTop: 5 },
  headline: { color: '#FFFFFF', fontSize: 21, fontWeight: '800', textAlign: 'center' },
  subtitle: { color: '#FFFFFF', fontSize: 10.5, textAlign: 'center', marginTop: 3, lineHeight: 13 },
  decorationIcons: { flexDirection: 'row', gap: 5 },
  topIcon: { width: 25, height: 25, borderRadius: 13, backgroundColor: 'rgba(255,255,255,0.14)', alignItems: 'center', justifyContent: 'center' },
  hero: { marginHorizontal: 5, height: 124, borderRadius: 5, borderWidth: 1.6, borderColor: '#FFFFFF', overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  heroImage: { width: '100%', height: '100%' },
  heroIcon: { fontSize: 43 },
  artClip: { width: '100%', height: '100%', position: 'relative', overflow: 'hidden' },
  artSprite: { position: 'absolute', width: '100%', height: '200%', left: 0 },
  body: { paddingHorizontal: 10, paddingTop: 8, paddingBottom: 8, gap: 7 },
  title: { fontSize: 13.5, color: '#075638', fontWeight: '800', paddingHorizontal: 8, marginBottom: 4 },
  description: { fontSize: 12, color: '#52685F', paddingHorizontal: 8 },
  previewNotice: { fontSize: 9, color: '#63766A', paddingHorizontal: 8, marginTop: -3 },
  infoRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F0F9F2', borderColor: '#DEEEE2', borderWidth: 1, borderRadius: 7, minHeight: 48, paddingVertical: 6 },
  infoBox: { flex: 1, flexDirection: 'row', gap: 7, alignItems: 'center', paddingHorizontal: 9, minWidth: 0 },
  infoDivider: { borderLeftColor: '#C1E5CD', borderLeftWidth: 1 },
  infoLabel: { color: '#15231A', fontSize: 10, fontWeight: '700' },
  points: { color: '#007446', fontWeight: '800', fontSize: 17, marginTop: 2 },
  infoUnit: { fontSize: 10, fontWeight: '600' },
  infoValue: { fontSize: 11, fontWeight: '700', color: '#075638', marginTop: 3 },
  typeText: { flex: 1, minWidth: 0 },
  detailsCard: { paddingHorizontal: 10, paddingVertical: 7, borderRadius: 7, backgroundColor: '#F0F9F2', borderWidth: 1, borderColor: '#E1EFE5' },
  detailsTitle: { color: '#075638', fontSize: 10.5, fontWeight: '800', marginBottom: 2 },
  detailsText: { color: '#18241B', fontSize: 9.5, lineHeight: 12 },
  drinksLabels: { flexDirection: 'row', marginTop: 5 },
  drinkThumb: { width: '100%', aspectRatio: 1, position: 'relative', overflow: 'hidden', backgroundColor: '#F0F9F2' },
  // Each square crops one drink from the original 3:2 sheet at its native proportions.
  drinkSprite: { position: 'absolute', width: '500%', height: '333.333%', top: '-200%' },
  drinkLabel: { flex: 1, alignItems: 'center', paddingVertical: 3 },
  drinkDivider: { borderLeftWidth: StyleSheet.hairlineWidth, borderLeftColor: '#C3E5CE' },
  drinkText: { color: '#14231A', fontSize: 8.5, fontWeight: '600', textAlign: 'center' },
  termsRow: { flexDirection: 'row', gap: 5 },
  termBox: { flex: 1, minHeight: 55 },
  termTitle: { color: '#14231A', fontSize: 9, fontWeight: '700', marginBottom: 4 },
  validity: { color: '#075638', fontSize: 11, fontWeight: '800' },
  termsHeading: { fontSize: 11, fontWeight: '800', color: '#14231A', paddingBottom: 4, marginTop: 2 },
  condition: { flexDirection: 'row', alignItems: 'flex-start', gap: 5, paddingVertical: 1.5 },
  conditionText: { flex: 1, color: '#19281E', fontSize: 9.5, lineHeight: 12 },
  stepNumber: { backgroundColor: '#008F4C', width: 16, height: 16, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  stepNumberText: { fontSize: 9, fontWeight: '700', color: '#FFFFFF' },
  primaryButton: { minHeight: 43, borderRadius: 24, backgroundColor: '#008F4C', marginHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, paddingHorizontal: 14 },
  primaryButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700', textAlign: 'center' },
  outlineButton: { minHeight: 43, borderRadius: 24, borderColor: '#00633B', borderWidth: 1.6, backgroundColor: '#FFFFFF', marginHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9 },
  outlineButtonText: { color: '#075638', fontSize: 16, fontWeight: '700', textAlign: 'center' },
  pressed: { opacity: 0.7 },
  disabled: { opacity: 0.6 },
});
