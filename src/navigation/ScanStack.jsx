// IMPORTS

import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ScanWaste from "../screens/ScanWasteScreen";
import ScanDetailScreen from "../screens/ScanDetailScreen";
import ScanBinQrScreen from "../screens/ScanBinQrScreen";
import ScanItemFindBins from "../screens/ScanItemFindBins";
import NfcVerification from "../screens/NfcVerification";
import NfcVerificationInfo from "../screens/NfcVerificationInfo";
import NfcResultScreen from "../screens/NfcResultScreen";
import SuccessScreen from "../screens/SuccessScreen";
import ErrorScreen from "../screens/ErrorScreen";
import MyCardScreen from "../screens/MyCardScreen";

// The photo flow uses ScanWaste -> ScanDetail -> ScanBinQr -> ScanSuccess.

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
      <Stack.Screen name="ScanBinQr" component={ScanBinQrScreen} />
      <Stack.Screen name="ScanItemFindBins" component={ScanItemFindBins} />
      <Stack.Screen name="NfcVerification" component={NfcVerification} />
      <Stack.Screen
        name="NfcVerificationInfo"
        component={NfcVerificationInfo}
      />
      <Stack.Screen name="NfcSuccess" component={NfcResultScreen} />
      <Stack.Screen name="NfcFailed" component={NfcResultScreen} />
      <Stack.Screen name="ScanSuccess" component={SuccessScreen} />
      <Stack.Screen name="ScanError" component={ErrorScreen} />
      <Stack.Screen name="MyCard" component={MyCardScreen} />
    </Stack.Navigator>
  );
}
