import { Link, Stack } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useThemeStyles } from './theme';

export function SettingsPage({ title, backTo = '/ajustes', backLabel = 'Voltar para Ajustes', children }) {
  const styles = useThemeStyles(createStyles);
  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ title: `Entreato · ${title}` }} />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.frame}>
        <View style={styles.content}>
          <Link href={backTo} dismissTo style={styles.back}>{backLabel}</Link>
          <Text accessibilityRole="header" style={styles.title}>{title}</Text>
          {children}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (colors) => StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  frame: { alignItems: 'center', paddingHorizontal: 16, paddingTop: 10, paddingBottom: 24 },
  content: { width: '100%', maxWidth: 620, gap: 16 },
  back: { alignSelf: 'flex-start', paddingVertical: 12, color: colors.accent, fontWeight: '700' },
  title: { color: colors.ink, fontSize: 32, lineHeight: 38, fontWeight: '800' },
});
