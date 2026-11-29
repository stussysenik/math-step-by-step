import { useCallback, useEffect, useState } from "react";
import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import * as Clipboard from "expo-clipboard";
import { colors, space, typeSize, touch } from "design-system";
import type { Annotation, CheckResponse, LearnerContext, LearnerState, Problem, Prompt, SolveResponse } from "contracts";
import { api } from "@/src/api";
import { flushEvents, getSession, track, useTheme, type Theme } from "@/src/session";

export function StudyPanel({ section, book, page }: { section: string | null; book?: string; page: number }) {
  const theme = useTheme();
  const palette = colors(theme);
  const [problems, setProblems] = useState<Problem[]>([]);
  const [active, setActive] = useState<Problem | null>(null);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<SolveResponse | null>(null);
  const [grade, setGrade] = useState<CheckResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    api.problems(section ?? undefined).then((items) => {
      if (alive) setProblems(items);
    }).catch(() => { if (alive) setProblems([]); });
    return () => { alive = false; };
  }, [section]);

  async function solve(problem: Problem) {
    setActive(problem);
    setError(null);
    setGrade(null);
    try {
      const response = await api.solve(problem.statement, "clearest");
      setResult(response);
      track({ verb: "solve", page, section: section ?? undefined, object: problem.id, payload: {
        problem: problem.statement, badge: response.badge, step_count: response.step_count,
        answer: response.answer, reason: response.reason, kind: "problem",
      } });
      await flushEvents();
    } catch {
      setError("Engine unavailable");
    }
  }

  async function check() {
    if (!active) return;
    try {
      const response = await api.check(active.statement, answer, "clearest");
      setGrade(response);
      track({ verb: "check", page, section: section ?? undefined, object: active.id, payload: {
        correct: response.correct, answer,
      } });
    } catch {
      setError("Check unavailable");
    }
  }

  return (
    <View style={styles.block}>
      <FlatList
        data={problems}
        keyExtractor={(item) => item.id}
        style={styles.list}
        renderItem={({ item }) => (
          <Pressable
            testID={`study-${item.id}`}
            accessibilityRole="button"
            accessibilityLabel={`Solve ${item.statement}`}
            onPress={() => void solve(item)}
            style={[styles.row, { borderBottomColor: palette.hairline }]}
          >
            <Text style={[styles.body, { color: palette.ink }]}>{item.statement}</Text>
            <Text style={[styles.meta, { color: palette.inkSecondary }]}>{item.topic}</Text>
          </Pressable>
        )}
      />
      {problems.length === 0 && <Text style={[styles.note, { color: palette.inkSecondary }]}>No problems for this section</Text>}
      {active && result && (
        <View style={styles.answer}>
          <Text style={[styles.body, { color: result.badge === "verified" ? palette.verified : palette.refused }]}>
            {result.badge === "verified" ? `${result.answer} · ${result.step_count} steps` : result.reason ?? "Refused"}
          </Text>
          <TextInput
            testID="own-answer"
            nativeID="own-answer"
            accessibilityLabel="Your answer"
            value={answer}
            onChangeText={setAnswer}
            placeholder="Your answer"
            placeholderTextColor={palette.inkTertiary}
            style={[styles.input, { borderColor: palette.controlBorder, color: palette.ink, backgroundColor: palette.surface }]}
          />
          <Pressable
            testID="check-answer"
            accessibilityRole="button"
            accessibilityLabel="Check answer"
            onPress={() => void check()}
            style={[styles.button, { backgroundColor: palette.accent }]}
          >
            <Text style={[styles.buttonText, { color: palette.paper }]}>Check</Text>
          </Pressable>
          {grade && (
            <Text
              accessibilityLiveRegion="polite"
              style={[styles.body, { color: grade.correct ? palette.verified : palette.refused }]}
            >
              {grade.correct ? "Correct" : grade.reason ?? "Not correct"}
            </Text>
          )}
        </View>
      )}
      {error && (
        <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={[styles.note, { color: palette.refused }]}>
          {error}
        </Text>
      )}
    </View>
  );
}

export function TutorPanel({ theme }: { theme: Theme }) {
  const palette = colors(theme);
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [copied, setCopied] = useState("");

  useEffect(() => {
    let alive = true;
    api.prompts().then((items) => { if (alive) setPrompts(items); }).catch(() => { if (alive) setPrompts([]); });
    return () => { alive = false; };
  }, []);

  return (
    <ScrollView style={styles.list}>
      {prompts.map((prompt) => (
        <View key={prompt.id} style={[styles.row, { borderBottomColor: palette.hairline }]}>
          <Text style={[styles.body, { color: palette.ink }]}>{prompt.name}</Text>
          <Text style={[styles.meta, { color: palette.inkSecondary }]}>{prompt.blurb}</Text>
          <Pressable
            testID={`copy-prompt-${prompt.id}`}
            accessibilityRole="button"
            accessibilityLabel={`Copy prompt ${prompt.name}`}
            onPress={() => {
              void Clipboard.setStringAsync(prompt.system);
              setCopied(prompt.name);
              track({ verb: "copy_prompt", object: prompt.id });
            }}
            style={styles.button}
          >
            <Text style={[styles.buttonText, { color: palette.accent }]}>{copied === prompt.name ? "Copied" : "Copy"}</Text>
          </Pressable>
        </View>
      ))}
      {prompts.length === 0 && <Text style={[styles.note, { color: palette.inkSecondary }]}>No prompts</Text>}
    </ScrollView>
  );
}

