import { Stack } from 'expo-router';
import { ActivityIndicator, StatusBar, StyleSheet, View } from 'react-native';

import { ThemeProvider, useAppTheme, useThemeColors, useThemeStyles } from '../components/theme';
import { SessionProvider, useSession } from '../storage/session';

function Routes() {
  const { loading } = useSession();
  const { darkMode, themeLoading } = useAppTheme();
  const colors = useThemeColors();
  const styles = useThemeStyles(createStyles);
  if (loading) {
    return <View style={styles.loading}><ActivityIndicator accessibilityLabel="Carregando" color={colors.accent} /></View>;
  }
  return (
    <View style={styles.root}>
      <StatusBar barStyle={darkMode ? 'light-content' : 'dark-content'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }} />
      {themeLoading && (
        <View style={[StyleSheet.absoluteFillObject, styles.loading]}>
          <ActivityIndicator accessibilityLabel="Carregando aparência" color={colors.accent} />
        </View>
      )}
    </View>
  );
}

export default function RootLayout() {
  return <SessionProvider><ThemeProvider><Routes /></ThemeProvider></SessionProvider>;
}

const createStyles = (colors) => StyleSheet.create({
  root: { flex: 1 },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
});
