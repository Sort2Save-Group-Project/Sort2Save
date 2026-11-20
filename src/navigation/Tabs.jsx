// IMPORTS

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import FindBins from '../screens/FindBins';
import ScanStack from './ScanStack';
import RewardsStack from './RewardsStack';
import ProfileScreen from '../screens/ProfileScreen';
import TabBar from './TabBar';
import ProfileStack from "./ProfileStack";

const Tab = createBottomTabNavigator();




// Tabs function to return JSX describing the navigation
// Every tab now has a real screen, so the old "coming soon" placeholder is gone.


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
      <Tab.Screen name="Rewards" component={RewardsStack} />
      <Tab.Screen name="Profile" component={ProfileStack} />
    </Tab.Navigator>
  );
}