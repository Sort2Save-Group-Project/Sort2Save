import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Svg, { G, Path } from 'react-native-svg';

const steps = [
  { title: 'Scan Your Item', description: 'Use the app to scan your waste item and identify the correct bin category.' },
  { title: 'Find a smart bin', description: 'Locate the nearest Sort2Save smart bin on the map.' },
  { title: 'Verify with NFC', description: 'Tap your phone or card on the bin to verify your account.' },
  { title: 'Dispose Correctly', description: 'Select the right waste category on the bin screen. The selected lid will open automatically.' },
  { title: 'Earn rewards', description: 'Get EcoPoints for correct disposal and redeem them for food, drinks, shopping vouchers or bill discounts.' },
];

// This explanatory page shows the intended complete Sort2Save concept.
// It does not perform NFC verification, control bin hardware, or redeem rewards.
export default function HowItWorksScreen({ navigation }) {
  const { bottom } = useSafeAreaInsets();

  return (
    <View style={styles.screen}>
      <SafeAreaView edges={['top', 'left', 'right']} style={styles.header}>
        <View style={styles.headerLeaves} pointerEvents="none">
          <LeafCluster />
        </View>
        <View style={styles.headerRow}>
          <Pressable accessibilityRole="button" accessibilityLabel="Back to Rewards" onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="chevron-back" size={20} color="#777F79" />
          </Pressable>
          <View style={styles.headerText}>
            <Text accessibilityRole="header" style={styles.title}>How It Works</Text>
            <Text style={styles.subtitle}>Dispose Smart | Earn Rewards | Make a Greener City</Text>
          </View>
        </View>
      </SafeAreaView>

      <SafeAreaView edges={['left', 'right']} style={styles.body}>
        <View pointerEvents="none" style={styles.bodyLeaves}><LeafCluster /></View>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.content, { paddingBottom: 110 + bottom }]}>
          {steps.map(({ title, description }, index) => (
            <View key={title} style={styles.step}>
              <View style={styles.timeline} accessible={false}>
                {index > 0 && <View style={[styles.line, styles.lineAbove]} />}
                {index < steps.length - 1 && <View style={[styles.line, styles.lineBelow]} />}
                <View style={styles.number}><Text style={styles.numberText}>{index + 1}</Text></View>
              </View>
              <View style={styles.card}>
                <View pointerEvents="none" style={styles.cardCurve}>
                  <Svg width="100%" height="100%" viewBox="0 0 160 100" preserveAspectRatio="none">
                    <Path d="M0 100 Q19 69 80 49 Q111 38 160 28 L160 100Z" fill="#A6E5C3"/>
                  </Svg>
                </View>
                <View style={styles.cardText}>
                  <Text accessibilityRole="header" style={styles.stepTitle}>{title}</Text>
                  <Text style={styles.description}>{description}</Text>
                </View>
                <View style={styles.stepArt} accessible={false}><Illustration tile={index}/></View>
              </View>
            </View>
          ))}
          <View style={styles.footer}>
            <View style={styles.footerIcon} accessible={false}><Illustration tile={5}/></View>
            <View style={styles.footerDivider}/>
            <Text style={styles.footerText}>A Small Action with a big impact</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function Illustration({ tile }) {
  // The six cutouts share one local, transparent contact sheet. Crop using the
  // view's bounds rather than introducing an image-processing dependency.
  return (
    <View style={styles.illustrationClip}>
      <Image
        accessible={false}
        source={require('../../assets/images/how-it-works-illustrations.png')}
        resizeMode="stretch"
        style={[styles.illustrationSprite, { left: (-(tile % 2) * 100) + '%', top: (-Math.floor(tile / 2) * 100) + '%' }]}
      />
    </View>
  );
}

function LeafCluster() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
      <G opacity="0.65">
        <Path d="M12 57Q34 53 96 12M60 41Q75 69 78 94" stroke="#65AD3D" strokeWidth="1.7" fill="none"/>
        <Path d="M12 57Q34 8 93 23Q79 57 38 64Z" fill="#429B29"/>
        <Path d="M61 42Q95 49 78 94Q52 82 61 42Z" fill="#62AB31"/>
        <Path d="M12 57Q49 44 93 23M61 42Q71 61 78 94" stroke="#76BC48" strokeWidth="1.5" fill="none"/>
      </G>
    </Svg>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { backgroundColor: '#075638', position: 'relative', overflow: 'hidden', shadowColor: '#1C9B59', shadowOpacity: 0.2, shadowOffset: { width: 0, height: 4 }, shadowRadius: 7, elevation: 4 },
  headerLeaves: { position: 'absolute', top: 54, right: -7, width: 77, height: 88, opacity: 0.45 },
  headerRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 28, paddingHorizontal: 8, paddingTop: 17, paddingBottom: 27 },
  backButton: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF', marginTop: 2 },
  headerText: { flex: 1, paddingRight: 6 },
  title: { color: '#FFFFFF', fontSize: 25, lineHeight: 30, fontWeight: '800' },
  subtitle: { color: '#FFFFFF', fontSize: 10.5, lineHeight: 14, marginTop: 2, fontWeight: '500' },
  body: { flex: 1, backgroundColor: '#FFFFFF' },
  bodyLeaves: { position: 'absolute', left: -29, top: -18, height: 95, width: 103, opacity: 0.23 },
  content: { paddingTop: 17, paddingHorizontal: 14 },
  step: { flexDirection: 'row', alignItems: 'stretch', gap: 19 },
  timeline: { width: 26, alignItems: 'center', justifyContent: 'center' },
  line: { position: 'absolute', left: 12, width: 1.8, backgroundColor: '#075638' },
  lineAbove: { top: 0, bottom: '50%' },
  lineBelow: { top: '50%', bottom: 0 },
  number: { height: 23, width: 23, borderRadius: 12, backgroundColor: '#075638', alignItems: 'center', justifyContent: 'center' },
  numberText: { color: '#FFFFFF', fontSize: 15.5, fontWeight: '800', lineHeight: 19 },
  card: { flex: 1, position: 'relative', minHeight: 88, marginVertical: 4.5, paddingVertical: 8, paddingLeft: 10, paddingRight: 5, borderWidth: 1, borderColor: '#A8CBB8', borderRadius: 8, backgroundColor: '#D9F4E3', overflow: 'hidden', justifyContent: 'center', shadowColor: '#456E58', shadowOpacity: 0.14, shadowRadius: 2, shadowOffset: { width: 0, height: 1 }, elevation: 2 },
  cardText: { width: '65%', zIndex: 2, paddingRight: 3 },
  stepTitle: { color: '#103F2C', fontSize: 14.5, lineHeight: 17, fontWeight: '800', marginBottom: 2 },
  description: { color: '#111D16', fontSize: 11.8, lineHeight: 14.2 },
  cardCurve: { position: 'absolute', right: 0, bottom: 0, height: '100%', width: '52%' },
  stepArt: { position: 'absolute', right: 0, bottom: 0, height: '100%', width: '39%', zIndex: 1 },
  illustrationClip: { flex: 1, position: 'relative', overflow: 'hidden' },
  illustrationSprite: { position: 'absolute', width: '200%', height: '300%' },
  footer: { marginTop: 19, marginHorizontal: 4, flexDirection: 'row', alignItems: 'center', minHeight: 58, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, backgroundColor: '#CDEFD9', gap: 11 },
  footerIcon: { width: 44, height: 42 },
  footerDivider: { width: 1, height: 36, backgroundColor: '#91CDA8' },
  footerText: { flex: 1, color: '#103F2C', fontSize: 14, fontWeight: '700' },
});
