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
import { homeScreenStyles as styles } from '../constants/CommonStyles';


// PLACEHOLDER DATA
// Everything below is fake data so the design works without a backend.
// Search for "API TODO" to find what the Supabase developer needs to connect.
// Put the Supabase calls in src/services/, and keep points read-only on the phone.

// Display name comes from the authenticated Supabase user.

// API TODO 2: get points, points to next level, next level and progress (0 to 1) from the server
const points = { total: 1500, toNextLevel: 800, nextLevel: 4, progress: 0.65 };

// API TODO 3: true if the user has unread rows in the notifications table
const hasUnread = true;

// API TODO 4: get the nearest smart bin and its distance in metres (needs the user's location)
const nearestBin = { name: 'Eldon Square', distance: 120 };

// API TODO 5: get the latest disposals for this user, newest first (title, place, time, points)
const activities = [
  { id: 'food', icon: '🍎', title: 'Food Waste Disposed', place: 'City Centre Station', time: 'Today 10:00 AM', points: 10 },
  { id: 'recycling', icon: '♻️', title: 'Recycling Disposed', place: 'Eldon Square', time: 'Today 3:00 PM', points: 10 },
];

const quickActions = [
  { id: "activity", icon: "📈", label: "My activity" },
  { id: "bins", icon: "📍", label: "Find Nearby\nSmart Bins" },
  { id: "rewards", icon: "🎁", label: "Redeem\nRewards" },
  { id: "card", icon: "💳", label: "My Card" },
];




// Home screen function to return JSX describing the interface


export default function HomeScreen({navigation}) {
  const { user } = useAuth();
  const displayName = user?.user_metadata?.full_name || user?.email || 'there';

  function handleNotifications() {
    // API TODO 3: open notifications and mark them as read
    Alert.alert('Notifications', 'connect notifications next');
  }

  function handleProfile() {
    navigation.navigate('Profile');
  }
    // navigation TODO: navigation.navigate('Scan', { screen: 'MyCard' }) once that screen exists
    function handleQuickAction(id) {
      if (id === "card") {
        navigation.navigate("Scan", { screen: "MyCard" });
      } else if (id === "bins") {
        navigation.navigate("Map");
      } else if (id === "rewards") {
        navigation.navigate("Rewards");
      } else {
        Alert.alert("My activity", "connect the activity screen next");
      }
    }
  function handleViewAllBins() {
    // API TODO 4: show the full list of nearby bins
    Alert.alert('Nearby Smart Bins', 'connect the map screen next');
  }

  function handleGetDirections() {
    // API TODO 4: open directions using the bin's latitude and longitude
    Alert.alert('Get Directions', 'connect directions next');
  }

  function handleExploreRewards() {
    // navigation TODO: navigation.navigate('Rewards')
    Alert.alert('Rewards', 'connect the rewards screen next');
  }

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
              <Text style={styles.pointsValue}>{points.total.toLocaleString('en-GB')}</Text>
            </View>

            <Text style={styles.progressLabel}>
              {points.toNextLevel} points to Level {points.nextLevel}
            </Text>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: points.progress * 100 + '%' }]} />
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
                <Text style={styles.description}>📍 {nearestBin.distance} m away</Text>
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
