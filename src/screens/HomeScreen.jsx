import { useAuth } from '../context/AuthContext';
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
import useLoad from '../hooks/useLoad';
import { fetchBalance } from '../services/pointsService';
import { fetchActivities } from '../services/activityService';
import { fetchBins } from '../services/binService';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Circle, G, Path, Rect, Defs, LinearGradient, Stop } from 'react-native-svg';


// The name, points, bins and recent activity come from Supabase (see src/services).
// hasUnread and the level numbers are still placeholders: there is no table for them yet.


// API TODO 3: true if the user has unread rows in the notifications table
const hasUnread = true;


// API TODO: levels are not in the database yet, so these numbers stay as placeholders
const level = { toNextLevel: 800, nextLevel: 4, progress: 0.65 };

// Loads the three latest disposals (defined here so it stays the same between renders)
const loadRecent = () => fetchActivities(3);

const quickActions = [
  { id: "activity", icon: "stats-chart", label: "My\nactivity" },
  { id: "bins", icon: "location", label: "Find Nearby\nSmart Bins" },
  { id: "rewards", icon: "gift", label: "Redeem\nRewards" },
  { id: "card", icon: "card", label: "My Card" },
];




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
    navigation.navigate('Profile', { screen: 'ProfileScreen', initial: false, pop: true });
  }
  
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
        navigation.navigate("Profile", { screen: "MyActivity", initial: false });
      }
    }
  // Runs when 'View all' on Nearby Smart Bins is tapped. Opens the Map tab.
  function handleViewAllBins() {
    navigation.navigate("Map");
  }

  // Runs when 'Get Directions' is tapped. Directions are not connected yet, so a
  // placeholder message appears.
  function handleGetDirections() {
    // API TODO 4: open directions using the bin's latitude and longitude
    Alert.alert('Get Directions', 'connect directions next');
  }

  // Runs when 'Explore Rewards' on the banner is tapped. Opens the Rewards tab.
  function handleExploreRewards() {
    navigation.navigate("Rewards");
  }

  // Runs when 'View all' on Recent Activity is tapped. It is meant to open the full
  // activity history (My Activity).
   function handleViewAllActivity() {
     navigation.navigate("Profile", { screen: "MyActivity", initial: false });
   }

  return (
    <ImageBackground source={require('../../assets/images/welcome-background.png')} style={styles.background} resizeMode="cover">
      <View pointerEvents="none" style={styles.overlay}>
        <Svg width="100%" height="100%">
          <Defs>
            <LinearGradient id="homeBackgroundWash" x1="0%" y1="0%" x2="0%" y2="100%">
              <Stop offset="0%" stopColor="#DDF5E8" stopOpacity="0.82" />
              <Stop offset="22%" stopColor="#A3E2C4" stopOpacity="0.57" />
              <Stop offset="43%" stopColor="#008F4C" stopOpacity="0.48" />
              <Stop offset="70%" stopColor="#8ED5AC" stopOpacity="0.63" />
              <Stop offset="100%" stopColor="#B9E9C4" stopOpacity="0.76" />
            </LinearGradient>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#homeBackgroundWash)" />
        </Svg>
      </View>
      <SafeAreaView style={styles.screen} edges={['top']}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Text accessibilityRole="header" style={styles.headline} numberOfLines={2}>
              <Text style={styles.greenText}>Hello, </Text>{displayName}!
            </Text>
            <View style={styles.headerButtons}>
              <Pressable accessibilityRole="button" accessibilityLabel="Notifications" onPress={handleNotifications} style={({ pressed }) => [styles.roundButton, pressed && styles.pressed]}>
                <Ionicons name="notifications" size={22} color="#E9AB25" />
                {hasUnread && <View style={styles.unreadDot} />}
              </Pressable>
              <Pressable accessibilityRole="button" accessibilityLabel="Profile" onPress={handleProfile} style={({ pressed }) => [styles.roundButton, styles.avatar, pressed && styles.pressed]}>
                <Text style={styles.avatarText}>{displayName.charAt(0).toUpperCase()}</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.pointsCard}>
            <View style={styles.pointsIcon}><Ionicons name="leaf" size={27} color="#369438" /></View>
            <View style={styles.pointsBody}>
              <View style={styles.pointsRow}>
                <Text style={styles.pointsLabel}>Your Points</Text>
                <Text style={styles.pointsValue}>{balance.toLocaleString('en-GB')}</Text>
              </View>
              <View style={styles.progressRow}>
                <View style={styles.progressBody}>
                  <Text style={styles.progressLabel}>{level.toNextLevel} points to Level {level.nextLevel}</Text>
                  <View style={styles.progressTrack}><View style={[styles.progressFill, { width: level.progress * 100 + '%' }]} /></View>
                </View>
                <View style={styles.giftCircle}><Ionicons name="gift" color="#80AD31" size={18} /></View>
              </View>
            </View>
          </View>

          <View style={[styles.panel, styles.quickPanel]}>
            <View style={styles.quickRow}>
              {quickActions.map((action) => (
                <Pressable key={action.id} accessibilityRole="button" accessibilityLabel={action.label.replace('\n', ' ')} onPress={() => handleQuickAction(action.id)} style={({ pressed }) => [styles.feature, pressed && styles.pressed]}>
                  <View style={styles.iconCircle}><Ionicons name={action.icon} size={30} color="#00A960" /></View>
                  <Text style={styles.featureLabel}>{action.label}</Text>
                </Pressable>
              ))}
            </View>
          </View>

          <View style={[styles.panel, styles.binPanel]}>
            <View style={styles.panelHeader}>
              <Text accessibilityRole="header" style={styles.panelTitle}>Nearby Smart Bins</Text>
              <Pressable accessibilityRole="button" onPress={handleViewAllBins} style={styles.linkButton}>
                <Text style={styles.link}>View all  ›</Text>
              </Pressable>
            </View>
            <View style={styles.binRow}>
              <View style={styles.mapPlaceholder} accessibilityLabel="Illustrative map preview">
                <MapPreview />
                <View style={styles.mapCaption}><Text style={styles.mapCaptionText}>Map preview</Text></View>
              </View>
              <View style={styles.binInfo}>
                <Text style={styles.binName} numberOfLines={2}>{nearestBin.name}</Text>
                <View style={styles.locationRow}>
                  <Ionicons name="location-outline" size={12} color="#6B7A73" />
                  <Text style={styles.description} numberOfLines={2}>{nearestBin.address || 'Smart bin'}</Text>
                </View>
                <Pressable accessibilityRole="button" onPress={handleGetDirections} style={({ pressed }) => [styles.smallButton, pressed && styles.pressed]}>
                  <Text style={styles.smallButtonText}>Get Directions</Text>
                </Pressable>
              </View>
            </View>
          </View>

          <View style={styles.banner}>
            <RewardArtwork />
            <View style={styles.bannerText}>
              <Text style={styles.bannerTitle}>Turn Waste into{'\n'}<Text style={styles.greenText}>Real Rewards.</Text></Text>
              <Pressable accessibilityRole="button" onPress={handleExploreRewards} style={({ pressed }) => [styles.bannerButton, pressed && styles.pressed]}>
                <Text style={styles.bannerButtonText}>Explore Rewards</Text>
                <Ionicons name="chevron-forward" size={14} color="#008F4C" />
              </Pressable>
            </View>
          </View>

          <View style={[styles.panel, styles.activityPanel]}>
            <View style={styles.panelHeader}>
              <Text accessibilityRole="header" style={styles.panelTitle}>Recent Activity</Text>
              <Pressable accessibilityRole="button" onPress={handleViewAllActivity} style={styles.linkButton}>
                <Text style={styles.link}>View all  ›</Text>
              </Pressable>
            </View>
            {activities.length === 0 && <Text style={styles.emptyText}>Your recent disposals will appear here.</Text>}
            {activities.map((item, index) => {
              const appearance = activityAppearance[item.type] || activityAppearance.general;
              return (
                <View key={item.id} style={[styles.activityRow, index > 0 && styles.activityDivider]}>
                  <View style={[styles.activityIcon, { backgroundColor: appearance.color }]}>
                    <Ionicons name={appearance.icon} size={17} color="#FFFFFF" />
                  </View>
                  <View style={styles.activityText}>
                    <Text style={styles.activityTitle}>{item.title}</Text>
                    <Text style={styles.activityDescription}>{item.place} · {item.time}</Text>
                  </View>
                  <View style={styles.activityPoints}>
                    <Text style={styles.activityValue}>+{item.points}</Text>
                    <Text style={styles.activityUnit}>EcoPoints</Text>
                  </View>
                </View>
              );
            })}
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}

