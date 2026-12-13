import { Link, Redirect, useRouter } from 'expo-router';
import { useRef, useState } from 'react';

import { AccessField, AccessPage, Feedback, PrimaryAction, accessLink } from '../components/access';
import { registerAccount, validateRegistration } from '../storage/accounts';
import { useSession } from '../storage/session';

const initialFields = { name: '', username: '', email: '', age: '', country: '', password: '' };
const fieldsConfig = [
  ['name', 'Nome', { autoComplete: 'name', autoCapitalize: 'words', maxLength: 80 }],
  ['username', 'Usuário', { autoComplete: 'username-new', maxLength: 30 }],
  ['email', 'E-mail', { autoComplete: 'email', keyboardType: 'email-address', maxLength: 120 }],
  ['age', 'Idade', { keyboardType: 'number-pad', maxLength: 3 }],
  ['country', 'País', { autoCapitalize: 'words', maxLength: 70 }],
  ['password', 'Senha', { autoComplete: 'new-password', secureTextEntry: true, maxLength: 128 }],
];

export default function Signup() {
  const router = useRouter();
  const { profile } = useSession();
  const [fields, setFields] = useState(initialFields);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const saving = useRef(false);

  function updateField(name, value) {
    setFields((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setError('');
  }

  async function submit() {
    if (saving.current) return;
    const nextErrors = validateRegistration(fields);
    setErrors(nextErrors);
    setError('');
    if (Object.keys(nextErrors).length) return;

    saving.current = true;
    setBusy(true);
    try {
      if (await registerAccount(fields)) {
        router.replace({ pathname: '/login', params: { registered: '1' } });
      } else {
        setError('Este usuário ou e-mail já está cadastrado.');
      }
    } catch {
      setError('Não foi possível salvar a conta. Tente novamente.');
    } finally {
      saving.current = false;
      setBusy(false);
    }
  }

  if (profile) return <Redirect href="/home" />;
  return (
    <AccessPage title="Criar uma conta" description="Tenha suas práticas de meditação em um só lugar.">
      {fieldsConfig.map(([name, label, options]) => (
        <AccessField
          key={name}
          label={label}
          value={fields[name]}
          error={errors[name]}
          onChangeText={(value) => updateField(name, value)}
          editable={!busy}
          autoCapitalize="none"
          autoCorrect={false}
          onSubmitEditing={name === 'password' ? submit : undefined}
          {...options}
        />
      ))}
      <Feedback error>{error}</Feedback>
      <PrimaryAction title={busy ? 'Criando conta…' : 'Cadastrar'} onPress={submit} disabled={busy} />
      {!busy && <Link replace href="/login" style={accessLink}>Já tenho conta</Link>}
    </AccessPage>
  );
}
