// IMPORTS

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import RewardScreen from '../screens/RewardScreen';
import InfoRewardScreen from '../screens/InfoRewardScreen';

// The rewards flow lives inside the Rewards tab, so the bottom tab bar stays visible:
// RewardScreen -> InfoReward (Reward Details)

const Stack = createNativeStackNavigator();




// Rewards stack function to return JSX describing the navigation


export default function RewardsStack() {
  return (
    <Stack.Navigator
      initialRouteName="RewardScreen"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="RewardScreen" component={RewardScreen} />
      <Stack.Screen name="InfoReward" component={InfoRewardScreen} />
    </Stack.Navigator>
  );
}
