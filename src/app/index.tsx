import { useRouter } from 'expo-router';
import { Platform, StyleSheet, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';

import { AnimatedIcon } from '@/components/animated-icon';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function HomeScreen() {
  const router = useRouter();
  const theme = useTheme();

  return (
    <ScrollView style={[styles.scrollView, { backgroundColor: theme.background }]}>
      <SafeAreaView style={styles.safeArea}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <AnimatedIcon />
          <ThemedText type="title" style={styles.title}>
            ReactMaster AI
          </ThemedText>
          <ThemedText style={styles.subtitle} themeColor="textSecondary">
            Your personal interactive tutor to master modern React, Hooks, and State Management.
          </ThemedText>
        </View>

        {/* Feature Cards Grid */}
        <View style={styles.gridContainer}>
          <ThemedView type="backgroundElement" style={styles.card}>
            <SymbolView tintColor="#3b82f6" name="book.fill" size={24} />
            <ThemedText type="smallBold" style={styles.cardTitle}>Interactive Syllabus</ThemedText>
            <ThemedText type="small" themeColor="textSecondary" style={styles.cardText}>
              Step-by-step guides covering JSX, Components, State, Props, and Lifecycle Hooks.
            </ThemedText>
          </ThemedView>

          <ThemedView type="backgroundElement" style={styles.card}>
            <SymbolView tintColor="#10b981" name="mic.fill" size={24} />
            <ThemedText type="smallBold" style={styles.cardTitle}>AI Voice Coach</ThemedText>
            <ThemedText type="small" themeColor="textSecondary" style={styles.cardText}>
              Practice speaking with our live Voice AI. Get quizzed and improve your explanations.
            </ThemedText>
          </ThemedView>
        </View>

        {/* Call to Actions */}
        <View style={styles.ctaContainer}>
          <Pressable
            style={({ pressed }) => [
              styles.primaryBtn,
              { backgroundColor: theme.text, opacity: pressed ? 0.8 : 1 },
            ]}
            onPress={() => router.push('/explore')}>
            <ThemedText style={{ color: theme.background, fontWeight: '700' }}>
              Explore Syllabus
            </ThemedText>
            <SymbolView
              tintColor={theme.background}
              name="arrow.right"
              size={16}
            />
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.secondaryBtn,
              { borderColor: theme.backgroundElement, opacity: pressed ? 0.8 : 1 },
            ]}
            onPress={() => router.push('/tutor')}>
            <ThemedText type="defaultSemiBold" style={{ color: theme.text }}>
              Talk to AI Tutor
            </ThemedText>
            <SymbolView
              tintColor={theme.text}
              name="waveform"
              size={16}
            />
          </Pressable>
        </View>

        {/* React Logo Graphic */}
        <View style={styles.graphicContainer}>
          <Image
            source={require('@/assets/images/react-logo.png')}
            style={styles.reactLogo}
            contentFit="contain"
          />
          <ThemedText type="small" themeColor="textSecondary" style={styles.footerText}>
            Built with Expo and Retell AI for React Educators.
          </ThemedText>
        </View>
      </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.five,
    paddingBottom: BottomTabInset + Spacing.four,
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    width: '100%',
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.five,
    gap: Spacing.three,
  },
  title: {
    textAlign: 'center',
    fontSize: 36,
    fontWeight: 'bold',
    marginTop: Spacing.two,
  },
  subtitle: {
    textAlign: 'center',
    maxWidth: 450,
    fontSize: 16,
    lineHeight: 22,
  },
  gridContainer: {
    flexDirection: Platform.OS === 'web' ? 'row' : 'column',
    gap: Spacing.three,
    width: '100%',
  },
  card: {
    flex: 1,
    padding: Spacing.four,
    borderRadius: Spacing.three,
    gap: Spacing.two,
    minHeight: 140,
  },
  cardTitle: {
    fontSize: 18,
    marginTop: Spacing.one,
  },
  cardText: {
    lineHeight: 18,
  },
  ctaContainer: {
    width: '100%',
    gap: Spacing.two,
    marginTop: Spacing.three,
  },
  primaryBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.two,
    width: '100%',
  },
  secondaryBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Spacing.three,
    borderRadius: Spacing.three,
    borderWidth: 2,
    gap: Spacing.two,
    width: '100%',
  },
  graphicContainer: {
    alignItems: 'center',
    marginTop: Spacing.four,
    gap: Spacing.three,
  },
  reactLogo: {
    width: 80,
    height: 80,
    opacity: 0.2,
  },
  footerText: {
    textAlign: 'center',
    fontSize: 12,
  },
});
