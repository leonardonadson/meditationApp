import { Stack } from 'expo-router';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { colors } from '../components/access';
import { SessionProvider, useSession } from '../storage/session';

function Routes() {
  const { loading } = useSession();
  if (loading) {
    return <View style={styles.loading}><ActivityIndicator accessibilityLabel="Carregando" color={colors.accent} /></View>;
  }
  return <Stack screenOptions={{ headerShown: false }} />;
}

export default function RootLayout() {
  return <SessionProvider><Routes /></SessionProvider>;
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
});
