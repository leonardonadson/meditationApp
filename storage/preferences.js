import AsyncStorage from '@react-native-async-storage/async-storage';

const themeKey = (id) => `@entreato/theme/${id}`;
const reminderKey = (id) => `@entreato/reminder/${id}`;
const alertsKey = (id) => `@entreato/alerts/${id}`;

export async function loadDarkMode(id) {
  return await AsyncStorage.getItem(themeKey(id)) === 'dark';
}

export function saveDarkMode(id, enabled) {
  return AsyncStorage.setItem(themeKey(id), enabled ? 'dark' : 'light');
}

export async function loadReminder(id) {
  const saved = await AsyncStorage.getItem(reminderKey(id));
  if (!saved) return { enabled: false, reminders: [] };
  const settings = JSON.parse(saved);
  if (Array.isArray(settings.reminders)) return settings;
  return {
    enabled: settings.enabled,
    reminders: [{ id: `daily-${settings.time}`, time: settings.time }],
  };
}

export function saveReminder(id, reminder) {
  return AsyncStorage.setItem(reminderKey(id), JSON.stringify(reminder));
}

export async function loadAlerts(id) {
  const saved = await AsyncStorage.getItem(alertsKey(id));
  return saved ? JSON.parse(saved) : { news: false, promotions: false };
}

export function saveAlerts(id, alerts) {
  return AsyncStorage.setItem(alertsKey(id), JSON.stringify(alerts));
}
