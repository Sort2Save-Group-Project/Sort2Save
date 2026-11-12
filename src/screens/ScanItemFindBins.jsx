// IMPORTS

import { useState } from 'react';
import {
  Alert,
  ImageBackground,
  Pressable,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { scanItemFindBinsStyles as styles } from '../constants/CommonStyles';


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
