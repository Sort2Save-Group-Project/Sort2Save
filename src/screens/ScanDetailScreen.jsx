import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { scanCategories } from '../services/scanService';

const rejectionMessages = {
  hazardous: 'This item may be hazardous and does not belong in the demo bins.',
  unsupported: 'This item does not fit the four demo categories.',
  unclear: 'Take a clearer photo of one item on its own.',
};
const appearances = {
  recycling: { color: '#439DFA', background: '#C8E5FF', icon: 'sync' },
  general: { color: '#656B69', background: '#E5E7E5', icon: 'trash' },
  liquid: { color: '#087E8B', background: '#D1F0F0', icon: 'water' },
  food: { color: '#229E49', background: '#D3F3DD', icon: 'nutrition' },
};
export default function ScanDetailScreen({ navigation, route }) {
  const { photoUri, result } = route.params ?? {};
  const bin = result?.status === 'classified' && scanCategories[result.category];
  function next() {
    if (!bin) return navigation.goBack();
    navigation.navigate('ScanBinQr', { attemptId: result.attemptId, category: result.category });
  }
  const look = appearances[result?.category] || appearances.general;
  const findBin = () => navigation.navigate('ScanItemFindBins', { attemptId: result.attemptId, category: result.category });
  return <View style={s.screen}>
    <ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
      <View style={s.photoArea}>
        {photoUri ? <Image source={{ uri: photoUri }} style={s.photo} resizeMode="cover"/> : <View style={s.photoPlaceholder}><Ionicons name="image-outline" size={48} color="#477961"/></View>}
        <SafeAreaView edges={['top']} style={s.backWrap}><Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={() => navigation.goBack()} style={s.backButton}><Ionicons name="chevron-back" size={20} color="#77827B"/></Pressable></SafeAreaView>
      </View>
      <View style={s.card}>
        <Text accessibilityRole="header" style={s.title}>{bin ? result.item : 'No matching bin'}</Text>
        <Text style={s.description}>{bin ? 'Waste item identified' : rejectionMessages[result?.reason] || rejectionMessages.unclear}</Text>
        {bin && <>
          <Pressable accessibilityRole="button" onPress={findBin} style={[s.recommended, {backgroundColor:look.background}]}>
            <View style={[s.catIcon,{backgroundColor:look.color}]}><Ionicons name={look.icon} size={25} color="#FFFFFF"/></View>
            <View style={s.catText}><Text style={s.small}>Recommended Bin</Text><Text style={s.binName}>{bin.label}</Text></View><Ionicons name="chevron-forward" size={20} color="#21392C"/>
          </Pressable>
          <View style={s.instructions}>{['Check the recommended waste category.', 'Find a matching Sort2Save smart bin.', 'Scan the QR code on the matching demo bin card.'].map((t)=><View key={t} style={s.instruction}><Text style={s.instructionText}>{t}</Text></View>)}</View>
        </>}
        <View style={s.spacer}/>
        {bin && <Pressable accessibilityRole="button" onPress={findBin} style={s.primary}><Text style={s.primaryText}>Find Nearest Bin</Text></Pressable>}
        <Pressable accessibilityRole="button" onPress={next} style={bin?s.secondary:s.primary}><Text style={bin?s.secondaryText:s.primaryText}>{bin?'Scan bin QR code':'Take another photo'}</Text></Pressable>
      </View>
    </ScrollView>
  </View>;
}
const s=StyleSheet.create({
 screen:{flex:1,backgroundColor:'#F4F5F3'},content:{flexGrow:1,paddingBottom:105},photoArea:{height:275,position:'relative',backgroundColor:'#CDDCCD'},photo:{width:'100%',height:'100%'},photoPlaceholder:{flex:1,alignItems:'center',justifyContent:'center'},backWrap:{position:'absolute',top:0,left:12},backButton:{width:30,height:30,borderRadius:16,backgroundColor:'#FFFFFF',alignItems:'center',justifyContent:'center',marginTop:10},
 card:{flex:1,marginTop:-14,borderTopLeftRadius:18,borderTopRightRadius:18,backgroundColor:'#F1F1EF',paddingHorizontal:18,paddingTop:14,paddingBottom:10},title:{fontSize:22,fontWeight:'800',color:'#26352C',textTransform:'capitalize'},description:{fontSize:14,color:'#6F7C74',fontWeight:'500',marginTop:5},recommended:{marginTop:27,borderRadius:32,minHeight:52,flexDirection:'row',alignItems:'center',gap:12,paddingHorizontal:8},catIcon:{width:44,height:44,borderRadius:23,alignItems:'center',justifyContent:'center'},catText:{flex:1},small:{fontSize:11,color:'#223D34',fontWeight:'600'},binName:{fontSize:17,fontWeight:'800',color:'#263B31'},instructions:{marginTop:22,gap:8},instruction:{backgroundColor:'#FFFFFF',borderRadius:5,paddingHorizontal:15,paddingVertical:11},instructionText:{fontSize:12,fontWeight:'600',color:'#303D34'},spacer:{flexGrow:1,minHeight:22},primary:{minHeight:44,backgroundColor:'#008F4C',borderRadius:24,marginHorizontal:3,alignItems:'center',justifyContent:'center'},primaryText:{fontSize:16,color:'#FFFFFF',fontWeight:'700'},secondary:{marginTop:8,minHeight:36,borderRadius:20,alignItems:'center',justifyContent:'center',borderWidth:1.5,borderColor:'#008F4C'},secondaryText:{color:'#008F4C',fontSize:13,fontWeight:'700'}
});
