// IMPORTS

import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';


// One icon per tab (Ionicons ship with Expo, no extra install needed)
const tabIcons = {
  Home: 'home-outline',
  Map: 'location-outline',
  Scan: 'scan-outline',
  Rewards: 'gift-outline',
  Profile: 'person-outline',
};

const ACTIVE_COLOR = '#008F4C';
const INACTIVE_COLOR = '#6B7A73';




// Bottom tab bar function to return JSX describing the interface
// React Navigation gives us `state` (which tab is open) and `navigation` (to change tab)


export default function TabBar({ state, navigation }) {
  const insets = useSafeAreaInsets();

  function goToTab(route, focused) {
    const event = navigation.emit({
      type: 'tabPress',
      target: route.key,
      canPreventDefault: true,
    });

    if (event.defaultPrevented) return;

    // The Profile icon always opens the profile landing page, even if
    // My Activity or How It Works was the last screen in its nested stack.
    if (route.name === 'Profile') {
      navigation.navigate('Profile', {
        screen: 'ProfileScreen',
        initial: false,
        pop: true,
      });
      return;
    }

    if (!focused) {
      navigation.navigate(route.name);
    }
  }

  const scanIndex = state.routes.findIndex((route) => route.name === 'Scan');
  const scanFocused = state.index === scanIndex;

  return (
    <View
      pointerEvents="box-none"
      style={[styles.wrapper, { bottom: Math.max(insets.bottom, 8) }]}
    >
      <View style={styles.bar}>
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          const isScan = route.name === 'Scan';
          const color = focused ? ACTIVE_COLOR : INACTIVE_COLOR;

          return (
            <Pressable
              key={route.key}
              accessibilityRole="button"
              accessibilityState={{ selected: focused }}
              accessibilityLabel={route.name}
              onPress={() => goToTab(route, focused)}
              style={styles.tab}
            >
              {isScan ? (
                // empty space where the raised Scan button sits
                <View style={styles.scanSpace} />
              ) : (
                <Ionicons name={tabIcons[route.name]} size={24} color={color} />
              )}

              <Text style={[styles.label, { color }, focused && styles.labelActive]}>
                {route.name}
              </Text>

              <View style={[styles.underline, focused && !isScan && styles.underlineActive]} />
            </Pressable>
          );
        })}
      </View>

      {/* Raised green Scan button, drawn over the middle of the bar */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Scan"
        onPress={() => goToTab(state.routes[scanIndex], scanFocused)}
        style={({ pressed }) => [styles.scanButton, pressed && styles.pressed]}
      >
        <Ionicons name="scan-outline" size={30} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

//STYLING BELOW

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 16,
    right: 16,
    // room above the bar for the raised Scan button
    paddingTop: 36,
  },
  bar: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    borderRadius: 32,
    backgroundColor: '#FFFFFF',
    shadowColor: '#10264D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 8,
  },
  tab: {
    flex: 1,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scanSpace: {
    width: 24,
    height: 24,
  },
  label: {
    marginTop: 2,
    fontSize: 11,
  },
  labelActive: {
    fontWeight: '700',
  },
  underline: {
    marginTop: 3,
    width: 18,
    height: 3,
    borderRadius: 2,
    backgroundColor: 'transparent',
  },
  underlineActive: {
    backgroundColor: ACTIVE_COLOR,
  },
  scanButton: {
    position: 'absolute',
    top: 0,
    left: '50%',
    marginLeft: -32,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#00A651',
    borderWidth: 4,
    borderColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#008F4C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 10,
  },
  pressed: {
    opacity: 0.8,
  },
});