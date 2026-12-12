import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import Svg,{Path,G} from 'react-native-svg';
const green='#075638';
function LeafArt(){return <Svg width="100%" height="100%" viewBox="0 0 130 130"><G opacity=".23"><Path d="M5 100Q-5 35 55 10Q90 72 5 100Z" fill="#468B37"/><Path d="M10 100Q85 30 125 100Q65 136 10 100Z" fill="#6EAC40"/></G></Svg>}
export default function SuccessScreen({navigation,route}){
 const result=route.params?.result;
 const back=()=>navigation.popToTop();
 const rewards=()=>{navigation.popToTop();navigation.navigate('Rewards');};
 const next=()=>{navigation.popToTop();navigation.navigate('Home');};
 if(result?.status!=='confirmed')return <SafeAreaView style={s.screen}><View style={s.guard}><Text style={s.detailsTitle}>Disposal not verified</Text><Pressable onPress={back} style={s.primary}><Text style={s.primaryText}>Start a waste scan</Text></Pressable></View></SafeAreaView>;
 const details=[['Waste Item',result.wasteItem],['Category',result.category],['Bin Location',result.binLocation],['Date & Time',new Date(result.createdAt).toLocaleString('en-GB')]];
 return <View style={s.screen}><ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.content}>
 <SafeAreaView edges={['top']} style={s.hero}>
 <View pointerEvents="none" style={s.leafLeft}><LeafArt/></View><View pointerEvents="none" style={s.leafRight}><LeafArt/></View>
 <Pressable accessibilityLabel="Go back" onPress={back} style={s.back}><Ionicons name="chevron-back" size={20} color="#78857E"/></Pressable>
 <View style={s.medal}><View style={s.medalInner}><Ionicons name="checkmark" size={44} color="#00C56A"/></View></View>
 <Text style={s.title}>Disposal Successful!</Text><Text style={s.description}>You scanned the matching demo bin.</Text>
 </SafeAreaView>
 <View style={s.body}>
 <View style={s.earned}><MaterialCommunityIcons name="cash-multiple" size={43} color="#EBAA24"/><View style={s.divider}/><View><Text style={s.earnedLabel}>You Earned</Text><Text style={s.points}>+{result.pointsEarned} <Text style={s.unit}>EcoPoints</Text></Text></View></View>
 <View style={s.details}><View style={{flex:1}}><Text style={s.detailsTitle}>Disposal Details</Text>{details.map(([label,value])=><View key={label} style={s.row}><Text style={s.key}>{label}</Text><Text style={s.value}>{value}</Text></View>)}</View><Image source={require('../../assets/images/nfc-kiosk-photo.png')} style={s.photo} resizeMode="cover"/></View>
 <View style={s.spacer}/><Pressable onPress={rewards} accessibilityRole="button" style={s.primary}><Text style={s.primaryText}>View My Rewards</Text></Pressable><Pressable onPress={next} accessibilityRole="button" style={s.outline}><Text style={s.outlineText}>Continue</Text></Pressable>
 </View></ScrollView></View>;
}
const s=StyleSheet.create({screen:{flex:1,backgroundColor:'#FFF'},content:{flexGrow:1,paddingBottom:112},hero:{backgroundColor:green,minHeight:330,alignItems:'center',paddingBottom:66},leafLeft:{position:'absolute',width:125,height:125,left:-28,top:135},leafRight:{position:'absolute',width:115,height:115,right:-38,top:65},back:{position:'absolute',top:56,left:10,width:29,height:29,borderRadius:15,backgroundColor:'#FFF',justifyContent:'center',alignItems:'center'},medal:{marginTop:28,width:70,height:70,borderRadius:35,backgroundColor:'#FFD400',alignItems:'center',justifyContent:'center'},medalInner:{width:55,height:55,borderRadius:28,backgroundColor:'#FFF',borderWidth:4,borderColor:'#D7E3E8',alignItems:'center',justifyContent:'center'},title:{fontSize:22,fontWeight:'800',color:'#FFF',marginTop:13,textAlign:'center'},description:{fontSize:12,color:'#FFF',textAlign:'center',marginTop:8,paddingHorizontal:25},body:{flex:1,paddingHorizontal:12,paddingBottom:5},earned:{flexDirection:'row',alignItems:'center',justifyContent:'center',gap:16,backgroundColor:'#BFE7CE',borderRadius:12,padding:14,marginTop:-40,marginHorizontal:17,minHeight:79},divider:{width:1,height:50,backgroundColor:'#91C9A5'},earnedLabel:{fontSize:17,fontWeight:'700',color:green},points:{fontSize:28,color:green,fontWeight:'800'},unit:{fontSize:16},details:{marginTop:30,flexDirection:'row',alignItems:'center',gap:8,borderRadius:13,padding:13,backgroundColor:'#FFF',borderWidth:1,borderColor:'#E8ECE9',shadowColor:'#000',shadowOpacity:.11,shadowRadius:6,elevation:3},detailsTitle:{fontSize:15,fontWeight:'700',color:'#111',marginBottom:10},row:{flexDirection:'row',gap:4,marginTop:6},key:{width:74,fontSize:11,color:'#4E5651'},value:{flex:1,fontSize:11,color:'#111',fontWeight:'600'},photo:{width:95,height:108,borderRadius:6},spacer:{flexGrow:1,minHeight:28},primary:{marginHorizontal:16,backgroundColor:'#009447',minHeight:44,borderRadius:24,justifyContent:'center',alignItems:'center'},primaryText:{fontWeight:'700',fontSize:17,color:'#FFF'},outline:{marginHorizontal:16,marginTop:9,borderWidth:1.5,borderColor:green,borderRadius:24,minHeight:44,alignItems:'center',justifyContent:'center'},outlineText:{fontSize:17,color:green,fontWeight:'700'},guard:{flex:1,justifyContent:'center',padding:24}});
