import { Link, Redirect, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, Text } from 'react-native';

import { AccessField, AccessPage, Feedback, PrimaryAction, accessLink } from '../components/access';
import { useSession } from '../storage/session';

export default function Login() {
  const { registered } = useLocalSearchParams();
  const [identity, setIdentity] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const submitting = useRef(false);
  const { profile, signIn } = useSession();

  async function enter(login, secret) {
    if (submitting.current) return;
    if (!login.trim() || !secret.trim()) {
      setError('Informe seu e-mail ou usuário e sua senha.');
      return;
    }
    submitting.current = true;
    setBusy(true);
    setError('');
    try {
      if (!await signIn(login, secret)) setError('E-mail, usuário ou senha incorretos.');
    } catch {
      setError('Não foi possível entrar. Tente novamente.');
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }

  if (profile) return <Redirect href="/home" />;
  return (
    <AccessPage title="Entrar" description="Encontre um momento para a sua prática.">
      {registered === '1' && <Feedback>Conta criada. Entre para continuar.</Feedback>}
      <AccessField
        label="E-mail ou usuário"
        value={identity}
        onChangeText={(value) => { setIdentity(value); setError(''); }}
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="username"
        maxLength={120}
        editable={!busy}
      />
      <AccessField
        label="Senha"
        value={password}
        onChangeText={(value) => { setPassword(value); setError(''); }}
        secureTextEntry
        autoComplete="current-password"
        maxLength={128}
        editable={!busy}
        onSubmitEditing={() => enter(identity, password)}
      />
      <Feedback error>{error}</Feedback>
      <PrimaryAction title={busy ? 'Entrando…' : 'Entrar'} onPress={() => enter(identity, password)} disabled={busy} />
      {!busy && (
        <>
          <Link replace href="/signup" style={accessLink}>Criar uma conta</Link>
          <Pressable accessibilityRole="button" onPress={() => enter('demo', 'demo123')}>
            <Text style={accessLink}>Entrar com conta de demonstração</Text>
          </Pressable>
        </>
      )}
    </AccessPage>
  );
}
