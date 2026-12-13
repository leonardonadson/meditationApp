import AsyncStorage from '@react-native-async-storage/async-storage';

// Cada prática usa sua própria chave para evitar que gravações concorrentes
// sobrescrevam outros favoritos ou misturem contas.
const favoriteKey = (accountId, meditationId) =>
  `@entreato/favorites/${accountId}/${meditationId}`;

export async function isFavorite(accountId, meditationId) {
  return await AsyncStorage.getItem(favoriteKey(accountId, meditationId)) === '1';
}

export function saveFavorite(accountId, meditationId, favorite) {
  const key = favoriteKey(accountId, meditationId);
  return favorite ? AsyncStorage.setItem(key, '1') : AsyncStorage.removeItem(key);
}
