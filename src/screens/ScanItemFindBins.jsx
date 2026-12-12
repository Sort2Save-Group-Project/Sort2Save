import { useState } from 'react';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Svg,{Defs,LinearGradient,Stop,Rect,Path,G} from 'react-native-svg';
import useLoad from '../hooks/useLoad';
import { fetchBins } from '../services/binService';

export default function ScanItemFindBins({navigation,route}) {
  const [search,setSearch]=useState('');
  const {data:bins}=useLoad(fetchBins,[]);
  const {attemptId,category}=route.params??{};
  const nearestBin=(category?bins.find(b=>b.types.includes(category)):bins[0]) || null;
  function handleBack(){navigation.goBack();}
  function handleSearch(){Alert.alert('Search','connect search for "'+search+'" next');}
  function handleMyLocation(){navigation.navigate('Map');}
  function handleBinDetails(){if(nearestBin) Alert.alert(nearestBin.name,nearestBin.address||'Location not available');}
  function handleGetDirections(){navigation.navigate('NfcVerification',{attemptId,category});}
  return <View style={s.screen}>
    <View style={s.sky} pointerEvents="none"><Svg width="100%" height="100%"><Defs><LinearGradient id="sky" x1="0%" y1="0%" x2="0%" y2="100%"><Stop offset="0%" stopColor="#C4E4FB"/><Stop offset="100%" stopColor="#EDF7F1"/></LinearGradient></Defs><Rect width="100%" height="100%" fill="url(#sky)"/></Svg></View>
    <SafeAreaView style={s.safe} edges={['top']}>
      <ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
        <View style={s.header}><Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={handleBack} style={s.back}><Ionicons name="chevron-back" size={20} color="#77827B"/></Pressable><Text accessibilityRole="header" style={s.title}>Find a Smart Bin</Text><View style={{width:28}}/></View>
        <View style={s.searchRow}><View style={s.searchBox}><Ionicons name="search-outline" size={17} color="#89978E"/><TextInput style={s.search} value={search} onChangeText={setSearch} onSubmitEditing={handleSearch} returnKeyType="search" placeholder="Search location..." placeholderTextColor="#8A9A92"/></View><Pressable accessibilityRole="button" accessibilityLabel="Open live map" onPress={handleMyLocation} style={s.round}><Ionicons name="locate-outline" size={20} color="#75857B"/></Pressable></View>
        <View style={s.map}><Image source={require('../../assets/images/find-bins-map.png')} style={{position:'absolute',top:0,left:0,width:'100%',height:'100%'}} resizeMode="cover"/><View style={s.pinOne}><Ionicons name="location" color="#008F4C" size={45}/></View><View style={s.pinTwo}><Ionicons name="location" color="#008F4C" size={45}/></View><View style={s.userDot}><View style={s.userInner}/></View><Text style={s.mapLabel}>Illustrated map preview · open live map for GPS</Text></View>
        <View style={s.sheet}><Pressable accessibilityRole="button" onPress={handleBinDetails} style={s.binCard}><Image source={require('../../assets/images/nfc-kiosk-photo.png')} style={s.binImage} resizeMode="cover"/><View style={s.binInfo}><Text style={s.binName}>{nearestBin?.name||'No matching bin available'}</Text><Text style={s.meta}>{nearestBin?.address||'Location not available'}</Text><View style={s.typeCircle}><Ionicons name={category==='food'?'nutrition':category==='liquid'?'water':category==='general'?'trash':'sync'} size={17} color="#FFFFFF"/></View></View><Ionicons name="chevron-forward" size={20} color="#617269"/></Pressable>
          <Pressable accessibilityRole="button" onPress={handleGetDirections} style={s.primary}><Text style={s.primaryText}>Get Directions</Text></Pressable><Text style={s.notice}>Prototype: opens NFC design preview</Text>
          {!!attemptId&&!!category&&<Pressable accessibilityRole="button" onPress={()=>navigation.navigate('ScanBinQr',{attemptId,category})} style={s.outline}><Text style={s.outlineText}>Scan matching bin QR code</Text></Pressable>}
        </View>
      </ScrollView>
    </SafeAreaView>
  </View>;
}
const s=StyleSheet.create({screen:{flex:1,backgroundColor:'#F3F4F2'},sky:{position:'absolute',top:0,left:0,right:0,height:230},safe:{flex:1},content:{flexGrow:1,paddingBottom:110},header:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',paddingHorizontal:10,paddingTop:8},back:{width:28,height:28,borderRadius:15,backgroundColor:'#FFF',alignItems:'center',justifyContent:'center'},title:{fontSize:20,fontWeight:'700',color:'#26392D',textAlign:'center'},searchRow:{flexDirection:'row',gap:14,paddingHorizontal:20,alignItems:'center',marginTop:34,marginBottom:14},searchBox:{flex:1,borderRadius:22,backgroundColor:'#FFF',minHeight:36,flexDirection:'row',alignItems:'center',gap:8,paddingHorizontal:12},search:{flex:1,fontSize:12,color:'#263C2E'},round:{height:36,width:36,borderRadius:19,alignItems:'center',justifyContent:'center',backgroundColor:'#FFF'},map:{height:286,position:'relative',overflow:'hidden',backgroundColor:'#D1E5C5'},pinOne:{position:'absolute',left:'39%',top:'5%'},pinTwo:{position:'absolute',right:'7%',bottom:'7%'},userDot:{position:'absolute',left:'50%',top:'50%',width:86,height:86,marginLeft:-43,marginTop:-43,borderRadius:43,backgroundColor:'rgba(49,149,255,.23)',alignItems:'center',justifyContent:'center',borderColor:'#FFFFFF',borderWidth:1},userInner:{width:26,height:26,borderRadius:13,backgroundColor:'#369AFC',borderWidth:3,borderColor:'#FFF'},mapLabel:{position:'absolute',bottom:4,left:5,color:'#234838',backgroundColor:'rgba(255,255,255,.94)',fontSize:8,padding:4,borderRadius:4},sheet:{flex:1,marginTop:-3,backgroundColor:'#F0F0EF',borderRadius:16,padding:16,gap:8},binCard:{flexDirection:'row',gap:10,alignItems:'center'},binImage:{width:105,height:91,borderRadius:7},binInfo:{flex:1},binName:{fontSize:13,fontWeight:'700',color:'#17251C'},meta:{color:'#66736B',fontSize:11,marginTop:3},typeCircle:{marginTop:7,width:24,height:24,borderRadius:13,backgroundColor:'#399CF9',alignItems:'center',justifyContent:'center'},primary:{minHeight:45,borderRadius:25,backgroundColor:'#008F4C',alignItems:'center',justifyContent:'center'},primaryText:{color:'#FFF',fontSize:16,fontWeight:'700'},notice:{fontSize:9,textAlign:'center',color:'#607367'},outline:{minHeight:35,borderWidth:1,borderColor:'#008F4C',borderRadius:20,alignItems:'center',justifyContent:'center'},outlineText:{fontSize:12,fontWeight:'700',color:'#008F4C'}});
