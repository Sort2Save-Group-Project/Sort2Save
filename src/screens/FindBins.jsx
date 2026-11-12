// IMPORTS

import { useState } from 'react';
import {
  Alert,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


// PLACEHOLDER DATA
// Everything below is fake data so the design works without a backend.
// Search for "API TODO" to find what the Supabase developer needs to connect.
// Put the Supabase calls in src/services/ (for example binService.js).

// Filter buttons (fixed list, no API needed). The colour is also used for the bin type dots.
const filters = [
  { id: 'all', label: 'All', color: '#008F4C' },
  { id: 'food', label: 'Food Waste', color: '#2E9E5B' },
  { id: 'recycling', label: 'Recycling', color: '#3B82F6' },
  { id: 'paper', label: 'Paper/Card', color: '#E0A33A' },
  { id: 'general', label: 'General', color: '#4B5563' },
];

// API TODO 1: get the smart bins near the user, nearest first.
// Call: ask the phone for its location (needs the expo-location package, not installed yet),
// then call a Supabase RPC that returns bins sorted by distance (PostGIS or similar).
// Fields needed: id, name, distance (metres), types (list of 'food', 'recycling', 'paper', 'general'),
// latitude, longitude. The x and y values below only place the pins on the fake map.
const bins = [
  { id: 'bin-1', name: 'Eldon Square', distance: 150, types: ['food', 'recycling', 'paper', 'general'], x: '40%', y: '16%' },
  { id: 'bin-2', name: 'Central Station', distance: 320, types: ['food', 'recycling', 'general'], x: '80%', y: '46%' },
  { id: 'bin-3', name: 'Grey Street', distance: 480, types: ['recycling', 'paper'], x: '10%', y: '58%' },
  { id: 'bin-4', name: 'Quayside', distance: 760, types: ['food', 'general'], x: '62%', y: '72%' },
];




// Find bins screen function to return JSX describing the interface


export default function FindBins({navigation}) {
  const [search, setSearch] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Show only the bins that accept the chosen waste type
  const visibleBins = bins.filter(
    (bin) => selectedFilter === 'all' || bin.types.includes(selectedFilter)
  );

  function handleBack() {
    navigation.navigate('Home');
  }

  function handleSearch() {
    // API TODO 2: turn the typed text (place, station or address) into a location,
    // then reload the bins near it. For now this only shows an alert.
    Alert.alert('Search', 'connect search for "' + search + '" next');
  }

  function handleMyLocation() {
    // API TODO 3: ask for location permission (expo-location), centre the map on the user
    // and reload the nearby bins.
    Alert.alert('My Location', 'connect the phone location next');
  }

  function handleZoom(direction) {
    // API TODO 4: zoom the real map in or out once a map package is added
    Alert.alert('Map', 'connect map zoom ' + direction + ' next');
  }

  function handleBinPress(bin) {
    // navigation TODO: open a bin details screen, for example navigation.navigate('BinDetails', { id: bin.id })
    Alert.alert(bin.name, 'connect the bin details screen next');
  }

  function handleViewAll() {
    // API TODO 1: show the full list of nearby bins
    Alert.alert('Nearby Smart Bins', 'connect the full bin list next');
  }

  return (
    <ImageBackground
      source={require('../../assets/images/welcome-background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View pointerEvents="none" style={styles.overlay} />

      <SafeAreaView style={styles.screen}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Go back"
              onPress={handleBack}
              style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
            >
              <Text accessible={false} style={styles.backIcon}>‹</Text>
            </Pressable>

            <View style={styles.headingGroup}>
              <Text accessibilityRole="header" style={styles.headline}>
                <Text style={styles.greenText}>Find </Text>Bins
              </Text>
              <Text style={styles.description}>Locate smart bins near you</Text>
            </View>
          </View>

          <View style={styles.searchRow}>
            <View style={styles.searchBox}>
              <Text accessible={false} style={styles.searchIcon}>🔍</Text>
              <TextInput
                style={styles.searchInput}
                placeholder="Search location, station or address"
                placeholderTextColor="#8A9A92"
                value={search}
                onChangeText={setSearch}
                returnKeyType="search"
                onSubmitEditing={handleSearch}
              />
            </View>

            <Pressable
              accessibilityRole="button"
              onPress={handleMyLocation}
              style={({ pressed }) => [styles.locationButton, pressed && styles.pressed]}
            >
              <Text accessible={false} style={styles.locationIcon}>◎</Text>
              <Text style={styles.locationText}>My Location</Text>
            </Pressable>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipRow}
            style={styles.chipScroll}
          >
            {filters.map((filter) => {
              const selected = selectedFilter === filter.id;
              return (
                <Pressable
                  key={filter.id}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  onPress={() => setSelectedFilter(filter.id)}
                  style={({ pressed }) => [
                    styles.chip,
                    selected && styles.chipSelected,
                    pressed && styles.pressed,
                  ]}
                >
                  {filter.id !== 'all' && (
                    <View style={[styles.dot, { backgroundColor: filter.color }]} />
                  )}
                  <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                    {filter.label}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <View style={styles.map}>
            {/* API TODO 4: replace this fake map with a real one (for example react-native-maps,
                installed with npx expo install react-native-maps) and draw a marker for each bin. */}
            <Text style={styles.mapLabel}>Map preview</Text>

            {visibleBins.map((bin) => (
              <Pressable
                key={bin.id}
                accessibilityRole="button"
                accessibilityLabel={bin.name}
                onPress={() => handleBinPress(bin)}
                style={[styles.pin, { left: bin.x, top: bin.y }]}
              >
                <Text accessible={false} style={styles.pinIcon}>🗑️</Text>
              </Pressable>
            ))}

            <View style={styles.userDot}>
              <View style={styles.userDotCore} />
            </View>

            <View style={styles.zoomColumn}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Zoom in"
                onPress={() => handleZoom('in')}
                style={styles.zoomButton}
              >
                <Text style={styles.zoomText}>+</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Zoom out"
                onPress={() => handleZoom('out')}
                style={styles.zoomButton}
              >
                <Text style={styles.zoomText}>−</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.sheet}>
            <View style={styles.sheetHeader}>
              <Text accessibilityRole="header" style={styles.sheetTitle}>Nearby Smart Bins</Text>
              <Pressable accessibilityRole="button" onPress={handleViewAll} style={styles.linkButton}>
                <Text style={styles.link}>View all ›</Text>
              </Pressable>
            </View>

            {visibleBins.length === 0 && (
              <Text style={styles.description}>No bins found for this waste type.</Text>
            )}

            {visibleBins.slice(0, 3).map((bin) => (
              <Pressable
                key={bin.id}
                accessibilityRole="button"
                onPress={() => handleBinPress(bin)}
                style={({ pressed }) => [styles.binCard, pressed && styles.pressed]}
              >
                <View style={styles.binImage}>
                  <Text accessible={false} style={styles.binImageIcon}>🗑️</Text>
                </View>

                <View style={styles.binInfo}>
                  <Text style={styles.binName}>{bin.name}</Text>
                  <Text style={styles.distance}>📍 {bin.distance} m away</Text>
                  <View style={styles.dotRow}>
                    {bin.types.map((type) => (
                      <View
                        key={type}
                        style={[
                          styles.dot,
                          { backgroundColor: filters.find((filter) => filter.id === type).color },
                        ]}
                      />
                    ))}
                  </View>
                </View>

                <Text accessible={false} style={styles.chevron}>›</Text>
              </Pressable>
            ))}
          </View>
        </View>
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
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
    // space reserved for the bottom tab bar
    paddingBottom: 90,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 28,
    lineHeight: 30,
    color: '#10264D',
  },
  headingGroup: {
    flex: 1,
  },
  headline: {
    fontSize: 26,
    lineHeight: 30,
    fontWeight: '700',
    color: '#10264D',
  },
  greenText: {
    color: '#008F4C',
  },
  description: {
    fontSize: 12,
    lineHeight: 16,
    color: '#52685F',
  },
  searchRow: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchBox: {
    flex: 1,
    minHeight: 44,
    paddingHorizontal: 12,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchIcon: {
    fontSize: 14,
  },
  searchInput: {
    flex: 1,
    minHeight: 44,
    fontSize: 13,
    color: '#18332A',
  },
  locationButton: {
    minHeight: 44,
    paddingHorizontal: 12,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationIcon: {
    fontSize: 16,
    color: '#3B82F6',
  },
  locationText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#10264D',
  },
  chipScroll: {
    flexGrow: 0,
    marginTop: 10,
  },
  chipRow: {
    gap: 8,
    paddingRight: 8,
  },
  chip: {
    minHeight: 36,
    paddingHorizontal: 12,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  chipSelected: {
    backgroundColor: '#008F4C',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#18332A',
  },
  chipTextSelected: {
    color: '#FFFFFF',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  map: {
    flex: 1,
    minHeight: 120,
    marginTop: 10,
    borderRadius: 20,
    backgroundColor: '#CFE8D6',
    overflow: 'hidden',
  },
  mapLabel: {
    position: 'absolute',
    left: 12,
    bottom: 8,
    fontSize: 11,
    color: '#52685F',
  },
  pin: {
    position: 'absolute',
    width: 34,
    height: 34,
    marginLeft: -17,
    marginTop: -17,
    borderRadius: 17,
    backgroundColor: '#008F4C',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinIcon: {
    fontSize: 16,
  },
  userDot: {
    position: 'absolute',
    left: '50%',
    top: '50%',
    width: 44,
    height: 44,
    marginLeft: -22,
    marginTop: -22,
    borderRadius: 22,
    backgroundColor: 'rgba(59, 130, 246, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userDotCore: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#3B82F6',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  zoomColumn: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    gap: 6,
  },
  zoomButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  zoomText: {
    fontSize: 20,
    lineHeight: 22,
    color: '#10264D',
  },
  sheet: {
    marginTop: 10,
    padding: 10,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sheetTitle: {
    fontSize: 14,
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
  binCard: {
    marginTop: 6,
    padding: 8,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  binImage: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#D1F1D9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  binImageIcon: {
    fontSize: 22,
  },
  binInfo: {
    flex: 1,
  },
  binName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#10264D',
  },
  distance: {
    marginTop: 1,
    fontSize: 11,
    color: '#52685F',
  },
  dotRow: {
    marginTop: 3,
    flexDirection: 'row',
    gap: 4,
  },
  chevron: {
    fontSize: 24,
    color: '#18332A',
  },
  pressed: {
    opacity: 0.7,
  },
});