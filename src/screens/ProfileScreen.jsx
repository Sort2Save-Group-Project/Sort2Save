import { useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { requireSupabase } from "../services/supabase";
// IMPORTS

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
import useLoad from '../hooks/useLoad';
import { fetchBalance } from '../services/pointsService';
import { fetchDisplayName } from '../services/profileService';
import { fetchRewards } from '../services/rewardService';
import { fetchImpact } from '../services/activityService';
import { Ionicons } from "@expo/vector-icons";
import Svg, { Defs, G, LinearGradient, Path, Rect, Stop } from "react-native-svg";

// API TODO: levels are not in the database yet, so these stay as placeholders
const level = {
  name: 'Eco Champion',
  nextLevel: 4,
  pointsToNextLevel: 800,
  progress: 0.65,
  tagline: 'Making a difference, one item at a time',
};

// Loads the all-time impact numbers (defined here so it stays the same between renders)
const loadAllTimeImpact = () => fetchImpact('All Time');

// Menu rows (fixed list, no API needed)
const menuItems = [
  {
    id: "activity",
    icon: "clipboard-outline",
    title: "My Activity",
    subtitle: "View your recycling history and points",
  },
  {
    id: "recent",
    icon: "time-outline",
    title: "Recent Activity",
    subtitle: "See your latest disposals",
  },
  {
    id: "impact",
    icon: "leaf",
    title: "My Impact",
    subtitle: "See your environmental contribution",
  },
  {
    id: "challenges",
    icon: "ribbon",
    title: "Challenges & Badges",
    subtitle: "Complete eco challenges and earn badges",
  },
  {
    id: "settings",
    icon: "settings-outline",
    title: "Settings",
    subtitle: "App preferences, notifications and privacy",
  },
  {
    id: "help",
    icon: "help-circle-outline",
    title: "Help & Support",
    subtitle: "Get help and answers to your questions",
  },
];

// Profile screen function to return JSX describing the interface
// Identity comes from Supabase; points, stats and rewards remain demo data.

// ---------------------------------------------------------------------------
// WHAT THIS SCREEN DOES
// The Profile tab. It shows the person's name, EcoPoints, impact numbers and level, a
// menu (My Activity, Settings and so on), a log out button and a preview of rewards.
// The name and points come from Supabase.
// ---------------------------------------------------------------------------
export default function ProfileScreen({ navigation }) {
  const { user } = useAuth();
  const { data: savedName } = useLoad(fetchDisplayName, '');
  const { data: totalPoints } = useLoad(fetchBalance, 0);
  const { data: rewards, loading: rewardsLoading, error: rewardsError } = useLoad(fetchRewards, []);
  const { data: impact } = useLoad(loadAllTimeImpact, { disposals: 0, pointsEarned: 0 });
  const displayName = savedName || user?.user_metadata?.full_name || user?.email || 'Your profile';
  // There is no weight column in the database yet, so waste and CO2 show a dash
  const profileStats = [
    { id: 'items', icon: 'sync', value: String(impact.disposals), label: 'Items Recycled' },
    { id: 'points', icon: 'leaf', value: String(impact.pointsEarned), label: 'EcoPoints Earned' },
    { id: 'waste', icon: 'trash-outline', value: '—', label: 'Waste Diverted' },
    { id: 'co2', icon: 'cloud-outline', value: '—', label: 'CO₂ Saved' },
  ];
  const [signingOut, setSigningOut] = useState(false);
  const signOutLock = useRef(false);
  // Runs when 'Log out' is tapped. Signs the person out. A lock stops a second tap from
  // starting a second sign out.
  async function handleSignOut() {
    if (signOutLock.current) return;
    signOutLock.current = true;
    setSigningOut(true);
    try {
      const { error } = await requireSupabase().auth.signOut({
        scope: "local",
      });
      if (error) throw error;
    } catch (error) {
      Alert.alert("Could not sign out", error.message || "Please try again.");
    } finally {
      signOutLock.current = false;
      setSigningOut(false);
    }
  }
  // The first four popular rewards are shown in the "Rewards Preview" row
  const previewRewards = rewards
    .filter((reward) => reward.section === "popular")
    .slice(0, 4);

  // Runs when 'How it works' is tapped. Opens the How it works page.
  function handleHowItWorks() {
    navigation.navigate("HowItWorksScreen");
  }

  // Runs when a menu row is tapped. My Activity opens its screen. The other rows are not
  // built yet.
  function handleMenuItem(item) {
    // Activity and impact already share the existing, backend-connected history screen.
    if (item.id === "activity" || item.id === "recent" || item.id === "impact") {
      navigation.navigate("MyActivity");
      return;
    }
    // Other menu features are not connected yet.
    Alert.alert(item.title, "connect the " + item.title + " screen next");
  }

  // Runs when 'View all' in Rewards Preview is tapped. Opens the Rewards tab.
  function handleViewAllRewards() {
    navigation.navigate("Rewards");
  }

  // Runs when a reward in the preview is tapped. Opens the Reward Details screen for that
  // reward.
  function handleReward(reward) {

    navigation.navigate("Rewards", {
      screen: "InfoReward",
      params: { reward },
    });
  }

  return (
    <View style={styles.background}>
      <ImageBackground source={require("../../assets/images/welcome-background.png")} resizeMode="cover" style={styles.wallpaper}/>
      <View pointerEvents="none" style={styles.sky}>
        <Svg width="100%" height="100%">
          <Defs><LinearGradient id="profileSky" x1="0%" y1="0%" x2="100%" y2="100%"><Stop offset="0%" stopColor="#D1ECFC"/><Stop offset="100%" stopColor="#F5FAEE"/></LinearGradient></Defs>
          <Rect width="100%" height="100%" fill="url(#profileSky)"/>
        </Svg>
      </View>
      <View pointerEvents="none" style={styles.leafDecoration}><ProfileLeaves/></View>

      <SafeAreaView style={styles.screen} edges={['top']}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <View style={styles.avatar}><Text style={styles.avatarText}>{displayName.charAt(0).toUpperCase()}</Text></View>
            <View style={styles.headerText}>
              <Text accessibilityRole="header" numberOfLines={2} style={styles.headline}>{displayName}</Text>
              <Text style={styles.tagline}>{level.tagline}</Text>
              {!!user?.email && <Text numberOfLines={1} style={styles.email}>{user.email}</Text>}
            </View>
            <Pressable accessibilityRole="button" disabled={signingOut} onPress={handleSignOut} style={({ pressed }) => [styles.signOut, pressed && styles.pressed, signingOut && styles.pressed]}>
              <Ionicons name="log-out-outline" size={17} color="#008F4C"/>
              <Text style={styles.signOutText}>{signingOut ? "Signing out…" : "Log out"}</Text>
            </Pressable>
          </View>

          <View style={styles.panel}>
            <View pointerEvents="none" style={styles.wave}>
              <Svg width="100%" height="100%" viewBox="0 0 400 45" preserveAspectRatio="none">
                <Path d="M0 20 Q70 57 172 40 T400 5 L400 45 L0 45Z" fill="#F9FCFA"/>
              </Svg>
            </View>

            <View style={styles.pointsCard}>
              <View pointerEvents="none" style={styles.pointsWash}>
                <Svg width="100%" height="100%">
                  <Defs><LinearGradient id="profilePoints" x1="0%" y1="0%" x2="100%" y2="0%"><Stop offset="0%" stopColor="#EAF9EF"/><Stop offset="68%" stopColor="#F5FAF0"/><Stop offset="100%" stopColor="#C4DC87"/></LinearGradient></Defs>
                  <Rect width="100%" height="100%" fill="url(#profilePoints)"/>
                </Svg>
              </View>
              <View pointerEvents="none" style={styles.pointsLeaves}><ProfileLeaves/></View>
              <Ionicons accessible={false} name="leaf" size={32} color="#3F9B3B"/>
              <View style={styles.pointsText}>
                <Text style={styles.pointsLabel}>Total EcoPoints</Text>
                <Text style={styles.pointsValue}>{totalPoints.toLocaleString("en-GB")}</Text>
              </View>
              <Pressable accessibilityRole="button" onPress={handleHowItWorks} style={({ pressed }) => [styles.smallButton, pressed && styles.pressed]}>
                <Text style={styles.smallButtonText}>How it works</Text><Ionicons name="chevron-forward" size={14} color="#FFFFFF"/>
              </Pressable>
            </View>

            <View style={styles.statsCard}>
              {profileStats.map((stat, index) => (
                <View key={stat.id} style={[styles.stat, index > 0 && styles.statDivider]}>
                  <Ionicons accessible={false} name={stat.icon} size={20} color="#319B43"/>
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              ))}
            </View>

            <View style={styles.levelRow}>
              <View style={styles.levelBadge}><Ionicons name="trophy" size={26} color="#E8A929"/><Ionicons name="leaf" size={13} color="#18AA49"/></View>
              <View style={styles.levelText}>
                <Text style={styles.levelLabel}>Your Level (preview)</Text>
                <Text style={styles.levelName}>{level.name}</Text>
              </View>
              <View style={styles.progressBody}>
                <Text style={styles.levelHint}>{level.pointsToNextLevel} pts to next level</Text>
                <View style={styles.progressTrack}><View style={[styles.progressFill, { width: level.progress * 100 + "%" }]} /></View>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#939A96"/>
            </View>

            <View style={styles.menuCard}>
              {menuItems.map((item, index) => (
                <Pressable key={item.id} accessibilityRole="button" onPress={() => handleMenuItem(item)} style={({ pressed }) => [styles.menuRow, index > 0 && styles.menuRowBorder, pressed && styles.pressed]}>
                  {index !== 0 && <View style={styles.menuIcon}><Ionicons accessible={false} name={item.icon} size={22} color="#19AB45"/></View>}
                  <View style={styles.menuText}>
                    <Text style={styles.menuTitle}>{item.title}</Text>
                    <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={17} color="#939A96"/>
                </Pressable>
              ))}
            </View>

            <View style={styles.rewardsPanel}>
              <View style={styles.panelHeader}>
                <Text accessibilityRole="header" style={styles.panelTitle}>Rewards Preview</Text>
                <Pressable accessibilityRole="button" onPress={handleViewAllRewards} style={styles.linkButton}>
                  <Text style={styles.link}>View all</Text><Ionicons name="chevron-forward" size={15} color="#008F4C"/>
                </Pressable>
              </View>
              <View style={styles.previewRow}>
                {previewRewards.map((reward) => (
                  <Pressable key={reward.id} accessibilityRole="button" accessibilityLabel={reward.name + ", " + reward.points + " EcoPoints"} onPress={() => handleReward(reward)} style={({ pressed }) => [styles.previewCard, pressed && styles.pressed]}>
                    <ProfileRewardImage reward={reward}/>
                    <PreviewCardBody name={reward.name} subtitle={reward.subtitle} points={reward.points}/>
                  </Pressable>
                ))}
                {!rewardsLoading && !rewardsError && previewRewards.length === 0 && rewardExamples.map((item, index) => (
                  <View key={item.name} accessible accessibilityLabel={item.name + ', example only, not redeemable'} style={styles.previewCard}>
                    <View style={styles.previewImage}>
                      <Image accessible={false} source={require("../../assets/images/rewards-preview-grid.png")} resizeMode="stretch" style={[styles.previewSprite, { left: (-(index % 3) * 100) + '%', top: (-Math.floor(index / 3) * 100) + '%' }]}/>
                    </View>
                    <PreviewCardBody name={item.name} subtitle={item.subtitle} points={500}/>
                  </View>
                ))}
              </View>
              {rewardsLoading && <Text style={styles.notice}>Loading rewards…</Text>}
              {!rewardsLoading && !!rewardsError && <Text style={styles.notice}>{rewardsError}</Text>}
              {!rewardsLoading && !rewardsError && previewRewards.length === 0 && <Text style={styles.notice}>Design examples only · not redeemable</Text>}
            </View>

          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const rewardExamples = [
  { name: 'Greggs', subtitle: 'Food Voucher' },
  { name: "McDonald's", subtitle: 'Food Voucher' },
  { name: 'Costa Coffee', subtitle: 'Regular Drink' },
  { name: 'Starbucks', subtitle: 'Tall Drink' },
];

function ProfileRewardImage({ reward }) {
  const [failed, setFailed] = useState(null);
  const uri = typeof reward.imageUrl === 'string' && /^https?:\/\//i.test(reward.imageUrl) ? reward.imageUrl : null;
  return <View style={[styles.previewImage, { backgroundColor: reward.color || '#DDF2E2' }]}>{uri && failed !== uri ? <Image accessible={false} source={{ uri }} resizeMode="cover" onError={() => setFailed(uri)} style={styles.rewardImage}/> : <Ionicons name="gift-outline" size={26} color="#008F4C"/>}</View>;
}

function PreviewCardBody({ name, subtitle, points }) {
  return <View style={styles.previewBody}><Text numberOfLines={1} style={styles.previewName}>{name}</Text><Text numberOfLines={1} style={styles.previewSubtitle}>{subtitle}</Text><View style={styles.costChip}><Ionicons name="leaf" size={11} color="#45A653"/><View><Text style={styles.previewPoints}>{points.toLocaleString('en-GB')}</Text><Text style={styles.costUnit}>EcoPoints</Text></View></View></View>;
}

function ProfileLeaves() {
  return <Svg width="100%" height="100%" viewBox="0 0 190 115" preserveAspectRatio="xMaxYMin meet"><G opacity="0.66"><Path d="M190 0Q156 32 63 59Q37 74 4 103M170 9Q120 4 71 8M140 33Q139 75 115 99" fill="none" stroke="#9BAF6B" strokeWidth="2"/>{[[161,12,-58],[140,18,-20],[114,30,15],[95,42,45],[72,53,8],[46,69,36],[20,86,12],[128,49,115],[116,76,135],[83,8,-40],[157,3,50],[181,37,100]].map(([x,y,r],i)=><Path key={i} d="M0 0Q-15 -15 -9 -29Q11 -19 0 0Z" fill={i%2?'#B5CC73':'#9BBE61'} transform={'translate('+x+' '+y+') rotate('+r+')'}/>)}</G></Svg>;
}

const styles = StyleSheet.create({
  background: { flex: 1, backgroundColor: '#D4EAF8' },
  wallpaper: { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, opacity: 0.34 },
  sky: { position: 'absolute', top: 0, left: 0, right: 0, height: 230 },
  leafDecoration: { position: 'absolute', right: 0, top: 0, width: '58%', height: 144 },
  screen: { flex: 1 },
  content: { flexGrow: 1, paddingTop: 8, paddingBottom: 108 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingHorizontal: 18, paddingTop: 8, paddingBottom: 35, minHeight: 91 },
  avatar: { width: 48, height: 48, borderRadius: 25, backgroundColor: '#FFFFFF', borderWidth: 2, borderColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', shadowColor: '#41675B', shadowOpacity: 0.16, shadowRadius: 3, shadowOffset: { width: 0, height: 2 } },
  avatarText: { color: '#006B39', fontSize: 23, fontWeight: '800' },
  headerText: { flex: 1, minWidth: 0 },
  headline: { color: '#10264D', fontSize: 15, fontWeight: '800' },
  tagline: { marginTop: 3, color: '#243B35', fontSize: 9, lineHeight: 12 },
  email: { marginTop: 3, color: '#47655A', fontSize: 9 },
  panel: { position: 'relative', flex: 1, backgroundColor: '#F9FCFA', paddingHorizontal: 15, paddingTop: 15, paddingBottom: 12, gap: 10 },
  wave: { position: 'absolute', top: -39, left: 0, right: 0, height: 40 },
  pointsCard: { flexDirection: 'row', alignItems: 'center', minHeight: 68, gap: 8, paddingHorizontal: 11, paddingVertical: 10, borderRadius: 16, overflow: 'hidden', position: 'relative', backgroundColor: '#E6F5EA' },
  pointsWash: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
  pointsLeaves: { position: 'absolute', right: -7, top: -11, width: 91, height: 92, opacity: 0.6 },
  pointsText: { flex: 1 },
  pointsLabel: { color: '#14241A', fontWeight: '700', fontSize: 12 },
  pointsValue: { color: '#007641', fontSize: 23, lineHeight: 25, fontWeight: '700', fontVariant: ['tabular-nums'] },
  smallButton: { backgroundColor: '#075638', flexDirection: 'row', alignItems: 'center', gap: 7, paddingHorizontal: 10, minHeight: 28, borderRadius: 15 },
  smallButtonText: { color: '#FFFFFF', fontSize: 10, fontWeight: '500' },
  statsCard: { flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: 9, paddingVertical: 8, shadowColor: '#36704F', shadowOpacity: 0.09, shadowOffset: { width: 0, height: 1 }, shadowRadius: 7, elevation: 2 },
  stat: { flex: 1, minWidth: 0, alignItems: 'center', justifyContent: 'center', gap: 1, paddingHorizontal: 2 },
  statDivider: { borderLeftWidth: StyleSheet.hairlineWidth, borderLeftColor: '#E1E9E3' },
  statValue: { fontSize: 12, fontWeight: '700', color: '#075638' },
  statLabel: { fontSize: 7.6, lineHeight: 10, color: '#67716C', textAlign: 'center' },
  levelRow: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#FFFFFF', minHeight: 45, borderRadius: 9, paddingHorizontal: 10, paddingVertical: 6 },
  levelBadge: { width: 33, alignItems: 'center', justifyContent: 'center' },
  levelText: { width: '32%', minWidth: 0 },
  levelLabel: { fontSize: 8.5, color: '#303C34' },
  levelName: { fontSize: 10, fontWeight: '700', color: '#14241A', marginTop: 2 },
  progressBody: { flex: 1, minWidth: 0 },
  levelHint: { color: '#146343', fontSize: 8.5, marginBottom: 3 },
  progressTrack: { height: 6, borderRadius: 5, backgroundColor: '#E7E9E7', overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 5, backgroundColor: '#008F4C' },
  menuCard: { borderRadius: 9, backgroundColor: '#FFFFFF', paddingHorizontal: 13, paddingVertical: 3, shadowColor: '#36704F', shadowOpacity: 0.05, shadowRadius: 5, shadowOffset: { width: 0, height: 1 } },
  menuRow: { flexDirection: 'row', alignItems: 'center', minHeight: 36, paddingVertical: 6, gap: 10 },
  menuRowBorder: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '#B9DBCA' },
  menuIcon: { width: 24, alignItems: 'center' },
  menuText: { flex: 1, minWidth: 0 },
  menuTitle: { fontSize: 10.5, lineHeight: 13, color: '#111D16', fontWeight: '600' },
  menuSubtitle: { fontSize: 9, lineHeight: 11, color: '#67716C', marginTop: 1 },
  rewardsPanel: { marginHorizontal: -4, paddingTop: 2 },
  panelHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 7, paddingHorizontal: 2 },
  panelTitle: { color: '#111D16', fontSize: 13, fontWeight: '700' },
  linkButton: { flexDirection: 'row', alignItems: 'center', gap: 4, minHeight: 22 },
  link: { color: '#008F4C', fontSize: 11, fontWeight: '700' },
  previewRow: { flexDirection: 'row', justifyContent: 'flex-start', gap: 5 },
  previewCard: { flex: 1, maxWidth: '24%', minWidth: 0, borderRadius: 7, overflow: 'hidden', backgroundColor: '#FFFFFF', borderWidth: StyleSheet.hairlineWidth, borderColor: '#E1E8E1', shadowColor: '#384739', shadowOpacity: 0.14, shadowRadius: 3, shadowOffset: { width: 0, height: 1 }, elevation: 2 },
  previewImage: { height: 65, position: 'relative', overflow: 'hidden', backgroundColor: '#D4EEDE', alignItems: 'center', justifyContent: 'center' },
  previewSprite: { position: 'absolute', width: '300%', height: '300%' },
  rewardImage: { width: '100%', height: '100%' },
  previewBody: { padding: 4 },
  previewName: { fontSize: 10, fontWeight: '600', color: '#152019' },
  previewSubtitle: { marginTop: 1, marginBottom: 3, fontSize: 7.5, color: '#69746C' },
  costChip: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 5, paddingVertical: 2, borderRadius: 9, gap: 3, backgroundColor: '#CDEFD8' },
  previewPoints: { fontSize: 9.5, lineHeight: 10, fontWeight: '700', color: '#006B39' },
  costUnit: { fontSize: 6.5, lineHeight: 7, color: '#006B39' },
  notice: { color: '#5D7767', fontSize: 8.5, marginTop: 6, textAlign: 'center' },
  signOut: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', flexShrink: 0, gap: 4, paddingHorizontal: 9, minHeight: 34, borderRadius: 18, borderWidth: 1, borderColor: '#CFE6D6', backgroundColor: '#FFFFFF' },
  signOutText: { color: '#008F4C', fontSize: 11, fontWeight: '700' },
  pressed: { opacity: 0.7 },
});
