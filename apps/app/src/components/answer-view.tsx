import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { colors, radius, space, typeSize } from "design-system";
import { useTheme } from "@/src/session";
import type { SolveResponse } from "@/src/api";

type Props = { busy: boolean; error: string | null; result: SolveResponse | null };

export function AnswerView({ busy, error, result }: Props) {
  const palette = colors(useTheme());
  const card = [styles.card, { backgroundColor: palette.surface, borderColor: palette.hairline }];

  if (busy) {
    return (
      <View
        testID="answer-loading"
        accessible
        accessibilityLabel="Solving"
        accessibilityLiveRegion="polite"
        style={card}
      >
        <ActivityIndicator color={palette.accent} />
      </View>
    );
  }
  if (error) {
    return (
      <View testID="answer-error" style={card}>
        <Text
          selectable
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
          style={[styles.reason, { color: palette.refused }]}
        >
          {error}
        </Text>
      </View>
    );
  }
  if (!result) return null;

  const refused = result.badge === "refused";
  return (
    <View testID="answer" style={card}>
      <View style={styles.summary}>
        <Text
          selectable
          testID="badge"
          style={[styles.badge, { color: refused ? palette.refused : palette.accent }]}
        >
          {result.badge}
        </Text>
        <Text testID="step-count" style={[styles.count, { color: palette.inkSecondary }]}>
          {result.step_count} steps
        </Text>
      </View>

      {refused ? (
        <Text
          selectable
          testID="reason"
          accessibilityRole="alert"
          style={[styles.reason, { color: palette.inkSecondary }]}
        >
          {result.reason}
        </Text>
      ) : (
        <>
          <Text selectable testID="final-answer" style={[styles.final, { color: palette.ink }]}>
            {result.answer}
          </Text>
          <View style={styles.timeline}>
            {result.steps.map((step) => (
              <View key={step.index} testID={`step-${step.index}`} style={styles.step}>
                <View style={styles.rail}>
                  <View
                    style={[
                      styles.dot,
                      { backgroundColor: palette.paper, borderColor: palette.accent },
                    ]}
                  >
                    <Text style={[styles.dotText, { color: palette.accent }]}>{step.index}</Text>
                  </View>
                  {step.index < result.step_count ? (
                    <View style={[styles.line, { backgroundColor: palette.hairline }]} />
                  ) : null}
                </View>
                <View style={styles.stepBody}>
                  <Text selectable style={[styles.claim, { color: palette.ink }]}>
                    {step.claim}
                  </Text>
                  <Text selectable style={[styles.check, { color: palette.inkSecondary }]}>
                    {step.check}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: space[4],
    gap: space[3],
  },
  summary: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  badge: {
    fontSize: typeSize.chrome,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  count: { fontSize: typeSize.chrome, fontVariant: ["tabular-nums"] },
  final: { fontSize: typeSize.display, fontWeight: "700" },
  reason: { fontSize: typeSize.body },
  timeline: { gap: 0 },
  step: { flexDirection: "row", gap: space[3] },
  rail: { alignItems: "center", width: 22 },
  dot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  dotText: { fontSize: typeSize.micro, fontVariant: ["tabular-nums"] },
  line: { width: 1, flex: 1, minHeight: 18 },
  stepBody: { flex: 1, paddingBottom: space[4], gap: space[1] },
  claim: { fontSize: typeSize.body },
  check: { fontSize: typeSize.chrome },
});
