import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import type { SolveResponse } from "@/src/api";
import { colors } from "@/theme/colors";

type Props = { busy: boolean; error: string | null; result: SolveResponse | null };

export function AnswerView({ busy, error, result }: Props) {
  if (busy) {
    return (
      <View testID="answer-loading" style={styles.card}>
        <ActivityIndicator color={colors.accent} />
      </View>
    );
  }
  if (error) {
    return (
      <View testID="answer-error" style={styles.card}>
        <Text selectable style={[styles.reason, { color: colors.danger }]}>
          {error}
        </Text>
      </View>
    );
  }
  if (!result) return null;

  const refused = result.badge === "refused";
  return (
    <View testID="answer" style={styles.card}>
      <View style={styles.summary}>
        <Text
          selectable
          testID="badge"
          style={[styles.badge, { color: refused ? colors.danger : colors.accent }]}
        >
          {result.badge}
        </Text>
        <Text testID="step-count" style={[styles.count, { color: colors.secondary }]}>
          {result.step_count} steps
        </Text>
      </View>

      {refused ? (
        <Text selectable testID="reason" style={[styles.reason, { color: colors.secondary }]}>
          {result.reason}
        </Text>
      ) : (
        <>
          <Text selectable testID="final-answer" style={styles.final}>
            {result.answer}
          </Text>
          <View style={styles.timeline}>
            {result.steps.map((step) => (
              <View key={step.index} testID={`step-${step.index}`} style={styles.step}>
                <View style={styles.rail}>
                  <View style={styles.dot}>
                    <Text style={styles.dotText}>{step.index}</Text>
                  </View>
                  {step.index < result.step_count ? <View style={styles.line} /> : null}
                </View>
                <View style={styles.stepBody}>
                  <Text selectable style={styles.claim}>
                    {step.claim}
                  </Text>
                  <Text selectable style={[styles.check, { color: colors.secondary }]}>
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
    backgroundColor: colors.surface,
    borderColor: colors.separator,
    borderWidth: 1,
    borderCurve: "continuous",
    borderRadius: 14,
    padding: 16,
    gap: 12,
    boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
  },
  summary: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  badge: { fontSize: 12, fontWeight: "700", textTransform: "uppercase", letterSpacing: 1 },
  count: { fontSize: 12, fontVariant: ["tabular-nums"] },
  final: { fontSize: 26, fontWeight: "700", color: colors.label },
  reason: { fontSize: 14 },
  timeline: { gap: 0 },
  step: { flexDirection: "row", gap: 12 },
  rail: { alignItems: "center", width: 22 },
  dot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.background,
    borderColor: colors.accent,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  dotText: { fontSize: 11, color: colors.accent, fontVariant: ["tabular-nums"] },
  line: { width: 1, flex: 1, minHeight: 18, backgroundColor: colors.separator },
  stepBody: { flex: 1, paddingBottom: 16, gap: 3 },
  claim: { fontSize: 14, color: colors.label },
  check: { fontSize: 12 },
});
