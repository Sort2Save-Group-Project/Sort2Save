// src/navigation/RewardsStack.jsx

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import RewardScreen from '../screens/RewardScreen';
import InfoRewardScreen from '../screens/InfoRewardScreen';
import HowItWorksScreen from '../screens/HowItWorksScreen';


const Stack = createNativeStackNavigator();

export default function RewardsStack() {
  return (
    <Stack.Navigator
      initialRouteName="RewardScreen"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="RewardScreen" component={RewardScreen} />
      <Stack.Screen name="InfoReward" component={InfoRewardScreen} />
      <Stack.Screen name="HowItWorks" component={HowItWorksScreen} />
    </Stack.Navigator>
  );
}
