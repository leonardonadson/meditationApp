import { Link, Redirect, Stack, useLocalSearchParams } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '../../components/access';
import { metadata } from '../../components/meditation-home';
import { meditations } from '../../data/meditations';
import { useSession } from '../../storage/session';

export default function MeditationDetail() {
  const { profile } = useSession();
  const { id } = useLocalSearchParams();
  if (!profile) return <Redirect href="/login" />;
  const item = meditations.find((meditation) => meditation.id === id);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ title: item ? item.title : 'Meditação' }} />
      <ScrollView contentContainerStyle={styles.frame}>
        <View style={styles.content}>
          <Link href="/home" dismissTo style={styles.back}>Voltar para Explorar</Link>
          {item ? (
            <>
              <Image source={item.image} style={styles.image} />
              <Text style={styles.label}>{metadata(item)}</Text>
              <Text accessibilityRole="header" style={styles.title}>{item.title}</Text>
              <Text style={styles.body}>{item.description}</Text>
              <Text accessibilityRole="header" style={styles.section}>Como praticar</Text>
              {item.steps.map((step, index) => (
                <Text key={step} style={styles.body}>{index + 1}. {step}</Text>
              ))}
            </>
          ) : (
            <Text accessibilityRole="header" style={styles.title}>Meditação indisponível</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  frame: { alignItems: 'center', padding: 16, paddingBottom: 30 },
  content: { width: '100%', maxWidth: 720, gap: 10 },
  back: { alignSelf: 'flex-start', paddingVertical: 12, color: colors.accent, fontWeight: '700' },
  image: { width: '100%', height: 205, borderRadius: 17, backgroundColor: colors.muted },
  label: { color: colors.accent, fontSize: 14, fontWeight: '700' },
  title: { color: colors.ink, fontSize: 30, lineHeight: 36, fontWeight: '800' },
  section: { color: colors.ink, fontSize: 22, lineHeight: 28, fontWeight: '700', marginTop: 8 },
  body: { color: colors.text, fontSize: 16, lineHeight: 23 },
});
