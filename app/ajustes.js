import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Link, Redirect } from 'expo-router';
import { useRef, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { Feedback, PrimaryAction } from '../components/access';
import { SettingsPage } from '../components/settings-page';
import { useThemeColors, useThemeStyles } from '../components/theme';
import { useSession } from '../storage/session';

const entries = [
  { href: '/configuracoes', icon: 'tune', label: 'Configurações', description: 'Conta e aparência' },
  { href: '/favoritos', icon: 'favorite-border', label: 'Meus favoritos', description: 'Meditações que você salvou' },
  { href: '/lembretes', icon: 'notifications-none', label: 'Lembretes diários', description: 'Preferência de horário' },
];

export default function SettingsMenu() {
  const { profile, signOut } = useSession();
  const styles = useThemeStyles(createStyles);
  const colors = useThemeColors();
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const pending = useRef(false);
  if (!profile) return <Redirect href="/login" />;

  function dismiss() {
    if (pending.current) return;
    setError('');
    setConfirming(false);
  }

  async function leave() {
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    setError('');
    try {
      // O contexto limpa a sessão e as rotas internas voltam a pedir login.
      await signOut();
    } catch {
      setError('Não foi possível sair. Tente novamente.');
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  return (
    <SettingsPage title="Ajustes" backTo="/home" backLabel="Voltar para Explorar">
      <View style={styles.profile}>
        <View style={styles.avatar}><MaterialIcons name="person-outline" size={28} color={colors.accent} /></View>
        <View style={styles.labels}>
          <Text style={styles.greeting}>Olá, {profile.name.split(/\s+/)[0]}!</Text>
          <Text style={styles.description}>@{profile.username}</Text>
        </View>
      </View>
      <View style={styles.menu}>
        {entries.map(({ href, icon, label, description }) => (
          <Link key={href} href={href} asChild>
            <Pressable accessibilityRole="link" accessibilityLabel={label} accessibilityHint={description} style={styles.entry}>
              <View style={styles.icon}><MaterialIcons name={icon} size={24} color={colors.accent} /></View>
              <View style={styles.labels}>
                <Text style={styles.label}>{label}</Text>
                <Text style={styles.description}>{description}</Text>
              </View>
              <MaterialIcons name="chevron-right" size={22} color={colors.text} />
            </Pressable>
          </Link>
        ))}
      </View>
      <Pressable accessibilityRole="button" onPress={() => setConfirming(true)} style={styles.entry}>
        <MaterialIcons name="logout" size={23} color={colors.error} />
        <Text style={styles.logout}>Sair da conta</Text>
      </Pressable>
      <Modal visible={confirming} transparent animationType="fade" onRequestClose={dismiss}>
        <View style={styles.overlay}>
          <View role="alertdialog" accessibilityViewIsModal aria-label="Sair da conta?" style={styles.dialog}>
            <Text accessibilityRole="header" style={styles.greeting}>Sair da conta?</Text>
            <Text style={styles.description}>Você poderá entrar novamente para acessar suas meditações salvas.</Text>
            <Feedback error>{error}</Feedback>
            <PrimaryAction title={busy ? 'Encerrando sessão…' : 'Sair'} onPress={leave} disabled={busy} />
            <Pressable accessibilityRole="button" onPress={dismiss} disabled={busy} style={styles.cancel}>
              <Text style={styles.cancelText}>Cancelar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SettingsPage>
  );
}

const createStyles = (colors) => StyleSheet.create({
  profile: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderRadius: 17, backgroundColor: colors.muted },
  avatar: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 26, backgroundColor: colors.paper },
  greeting: { color: colors.ink, fontSize: 22, lineHeight: 28, fontWeight: '800' },
  description: { color: colors.text, fontSize: 14, lineHeight: 20 },
  menu: { gap: 9 },
  entry: {
    flexDirection: 'row', alignItems: 'center', gap: 12, padding: 13, minHeight: 58,
    borderWidth: 1, borderColor: colors.line, borderRadius: 13, backgroundColor: colors.paper,
  },
  labels: { flex: 1, gap: 2 },
  icon: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', borderRadius: 10, backgroundColor: colors.muted },
  label: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  logout: { color: colors.error, fontSize: 16, fontWeight: '700' },
  overlay: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: 'rgba(12,22,17,0.52)' },
  dialog: { width: '100%', maxWidth: 420, borderRadius: 16, padding: 20, gap: 10, backgroundColor: colors.paper },
  cancel: { minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  cancelText: { color: colors.accent, fontWeight: '700' },
});
