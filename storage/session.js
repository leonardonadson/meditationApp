import { createContext, useContext, useEffect, useState } from 'react';

import { authenticate, clearSession, loadSession, saveSession } from './accounts';
import { loadDarkMode, saveDarkMode } from './preferences';

const SessionContext = createContext(null);

export function SessionProvider({ children }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    let active = true;
    async function restore() {
      try {
        const saved = await loadSession();
        const dark = saved ? await loadDarkMode(saved.id).catch(() => false) : false;
        if (active) {
          setTheme(saved ? { id: saved.id, dark } : null);
          setProfile(saved);
        }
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
    const dark = await loadDarkMode(account.id).catch(() => false);
    await saveSession(account.id);
    setTheme({ id: account.id, dark });
    setProfile(account);
    return true;
  }

  async function signOut() {
    await clearSession();
    setProfile(null);
    setTheme(null);
  }

  async function changeTheme(dark) {
    await saveDarkMode(profile.id, dark);
    setTheme({ id: profile.id, dark });
  }

  const darkMode = theme !== null && theme.id === profile?.id && theme.dark;

  return (
    <SessionContext.Provider value={{ profile, loading, signIn, signOut, darkMode, changeTheme }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  return useContext(SessionContext);
}
