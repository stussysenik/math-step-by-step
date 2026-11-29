import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { colors, radius, space, touch, typeSize } from "design-system";
import { useTheme } from "@/src/session";
import type { Problem } from "@/src/api";

export type LibraryState = "loading" | "error" | "empty" | "content";

type Props = {
  state: LibraryState;
  problems: Problem[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onRetry: () => void;
};

export function ProblemLibrary({ state, problems, activeId, onSelect, onRetry }: Props) {
  const palette = colors(useTheme());

  if (state === "loading") {
    return (
      <View testID="library-loading" style={styles.message} accessible accessibilityLabel="Loading corpus" accessibilityLiveRegion="polite">
        <Text style={[styles.muted, { color: palette.inkSecondary }]}>Loading corpus</Text>
      </View>
    );
  }
  if (state === "error") {
    return (
      <View testID="library-error" style={styles.message}>
        <Text style={[styles.muted, { color: palette.refused }]}>Corpus unavailable</Text>
        <Pressable
          testID="library-retry"
          accessibilityRole="button"
          accessibilityLabel="Retry loading the problem library"
          onPress={onRetry}
          style={[styles.retry, { borderColor: palette.controlBorder }]}
        >
          <Text style={[styles.retryText, { color: palette.accent }]}>Retry</Text>
        </Pressable>
      </View>
    );
  }
  if (state === "empty") {
    return (
      <View testID="library-empty" style={styles.message}>
        <Text style={[styles.muted, { color: palette.inkSecondary }]}>No problems yet</Text>
      </View>
    );
  }

  return (
    <ScrollView
      testID="library"
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.list}
    >
      {problems.map((item) => {
        const active = item.id === activeId;
        return (
          <Pressable
            key={item.id}
            testID={`problem-${item.id}`}
            accessibilityRole="button"
            accessibilityLabel={`${item.topic}: ${item.statement}`}
            accessibilityState={{ selected: active }}
            onPress={() => onSelect(item.id)}
            style={[
              styles.card,
              {
                borderColor: active ? palette.accent : palette.controlBorder,
                backgroundColor: active ? palette.accentSoft : palette.surface,
              },
            ]}
          >
            <Text style={[styles.topic, { color: active ? palette.accent : palette.inkSecondary }]}>
              {item.topic}
            </Text>
            <Text style={[styles.statement, { color: palette.ink }]}>
              {item.statement}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  list: { gap: space[3], paddingVertical: space[1] },
  card: {
    width: 190,
    minHeight: 88,
    padding: space[3],
    gap: space[2],
    borderRadius: radius.lg,
    borderWidth: 1,
  },
  topic: { fontSize: typeSize.micro },
  statement: { fontSize: typeSize.body, fontVariant: ["tabular-nums"] },
  message: {
    flexDirection: "row",
    alignItems: "center",
    gap: space[3],
    paddingVertical: space[4],
  },
  muted: { fontSize: typeSize.chrome },
  retry: {
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: space[3],
    paddingVertical: space[2],
    minHeight: touch,
    justifyContent: "center",
  },
  retryText: { fontSize: typeSize.chrome },
});
