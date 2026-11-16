// IMPORTS

import {
  Alert,
  ImageBackground,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { currentUser, totalPoints, profileStats, rewards } from '../constants/PlaceholderData';
import { profileScreenStyles as styles } from '../constants/CommonStyles';


// Menu rows (fixed list, no API needed)
const menuItems = [
  { id: 'activity', icon: '📋', title: 'My Activity', subtitle: 'View your recycling history and points' },
  { id: 'recent', icon: '🕒', title: 'Recent Activity', subtitle: 'See your latest disposals' },
  { id: 'impact', icon: '🌍', title: 'My Impact', subtitle: 'See your environmental contribution' },
  { id: 'challenges', icon: '🏅', title: 'Challenges & Badges', subtitle: 'Complete eco challenges and earn badges' },
  { id: 'settings', icon: '⚙️', title: 'Settings', subtitle: 'App preferences, notifications and privacy' },
  { id: 'help', icon: '❓', title: 'Help & Support', subtitle: 'Get help and answers to your questions' },
];




// Profile screen function to return JSX describing the interface
// The user, points, stats and rewards are placeholders from src/constants/PlaceholderData.js


export default function ProfileScreen({navigation}) {
  // The first four popular rewards are shown in the "Rewards Preview" row
  const previewRewards = rewards.filter((reward) => reward.section === 'popular').slice(0, 4);

  function handleHowItWorks() {
    // navigation TODO: open a short "how it works" screen
    Alert.alert('How it works', 'connect the how it works screen next');
  }

  function handleMenuItem(item) {
    // navigation TODO: open each screen (MyActivity, impact, challenges, settings, help).
    // Signing out belongs in Settings: call supabase.auth.signOut() there, then
    // navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] }).
    Alert.alert(item.title, 'connect the ' + item.title + ' screen next');
  }

  function handleViewAllRewards() {
    navigation.navigate('Rewards');
  }

  function handleReward(reward) {
    // Opens the Reward Details screen inside the Rewards tab
    navigation.navigate('Rewards', { screen: 'InfoReward', params: { reward } });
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
            <View style={styles.avatar}>
              {/* API TODO: show the user's avatar image here if they have one */}
              <Text style={styles.avatarText}>{currentUser.name.charAt(0)}</Text>
            </View>
            <View style={styles.headerText}>
              <Text accessibilityRole="header" style={styles.headline}>{currentUser.name}</Text>
              <Text style={styles.description}>{currentUser.tagline}</Text>
            </View>
          </View>

          <View style={styles.pointsCard}>
            <Text accessible={false} style={styles.pointsIcon}>🌱</Text>
            <View style={styles.pointsText}>
              <Text style={styles.pointsLabel}>Total EcoPoints</Text>
              <Text style={styles.pointsValue}>{totalPoints.toLocaleString('en-GB')}</Text>
            </View>
            <Pressable
              accessibilityRole="button"
              onPress={handleHowItWorks}
              style={({ pressed }) => [styles.smallButton, pressed && styles.pressed]}
            >
              <Text style={styles.smallButtonText}>How it works ›</Text>
            </Pressable>
          </View>

          <View style={styles.panel}>
            <View style={styles.statRow}>
              {profileStats.map((stat) => (
                <View key={stat.id} style={styles.stat}>
                  <Text accessible={false} style={styles.statIcon}>{stat.icon}</Text>
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              ))}
            </View>

            <View style={styles.levelRow}>
              <Text accessible={false} style={styles.levelIcon}>🏆</Text>
              <View style={styles.levelText}>
                <Text style={styles.levelName}>Your Level: {currentUser.level}</Text>
                <View style={styles.progressTrack}>
                  <View
                    style={[styles.progressFill, { width: currentUser.levelProgress * 100 + '%' }]}
                  />
                </View>
                <Text style={styles.levelHint}>
                  {currentUser.pointsToNextLevel} points to Level {currentUser.nextLevel}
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
                  <Text accessible={false} style={styles.menuIconText}>{item.icon}</Text>
                </View>
                <View style={styles.menuText}>
                  <Text style={styles.menuTitle}>{item.title}</Text>
                  <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                </View>
                <Text accessible={false} style={styles.chevron}>›</Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.panel}>
            <View style={styles.panelHeader}>
              <Text accessibilityRole="header" style={styles.panelTitle}>Rewards Preview</Text>
              <Pressable accessibilityRole="button" onPress={handleViewAllRewards} style={styles.linkButton}>
                <Text style={styles.link}>View all ›</Text>
              </Pressable>
            </View>

            <View style={styles.previewRow}>
              {previewRewards.map((reward) => (
                <Pressable
                  key={reward.id}
                  accessibilityRole="button"
                  accessibilityLabel={reward.name + ', ' + reward.points + ' EcoPoints'}
                  onPress={() => handleReward(reward)}
                  style={({ pressed }) => [styles.previewCard, pressed && styles.pressed]}
                >
                  <View style={[styles.previewImage, { backgroundColor: reward.color }]}>
                    <Text accessible={false} style={styles.previewIcon}>{reward.icon}</Text>
                  </View>
                  <Text numberOfLines={1} style={styles.previewName}>{reward.name}</Text>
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