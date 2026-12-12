import { Image, ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
const steps=[['Verified','checkmark'],['Select Item\n(At smart bin)','phone-portrait-outline'],['Dispose Waste','trash-outline'],['Dispose & Earn','leaf']];
export default function NfcVerificationInfo({navigation,route}){
 const {attemptId,category}=route.params??{};
 const back=()=>navigation.goBack();
 const next=()=>attemptId&&category?navigation.navigate('ScanBinQr',{attemptId,category}):navigation.popToTop();
 return <ImageBackground source={require('../../assets/images/welcome-background.png')} style={s.screen} resizeMode="cover">
 <View pointerEvents="none" style={s.wash}/>
 <SafeAreaView style={s.safe} edges={['top']}><ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
 <View style={s.header}><Pressable onPress={back} accessibilityLabel="Go back" style={s.back}><Ionicons name="chevron-back" color="#66766D" size={21}/></Pressable><Text style={s.title}>NFC Verification</Text><View style={{width:28}}/></View>
 <View style={s.spacer}/>
 <Pressable onPress={back} accessibilityLabel="Close" style={s.close}><Ionicons name="close-circle-outline" size={22} color="#00884A"/></Pressable>
 <View style={s.intro}><View style={s.icon}><Ionicons name="desktop-outline" size={36} color="#FFF"/></View><View style={{flex:1}}><Text style={s.heading}>Select your waste item at the smart bin</Text><Text style={s.desc}>Use the smart bin screen to choose the correct waste category after verification.</Text><Text style={s.preview}>Design preview · no actual NFC verification</Text></View></View>
 <Image source={require('../../assets/images/nfc-kiosk-photo.png')} style={s.photo} resizeMode="cover"/>
 <View style={s.progress}>{steps.map(([label,icon],i)=><View key={label} style={s.step}>{i<3&&<View style={[s.line,i===0&&{backgroundColor:'#00884A'}]}/>}<View style={[s.circle,i===0&&{backgroundColor:'#00884A'},i===1&&{borderColor:'#00884A',borderWidth:1}]}><Ionicons name={icon} size={19} color={i===0?'white':i===1?'#00884A':'#89978F'}/></View><Text style={s.label}>{label}</Text></View>)}</View>
 <Pressable accessibilityRole="button" onPress={next} style={s.button}><Text style={s.buttonText}>Continue</Text></Pressable>
 </ScrollView></SafeAreaView></ImageBackground>
}
const s=StyleSheet.create({screen:{flex:1,backgroundColor:'#D9EBE0'},wash:{position:'absolute',top:0,left:0,right:0,bottom:0,backgroundColor:'rgba(221,240,234,.65)'},safe:{flex:1},content:{flexGrow:1,paddingBottom:112,paddingHorizontal:20},header:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',paddingTop:8},back:{width:28,height:28,borderRadius:15,backgroundColor:'#FFF',justifyContent:'center',alignItems:'center'},title:{fontSize:20,fontWeight:'700',color:'#203C2E'},spacer:{flexGrow:1,minHeight:70},close:{alignSelf:'flex-end',padding:5},intro:{flexDirection:'row',alignItems:'center',gap:12,marginBottom:14},icon:{width:58,height:58,borderRadius:30,alignItems:'center',justifyContent:'center',backgroundColor:'#5EAD74'},heading:{fontSize:17,fontWeight:'700',color:'#185A3B'},desc:{fontSize:12,color:'#476459',marginTop:5,lineHeight:16},preview:{fontSize:9,color:'#526D5E',marginTop:3},photo:{width:'100%',aspectRatio:1.3,borderRadius:10},progress:{flexDirection:'row',marginVertical:20},step:{flex:1,alignItems:'center'},circle:{width:29,height:29,borderRadius:16,backgroundColor:'#FFF',alignItems:'center',justifyContent:'center'},line:{position:'absolute',top:14,left:'50%',width:'100%',height:2,backgroundColor:'#C3CEC6'},label:{fontSize:8,textAlign:'center',color:'#435A4B',marginTop:4},button:{backgroundColor:'#008F4C',height:46,borderRadius:25,alignItems:'center',justifyContent:'center'},buttonText:{color:'#fff',fontSize:18,fontWeight:'700'}});
