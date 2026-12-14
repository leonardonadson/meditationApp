import { Stack } from 'expo-router';
import { ActivityIndicator, StatusBar, StyleSheet, View } from 'react-native';

import { useThemeColors, useThemeStyles } from '../components/theme';
import { SessionProvider, useSession } from '../storage/session';

function Routes() {
  const { loading, darkMode } = useSession();
  const colors = useThemeColors();
  const styles = useThemeStyles(createStyles);
  if (loading) {
    return <View style={styles.loading}><ActivityIndicator accessibilityLabel="Carregando" color={colors.accent} /></View>;
  }
  return (
    <>
      <StatusBar barStyle={darkMode ? 'light-content' : 'dark-content'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }} />
    </>
  );
}

export default function RootLayout() {
  return <SessionProvider><Routes /></SessionProvider>;
}

const createStyles = (colors) => StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
});
