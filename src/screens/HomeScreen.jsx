import { useAuth } from '../context/AuthContext';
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
import useLoad from '../hooks/useLoad';
import { fetchBalance } from '../services/pointsService';
import { fetchActivities } from '../services/activityService';
import { fetchBins } from '../services/binService';
import { homeScreenStyles as styles } from '../constants/CommonStyles';


// The name, points, bins and recent activity come from Supabase (see src/services).
// hasUnread and the level numbers are still placeholders: there is no table for them yet.

// Display name comes from the authenticated Supabase user.



// API TODO 3: true if the user has unread rows in the notifications table
const hasUnread = true;





// API TODO: levels are not in the database yet, so these numbers stay as placeholders
const level = { toNextLevel: 800, nextLevel: 4, progress: 0.65 };

// Loads the three latest disposals (defined here so it stays the same between renders)
const loadRecent = () => fetchActivities(3);

const quickActions = [
  { id: "activity", icon: "📈", label: "My activity" },
  { id: "bins", icon: "📍", label: "Find Nearby\nSmart Bins" },
  { id: "rewards", icon: "🎁", label: "Redeem\nRewards" },
  { id: "card", icon: "💳", label: "My Card" },
];




// Home screen function to return JSX describing the interface


// ---------------------------------------------------------------------------
// WHAT THIS SCREEN DOES
// The main dashboard after signing in. It shows a greeting, the person's EcoPoints and
// level progress, four quick buttons (My activity, Find Nearby Smart Bins, Redeem
// Rewards and My Card), the nearest smart bin, a rewards banner and the latest
// activity. The name, points, bins and activity come from Supabase.
// ---------------------------------------------------------------------------
export default function HomeScreen({navigation}) {
  const { data: balance } = useLoad(fetchBalance, 0);
  const { data: activities } = useLoad(loadRecent, []);
  const { data: bins } = useLoad(fetchBins, []);
  const nearestBin = bins[0] || { name: 'No bins found', address: '' };

  const { user } = useAuth();
  const displayName = user?.user_metadata?.full_name || user?.email || 'there';

  // Runs when the bell is tapped. Notifications are not built yet, so a placeholder
  // message appears.
  function handleNotifications() {
    // API TODO 3: open notifications and mark them as read
    Alert.alert('Notifications', 'connect notifications next');
  }

  // Runs when the round profile button is tapped. Opens the Profile tab.
  function handleProfile() {
    navigation.navigate('Profile');
  }
    // navigation TODO: navigation.navigate('Scan', { screen: 'MyCard' }) once that screen exists
    // Runs when one of the four round shortcut buttons is tapped. Sends the person to My
    // Card, the Map tab, the Rewards tab or My Activity, depending on which one was
    // pressed.
    function handleQuickAction(id) {
      if (id === "card") {
        navigation.navigate("Scan", { screen: "MyCard" });
      } else if (id === "bins") {
        navigation.navigate("Map");
      } else if (id === "rewards") {
        navigation.navigate("Rewards");
      } else {
        navigation.navigate("Profile", { screen: "MyActivity" });
      }
    }
  // Runs when 'View all' on Nearby Smart Bins is tapped. Opens the Map tab.
  function handleViewAllBins() {
    // API TODO 4: show the full list of nearby bins
    Alert.alert('Nearby Smart Bins', 'connect the map screen next');
  }

  // Runs when 'Get Directions' is tapped. Directions are not connected yet, so a
  // placeholder message appears.
  function handleGetDirections() {
    // API TODO 4: open directions using the bin's latitude and longitude
    Alert.alert('Get Directions', 'connect directions next');
  }

  // Runs when 'Explore Rewards' on the banner is tapped. Opens the Rewards tab.
  function handleExploreRewards() {
    // navigation TODO: navigation.navigate('Rewards')
    Alert.alert('Rewards', 'connect the rewards screen next');
  }

  // Runs when 'View all' on Recent Activity is tapped. It is meant to open the full
  // activity history (My Activity).
  function handleViewAllActivity() {
    // API TODO 5: show the full activity history
    Alert.alert('Recent Activity', 'connect the activity screen next');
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
            <Text accessibilityRole="header" style={styles.headline}>
              <Text style={styles.greenText}>Hello, </Text>
              {displayName}!
            </Text>

            <View style={styles.headerButtons}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Notifications"
                onPress={handleNotifications}
                style={({ pressed }) => [styles.roundButton, pressed && styles.pressed]}
              >
                <Text accessible={false} style={styles.roundButtonIcon}>🔔</Text>
                {hasUnread && <View style={styles.unreadDot} />}
              </Pressable>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Profile"
                onPress={handleProfile}
                style={({ pressed }) => [styles.roundButton, pressed && styles.pressed]}
              >
                {/* API TODO 1: show the avatar image here if the user has one */}
                <Text style={styles.avatarText}>{displayName.charAt(0)}</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.pointsCard}>
            <View style={styles.pointsRow}>
              <View style={styles.pointsIcon}>
                <Text accessible={false} style={styles.pointsIconText}>🌱</Text>
              </View>
              <Text style={styles.pointsLabel}>Your Points</Text>
              <Text style={styles.pointsValue}>{balance.toLocaleString('en-GB')}</Text>
            </View>

            <Text style={styles.progressLabel}>
              {level.toNextLevel} points to Level {level.nextLevel}
            </Text>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: level.progress * 100 + '%' }]} />
            </View>
          </View>

          <View style={styles.panel}>
            <View style={styles.quickRow}>
              {quickActions.map((action) => (
                <Pressable
                  key={action.id}
                  accessibilityRole="button"
                  onPress={() => handleQuickAction(action.id)}
                  style={({ pressed }) => [styles.feature, pressed && styles.pressed]}
                >
                  <View style={styles.iconCircle}>
                    <Text accessible={false} style={styles.featureIcon}>{action.icon}</Text>
                  </View>
                  <Text style={styles.featureLabel}>{action.label}</Text>
                </Pressable>
              ))}
            </View>
          </View>

          <View style={styles.panel}>
            <View style={styles.panelHeader}>
              <Text accessibilityRole="header" style={styles.panelTitle}>Nearby Smart Bins</Text>
              <Pressable accessibilityRole="button" onPress={handleViewAllBins} style={styles.linkButton}>
                <Text style={styles.link}>View all ›</Text>
              </Pressable>
            </View>

            <View style={styles.binRow}>
              {/* API TODO 4: replace with a real map preview (needs a map package) */}
              <View style={styles.mapPlaceholder}>
                <Text accessible={false} style={styles.featureIcon}>🗺️</Text>
              </View>

              <View style={styles.binInfo}>
                <Text style={styles.binName}>{nearestBin.name}</Text>
                <Text style={styles.description}>📍 {nearestBin.address || 'Smart bin'}</Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={handleGetDirections}
                  style={({ pressed }) => [styles.smallButton, pressed && styles.pressed]}
                >
                  <Text style={styles.smallButtonText}>Get Directions</Text>
                </Pressable>
              </View>
            </View>
          </View>

          <View style={styles.banner}>
            <View style={styles.bannerText}>
              <Text style={styles.bannerTitle}>
                Turn Waste into{'\n'}
                <Text style={styles.greenText}>Real Rewards.</Text>
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={handleExploreRewards}
                style={({ pressed }) => [styles.smallButton, styles.bannerButton, pressed && styles.pressed]}
              >
                <Text style={styles.smallButtonText}>Explore Rewards ›</Text>
              </Pressable>
            </View>
            <Text accessible={false} style={styles.bannerEmoji}>☕🍟</Text>
          </View>

          <View style={styles.panel}>
            <View style={styles.panelHeader}>
              <Text accessibilityRole="header" style={styles.panelTitle}>Recent Activity</Text>
              <Pressable accessibilityRole="button" onPress={handleViewAllActivity} style={styles.linkButton}>
                <Text style={styles.link}>View all ›</Text>
              </Pressable>
            </View>

            {activities.map((item) => (
              <View key={item.id} style={styles.activityRow}>
                <View style={styles.activityIcon}>
                  <Text accessible={false}>{item.icon}</Text>
                </View>
                <View style={styles.activityText}>
                  <Text style={styles.activityTitle}>{item.title}</Text>
                  <Text style={styles.description}>{item.place} · {item.time}</Text>
                </View>
                <View style={styles.activityPoints}>
                  <Text style={styles.activityValue}>+{item.points}</Text>
                  <Text style={styles.featureLabel}>EcoPoints</Text>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}
