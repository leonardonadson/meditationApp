import { Redirect } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { Calendar, LocaleConfig } from 'react-native-calendars';

import { AccessField, Feedback, PrimaryAction } from '../components/access';
import { ReminderTimePicker } from '../components/reminder-time-picker';
import { SettingsPage } from '../components/settings-page';
import { useThemeColors, useThemeStyles } from '../components/theme';
import { loadReminder } from '../storage/preferences';
import { permissionMessage, testReminder, updateReminders } from '../storage/reminders';
import { useSession } from '../storage/session';

LocaleConfig.locales['pt-BR'] = {
  monthNames: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'],
  dayNames: ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'],
  dayNamesShort: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
  today: 'Hoje',
};
LocaleConfig.defaultLocale = 'pt-BR';

const validTime = /^([01]\d|2[0-3]):[0-5]\d$/;
const pad = (number) => String(number).padStart(2, '0');
const localDate = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
const dateLabel = (date) => date.split('-').reverse().join('/');

function ReminderForm({ id }) {
  const styles = useThemeStyles(createStyles);
  const colors = useThemeColors();
  const [settings, setSettings] = useState(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [revision, setRevision] = useState(0);
  const [saving, setSaving] = useState(false);
  const pending = useRef(false);

  useEffect(() => {
    let active = true;
    setError('');
    loadReminder(id).then((value) => {
      if (active) setSettings(value);
    }).catch(() => {
      if (active) setError('Não foi possível ler os lembretes.');
    });
    return () => { active = false; };
  }, [id, revision]);

  function clearFeedback() {
    setError('');
    setNotice('');
  }

  async function run(action, message, failure) {
    if (pending.current) return;
    pending.current = true;
    setSaving(true);
    clearFeedback();
    try {
      await action();
      setNotice(message);
    } catch (reason) {
      setError(reason.message === permissionMessage ? permissionMessage : failure);
    } finally {
      pending.current = false;
      setSaving(false);
    }
  }

  function save(next, message, requestPermission = false) {
    return run(async () => {
      await updateReminders(id, next, requestPermission);
      setSettings(next);
    }, message, 'Não foi possível atualizar os lembretes.');
  }

  function handleAddReminder() {
    clearFeedback();
    if (!date) {
      setError('Selecione uma data no calendário.');
      return;
    }
    if (!validTime.test(time)) {
      setError('Informe um horário no formato HH:MM.');
      return;
    }
    const trigger = new Date(`${date}T${time}:00`);
    if (trigger.getTime() <= Date.now()) {
      setError('Selecione uma data e um horário no futuro.');
      return;
    }
    const iso = trigger.toISOString();
    if (settings.reminders.some((item) => item.date === iso)) {
      setError('Já existe um lembrete para esse horário.');
      return;
    }
    const next = { ...settings, reminders: [...settings.reminders, { id: `date-${trigger.getTime()}`, date: iso, time }] };
    save(next, settings.enabled ? 'Lembrete agendado.' : 'Lembrete salvo. Ative as notificações para receber o aviso.', settings.enabled);
  }

  function deleteReminder(reminderId) {
    const next = { ...settings, reminders: settings.reminders.filter((item) => item.id !== reminderId) };
    save(next, 'Lembrete excluído.');
  }

  if (!settings) {
    return error ? (
      <>
        <Feedback error>{error}</Feedback>
        <PrimaryAction title="Tentar novamente" onPress={() => setRevision((current) => current + 1)} />
      </>
    ) : <ActivityIndicator accessibilityLabel="Carregando lembretes" color={colors.accent} />;
  }

  return (
    <>
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.label}>Ativar notificações</Text>
          <Switch
            accessibilityLabel="Ativar notificações" value={settings.enabled} disabled={saving}
            onValueChange={(enabled) => save({ ...settings, enabled }, enabled ? 'Notificações ativadas.' : 'Notificações desativadas.', enabled)}
            trackColor={{ true: colors.accent }}
          />
        </View>
        <Text style={styles.label}>Data da prática</Text>
        <Calendar
          key={colors.paper}
          testID="reminder-calendar"
          minDate={localDate(new Date())}
          firstDay={1}
          markedDates={date ? { [date]: { selected: true } } : {}}
          onDayPress={({ dateString }) => { if (!saving) { setDate(dateString); clearFeedback(); } }}
          theme={{
            calendarBackground: colors.paper, monthTextColor: colors.ink,
            dayTextColor: colors.ink, textSectionTitleColor: colors.text,
            textDisabledColor: colors.line, todayTextColor: colors.accent,
            selectedDayBackgroundColor: colors.accent, selectedDayTextColor: colors.onAccent,
            arrowColor: colors.accent,
          }}
        />
        <Text style={styles.detail}>{date ? `Data selecionada: ${dateLabel(date)}` : 'Selecione um dia no calendário.'}</Text>
        <AccessField label="Horário" placeholder="HH:MM" value={time} maxLength={5} editable={!saving}
          onChangeText={(value) => { setTime(value); clearFeedback(); }} />
        <ReminderTimePicker value={validTime.test(time) ? time : '19:00'} disabled={saving}
          onChange={(value) => { setTime(value); clearFeedback(); }} />
        <PrimaryAction title="Adicionar lembrete" onPress={handleAddReminder} disabled={saving} />
        <Pressable accessibilityRole="button" style={styles.secondary} disabled={saving}
          onPress={() => run(testReminder, 'Notificação de teste enviada.', 'Não foi possível enviar a notificação de teste.')}>
          <Text style={styles.link}>Enviar notificação de teste</Text>
        </Pressable>
        <Feedback error>{error}</Feedback>
        <Feedback>{notice}</Feedback>
      </View>
      <View style={styles.card}>
        <Text style={styles.label}>Lembretes salvos</Text>
        {settings.reminders.length === 0 && <Text style={styles.detail}>Você ainda não tem lembretes.</Text>}
        {settings.reminders.map((item) => {
          const trigger = item.date && new Date(item.date);
          const description = trigger
            ? `${dateLabel(localDate(trigger))} às ${pad(trigger.getHours())}:${pad(trigger.getMinutes())}`
            : `Todos os dias às ${item.time}`;
          return (
            <View key={item.id} style={styles.row}>
              <Text style={styles.detail}>{description}</Text>
              <Pressable accessibilityRole="button" accessibilityLabel={`Excluir lembrete de ${description}`}
                disabled={saving} onPress={() => deleteReminder(item.id)} style={styles.secondary}>
                <Text style={styles.link}>Excluir</Text>
              </Pressable>
            </View>
          );
        })}
      </View>
    </>
  );
}

export default function Reminders() {
  const { profile } = useSession();
  if (!profile) return <Redirect href="/login" />;
  return <SettingsPage title="Lembretes diários"><ReminderForm key={profile.id} id={profile.id} /></SettingsPage>;
}

const createStyles = (colors) => StyleSheet.create({
  card: { padding: 16, borderWidth: 1, borderRadius: 14, gap: 12, borderColor: colors.line, backgroundColor: colors.paper },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 42, gap: 8 },
  label: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  detail: { color: colors.text, fontSize: 15, lineHeight: 21 },
  secondary: { alignItems: 'center', justifyContent: 'center', minHeight: 44, paddingHorizontal: 8 },
  link: { color: colors.accent, fontWeight: '700' },
});
