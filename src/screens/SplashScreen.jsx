import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Svg,{Path} from 'react-native-svg';
export default function SplashScreen(){
 return <ImageBackground source={require('../../assets/images/splash-background.png')} style={s.screen} resizeMode="cover">
 <StatusBar hidden/>
 <View style={s.brandBlock}><View style={s.brandRow}><Text accessibilityRole="header" style={s.brand}><Text style={s.green}>Sort</Text>2Save</Text><Svg width={28} height={32} viewBox="0 0 30 38"><Path d="M3 32C-3 15 10 5 29 2C30 20 23 34 7 34Z" fill="#008F4C"/><Path d="M3 37L23 10M10 27L10 18M15 21L23 20" stroke="#FFFFFF" strokeWidth="1.2" fill="none"/></Svg></View><Text style={s.tagline}>Smart Waste. Cleaner Cities. Real Rewards.</Text></View>
 </ImageBackground>;
}
const s=StyleSheet.create({screen:{flex:1,backgroundColor:'#C7E9FC'},brandBlock:{position:'absolute',top:'22%',left:8,right:8,alignItems:'center'},brandRow:{flexDirection:'row',alignItems:'center',justifyContent:'center',gap:6},brand:{fontSize:40,color:'#10264D',fontWeight:'800',letterSpacing:-1.2},green:{color:'#008F4C'},tagline:{fontSize:13,fontWeight:'600',color:'#527467',textAlign:'center',marginTop:1}});
