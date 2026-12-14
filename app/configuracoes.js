import { Redirect } from 'expo-router';
import { useRef, useState } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';

import { Feedback } from '../components/access';
import { SettingsPage } from '../components/settings-page';
import { useThemeColors, useThemeStyles } from '../components/theme';
import { useSession } from '../storage/session';

export default function AccountSettings() {
  const { profile, darkMode, changeTheme } = useSession();
  const styles = useThemeStyles(createStyles);
  const colors = useThemeColors();
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const pending = useRef(false);
  if (!profile) return <Redirect href="/login" />;

  async function updateTheme(enabled) {
    if (pending.current) return;
    pending.current = true;
    setSaving(true);
    setError('');
    try {
      await changeTheme(enabled);
    } catch {
      setError('Não foi possível salvar a aparência.');
    } finally {
      pending.current = false;
      setSaving(false);
    }
  }

  return (
    <SettingsPage title="Configurações">
      <View style={styles.card}>
        <Text accessibilityRole="header" style={styles.heading}>Minha conta</Text>
        <Text style={styles.label}>{profile.name}</Text>
        <Text style={styles.detail}>@{profile.username}</Text>
        <Text style={styles.detail}>{profile.email}</Text>
      </View>
      <View style={styles.card}>
        <Text accessibilityRole="header" style={styles.heading}>Aparência</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Tema escuro</Text>
          <Switch accessibilityLabel="Tema escuro" value={darkMode} onValueChange={updateTheme} disabled={saving} trackColor={{ true: colors.accent }} />
        </View>
      </View>
      <Feedback error>{error}</Feedback>
    </SettingsPage>
  );
}

const createStyles = (colors) => StyleSheet.create({
  card: { backgroundColor: colors.paper, borderColor: colors.line, borderWidth: 1, borderRadius: 14, padding: 16, gap: 6 },
  heading: { color: colors.ink, fontSize: 20, fontWeight: '800', marginBottom: 6 },
  label: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  detail: { color: colors.text, fontSize: 15 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 42 },
});
