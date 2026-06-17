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

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentInset={insets}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}>
      <ThemedView style={styles.container}>
        <View style={styles.titleContainer}>
          <SymbolView tintColor="#3b82f6" name="book.pages.fill" size={32} />
          <ThemedText type="subtitle" style={styles.headerTitle}>React Core Syllabus</ThemedText>
          <ThemedText style={styles.centerText} themeColor="textSecondary">
            Learn the foundational concepts of React step-by-step. Use these cheat sheets to prepare for your conversation with the AI Tutor.
          </ThemedText>
        </View>

        <View style={styles.sectionsWrapper}>
          {/* Concept 1 */}
          <Collapsible title="1. What is React & JSX?">
            <ThemedView type="backgroundElement" style={styles.codeBlock}>
              <ThemedText type="code">
                {`const element = <h1>Hello, World!</h1>;`}
              </ThemedText>
            </ThemedView>
            <ThemedText type="small" style={styles.descText}>
              • **React** is a JavaScript library for building user interfaces, focusing on components.{"\n"}
              • **Virtual DOM**: React updates a virtual copy of the DOM, diffs the changes, and performs highly optimized updates to the real DOM.{"\n"}
              • **JSX (JavaScript XML)**: A syntax extension that lets you write HTML-like markup directly inside JavaScript files. Under the hood, it compiles to standard JS function calls.
            </ThemedText>
          </Collapsible>

          {/* Concept 2 */}
          <Collapsible title="2. Components & Props">
            <ThemedView type="backgroundElement" style={styles.codeBlock}>
              <ThemedText type="code">
                {`function UserCard({ name, age }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>
    </div>
  );
}`}
              </ThemedText>
            </ThemedView>
            <ThemedText type="small" style={styles.descText}>
              • **Components**: Reusable, self-contained building blocks that return UI. Can be functional or class-based (modern React uses functional components).{"\n"}
              • **Props (Properties)**: Custom inputs passed into a component. Props are **read-only** (immutable) and flow one-way down from parent to child.
            </ThemedText>
          </Collapsible>

          {/* Concept 3 */}
          <Collapsible title="3. State Management (useState)">
            <ThemedView type="backgroundElement" style={styles.codeBlock}>
              <ThemedText type="code">
                {`import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}`}
              </ThemedText>
            </ThemedView>
            <ThemedText type="small" style={styles.descText}>
              • **State**: A component&apos;s private, mutable local memory. Unlike props, changing state triggers a re-render of the component.{"\n"}
              • **useState**: Returns a pair: the current state value, and a dispatcher function to update the state.
            </ThemedText>
          </Collapsible>

          {/* Concept 4 */}
          <Collapsible title="4. Side Effects (useEffect)">
            <ThemedView type="backgroundElement" style={styles.codeBlock}>
              <ThemedText type="code">
                {`import { useEffect } from 'react';

useEffect(() => {
  console.log("Component mounted");
  return () => console.log("Cleanup");
}, []); // Empty dependency array`}
              </ThemedText>
            </ThemedView>
            <ThemedText type="small" style={styles.descText}>
              • **Side Effects**: Operations like data fetching, manual DOM manipulation, subscriptions, or setting up timers.{"\n"}
              • **Dependency Array**: Controls when the effect re-runs. If empty `[]`, it runs once on mount. If containing variables `[prop, state]`, it re-runs when any of those change.
            </ThemedText>
          </Collapsible>

          {/* Concept 5 */}
          <Collapsible title="5. Ref and Memoization">
            <ThemedView type="backgroundElement" style={styles.codeBlock}>
              <ThemedText type="code">
                {`const inputRef = useRef(null);
const memoizedValue = useMemo(() => computeValue(a), [a]);
const cachedFn = useCallback(() => doSomething(), []);`}
              </ThemedText>
            </ThemedView>
            <ThemedText type="small" style={styles.descText}>
              • **useRef**: Keeps a mutable value that doesn&apos;t trigger re-renders, or references direct DOM elements.{"\n"}
              • **useMemo**: Caches (memoizes) the computed *result* of a heavy function.{"\n"}
              • **useCallback**: Caches the *function definition* itself to prevent recreation during renders.
            </ThemedText>
          </Collapsible>

          {/* Concept 6 */}
          <Collapsible title="6. Global Context (useContext)">
            <ThemedView type="backgroundElement" style={styles.codeBlock}>
              <ThemedText type="code">
                {`const ThemeContext = createContext('light');
const theme = useContext(ThemeContext);`}
              </ThemedText>
            </ThemedView>
            <ThemedText type="small" style={styles.descText}>
              • **Context**: Solves the problem of &quot;prop drilling&quot; by providing a way to share values (like themes, language settings, or user sessions) globally across the entire component tree.
            </ThemedText>
          </Collapsible>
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
    gap: Spacing.four,
    paddingTop: Spacing.two,
  },
  codeBlock: {
    padding: Spacing.three,
    borderRadius: Spacing.two,
    marginVertical: Spacing.two,
  },
  descText: {
    lineHeight: 20,
    marginTop: Spacing.two,
  },
});
