import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { colors } from '@/lib/theme';
import { StoreProvider } from '@/lib/store';
export default function RootLayout(){ return <StoreProvider><StatusBar style="light"/><Stack screenOptions={{headerShown:false,contentStyle:{backgroundColor:colors.background}}}><Stack.Screen name="index"/><Stack.Screen name="(tabs)"/><Stack.Screen name="auth"/></Stack></StoreProvider>; }
