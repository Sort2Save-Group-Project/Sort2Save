// IMPORTS

import { StyleSheet, Text, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import TabBar from './TabBar';

// When each screen file has a real component in it, import it here
// and use it in place of ComingSoon below, for example:
// import FindBins from '../screens/FindBins';
// import ScanDetailScreen from '../screens/ScanDetailScreen';
// import RewardScreen from '../screens/RewardScreen';
// import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();


// Temporary screen for tabs that are not built yet (an empty file would crash the app)

function ComingSoon({ route }) {
  return (
    <View style={styles.placeholder}>
      <Text style={styles.placeholderTitle}>{route.name}</Text>
      <Text style={styles.placeholderText}>This screen is coming soon.</Text>
    </View>
  );
}




// Tabs function to return JSX describing the navigation


export default function Tabs() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <TabBar {...props} />}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Map" component={ComingSoon} />
      <Tab.Screen name="Scan" component={ComingSoon} />
      <Tab.Screen name="Rewards" component={ComingSoon} />
      <Tab.Screen name="Profile" component={ComingSoon} />
    </Tab.Navigator>
  );
}

//STYLING BELOW

const styles = StyleSheet.create({
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E4F1E7',
  },
  placeholderTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#10264D',
  },
  placeholderText: {
    marginTop: 8,
    fontSize: 14,
    color: '#52685F',
  },
});