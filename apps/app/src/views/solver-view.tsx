import { useCallback, useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { api, type Mode, type Problem, type SolveResponse } from "@/src/api";
import { AnswerView } from "@/src/components/answer-view";
import { DependencyChain } from "@/src/components/dependency-chain";
import { ProblemLibrary, type LibraryState } from "@/src/components/problem-library";
import { colors } from "@/theme/colors";

const MODES: Mode[] = ["clearest", "fastest"];

export function SolverView() {
  const { problem: linkedId } = useLocalSearchParams<{ problem?: string }>();
  const [problems, setProblems] = useState<Problem[]>([]);
  const [libraryState, setLibraryState] = useState<LibraryState>("loading");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [problem, setProblem] = useState("");
  const [mode, setMode] = useState<Mode>("clearest");
  const [result, setResult] = useState<SolveResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const loadCorpus = useCallback(async () => {
    setLibraryState("loading");
    try {
      const items = await api.problems();
      setProblems(items);
      setLibraryState(items.length ? "content" : "empty");
      const requested = linkedId && items.some((item) => item.id === linkedId) ? linkedId : items[0]?.id;
      setActiveId(requested ?? null);
    } catch {
      setLibraryState("error");
    }
  }, [linkedId]);

  useEffect(() => {
    void loadCorpus();
  }, [loadCorpus]);

  const runSolve = useCallback(async (text: string, selectedMode: Mode) => {
    setBusy(true);
    setError(null);
    setResult(null);
    try {
      setResult(await api.solve(text, selectedMode));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Engine unavailable");
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    const selected = problems.find((item) => item.id === activeId);
    if (selected) {
      setProblem(selected.statement);
      void runSolve(selected.statement, mode);
    }
  }, [activeId, problems, mode, runSolve]);

  function selectProblem(id: string) {
    setActiveId(id);
    router.setParams({ problem: id });
  }

  const active = problems.find((item) => item.id === activeId) ?? null;

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
    >
      <ProblemLibrary
        state={libraryState}
        problems={problems}
        activeId={activeId}
        onSelect={selectProblem}
        onRetry={() => void loadCorpus()}
      />
      <DependencyChain problem={active} problems={problems} onSelect={selectProblem} />

      <View style={styles.editor}>
        <TextInput
          testID="problem-input"
          nativeID="problem-input"
          style={styles.input}
          value={problem}
          onChangeText={setProblem}
          placeholder="3*x + 5 = 11"
          autoCapitalize="none"
          autoCorrect={false}
          selectTextOnFocus
        />
        <View style={styles.row}>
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
          <Pressable
            testID="solve"
            onPress={() => void runSolve(problem, mode)}
            disabled={busy}
            style={styles.solve}
          >
            <Text style={styles.solveText}>Solve</Text>
          </Pressable>
        </View>
      </View>

      <AnswerView busy={busy} error={error} result={result} />
      <Text style={styles.footer}>SymPy · local · free</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { backgroundColor: colors.background },
  content: { maxWidth: 760, width: "100%", alignSelf: "center", padding: 20, gap: 18 },
  editor: { gap: 10 },
  input: {
    borderWidth: 1,
    borderColor: colors.separator,
    borderRadius: 12,
    borderCurve: "continuous",
    backgroundColor: colors.surface,
    color: colors.label,
    padding: 14,
    fontSize: 15,
  },
  row: { flexDirection: "row", gap: 10, alignItems: "center" },
  modes: { flexDirection: "row", gap: 6 },
  mode: {
    borderWidth: 1,
    borderColor: colors.separator,
    borderRadius: 10,
    borderCurve: "continuous",
    paddingVertical: 9,
    paddingHorizontal: 12,
  },
  modeActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  modeText: { fontSize: 13, color: colors.label },
  modeTextActive: { color: colors.background, fontWeight: "600" },
  solve: {
    marginLeft: "auto",
    backgroundColor: colors.label,
    borderRadius: 10,
    borderCurve: "continuous",
    paddingVertical: 9,
    paddingHorizontal: 20,
  },
  solveText: { color: colors.background, fontSize: 13, fontWeight: "600" },
  footer: { fontSize: 11, color: colors.secondary, textAlign: "center" },
});
