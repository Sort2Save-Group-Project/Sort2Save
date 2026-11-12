// IMPORTS

import { useState } from 'react';
import {
  Alert,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


// PLACEHOLDER DATA
// This is fake data so the design works without a backend.
// API TODO 1: get the nearest smart bin that accepts this waste type (for example recycling).
// Call: ask the phone for its location (needs expo-location, not installed yet), then call a
// Supabase RPC that returns the closest matching bin. Fields needed: id, name, distance (metres),
// types it accepts, latitude and longitude.
// Put the calls in src/services/ (for example binService.js).
const nearestBin = {
  id: 'bin-1',
  name: 'Eldon Square, Newcastle',
  distance: 128,
  icon: '♻️',
};




// Scan item find bins screen function to return JSX describing the interface


export default function ScanItemFindBins({navigation}) {
  const [search, setSearch] = useState('');

  function handleBack() {
    navigation.goBack();
  }

  function handleSearch() {
    // API TODO 2: turn the typed place into a location and reload the nearest bin
    Alert.alert('Search', 'connect search for "' + search + '" next');
  }

  function handleMyLocation() {
    // API TODO 3: ask for location permission (expo-location) and centre the map on the user
    Alert.alert('My Location', 'connect the phone location next');
  }

  function handleBinDetails() {
    // navigation TODO: open a bin details screen
    Alert.alert(nearestBin.name, 'connect the bin details screen next');
  }

  function handleGetDirections() {
    // API TODO 4: open directions to the bin (latitude and longitude) in the phone's maps app.
    // In the finished app the NFC screen should open when the user is at the bin.
    navigation.navigate('NfcVerification');
  }

  return (
    <View style={styles.screen}>
      <ImageBackground
        source={require('../../assets/images/welcome-background.png')}
        style={styles.top}
        resizeMode="cover"
      >
        <View pointerEvents="none" style={styles.overlay} />

        <SafeAreaView edges={['top']} style={styles.topContent}>
          <View style={styles.header}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Go back"
              onPress={handleBack}
              style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
            >
              <Text accessible={false} style={styles.backIcon}>‹</Text>
            </Pressable>
            <Text accessibilityRole="header" style={styles.headline}>Find a Smart Bin</Text>
            <View style={styles.headerSpace} />
          </View>

          <View style={styles.searchRow}>
            <View style={styles.searchBox}>
              <TextInput
                style={styles.searchInput}
                placeholder="Search location..."
                placeholderTextColor="#8A9A92"
                value={search}
                onChangeText={setSearch}
                returnKeyType="search"
                onSubmitEditing={handleSearch}
              />
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="My location"
              onPress={handleMyLocation}
              style={({ pressed }) => [styles.roundButton, pressed && styles.pressed]}
            >
              <Text accessible={false} style={styles.roundIcon}>◎</Text>
            </Pressable>
          </View>
        </SafeAreaView>
      </ImageBackground>

      <View style={styles.map}>
        {/* API TODO 5: replace this fake map with a real one (for example react-native-maps,
            installed with npx expo install react-native-maps) and draw the bin marker. */}
        <Text style={styles.mapLabel}>Map preview</Text>

        <View style={styles.pin}>
          <Text accessible={false} style={styles.pinIcon}>🗑️</Text>
        </View>

        <View style={styles.userDot}>
          <View style={styles.userDotCore} />
        </View>
      </View>

      <View style={styles.sheet}>
        <Pressable
          accessibilityRole="button"
          onPress={handleBinDetails}
          style={({ pressed }) => [styles.binCard, pressed && styles.pressed]}
        >
          <View style={styles.binImage}>
            <Text accessible={false} style={styles.binImageIcon}>🗑️</Text>
          </View>

          <View style={styles.binInfo}>
            <Text style={styles.binName}>{nearestBin.name}</Text>
            <Text style={styles.distance}>{nearestBin.distance} m away</Text>
            <View style={styles.typeDot}>
              <Text accessible={false} style={styles.typeIcon}>{nearestBin.icon}</Text>
            </View>
          </View>

          <View style={styles.chevronCircle}>
            <Text accessible={false} style={styles.chevron}>›</Text>
          </View>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          onPress={handleGetDirections}
          style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
        >
          <Text style={styles.primaryButtonText}>Get Directions</Text>
        </Pressable>
      </View>
    </View>
  );
}

//STYLING BELOW

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#E4F1E7',
  },
  top: {
    backgroundColor: '#E4F1E7',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
  },
  topContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  headline: {
    fontSize: 18,
    fontWeight: '700',
    color: '#10264D',
  },
  headerSpace: {
    width: 40,
  },
  searchRow: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchBox: {
    flex: 1,
    minHeight: 44,
    paddingHorizontal: 16,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    justifyContent: 'center',
  },
  searchInput: {
    minHeight: 44,
    fontSize: 13,
    color: '#18332A',
  },
  roundButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  roundIcon: {
    fontSize: 20,
    color: '#3B82F6',
  },
  map: {
    flex: 1,
    minHeight: 120,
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
    left: '40%',
    top: '14%',
    width: 38,
    height: 38,
    marginLeft: -19,
    marginTop: -19,
    borderRadius: 19,
    backgroundColor: '#008F4C',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinIcon: {
    fontSize: 18,
  },
  userDot: {
    position: 'absolute',
    left: '50%',
    top: '50%',
    width: 64,
    height: 64,
    marginLeft: -32,
    marginTop: -32,
    borderRadius: 32,
    backgroundColor: 'rgba(59, 130, 246, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userDotCore: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#3B82F6',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  sheet: {
    paddingHorizontal: 16,
    paddingTop: 12,
    // space reserved for the bottom tab bar
    paddingBottom: 100,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: '#F4F0F0',
  },
  binCard: {
    padding: 8,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  binImage: {
    width: 64,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#D1F1D9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  binImageIcon: {
    fontSize: 28,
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
  typeDot: {
    marginTop: 4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#D6E6FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  typeIcon: {
    fontSize: 11,
  },
  chevronCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F4F7F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chevron: {
    fontSize: 18,
    lineHeight: 20,
    color: '#18332A',
  },
  primaryButton: {
    marginTop: 12,
    minHeight: 52,
    paddingHorizontal: 18,
    borderRadius: 26,
    backgroundColor: '#008F4C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  pressed: {
    opacity: 0.7,
  },
});