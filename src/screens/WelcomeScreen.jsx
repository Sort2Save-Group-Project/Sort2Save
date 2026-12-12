import { ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
const features=[
 {id:'points',icon:'leaf',label:'Earn\nEcoPoints',color:'#409B2C'},
 {id:'bins',icon:'location',label:'Find Nearby\nSmart Bins',color:'#009C50'},
 {id:'rewards',icon:'gift',label:'Redeem\nRewards',color:'#9EC72D'},
 {id:'learn',icon:'cube',label:'Learn & Recycle',color:'#489D35'}
];
export default function WelcomeScreen({navigation}){
 const insets=useSafeAreaInsets();
 function handleGetStarted(){navigation.navigate('SignUp');}
 function handleSignIn(){navigation.navigate('Login');}
 return <View style={s.screen}>
 <StatusBar style="dark"/><View style={{height:insets.top,backgroundColor:'#008A42'}}/>
 <ImageBackground source={require('../../assets/images/welcome-background.png')} resizeMode="cover" style={s.background}>
 <View pointerEvents="none" style={s.overlay}/>
 <ScrollView contentContainerStyle={[s.content,{paddingBottom:Math.max(insets.bottom,16)}]} showsVerticalScrollIndicator={false}>
 <View style={s.header}><Text accessibilityRole="header" style={s.headline}>Small Actions.{'\n'}<Text style={s.green}>Cleaner Cities.</Text>{'\n'}Real Rewards.</Text>
 <Text style={s.description}>Dispose of waste correctly, earn EcoPoints{'\n'}and make a greener future together.</Text>
 <Pressable accessibilityRole="button" onPress={handleSignIn} style={s.skip}><Text style={s.skipText}>Skip</Text></Pressable></View>
 <View style={s.spacer}/>
 <View style={s.bottom}>
 <View style={s.features}>{features.map(f=><View key={f.id} style={s.feature}><View style={s.circle}>{f.id==='learn'?<MaterialCommunityIcons name="cube" size={30} color={f.color}/>:<Ionicons name={f.icon} size={30} color={f.color}/>}</View><Text style={s.label}>{f.label}</Text></View>)}</View>
 <View style={s.dots}><View style={s.activeDot}/><View style={s.dot}/><View style={s.dot}/></View>
 <Pressable accessibilityRole="button" onPress={handleGetStarted} style={({pressed})=>[s.primary,pressed&&s.pressed]}><Text style={s.primaryText}>Get started</Text><Ionicons name="arrow-forward" size={21} color="#FFF"/></Pressable>
 <View style={s.footer}><Text style={s.footerText}>Already have an account?</Text><Pressable accessibilityRole="button" onPress={handleSignIn} style={s.linkHit}><Text style={s.link}>Sign in</Text></Pressable></View>
 </View></ScrollView></ImageBackground></View>;
}
const s=StyleSheet.create({screen:{flex:1,backgroundColor:'#008A42'},background:{flex:1},overlay:{position:'absolute',top:0,left:0,right:0,bottom:0,backgroundColor:'rgba(255,255,255,.24)'},content:{flexGrow:1,paddingHorizontal:16},header:{marginHorizontal:-16,paddingHorizontal:20,paddingTop:12,paddingBottom:9,backgroundColor:'rgba(255,255,255,.72)',position:'relative'},headline:{fontSize:29,lineHeight:32,fontWeight:'800',color:'#10264D',letterSpacing:-.5,paddingRight:45},green:{color:'#008F4C'},description:{marginTop:10,fontSize:12,lineHeight:17,color:'#5E756A',maxWidth:'85%'},skip:{position:'absolute',right:17,top:10,minHeight:36,minWidth:47,backgroundColor:'rgba(255,255,255,.8)',borderRadius:24,justifyContent:'center',alignItems:'center'},skipText:{fontSize:11,fontWeight:'700',color:'#10264D'},spacer:{flexGrow:1,minHeight:130},bottom:{borderRadius:25,backgroundColor:'rgba(242,253,244,.58)',paddingBottom:30},features:{flexDirection:'row',backgroundColor:'#FFF',borderRadius:24,padding:13,paddingVertical:17,justifyContent:'space-between'},feature:{flex:1,alignItems:'center',gap:7,paddingHorizontal:1},circle:{width:55,height:55,borderRadius:30,backgroundColor:'#C9F0D5',alignItems:'center',justifyContent:'center'},label:{fontSize:10,lineHeight:13,fontWeight:'500',color:'#101A14',textAlign:'center'},dots:{flexDirection:'row',alignItems:'center',justifyContent:'center',gap:5,marginTop:23,marginBottom:14},activeDot:{height:5,width:19,borderRadius:5,backgroundColor:'#008F4C'},dot:{height:5,width:5,borderRadius:5,backgroundColor:'#FFF'},primary:{marginHorizontal:14,minHeight:49,backgroundColor:'#008F4C',borderRadius:13,flexDirection:'row',alignItems:'center',justifyContent:'space-between',paddingHorizontal:18},primaryText:{fontSize:15,fontWeight:'700',color:'#FFF'},footer:{flexDirection:'row',alignItems:'center',justifyContent:'center',marginTop:9,flexWrap:'wrap'},footerText:{fontSize:11,color:'#61796D'},linkHit:{paddingHorizontal:4,minHeight:44,justifyContent:'center'},link:{fontSize:11,fontWeight:'700',color:'#008F4C'},pressed:{opacity:.7}});
