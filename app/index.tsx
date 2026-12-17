import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { Redirect } from 'expo-router';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { colors } from '@/lib/theme';
export default function Index(){ const [checking,setChecking]=useState(isSupabaseConfigured); const [signedIn,setSignedIn]=useState(false); useEffect(()=>{ if(!isSupabaseConfigured)return; supabase.auth.getSession().then(({data})=>{setSignedIn(Boolean(data.session));setChecking(false);}); const {data:l}=supabase.auth.onAuthStateChange((_e,s)=>{setSignedIn(Boolean(s));setChecking(false);}); return()=>l.subscription.unsubscribe();},[]); if(checking)return <View style={{flex:1,justifyContent:'center',alignItems:'center',backgroundColor:colors.background}}><ActivityIndicator color={colors.accent}/></View>; return <Redirect href={isSupabaseConfigured ? (signedIn?'/(tabs)':'/auth') : '/(tabs)'}/>; }
