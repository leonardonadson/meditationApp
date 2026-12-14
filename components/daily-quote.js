import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { Feedback, PrimaryAction } from './access';
import { useThemeColors, useThemeStyles } from './theme';

async function fetchQuote(signal) {
  const response = await fetch('https://dummyjson.com/quotes/random', {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const data = await response.json();
  const quote = typeof data?.quote === 'string' ? data.quote.trim() : '';
  const author = typeof data?.author === 'string' ? data.author.trim() : '';
  if (!quote || !author) throw new Error('Citação incompleta.');
  return { quote, author };
}

const localQuote = {
  quote: 'Há tempo para recomeçar em cada respiração.',
  author: 'Entreato',
};

export function DailyQuote() {
  const colors = useThemeColors();
  const styles = useThemeStyles(createStyles);
  const [revision, setRevision] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    let active = true;

    async function load() {
      try {
        const quote = await fetchQuote(controller.signal);
        if (active) setResult({ ...quote, isLocal: false });
      } catch {
        if (active) setResult({ ...localQuote, isLocal: true });
      } finally {
        clearTimeout(timer);
      }
    }

    load();
    return () => {
      active = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, [revision]);

  function refresh() {
    setResult(null);
    setRevision((current) => current + 1);
  }

  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={styles.heading}>Reflexão do dia</Text>
      {result ? (
        <>
          <View style={styles.card}>
            <Text accessibilityLiveRegion="polite" style={styles.quote}>“{result.quote}”</Text>
            <Text style={styles.author}>{result.author}</Text>
            <Text style={styles.source}>{result.isLocal ? 'Amostra local' : 'Fonte: DummyJSON'}</Text>
          </View>
          {result.isLocal && <Feedback error>Não foi possível buscar uma reflexão.</Feedback>}
          <PrimaryAction title={result.isLocal ? 'Tentar novamente' : 'Buscar outra reflexão'} onPress={refresh} />
        </>
      ) : (
        <View style={[styles.card, styles.loading]}>
          <ActivityIndicator color={colors.accent} />
          <Text accessibilityLiveRegion="polite" style={styles.source}>Carregando reflexão…</Text>
        </View>
      )}
    </View>
  );
}

const createStyles = (colors) => StyleSheet.create({
  section: { gap: 10 },
  heading: { color: colors.ink, fontSize: 22, lineHeight: 28, fontWeight: '700' },
  card: { backgroundColor: colors.paper, borderWidth: 1, borderColor: colors.line, borderRadius: 18, padding: 18, gap: 6 },
  quote: { color: colors.ink, fontSize: 19, lineHeight: 27, fontWeight: '600' },
  author: { color: colors.accent, fontSize: 15, fontWeight: '700' },
  source: { color: colors.text, fontSize: 14, lineHeight: 20 },
  loading: { flexDirection: 'row', alignItems: 'center', gap: 10 },
});
