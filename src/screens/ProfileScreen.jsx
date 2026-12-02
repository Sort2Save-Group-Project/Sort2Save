import { useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { requireSupabase } from "../services/supabase";
// IMPORTS

import {
  Alert,
  ImageBackground,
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
import { profileScreenStyles as styles } from "../constants/CommonStyles";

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
    icon: "📋",
    title: "My Activity",
    subtitle: "View your recycling history and points",
  },
  {
    id: "recent",
    icon: "🕒",
    title: "Recent Activity",
    subtitle: "See your latest disposals",
  },
  {
    id: "impact",
    icon: "🌍",
    title: "My Impact",
    subtitle: "See your environmental contribution",
  },
  {
    id: "challenges",
    icon: "🏅",
    title: "Challenges & Badges",
    subtitle: "Complete eco challenges and earn badges",
  },
  {
    id: "settings",
    icon: "⚙️",
    title: "Settings",
    subtitle: "App preferences, notifications and privacy",
  },
  {
    id: "help",
    icon: "❓",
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
  const { data: rewards } = useLoad(fetchRewards, []);
  const { data: impact } = useLoad(loadAllTimeImpact, { disposals: 0, pointsEarned: 0 });
  const displayName = savedName || user?.user_metadata?.full_name || user?.email || 'Your profile';
  // There is no weight column in the database yet, so waste and CO2 show a dash
  const profileStats = [
    { id: 'items', icon: '♻️', value: String(impact.disposals), label: 'Items Recycled' },
    { id: 'points', icon: '🌱', value: String(impact.pointsEarned), label: 'EcoPoints Earned' },
    { id: 'waste', icon: '🗑️', value: '—', label: 'Waste Diverted' },
    { id: 'co2', icon: '🌿', value: '—', label: 'CO₂ Saved' },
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
    // navigation TODO: open each screen (MyActivity, impact, challenges, settings, help).
    Alert.alert(item.title, "connect the " + item.title + " screen next");
  }

  // Runs when 'View all' in Rewards Preview is tapped. Opens the Rewards tab.
  function handleViewAllRewards() {
    navigation.navigate("Rewards");
  }

  // Runs when a reward in the preview is tapped. Opens the Reward Details screen for that
  // reward.
  function handleReward(reward) {
    // Opens the Reward Details screen inside the Rewards tab
    navigation.navigate("Rewards", {
      screen: "InfoReward",
      params: { reward },
    });
  }

  return (
    <ImageBackground
      source={require("../../assets/images/welcome-background.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <View pointerEvents="none" style={styles.overlay} />

      <SafeAreaView style={styles.screen}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <View style={styles.avatar}>
              {/* API TODO: show the user's avatar image here if they have one */}
              <Text style={styles.avatarText}>{displayName.charAt(0)}</Text>
            </View>
            <View style={styles.headerText}>
              <Text accessibilityRole="header" style={styles.headline}>
                {displayName}
              </Text>
              <Text style={styles.description}>{level.tagline}</Text>
            </View>
          </View>

          <Text style={styles.description}>{user?.email}</Text>
          <Pressable
            accessibilityRole="button"
            disabled={signingOut}
            onPress={handleSignOut}
            style={{
              padding: 16,
              backgroundColor: "#008F4C",
              borderRadius: 12,
              marginVertical: 12,
            }}
          >
            <Text
              style={{ color: "white", textAlign: "center", fontWeight: "600" }}
            >
              {signingOut ? "Signing out…" : "Log out"}
            </Text>
          </Pressable>
          <Text style={styles.description}>
            Points, rewards and impact below are demo data.
          </Text>
          <View style={styles.pointsCard}>
            <Text accessible={false} style={styles.pointsIcon}>
              🌱
            </Text>
            <View style={styles.pointsText}>
              <Text style={styles.pointsLabel}>Total EcoPoints</Text>
              <Text style={styles.pointsValue}>
                {totalPoints.toLocaleString("en-GB")}
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              onPress={handleHowItWorks}
              style={({ pressed }) => [
                styles.smallButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.smallButtonText}>How it works ›</Text>
            </Pressable>
          </View>

          <View style={styles.panel}>
            <View style={styles.statRow}>
              {profileStats.map((stat) => (
                <View key={stat.id} style={styles.stat}>
                  <Text accessible={false} style={styles.statIcon}>
                    {stat.icon}
                  </Text>
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              ))}
            </View>

            <View style={styles.levelRow}>
              <Text accessible={false} style={styles.levelIcon}>
                🏆
              </Text>
              <View style={styles.levelText}>
                <Text style={styles.levelName}>
                  Your Level: {level.name}
                </Text>
                <View style={styles.progressTrack}>
                  <View
                    style={[
                      styles.progressFill,
                      { width: level.progress * 100 + "%" },
                    ]}
                  />
                </View>
                <Text style={styles.levelHint}>
                  {level.pointsToNextLevel} points to Level{" "}
                  {level.nextLevel}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.panel}>
            {menuItems.map((item, index) => (
              <Pressable
                key={item.id}
                accessibilityRole="button"
                onPress={() => handleMenuItem(item)}
                style={({ pressed }) => [
                  styles.menuRow,
                  index > 0 && styles.menuRowBorder,
                  pressed && styles.pressed,
                ]}
              >
                <View style={styles.menuIcon}>
                  <Text accessible={false} style={styles.menuIconText}>
                    {item.icon}
                  </Text>
                </View>
                <View style={styles.menuText}>
                  <Text style={styles.menuTitle}>{item.title}</Text>
                  <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                </View>
                <Text accessible={false} style={styles.chevron}>
                  ›
                </Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.panel}>
            <View style={styles.panelHeader}>
              <Text accessibilityRole="header" style={styles.panelTitle}>
                Rewards Preview
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={handleViewAllRewards}
                style={styles.linkButton}
              >
                <Text style={styles.link}>View all ›</Text>
              </Pressable>
            </View>

            <View style={styles.previewRow}>
              {previewRewards.map((reward) => (
                <Pressable
                  key={reward.id}
                  accessibilityRole="button"
                  accessibilityLabel={
                    reward.name + ", " + reward.points + " EcoPoints"
                  }
                  onPress={() => handleReward(reward)}
                  style={({ pressed }) => [
                    styles.previewCard,
                    pressed && styles.pressed,
                  ]}
                >
                  <View
                    style={[
                      styles.previewImage,
                      { backgroundColor: reward.color },
                    ]}
                  >
                    <Text accessible={false} style={styles.previewIcon}>
                      {reward.icon}
                    </Text>
                  </View>
                  <Text numberOfLines={1} style={styles.previewName}>
                    {reward.name}
                  </Text>
                  <Text style={styles.previewPoints}>🌱 {reward.points}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}
