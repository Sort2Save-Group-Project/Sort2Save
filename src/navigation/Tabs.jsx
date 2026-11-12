// IMPORTS

import { StyleSheet, Text, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import FindBins from '../screens/FindBins';
import ScanStack from './ScanStack';
import TabBar from './TabBar';

// Rewards and Profile are being built by a teammate. When their screen files have a real
// component in them, import them here and use them in place of ComingSoon below:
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
<Tab.Screen name="Map" component={FindBins} />
<Tab.Screen name="Scan" component={ScanStack} />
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