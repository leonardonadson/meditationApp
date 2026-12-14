import { useMemo } from 'react';

import { useSession } from '../storage/session';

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

export function useThemeColors() {
  return useSession().darkMode ? darkColors : lightColors;
}

export function useThemeStyles(createStyles) {
  const colors = useThemeColors();
  return useMemo(() => createStyles(colors), [createStyles, colors]);
}
