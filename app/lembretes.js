import { Redirect } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, Switch, Text, View } from 'react-native';

import { AccessField, Feedback, PrimaryAction } from '../components/access';
import { SettingsPage } from '../components/settings-page';
import { useThemeColors, useThemeStyles } from '../components/theme';
import { loadReminder, saveReminder } from '../storage/preferences';
import { useSession } from '../storage/session';

function ReminderForm({ id }) {
  const styles = useThemeStyles(createStyles);
  const colors = useThemeColors();
  const [reminder, setReminder] = useState(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [revision, setRevision] = useState(0);
  const [saving, setSaving] = useState(false);
  const pending = useRef(false);

  useEffect(() => {
    let active = true;
    setError('');
    loadReminder(id).then((value) => {
      if (active) setReminder(value);
    }).catch(() => {
      if (active) setError('Não foi possível ler a preferência.');
    });
    return () => { active = false; };
  }, [id, revision]);

  async function save() {
    if (pending.current) return;
    setNotice('');
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(reminder.time)) {
      setError('Informe um horário no formato HH:MM.');
      return;
    }
    pending.current = true;
    setSaving(true);
    setError('');
    try {
      await saveReminder(id, reminder);
      setNotice('Preferência salva neste dispositivo.');
    } catch {
      setError('Não foi possível salvar a preferência.');
    } finally {
      pending.current = false;
      setSaving(false);
    }
  }

  if (!reminder) {
    return error ? (
      <>
        <Feedback error>{error}</Feedback>
        <PrimaryAction title="Tentar novamente" onPress={() => setRevision((current) => current + 1)} />
      </>
    ) : <ActivityIndicator accessibilityLabel="Carregando horário" color={colors.accent} />;
  }
  return (
    <View style={styles.card}>
      <Text style={styles.detail}>Escolha um horário para sua prática. A preferência fica salva neste dispositivo.</Text>
      <View style={styles.row}>
        <Text style={styles.label}>Lembrete diário</Text>
        <Switch
          accessibilityLabel="Lembrete diário" value={reminder.enabled} disabled={saving}
          onValueChange={(enabled) => { setNotice(''); setReminder({ ...reminder, enabled }); }}
          trackColor={{ true: colors.accent }}
        />
      </View>
      <AccessField
        label="Horário" placeholder="19:00" value={reminder.time} maxLength={5} editable={!saving}
        onChangeText={(time) => { setError(''); setNotice(''); setReminder({ ...reminder, time }); }}
      />
      <Feedback error>{error}</Feedback>
      <Feedback>{notice}</Feedback>
      <PrimaryAction title="Salvar preferência" onPress={save} disabled={saving} />
    </View>
  );
}

export default function Reminders() {
  const { profile } = useSession();
  if (!profile) return <Redirect href="/login" />;
  return <SettingsPage title="Lembretes diários"><ReminderForm key={profile.id} id={profile.id} /></SettingsPage>;
}

const createStyles = (colors) => StyleSheet.create({
  card: { padding: 16, borderWidth: 1, borderRadius: 14, gap: 12, borderColor: colors.line, backgroundColor: colors.paper },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 42, gap: 8 },
  label: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  detail: { color: colors.text, fontSize: 15, lineHeight: 21 },
});
