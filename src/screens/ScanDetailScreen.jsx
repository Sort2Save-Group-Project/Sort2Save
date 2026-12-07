// IMPORTS

import { Image, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { scanDetailScreenStyles as styles } from '../constants/CommonStyles';


import { scanCategories } from '../services/scanService';

const rejectionMessages = {
  hazardous: 'This item may be hazardous and does not belong in the demo bins.',
  unsupported: 'This item does not fit the four demo categories.',
  unclear: 'Take a clearer photo of one item on its own.',
};

export default function ScanDetailScreen({ navigation, route }) {
  const { photoUri, result } = route.params ?? {};
  const bin = result?.status === 'classified' && scanCategories[result.category];

  function next() {
    if (!bin) return navigation.goBack();
    navigation.navigate('ScanBinQr', { attemptId: result.attemptId, category: result.category });
  }

  return (
    <View style={styles.screen}>
      <View style={styles.photoArea}>
        {photoUri ? (
          <Image source={{ uri: photoUri }} style={styles.photo} resizeMode="cover" />
        ) : (
          <View style={styles.photoPlaceholder}>
            <Text accessible={false} style={styles.photoEmoji}>🧴</Text>
          </View>
        )}
      </View>

      <SafeAreaView edges={['top']} pointerEvents="box-none" style={styles.backWrap}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
        >
          <Text accessible={false} style={styles.backIcon}>‹</Text>
        </Pressable>
      </SafeAreaView>

      <View style={styles.card}>
        <Text accessibilityRole="header" style={styles.headline}>{bin ? result.item : 'No matching bin'}</Text>
        <Text style={styles.description}>
          {bin ? 'Scan the QR code on the matching demo bin card.' : rejectionMessages[result?.reason] || rejectionMessages.unclear}
        </Text>

        {bin && (
          <View style={styles.binRow}>
            <View style={styles.binIconCircle}>
              <Text accessible={false} style={styles.binIcon}>{bin.icon}</Text>
            </View>
            <View style={styles.binText}>
              <Text style={styles.binSmall}>Recommended Bin</Text>
              <Text style={styles.binName}>{bin.label}</Text>
            </View>
          </View>
        )}

        <Pressable
          accessibilityRole="button"
          onPress={next}
          style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
        >
          <Text style={styles.primaryButtonText}>{bin ? 'Scan bin QR code' : 'Take another photo'}</Text>
        </Pressable>
      </View>
    </View>
  );
}