const activityAppearance = {
  food: { icon: 'leaf', color: '#45B54C' },
  recycling: { icon: 'sync', color: '#05A4C7' },
  paper: { icon: 'document-text', color: '#DDA62E' },
  general: { icon: 'trash', color: '#6B7280' },
  liquid: { icon: 'water', color: '#269EB2' },
};

// Decorative local artwork only: this is not a live map or a geolocation claim.
function MapPreview() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 190 95" preserveAspectRatio="xMidYMid slice">
      <Rect width="190" height="95" fill="#E5E6D9" />
      <Path d="M0 3 L48 0 L70 34 L42 53 L0 42Z M128 0 L190 0 L190 30 L157 39Z M120 59 L161 43 L190 60 L190 95 L137 95Z" fill="#B9D694" />
      <Path d="M15 0 Q33 35 60 27 T103 32 Q112 44 95 58 T102 95" stroke="#A6D9EE" strokeWidth="15" fill="none" />
      <G fill="#D1C8BA">
        {[[7,52,15,12],[25,62,13,14],[47,65,16,11],[65,5,14,11],[82,6,17,9],[105,7,12,15],[113,36,13,10],[132,45,16,9],[154,54,15,12],[8,80,25,9],[63,80,16,10],[113,73,15,16],[166,77,18,11]].map(([x,y,w,h], i) => <Rect key={i} x={x} y={y} width={w} height={h} rx="2" />)}
      </G>
      <G fill="none" stroke="#FFFFFF" strokeWidth="5">
        <Path d="M0 43 L65 55 L103 18 L190 47" />
        <Path d="M29 0 L45 95 M143 0 L133 95 M0 75 L190 70" />
        <Path d="M74 0 L78 26 L115 95 M0 16 L190 19" strokeWidth="3"/>
      </G>
      <Path d="M0 46 L65 58 L104 22 L190 50" stroke="#F5D889" strokeWidth="2.5" fill="none" />
      {[[36,33],[65,66],[146,27],[163,69],[111,53]].map(([x,y], i) => (
        <G key={i} transform={ 'translate(' + x + ' ' + y + ')' }>
          <Path d="M0 8 C-2 4 -7 0 -7 -4 A7 7 0 1 1 7 -4 C7 0 2 4 0 8Z" fill="#008F4C" stroke="#FFFFFF" strokeWidth="1.2" />
          <Rect x="-2.5" y="-7" width="5" height="6" rx="1" fill="#FFFFFF" />
          <Path d="M-3.5 -8H3.5" stroke="#FFFFFF" strokeWidth="1" />
        </G>
      ))}
    </Svg>
  );
}

