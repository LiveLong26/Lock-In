import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../src/lib/theme';

const icons: Record<string, keyof typeof Ionicons.glyphMap> = { index: 'home', exercises: 'barbell', plans: 'calendar', track: 'barbell', progress: 'stats-chart', profile: 'person' };
export default function TabLayout() {
  return <Tabs screenOptions={({ route }) => ({ headerShown: false, tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border, height: 82, paddingTop: 9, paddingBottom: 22 }, tabBarActiveTintColor: colors.accent, tabBarInactiveTintColor: colors.muted, tabBarLabelStyle: { fontSize: 10, fontWeight: '700' }, tabBarIcon: ({ color, size }) => <Ionicons name={icons[route.name] || 'ellipse'} size={size} color={color} /> })}>
    <Tabs.Screen name="index" options={{ title: 'Home' }} />
    <Tabs.Screen name="exercises" options={{ title: 'Exercises' }} />
    <Tabs.Screen name="plans" options={{ title: 'Plans' }} />
    <Tabs.Screen name="track" options={{ title: 'Track' }} />
    <Tabs.Screen name="progress" options={{ title: 'Progress' }} />
    <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
  </Tabs>;
}
