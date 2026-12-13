import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';

const accountKey = '@entreato/accounts';
export const normalize = (value) => value.trim().toLowerCase();

export function validateRegistration(fields) {
  const errors = {};
  if (!fields.name.trim()) errors.name = 'Informe seu nome.';
  if (!/^[\p{L}\p{N}_.-]{3,30}$/u.test(fields.username.trim())) {
    errors.username = 'Use de 3 a 30 letras, números, pontos ou traços.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) errors.email = 'Informe um e-mail válido.';
  if (fields.password.trim().length < 6) errors.password = 'Use pelo menos 6 caracteres.';
  const age = Number(fields.age.trim());
  if (!/^\d+$/.test(fields.age.trim()) || age < 1 || age > 120) {
    errors.age = 'Informe uma idade de 1 a 120.';
  }
  if (!fields.country.trim()) errors.country = 'Informe seu país.';
  return errors;
}

async function readAccounts() {
  const saved = await AsyncStorage.getItem(accountKey);
  return saved ? JSON.parse(saved) : [];
}

function passwordDigest(password, salt) {
  return Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, salt + ':' + password);
}

// O armazenamento do laboratório é local e mantém o resumo da senha.
export async function registerAccount(fields) {
  const username = normalize(fields.username);
  const email = normalize(fields.email);
  const salt = Crypto.randomUUID();
  const digest = await passwordDigest(fields.password, salt);
  const accounts = await readAccounts();
  if (username === 'demo' || email === 'demo@exemplo.com' ||
      accounts.some((account) => account.username === username || account.email === email)) {
    return false;
  }

  const profile = {
    id: Crypto.randomUUID(),
    name: fields.name.trim(),
    username,
    email,
    age: Number(fields.age.trim()),
    country: fields.country.trim(),
  };
  await AsyncStorage.setItem(accountKey, JSON.stringify([...accounts, { ...profile, salt, digest }]));
  return true;
}
