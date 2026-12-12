import { useEffect, useState } from 'react';
import { ActivityIndicator, Button, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { authConfigured } from './src/services/supabase';
import WelcomeScreen from './src/screens/WelcomeScreen';
import SplashScreen from './src/screens/SplashScreen';
import SignUpScreen from './src/screens/SignUpScreen';
import LoginScreen from './src/screens/LoginScreen';
import ResetPasswordScreen from './src/screens/ResetPasswordScreen';
import Tabs from './src/navigation/Tabs';

const Stack = createNativeStackNavigator();

function RootNavigator() {
  const { session, loading, error, retry } = useAuth();
  const [splashVisible, setSplashVisible] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setSplashVisible(false), 1400);
    return () => clearTimeout(timer);
  }, []);
  if (authConfigured && !error && (loading || splashVisible)) return <SplashScreen />;
  if (!authConfigured || loading || error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', padding: 32, backgroundColor: '#F4F7F5' }}>
        {!authConfigured ? <Text>Add the Supabase project URL and publishable key to .env.local, then restart Expo.</Text>
          : loading ? <ActivityIndicator size="large" color="#008F4C" />
            : <><Text>{error}</Text><Button title="Try again" onPress={retry} /></>}
      </View>
    );
  }
  // Changing the group key discards the previous navigation history on login/logout.
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {session ? (
          <Stack.Group navigationKey={session.user.id}>
            <Stack.Screen name="Home" component={Tabs} />
          </Stack.Group>
        ) : (
          <Stack.Group navigationKey="guest">
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="SignUp" component={SignUpScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            {process.env.EXPO_PUBLIC_PASSWORD_RESET_ENABLED === 'true' && (
              <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
            )}
          </Stack.Group>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return <SafeAreaProvider><AuthProvider><RootNavigator /></AuthProvider></SafeAreaProvider>;
}
