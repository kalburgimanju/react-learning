import { SymbolView } from 'expo-symbols';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Collapsible } from '@/components/ui/collapsible';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function ExploreScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };
  const theme = useTheme();

  const contentPlatformStyle = Platform.select({
    android: {
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      paddingBottom: insets.bottom,
    },
    ios: {
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      paddingBottom: insets.bottom,
    },
    web: {
      paddingTop: Spacing.six,
      paddingBottom: Spacing.four,
    },
  });

  const modules = [
    {
      id: 1,
      title: 'Module 1: React Fundamentals',
      topics: [
        'Introduction to React',
        'Setting Up Development Environment',
        'Understanding JSX',
        'Components and Reusability',
        'Props and Data Flow',
        'Virtual DOM',
        'React Architecture',
      ],
      project: 'Personal Profile Application',
    },
    {
      id: 2,
      title: 'Module 2: Components Deep Dive',
      topics: [
        'Functional Components',
        'Component Composition',
        'Reusable Components',
        'Conditional Rendering',
        'Lists and Keys',
        'Fragments',
        'Event Handling',
      ],
      project: 'Dynamic Product Catalog',
    },
    {
      id: 3,
      title: 'Module 3: State Management',
      topics: [
        'useState Hook',
        'State Updates',
        'Complex State Objects',
        'Forms Handling',
        'Controlled Components',
        'Lifting State Up',
      ],
      project: 'Expense Tracker Application',
    },
    {
      id: 4,
      title: 'Module 4: React Hooks',
      topics: [
        'useEffect',
        'useRef',
        'useMemo',
        'useCallback',
        'useReducer',
        'Custom Hooks',
      ],
      project: 'Weather Dashboard with API Integration',
    },
    {
      id: 5,
      title: 'Module 5: React Router',
      topics: [
        'Routing Fundamentals',
        'Dynamic Routes',
        'Nested Routes',
        'Route Parameters',
        'Protected Routes',
        'Navigation Techniques',
      ],
      project: 'Multi-Page E-Commerce Website',
    },
    {
      id: 6,
      title: 'Module 6: API Integration',
      topics: [
        'REST APIs',
        'Fetch API',
        'Axios',
        'Async/Await',
        'Error Handling',
        'Loading States',
      ],
      project: 'Movie Search Application',
    },
    {
      id: 7,
      title: 'Module 7: Advanced React Concepts',
      topics: [
        'Context API',
        'Higher Order Components',
        'Render Props',
        'Code Splitting',
        'Lazy Loading',
        'Error Boundaries',
      ],
      project: 'Theme Management Application',
    },
    {
      id: 8,
      title: 'Module 8: Performance Optimization',
      topics: [
        'React Memo',
        'useMemo',
        'useCallback',
        'Lazy Loading',
        'Bundle Optimization',
        'Performance Profiling',
      ],
      project: 'Large Data Dashboard',
    },
    {
      id: 9,
      title: 'Module 9: State Management with Redux Toolkit',
      topics: [
        'Redux Fundamentals',
        'Redux Toolkit',
        'Store Configuration',
        'Async Thunks',
        'Middleware',
        'Best Practices',
      ],
      project: 'Task Management System',
    },
    {
      id: 10,
      title: 'Module 10: Authentication & Security',
      topics: [
        'JWT Authentication',
        'Login & Registration',
        'Protected Routes',
        'Role-Based Access',
        'Token Management',
      ],
      project: 'Employee Portal',
    },
    {
      id: 11,
      title: 'Module 11: Testing React Applications',
      topics: [
        'Unit Testing',
        'Integration Testing',
        'React Testing Library',
        'Jest Fundamentals',
        'Mocking APIs',
      ],
      project: 'Testing Complete React App',
    },
    {
      id: 12,
      title: 'Module 12: Deployment & Production',
      topics: [
        'Production Build',
        'Environment Variables',
        'Deployment Strategies',
        'CI/CD Basics',
        'Hosting Applications',
      ],
      project: 'Deploy Full React Application',
    },
  ];

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentInset={insets}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}>
      <ThemedView style={styles.container}>
        
        {/* Title Header */}
        <View style={styles.titleContainer}>
          <SymbolView tintColor="#3b82f6" name="book.pages.fill" size={32} />
          <ThemedText type="subtitle" style={styles.headerTitle}>Course Curriculum</ThemedText>
          <ThemedText style={styles.centerText} themeColor="textSecondary">
            Explore our comprehensive 12-Module syllabus designed to take you from a React beginner to a confident professional builder.
          </ThemedText>
        </View>

        {/* 12 Modules list */}
        <View style={styles.sectionsWrapper}>
          {modules.map((m) => (
            <Collapsible key={m.id} title={m.title}>
              <View style={styles.moduleContent}>
                <ThemedText type="smallBold" style={{ marginTop: Spacing.one }}>
                  Topics Covered:
                </ThemedText>
                {m.topics.map((t, idx) => (
                  <ThemedText key={idx} type="small" themeColor="textSecondary" style={styles.topicLine}>
                    • {t}
                  </ThemedText>
                ))}
                
                {/* Project Badge */}
                <ThemedView type="backgroundElement" style={styles.projectBox}>
                  <SymbolView tintColor="#a855f7" name="folder.fill" size={14} />
                  <ThemedText type="smallBold" style={{ marginLeft: Spacing.one }}>
                    Project: <ThemedText type="small">{m.project}</ThemedText>
                  </ThemedText>
                </ThemedView>
              </View>
            </Collapsible>
          ))}
        </View>

        {/* Bonus Section */}
        <View style={styles.sectionSeparator} />
        <View style={styles.bonusSection}>
          <ThemedText type="subtitle" style={styles.bonusTitle}>
            🎁 Bonus Section: Modern Ecosystem
          </ThemedText>
          <ThemedView type="backgroundElement" style={styles.bonusContent}>
            {[
              'Modern React Ecosystem',
              'TypeScript with React',
              'Next.js Fundamentals',
              'Tailwind CSS',
              'Material UI',
              'React Query',
              'Zustand',
              'Vite',
              'AI-Powered React Development',
            ].map((bonus, idx) => (
              <View key={idx} style={styles.bonusItem}>
                <SymbolView tintColor="#eab308" name="star.fill" size={12} />
                <ThemedText type="small" style={{ marginLeft: Spacing.one }}>
                  {bonus}
                </ThemedText>
              </View>
            ))}
          </ThemedView>
        </View>

        {/* Built Projects Summary */}
        <View style={styles.bonusSection}>
          <ThemedText type="subtitle" style={styles.bonusTitle}>
            💼 Real-World Projects You&apos;ll Build
          </ThemedText>
          <View style={styles.projectsGrid}>
            {[
              'Todo Application',
              'Expense Tracker',
              'Weather Dashboard',
              'Movie Search App',
              'E-Commerce Store',
              'Admin Dashboard',
              'Chat Application',
              'Job Portal',
              'Social Media Clone',
              'AI-Powered React Assistant',
            ].map((p, idx) => (
              <ThemedView key={idx} type="backgroundElement" style={styles.projectCard}>
                <SymbolView tintColor="#10b981" name="checkmark.seal.fill" size={14} />
                <ThemedText type="smallBold">{p}</ThemedText>
              </ThemedView>
            ))}
          </View>
        </View>

      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  container: {
    maxWidth: MaxContentWidth,
    flexGrow: 1,
    paddingHorizontal: Spacing.four,
    width: '100%',
  },
  titleContainer: {
    gap: Spacing.two,
    alignItems: 'center',
    paddingVertical: Spacing.five,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  centerText: {
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 20,
    marginTop: Spacing.one,
  },
  sectionsWrapper: {
    gap: Spacing.three,
  },
  moduleContent: {
    paddingVertical: Spacing.one,
    gap: Spacing.one,
  },
  topicLine: {
    lineHeight: 18,
    marginLeft: Spacing.two,
  },
  projectBox: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.two,
    borderRadius: Spacing.one,
    marginTop: Spacing.two,
  },
  sectionSeparator: {
    height: 1,
    backgroundColor: '#2e3135',
    marginVertical: Spacing.five,
  },
  bonusSection: {
    gap: Spacing.three,
    marginBottom: Spacing.five,
  },
  bonusTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  bonusContent: {
    padding: Spacing.three,
    borderRadius: Spacing.two,
    gap: Spacing.two,
  },
  bonusItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  projectsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  projectCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.two,
  },
});
