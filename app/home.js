import { Redirect } from 'expo-router';
import { useState } from 'react';

import { AccessPage, Feedback, PrimaryAction } from '../components/access';
import { useSession } from '../storage/session';

export default function Home() {
  const { profile, signOut } = useSession();
  const [error, setError] = useState('');
  if (!profile) return <Redirect href="/login" />;

  return (
    <AccessPage title={`Olá, ${profile.name.split(/\s+/)[0]}!`} description="Sua sessão está aberta.">
      <Feedback error>{error}</Feedback>
      <PrimaryAction title="Sair da conta" onPress={() => signOut().catch(() => setError('Tente sair novamente.'))} />
    </AccessPage>
  );
}
