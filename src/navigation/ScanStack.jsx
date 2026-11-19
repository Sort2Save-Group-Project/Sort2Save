// IMPORTS

import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ScanWaste from "../screens/ScanWasteScreen";
import ScanDetailScreen from "../screens/ScanDetailScreen";
import ScanItemFindBins from "../screens/ScanItemFindBins";
import NfcVerification from "../screens/NfcVerification";
import NfcVerificationInfo from "../screens/NfcVerificationInfo";
import SuccessScreen from "../screens/SuccessScreen";
import ErrorScreen from "../screens/ErrorScreen";
import MyCardScreen from "../screens/MyCardScreen";

// The scan flow lives inside the Scan tab, so the bottom tab bar stays visible on every step:
// ScanWaste -> ScanDetail -> ScanItemFindBins -> NfcVerification -> NfcVerificationInfo
// -> ScanSuccess or ScanError. My Card is opened from the Home screen.

const Stack = createNativeStackNavigator();

// Scan stack function to return JSX describing the navigation

export default function ScanStack() {
  return (
    <Stack.Navigator
      initialRouteName="ScanWaste"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="ScanWaste" component={ScanWaste} />
      <Stack.Screen name="ScanDetail" component={ScanDetailScreen} />
      <Stack.Screen name="ScanItemFindBins" component={ScanItemFindBins} />
      <Stack.Screen name="NfcVerification" component={NfcVerification} />
      <Stack.Screen
        name="NfcVerificationInfo"
        component={NfcVerificationInfo}
      />
      <Stack.Screen name="ScanSuccess" component={SuccessScreen} />
      <Stack.Screen name="ScanError" component={ErrorScreen} />
      <Stack.Screen name="MyCard" component={MyCardScreen} />
    </Stack.Navigator>
  );
}
