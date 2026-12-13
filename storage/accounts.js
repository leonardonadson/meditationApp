import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';

const accountKey = '@entreato/accounts';
const sessionKey = '@entreato/session';
const demoProfile = {
  id: 'demo',
  name: 'Lia Costa',
  username: 'demo',
  email: 'demo@exemplo.com',
  age: 26,
  country: 'Brasil',
};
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
  const locks = globalThis.navigator?.locks;
  const save = () => saveAccount(fields, username, email, salt, digest);
  return locks ? locks.request(accountKey, save) : save();
}

async function saveAccount(fields, username, email, salt, digest) {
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

export async function authenticate(identity, password) {
  const login = normalize(identity);
  if ((login === demoProfile.username || login === demoProfile.email) && password === 'demo123') {
    return demoProfile;
  }
  const record = (await readAccounts()).find(
    (account) => account.email === login || account.username === login,
  );
  if (!record) return null;
  const { salt, digest, ...profile } = record;
  return await passwordDigest(password, salt) === digest ? profile : null;
}

export async function loadSession() {
  const id = await AsyncStorage.getItem(sessionKey);
  if (!id) return null;
  if (id === demoProfile.id) return demoProfile;
  const account = (await readAccounts()).find((record) => record.id === id);
  if (!account) return null;
  const { name, username, email, age, country } = account;
  return { id, name, username, email, age, country };
}

export function saveSession(id) {
  return AsyncStorage.setItem(sessionKey, id);
}

export function clearSession() {
  return AsyncStorage.removeItem(sessionKey);
}
