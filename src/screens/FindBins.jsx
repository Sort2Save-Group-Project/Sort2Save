// IMPORTS

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  AppState,
  Linking,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import useLoad from '../hooks/useLoad';
import { fetchBins } from '../services/binService';
import { Ionicons } from '@expo/vector-icons';
import { useIsFocused } from '@react-navigation/native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';
import Svg, { Defs, G, LinearGradient, Path, Rect, Stop } from 'react-native-svg';


// The bins come from Supabase (see src/services/binService.js).

// Filter buttons (fixed list, no API needed). The colour is also used for the bin type dots.
const filters = [
  { id: 'all', label: 'All', color: '#008F4C' },
  { id: 'food', label: 'Food Waste', color: '#2E9E5B' },
  { id: 'recycling', label: 'Recycling', color: '#3B82F6' },
  { id: 'paper', label: 'Paper/Card', color: '#E0A33A' },
  { id: 'general', label: 'General', color: '#4B5563' },
  { id: 'liquid', label: 'Liquid Waste', color: '#087E8B' },
];

// Location is read on the device; existing Supabase bin records are read unchanged.
const worldRegion = { latitude: 0, longitude: 0, latitudeDelta: 120, longitudeDelta: 120 };

function coordinatesOf(bin) {
  if (bin?.latitude == null || bin?.longitude == null || bin.latitude === '' || bin.longitude === '') return null;
  const latitude = Number(bin.latitude);
  const longitude = Number(bin.longitude);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude) || Math.abs(latitude) > 90 || Math.abs(longitude) > 180) return null;
  return { latitude, longitude };
}

function distanceMetres(from, to) {
  if (!from || !to) return null;
  const radians = Math.PI / 180;
  const dLat = (to.latitude - from.latitude) * radians;
  const dLon = (to.longitude - from.longitude) * radians;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(from.latitude * radians) * Math.cos(to.latitude * radians) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371000 * Math.asin(Math.sqrt(Math.min(1, Math.max(0, h))));
}

function formatDistance(metres) {
  if (metres == null) return null;
  if (metres < 1000) return Math.round(metres) + ' m away';
  return (metres / 1000).toFixed(1) + ' km away';
}

