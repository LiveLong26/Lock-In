import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { colors } from '@/lib/theme';

export default function AuthScreen() {
  const [mode, setMode] = useState<'signup' | 'login'>('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit() {
    if (!isSupabaseConfigured) {
      Alert.alert('Connect Supabase first', 'Add your Supabase project URL and anon key to the .env file. See README.md.');
      return;
    }
    if (!email.trim() || password.length < 6) {
      Alert.alert('Check your details', 'Enter an email and a password with at least 6 characters.');
      return;
    }
    setBusy(true);
    const result = mode === 'signup'
      ? await supabase.auth.signUp({ email: email.trim(), password, options: { data: { display_name: name.trim() } } })
      : await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (result.error) Alert.alert('Unable to continue', result.error.message);
    else if (mode === 'signup' && !result.data.session) Alert.alert('Check your email', 'Confirm your email, then come back and log in.');
    else router.replace('/(tabs)');
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, justifyContent: 'center', padding: 26, backgroundColor: colors.background }}>
      <Text style={{ color: colors.accent, fontSize: 14, fontWeight: '900', letterSpacing: 3 }}>REPFORGE</Text>
      <Text style={{ color: colors.text, fontSize: 36, fontWeight: '900', marginTop: 18 }}>{mode === 'signup' ? 'Build your strength.' : 'Welcome back.'}</Text>
      <Text style={{ color: colors.muted, fontSize: 15, marginTop: 8, marginBottom: 30 }}>Plan smarter. Train consistently. Track every rep.</Text>
      {mode === 'signup' && <Field label="YOUR NAME" value={name} onChangeText={setName} placeholder="Name" />}
      <Field label="EMAIL" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" />
      <Field label="PASSWORD" value={password} onChangeText={setPassword} placeholder="At least 6 characters" secureTextEntry />
      <Pressable onPress={submit} disabled={busy} style={{ backgroundColor: colors.accent, padding: 17, borderRadius: 14, alignItems: 'center', marginTop: 10, opacity: busy ? 0.6 : 1 }}>
        <Text style={{ color: '#10150C', fontWeight: '900', fontSize: 16 }}>{busy ? 'PLEASE WAIT…' : mode === 'signup' ? 'CREATE ACCOUNT' : 'LOG IN'}</Text>
      </Pressable>
      <Pressable onPress={() => setMode(mode === 'signup' ? 'login' : 'signup')} style={{ padding: 18, alignItems: 'center' }}>
        <Text style={{ color: colors.muted }}>{mode === 'signup' ? 'Already have an account? ' : 'New to RepForge? '}<Text style={{ color: colors.accent, fontWeight: '800' }}>{mode === 'signup' ? 'Log in' : 'Sign up'}</Text></Text>
      </Pressable>
    </KeyboardAvoidingView>
  );
}

function Field(props: any) {
  return <View style={{ marginBottom: 16 }}><Text style={{ color: colors.muted, fontSize: 10, fontWeight: '800', letterSpacing: 1.5, marginBottom: 8 }}>{props.label}</Text><TextInput {...props} placeholderTextColor="#657168" autoCapitalize="none" style={{ color: colors.text, backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 12, padding: 15, fontSize: 15 }} /></View>;
}
