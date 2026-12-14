import { createContext, useContext, useEffect, useState } from 'react';

import { authenticate, clearSession, loadSession, saveSession, updateAccount } from './accounts';

const SessionContext = createContext(null);

export function SessionProvider({ children }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function restore() {
      try {
        const saved = await loadSession();
        if (active) setProfile(saved);
      } catch {
        if (active) setProfile(null);
      } finally {
        if (active) setLoading(false);
      }
    }
    restore();
    return () => { active = false; };
  }, []);

  async function signIn(identity, password) {
    const account = await authenticate(identity, password);
    if (!account) return false;
    await saveSession(account.id);
    setProfile(account);
    return true;
  }

  async function signOut() {
    await clearSession();
    setProfile(null);
  }

  async function updateProfile(fields) {
    const updated = await updateAccount(profile.id, fields);
    if (updated) setProfile((current) => current?.id === updated.id ? updated : current);
    return updated;
  }

  return (
    <SessionContext.Provider value={{ profile, loading, signIn, signOut, updateProfile }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  return useContext(SessionContext);
}
