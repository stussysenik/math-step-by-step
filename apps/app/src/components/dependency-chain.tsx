import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, radius, space, touch, typeSize } from "design-system";
import { useTheme } from "@/src/session";
import type { Problem } from "@/src/api";

type Props = {
  problem: Problem | null;
  problems: Problem[];
  onSelect: (id: string) => void;
};

export function DependencyChain({ problem, problems, onSelect }: Props) {
  const palette = colors(useTheme());
  if (!problem) return null;
  const title = (id: string) => problems.find((item) => item.id === id)?.topic ?? id;
  const chip = {
    borderColor: palette.controlBorder,
    backgroundColor: palette.surface,
  };

  return (
    <View style={styles.wrap}>
      <Text accessibilityRole="header" style={[styles.heading, { color: palette.inkSecondary }]}>
        Problem path
      </Text>
      <View style={styles.row}>
        {problem.requires.map((id) => (
          <Pressable
            key={id}
            testID={`dep-${id}`}
            accessibilityRole="button"
            accessibilityLabel={`Previous topic: ${title(id)}`}
            onPress={() => onSelect(id)}
            style={[styles.chip, chip]}
          >
            <Text selectable style={[styles.chipText, { color: palette.ink }]}>
              ← {title(id)}
            </Text>
          </Pressable>
        ))}
        <View testID="current-problem" style={[styles.chip, { backgroundColor: palette.accentSoft, borderColor: palette.accent }]}>
          <Text selectable style={[styles.chipText, { color: palette.accent, fontWeight: "600" }]}>
            {problem.topic}
          </Text>
        </View>
        {problem.next.map((id) => (
          <Pressable
            key={id}
            testID={`dep-${id}`}
            accessibilityRole="button"
            accessibilityLabel={`Next topic: ${title(id)}`}
            onPress={() => onSelect(id)}
            style={[styles.chip, chip]}
          >
            <Text selectable style={[styles.chipText, { color: palette.ink }]}>
              {title(id)} →
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: space[2] },
  heading: {
    fontSize: typeSize.chrome,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  row: { flexDirection: "row", flexWrap: "wrap", gap: space[2] },
  chip: {
    minHeight: touch,
    justifyContent: "center",
    paddingVertical: space[2],
    paddingHorizontal: space[3],
    borderRadius: radius.md,
    borderWidth: 1,
  },
  chipText: { fontSize: typeSize.chrome },
});
