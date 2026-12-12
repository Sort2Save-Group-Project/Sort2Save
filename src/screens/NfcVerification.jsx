import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Svg,{Defs,LinearGradient,Stop,Rect,Path,G} from 'react-native-svg';

const steps=[{label:'Scan Item',icon:'checkmark',state:'done'},{label:'Verify (NFC)',icon:'phone-portrait-outline',state:'active'},{label:'Select Category',icon:'trash-outline',state:'todo'},{label:'Dispose & Earn',icon:'leaf',state:'todo'}];
const benefits=[{label:'Secure',icon:'shield-checkmark-outline'},{label:'Quick',icon:'flash'},{label:'Earn EcoPoints',icon:'leaf'}];
export default function NfcVerification({navigation,route}){
  const {attemptId,category}=route.params??{};
  function handleBack(){navigation.goBack();}
  function handleTapToVerify(){
    Alert.alert('NFC design preview','Real NFC verification is not connected. Choose a screen to preview.',[
      {text:'Cancel',style:'cancel'},
      {text:'Successful',onPress:()=>navigation.navigate('NfcSuccess',{previewOnly:true,attemptId,category})},
      {text:'Failed',onPress:()=>navigation.navigate('NfcFailed',{previewOnly:true,attemptId,category})},
    ]);
  }
  return <View style={s.screen}>
    <View pointerEvents="none" style={s.sky}><Svg width="100%" height="100%"><Defs><LinearGradient id="nfcSky" x1="0%" y1="0%" x2="0%" y2="100%"><Stop offset="0%" stopColor="#C5E6FA"/><Stop offset="100%" stopColor="#EDF7F0"/></LinearGradient></Defs><Rect width="100%" height="100%" fill="url(#nfcSky)"/></Svg></View>
    <View pointerEvents="none" style={s.leaves}><Svg width="100%" height="100%" viewBox="0 0 140 120"><G opacity=".6">{[[12,5,10],[25,22,35],[43,6,-15],[56,29,25],[73,10,30],[22,48,30],[42,65,25],[65,49,-20]].map(([x,y,r],i)=><Path key={i} d="M0 0Q-14 -13 -8 -28Q10 -15 0 0Z" fill={i%2?'#C3D76D':'#8EB34C'} transform={'translate('+x+' '+y+') rotate('+r+')'}/>)}</G></Svg></View>
    <SafeAreaView edges={['top']} style={s.safe}><ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
      <View style={s.header}><Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={handleBack} style={s.back}><Ionicons name="chevron-back" size={20} color="#77827B"/></Pressable><Text accessibilityRole="header" style={s.title}>NFC Verification</Text><View style={{width:28}}/></View>
      <View style={s.progress}>{steps.map((step,index)=><View key={step.label} style={s.step}>{index<steps.length-1&&<View style={[s.line,index===0&&s.lineDone]}/>}<View style={[s.stepCircle,step.state==='done'&&s.done,step.state==='active'&&s.active]}><Ionicons name={step.icon} size={19} color={step.state==='done'?'#FFF':step.state==='active'?'#008F4C':'#9CA49F'}/></View><Text style={s.stepLabel}>{step.label}</Text></View>)}</View>
      <View style={s.card}><Image source={require('../../assets/images/nfc-kiosk-photo.png')} resizeMode="cover" style={s.kiosk}/><Text style={s.cardTitle}>Identify Yourself at the Smart Bin</Text><Text style={s.description}>Tap your phone or registered NFC card on the reader to continue</Text>
        <View style={s.benefits}>{benefits.map((b,index)=><View key={b.label} style={[s.benefit,index>0&&s.border]}><Ionicons name={b.icon} size={22} color="#19BB4C"/><Text style={s.benefitText}>{b.label}</Text></View>)}</View>
        <Text style={s.preview}>Design preview · NFC hardware not connected</Text>
        <View style={s.spacer}/><Pressable accessibilityRole="button" onPress={handleTapToVerify} style={s.primary}><Ionicons name="radio-outline" size={22} color="#FFF"/><Text style={s.primaryText}>Tap to Verify</Text></Pressable>
        {!!attemptId&&!!category&&<Pressable accessibilityRole="button" onPress={()=>navigation.navigate('ScanBinQr',{attemptId,category})} style={s.outline}><Text style={s.outlineText}>Scan matching bin QR code instead</Text></Pressable>}
      </View>
    </ScrollView></SafeAreaView>
  </View>
}
const s=StyleSheet.create({screen:{flex:1,backgroundColor:'#F1F3F1'},sky:{position:'absolute',top:0,left:0,right:0,height:300},leaves:{position:'absolute',top:0,left:0,width:160,height:150},safe:{flex:1},content:{flexGrow:1,paddingBottom:110},header:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',paddingHorizontal:10,paddingTop:8},back:{width:28,height:28,borderRadius:15,backgroundColor:'#FFF',alignItems:'center',justifyContent:'center'},title:{color:'#233C2D',fontSize:20,fontWeight:'700'},progress:{flexDirection:'row',marginVertical:32,paddingHorizontal:8},step:{flex:1,alignItems:'center',position:'relative'},stepCircle:{width:29,height:29,borderRadius:15,borderWidth:1,borderColor:'#DFE5DE',backgroundColor:'#FFF',alignItems:'center',justifyContent:'center'},done:{backgroundColor:'#008F4C',borderColor:'#008F4C'},active:{borderColor:'#008F4C'},line:{position:'absolute',height:2,backgroundColor:'#C5D2C8',left:'50%',width:'100%',top:14},lineDone:{backgroundColor:'#008F4C'},stepLabel:{fontSize:8,textAlign:'center',color:'#506156',marginTop:5},card:{flex:1,backgroundColor:'#FFFFFF',borderTopLeftRadius:17,borderTopRightRadius:17,paddingHorizontal:19,paddingTop:14,paddingBottom:12},kiosk:{width:'100%',aspectRatio:1.61,borderRadius:7},cardTitle:{fontSize:16,color:'#23382C',fontWeight:'700',textAlign:'center',marginTop:22},description:{fontSize:12,color:'#66796C',lineHeight:16,textAlign:'center',marginTop:7},benefits:{flexDirection:'row',marginTop:20,marginHorizontal:13,backgroundColor:'#E5F5E8'},benefit:{flex:1,alignItems:'center',justifyContent:'center',minHeight:57,gap:5},border:{borderLeftWidth:1,borderLeftColor:'#FFF'},benefitText:{fontSize:9,color:'#314737'},preview:{textAlign:'center',fontSize:9,color:'#758779',marginTop:9},spacer:{flexGrow:1,minHeight:35},primary:{minHeight:45,borderRadius:25,backgroundColor:'#008F4C',flexDirection:'row',alignItems:'center',justifyContent:'center',gap:12},primaryText:{fontSize:16,fontWeight:'700',color:'#FFF'},outline:{minHeight:35,borderWidth:1,borderColor:'#008F4C',borderRadius:20,alignItems:'center',justifyContent:'center',marginTop:8},outlineText:{fontSize:11,color:'#008F4C',fontWeight:'700'}});