// Original café illustration used instead of unavailable reference banner assets.
function RewardArtwork() {
  return (
    <View pointerEvents="none" style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 }}>
      <Svg width="100%" height="100%" viewBox="0 0 340 105" preserveAspectRatio="xMidYMid slice">
        <Defs><LinearGradient id="sky" x1="0" y1="0" x2="1" y2="1"><Stop offset="0" stopColor="#E9F4E2"/><Stop offset="1" stopColor="#C3DCC0"/></LinearGradient></Defs>
        <Rect width="340" height="105" fill="url(#sky)" />
        <G opacity=".55">
          <Rect x="173" y="12" width="34" height="65" fill="#B1C4BD" /><Rect x="210" y="1" width="35" height="75" fill="#D7DBCD" /><Rect x="250" y="20" width="28" height="60" fill="#A2B7AE" /><Rect x="282" y="6" width="40" height="75" fill="#C3C7B5" />
          {[184,195,218,230,259,290,305].map((x,i) => <Path key={i} d={'M'+x+' 23v40'} stroke="#EEF4E7" strokeWidth="4" strokeDasharray="6 5" />)}
          <Circle cx="320" cy="26" r="20" fill="#83AE72" /><Circle cx="163" cy="56" r="17" fill="#8DB77D"/>
        </G>
        <Path d="M154 91 Q250 75 340 85V105H154Z" fill="#C49B70" /><Path d="M154 95Q244 81 340 90" stroke="#E7C9A9" strokeWidth="3" fill="none"/>
        <G>
          <Path d="M222 35H253L260 88H214Z" fill="#D2A26D"/><Path d="M228 38V28Q237 17 247 28V38" fill="none" stroke="#9E734A" strokeWidth="3"/>
          <Path d="M227 60H250V77H227Z" fill="#E3C69E"/><Path d="M229 63H248" stroke="#8A6346" strokeWidth="2"/>
          <G transform="translate(180 38)"><Path d="M0 9H33L28 53H5Z" fill="#B95747"/><Path d="M-3 7H36V14H-3Z" fill="#F8F8EE"/><Path d="M4 0H28L33 7H0Z" fill="#E7E7DF"/><Path d="M3 24H30L28 38H5Z" fill="#DBB78D"/></G>
          <G transform="translate(264 43)"><Path d="M0 22H32L27 49H5Z" fill="#CE493B"/>{[4,10,16,22,28].map((x,i)=><Rect key={i} x={x} y={i%2?2:0} width="4" height="25" rx="1" fill="#F4CC54" />)}<Path d="M0 22Q16 30 32 22L27 49H5Z" fill="#D94C3D"/></G>
          <G transform="translate(303 30)"><Path d="M0 10H28L24 62H4Z" fill="#F7F2E5"/><Path d="M-2 7H30V14H-2Z" fill="#51645A"/><Circle cx="14" cy="36" r="9" fill="#008F4C"/><Path d="M10 37l3 3 6-7" stroke="#FFFFFF" strokeWidth="2" fill="none"/></G>
        </G>
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, backgroundColor: '#D6F0DC' },
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  screen: { flex: 1 },
  content: { paddingHorizontal: 12, paddingTop: 12, paddingBottom: 118, gap: 9 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 3, gap: 8, minHeight: 45, marginBottom: 26 },
  headline: { flex: 1, fontSize: 29, lineHeight: 34, fontWeight: '800', color: '#10264D', letterSpacing: -0.75 },
  greenText: { color: '#008F4C' },
  headerButtons: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  roundButton: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF', shadowColor: '#123A26', shadowOpacity: 0.16, shadowRadius: 5, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  avatar: { width: 37, height: 37, borderRadius: 19, backgroundColor: '#FFFFFF' },
  avatarText: { fontSize: 17, fontWeight: '700', color: '#006B39' },
  unreadDot: { position: 'absolute', right: 5, top: 5, width: 9, height: 9, borderRadius: 5, borderWidth: 1.5, borderColor: '#FFFFFF', backgroundColor: '#FF5C4E' },
  pointsCard: { backgroundColor: 'rgba(0, 52, 32, 0.92)', borderRadius: 16, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 13, paddingVertical: 12, gap: 10, marginBottom: 46 },
  pointsIcon: { width: 41, height: 41, borderRadius: 21, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center' },
  pointsBody: { flex: 1, minWidth: 0 },
  pointsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  pointsLabel: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  pointsValue: { color: '#FFFFFF', fontSize: 25, fontWeight: '800', fontVariant: ['tabular-nums'] },
  progressRow: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  progressBody: { flex: 1 },
  progressLabel: { color: '#FFFFFF', fontSize: 10, fontWeight: '600', marginBottom: 3 },
  progressTrack: { height: 9, borderRadius: 6, backgroundColor: '#FFFFFF', padding: 1 },
  progressFill: { height: '100%', borderRadius: 6, backgroundColor: '#008F4C' },
  giftCircle: { width: 27, height: 27, borderRadius: 14, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center' },
  panel: { backgroundColor: 'rgba(255,255,255,0.95)', borderRadius: 23, padding: 10 },
  quickPanel: { paddingVertical: 17, paddingHorizontal: 8 },
  quickRow: { flexDirection: 'row', justifyContent: 'space-around' },
  feature: { flex: 1, alignItems: 'center', paddingHorizontal: 1 },
  iconCircle: { width: 61, height: 61, maxWidth: '95%', borderRadius: 32, alignItems: 'center', justifyContent: 'center', backgroundColor: '#CEF0D8', marginBottom: 6 },
  featureLabel: { fontSize: 11, lineHeight: 13, fontWeight: '500', color: '#10201A', textAlign: 'center' },
  binPanel: { paddingHorizontal: 12, paddingTop: 7, paddingBottom: 12 },
  panelHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 6, marginBottom: 3 },
  panelTitle: { flexShrink: 1, color: '#10264D', fontSize: 16, fontWeight: '700' },
  linkButton: { paddingLeft: 6, minHeight: 28, justifyContent: 'center' },
  link: { color: '#008F4C', fontSize: 11, fontWeight: '700' },
  binRow: { flexDirection: 'row', gap: 9, alignItems: 'center' },
  mapPlaceholder: { width: '50%', height: 83, borderRadius: 12, overflow: 'hidden', backgroundColor: '#D1E7CB' },
  mapCaption: { position: 'absolute', bottom: 3, left: 3, paddingHorizontal: 4, paddingVertical: 1, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.94)' },
  mapCaptionText: { fontSize: 8, color: '#273F32' },
  binInfo: { flex: 1, alignItems: 'stretch', minWidth: 0 },
  binName: { color: '#10264D', fontSize: 13, fontWeight: '700', textAlign: 'center' },
  locationRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 2, marginTop: 2, marginBottom: 8 },
  description: { flexShrink: 1, fontSize: 10, lineHeight: 12, color: '#637169', textAlign: 'center' },
  smallButton: { minHeight: 34, borderRadius: 20, backgroundColor: '#008F4C', paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  smallButtonText: { fontSize: 12, fontWeight: '700', color: '#FFFFFF', textAlign: 'center' },
  banner: { position: 'relative', overflow: 'hidden', height: 112, borderRadius: 16, justifyContent: 'center', backgroundColor: '#D9EBD1', paddingHorizontal: 15, paddingVertical: 12 },
  bannerText: { alignItems: 'flex-start', maxWidth: '58%' },
  bannerTitle: { color: '#10264D', fontSize: 16, lineHeight: 20, fontWeight: '800' },
  bannerButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 5, alignSelf: 'flex-start', paddingHorizontal: 10, minHeight: 30, marginTop: 9, borderRadius: 16, backgroundColor: '#FFFFFF' },
  bannerButtonText: { fontSize: 10, fontWeight: '700', color: '#008F4C' },
  activityPanel: { borderRadius: 14 },
  emptyText: { fontSize: 11, color: '#637169', paddingBottom: 6 },
  activityRow: { flexDirection: 'row', alignItems: 'center', gap: 7, paddingVertical: 5 },
  activityDivider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '#DCE3DF' },
  activityIcon: { width: 25, height: 25, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  activityText: { flex: 1, minWidth: 0 },
  activityTitle: { fontSize: 12, fontWeight: '700', color: '#10201A' },
  activityDescription: { color: '#69756E', fontSize: 9, lineHeight: 12 },
  activityPoints: { alignItems: 'flex-end' },
  activityValue: { color: '#008F4C', fontSize: 15, fontWeight: '800' },
  activityUnit: { color: '#008F4C', fontSize: 8, fontWeight: '600' },
  pressed: { opacity: 0.72 },
});
