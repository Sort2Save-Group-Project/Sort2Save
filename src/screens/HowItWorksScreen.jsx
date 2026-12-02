// src/screens/HowItWorksScreen.jsx

import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const steps = [
  {
    title: 'Scan your item',
    description: 'Use the app to scan your waste item and identify the correct bin category.',
    icon: 'scan-outline',
  },
  {
    title: 'Find a smart bin',
    description: 'Locate the nearest Sort2Save smart bin on the map.',
    icon: 'location-outline',
  },
  {
    title: 'Verify with NFC',
    description: 'Tap your phone or card on the bin reader to verify your account.',
    icon: 'phone-portrait-outline',
  },
  {
    title: 'Dispose correctly',
    description: 'Select the correct waste category on the bin screen. The selected lid will open automatically.',
    icon: 'trash-outline',
  },
  {
    title: 'Earn rewards',
    description: 'Earn EcoPoints for correct disposal and redeem them for vouchers or bill credits.',
    icon: 'gift-outline',
  },
];

// ---------------------------------------------------------------------------
// WHAT THIS SCREEN DOES
// A simple page that explains how Sort2Save works in five steps: scan your item, find a
// smart bin, verify with NFC, dispose correctly and earn rewards. It has no data and no
// buttons apart from the back arrow.
// ---------------------------------------------------------------------------
export default function HowItWorksScreen({ navigation }) {
  const { bottom } = useSafeAreaInsets();

  return (
    <View style={styles.screen}>
      <SafeAreaView edges={['top', 'left', 'right']} style={styles.header}>
        <View style={styles.headerRow}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Back to Rewards"
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Ionicons name="chevron-back" size={22} color="#075638" />
          </Pressable>

          <View style={styles.headerText}>
            <Text accessibilityRole="header" style={styles.title}>How It Works</Text>
            <Text style={styles.subtitle}>
              Dispose smart. Earn rewards. Make a greener city.
            </Text>
          </View>
        </View>
      </SafeAreaView>

      <SafeAreaView edges={['left', 'right']} style={styles.body}>
        <ScrollView
          contentContainerStyle={[styles.content, { paddingBottom: 110 + bottom }]}
        >
          {steps.map(({ title, description, icon }, index) => (
            <View key={title} style={styles.step}>
              <View style={styles.timeline} accessible={false}>
                {index > 0 && <View style={[styles.line, styles.lineAbove]} />}
                {index < steps.length - 1 && (
                  <View style={[styles.line, styles.lineBelow]} />
                )}
                <View style={styles.number}>
                  <Text style={styles.numberText}>{index + 1}</Text>
                </View>
              </View>

              <View style={styles.card}>
                <View style={styles.cardText}>
                  <Text accessibilityRole="header" style={styles.stepTitle}>{title}</Text>
                  <Text style={styles.description}>{description}</Text>
                </View>
                <View style={styles.iconCircle} accessible={false}>
                  <Ionicons name={icon} size={27} color="#087447" />
                </View>
              </View>
            </View>
          ))}

          <View style={styles.footer}>
            <Ionicons name="leaf-outline" size={23} color="#087447" />
            <Text style={styles.footerText}>A small action with a big impact</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8FBF8' },
  header: { backgroundColor: '#075638' },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 18,
    paddingVertical: 20,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  headerText: { flex: 1 },
  title: { color: '#FFFFFF', fontSize: 26, fontWeight: '800' },
  subtitle: { color: '#E4F5E9', fontSize: 13, marginTop: 4 },
  body: { flex: 1 },
  content: { paddingTop: 16, paddingHorizontal: 16 },
  step: { flexDirection: 'row', alignItems: 'stretch', gap: 10 },
  timeline: { width: 28, justifyContent: 'center', alignItems: 'center' },
  line: { position: 'absolute', left: 13, width: 2, backgroundColor: '#087447' },
  lineAbove: { top: 0, bottom: '50%' },
  lineBelow: { top: '50%', bottom: 0 },
  number: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#075638',
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
  card: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginVertical: 4,
    padding: 12,
    borderWidth: 1,
    borderColor: '#B8DFC8',
    borderRadius: 12,
    backgroundColor: '#E0F4E7',
  },
  cardText: { flex: 1 },
  stepTitle: { color: '#124732', fontSize: 16, fontWeight: '800' },
  description: { color: '#264237', fontSize: 14, lineHeight: 19, marginTop: 3 },
  iconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#C6EBD3',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 14,
    marginLeft: 38,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#CDEED8',
  },
  footerText: { flex: 1, color: '#124732', fontSize: 14, fontWeight: '700' },
});