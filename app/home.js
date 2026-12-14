import { Link, Redirect, Stack } from 'expo-router';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Brand } from '../components/access';
import { DailyQuote } from '../components/daily-quote';
import { DailyMeditation, PopularMeditation, Welcome } from '../components/meditation-home';
import { useThemeColors, useThemeStyles } from '../components/theme';
import { dailyOrder, meditations } from '../data/meditations';
import { useSession } from '../storage/session';

export default function Home() {
  const { profile } = useSession();
  const colors = useThemeColors();
  const styles = useThemeStyles(createStyles);
  if (!profile) return <Redirect href="/login" />;

  // O catálogo destaca uma prática popular e ordena as recomendações pela data do dispositivo.
  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ title: 'Entreato · Explorar' }} />
      <ScrollView contentContainerStyle={styles.frame}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Brand />
            <Link href="/ajustes" asChild>
              <Pressable accessibilityRole="link" accessibilityLabel="Abrir menu de ajustes" style={styles.settings}>
                <MaterialIcons name="settings" size={21} color={colors.accent} />
                <Text style={styles.settingsText}>Ajustes</Text>
              </Pressable>
            </Link>
          </View>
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

const createStyles = (colors) => StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  frame: { alignItems: 'center', paddingHorizontal: 16, paddingTop: 12, paddingBottom: 28 },
  content: { width: '100%', maxWidth: 720, gap: 18 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  settings: {
    minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 7, paddingHorizontal: 12,
    borderWidth: 1, borderColor: colors.line, borderRadius: 10,
  },
  settingsText: { color: colors.accent, fontWeight: '700' },
  favorites: {
    alignSelf: 'flex-start', color: colors.accent, fontWeight: '700',
    backgroundColor: colors.paper, paddingHorizontal: 14, paddingVertical: 12,
    borderWidth: 1, borderColor: colors.line, borderRadius: 11, overflow: 'hidden',
  },
});
