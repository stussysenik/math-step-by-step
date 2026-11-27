import { Pressable, StyleSheet, Text, View } from "react-native";
import type { Problem } from "@/src/api";
import { colors } from "@/theme/colors";

type Props = {
  problem: Problem | null;
  problems: Problem[];
  onSelect: (id: string) => void;
};

export function DependencyChain({ problem, problems, onSelect }: Props) {
  if (!problem) return null;
  const title = (id: string) => problems.find((item) => item.id === id)?.topic ?? id;

  return (
    <View style={styles.wrap}>
      <Text style={styles.heading}>Problem path</Text>
      <View style={styles.row}>
        {problem.requires.map((id) => (
          <Pressable
            key={id}
            testID={`dep-${id}`}
            onPress={() => onSelect(id)}
            style={styles.chip}
          >
            <Text selectable style={styles.chipText}>
              ← {title(id)}
            </Text>
          </Pressable>
        ))}
        <View testID="current-problem" style={[styles.chip, styles.current]}>
          <Text selectable style={[styles.chipText, styles.currentText]}>
            {problem.topic}
          </Text>
        </View>
        {problem.next.map((id) => (
          <Pressable
            key={id}
            testID={`dep-${id}`}
            onPress={() => onSelect(id)}
            style={styles.chip}
          >
            <Text selectable style={styles.chipText}>
              {title(id)} →
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 8 },
  heading: { fontSize: 12, color: colors.secondary, textTransform: "uppercase", letterSpacing: 1 },
  row: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderCurve: "continuous",
    borderWidth: 1,
    borderColor: colors.separator,
    backgroundColor: colors.background,
  },
  chipText: { fontSize: 12, color: colors.label },
  current: { backgroundColor: colors.accent, borderColor: colors.accent },
  currentText: { color: colors.background, fontWeight: "600" },
});
