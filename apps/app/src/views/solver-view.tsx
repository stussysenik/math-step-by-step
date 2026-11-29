import { useCallback, useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { api, type Mode, type Problem, type SolveResponse } from "@/src/api";
import { AnswerView } from "@/src/components/answer-view";
import { DependencyChain } from "@/src/components/dependency-chain";
import { ProblemLibrary, type LibraryState } from "@/src/components/problem-library";
import { colors, radius, space, touch, typeSize } from "design-system";
import { useTheme } from "@/src/session";

const MODES: Mode[] = ["clearest", "fastest"];

export function SolverView() {
  const palette = colors(useTheme());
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
      style={[styles.page, { backgroundColor: palette.paper }]}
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
          accessibilityLabel="Problem"
          placeholderTextColor={palette.inkTertiary}
          style={[styles.input, { borderColor: palette.controlBorder, backgroundColor: palette.surface, color: palette.ink }]}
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
                accessibilityRole="button"
                accessibilityLabel={option}
                accessibilityState={{ selected: mode === option }}
                onPress={() => setMode(option)}
                style={[
                  styles.mode,
                  {
                    borderColor: mode === option ? palette.accent : palette.controlBorder,
                    backgroundColor: mode === option ? palette.accentSoft : palette.surface,
                  },
                ]}
              >
                <Text style={[styles.modeText, { color: mode === option ? palette.accent : palette.ink }]}>
                  {option}
                </Text>
              </Pressable>
            ))}
          </View>
          <Pressable
            testID="solve"
            accessibilityRole="button"
            accessibilityLabel="Solve"
            accessibilityState={{ disabled: busy }}
            onPress={() => void runSolve(problem, mode)}
            disabled={busy}
            style={[styles.solve, { backgroundColor: palette.accent }]}
          >
            <Text style={[styles.solveText, { color: palette.paper }]}>Solve</Text>
          </Pressable>
        </View>
      </View>

      <AnswerView busy={busy} error={error} result={result} />
      <Text style={[styles.footer, { color: palette.inkSecondary }]}>SymPy · local · free</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {},
  content: { maxWidth: 760, width: "100%", alignSelf: "center", padding: space[5], gap: space[4] },
  editor: { gap: space[3] },
  input: {
    borderWidth: 1,
    borderRadius: radius.md,
    borderCurve: "continuous",
    padding: space[3],
    minHeight: touch,
    fontSize: typeSize.body,
  },
  row: { flexDirection: "row", gap: space[3], alignItems: "center" },
  modes: { flexDirection: "row", gap: space[2] },
  mode: {
    borderWidth: 1,
    borderRadius: radius.md,
    borderCurve: "continuous",
    paddingVertical: space[2],
    paddingHorizontal: space[3],
    minHeight: touch,
    justifyContent: "center",
  },
  modeText: { fontSize: typeSize.chrome },
  solve: {
    marginLeft: "auto",
    borderRadius: radius.md,
    borderCurve: "continuous",
    paddingVertical: space[2],
    paddingHorizontal: space[5],
    minHeight: touch,
    justifyContent: "center",
  },
  solveText: { fontSize: typeSize.chrome, fontWeight: "600" },
  footer: { fontSize: typeSize.micro, textAlign: "center" },
});
