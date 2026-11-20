// IMPORTS

import { useState } from "react";
import {
  Alert,
  ImageBackground,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { totalPoints } from "../constants/PlaceholderData";
import { myActivityStyles as styles } from "../constants/CommonStyles";

// PLACEHOLDER DATA
// Everything below is fake data so the design works without a backend.
// Search for "API TODO" to find what the Supabase developer needs to connect.
// Put the Supabase calls in src/services/ (for example activityService.js).

// Filter chips and the look of each waste type (fixed list, no API needed)
const types = [
  { id: "all", label: "All", color: "#008F4C" },
  {
    id: "food",
    label: "Food Waste",
    color: "#2E9E5B",
    icon: "🍎",
    iconBackground: "#D1F1D9",
    title: "Food Waste Disposed",
  },
  {
    id: "recycling",
    label: "Recycling",
    color: "#3B82F6",
    icon: "♻️",
    iconBackground: "#D6E6FA",
    title: "Recycling Disposed",
  },
  {
    id: "paper",
    label: "Paper/Card",
    color: "#E0A33A",
    icon: "📄",
    iconBackground: "#F3E2C0",
    title: "Paper/Card Disposed",
  },
  {
    id: "general",
    label: "General",
    color: "#4B5563",
    icon: "🗑️",
    iconBackground: "#D5D9DE",
    title: "General Waste Disposed",
  },
];

// The options of the "This Month" button. Tapping it moves to the next one.
const periods = ["This Month", "This Week", "All Time"];

// API TODO 1: the user's impact numbers for the chosen period, calculated by the server.
// Fields needed: disposals (count), ecoPointsEarned, foodSavedKg and treesEquivalent.
// For now the same numbers are shown for every period.
const impact = [
  { id: "disposals", icon: "♻️", value: "12", label: "Disposals" },
  { id: "points", icon: "🌱", value: "120", label: "EcoPoints Earned" },
  { id: "food", icon: "🍎", value: "10kg", label: "Food Saved" },
  { id: "trees", icon: "🌳", value: "3", label: "Trees Equivalent" },
];

// API TODO 2: the user's disposals, newest first, from a disposals / points ledger table.
// Fields needed: id, type ('food', 'recycling', 'paper' or 'general'), place, time
// (a ready-made label such as "Today, 10:00 PM" or a timestamp) and points.
const activities = [
  {
    id: "a1",
    type: "food",
    place: "Eldon Square",
    time: "Today, 10:00 PM",
    points: 10,
  },
  {
    id: "a2",
    type: "recycling",
    place: "Eldon Square",
    time: "Today, 10:00 PM",
    points: 10,
  },
  {
    id: "a3",
    type: "paper",
    place: "Eldon Square",
    time: "Today, 10:00 PM",
    points: 10,
  },
  {
    id: "a4",
    type: "general",
    place: "Eldon Square",
    time: "Today, 10:00 PM",
    points: 10,
  },
  {
    id: "a5",
    type: "food",
    place: "Eldon Square",
    time: "Today, 10:00 PM",
    points: 10,
  },
  {
    id: "a6",
    type: "recycling",
    place: "Eldon Square",
    time: "Today, 10:00 PM",
    points: 10,
  },
];

// My activity screen function to return JSX describing the interface

export default function MyActivity({ navigation }) {
  const [selectedType, setSelectedType] = useState("all");
  const [periodIndex, setPeriodIndex] = useState(0);

  // Show only the disposals of the chosen waste type
  const visibleActivities = activities.filter(
    (item) => selectedType === "all" || item.type === selectedType,
  );

  function handleBack() {
    // If this screen was opened from Home it is the first screen of the Profile tab,
    // so there is nothing to go back to. In that case go to Home.
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate("Home");
    }
  }

  function handleTotalPoints() {
    // API TODO: open the points history screen
    Alert.alert("EcoPoints", "connect the points history screen next");
  }

  function handlePeriod() {
    // API TODO 1: reload the impact numbers for the new period
    setPeriodIndex((current) => (current + 1) % periods.length);
  }

  function handleViewAll() {
    // API TODO 2: show the full activity history (with paging for long lists)
    Alert.alert("Recent Activity", "connect the full activity history next");
  }

  function handleActivity(item) {
    // navigation TODO: open a details screen for this disposal
    Alert.alert("Disposal", "connect the disposal details screen next");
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
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Go back"
              onPress={handleBack}
              style={({ pressed }) => [
                styles.backButton,
                pressed && styles.pressed,
              ]}
            >
              <Text accessible={false} style={styles.backIcon}>
                ‹
              </Text>
            </Pressable>

            <View style={styles.headerText}>
              <Text accessibilityRole="header" style={styles.headline}>
                <Text style={styles.greenText}>My </Text>
                <Text style={styles.navyText}>Activity</Text>
              </Text>
              <Text style={styles.subtitle}>
                Track your waste disposal, EcoPoints and impact.
              </Text>
            </View>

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

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipRow}
            style={styles.chipScroll}
          >
            {types.map((type) => {
              const selected = selectedType === type.id;
              return (
                <Pressable
                  key={type.id}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  onPress={() => setSelectedType(type.id)}
                  style={({ pressed }) => [
                    styles.chip,
                    selected && styles.chipSelected,
                    pressed && styles.pressed,
                  ]}
                >
                  {type.id !== "all" && (
                    <View
                      style={[styles.dot, { backgroundColor: type.color }]}
                    />
                  )}
                  <Text
                    style={[
                      styles.chipText,
                      selected && styles.chipTextSelected,
                    ]}
                  >
                    {type.label}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <View style={styles.panel}>
            <View style={styles.panelHeader}>
              <Text accessibilityRole="header" style={styles.panelTitle}>
                Your Impact
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={"Period: " + periods[periodIndex]}
                onPress={handlePeriod}
                style={styles.periodButton}
              >
                <Text style={styles.periodText}>{periods[periodIndex]} ⌄</Text>
              </Pressable>
            </View>

            <View style={styles.impactRow}>
              {impact.map((stat) => (
                <View key={stat.id} style={styles.impactItem}>
                  <View style={styles.impactIconCircle}>
                    <Text accessible={false} style={styles.impactIcon}>
                      {stat.icon}
                    </Text>
                  </View>
                  <Text style={styles.impactValue}>{stat.value}</Text>
                  <Text style={styles.impactLabel}>{stat.label}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.panel}>
            <View style={styles.panelHeader}>
              <Text accessibilityRole="header" style={styles.panelTitle}>
                Recent Activity
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={handleViewAll}
                style={styles.linkButton}
              >
                <Text style={styles.link}>View all ›</Text>
              </Pressable>
            </View>

            {visibleActivities.length === 0 && (
              <Text style={styles.emptyText}>
                No activity for this waste type yet.
              </Text>
            )}

            {visibleActivities.map((item) => {
              const type = types.find((entry) => entry.id === item.type);
              return (
                <Pressable
                  key={item.id}
                  accessibilityRole="button"
                  onPress={() => handleActivity(item)}
                  style={({ pressed }) => [
                    styles.activityRow,
                    pressed && styles.pressed,
                  ]}
                >
                  <View
                    style={[
                      styles.activityIconCircle,
                      { backgroundColor: type.iconBackground },
                    ]}
                  >
                    <Text accessible={false} style={styles.activityIcon}>
                      {type.icon}
                    </Text>
                  </View>

                  <View style={styles.activityText}>
                    <Text style={styles.activityTitle}>{type.title}</Text>
                    <Text style={styles.activityMeta}>📍 {item.place}</Text>
                    <Text style={styles.activityMeta}>{item.time}</Text>
                  </View>

                  <View style={styles.activityPoints}>
                    <Text style={styles.activityValue}>+{item.points}</Text>
                    <Text style={styles.activityUnit}>EcoPoints</Text>
                  </View>
                  <Text accessible={false} style={styles.chevron}>
                    ›
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}
