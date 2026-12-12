import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import Svg, { Circle, G, Path } from 'react-native-svg';

const tips = [
  'Hold your phone or NFC card closer to the reader (1–3 cm)',
  'Make sure NFC is turned on in your phone settings.',
  'Remove any thick phone case (e.g. wallet or metal case).',
  'Wait a few seconds and try again',
];

// UI-only concept results. These routes never mark a disposal confirmed,
// generate a credential, operate the bin, or award EcoPoints.
export default function NfcResultScreen({ navigation, route }) {
  const success = route.name === 'NfcSuccess';
  if (route.params?.previewOnly !== true) {
    return <SafeAreaView style={styles.screen}><View style={styles.unavailable}><Text style={styles.infoTitle}>NFC verification unavailable</Text><Text style={styles.description}>The NFC backend is not connected yet.</Text><Pressable onPress={() => navigation.goBack()} style={styles.primary}><Text style={styles.primaryText}>Go back</Text></Pressable></View></SafeAreaView>;
  }
  const back = () => navigation.goBack();
  const { attemptId, category } = route.params ?? {};
  const finish = () => navigation.navigate('NfcVerificationInfo', { previewOnly: true, attemptId, category });
  const retry = () => navigation.goBack();
  const qr = () => attemptId && category ? navigation.navigate('ScanBinQr', { attemptId, category }) : navigation.popToTop();
  const support = () => Alert.alert('Contact Support', 'Support contact details are not connected in this prototype.');

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <SafeAreaView edges={['top']} style={[styles.hero, success ? styles.successHero : styles.failedHero]}>
          {success && <><View pointerEvents="none" style={styles.leftLeaves}><Leaves/></View><View pointerEvents="none" style={styles.rightLeaves}><Leaves/></View></>}
          <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={back} style={styles.backButton}><Ionicons name="chevron-back" size={21} color="#77827B"/></Pressable>
          {success ? <SuccessBadge/> : <FailureBadge/>}
          <Text accessibilityRole="header" style={[styles.headline, success ? styles.white : styles.failureHeadline]}>{success ? 'NFC Verification\nSuccessful!' : <>NFC Verification <Text style={styles.failureText}>Failed!</Text></>}</Text>
          <Text style={[styles.description, success && styles.white]}>{success ? 'Your account is now connected to this smart bin.' : 'We couldn’t verify your phone or NFC card at this smart bin.'}</Text>
          <View style={[styles.previewBadge, !success && styles.previewBadgeRed]}><Text style={[styles.previewText,!success && styles.previewTextRed]}>Design preview · no actual NFC check</Text></View>
        </SafeAreaView>

        <View style={[styles.body, success && styles.successBody]}>
          <View style={styles.binCard}>
            <View style={styles.binArtwork}><BinIllustration/></View>
            <View style={[styles.binText, !success && styles.binTextDivider]}>
              <View style={styles.locationHeading}><Ionicons name="location-outline" size={22} color="#075638"/><Text style={styles.infoTitle}>Smart Bin Location</Text></View>
              <Text style={success ? styles.binLocationLarge : styles.binLocation}>Eldon Square, Newcastle</Text>
              {success ? <View style={styles.connected}><Text style={styles.connectedText}>Bin Connected</Text></View> : <View style={styles.binMeta}><Text style={styles.metaText}>Bin ID: L-001</Text><Text style={styles.metaText}>Time: 10:00AM, 17 Nov 2026</Text></View>}
              <Text style={styles.sampleText}>Example location</Text>
            </View>
          </View>

          {success ? (
            <View style={styles.nextStep}>
              <View style={styles.touchIcon}><MaterialCommunityIcons name="gesture-tap" size={36} color="#0DAA42"/></View>
              <View style={styles.nextDivider}/>
              <View style={styles.nextText}><Text style={styles.infoTitle}>Next Step</Text><Text style={styles.nextDescription}>Please select your waste category on the smart-bin touchscreen.</Text></View>
            </View>
          ) : (
            <>
              <View style={styles.tipsCard}>
                <Text style={styles.tipsTitle}>Please try the following:</Text>
                {tips.map((tip,index)=><View key={tip} style={styles.tipRow}><View style={styles.tipIcon}>{index === 0 && <MaterialCommunityIcons name="cellphone-nfc" size={23} color="#008F4C"/>}</View><Text style={styles.tipText}>{tip}</Text></View>)}
              </View>
              <View style={styles.helpBanner}><Ionicons name="information-circle" size={23} color="#62B4EC"/><Text style={styles.helpText}><Text style={styles.helpBold}>Still not working?</Text> You can also use your registered QR code or contact support for help.</Text></View>
            </>
          )}

          <View style={styles.spacer}/>
          {success ? <Pressable accessibilityRole="button" onPress={finish} style={styles.outline}><Text style={styles.outlineText}>Continue</Text></Pressable> : <>
            <Pressable accessibilityRole="button" onPress={retry} style={styles.primary}><Text style={styles.primaryText}>Try Again</Text></Pressable>
            <View style={styles.buttonRow}>
              <Pressable accessibilityRole="button" onPress={qr} style={styles.smallOutline}><Ionicons name="qr-code-outline" size={22} color="#075638"/><Text style={styles.smallOutlineText}>Use QR Code\nInstead</Text></Pressable>
              <Pressable accessibilityRole="button" onPress={support} style={styles.smallOutline}><Ionicons name="headset-outline" size={23} color="#075638"/><Text style={styles.smallOutlineText}>Contact Support</Text></Pressable>
            </View>
          </>}
        </View>
      </ScrollView>
    </View>
  );
}

