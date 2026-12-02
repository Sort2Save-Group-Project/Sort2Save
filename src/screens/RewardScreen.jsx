// IMPORTS

import { useCallback, useState } from "react";
import {
  Alert,
  ImageBackground,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";
import { fetchRewards } from "../services/rewardService";
import { fetchBalance } from "../services/pointsService";
import { rewardScreenStyles as styles } from "../constants/CommonStyles";

// Category buttons (fixed list, no API needed)
const categories = [
  { id: "all", icon: "🎁", label: "All" },
  { id: "food", icon: "🛒", label: "Food & Drinks" },
  { id: "bills", icon: "🏠", label: "Bills" },
  { id: "students", icon: "🎓", label: "Students" },
  { id: "vouchers", icon: "🎟️", label: "Vouchers" },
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

// Reward screen function to return JSX describing the interface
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
    // Opens the Reward Details screen (InfoRewardScreen) for the chosen reward
    navigation.navigate("InfoReward", { reward, balance: totalPoints });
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
            <Text accessibilityRole="header" style={styles.headline}>
              Rewards
            </Text>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel={"Total EcoPoints " + totalPoints}
              onPress={handleTotalPoints}
              style={({ pressed }) => [
                styles.pointsPill,
                pressed && styles.pressed,
              ]}
            >
              <Text accessible={false} style={styles.pointsIcon}>
                🌱
              </Text>
              <View>
                <Text style={styles.pointsLabel}>Total EcoPoints</Text>
                <Text style={styles.pointsValue}>
                  {totalPoints.toLocaleString("en-GB")}
                </Text>
              </View>
              <Text accessible={false} style={styles.chevron}>
                ›
              </Text>
            </Pressable>
          </View>

          <View style={styles.panel}>
            <View style={styles.categoryRow}>
              {categories.map((category) => {
                const selected = selectedCategory === category.id;
                return (
                  <Pressable
                    key={category.id}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    onPress={() => setSelectedCategory(category.id)}
                    style={({ pressed }) => [
                      styles.category,
                      pressed && styles.pressed,
                    ]}
                  >
                    <View
                      style={[
                        styles.iconCircle,
                        selected && styles.iconCircleSelected,
                      ]}
                    >
                      <Text accessible={false} style={styles.categoryIcon}>
                        {category.icon}
                      </Text>
                    </View>
                    <Text style={styles.categoryLabel}>{category.label}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={styles.banner}>
            <View style={styles.bannerText}>
              <Text style={styles.bannerTitle}>
                Recycle today,{"\n"}enjoy rewards tomorrow.
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={handleHowItWorks}
                style={({ pressed }) => [
                  styles.bannerButton,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.bannerButtonText}>How it works ›</Text>
              </Pressable>
            </View>
            <Text accessible={false} style={styles.bannerEmoji}>
              🎁
            </Text>
          </View>

          {loading && <Text style={styles.messageText}>Loading rewards…</Text>}

          {!loading && errorMessage !== "" && (
            <Text style={styles.messageText}>{errorMessage}</Text>
          )}

          {!loading && errorMessage === "" && rewards.length === 0 && (
            <Text style={styles.messageText}>
              No rewards are available right now.
            </Text>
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
                  <Text accessibilityRole="header" style={styles.sectionTitle}>
                    {section.title}
                  </Text>
                  {section.showViewAll && (
                    <Pressable
                      accessibilityRole="button"
                      onPress={handleViewAll}
                      style={styles.linkButton}
                    >
                      <Text style={styles.link}>View all ›</Text>
                    </Pressable>
                  )}
                </View>

                <View style={styles.cardRow}>
                  {items.map((reward) => (
                    <Pressable
                      key={reward.id}
                      accessibilityRole="button"
                      accessibilityLabel={
                        reward.name + ", " + reward.points + " EcoPoints"
                      }
                      onPress={() => handleReward(reward)}
                      style={({ pressed }) => [
                        styles.card,
                        { width: section.cardWidth },
                        pressed && styles.pressed,
                      ]}
                    >
                      {/* TODO: show the picture (reward.imageUrl) here when the rewards have images */}
                      <View
                        style={[
                          styles.cardImage,
                          { backgroundColor: reward.color },
                        ]}
                      >
                        <Text accessible={false} style={styles.cardIcon}>
                          {reward.icon}
                        </Text>
                      </View>

                      <View style={styles.cardBody}>
                        <Text numberOfLines={1} style={styles.cardName}>
                          {reward.name}
                        </Text>
                        <Text numberOfLines={1} style={styles.cardSubtitle}>
                          {reward.subtitle}
                        </Text>
                        <View style={styles.costChip}>
                          <Text style={styles.costText}>
                            🌱 {reward.points}
                          </Text>
                        </View>
                      </View>
                    </Pressable>
                  ))}
                </View>
              </View>
            );
          })}
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}