export function ProgressPanel({ theme }: { theme: Theme }) {
  const palette = colors(theme);
  const [state, setState] = useState<LearnerState | null>(null);
  const [context, setContext] = useState<LearnerContext | null>(null);
  const [copied, setCopied] = useState(false);

  const load = useCallback(async () => {
    try {
      const [freshState, freshContext] = await Promise.all([
        api.learnerState(getSession()),
        api.learnerContext(getSession()),
      ]);
      setState(freshState);
      setContext(freshContext);
    } catch {
      setState(null);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  return (
    <ScrollView style={styles.list}>
      {state ? (
        <>
          <Text style={[styles.body, { color: palette.ink }]}>
            {`${state.pages_visited} pages · ${state.solves.verified} verified · ${state.solves.refused} refused`}
          </Text>
          <Text style={[styles.body, { color: palette.ink }]}>
            {`Own answers: ${state.checks.correct} correct of ${state.checks.total} checked`}
          </Text>
          <Text style={[styles.meta, { color: palette.inkSecondary }]}>
            {`${state.reveals} reveals · ${state.spots} spots · ${state.notes} notes`}
          </Text>
          {state.weak_pages.map((weak) => (
            <Text key={weak.page} style={[styles.meta, { color: palette.refused }]}>{`p ${weak.page} · ${weak.reason}`}</Text>
          ))}
          <Pressable
            testID="copy-packet"
            accessibilityRole="button"
            accessibilityLabel="Copy learner packet"
            onPress={() => {
              if (context) void Clipboard.setStringAsync(context.text);
              setCopied(true);
            }}
            style={styles.button}
          >
            <Text style={[styles.buttonText, { color: palette.accent }]}>{copied ? "Copied" : "Copy packet"}</Text>
          </Pressable>
        </>
      ) : (
        <Text style={[styles.note, { color: palette.inkSecondary }]}>No study events yet</Text>
      )}
    </ScrollView>
  );
}

export function AnnotationList({ items, theme, onDelete }: {
  items: Annotation[]; theme: Theme; onDelete: (id: string) => void;
}) {
  const palette = colors(theme);
  const [notes, setNotes] = useState<Record<string, string>>({});
  return (
    <ScrollView style={styles.list}>
      {items.map((item) => (
        <View key={item.id} style={[styles.row, { borderBottomColor: palette.hairline }]}>
          <Text style={[styles.meta, { color: palette.inkSecondary }]}>{`p ${item.page}`}</Text>
          <TextInput
            testID={`note-${item.id}`}
            nativeID={`note-${item.id}`}
            accessibilityLabel={`Note on page ${item.page ?? "?"}`}
            value={notes[item.id] ?? item.note}
            onChangeText={(text) => setNotes((current) => ({ ...current, [item.id]: text }))}
            onEndEditing={() => track({ verb: "note_edit", page: item.page ?? undefined, section: item.section ?? undefined, object: item.id, payload: { note: notes[item.id] ?? item.note } })}
            placeholder="Note"
            placeholderTextColor={palette.inkTertiary}
            style={[styles.input, { borderColor: palette.controlBorder, color: palette.ink, backgroundColor: palette.surface }]}
          />
          <Pressable
            testID={`delete-${item.id}`}
            accessibilityRole="button"
            accessibilityLabel={`Delete spot on page ${item.page ?? "?"}`}
            onPress={() => onDelete(item.id)}
            style={styles.button}
          >
            <Text style={[styles.buttonText, { color: palette.refused }]}>Delete</Text>
          </Pressable>
        </View>
      ))}
      {items.length === 0 && <Text style={[styles.note, { color: palette.inkSecondary }]}>No spots yet · tap the page to pin one</Text>}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  block: { gap: space[2], paddingVertical: space[2] },
  list: { maxHeight: 320 },
  row: { borderBottomWidth: 1, paddingVertical: space[2], gap: space[1] },
  answer: { gap: space[2], paddingVertical: space[2] },
  body: { fontSize: typeSize.body },
  meta: { fontSize: typeSize.micro },
  note: { fontSize: typeSize.body, paddingVertical: space[2] },
  input: { borderWidth: 1, borderRadius: 4, paddingHorizontal: space[3], minHeight: touch, fontSize: typeSize.body },
  button: { minHeight: touch, justifyContent: "center", paddingHorizontal: space[3] },
  buttonText: { fontSize: typeSize.chrome, fontWeight: "600" },
});
