import { Link, Redirect } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, Switch, Text, View } from 'react-native';

import { AccessField, Feedback, PrimaryAction } from '../components/access';
import { SettingsPage } from '../components/settings-page';
import { useAppTheme, useThemeColors, useThemeStyles } from '../components/theme';
import { validateAccountSettings } from '../storage/accounts';
import { loadAlerts, saveAlerts } from '../storage/preferences';
import { useSession } from '../storage/session';

function PreferenceSwitch({ label, value, onChange, disabled }) {
  const styles = useThemeStyles(createStyles);
  const colors = useThemeColors();
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Switch accessibilityLabel={label} value={value} onValueChange={onChange} disabled={disabled} trackColor={{ true: colors.accent }} />
    </View>
  );
}

function Appearance() {
  const { darkMode, changeTheme } = useAppTheme();
  const styles = useThemeStyles(createStyles);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const pending = useRef(false);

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
    <View style={styles.card}>
      <Text accessibilityRole="header" style={styles.heading}>Aparência</Text>
      <PreferenceSwitch label="Tema escuro" value={darkMode} onChange={updateTheme} disabled={saving} />
      <Feedback error>{error}</Feedback>
    </View>
  );
}

function AccountEditor({ profile, updateProfile }) {
  const styles = useThemeStyles(createStyles);
  const [fields, setFields] = useState({ name: profile.name, email: profile.email, password: '' });
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState(null);
  const [saving, setSaving] = useState(false);
  const pending = useRef(false);

  function change(field, value) {
    setFields((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setNotice(null);
  }

  async function save() {
    if (pending.current) return;
    setNotice(null);
    const validation = validateAccountSettings(fields);
    setErrors(validation);
    if (Object.keys(validation).length) return;

    pending.current = true;
    setSaving(true);
    try {
      const updated = await updateProfile(fields);
      if (!updated) {
        setErrors({ email: 'Este e-mail já está em uso.' });
        return;
      }
      setFields({ name: updated.name, email: updated.email, password: '' });
      setNotice({ text: 'Dados da conta salvos.' });
    } catch {
      setNotice({ error: true, text: 'Não foi possível salvar os dados da conta.' });
    } finally {
      pending.current = false;
      setSaving(false);
    }
  }

  return (
    <View style={styles.card}>
      <Text accessibilityRole="header" style={styles.heading}>Minha conta</Text>
      <Text style={styles.detail}>@{profile.username}</Text>
      {profile.id === 'demo' ? (
        <>
          <Text style={styles.label}>{profile.name}</Text>
          <Text style={styles.detail}>{profile.email}</Text>
          <Text style={styles.detail}>Use uma conta cadastrada para editar seus dados de acesso.</Text>
        </>
      ) : (
        <>
          <AccessField label="Nome" value={fields.name} error={errors.name} editable={!saving} maxLength={80} onChangeText={(value) => change('name', value)} />
          <AccessField label="E-mail" value={fields.email} error={errors.email} editable={!saving} maxLength={120}
            keyboardType="email-address" autoCapitalize="none" autoComplete="email" onChangeText={(value) => change('email', value)} />
          <AccessField label="Nova senha (opcional)" value={fields.password} error={errors.password} editable={!saving} maxLength={128}
            secureTextEntry autoComplete="new-password" onChangeText={(value) => change('password', value)} />
          <Feedback error={notice?.error}>{notice?.text}</Feedback>
          <PrimaryAction title="Salvar dados da conta" onPress={save} disabled={saving} />
        </>
      )}
    </View>
  );
}

function AlertSettings({ id }) {
  const styles = useThemeStyles(createStyles);
  const colors = useThemeColors();
  const [alerts, setAlerts] = useState(null);
  const [error, setError] = useState('');
  const [revision, setRevision] = useState(0);
  const [saving, setSaving] = useState(false);
  const pending = useRef(false);

  useEffect(() => {
    let active = true;
    setError('');
    loadAlerts(id).then((saved) => {
      if (active) setAlerts(saved);
    }).catch(() => {
      if (active) setError('Não foi possível carregar as preferências de alertas.');
    });
    return () => { active = false; };
  }, [id, revision]);

  async function update(field, value) {
    if (pending.current) return;
    pending.current = true;
    setSaving(true);
    setError('');
    const next = { ...alerts, [field]: value };
    try {
      await saveAlerts(id, next);
      setAlerts(next);
    } catch {
      setError('Não foi possível salvar o ajuste.');
    } finally {
      pending.current = false;
      setSaving(false);
    }
  }

  return (
    <View style={styles.card}>
      <Text accessibilityRole="header" style={styles.heading}>Preferências de alertas</Text>
      {alerts ? (
        <>
          <PreferenceSwitch label="Novidades do catálogo" value={alerts.news} onChange={(value) => update('news', value)} disabled={saving} />
          <PreferenceSwitch label="Promoções" value={alerts.promotions} onChange={(value) => update('promotions', value)} disabled={saving} />
          <Link href="/lembretes" style={styles.link}>Ajustar lembrete diário</Link>
        </>
      ) : error ? (
        <PrimaryAction title="Tentar novamente" onPress={() => setRevision((current) => current + 1)} />
      ) : <ActivityIndicator accessibilityLabel="Carregando alertas" color={colors.accent} />}
      <Feedback error>{error}</Feedback>
    </View>
  );
}

export default function AccountSettings() {
  const { profile, updateProfile } = useSession();
  const styles = useThemeStyles(createStyles);
  if (!profile) return <Redirect href="/login" />;

  return (
    <SettingsPage title="Configurações">
      <Appearance />
      <AccountEditor key={profile.id} profile={profile} updateProfile={updateProfile} />
      <AlertSettings key={`alerts-${profile.id}`} id={profile.id} />
      <Link href="/favoritos" style={styles.link}>Gerenciar favoritos</Link>
    </SettingsPage>
  );
}

const createStyles = (colors) => StyleSheet.create({
  card: { backgroundColor: colors.paper, borderColor: colors.line, borderWidth: 1, borderRadius: 14, padding: 16, gap: 6 },
  heading: { color: colors.ink, fontSize: 20, fontWeight: '800', marginBottom: 6 },
  label: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  detail: { color: colors.text, fontSize: 15 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 42 },
  link: { color: colors.accent, fontWeight: '700', paddingVertical: 12, alignSelf: 'flex-start' },
});
