import { Redirect } from 'expo-router';

import { useSession } from '../storage/session';

export default function Index() {
  const { profile } = useSession();
  return <Redirect href={profile ? '/home' : '/login'} />;
}
