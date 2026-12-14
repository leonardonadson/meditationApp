import { Link, Redirect, Stack, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Feedback, PrimaryAction } from '../components/access';
import { MeditationCard } from '../components/meditation-home';
import { useThemeColors, useThemeStyles } from '../components/theme';
import { meditations } from '../data/meditations';
import { loadFavoriteIds } from '../storage/favorites';
import { useSession } from '../storage/session';

const meditationIds = meditations.map((item) => item.id);

function FavoritesList({ accountId }) {
  const colors = useThemeColors();
  const styles = useThemeStyles(createStyles);
  const [items, setItems] = useState(null);
  const [error, setError] = useState(false);
  const [revision, setRevision] = useState(0);

  // Retornar do detalhe relê os favoritos para refletir inclusões e remoções.
  useFocusEffect(useCallback(() => {
    let active = true;
    setItems(null);
    setError(false);

    async function load() {
      try {
        const ids = await loadFavoriteIds(accountId, meditationIds);
        if (active) setItems(meditations.filter((item) => ids.includes(item.id)));
      } catch {
        if (active) setError(true);
      }
    }

    load();
    return () => { active = false; };
  }, [accountId, revision]));

  if (error) {
    return (
      <>
        <Feedback error>Não foi possível ler os favoritos deste dispositivo.</Feedback>
        <PrimaryAction title="Tentar novamente" onPress={() => setRevision((current) => current + 1)} />
      </>
    );
  }
  if (items === null) {
    return <ActivityIndicator accessibilityLabel="Carregando favoritos" color={colors.accent} />;
  }
  if (!items.length) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyTitle}>Sua lista está vazia</Text>
        <Text style={styles.body}>Abra uma meditação em Explorar e toque em Adicionar aos favoritos.</Text>
      </View>
    );
  }
  return items.map((item) => <MeditationCard key={item.id} item={item} fromFavorites />);
}

export default function Favorites() {
  const { profile } = useSession();
  const styles = useThemeStyles(createStyles);
  if (!profile) return <Redirect href="/login" />;

  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ title: 'Entreato · Meus favoritos' }} />
      <ScrollView contentContainerStyle={styles.frame}>
        <View style={styles.content}>
          <Link href="/home" dismissTo style={styles.back}>Voltar para Explorar</Link>
          <Text accessibilityRole="header" style={styles.title}>Meus favoritos</Text>
          <FavoritesList key={profile.id} accountId={profile.id} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (colors) => StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  frame: { alignItems: 'center', padding: 16 },
  content: { width: '100%', maxWidth: 720, gap: 14 },
  back: { alignSelf: 'flex-start', paddingVertical: 12, color: colors.accent, fontWeight: '700' },
  title: { color: colors.ink, fontSize: 30, lineHeight: 36, fontWeight: '800' },
  empty: { padding: 16, gap: 7, borderWidth: 1, borderColor: colors.line, borderRadius: 14, backgroundColor: colors.paper },
  emptyTitle: { color: colors.ink, fontSize: 17, fontWeight: '700' },
  body: { color: colors.text, fontSize: 15, lineHeight: 22 },
});
