import { useEffect, useRef, useState } from 'react';
import {
  Image, Platform, Pressable, RefreshControl, ScrollView, Share, StyleSheet, Text, View,
} from 'react-native';

import { isFavorite, saveFavorite } from '../storage/favorites';
import { Feedback, PrimaryAction } from './access';
import { metadata } from './meditation-home';
import { useThemeColors, useThemeStyles } from './theme';

function TopDisplay({ item }) {
  const styles = useThemeStyles(createStyles);
  return (
    <View style={styles.top}>
      <Image source={item.image} style={styles.image} />
      <Text style={styles.label}>{metadata(item)}</Text>
      <Text accessibilityRole="header" style={styles.title}>{item.title}</Text>
    </View>
  );
}

const tabs = ['Sobre', 'Instruções'];

function DetailTabs({ current, onChange }) {
  const styles = useThemeStyles(createStyles);
  return (
    <View accessibilityRole="tablist" style={styles.tabs}>
      {tabs.map((tab) => {
        const selected = tab === current;
        return (
          <Pressable
            key={tab}
            accessibilityRole="tab"
            nativeID={`meditation-tab-${tabs.indexOf(tab)}`}
            aria-selected={selected}
            aria-controls="meditation-tab-content"
            onPress={() => onChange(tab)}
            style={[styles.tab, selected && styles.selectedTab]}
          >
            <Text style={[styles.tabText, selected && styles.selectedText]}>{tab}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function About({ description }) {
  const styles = useThemeStyles(createStyles);
  return <Text style={styles.body}>{description}</Text>;
}

function Instructions({ steps }) {
  const styles = useThemeStyles(createStyles);
  return steps.map((step, index) => (
    <View key={step} style={styles.step}>
      <Text style={styles.stepNumber}>{index + 1}.</Text>
      <Text style={[styles.body, styles.stepText]}>{step}</Text>
    </View>
  ));
}

function Footer({ favorite, saving, disabled, onToggle }) {
  const title = favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos';
  return <PrimaryAction title={saving ? 'Salvando…' : title} disabled={disabled} onPress={onToggle} />;
}

export function MeditationDetail({ item, accountId, backLink }) {
  const colors = useThemeColors();
  const styles = useThemeStyles(createStyles);
  const [tab, setTab] = useState(tabs[0]);
  const [favorite, setFavorite] = useState(null);
  const [favoriteError, setFavoriteError] = useState('');
  const [shareFeedback, setShareFeedback] = useState(null);
  const [refreshing, setRefreshing] = useState(true);
  const [revision, setRevision] = useState(0);
  const [saving, setSaving] = useState(false);
  const savingFavorite = useRef(false);

  // A meditação vem do catálogo local. A atualização relê o favorito salvo.
  useEffect(() => {
    let active = true;
    async function read() {
      try {
        const stored = await isFavorite(accountId, item.id);
        if (active) setFavorite(stored);
      } catch {
        if (active) setFavoriteError('Não foi possível ler o favorito. Atualize para tentar novamente.');
      } finally {
        if (active) setRefreshing(false);
      }
    }
    read();
    return () => { active = false; };
  }, [accountId, item.id, revision]);

  function refresh() {
    if (refreshing || savingFavorite.current) return;
    setFavoriteError('');
    setRefreshing(true);
    setRevision((current) => current + 1);
  }

  async function toggleFavorite() {
    if (favorite === null || refreshing || savingFavorite.current) return;
    savingFavorite.current = true;
    setSaving(true);
    setFavoriteError('');
    try {
      await saveFavorite(accountId, item.id, !favorite);
      setFavorite(!favorite);
    } catch {
      setFavoriteError('Não foi possível salvar a alteração. Tente novamente.');
    } finally {
      savingFavorite.current = false;
      setSaving(false);
    }
  }

  async function share() {
    setShareFeedback(null);
    const message = `${item.title} · ${metadata(item)}\n${item.description}`;
    try {
      if (Platform.OS !== 'web') {
        await Share.share({ message });
      } else if (navigator.share) {
        await navigator.share({ title: item.title, text: message });
      } else {
        await navigator.clipboard.writeText(message);
        setShareFeedback({ text: 'Dados da meditação copiados.' });
      }
    } catch (error) {
      if (error.name !== 'AbortError') {
        setShareFeedback({ error: true, text: 'Não foi possível compartilhar a meditação.' });
      }
    }
  }

  return (
    <ScrollView
      contentContainerStyle={styles.frame}
      refreshControl={Platform.OS !== 'web' ? (
        <RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.accent} />
      ) : undefined}
    >
      <View style={styles.content}>
        <View style={styles.header}>
          {backLink}
          <Pressable accessibilityRole="button" onPress={share} style={styles.share}>
            <Text style={styles.actionText}>Compartilhar</Text>
          </Pressable>
        </View>
        <Feedback error={shareFeedback?.error}>{shareFeedback?.text}</Feedback>
        <TopDisplay item={item} />
        <DetailTabs current={tab} onChange={setTab} />
        <View
          role="tabpanel"
          nativeID="meditation-tab-content"
          aria-labelledby={`meditation-tab-${tabs.indexOf(tab)}`}
          style={styles.panel}
        >
          {tab === 'Sobre' ? <About description={item.description} /> : <Instructions steps={item.steps} />}
        </View>
        <Footer favorite={favorite} saving={saving} disabled={refreshing || saving || favorite === null} onToggle={toggleFavorite} />
        <Feedback error>{favoriteError}</Feedback>
        {(Platform.OS === 'web' || favoriteError) ? (
          <Pressable accessibilityRole="button" onPress={refresh} disabled={refreshing || saving} style={styles.refresh}>
            <Text style={styles.actionText}>{refreshing ? 'Atualizando…' : 'Atualizar favorito'}</Text>
          </Pressable>
        ) : null}
      </View>
    </ScrollView>
  );
}

const createStyles = (colors) => StyleSheet.create({
  frame: { alignItems: 'center', paddingHorizontal: 16, paddingTop: 10, paddingBottom: 28 },
  content: { width: '100%', maxWidth: 720, gap: 14 },
  header: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'space-between' },
  share: {
    minHeight: 44, justifyContent: 'center', paddingHorizontal: 12,
    borderWidth: 1, borderColor: colors.line, borderRadius: 11,
  },
  actionText: { color: colors.accent, fontWeight: '700' },
  top: { gap: 8 },
  image: { width: '100%', height: 205, borderRadius: 17, backgroundColor: colors.muted },
  label: { color: colors.accent, fontSize: 14, fontWeight: '700' },
  title: { color: colors.ink, fontSize: 30, lineHeight: 36, fontWeight: '800' },
  tabs: { flexDirection: 'row', gap: 8 },
  tab: {
    flex: 1, minHeight: 44, padding: 8, alignItems: 'center', justifyContent: 'center',
    backgroundColor: colors.paper, borderWidth: 1, borderColor: colors.line, borderRadius: 12,
  },
  selectedTab: { backgroundColor: colors.muted, borderColor: colors.accent },
  tabText: { color: colors.text, fontWeight: '600' },
  selectedText: { color: colors.accent, fontWeight: '800' },
  panel: { backgroundColor: colors.paper, padding: 16, gap: 10, borderRadius: 14 },
  body: { color: colors.text, fontSize: 16, lineHeight: 23 },
  step: { flexDirection: 'row', gap: 10 },
  stepNumber: { color: colors.accent, fontSize: 16, lineHeight: 23, fontWeight: '700' },
  stepText: { flex: 1 },
  refresh: { alignSelf: 'center', minHeight: 44, justifyContent: 'center' },
});
