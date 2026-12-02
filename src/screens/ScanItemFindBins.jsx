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
import useLoad from '../hooks/useLoad';
import { fetchBins } from '../services/binService';
import { scanItemFindBinsStyles as styles } from '../constants/CommonStyles';


// The bins come from Supabase (src/services/binService.js). Until the phone's location is used
// (expo-location, not installed yet) the first bin in the list is shown as the nearest one.




// Scan item find bins screen function to return JSX describing the interface


// ---------------------------------------------------------------------------
// WHAT THIS SCREEN DOES
// Find a Smart Bin. Shows the nearest bin for the scanned item, with a search box, a
// map picture and a 'Get Directions' button. For now the first bin in the list is shown
// as the nearest one.
// ---------------------------------------------------------------------------
export default function ScanItemFindBins({navigation}) {
  const [search, setSearch] = useState('');
  const { data: bins } = useLoad(fetchBins, []);
  const nearestBin = bins.length > 0
    ? { ...bins[0], icon: '♻️' }
    : { id: 'none', name: 'Finding a smart bin…', address: '', icon: '♻️' };

  // Runs when the back arrow is tapped. Returns to the previous screen.
  function handleBack() {
    navigation.goBack();
  }

  // Runs when the search box is submitted. Searching by place is not connected yet.
  function handleSearch() {
    // API TODO 2: turn the typed place into a location and reload the nearest bin
    Alert.alert('Search', 'connect search for "' + search + '" next');
  }

  // Runs when the location button is tapped. Using the phone's location is not connected
  // yet.
  function handleMyLocation() {
    // API TODO 3: ask for location permission (expo-location) and centre the map on the user
    Alert.alert('My Location', 'connect the phone location next');
  }

  // Runs when the bin card is tapped. A bin details screen is not built yet.
  function handleBinDetails() {
    // navigation TODO: open a bin details screen
    Alert.alert(nearestBin.name, 'connect the bin details screen next');
  }

  // Runs when 'Get Directions' is tapped. For now it moves straight on to the NFC
  // verification screen. Later it should open directions, and the NFC step should happen
  // once the person is at the bin.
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
            <Text style={styles.distance}>{nearestBin.address || 'Smart bin'}</Text>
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
