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
const validEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export function validateAccountSettings({ name, email, password }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Informe seu nome.';
  if (!validEmail(email)) errors.email = 'Informe um e-mail válido.';
  if (password !== '' && password.trim().length < 6) errors.password = 'Use pelo menos 6 caracteres.';
  return errors;
}

export function validateRegistration(fields) {
  const errors = {};
  if (!fields.name.trim()) errors.name = 'Informe seu nome.';
  if (!/^[\p{L}\p{N}_.-]{3,30}$/u.test(fields.username.trim())) {
    errors.username = 'Use de 3 a 30 letras, números, pontos ou traços.';
  }
  if (!validEmail(fields.email)) errors.email = 'Informe um e-mail válido.';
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

let pendingWrite = Promise.resolve();

function writeAccounts(write) {
  const locks = globalThis.navigator?.locks;
  if (locks) return locks.request(accountKey, write);
  const result = pendingWrite.then(write);
  pendingWrite = result.catch(() => {});
  return result;
}

// O armazenamento do laboratório é local e mantém o resumo da senha.
export async function registerAccount(fields) {
  const username = normalize(fields.username);
  const email = normalize(fields.email);
  const salt = Crypto.randomUUID();
  const digest = await passwordDigest(fields.password, salt);
  return writeAccounts(() => saveAccount(fields, username, email, salt, digest));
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

export async function updateAccount(id, fields) {
  if (id === demoProfile.id) throw new Error('A conta de demonstração mantém seus dados de acesso.');
  const email = normalize(fields.email);
  const salt = fields.password ? Crypto.randomUUID() : null;
  const credentials = salt ? { salt, digest: await passwordDigest(fields.password, salt) } : {};

  // O ID continua o mesmo e mantém os favoritos, o tema e os lembretes da conta.
  return writeAccounts(async () => {
    const accounts = await readAccounts();
    const current = accounts.find((account) => account.id === id);
    if (!current) throw new Error('Conta indisponível.');
    if (email === demoProfile.email || accounts.some((account) => account.id !== id && account.email === email)) {
      return null;
    }
    const stored = { ...current, name: fields.name.trim(), email, ...credentials };
    await AsyncStorage.setItem(accountKey, JSON.stringify(accounts.map((account) => account.id === id ? stored : account)));
    const { salt: _, digest: __, ...profile } = stored;
    return profile;
  });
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
