import { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { colors } from './theme';

export function Screen({ children }: { children: ReactNode }) { return <View style={{ flex: 1, backgroundColor: colors.background, paddingHorizontal: 20, paddingTop: 22 }}>{children}</View>; }
export function Heading({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) { return <View style={{ marginBottom: 24 }}>{eyebrow ? <Text style={{ color: colors.accent, fontSize: 10, fontWeight: '900', letterSpacing: 2 }}>{eyebrow}</Text> : null}<Text style={{ color: colors.text, fontSize: 30, fontWeight: '900', marginTop: 5 }}>{title}</Text>{subtitle ? <Text style={{ color: colors.muted, marginTop: 6, fontSize: 13 }}>{subtitle}</Text> : null}</View>; }
export function Card({ children, style }: { children: ReactNode; style?: any }) { return <View style={[{ backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 18, padding: 17, marginBottom: 13 }, style]}>{children}</View>; }
export function Label({ children }: { children: ReactNode }) { return <Text style={{ color: colors.muted, fontSize: 10, fontWeight: '800', letterSpacing: 1.3 }}>{children}</Text>; }
export function PrimaryButton({ title, onPress }: { title: string; onPress: () => void }) { return <Pressable onPress={onPress} style={{ backgroundColor: colors.accent, padding: 16, borderRadius: 13, alignItems: 'center' }}><Text style={{ color: '#10150C', fontWeight: '900' }}>{title}</Text></Pressable>; }
