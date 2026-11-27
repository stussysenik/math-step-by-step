import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { solve, type Mode, type SolveResponse } from "@/src/api";

const MODES: Mode[] = ["clearest", "fastest"];

export default function Home() {
  const [problem, setProblem] = useState("3*x + 5 = 11");
  const [mode, setMode] = useState<Mode>("clearest");
  const [result, setResult] = useState<SolveResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function run() {
    setBusy(true);
    setError(null);
    setResult(null);
    try {
      setResult(await solve(problem, mode));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Engine unavailable");
    } finally {
      setBusy(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>math-step-by-step</Text>
      <Text style={styles.subtitle}>Full answer. Verified steps.</Text>

      <TextInput
        testID="problem-input"
        style={styles.input}
        value={problem}
        onChangeText={setProblem}
        placeholder="3*x + 5 = 11"
        autoCapitalize="none"
        autoCorrect={false}
      />

      <View style={styles.modes}>
        {MODES.map((option) => (
          <Pressable
            key={option}
            testID={`mode-${option}`}
            onPress={() => setMode(option)}
            style={[styles.mode, mode === option && styles.modeActive]}
          >
            <Text style={[styles.modeText, mode === option && styles.modeTextActive]}>
              {option}
            </Text>
          </Pressable>
        ))}
      </View>

      <Pressable testID="solve" onPress={run} disabled={busy} style={styles.solve}>
        {busy ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.solveText}>Solve</Text>
        )}
      </Pressable>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      {result ? (
        <View testID="answer" style={styles.answer}>
          <View style={styles.summary}>
            <Text style={styles.badge}>{result.badge}</Text>
            <Text style={styles.count}>{result.step_count} steps</Text>
          </View>
          {result.badge === "refused" ? (
            <Text testID="reason" style={styles.reason}>
              {result.reason}
            </Text>
          ) : (
            <>
              <Text testID="final-answer" style={styles.finalAnswer}>
                {result.answer}
              </Text>
              {result.steps.map((step) => (
                <View key={step.index} testID={`step-${step.index}`} style={styles.step}>
                  <Text style={styles.stepIndex}>{step.index}</Text>
                  <View style={styles.stepBody}>
                    <Text style={styles.claim}>{step.claim}</Text>
                    <Text style={styles.check}>{step.check}</Text>
                  </View>
                </View>
              ))}
            </>
          )}
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flexGrow: 1,
    maxWidth: 720,
    width: "100%",
    alignSelf: "center",
    padding: 24,
    gap: 12,
  },
  title: { fontSize: 20, fontWeight: "600" },
  subtitle: { fontSize: 13, color: "#666", marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 12,
    fontSize: 14,
  },
  modes: { flexDirection: "row", gap: 8 },
  mode: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  modeActive: { backgroundColor: "#111", borderColor: "#111" },
  modeText: { fontSize: 13 },
  modeTextActive: { color: "#fff" },
  solve: {
    backgroundColor: "#111",
    borderRadius: 6,
    paddingVertical: 12,
    alignItems: "center",
  },
  solveText: { color: "#fff", fontSize: 14 },
  error: { color: "#b00020", fontSize: 13 },
  answer: { borderTopWidth: 1, borderColor: "#eee", paddingTop: 16, gap: 10 },
  summary: { flexDirection: "row", justifyContent: "space-between" },
  badge: { fontSize: 12, textTransform: "uppercase", color: "#2563eb" },
  count: { fontSize: 12, color: "#666" },
  finalAnswer: { fontSize: 18, fontWeight: "600" },
  reason: { fontSize: 14, color: "#666" },
  step: { flexDirection: "row", gap: 12, alignItems: "flex-start" },
  stepIndex: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#eee",
    textAlign: "center",
    fontSize: 12,
    lineHeight: 20,
  },
  stepBody: { flex: 1, gap: 2 },
  claim: { fontSize: 14 },
  check: { fontSize: 12, color: "#666" },
});
