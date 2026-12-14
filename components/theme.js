import { createContext, useContext, useEffect, useMemo, useState } from 'react';

import { useSession } from '../storage/session';
import { loadDarkMode, saveDarkMode } from '../storage/preferences';

const ThemeContext = createContext(null);

export const lightColors = {
  ink: '#172e26',
  text: '#385148',
  accent: '#245341',
  onAccent: '#ffffff',
  line: '#c7d7cb',
  paper: '#fffdf8',
  background: '#edf3e9',
  muted: '#e3eddf',
  error: '#9f2828',
};

const darkColors = {
  ink: '#ebf3ed',
  text: '#bdcfc5',
  accent: '#a2d4bb',
  onAccent: '#182a22',
  line: '#40584d',
  paper: '#25362e',
  background: '#1a281f',
  muted: '#30453a',
  error: '#ffaea9',
};

export function ThemeProvider({ children }) {
  const { profile } = useSession();
  const id = profile?.id;
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    if (!id) {
      setTheme(null);
      return;
    }
    let active = true;
    async function restore() {
      const dark = await loadDarkMode(id).catch(() => false);
      if (active) setTheme({ id, dark });
    }
    restore();
    return () => { active = false; };
  }, [id]);

  const themeLoading = Boolean(id && theme?.id !== id);
  const darkMode = Boolean(id && theme?.id === id && theme.dark);

  async function changeTheme(dark) {
    await saveDarkMode(id, dark);
    setTheme((current) => current?.id === id ? { id, dark } : current);
  }

  return (
    <ThemeContext.Provider value={{ darkMode, themeLoading, changeTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useAppTheme() {
  return useContext(ThemeContext);
}

export function useThemeColors() {
  return useAppTheme().darkMode ? darkColors : lightColors;
}

export function useThemeStyles(createStyles) {
  const colors = useThemeColors();
  return useMemo(() => createStyles(colors), [createStyles, colors]);
}
