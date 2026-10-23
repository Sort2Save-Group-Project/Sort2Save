import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'; 

// Welcome screen function to return JSX describing the interface

export default function WelcomeScreen(){
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.content}>
        <Text style={styles.headline}>
          Small Actions.{'\n'}
        <Text style={styles.greenText}>Cleaner Cities.</Text>
        {'\n'}Real Rewards
        </Text>

        <Text style={styles.description}>
          Dispose of waste correctly, earn EcoPoints and make a greener future together.
        </Text>
      </View>
    </SafeAreaView>
  );
}

//STYLING BELOW

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5FAF6',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  headline: {
    fontSize: 32,
    lineHeight: 36,
    fontWeight: '700',
    color: '#10264D',
  },
  greenText: {
    color: '#008F4C',
  },
  description: {
    marginTop: 12,
    fontSize: 15,
    lineHeight: 22,
    color: '#60736C',
  },
});