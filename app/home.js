import { Link, Redirect, Stack } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Brand, Feedback, colors } from '../components/access';
import { DailyQuote } from '../components/daily-quote';
import { DailyMeditation, PopularMeditation, Welcome } from '../components/meditation-home';
import { dailyOrder, meditations } from '../data/meditations';
import { useSession } from '../storage/session';

export default function Home() {
  const { profile, signOut } = useSession();
  const [error, setError] = useState('');
  const [signingOut, setSigningOut] = useState(false);
  if (!profile) return <Redirect href="/login" />;

  async function leave() {
    setSigningOut(true);
    setError('');
    try {
      await signOut();
    } catch {
      setError('Não foi possível sair. Tente novamente.');
    } finally {
      setSigningOut(false);
    }
  }

  // O catálogo destaca uma prática popular e ordena as recomendações pela data do dispositivo.
  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ title: 'Entreato · Explorar' }} />
      <ScrollView contentContainerStyle={styles.frame}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Brand />
            <Pressable accessibilityRole="button" onPress={leave} disabled={signingOut} style={styles.signOut}>
              <Text style={styles.signOutText}>Sair da conta</Text>
            </Pressable>
          </View>
          <Feedback error>{error}</Feedback>
          <Welcome name={profile.name} />
          <Link href="/favoritos" style={styles.favorites}>Meus favoritos</Link>
          <PopularMeditation item={meditations[0]} />
          <DailyMeditation items={dailyOrder(new Date())} />
          <DailyQuote />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  frame: { alignItems: 'center', paddingHorizontal: 16, paddingTop: 12, paddingBottom: 28 },
  content: { width: '100%', maxWidth: 720, gap: 18 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  signOut: {
    minHeight: 44, justifyContent: 'center', paddingHorizontal: 10,
    borderWidth: 1, borderColor: colors.line, borderRadius: 10,
  },
  signOutText: { color: colors.accent, fontWeight: '700' },
  favorites: {
    alignSelf: 'flex-start', color: colors.accent, fontWeight: '700',
    backgroundColor: colors.paper, paddingHorizontal: 14, paddingVertical: 12,
    borderWidth: 1, borderColor: colors.line, borderRadius: 11, overflow: 'hidden',
  },
});
