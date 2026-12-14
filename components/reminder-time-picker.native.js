import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Platform, Pressable, Text } from 'react-native';

import { useThemeColors } from './theme';

export function ReminderTimePicker({ value, onChange, disabled }) {
  const [open, setOpen] = useState(false);
  const colors = useThemeColors();
  const date = new Date();
  const [hour, minute] = value.split(':').map(Number);
  date.setHours(hour, minute, 0, 0);

  return (
    <>
      <Pressable accessibilityRole="button" disabled={disabled} onPress={() => setOpen(!open)}>
        <Text style={{ color: colors.accent, paddingVertical: 8 }}>
          {open ? 'Fechar seletor de horário' : 'Abrir seletor de horário'}
        </Text>
      </Pressable>
      {open && (
        <DateTimePicker value={date} mode="time" is24Hour disabled={disabled}
          onValueChange={(_, selected) => {
            if (Platform.OS === 'android') setOpen(false);
            const parts = [selected.getHours(), selected.getMinutes()];
            onChange(parts.map((part) => String(part).padStart(2, '0')).join(':'));
          }}
          onDismiss={() => setOpen(false)} />
      )}
    </>
  );
}
