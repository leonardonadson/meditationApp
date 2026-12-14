import { Link } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { useThemeStyles } from './theme';

const exerciseHref = ({ id }) => ({ pathname: '/meditacao/[id]', params: { id } });
export const metadata = ({ theme, minutes }) => `${theme} · ${minutes} min`;

export function MeditationCard({ item, fromFavorites = false }) {
  const styles = useThemeStyles(createStyles);
  const href = exerciseHref(item);
  if (fromFavorites) href.params.origem = 'favoritos';
  return (
    <Link href={href} asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`${item.title}, ${metadata(item)}`}
        style={StyleSheet.flatten([styles.card, fromFavorites ? styles.favoriteCard : styles.dailyCard])}
      >
        <Image source={item.image} style={fromFavorites ? styles.favoriteImage : styles.dailyImage} />
        <View style={fromFavorites ? styles.favoriteBody : styles.dailyBody}>
          <Text style={styles.label}>{metadata(item)}</Text>
          <Text style={styles.dailyTitle}>{item.title}</Text>
        </View>
      </Pressable>
    </Link>
  );
}

export function Welcome({ name }) {
  const styles = useThemeStyles(createStyles);
  return (
    <View style={styles.welcome}>
      <Text accessibilityRole="header" style={styles.greeting}>Olá, {name.split(/\s+/)[0]}!</Text>
      <Text style={styles.body}>Escolha uma prática para o tempo que você tem hoje.</Text>
    </View>
  );
}

export function PopularMeditation({ item }) {
  const styles = useThemeStyles(createStyles);
  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={styles.sectionTitle}>Meditações populares</Text>
      <View style={styles.card}>
        <Image source={item.image} style={styles.heroImage} />
        <View style={styles.cardBody}>
          <Text style={styles.label}>{metadata(item)}</Text>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.body}>{item.description}</Text>
          <Link href={exerciseHref(item)} style={styles.detailLink}>Ver meditação</Link>
        </View>
      </View>
    </View>
  );
}

// As recomendações usam uma lista horizontal para manter os cartões legíveis em telas estreitas.
export function DailyMeditation({ items }) {
  const styles = useThemeStyles(createStyles);
  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={styles.sectionTitle}>Meditações do dia</Text>
      <ScrollView horizontal contentContainerStyle={styles.carousel} showsHorizontalScrollIndicator>
        {items.map((item) => <MeditationCard key={item.id} item={item} />)}
      </ScrollView>
    </View>
  );
}

const createStyles = (colors) => StyleSheet.create({
  welcome: { gap: 5, marginBottom: 2 },
  greeting: { color: colors.ink, fontSize: 34, lineHeight: 40, fontWeight: '800' },
  body: { color: colors.text, fontSize: 15, lineHeight: 21 },
  section: { gap: 10 },
  sectionTitle: { color: colors.ink, fontSize: 22, lineHeight: 28, fontWeight: '700' },
  card: {
    backgroundColor: colors.paper, borderWidth: 1, borderColor: colors.line,
    borderRadius: 18, overflow: 'hidden',
  },
  heroImage: { width: '100%', height: 160, backgroundColor: colors.muted },
  cardBody: { padding: 15, gap: 5 },
  label: { color: colors.accent, fontWeight: '700', fontSize: 13, lineHeight: 18 },
  cardTitle: { color: colors.ink, fontSize: 22, lineHeight: 27, fontWeight: '700' },
  detailLink: {
    alignSelf: 'flex-start', color: colors.onAccent, backgroundColor: colors.accent, fontWeight: '700',
    fontSize: 15, marginTop: 5, paddingHorizontal: 14, paddingVertical: 12, borderRadius: 10,
    overflow: 'hidden',
  },
  carousel: { gap: 10, paddingBottom: 6 },
  dailyCard: { width: 159 },
  dailyImage: { height: 77, width: '100%', backgroundColor: colors.muted },
  dailyBody: { padding: 9, gap: 3 },
  favoriteCard: { flexDirection: 'row', alignItems: 'center' },
  favoriteImage: { width: 100, height: 82, backgroundColor: colors.muted },
  favoriteBody: { flex: 1, padding: 12, gap: 4 },
  dailyTitle: { color: colors.ink, fontSize: 15, fontWeight: '700', lineHeight: 19 },
});
