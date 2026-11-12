// IMPORTS

import { useState } from 'react';
import {
  Alert,
  ImageBackground,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { findBinsStyles as styles } from '../constants/CommonStyles';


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
