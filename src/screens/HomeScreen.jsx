// IMPORTS

import {
  Alert,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


// PLACEHOLDER DATA
// Everything below is fake data so the design works without a backend.
// Search for "API TODO" to find what the Supabase developer needs to connect.
// Put the Supabase calls in src/services/, and keep points read-only on the phone.

// API TODO 1: get the signed-in user's name (and avatar) from the profiles table
const user = { name: 'Laxc' };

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
  { id: 'activity', icon: '📈', label: 'My activity' },
  { id: 'bins', icon: '📍', label: 'Find Nearby\nSmart Bins' },
  { id: 'rewards', icon: '🎁', label: 'Redeem\nRewards' },
  { id: 'learn', icon: '♻️', label: 'Learn & Recycle' },
];




// Home screen function to return JSX describing the interface


export default function HomeScreen({navigation}) {

  function handleNotifications() {
    // API TODO 3: open notifications and mark them as read
    Alert.alert('Notifications', 'connect notifications next');
  }

  function handleProfile() {
    // navigation TODO: navigation.navigate('Profile') once that screen exists
    Alert.alert('Profile', 'connect the profile screen next');
  }

  function handleQuickAction(id) {
    // navigation TODO: activity, bins (Map), rewards (Rewards) and learn each need their own screen
    Alert.alert('Quick action', 'connect ' + id + ' next');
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
              {user.name}!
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
                <Text style={styles.avatarText}>{user.name.charAt(0)}</Text>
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

//STYLING BELOW

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#E4F1E7',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
  },
  screen: {
    flex: 1,
  },
  content: {
    // flexGrow + space-between spreads the cards over the whole screen, so nothing needs scrolling
    flexGrow: 1,
    justifyContent: 'space-between',
    gap: 8,
    paddingHorizontal: 16,
    paddingTop: 8,
    // space reserved for the bottom tab bar
    paddingBottom: 90,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  headline: {
    flex: 1,
    fontSize: 26,
    lineHeight: 30,
    fontWeight: '700',
    color: '#10264D',
  },
  greenText: {
    color: '#008F4C',
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  roundButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  roundButtonIcon: {
    fontSize: 18,
  },
  unreadDot: {
    position: 'absolute',
    top: 9,
    right: 10,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#F2994A',
  },
  avatarText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#006B39',
  },
  pointsCard: {
    padding: 12,
    borderRadius: 20,
    backgroundColor: '#0E3B2B',
  },
  pointsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  pointsIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pointsIconText: {
    fontSize: 18,
  },
  pointsLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  pointsValue: {
    fontSize: 26,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  progressLabel: {
    marginBottom: 4,
    fontSize: 11,
    color: '#D1F1D9',
  },
  progressTrack: {
    height: 7,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  progressFill: {
    height: 7,
    borderRadius: 4,
    backgroundColor: '#2ECC71',
  },
  panel: {
    padding: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.88)',
  },
  quickRow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  feature: {
    flexGrow: 1,
    flexBasis: '25%',
    alignItems: 'center',
    paddingHorizontal: 3,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#D1F1D9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  featureIcon: {
    fontSize: 20,
  },
  featureLabel: {
    fontSize: 10,
    lineHeight: 12,
    textAlign: 'center',
    color: '#18332A',
  },
  panelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  panelTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#10264D',
  },
  linkButton: {
    minHeight: 32,
    paddingHorizontal: 4,
    justifyContent: 'center',
  },
  link: {
    fontSize: 12,
    fontWeight: '700',
    color: '#006B39',
  },
  binRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  mapPlaceholder: {
    width: 120,
    height: 76,
    borderRadius: 14,
    backgroundColor: '#CFE8D6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  binInfo: {
    flex: 1,
  },
  binName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#10264D',
  },
  description: {
    marginTop: 1,
    marginBottom: 4,
    fontSize: 11,
    lineHeight: 14,
    color: '#52685F',
  },
  smallButton: {
    minHeight: 36,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: '#008F4C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  banner: {
    padding: 12,
    borderRadius: 20,
    backgroundColor: '#DDF1C9',
    flexDirection: 'row',
    alignItems: 'center',
  },
  bannerText: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '700',
    color: '#10264D',
  },
  bannerButton: {
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  bannerEmoji: {
    marginLeft: 8,
    fontSize: 34,
  },
  activityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  activityIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#D1F1D9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  activityText: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#10264D',
  },
  activityPoints: {
    alignItems: 'flex-end',
  },
  activityValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#008F4C',
  },
  pressed: {
    opacity: 0.7,
  },
});