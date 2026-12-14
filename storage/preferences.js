import AsyncStorage from '@react-native-async-storage/async-storage';

const themeKey = (id) => `@entreato/theme/${id}`;
const reminderKey = (id) => `@entreato/reminder/${id}`;

export async function loadDarkMode(id) {
  return await AsyncStorage.getItem(themeKey(id)) === 'dark';
}

export function saveDarkMode(id, enabled) {
  return AsyncStorage.setItem(themeKey(id), enabled ? 'dark' : 'light');
}

export async function loadReminder(id) {
  const saved = await AsyncStorage.getItem(reminderKey(id));
  return saved ? JSON.parse(saved) : { enabled: false, time: '19:00' };
}

export function saveReminder(id, reminder) {
  return AsyncStorage.setItem(reminderKey(id), JSON.stringify(reminder));
}
