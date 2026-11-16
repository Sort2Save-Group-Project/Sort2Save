// IMPORTS

import { useState } from 'react';
import {
  Alert,
  ImageBackground,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { totalPoints, rewards } from '../constants/PlaceholderData';
import { rewardScreenStyles as styles } from '../constants/CommonStyles';


// Category buttons (fixed list, no API needed)
const categories = [
  { id: 'all', icon: '🎁', label: 'All' },
  { id: 'food', icon: '🛒', label: 'Food & Drinks' },
  { id: 'bills', icon: '🏠', label: 'Bills' },
  { id: 'students', icon: '🎓', label: 'Students' },
  { id: 'vouchers', icon: '🎟️', label: 'Vouchers' },
];

// The three sections of the screen. cardWidth fits 4, 3 or 2 cards in a row.
const sections = [
  { id: 'popular', title: 'Popular Rewards', cardWidth: '23%', showViewAll: true },
  { id: 'bills', title: 'Bill Offsets', cardWidth: '31.5%', showViewAll: false },
  { id: 'students', title: 'Student Rewards', cardWidth: '48%', showViewAll: false },
];




// Reward screen function to return JSX describing the interface
// The points and the rewards list are placeholders from src/constants/PlaceholderData.js


export default function RewardScreen({navigation}) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  function handleTotalPoints() {
    // API TODO: open the points history screen
    Alert.alert('EcoPoints', 'connect the points history screen next');
  }

  function handleHowItWorks() {
    // navigation TODO: open a short "how it works" screen
    Alert.alert('How it works', 'connect the how it works screen next');
  }

  function handleViewAll() {
    // API TODO: show the full list of rewards
    Alert.alert('Popular Rewards', 'connect the full rewards list next');
  }

  function handleReward(reward) {
    // Opens the Reward Details screen (InfoRewardScreen) for the chosen reward
    navigation.navigate('InfoReward', { reward });
  }

  return (
    <ImageBackground
      source={require('../../assets/images/welcome-background.png')}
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
            <Text accessibilityRole="header" style={styles.headline}>Rewards</Text>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel={'Total EcoPoints ' + totalPoints}
              onPress={handleTotalPoints}
              style={({ pressed }) => [styles.pointsPill, pressed && styles.pressed]}
            >
              <Text accessible={false} style={styles.pointsIcon}>🌱</Text>
              <View>
                <Text style={styles.pointsLabel}>Total EcoPoints</Text>
                <Text style={styles.pointsValue}>{totalPoints.toLocaleString('en-GB')}</Text>
              </View>
              <Text accessible={false} style={styles.chevron}>›</Text>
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
                    style={({ pressed }) => [styles.category, pressed && styles.pressed]}
                  >
                    <View style={[styles.iconCircle, selected && styles.iconCircleSelected]}>
                      <Text accessible={false} style={styles.categoryIcon}>{category.icon}</Text>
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
                Recycle today,{'\n'}enjoy rewards tomorrow.
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={handleHowItWorks}
                style={({ pressed }) => [styles.bannerButton, pressed && styles.pressed]}
              >
                <Text style={styles.bannerButtonText}>How it works ›</Text>
              </Pressable>
            </View>
            <Text accessible={false} style={styles.bannerEmoji}>🎁</Text>
          </View>

          {sections.map((section) => {
            const items = rewards.filter(
              (reward) =>
                reward.section === section.id &&
                (selectedCategory === 'all' || reward.categories.includes(selectedCategory))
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
                      <Text style={styles.link}>View all ›</Text>
                    </Pressable>
                  )}
                </View>

                <View style={styles.cardRow}>
                  {items.map((reward) => (
                    <Pressable
                      key={reward.id}
                      accessibilityRole="button"
                      accessibilityLabel={reward.name + ', ' + reward.points + ' EcoPoints'}
                      onPress={() => handleReward(reward)}
                      style={({ pressed }) => [
                        styles.card,
                        { width: section.cardWidth },
                        pressed && styles.pressed,
                      ]}
                    >
                      {/* API TODO: show the reward image (imageUrl) here instead of the icon */}
                      <View style={[styles.cardImage, { backgroundColor: reward.color }]}>
                        <Text accessible={false} style={styles.cardIcon}>{reward.icon}</Text>
                      </View>

                      <View style={styles.cardBody}>
                        <Text numberOfLines={1} style={styles.cardName}>{reward.name}</Text>
                        <Text numberOfLines={1} style={styles.cardSubtitle}>{reward.subtitle}</Text>
                        <View style={styles.costChip}>
                          <Text style={styles.costText}>🌱 {reward.points}</Text>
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