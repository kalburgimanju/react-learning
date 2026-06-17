import { useRouter } from 'expo-router';
import { Platform, StyleSheet, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';

import { AnimatedIcon } from '@/components/animated-icon';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Collapsible } from '@/components/ui/collapsible';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function HomeScreen() {
  const router = useRouter();
  const theme = useTheme();

  return (
    <ScrollView style={[styles.scrollView, { backgroundColor: theme.background }]}>
      <SafeAreaView style={styles.safeArea}>
        
        {/* Brand Header */}
        <View style={styles.brandHeader}>
          <AnimatedIcon />
          <ThemedText type="title" style={styles.mainTitle}>
            React Mastery Academy
          </ThemedText>
          <ThemedText style={styles.brandSubtitle} themeColor="textSecondary">
            Learn React from Beginner to Advanced with Real-World Projects
          </ThemedText>
        </View>

        {/* Hero Section */}
        <ThemedView type="backgroundElement" style={styles.heroCard}>
          <ThemedText type="subtitle" style={styles.heroTitle}>
            Master React Development & Build Modern Web Applications
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary" style={styles.heroDesc}>
            Learn React from scratch and become a professional frontend developer. This comprehensive course covers everything from React fundamentals to advanced concepts, hooks, state management, performance optimization, and real-world project development.
          </ThemedText>

          {/* Key Value Props */}
          <View style={styles.bulletsContainer}>
            {[
              'Beginner Friendly',
              'Industry-Oriented Curriculum',
              'Real Projects & Assignments',
              'Lifetime Access',
              'Certificate of Completion',
            ].map((bullet, idx) => (
              <View key={idx} style={styles.bulletRow}>
                <SymbolView tintColor="#10b981" name="checkmark.circle.fill" size={16} />
                <ThemedText type="smallBold" style={{ marginLeft: Spacing.one }}>
                  {bullet}
                </ThemedText>
              </View>
            ))}
          </View>

          {/* Hero CTAs */}
          <View style={styles.heroCtaRow}>
            <Pressable
              style={({ pressed }) => [
                styles.primaryBtn,
                { backgroundColor: theme.text, opacity: pressed ? 0.8 : 1 },
              ]}
              onPress={() => router.push('/explore')}>
              <ThemedText style={{ color: theme.background, fontWeight: '700' }}>
                Enroll Now
              </ThemedText>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.secondaryBtn,
                { borderColor: theme.text, opacity: pressed ? 0.8 : 1 },
              ]}
              onPress={() => router.push('/tutor')}>
              <ThemedText style={{ color: theme.text, fontWeight: '700' }}>
                Watch Free Demo
              </ThemedText>
            </Pressable>
          </View>
        </ThemedView>

        {/* Why Learn React Section */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Why Learn React?
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary" style={styles.sectionDesc}>
            React is one of the most popular JavaScript libraries used by companies worldwide to build fast, scalable, and interactive web applications.
          </ThemedText>
          <ThemedView type="backgroundElement" style={styles.infoBox}>
            <ThemedText type="smallBold" style={{ marginBottom: Spacing.two }}>
              In this course, you&apos;ll learn:
            </ThemedText>
            <View style={styles.twoColumnGrid}>
              {[
                'Modern React Development',
                'Functional Components',
                'Hooks and Custom Hooks',
                'State Management',
                'API Integration',
                'Performance Optimization',
                'Authentication',
                'Routing',
                'Testing',
                'Deployment',
                'Building Production-Ready Applications',
              ].map((topic, idx) => (
                <View key={idx} style={styles.gridItem}>
                  <SymbolView tintColor="#3b82f6" name="arrow.right.circle.fill" size={14} />
                  <ThemedText type="small" style={{ marginLeft: Spacing.one }}>
                    {topic}
                  </ThemedText>
                </View>
              ))}
            </View>
          </ThemedView>
          <ThemedText type="small" themeColor="textSecondary" style={{ marginTop: Spacing.two }}>
            Whether you&apos;re a beginner or an experienced developer looking to upgrade your skills, this course will help you become a confident React developer.
          </ThemedText>
        </View>

        {/* Who Should Join Section */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Who Should Join?
          </ThemedText>
          <View style={styles.cardGrid}>
            {[
              'Beginners starting web dev',
              'JavaScript developers',
              'Frontend developers',
              'Full Stack developers',
              'Software engineers',
              'Students & freshers',
              'upskilling professionals',
            ].map((role, idx) => (
              <ThemedView key={idx} type="backgroundElement" style={styles.smallCard}>
                <SymbolView tintColor="#a855f7" name="person.fill" size={16} />
                <ThemedText type="smallBold">{role}</ThemedText>
              </ThemedView>
            ))}
          </View>
        </View>

        {/* What You'll Get Section */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            What the Course Includes
          </ThemedText>
          <View style={styles.cardGrid}>
            {[
              { text: '100+ Video Lessons', icon: 'play.rectangle.fill' },
              { text: 'Source Code Repo', icon: 'folder.fill' },
              { text: 'Downloadable Resources', icon: 'arrow.down.doc.fill' },
              { text: 'Real-World Projects', icon: 'app.badge.fill' },
              { text: 'Coding Assignments', icon: 'doc.plaintext.fill' },
              { text: 'Interview Preparation', icon: 'person.bubble.fill' },
              { text: 'Lifetime Access', icon: 'clock.fill' },
              { text: 'Completion Certificate', icon: 'bookmark.fill' },
              { text: 'Community Support', icon: 'person.3.fill' },
            ].map((item, idx) => (
              <ThemedView key={idx} type="backgroundElement" style={styles.smallCard}>
                <SymbolView tintColor="#eab308" name={item.icon} size={16} />
                <ThemedText type="small">{item.text}</ThemedText>
              </ThemedView>
            ))}
          </View>
        </View>

        {/* Student Testimonials */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Student Testimonials
          </ThemedText>
          <View style={styles.testimonialContainer}>
            {[
              {
                text: 'This course transformed my understanding of React. The projects helped me gain confidence and land my first frontend developer role.',
                stars: '⭐⭐⭐⭐⭐',
              },
              {
                text: 'The explanations are simple, practical, and industry-focused. Highly recommended.',
                stars: '⭐⭐⭐⭐⭐',
              },
              {
                text: 'One of the best React courses available for both beginners and experienced developers.',
                stars: '⭐⭐⭐⭐⭐',
              },
            ].map((t, idx) => (
              <ThemedView key={idx} type="backgroundElement" style={styles.testimonialCard}>
                <ThemedText style={styles.stars}>{t.stars}</ThemedText>
                <ThemedText type="small" style={styles.testimonialText}>
                  &ldquo;{t.text}&rdquo;
                </ThemedText>
              </ThemedView>
            ))}
          </View>
        </View>

        {/* FAQs */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Frequently Asked Questions
          </ThemedText>
          <View style={styles.faqWrapper}>
            {[
              {
                q: 'Do I need prior React knowledge?',
                a: 'No. This course starts from the basics and gradually moves to advanced topics.',
              },
              {
                q: 'Do I need JavaScript knowledge?',
                a: 'Basic JavaScript understanding is recommended.',
              },
              {
                q: 'Will I build projects?',
                a: 'Yes. Multiple real-world projects are included.',
              },
              {
                q: 'Will I get source code?',
                a: 'Yes. Complete source code will be provided.',
              },
              {
                q: 'Is there a certificate?',
                a: 'Yes. A certificate is provided after course completion.',
              },
              {
                q: 'Is the course updated?',
                a: 'Yes. Content is regularly updated with the latest React features and best practices.',
              },
            ].map((faq, idx) => (
              <Collapsible key={idx} title={faq.q}>
                <ThemedText type="small" themeColor="textSecondary" style={{ marginTop: Spacing.one }}>
                  {faq.a}
                </ThemedText>
              </Collapsible>
            ))}
          </View>
        </View>

        {/* Final CTA Card */}
        <ThemedView type="backgroundElement" style={styles.finalCtaCard}>
          <ThemedText type="subtitle" style={styles.finalCtaTitle}>
            Start Your React Journey Today
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary" style={styles.finalCtaDesc}>
            Become a job-ready React developer by learning industry-standard concepts, building real-world projects, and mastering modern frontend development.
          </ThemedText>
          <Pressable
            style={({ pressed }) => [
              styles.primaryBtn,
              { backgroundColor: theme.text, opacity: pressed ? 0.8 : 1, alignSelf: 'stretch', marginTop: Spacing.two },
            ]}
            onPress={() => router.push('/explore')}>
            <ThemedText style={{ color: theme.background, fontWeight: '700' }}>
              Enroll Now & Build Web Apps! 🚀
            </ThemedText>
          </Pressable>
        </ThemedView>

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
    gap: Spacing.five,
    paddingBottom: BottomTabInset + Spacing.four,
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    width: '100%',
  },
  brandHeader: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.four,
    gap: Spacing.one,
  },
  mainTitle: {
    textAlign: 'center',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: Spacing.two,
  },
  brandSubtitle: {
    textAlign: 'center',
    fontSize: 15,
  },
  heroCard: {
    padding: Spacing.four,
    borderRadius: Spacing.three,
    gap: Spacing.three,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    lineHeight: 26,
  },
  heroDesc: {
    lineHeight: 20,
  },
  bulletsContainer: {
    gap: Spacing.one,
    marginVertical: Spacing.one,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroCtaRow: {
    flexDirection: 'row',
    gap: Spacing.two,
    marginTop: Spacing.two,
  },
  primaryBtn: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Spacing.three,
    borderRadius: Spacing.three,
  },
  secondaryBtn: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Spacing.three,
    borderRadius: Spacing.three,
    borderWidth: 2,
  },
  section: {
    gap: Spacing.two,
    width: '100%',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  sectionDesc: {
    lineHeight: 20,
  },
  infoBox: {
    padding: Spacing.three,
    borderRadius: Spacing.two,
    marginTop: Spacing.one,
  },
  twoColumnGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  gridItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: Platform.OS === 'web' ? '48%' : '100%',
    marginBottom: Spacing.one,
  },
  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
    marginTop: Spacing.one,
  },
  smallCard: {
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.two,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  testimonialContainer: {
    gap: Spacing.three,
    marginTop: Spacing.one,
  },
  testimonialCard: {
    padding: Spacing.three,
    borderRadius: Spacing.two,
    gap: Spacing.one,
  },
  stars: {
    fontSize: 14,
  },
  testimonialText: {
    fontStyle: 'italic',
    lineHeight: 18,
  },
  faqWrapper: {
    gap: Spacing.two,
    marginTop: Spacing.one,
  },
  finalCtaCard: {
    padding: Spacing.four,
    borderRadius: Spacing.three,
    gap: Spacing.two,
    alignItems: 'center',
    textAlign: 'center',
    marginTop: Spacing.three,
  },
  finalCtaTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  finalCtaDesc: {
    textAlign: 'center',
    lineHeight: 18,
  },
});
