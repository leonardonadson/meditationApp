import { Link, Redirect, Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useThemeStyles } from '../../components/theme';
import { MeditationDetail } from '../../components/meditation-detail';
import { meditations } from '../../data/meditations';
import { useSession } from '../../storage/session';

export default function MeditationRoute() {
  const styles = useThemeStyles(createStyles);
  const { profile } = useSession();
  const { id, origem } = useLocalSearchParams();
  if (!profile) return <Redirect href="/login" />;
  const item = meditations.find((meditation) => meditation.id === id);
  const backLink = origem === 'favoritos' ? (
    <Link href="/favoritos" dismissTo style={styles.back}>Voltar para Favoritos</Link>
  ) : (
    <Link href="/home" dismissTo style={styles.back}>Voltar para Explorar</Link>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ title: item ? item.title : 'Meditação' }} />
      {item ? (
        <MeditationDetail key={`${profile.id}/${item.id}`} item={item} accountId={profile.id} backLink={backLink} />
      ) : (
        <View style={styles.empty}>
          {backLink}
          <Text accessibilityRole="header" style={styles.title}>Meditação indisponível</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const createStyles = (colors) => StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  empty: { width: '100%', maxWidth: 752, alignSelf: 'center', padding: 16, gap: 10 },
  back: { alignSelf: 'flex-start', paddingVertical: 12, color: colors.accent, fontWeight: '700' },
  title: { color: colors.ink, fontSize: 30, lineHeight: 36, fontWeight: '800' },
});
