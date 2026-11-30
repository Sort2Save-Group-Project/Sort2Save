// IMPORTS

import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ProfileScreen from "../screens/ProfileScreen";
import MyActivity from "../screens/MyActivity";
import HowItWorksScreen from "../screens/HowItWorksScreen";
// The profile flow lives inside the Profile tab, so the bottom tab bar stays visible:
// ProfileScreen -> MyActivity

const Stack = createNativeStackNavigator();

// Profile stack function to return JSX describing the navigation

export default function ProfileStack() {
  return (
    <Stack.Navigator
      initialRouteName="ProfileScreen"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
      <Stack.Screen name="MyActivity" component={MyActivity} />
      <Stack.Screen name="HowItWorksScreen" component={HowItWorksScreen} />
    </Stack.Navigator>
  );
}