export default function FindBins({navigation}) {
  const [search, setSearch] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const { data: bins, loading, error } = useLoad(fetchBins, []);

  const focused = useIsFocused();
  const [appState, setAppState] = useState(AppState.currentState);
  const [permission, setPermission] = useState(false);
  const [location, setLocation] = useState(null);
  const [locationStatus, setLocationStatus] = useState('Tap My Location to enable GPS.');
  const [mapReady, setMapReady] = useState(false);
  const [watchRevision, setWatchRevision] = useState(0);
  const mapRef = useRef(null);
  const regionRef = useRef(worldRegion);
  const shouldCenter = useRef(true);
  const initialFit = useRef(false);
  const requestInProgress = useRef(false);
  const active = focused && appState === 'active';

  useEffect(() => {
    const listener = AppState.addEventListener('change', setAppState);
    return () => listener.remove();
  }, []);

  // Recheck permission each time the screen enters the foreground.
  useEffect(() => {
    if (!active) return;
    let cancelled = false;
    Location.getForegroundPermissionsAsync().then((result) => {
      if (cancelled) return;
      setPermission(result.granted);
      if (!result.granted) {
        setLocation(null);
        setLocationStatus('Tap My Location to enable GPS.');
      }
    }).catch(() => {
      if (!cancelled) setLocationStatus('Unable to check location permission.');
    });
    return () => { cancelled = true; };
  }, [active]);

  // Foreground-only position subscription. Stops on tab change, blur or app background.
  useEffect(() => {
    if (!active || !permission) {
      setLocation(null);
      return;
    }
    let cancelled = false;
    let subscription;
    let newest = 0;
    setLocationStatus('Finding your location…');
    const acceptLocation = (fix) => {
      if (cancelled || fix.timestamp < newest) return;
      const coords = coordinatesOf(fix.coords);
      if (!coords) return;
      newest = fix.timestamp;
      setLocation(coords);
      setLocationStatus('GPS active · distances are approximate');
    };
    Location.watchPositionAsync(
      { accuracy: Location.Accuracy.Balanced, distanceInterval: 10, timeInterval: 4000 },
      acceptLocation,
      () => { if (!cancelled) setLocationStatus('GPS unavailable. Tap My Location to retry.'); }
    ).then((watch) => {
      if (cancelled) watch.remove();
      else subscription = watch;
    }).catch(() => {
      if (!cancelled) setLocationStatus('GPS unavailable. Tap My Location to retry.');
    });
    // A one-time fresh fix can populate the map before the first movement update.
    Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }).then(acceptLocation).catch(() => {});
    return () => {
      cancelled = true;
      subscription?.remove();
    };
  }, [active, permission, watchRevision]);

  // Same database records and category filter; distance and ordering are local only.
  const visibleBins = useMemo(() => bins
    .filter((bin) => selectedFilter === 'all' || bin.types.includes(selectedFilter))
    .map((bin) => {
      const coordinate = coordinatesOf(bin);
      return { bin, coordinate, metres: distanceMetres(location, coordinate) };
    })
    .sort((a, b) => (a.metres ?? Infinity) - (b.metres ?? Infinity)), [bins, selectedFilter, location]);

  const mappedBins = visibleBins.filter((entry) => entry.coordinate);

  useEffect(() => {
    if (!active || !mapReady || !location || !shouldCenter.current) return;
    shouldCenter.current = false;
    initialFit.current = true;
    const region = { ...location, latitudeDelta: 0.015, longitudeDelta: 0.015 };
    regionRef.current = region;
    mapRef.current?.animateToRegion(region, 500);
  }, [active, location, mapReady]);

  // If GPS has not been granted, show available bin coordinates, not an invented location.
  useEffect(() => {
    if (!mapReady || initialFit.current || location || !mappedBins.length) return;
    initialFit.current = true;
    const coordinates = mappedBins.map((entry) => entry.coordinate);
    if (coordinates.length === 1) {
      const region = { ...coordinates[0], latitudeDelta: 0.015, longitudeDelta: 0.015 };
      regionRef.current = region;
      mapRef.current?.animateToRegion(region, 500);
    } else {
      mapRef.current?.fitToCoordinates(coordinates, { edgePadding: { top: 35, bottom: 35, left: 45, right: 45 }, animated: true });
    }
  }, [mapReady, mappedBins, location]);

  // Runs when the back arrow is tapped. Goes back to Home.
  function handleBack() {
    navigation.navigate('Home');
  }

  // Runs when the search box is submitted. Searching by place is not connected yet.
  function handleSearch() {
    // API TODO 2: turn the typed text (place, station or address) into a location,
    // then reload the bins near it. For now this only shows an alert.
    Alert.alert('Search', 'connect search for "' + search + '" next');
  }

  // Only asks for while-in-use permission. No GPS data is sent to Supabase.
  async function handleMyLocation() {
    if (requestInProgress.current) return;
    requestInProgress.current = true;
    try {
      const result = await Location.requestForegroundPermissionsAsync();
      setPermission(result.granted);
      if (!result.granted) {
        setLocation(null);
        setLocationStatus('Location permission is off.');
        if (!result.canAskAgain) {
          Alert.alert('Location permission', 'Allow location access in Settings to see nearby bin distances.', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Open Settings', onPress: () => Linking.openSettings() },
          ]);
        }
        return;
      }
      shouldCenter.current = true;
      if (location && mapReady) {
        const region = { ...location, latitudeDelta: 0.015, longitudeDelta: 0.015 };
        regionRef.current = region;
        mapRef.current?.animateToRegion(region, 500);
        shouldCenter.current = false;
      }
      setLocationStatus('Finding your location…');
      // Restart the foreground watch on a manual retry, even if already permitted.
      setWatchRevision((revision) => revision + 1);
    } catch {
      setLocationStatus('GPS unavailable. Check Location Services and try again.');
    } finally {
      requestInProgress.current = false;
    }
  }

  function handleZoom(direction) {
    const region = regionRef.current;
    const factor = direction === 'in' ? 0.5 : 2;
    const next = {
      ...region,
      latitudeDelta: Math.max(0.001, Math.min(120, region.latitudeDelta * factor)),
      longitudeDelta: Math.max(0.001, Math.min(120, region.longitudeDelta * factor)),
    };
    regionRef.current = next;
    mapRef.current?.animateToRegion(next, 300);
  }

  // Runs when a bin pin or a bin card is tapped. A bin details screen is not built yet.
  function handleBinPress(bin) {
    // navigation TODO: open a bin details screen, for example navigation.navigate('BinDetails', { id: bin.id })
    Alert.alert(bin.name, 'connect the bin details screen next');
  }

  // Runs when 'View all' is tapped. A full list of bins is not built yet.
  function handleViewAll() {
    // API TODO 1: show the full list of nearby bins
    Alert.alert('Nearby Smart Bins', 'connect the full bin list next');
  }

  const { width } = useWindowDimensions();
  const chipWidth = Math.max(63, Math.floor((width - 88) / 4));

  return (
    <View style={styles.background}>
      <View pointerEvents="none" style={styles.backdrop}>
        <Svg width="100%" height="100%">
          <Defs>
            <LinearGradient id="findBinsSky" x1="0%" y1="0%" x2="0%" y2="100%">
              <Stop offset="0%" stopColor="#C5E6FA" />
              <Stop offset="21%" stopColor="#E5F3FA" />
              <Stop offset="35%" stopColor="#ABC6AF" />
              <Stop offset="100%" stopColor="#A7C0A6" />
            </LinearGradient>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#findBinsSky)" />
        </Svg>
      </View>
      <View pointerEvents="none" style={styles.leaves}>
        <Svg width="100%" height="100%" viewBox="0 0 190 100" preserveAspectRatio="xMinYMin">
          <G opacity="0.72">
            <Path d="M0 0Q50 6 92 3M6 0Q32 35 61 66M28 0Q48 20 124 20" stroke="#9BB856" strokeWidth="2.5" fill="none"/>
            {[[10,8,-20],[30,5,30],[50,13,-10],[71,6,30],[96,17,50],[116,10,-20],[24,22,45],[41,35,10],[58,49,-30],[13,43,20],[73,23,50]].map(([x,y,r],i)=>
              <Path key={i} d="M0 0Q-15 -15 -8 -30Q10 -18 0 0Z" fill={i%2 ? '#C4D66C' : '#8EB74E'} transform={'translate('+x+' '+y+') rotate('+r+')'} />)}
          </G>
        </Svg>
      </View>
      <SafeAreaView style={styles.screen} edges={['top']}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={handleBack} style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
              <Ionicons name="chevron-back" size={20} color="#737D7E" />
            </Pressable>
            <View style={styles.headingGroup}>
              <Text accessibilityRole="header" style={styles.headline}>Find Bins</Text>
              <Text style={styles.subtitle}>Locate smart bins near you</Text>
            </View>
          </View>

          <View style={styles.searchRow}>
            <View style={styles.searchBox}>
              <Ionicons name="search-outline" size={21} color="#989FA0" />
              <TextInput style={styles.searchInput} placeholder="Search location, station or address" placeholderTextColor="#9A9FA0" value={search} onChangeText={setSearch} returnKeyType="search" onSubmitEditing={handleSearch}/>
            </View>
            <Pressable accessibilityRole="button" onPress={handleMyLocation} style={({ pressed }) => [styles.locationButton, pressed && styles.pressed]}>
              <Ionicons name="locate-outline" size={17} color="#7A8280" />
              <Text style={styles.locationText}>My Location</Text>
            </Pressable>
          </View>

          <View style={styles.chipFrame}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow} style={styles.chipScroll}>
              {filters.map((filter) => {
                const selected = selectedFilter === filter.id;
                const appearance = categoryAppearance[filter.id] || categoryAppearance.general;
                return (
                  <Pressable key={filter.id} accessibilityRole="button" accessibilityState={{ selected }} onPress={() => setSelectedFilter(filter.id)} style={({ pressed }) => [styles.chip, { minWidth: filter.id === 'all' ? 49 : chipWidth, backgroundColor: appearance.background }, selected && styles.chipSelected, pressed && styles.pressed]}>
                    {filter.id !== 'all' && <CategoryIcon type={filter.id} size={17} />}
                    <Text style={[styles.chipText, selected && styles.chipTextSelected]}>{filter.label}</Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>

          <View style={styles.map}>
            <MapView
              ref={mapRef}
              style={styles.mapArtwork}
              initialRegion={worldRegion}
              showsUserLocation={active && permission}
              showsMyLocationButton={false}
              onMapReady={() => setMapReady(true)}
              onRegionChangeComplete={(region) => { regionRef.current = region; }}
              scrollEnabled
              zoomEnabled
              rotateEnabled={false}
              pitchEnabled={false}
            >
              {mappedBins.map(({ bin, coordinate }) => (
                <Marker key={bin.id} coordinate={coordinate} title={bin.name} description={bin.address || undefined} pinColor="#008F4C" onPress={() => handleBinPress(bin)} />
              ))}
            </MapView>
            <View style={styles.zoomColumn}>
              <Pressable accessibilityRole="button" accessibilityLabel="My Location" onPress={handleMyLocation} style={styles.zoomButton}><Ionicons name="locate-outline" size={18} color="#737D7E"/></Pressable>
              <Pressable accessibilityRole="button" accessibilityLabel="Zoom in" onPress={() => handleZoom('in')} style={styles.zoomButton}><Ionicons name="add" size={19} color="#737D7E"/></Pressable>
              <Pressable accessibilityRole="button" accessibilityLabel="Zoom out" onPress={() => handleZoom('out')} style={styles.zoomButton}><Ionicons name="remove" size={19} color="#737D7E"/></Pressable>
            </View>
          </View>

          <View style={styles.locationStatus}>
            <Text style={styles.statusText}>{locationStatus}</Text>
            {!loading && !error && visibleBins.length > 0 && !mappedBins.length && (
              <Text style={styles.statusText}>These bins do not have map coordinates yet.</Text>
            )}
          </View>
          <View style={styles.sheet}>
            <View style={styles.sheetHandle} />
            <View style={styles.sheetHeader}>
              <Text accessibilityRole="header" style={styles.sheetTitle}>Nearby Smart Bins</Text>
              <Pressable accessibilityRole="button" onPress={handleViewAll} style={styles.linkButton}>
                <Text style={styles.link}>View all</Text><Ionicons name="chevron-forward" size={16} color="#008F4C"/>
              </Pressable>
            </View>
            {loading && <Text style={styles.description}>Loading bins…</Text>}
            {!loading && error !== '' && <Text style={styles.description}>{error}</Text>}
            {!loading && error === '' && visibleBins.length === 0 && <Text style={styles.description}>No bins found for this waste type.</Text>}
            {visibleBins.slice(0, 3).map(({ bin, coordinate, metres }) => (
              <Pressable key={bin.id} accessibilityRole="button" onPress={() => handleBinPress(bin)} style={({ pressed }) => [styles.binCard, pressed && styles.pressed]}>
                <View style={styles.binImage} accessible={false}>
                  <Image source={require('../../assets/images/welcome-background.png')} style={styles.binPhoto} resizeMode="cover" />
                </View>
                <View style={styles.binInfo}>
                  <Text style={styles.binName} numberOfLines={2}>{bin.name}</Text>
                  <View style={styles.addressRow}><Ionicons name="location-outline" size={12} color="#757B79"/><Text numberOfLines={2} style={styles.distance}>{formatDistance(metres) || (coordinate ? (bin.address || 'Location available · enable GPS') : 'Location not available')}</Text></View>
                  {metres != null && !!bin.address && <Text numberOfLines={1} style={styles.distance}>{bin.address}</Text>}
                  <View style={styles.dotRow}>{bin.types.map((type) => <CategoryIcon key={type} type={type} size={17}/>)}</View>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#101815"/>
              </Pressable>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const categoryAppearance = {
  all: { color: '#008F4C', background: '#E9F5EB', icon: 'apps' },
  food: { color: '#219B49', background: '#DEF6E6', icon: 'nutrition' },
  recycling: { color: '#299BFF', background: '#CAE9FC', icon: 'sync' },
  paper: { color: '#F0AF48', background: '#FFF0C6', icon: 'document-text' },
  general: { color: '#606260', background: '#EDEEEE', icon: 'trash' },
  liquid: { color: '#087E8B', background: '#D7F0F2', icon: 'water' },
};

function CategoryIcon({ type, size }) {
  const appearance = categoryAppearance[type] || categoryAppearance.general;
  return <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: appearance.color, alignItems: 'center', justifyContent: 'center' }}><Ionicons name={appearance.icon} size={size * 0.65} color="#FFFFFF" /></View>;
}

const styles = StyleSheet.create({
  background: { flex: 1, backgroundColor: '#A7C0A6' },
  backdrop: { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 },
  leaves: { position: 'absolute', top: 0, left: 0, width: '55%', height: 120, overflow: 'hidden' },
  screen: { flex: 1 },
  content: { paddingTop: 14, paddingBottom: 112 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 11, paddingHorizontal: 10 },
  backButton: { width: 31, height: 31, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.96)', alignItems: 'center', justifyContent: 'center', shadowColor: '#596762', shadowOffset: { width: 0, height: 2 }, shadowRadius: 4, shadowOpacity: 0.12 },
  headingGroup: { flex: 1 },
  headline: { fontSize: 29, lineHeight: 33, color: '#10264D', fontWeight: '800', letterSpacing: -0.6 },
  subtitle: { fontSize: 12, color: '#52605D', fontWeight: '600', lineHeight: 15 },
  searchRow: { marginTop: 12, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 17, gap: 11 },
  searchBox: { flex: 1, minWidth: 0, height: 35, paddingHorizontal: 10, borderRadius: 19, backgroundColor: '#FFFFFF', flexDirection: 'row', alignItems: 'center', gap: 5 },
  searchInput: { flex: 1, minWidth: 0, height: 35, fontSize: 10.5, color: '#18332A', paddingVertical: 0 },
  locationButton: { height: 35, borderRadius: 19, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 10, flexDirection: 'row', gap: 4 },
  locationText: { fontSize: 10.5, color: '#727B78', fontWeight: '600' },
  chipFrame: { marginTop: 19, paddingVertical: 2, marginHorizontal: 9, borderRadius: 22, backgroundColor: '#FFFFFF', overflow: 'hidden', marginBottom: 7 },
  chipScroll: { flexGrow: 0 },
  chipRow: { gap: 5, paddingHorizontal: 2, alignItems: 'center' },
  chip: { height: 29, paddingHorizontal: 6, borderRadius: 17, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 4 },
  chipSelected: { backgroundColor: '#007442' },
  chipText: { fontSize: 8.5, fontWeight: '700', color: '#15211C' },
  chipTextSelected: { color: '#FFFFFF', fontSize: 10 },
  map: { height: 246, position: 'relative', overflow: 'hidden', borderTopLeftRadius: 11, borderTopRightRadius: 11, backgroundColor: '#D2E5BD' },
  mapArtwork: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' },
  zoomColumn: { position: 'absolute', right: 9, bottom: 37, gap: 4 },
  zoomButton: { width: 27, height: 27, borderRadius: 14, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', elevation: 2 },
  locationStatus: { paddingHorizontal: 13, paddingVertical: 7, backgroundColor: '#EAF4EB' },
  statusText: { color: '#426451', fontSize: 10.5, fontWeight: '500' },
  sheet: { marginTop: -4, marginHorizontal: 6, paddingHorizontal: 6, paddingBottom: 7, borderRadius: 15, borderTopLeftRadius: 13, borderTopRightRadius: 13, backgroundColor: '#E9EAE9' },
  sheetHandle: { alignSelf: 'center', width: 31, height: 2.5, marginTop: 6, backgroundColor: '#A0A4A3', borderRadius: 2 },
  sheetHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 5, paddingBottom: 6 },
  sheetTitle: { fontSize: 12, fontWeight: '700', color: '#191D1B' },
  linkButton: { minHeight: 24, flexDirection: 'row', alignItems: 'center', gap: 5 },
  link: { fontSize: 11, color: '#008F4C', fontWeight: '700' },
  description: { fontSize: 12, color: '#52685F', padding: 6 },
  binCard: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 86, marginBottom: 8, padding: 5, paddingRight: 8, borderRadius: 12, backgroundColor: '#FFFFFF' },
  binImage: { width: 84, height: 76, borderRadius: 7, overflow: 'hidden', backgroundColor: '#D1F1D9', position: 'relative' },
  binPhoto: { position: 'absolute', width: 148, height: 302, left: -66, top: -43 },
  binInfo: { flex: 1, minWidth: 0 },
  binName: { fontSize: 11.5, color: '#151A17', fontWeight: '700' },
  addressRow: { flexDirection: 'row', alignItems: 'center', gap: 2, marginTop: 2 },
  distance: { flexShrink: 1, fontSize: 10.5, color: '#717875', lineHeight: 13 },
  dotRow: { marginTop: 5, flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  pressed: { opacity: 0.72 },
});
