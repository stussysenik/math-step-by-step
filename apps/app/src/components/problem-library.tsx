import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import type { Problem } from "@/src/api";
import { colors } from "@/theme/colors";

export type LibraryState = "loading" | "error" | "empty" | "content";

type Props = {
  state: LibraryState;
  problems: Problem[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onRetry: () => void;
};

export function ProblemLibrary({ state, problems, activeId, onSelect, onRetry }: Props) {
  if (state === "loading") {
    return (
      <View testID="library-loading" style={styles.message}>
        <Text style={styles.muted}>Loading corpus…</Text>
      </View>
    );
  }
  if (state === "error") {
    return (
      <View testID="library-error" style={styles.message}>
        <Text style={styles.muted}>Corpus unavailable</Text>
        <Pressable testID="library-retry" onPress={onRetry} style={styles.retry}>
          <Text style={styles.retryText}>Retry</Text>
        </Pressable>
      </View>
    );
  }
  if (state === "empty") {
    return (
      <View testID="library-empty" style={styles.message}>
        <Text style={styles.muted}>No problems yet</Text>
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
            onPress={() => onSelect(item.id)}
            style={[styles.card, active && styles.cardActive]}
          >
            <Text style={[styles.topic, active && styles.topicActive]}>{item.topic}</Text>
            <Text style={[styles.statement, active && styles.statementActive]}>
              {item.statement}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  list: { gap: 10, paddingVertical: 4 },
  card: {
    width: 190,
    minHeight: 88,
    padding: 12,
    gap: 6,
    borderRadius: 12,
    borderCurve: "continuous",
    borderWidth: 1,
    borderColor: colors.separator,
    backgroundColor: colors.background,
  },
  cardActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  topic: { fontSize: 11, color: colors.secondary },
  topicActive: { color: colors.background },
  statement: { fontSize: 14, color: colors.label, fontVariant: ["tabular-nums"] },
  statementActive: { color: colors.background, fontWeight: "600" },
  message: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 16,
  },
  muted: { fontSize: 13, color: colors.secondary },
  retry: {
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  retryText: { fontSize: 12, color: colors.accent },
});
