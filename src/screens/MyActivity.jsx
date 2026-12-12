// IMPORTS

import { useCallback, useState } from 'react';
import {
  Alert,
  ImageBackground,
  Modal,
  StyleSheet,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import useLoad from '../hooks/useLoad';
import { fetchBalance } from '../services/pointsService';
import { fetchActivities, fetchImpact } from '../services/activityService';
import Svg, { Defs, LinearGradient, Stop, Rect, G, Path } from 'react-native-svg';


// The disposals, impact numbers and points come from Supabase (see src/services/activityService.js
// and pointsService.js). The loading, error and empty messages are shown while they load.

// Filter chips and the look of each waste type (fixed list, no API needed)
const types = [
  { id: 'all', label: 'All', color: '#008F4C' },
  { id: 'food', label: 'Food Waste', color: '#2E9E5B', icon: 'nutrition', iconBackground: '#D1F1D9', title: 'Food Waste Disposed' },
  { id: 'recycling', label: 'Recycling', color: '#3B82F6', icon: 'sync', iconBackground: '#D6E6FA', title: 'Recycling Disposed' },
  { id: 'paper', label: 'Paper/Card', color: '#E0A33A', icon: 'document-text', iconBackground: '#F3E2C0', title: 'Paper/Card Disposed' },
  { id: 'general', label: 'General', color: '#4B5563', icon: 'trash', iconBackground: '#D5D9DE', title: 'General Waste Disposed' },
  { id: 'liquid', label: 'Liquid Waste', color: '#087E8B', icon: 'water', iconBackground: '#D7F1F3', title: 'Liquid Waste Disposed' },
];

// The options of the "This Month" button. Tapping it moves to the next one.
const periods = ['This Month', 'This Week', 'All Time'];

// Loads the user's disposals (this function stays the same between renders)
const loadActivities = () => fetchActivities(50);



// ---------------------------------------------------------------------------
// WHAT THIS SCREEN DOES
// The My Activity screen. It shows the person's total EcoPoints, filter buttons by
// waste type, 'Your Impact' numbers for a chosen period and the list of their
// disposals. The data comes from Supabase.
// ---------------------------------------------------------------------------
export default function MyActivity({navigation}) {
  const [selectedType, setSelectedType] = useState('all');
  const [periodIndex, setPeriodIndex] = useState(0);
  const [selectedActivity, setSelectedActivity] = useState(null);


  const { data: totalPoints } = useLoad(fetchBalance, 0);
  const { data: activities, loading, error } = useLoad(loadActivities, []);
  const loadImpact = useCallback(() => fetchImpact(periods[periodIndex]), [periodIndex]);
  const { data: impactData } = useLoad(loadImpact, { disposals: 0, pointsEarned: 0 });

  // There is no weight column in the database yet, so food saved and trees show a dash
  const impact = [
    { id: 'disposals', icon: 'sync', value: String(impactData.disposals), label: 'Disposals' },
    { id: 'points', icon: 'gift', value: String(impactData.pointsEarned), label: 'EcoPoints Earned' },
    { id: 'food', icon: 'cloud', value: '—', label: 'CO₂ Saved' },
    { id: 'trees', icon: 'leaf-outline', value: '—', label: 'Trees Equivalent' },
  ];

  // Show only the disposals of the chosen waste type
  const visibleActivities = activities.filter(
    (item) => selectedType === 'all' || item.type === selectedType
  );

  // Runs when the back arrow is tapped. Goes back, or to Home if there is nothing to go
  // back to.
  function handleBack() {
    // If this screen was opened from Home it is the first screen of the Profile tab,
    // so there is nothing to go back to. In that case go to Home.
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Home');
    }
  }

  // Runs when the points pill is tapped. A points history screen is not built yet.
  function handleTotalPoints() {
    // API TODO: open the points history screen
    Alert.alert('EcoPoints', 'connect the points history screen next');
  }

  // Runs when the 'This Month' button is tapped. Switches between This Month, This Week
  // and All Time, and the impact numbers reload.
  function handlePeriod() {
    // the impact numbers reload by themselves when the period changes
    setPeriodIndex((current) => (current + 1) % periods.length);
  }

  // Runs when 'View all' is tapped. A full activity history is not built yet.
  function handleViewAll() {
    // API TODO 2: show the full activity history (with paging for long lists)
    Alert.alert('Recent Activity', 'connect the full activity history next');
  }

  // Present the existing disposal data locally; no extra queries or writes.
  function handleActivity(item) {
    setSelectedActivity(item);
  }

  return (
    <View style={styles.background}>
      <ImageBackground source={require('../../assets/images/welcome-background.png')} resizeMode="cover" style={styles.wallpaper}/>
      <View pointerEvents="none" style={styles.sky}>
        <Svg width="100%" height="100%">
          <Defs><LinearGradient id="activitySky" x1="0%" y1="0%" x2="0%" y2="100%"><Stop offset="0%" stopColor="#C4E7FC"/><Stop offset="25%" stopColor="#E5F4FA"/><Stop offset="100%" stopColor="#A9C4AD" stopOpacity=".85"/></LinearGradient></Defs>
          <Rect width="100%" height="100%" fill="url(#activitySky)"/>
        </Svg>
      </View>
      <View pointerEvents="none" style={styles.leaves}>
        <Svg width="100%" height="100%" viewBox="0 0 190 120" preserveAspectRatio="xMinYMin">
          <G opacity=".65"><Path d="M0 0Q52 7 98 12M7 0Q35 43 80 80M29 0Q65 26 155 18" stroke="#97B55C" strokeWidth="2.5" fill="none"/>
            {[[10,8,-20],[30,5,30],[50,13,-10],[71,6,30],[96,17,50],[116,10,-20],[24,22,45],[41,35,10],[58,49,-30],[13,43,20],[73,23,50],[58,80,35]].map(([x,y,r],i)=><Path key={i} d="M0 0Q-15 -15 -8 -30Q10 -18 0 0Z" fill={i%2?'#C4D66C':'#8EB74E'} transform={'translate('+x+' '+y+') rotate('+r+')'}/>)}
          </G>
        </Svg>
      </View>
      <SafeAreaView style={styles.screen} edges={['top']}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <View style={styles.titleRow}>
              <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={handleBack} style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
                <Ionicons name="chevron-back" size={20} color="#7B8580"/>
              </Pressable>
              <Text accessibilityRole="header" style={styles.headline}><Text style={styles.greenText}>My </Text>Activity</Text>
            </View>
            <View style={styles.headerBottom}>
              <Text style={styles.subtitle}>Track your waste disposals, EcoPoints and impact.</Text>
              <Pressable accessibilityRole="button" accessibilityLabel={'Total EcoPoints ' + totalPoints} onPress={handleTotalPoints} style={({ pressed }) => [styles.pointsPill, pressed && styles.pressed]}>
                <Ionicons name="leaf" size={29} color="#43A047"/>
                <View style={styles.pointsText}>
                  <Text style={styles.pointsLabel}>Total EcoPoints</Text>
                  <Text style={styles.pointsValue}>{totalPoints.toLocaleString('en-GB')}</Text>
                </View>
                <Ionicons name="chevron-forward" size={17} color="#14231B"/>
              </Pressable>
            </View>
          </View>
          <View style={styles.mainPanel}>
            <View style={styles.chipFrame}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow} style={styles.chipScroll}>
                {types.map((type) => {
                  const selected = selectedType === type.id;
                  return (
                    <Pressable key={type.id} accessibilityRole="button" accessibilityState={{ selected }} onPress={() => setSelectedType(type.id)} style={({ pressed }) => [styles.chip, { backgroundColor: type.iconBackground || '#E4F1E7' }, selected && styles.chipSelected, pressed && styles.pressed]}>
                      {type.id !== 'all' && <View style={[styles.categoryIcon, { backgroundColor: type.color }]}><Ionicons name={type.icon} size={12} color="#FFFFFF"/></View>}
                      <Text style={[styles.chipText, selected && styles.chipTextSelected]}>{type.label}</Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>
            <View style={styles.impactPanel}>
              <View style={styles.panelHeader}>
                <Text accessibilityRole="header" style={styles.panelTitle}>Your Impact</Text>
                <Pressable accessibilityRole="button" accessibilityLabel={'Period: ' + periods[periodIndex]} onPress={handlePeriod} style={styles.linkButton}>
                  <Text style={styles.link}>{periods[periodIndex]}</Text><Ionicons name="chevron-down" size={15} color="#008F4C"/>
                </Pressable>
              </View>
              <View style={styles.impactRow}>
                {impact.map((stat,index) => (
                  <View key={stat.id} style={[styles.impactItem, index > 0 && styles.impactDivider]}>
                    <View style={styles.impactIconCircle}>
                      <Ionicons name={stat.icon} size={27} color={['#3DAD2D','#7DCE28','#26A8F3','#D767F6'][index]}/>
                      {stat.id === 'food' && <Text style={styles.co2Icon}>CO₂</Text>}
                    </View>
                    <Text style={styles.impactValue}>{stat.value}</Text>
                    <Text style={styles.impactLabel}>{stat.label}</Text>
                  </View>
                ))}
              </View>
            </View>
            <View style={styles.activityPanel}>
              <View style={styles.panelHeader}>
                <Text accessibilityRole="header" style={styles.panelTitle}>Recent Activity</Text>
                <Pressable accessibilityRole="button" onPress={handleViewAll} style={styles.linkButton}><Text style={styles.link}>View all</Text><Ionicons name="chevron-forward" size={14} color="#008F4C"/></Pressable>
              </View>
              {loading && <Text style={styles.emptyText}>Loading your activity…</Text>}
              {!loading && error !== '' && <Text style={styles.emptyText}>{error}</Text>}
              {!loading && error === '' && visibleActivities.length === 0 && <Text style={styles.emptyText}>No activity for this waste type yet.</Text>}
              {visibleActivities.map((item) => {
                const type = types.find((entry) => entry.id === item.type) || types.find((entry) => entry.id === 'general');
                return (
                  <Pressable key={item.id} accessibilityRole="button" accessibilityLabel={item.title + ", " + item.place + ", " + item.time + ", " + item.points + " EcoPoints"} onPress={() => handleActivity(item)} style={({ pressed }) => [styles.activityRow, pressed && styles.pressed]}>
                    <View style={[styles.activityIconCircle, { backgroundColor: type.color }]}><Ionicons accessible={false} name={type.icon} size={27} color="#FFFFFF"/></View>
                    <View style={styles.activityText}>
                      <Text style={styles.activityTitle}>{type.title}</Text>
                      <View style={styles.addressRow}><Ionicons name="location-outline" size={11} color="#75817A"/><Text style={styles.activityMeta} numberOfLines={1}>{item.place}</Text></View>
                      <Text style={styles.activityMeta}>{item.time}</Text>
                    </View>
                    <View style={styles.activityPoints}><Text style={styles.activityValue}>+{item.points}</Text><Text style={styles.activityUnit}>EcoPoints</Text></View>
                    <Ionicons name="chevron-forward" size={18} color="#15231B"/>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
      <Modal transparent animationType="fade" visible={!!selectedActivity} onRequestClose={() => setSelectedActivity(null)}>
        <View style={detailStyles.backdrop}>
          <Pressable accessibilityRole="button" accessibilityLabel="Close activity details" style={detailStyles.dismissArea} onPress={() => setSelectedActivity(null)} />
          {selectedActivity && (
            <View accessibilityViewIsModal style={detailStyles.card}>
              <Pressable accessibilityRole="button" accessibilityLabel="Close" onPress={() => setSelectedActivity(null)} style={detailStyles.close}>
                <Ionicons name="close" size={22} color="#52685F" />
              </Pressable>
              <View style={detailStyles.icon}><Text style={detailStyles.emoji}>{selectedActivity.icon}</Text></View>
              <Text accessibilityRole="header" style={detailStyles.heading}>Activity Details</Text>
              <Text style={detailStyles.title}>{selectedActivity.title}</Text>
              <View style={detailStyles.details}>
                <View style={detailStyles.row}><Ionicons name="location-outline" size={19} color="#008F4C"/><View style={detailStyles.detailText}><Text style={detailStyles.label}>Smart bin</Text><Text style={detailStyles.value}>{selectedActivity.place}</Text></View></View>
                <View style={detailStyles.row}><Ionicons name="time-outline" size={19} color="#008F4C"/><View style={detailStyles.detailText}><Text style={detailStyles.label}>Date and time</Text><Text style={detailStyles.value}>{selectedActivity.time}</Text></View></View>
                <View style={detailStyles.row}><Ionicons name="leaf-outline" size={19} color="#008F4C"/><View style={detailStyles.detailText}><Text style={detailStyles.label}>EcoPoints earned</Text><Text style={detailStyles.points}>+{selectedActivity.points}</Text></View></View>
              </View>
              <Pressable accessibilityRole="button" onPress={() => setSelectedActivity(null)} style={detailStyles.done}><Text style={detailStyles.doneText}>Done</Text></Pressable>
            </View>
          )}
        </View>
      </Modal>
    </View>
  );
}


const detailStyles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,25,15,0.48)', justifyContent: 'center', padding: 24 },
  dismissArea: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 24, padding: 22, alignItems: 'center', overflow: 'hidden' },
  close: { position: 'absolute', top: 12, right: 12, width: 34, height: 34, borderRadius: 17, backgroundColor: '#F1F5F2', alignItems: 'center', justifyContent: 'center' },
  icon: { height: 52, width: 52, borderRadius: 26, backgroundColor: '#D9F3E3', alignItems: 'center', justifyContent: 'center', marginBottom: 9 },
  emoji: { fontSize: 26 },
  heading: { fontSize: 22, fontWeight: '800', color: '#10264D' },
  title: { fontSize: 14, color: '#008F4C', fontWeight: '600', marginTop: 4, textAlign: 'center' },
  details: { alignSelf: 'stretch', marginTop: 14, paddingHorizontal: 12, backgroundColor: '#F3F8F4', borderRadius: 13 },
  row: { minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#E0E9E2' },
  detailText: { flex: 1 },
  label: { fontSize: 11, color: '#52685F' },
  value: { color: '#10264D', fontSize: 14, fontWeight: '600', marginTop: 2 },
  points: { color: '#008F4C', fontSize: 18, fontWeight: '800', marginTop: 2 },
  done: { alignSelf: 'stretch', backgroundColor: '#008F4C', borderRadius: 16, height: 44, justifyContent: 'center', alignItems: 'center', marginTop: 18 },
  doneText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
});

const styles = StyleSheet.create({
  background: { flex: 1, backgroundColor: '#A9C4AD' },
  wallpaper: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.27 },
  sky: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  leaves: { position: 'absolute', top: 0, left: 0, height: 158, width: '60%' },
  screen: { flex: 1 },
  content: { paddingTop: 12, paddingBottom: 110 },
  header: { paddingHorizontal: 12, marginBottom: 14 },
  titleRow: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  backButton: { width: 29, height: 29, borderRadius: 15, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', shadowColor: '#395B4A', shadowOpacity: 0.13, shadowOffset: { width: 0, height: 1 }, shadowRadius: 3 },
  headline: { fontSize: 29, fontWeight: '800', color: '#10264D', letterSpacing: -.5 },
  greenText: { color: '#008F4C' },
  headerBottom: { paddingLeft: 39, flexDirection: 'row', alignItems: 'center', gap: 7 },
  subtitle: { color: '#53625C', fontSize: 11, lineHeight: 14, fontWeight: '500', flex: 1 },
  pointsPill: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#FFFFFF', paddingVertical: 9, paddingHorizontal: 10, borderRadius: 17 },
  pointsText: { alignItems: 'center' },
  pointsLabel: { fontSize: 10.5, color: '#14231B', fontWeight: '700' },
  pointsValue: { fontSize: 22, lineHeight: 24, color: '#007641', fontWeight: '800', fontVariant: ['tabular-nums'] },
  mainPanel: { paddingHorizontal: 10, paddingTop: 13, paddingBottom: 12, borderTopLeftRadius: 23, borderTopRightRadius: 23, backgroundColor: 'rgba(104,148,117,0.30)', gap: 8 },
  chipFrame: { borderRadius: 17, overflow: 'hidden', backgroundColor: '#FFFFFF', padding: 2 },
  chipScroll: { flexGrow: 0 },
  chipRow: { alignItems: 'center', gap: 4 },
  chip: { minHeight: 26, minWidth: 43, paddingHorizontal: 7, borderRadius: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4 },
  chipSelected: { backgroundColor: '#007747' },
  categoryIcon: { width: 16, height: 16, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  chipText: { color: '#15231B', fontSize: 8.6, fontWeight: '700' },
  chipTextSelected: { color: '#FFFFFF' },
  impactPanel: { borderRadius: 7, backgroundColor: '#FFFFFF', paddingHorizontal: 9, paddingVertical: 6 },
  panelHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 5, paddingHorizontal: 4 },
  panelTitle: { fontSize: 12.5, fontWeight: '700', color: '#606B65' },
  linkButton: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 23 },
  link: { color: '#008F4C', fontSize: 11, fontWeight: '700' },
  impactRow: { flexDirection: 'row', paddingTop: 1, paddingBottom: 1 },
  impactItem: { flex: 1, minWidth: 0, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 1 },
  impactDivider: { borderLeftWidth: StyleSheet.hairlineWidth, borderLeftColor: '#E1E5E2' },
  impactIconCircle: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#E1F8E8', alignItems: 'center', justifyContent: 'center', shadowColor: '#426B4E', shadowOpacity: 0.20, shadowOffset: { width: 0, height: 4 }, shadowRadius: 5, elevation: 3 },
  co2Icon: { position: 'absolute', fontSize: 9, color: '#FFFFFF', fontWeight: '800', top: 20 },
  impactValue: { marginTop: 4, fontSize: 13, lineHeight: 15, fontWeight: '800', color: '#5C655F' },
  impactLabel: { color: '#7C8580', fontSize: 8.2, lineHeight: 10, textAlign: 'center' },
  activityPanel: { borderRadius: 13, backgroundColor: '#E9EBEA', paddingHorizontal: 7, paddingTop: 5, paddingBottom: 8 },
  activityRow: { flexDirection: 'row', alignItems: 'center', minHeight: 66, paddingHorizontal: 7, paddingVertical: 8, backgroundColor: '#FFFFFF', borderRadius: 12, marginTop: 6, gap: 10 },
  activityIconCircle: { width: 43, height: 43, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  activityText: { flex: 1, minWidth: 0 },
  activityTitle: { color: '#142219', fontSize: 11.5, fontWeight: '700', marginBottom: 1 },
  addressRow: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  activityMeta: { color: '#79827D', fontSize: 10.2, lineHeight: 13, flexShrink: 1 },
  activityPoints: { alignItems: 'flex-end', gap: 1 },
  activityValue: { color: '#008F4C', fontSize: 15, lineHeight: 17, fontWeight: '700' },
  activityUnit: { color: '#008F4C', fontSize: 8, fontWeight: '600' },
  emptyText: { color: '#52685F', fontSize: 12, textAlign: 'center', paddingVertical: 15 },
  pressed: { opacity: 0.74 },
});
