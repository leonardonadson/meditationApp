import { useRef, useState } from 'react';

import { AccessField, AccessPage, Feedback, PrimaryAction } from '../components/access';
import { registerAccount, validateRegistration } from '../storage/accounts';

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
  const [fields, setFields] = useState(initialFields);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);
  const saving = useRef(false);

  function updateField(name, value) {
    setFields((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setMessage(null);
  }

  async function submit() {
    if (saving.current) return;
    const nextErrors = validateRegistration(fields);
    setErrors(nextErrors);
    setMessage(null);
    if (Object.keys(nextErrors).length) return;

    saving.current = true;
    setBusy(true);
    try {
      if (await registerAccount(fields)) {
        setFields(initialFields);
        setMessage({ text: 'Conta criada neste dispositivo.' });
      } else {
        setMessage({ error: true, text: 'Este usuário ou e-mail já está cadastrado.' });
      }
    } catch {
      setMessage({ error: true, text: 'Não foi possível salvar a conta. Tente novamente.' });
    } finally {
      saving.current = false;
      setBusy(false);
    }
  }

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
      <Feedback error={message?.error}>{message?.text}</Feedback>
      <PrimaryAction title={busy ? 'Criando conta…' : 'Cadastrar'} onPress={submit} disabled={busy} />
    </AccessPage>
  );
}