function BinIllustration() {
  // Reuse the same map-and-solar-bin illustration as How It Works.
  return <View style={styles.spriteClip}><Image accessible={false} source={require('../../assets/images/how-it-works-illustrations.png')} resizeMode="stretch" style={styles.sprite}/></View>;
}
function Leaves() {
  return <Svg width="100%" height="100%" viewBox="0 0 100 100"><G opacity=".4"><Path d="M5 57Q28 5 96 35Q62 83 5 57Z" fill="#308D30"/><Path d="M58 38Q100 56 77 99Q51 80 58 38Z" fill="#4EAA38"/><Path d="M5 57L96 35M58 38L77 99" stroke="#6FB749" strokeWidth="1.5"/></G></Svg>;
}
function SuccessBadge() {
  return <Svg width="94" height="94" viewBox="0 0 110 110"><Circle cx="55" cy="55" r="44" fill="#FFD200"/><Circle cx="55" cy="55" r="33" fill="#FFFFFF"/><Path d="M30 57A25 25 0 0 1 55 30V23M80 55A25 25 0 0 1 55 80V88" stroke="#CFDCE3" strokeWidth="5" fill="none"/><Path d="M42 57L51 66L69 46" stroke="#00CB69" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>{[[17,15],[90,97],[98,25],[7,29],[9,83],[23,101],[85,7],[99,76]].map(([x,y],i)=><Circle key={i} cx={x} cy={y} r={i<2?5:2.2} fill={i<2?'#376CCB':'#72C8DF'}/>)}</Svg>;
}
function FailureBadge() {
  return <Svg width="95" height="95" viewBox="0 0 110 110"><Circle cx="55" cy="55" r="53" fill="#F7A4A4"/><Circle cx="55" cy="55" r="46" fill="#FBCBCB"/><Circle cx="55" cy="55" r="37" fill="#E84343"/><Path d="M39 39L71 71M71 39L39 71" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round"/></Svg>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { flexGrow: 1, paddingBottom: 110 },
  hero: { alignItems: 'center', position: 'relative', overflow: 'hidden', paddingHorizontal: 24, paddingTop: 21 },
  successHero: { backgroundColor: '#075638', minHeight: 350, paddingBottom: 66 },
  failedHero: { backgroundColor: '#F2BBBB', minHeight: 258, paddingBottom: 26 },
  backButton: { position: 'absolute', left: 8, top: 62, width: 29, height: 29, borderRadius: 15, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', elevation: 2, shadowColor: '#000', shadowOpacity: .10, shadowRadius: 3, shadowOffset: {width: 0,height: 2} },
  leftLeaves: { position: 'absolute', width: 117, height: 160, left: -15, top: 123 },
  rightLeaves: { position: 'absolute', width: 92, height: 104, right: -10, top: 77 },
  headline: { fontSize: 23, lineHeight: 27, fontWeight: '800', marginTop: 12, textAlign: 'center' },
  white: { color: '#FFFFFF' },
  failureHeadline: { color: '#1D1010' },
  failureText: { color: '#A60D0D' },
  description: { fontSize: 13, lineHeight: 16, color: '#1A1717', textAlign: 'center', maxWidth: 285, marginTop: 4 },
  previewBadge: { backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, marginTop: 12 },
  previewBadgeRed: { backgroundColor: 'rgba(255,255,255,0.55)' },
  previewText: { fontSize: 9, color: '#FFFFFF', fontWeight: '600' },
  previewTextRed: { color: '#842F2F' },
  body: { flex: 1, paddingHorizontal: 9, paddingTop: 13, gap: 9 },
  successBody: { marginTop: -34, paddingTop: 0, gap: 23 },
  binCard: { flexDirection: 'row', alignItems: 'center', minHeight: 120, borderRadius: 16, paddingVertical: 12, paddingHorizontal: 8, backgroundColor: '#FFFFFF', borderColor: '#E1E7E2', borderWidth: 1, shadowColor: '#000', shadowOpacity: .17, shadowRadius: 5, shadowOffset: { width: 0, height: 1 }, elevation: 3 },
  binArtwork: { width: '42%', aspectRatio: 1.17, overflow: 'hidden' },
  spriteClip: { flex: 1, position: 'relative', overflow: 'hidden' },
  sprite: { position: 'absolute', width: '200%', height: '300%', left: '-100%', top: 0 },
  binText: { flex: 1, minWidth: 0, paddingHorizontal: 6 },
  binTextDivider: { borderLeftWidth: StyleSheet.hairlineWidth, borderLeftColor: '#DFE4E0', paddingLeft: 10 },
  locationHeading: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  infoTitle: { color: '#075638', fontSize: 15.5, fontWeight: '700', flexShrink: 1 },
  binLocationLarge: { color: '#141D17', fontSize: 16, lineHeight: 19, marginLeft: 26, marginTop: 4 },
  binLocation: { color: '#141D17', fontSize: 10.5, marginLeft: 26, marginTop: 4 },
  connected: { backgroundColor: '#CDEFD9', paddingVertical: 5, borderRadius: 18, marginLeft: 26, marginTop: 8, alignItems: 'center' },
  connectedText: { fontSize: 13, fontWeight: '600', color: '#075638' },
  sampleText: { color: '#76847A', fontSize: 8, marginTop: 4, marginLeft: 26 },
  binMeta: { marginLeft: 26, marginTop: 7, paddingTop: 6, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '#DDE4DF' },
  metaText: { color: '#171E18', fontSize: 10.5, marginBottom: 3 },
  nextStep: { backgroundColor: '#CDEFD8', marginHorizontal: 15, padding: 13, minHeight: 82, borderRadius: 11, flexDirection: 'row', alignItems: 'center', gap: 10 },
  touchIcon: { height: 56, width: 56, borderRadius: 14, backgroundColor: '#DCFCE5', alignItems: 'center', justifyContent: 'center' },
  nextDivider: { width: 1, height: 50, backgroundColor: '#96CBAA' },
  nextText: { flex: 1 },
  nextDescription: { color: '#14231B', fontSize: 12, lineHeight: 15, marginTop: 4 },
  tipsCard: { backgroundColor: '#E3F9EA', padding: 12, borderRadius: 8, gap: 5 },
  tipsTitle: { color: '#103F2C', fontSize: 15, fontWeight: '800', marginBottom: 5 },
  tipRow: { minHeight: 29, backgroundColor: '#C7EFD5', borderRadius: 7, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 7, paddingVertical: 4, gap: 5 },
  tipIcon: { width: 35, justifyContent: 'center', alignItems: 'center' },
  tipText: { flex: 1, color: '#14231B', fontSize: 10, fontWeight: '600', lineHeight: 13 },
  helpBanner: { backgroundColor: '#DFF1FD', marginHorizontal: 2, borderRadius: 22, paddingHorizontal: 12, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', gap: 8 },
  helpText: { color: '#14231B', flex: 1, fontSize: 10, lineHeight: 12 },
  helpBold: { fontWeight: '800' },
  spacer: { flexGrow: 1, minHeight: 12 },
  outline: { borderWidth: 1.8, borderColor: '#075638', borderRadius: 28, minHeight: 48, marginHorizontal: 23, justifyContent: 'center', alignItems: 'center' },
  outlineText: { color: '#075638', fontSize: 20, fontWeight: '700' },
  primary: { backgroundColor: '#008F4C', borderRadius: 28, minHeight: 45, marginHorizontal: 20, justifyContent: 'center', alignItems: 'center' },
  primaryText: { color: '#FFFFFF', fontSize: 19, fontWeight: '700' },
  buttonRow: { flexDirection: 'row', gap: 9, marginHorizontal: 20 },
  smallOutline: { flex: 1, minHeight: 43, borderRadius: 24, borderWidth: 1.6, borderColor: '#075638', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, paddingHorizontal: 6 },
  smallOutlineText: { fontSize: 11.5, color: '#075638', fontWeight: '700', textAlign: 'center', flexShrink: 1 },
  unavailable: { padding: 20, gap: 15 },
});
