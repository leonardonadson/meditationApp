import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { lightColors, useThemeColors, useThemeStyles } from './theme';

export function Brand() {
  const styles = useThemeStyles(createStyles);
  return <Text style={styles.wordmark}>Entreato</Text>;
}

export function AccessPage({ title, description, children }) {
  const styles = useThemeStyles(createStyles);
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.container}>
        <View style={styles.panel}>
          <Brand />
          <Text accessibilityRole="header" style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
          {children}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export function AccessField({ label, error, ...input }) {
  const colors = useThemeColors();
  const styles = useThemeStyles(createStyles);
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={colors.text}
        style={[styles.input, error && styles.invalid]}
        {...input}
      />
      {error ? <Feedback error>{error}</Feedback> : null}
    </View>
  );
}

export function Feedback({ children, error = false }) {
  const styles = useThemeStyles(createStyles);
  if (!children) return null;
  return (
    <Text accessibilityLiveRegion={error ? 'assertive' : 'polite'} style={error ? styles.error : styles.success}>
      {children}
    </Text>
  );
}

export function PrimaryAction({ title, onPress, disabled = false }) {
  const styles = useThemeStyles(createStyles);
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [styles.button, (pressed || disabled) && styles.pressed]}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </Pressable>
  );
}

export const accessLink = {
  color: lightColors.accent,
  fontWeight: '700',
  paddingVertical: 12,
  textAlign: 'center',
  textDecorationLine: 'underline',
};

const createStyles = (colors) => StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  container: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: 18 },
  panel: {
    width: '100%', maxWidth: 460, padding: 22, borderWidth: 1, borderColor: colors.line,
    borderRadius: 24, backgroundColor: colors.paper, gap: 11,
  },
  wordmark: {
    color: colors.ink,
    fontFamily: Platform.select({ web: 'Georgia, serif', ios: 'Georgia', default: 'serif' }),
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '700',
    letterSpacing: -0.65,
    flexShrink: 1,
  },
  title: { color: colors.ink, fontSize: 29, lineHeight: 34, fontWeight: '700' },
  description: { color: colors.text, fontSize: 15, lineHeight: 21, marginBottom: 3 },
  field: { gap: 5 },
  label: { color: colors.ink, fontWeight: '600' },
  input: {
    minHeight: 44, borderWidth: 1, borderColor: colors.line, borderRadius: 11,
    paddingHorizontal: 12, paddingVertical: 9, fontSize: 16, color: colors.ink,
    backgroundColor: colors.background,
  },
  invalid: { borderColor: colors.error },
  error: { color: colors.error, lineHeight: 19 },
  success: { color: colors.accent, lineHeight: 19 },
  button: {
    minHeight: 46, justifyContent: 'center', alignItems: 'center',
    paddingVertical: 10, paddingHorizontal: 16, borderRadius: 11, backgroundColor: colors.accent,
  },
  pressed: { opacity: 0.76 },
  buttonText: { color: colors.onAccent, fontSize: 16, fontWeight: '700' },
});
