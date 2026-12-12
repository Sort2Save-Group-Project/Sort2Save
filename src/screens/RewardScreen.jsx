// IMPORTS

import { useCallback, useState } from "react";
import {
  Alert,
  Image,
  ImageBackground,
  StyleSheet,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";
import { fetchRewards } from "../services/rewardService";
import { fetchBalance } from "../services/pointsService";
import { Ionicons } from "@expo/vector-icons";
import Svg, { Defs, G, LinearGradient, Path, Rect, Stop } from "react-native-svg";

// Category buttons (fixed list, no API needed)
const categories = [
  { id: "all", icon: "gift-outline", label: "All" },
  { id: "food", icon: "cart-outline", label: "Food & Drinks" },
  { id: "bills", icon: "home-outline", label: "Bills" },
  { id: "students", icon: "school-outline", label: "Students" },
  { id: "vouchers", icon: "ticket-outline", label: "Vouchers" },
];

// The three sections of the screen. cardWidth fits 4, 3 or 2 cards in a row.
// The ids must match the "section" values in the Supabase rewards table.
const sections = [
  {
    id: "popular",
    title: "Popular Rewards",
    cardWidth: "23%",
    showViewAll: true,
  },
  {
    id: "bills",
    title: "Bill Offsets",
    cardWidth: "31.5%",
    showViewAll: false,
  },
  {
    id: "students",
    title: "Student Rewards",
    cardWidth: "48%",
    showViewAll: false,
  },
];


// The rewards come from the Supabase "rewards" table and the points from "ecopoints_balances".

// ---------------------------------------------------------------------------
// WHAT THIS SCREEN DOES
// The Rewards tab. It shows the person's total EcoPoints, category buttons, a banner,
// and the rewards from Supabase grouped into Popular, Bill Offsets and Student rewards.
// Tapping a reward opens its details.
// ---------------------------------------------------------------------------
export default function RewardScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [rewards, setRewards] = useState([]);
  const [totalPoints, setTotalPoints] = useState(0);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  // Load the data every time this tab is opened, so the points are always up to date
  useFocusEffect(
    useCallback(() => {
      let cancelled = false;

      async function load() {
        try {
          const [rewardRows, balance] = await Promise.all([
            fetchRewards(),
            fetchBalance(),
          ]);
          if (!cancelled) {
            setRewards(rewardRows);
            setTotalPoints(balance);
            setErrorMessage("");
          }
        } catch (error) {
          if (!cancelled) {
            setErrorMessage(
              error.message || "Could not load the rewards. Please try again.",
            );
          }
        } finally {
          if (!cancelled) {
            setLoading(false);
          }
        }
      }

      load();

      return () => {
        cancelled = true;
      };
    }, []),
  );

  // Runs when the points pill is tapped. A points history screen is not built yet.
  function handleTotalPoints() {
    // API TODO: open the points history screen (reads ecopoints_transactions)
    Alert.alert("EcoPoints", "connect the points history screen next");
  }

  // Runs when 'How it works' on the banner is tapped. Opens the How it works page.
  function handleHowItWorks() {
    navigation.navigate("HowItWorks");
  }

  // Runs when 'View all' is tapped. A full rewards list is not built yet.
  function handleViewAll() {
    // navigation TODO: show the full list of rewards
    Alert.alert("Popular Rewards", "connect the full rewards list next");
  }

  // Runs when a reward card is tapped. Opens the Reward Details screen for that reward.
  function handleReward(reward) {

    navigation.navigate("InfoReward", { reward, balance: totalPoints });
  }

  return (
    <View style={styles.background}>
      <ImageBackground source={require("../../assets/images/welcome-background.png")} resizeMode="cover" style={styles.wallpaper} />
      <View style={styles.sky} pointerEvents="none">
        <Svg width="100%" height="100%">
          <Defs>
            <LinearGradient id="rewardsSky" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor="#D2ECFC" />
              <Stop offset="100%" stopColor="#F4FAEE" />
            </LinearGradient>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#rewardsSky)"/>
        </Svg>
      </View>
      <View pointerEvents="none" style={styles.leafDecoration}>
        <Svg width="100%" height="100%" viewBox="0 0 190 115" preserveAspectRatio="xMaxYMin meet">
          <G opacity="0.62">
            <Path d="M190 0Q156 32 63 59Q37 74 4 103M170 9Q120 4 71 8M140 33Q139 75 115 99" fill="none" stroke="#9BAF6B" strokeWidth="2"/>
            {[[161,12,-58],[140,18,-20],[114,30,15],[95,42,45],[72,53,8],[46,69,36],[20,86,12],[128,49,115],[116,76,135],[83,8,-40],[157,3,50],[181,37,100]].map(([x,y,r],i)=>
              <Path key={i} d="M0 0Q-15 -15 -9 -29Q11 -19 0 0Z" fill={i%2?'#B5CC73':'#9BBE61'} transform={'translate('+x+' '+y+') rotate('+r+')'}/>)}
          </G>
        </Svg>
      </View>

      <SafeAreaView style={styles.screen} edges={['top']}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Text accessibilityRole="header" style={styles.headline}>Rewards</Text>
            <Pressable accessibilityRole="button" accessibilityLabel={"Total EcoPoints " + totalPoints} onPress={handleTotalPoints} style={({ pressed }) => [styles.pointsPill, pressed && styles.pressed]}>
              <Ionicons accessible={false} name="leaf" size={29} color="#43A047"/>
              <View style={styles.pointsInfo}>
                <Text style={styles.pointsLabel}>Total EcoPoints</Text>
                <Text style={styles.pointsValue}>{totalPoints.toLocaleString("en-GB")}</Text>
              </View>
              <Ionicons accessible={false} name="chevron-forward" size={17} color="#15231C"/>
            </Pressable>
          </View>

          <View style={styles.panel}>
            <View style={styles.categoryRow}>
              {categories.map((category) => {
                const selected = selectedCategory === category.id;
                return (
                  <Pressable key={category.id} accessibilityRole="button" accessibilityState={{ selected }} onPress={() => setSelectedCategory(category.id)} style={({ pressed }) => [styles.category, pressed && styles.pressed]}>
                    <View style={[styles.iconCircle, selected && styles.iconCircleSelected]}>
                      <Ionicons accessible={false} name={category.icon} size={23} color={selected ? "#FFFFFF" : "#797F7E"}/>
                    </View>
                    <Text style={styles.categoryLabel}>{category.label}</Text>
                  </Pressable>
                );
              })}
            </View>

            <ImageBackground source={require("../../assets/images/rewards-banner.png")} resizeMode="cover" style={styles.banner} imageStyle={styles.bannerImage}>
              <View style={styles.bannerText}>
                <Text style={styles.bannerTitle}>Recycle today,{"\n"}enjoy rewards tomorrow.</Text>
                <Pressable accessibilityRole="button" onPress={handleHowItWorks} style={({ pressed }) => [styles.bannerButton, pressed && styles.pressed]}>
                  <Text style={styles.bannerButtonText}>How it works</Text>
                  <Ionicons name="chevron-forward" size={14} color="#FFFFFF"/>
                </Pressable>
              </View>
            </ImageBackground>

            {loading && <Text style={styles.messageText}>Loading rewards…</Text>}
            {!loading && errorMessage !== "" && <Text style={styles.messageText}>{errorMessage}</Text>}
            {!loading && errorMessage === "" && rewards.length === 0 && (
              <RewardDesignPreview selectedCategory={selectedCategory} onCostaPreview={(item) => navigation.navigate("InfoReward", { reward: { id: "preview-costa", name: item.name, subtitle: "Free Hot Drink at Costa Coffee", points: item.points, type: "In-Store Voucher", details: "", steps: [], color: "#7A163E" }, previewOnly: true })} />
            )}
            {!loading && errorMessage === "" && rewards.length > 0 && selectedCategory !== "all" && !rewards.some((r) => r.categories.includes(selectedCategory)) && (
              <Text style={styles.messageText}>No rewards available in this category.</Text>
            )}

            {sections.map((section) => {
              const items = rewards.filter(
                (reward) =>
                  reward.section === section.id &&
                  (selectedCategory === "all" ||
                    reward.categories.includes(selectedCategory)),
              );

              if (items.length === 0) {
                return null;
              }

              return (
                <View key={section.id} style={styles.section}>
                  <View style={styles.sectionHeader}>
                    <Text accessibilityRole="header" style={styles.sectionTitle}>{section.title}</Text>
                    {section.showViewAll && (
                      <Pressable accessibilityRole="button" onPress={handleViewAll} style={styles.linkButton}>
                        <Text style={styles.link}>View all</Text>
                        <Ionicons name="chevron-forward" size={15} color="#008F4C"/>
                      </Pressable>
                    )}
                  </View>
                  <View style={styles.cardRow}>
                    {items.map((reward) => (
                      <Pressable key={reward.id} accessibilityRole="button" accessibilityLabel={reward.name + ", " + reward.points + " EcoPoints"} onPress={() => handleReward(reward)} style={({ pressed }) => [styles.card, { width: section.cardWidth }, pressed && styles.pressed]}>
                        <RewardImage reward={reward} section={section.id}/>
                        <View style={styles.cardBody}>
                          <Text numberOfLines={1} style={styles.cardName}>{reward.name}</Text>
                          <Text numberOfLines={1} style={styles.cardSubtitle}>{reward.subtitle}</Text>
                          <View style={styles.costChip}>
                            <Ionicons name="leaf" size={12} color="#45A653"/>
                            <View><Text style={styles.costText}>{reward.points.toLocaleString("en-GB")}</Text><Text style={styles.costUnit}>EcoPoints</Text></View>
                          </View>
                        </View>
                      </Pressable>
                    ))}
                  </View>
                </View>
              );
            })}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

// Use the existing reward.imageUrl from Supabase when it is provided. No sample
// rewards are injected into the real catalogue and no external offer data is invented.
function RewardImage({ reward, section }) {
  const [failedUrl, setFailedUrl] = useState(null);
  const uri = typeof reward.imageUrl === 'string' && /^https?:\/\//i.test(reward.imageUrl) ? reward.imageUrl : null;
  const icon = section === 'bills' ? 'flash-outline' : section === 'students' ? 'school-outline' : 'gift-outline';
  return (
    <View style={[styles.cardImage, section === 'bills' && styles.billImage, section === 'students' && styles.studentImage, { backgroundColor: reward.color || '#DDF2E2' }]}>
      {uri && failedUrl !== uri ?
        <Image accessible={false} source={{ uri }} resizeMode="cover" onError={() => setFailedUrl(uri)} style={styles.rewardImage}/> :
        <Ionicons accessible={false} name={icon} size={30} color="#167745"/>}
    </View>
  );
}

// The design examples below are visual-only. They are never sent to Supabase,
 // never included in the live rewards state and cannot open redemption.
const designExamples = [
  { section: 'popular', categories: ['food','vouchers'], name: 'Greggs', subtitle: 'Food Voucher', points: 500, tile: 0 },
  { section: 'popular', categories: ['food','vouchers'], name: "McDonald's", subtitle: 'Food Voucher', points: 500, tile: 1 },
  { section: 'popular', categories: ['food','vouchers'], name: 'Costa Coffee', subtitle: 'Regular Drink', points: 500, tile: 2 },
  { section: 'popular', categories: ['food','vouchers'], name: 'Starbucks', subtitle: 'Tall Drink', points: 500, tile: 3 },
  { section: 'bills', categories: ['bills'], name: 'Electricity Bill', subtitle: 'Bill Credit', points: 500, tile: 4, icon: 'flash', color: '#F6B900' },
  { section: 'bills', categories: ['bills'], name: 'Water Bill', subtitle: 'Bill Credit', points: 500, tile: 5, icon: 'water', color: '#168FFF' },
  { section: 'bills', categories: ['bills'], name: 'Council Tax', subtitle: 'Bill Credit', points: 500, tile: 6, icon: 'home', color: '#6900E5' },
  { section: 'students', categories: ['students','vouchers'], name: 'Amazon', subtitle: '£10 Voucher', points: 1500, tile: 7 },
  { section: 'students', categories: ['students','vouchers'], name: 'Tesco', subtitle: '£10 Grocery Voucher', points: 1500, tile: 8 },
];

function RewardDesignPreview({ selectedCategory, onCostaPreview }) {
  return (
    <View>
      <View style={styles.previewNotice}>
        <Ionicons name="information-circle-outline" size={14} color="#486A55"/>
        <Text style={styles.previewNoticeText}>Example rewards · design preview only · not redeemable</Text>
      </View>
      {sections.map((section) => {
        const cards = designExamples.filter((item) => item.section === section.id && (selectedCategory === 'all' || item.categories.includes(selectedCategory)));
        if (!cards.length) return null;
        return (
          <View key={section.id} style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text accessibilityRole="header" style={styles.sectionTitle}>{section.title}</Text>
              {section.showViewAll && <Text style={styles.previewSectionLabel}>Examples</Text>}
            </View>
            <View style={styles.cardRow}>
              {cards.map((item) => {
                const isCosta = item.name === 'Costa Coffee';
                const Card = isCosta ? Pressable : View;
                return (
                <Card key={item.name} accessible accessibilityRole={isCosta ? "button" : undefined} accessibilityLabel={item.name + ', example only, ' + item.points + ' EcoPoints, not redeemable' + (isCosta ? ', view reward details' : '')} onPress={isCosta ? () => onCostaPreview(item) : undefined} style={[styles.card, { width: section.cardWidth }]}>
                  <View style={[styles.cardImage, section.id === 'bills' && styles.billImage, section.id === 'students' && styles.studentImage, styles.previewImage]}>
                    <Image accessible={false} source={require("../../assets/images/rewards-preview-grid.png")} resizeMode="stretch" style={[styles.previewSprite, { left: (-(item.tile % 3) * 100) + '%', top: (-Math.floor(item.tile / 3) * 100) + '%' }]}/>
                    {item.icon && <View style={styles.billBadge}><Ionicons name={item.icon} size={16} color={item.color}/></View>}
                  </View>
                  <View style={styles.cardBody}>
                    <Text numberOfLines={1} style={styles.cardName}>{item.name}</Text>
                    <Text numberOfLines={1} style={styles.cardSubtitle}>{item.subtitle}</Text>
                    <View style={styles.costChip}>
                      <Ionicons name="leaf" size={12} color="#45A653"/>
                      <View><Text style={styles.costText}>{item.points.toLocaleString('en-GB')}</Text><Text style={styles.costUnit}>EcoPoints</Text></View>
                    </View>
                  </View>
                </Card>
                );
              })}
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, backgroundColor: '#DAF0F9' },
  wallpaper: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, opacity: 0.36 },
  sky: { position: 'absolute', left: 0, right: 0, top: 0, height: 235 },
  leafDecoration: { position: 'absolute', right: 0, top: 0, width: '62%', height: 150 },
  screen: { flex: 1 },
  content: { flexGrow: 1, paddingTop: 12, paddingBottom: 106 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 25, marginBottom: 32, minHeight: 52, gap: 8 },
  headline: { flexShrink: 1, color: '#10264D', fontSize: 32, fontWeight: '800', letterSpacing: -0.6 },
  pointsPill: { backgroundColor: 'rgba(255,255,255,0.98)', minHeight: 49, borderRadius: 22, paddingHorizontal: 9, paddingVertical: 6, flexDirection: 'row', alignItems: 'center', gap: 6 },
  pointsInfo: { alignItems: 'center' },
  pointsLabel: { color: '#111715', fontSize: 10.5, fontWeight: '700' },
  pointsValue: { color: '#008F4C', fontSize: 22, fontWeight: '800', lineHeight: 24, fontVariant: ['tabular-nums'] },
  panel: { flex: 1, paddingHorizontal: 8, paddingTop: 15, paddingBottom: 14, backgroundColor: '#FFFFFF', borderTopLeftRadius: 13, borderTopRightRadius: 13, shadowColor: '#537064', shadowOpacity: 0.10, shadowOffset: { width: 0, height: -3 }, shadowRadius: 6 },
  categoryRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 17, paddingHorizontal: 4 },
  category: { flex: 1, alignItems: 'center', paddingHorizontal: 1 },
  iconCircle: { height: 42, width: 42, borderRadius: 23, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F0F1F1', marginBottom: 6, shadowColor: '#414644', shadowOpacity: 0.13, shadowRadius: 2, shadowOffset: { width: 0, height: 1 }, elevation: 2 },
  iconCircleSelected: { backgroundColor: '#008F4C', shadowOpacity: 0, elevation: 0 },
  categoryLabel: { fontSize: 9, lineHeight: 12, textAlign: 'center', color: '#202722' },
  banner: { height: 130, overflow: 'hidden', borderRadius: 17, backgroundColor: '#EAF6EB', justifyContent: 'center', paddingHorizontal: 17 },
  bannerImage: { borderRadius: 17 },
  bannerText: { maxWidth: '63%', alignItems: 'flex-start' },
  bannerTitle: { color: '#005A36', fontSize: 14.5, fontWeight: '700', lineHeight: 18.5 },
  bannerButton: { flexDirection: 'row', gap: 8, alignItems: 'center', backgroundColor: '#00633B', minHeight: 27, paddingHorizontal: 10, borderRadius: 14, alignSelf: 'flex-start', marginTop: 9 },
  bannerButtonText: { color: '#FFFFFF', fontSize: 10, fontWeight: '600' },
  messageText: { fontSize: 13, color: '#52685F', paddingVertical: 20, paddingHorizontal: 10, textAlign: 'center' },
  emptyState: { minHeight: 180, padding: 24, alignItems: 'center', justifyContent: 'center', gap: 7 },
  emptyIcon: { width: 58, height: 58, borderRadius: 29, backgroundColor: '#E5F5E9', alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { fontSize: 14, fontWeight: '700', color: '#10264D', textAlign: 'center' },
  emptyCaption: { fontSize: 12, color: '#607267', textAlign: 'center' },
  previewNotice: { marginTop: 9, paddingHorizontal: 6, paddingVertical: 5, borderRadius: 6, backgroundColor: '#EFF7F0', flexDirection: 'row', gap: 4, alignItems: 'center' },
  previewNoticeText: { flex: 1, fontSize: 9, color: '#486A55', fontWeight: '600' },
  previewSectionLabel: { fontSize: 10, color: '#008F4C' },
  previewImage: { position: 'relative', backgroundColor: '#EBF5EA' },
  previewSprite: { position: 'absolute', width: '300%', height: '300%' },
  billBadge: { position: 'absolute', top: 5, left: 5, height: 27, width: 27, borderRadius: 14, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  section: { marginTop: 12, gap: 5 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 2 },
  sectionTitle: { color: '#171C18', fontSize: 13.5, fontWeight: '700' },
  linkButton: { flexDirection: 'row', alignItems: 'center', gap: 5, minHeight: 22 },
  link: { color: '#008F4C', fontSize: 11, fontWeight: '700' },
  cardRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-start', gap: 6 },
  card: { borderRadius: 7, backgroundColor: '#FFFFFF', overflow: 'hidden', borderWidth: StyleSheet.hairlineWidth, borderColor: '#E2E5E2', shadowColor: '#384139', shadowOpacity: 0.14, shadowRadius: 3, shadowOffset: { width: 0, height: 1 }, elevation: 2 },
  cardImage: { height: 63, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  billImage: { height: 69 },
  studentImage: { height: 63 },
  rewardImage: { width: '100%', height: '100%' },
  cardBody: { padding: 5 },
  cardName: { color: '#151C17', fontSize: 10.5, fontWeight: '600' },
  cardSubtitle: { fontSize: 8, color: '#67706B', marginTop: 1, marginBottom: 3 },
  costChip: { flexDirection: 'row', gap: 3, alignItems: 'center', alignSelf: 'flex-start', borderRadius: 10, paddingHorizontal: 6, paddingVertical: 2, backgroundColor: '#CEF0D8' },
  costText: { color: '#006B39', fontSize: 10, lineHeight: 11, fontWeight: '700' },
  costUnit: { fontSize: 6.5, lineHeight: 7, color: '#006B39' },
  pressed: { opacity: 0.72 },
});
