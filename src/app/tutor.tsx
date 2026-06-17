import React, { useState } from 'react';
import { StyleSheet, View, Pressable, ScrollView, Platform, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';
import * as WebBrowser from 'expo-web-browser';
import { WebView } from 'react-native-webview';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const RETELL_AGENT_URL = 'https://agent.retellai.com/orb/agent_078cdbb89625cd9a9620d0b6ee?token=af883a7bbbbddf5e26af936455d34501';

export default function TutorScreen() {
  const theme = useTheme();
  const [useEmbedded, setUseEmbedded] = useState(false);
  const [isLoadingWebView, setIsLoadingWebView] = useState(true);

  const startBrowserCall = async () => {
    try {
      await WebBrowser.openBrowserAsync(RETELL_AGENT_URL);
    } catch (error) {
      console.error('Failed to open web browser:', error);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      {useEmbedded ? (
        <View style={styles.webViewContainer}>
          <View style={styles.webHeader}>
            <Pressable
              style={({ pressed }) => [styles.backBtn, pressed && styles.pressed]}
              onPress={() => setUseEmbedded(false)}>
              <SymbolView tintColor={theme.text} name="chevron.left" size={20} />
              <ThemedText type="smallBold">Back to Tutor Dashboard</ThemedText>
            </Pressable>
            <ThemedText type="small">AI Voice Call Session</ThemedText>
          </View>
          {isLoadingWebView && (
            <ActivityIndicator style={styles.loader} size="large" color="#3b82f6" />
          )}
          <WebView
            source={{ uri: RETELL_AGENT_URL }}
            style={{ flex: 1 }}
            onLoadStart={() => setIsLoadingWebView(true)}
            onLoadEnd={() => setIsLoadingWebView(false)}
            originWhitelist={['*']}
            allowsInlineMediaPlayback={true}
            mediaPlaybackRequiresUserAction={false}
            javaScriptEnabled={true}
            domStorageEnabled={true}
          />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.innerContainer}>
            {/* Header */}
            <View style={styles.header}>
              <SymbolView tintColor="#a855f7" name="mic.badge.plus" size={36} />
              <ThemedText type="subtitle" style={styles.title}>AI Voice Tutor</ThemedText>
              <ThemedText style={styles.subtitleText} themeColor="textSecondary">
                Connect and speak with our customized React Voice Tutor. Practice explaining hooks, state, and components to evaluate your knowledge!
              </ThemedText>
            </View>

            {/* Glowing Orb Animation Placeholder */}
            <View style={styles.orbWrapper}>
              <ThemedView type="backgroundElement" style={styles.orbOuter}>
                <View style={styles.orbInner}>
                  <SymbolView tintColor="#ffffff" name="waveform" size={44} />
                </View>
              </ThemedView>
              <ThemedText type="smallBold" style={styles.statusText}>
                Tutor status: Online & Ready
              </ThemedText>
            </View>

            {/* Options */}
            <View style={styles.optionsContainer}>
              {/* Primary Call option (System browser is highly recommended for mic permissions) */}
              <Pressable
                style={({ pressed }) => [
                  styles.callBtn,
                  { backgroundColor: '#a855f7', opacity: pressed ? 0.8 : 1 },
                ]}
                onPress={startBrowserCall}>
                <SymbolView tintColor="#ffffff" name="phone.fill" size={20} />
                <ThemedText style={styles.callBtnText}>
                  Start Voice Call
                </ThemedText>
              </Pressable>

              {/* Embedded view fallback option (not supported on web platform) */}
              {Platform.OS !== 'web' && (
                <Pressable
                  style={({ pressed }) => [
                    styles.secondaryCallBtn,
                    { borderColor: theme.backgroundElement, opacity: pressed ? 0.8 : 1 },
                  ]}
                  onPress={() => setUseEmbedded(true)}>
                  <SymbolView tintColor={theme.text} name="ipad" size={16} />
                  <ThemedText type="smallBold" style={{ color: theme.text }}>
                    Launch In-App WebView (Beta)
                  </ThemedText>
                </Pressable>
              )}
            </View>

            {/* Preparation Tip Box */}
            <ThemedView type="backgroundElement" style={styles.tipBox}>
              <SymbolView tintColor="#eab308" name="lightbulb.fill" size={20} />
              <View style={styles.tipTextContainer}>
                <ThemedText type="smallBold" style={styles.tipTitle}>
                  Suggested Practice Prompts:
                </ThemedText>
                <ThemedText type="small" themeColor="textSecondary" style={styles.tipBody}>
                  1. &quot;Explain the difference between props and state.&quot;{"\n"}
                  2. &quot;When does a useEffect hook trigger a cleanup?&quot;{"\n"}
                  3. &quot;What is the Virtual DOM and why does React use it?&quot;
                </ThemedText>
              </View>
            </ThemedView>
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingBottom: BottomTabInset + Spacing.four,
  },
  innerContainer: {
    maxWidth: MaxContentWidth,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  header: {
    alignItems: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.four,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitleText: {
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 20,
    maxWidth: 450,
  },
  orbWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.three,
    marginVertical: Spacing.three,
  },
  orbOuter: {
    width: 140,
    height: 140,
    borderRadius: 70,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#a855f7',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  orbInner: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#a855f7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusText: {
    fontSize: 14,
    color: '#10b981',
  },
  optionsContainer: {
    width: '100%',
    gap: Spacing.two,
  },
  callBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.two,
  },
  callBtnText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
  },
  secondaryCallBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Spacing.three,
    borderRadius: Spacing.three,
    borderWidth: 2,
    gap: Spacing.two,
  },
  tipBox: {
    flexDirection: 'row',
    padding: Spacing.three,
    borderRadius: Spacing.two,
    gap: Spacing.two,
    alignItems: 'flex-start',
    marginTop: Spacing.two,
  },
  tipTextContainer: {
    flex: 1,
    gap: Spacing.one,
  },
  tipTitle: {
    fontSize: 14,
  },
  tipBody: {
    lineHeight: 18,
  },
  webViewContainer: {
    flex: 1,
  },
  webHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.three,
    borderBottomWidth: 1,
    borderBottomColor: '#2e3135',
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  loader: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
});
