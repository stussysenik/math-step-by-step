import { useCallback, useEffect, useMemo, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { colors, space, typeSize, touch } from "design-system";
import type { Problem } from "contracts";
import { api } from "@/src/api";
import { useTheme } from "@/src/session";
import { useFeature } from "@/src/features";

type State = "loading" | "error" | "empty" | "content";

export function LibraryView() {
  const theme = useTheme();
  const palette = colors(theme);
  const showFilter = useFeature("library-text-filter");
  const showTopics = useFeature("library-topic-filter");
  const showTags = useFeature("library-concept-tags");
  const showSource = useFeature("library-source-license");
  const [state, setState] = useState<State>("loading");
  const [items, setItems] = useState<Problem[]>([]);
  const [text, setText] = useState("");
  const [topic, setTopic] = useState<string | null>(null);

  const load = useCallback(async () => {
    setState("loading");
    try {
      const found = await api.problems();
      setItems(found);
      setState(found.length ? "content" : "empty");
    } catch {
      setState("error");
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const topics = useMemo(() => [...new Set(items.map((item) => item.topic))], [items]);
  const visible = useMemo(
    () => items.filter((item) => {
      const matchesText = !text || item.statement.toLowerCase().includes(text.toLowerCase());
      const matchesTopic = !topic || item.topic === topic;
      return matchesText && matchesTopic;
    }),
    [items, text, topic],
  );

  function open(problem: Problem) {
    router.push({ pathname: "/", params: { problem: problem.id } });
  }

  return (
    <View style={[styles.page, { backgroundColor: palette.paper }]}>
      {showFilter && (
        <TextInput
          testID="library-filter"
          nativeID="library-filter"
          accessibilityLabel="Find problems"
          value={text}
          onChangeText={setText}
          placeholder="Find"
          placeholderTextColor={palette.inkTertiary}
          style={[styles.input, { borderColor: palette.controlBorder, color: palette.ink, backgroundColor: palette.surface }]}
        />
      )}
      {showTopics && topics.length > 0 && (
        <FlatList
          horizontal
          data={topics}
          keyExtractor={(item) => item}
          style={styles.topics}
          renderItem={({ item }) => (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={item}
              accessibilityState={{ selected: topic === item }}
              onPress={() => setTopic(topic === item ? null : item)}
              style={[styles.chip, { borderColor: palette.controlBorder, backgroundColor: topic === item ? palette.accentSoft : palette.surface }]}
            >
              <Text style={[styles.chipText, { color: topic === item ? palette.accent : palette.inkSecondary }]}>{item}</Text>
            </Pressable>
          )}
        />
      )}
      {state === "loading" && <Text style={[styles.note, { color: palette.inkSecondary }]}>Loading corpus</Text>}
      {state === "error" && (
        <Pressable
          testID="library-retry"
          accessibilityRole="button"
          accessibilityLabel="Retry loading the corpus"
          onPress={() => void load()}
          style={styles.note}
        >
          <Text accessibilityRole="alert" style={{ color: palette.refused }}>Corpus unavailable · Retry</Text>
        </Pressable>
      )}
      {state === "empty" && <Text style={[styles.note, { color: palette.inkSecondary }]}>No problems</Text>}
      {state === "content" && visible.length === 0 && (
        <Text style={[styles.note, { color: palette.inkSecondary }]}>No match</Text>
      )}
      <FlatList
        data={visible}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable
            testID={`problem-${item.id}`}
            accessibilityRole="button"
            accessibilityLabel={`${item.topic}: ${item.statement}`}
            onPress={() => open(item)}
            style={[styles.row, { borderBottomColor: palette.hairline }]}
          >
            <Text style={[styles.statement, { color: palette.ink }]}>{item.statement}</Text>
            <Text style={[styles.meta, { color: palette.inkSecondary }]}>{item.topic}</Text>
            {showTags && item.concepts.length > 0 && (
              <Text style={[styles.meta, { color: palette.inkTertiary }]}>{item.concepts.join(" · ")}</Text>
            )}
            {showSource && (
              <Text style={[styles.meta, { color: palette.inkTertiary }]}>
                {item.source.kind} · {item.source.pointer} · {item.source.license}
              </Text>
            )}
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: space[4], gap: space[2] },
  input: { borderWidth: 1, borderRadius: 4, padding: space[3], fontSize: typeSize.body, minHeight: touch },
  topics: { flexGrow: 0, maxHeight: 48 },
  chip: { borderWidth: 1, borderRadius: 4, paddingHorizontal: space[3], minHeight: touch, justifyContent: "center", marginRight: space[2] },
  chipText: { fontSize: typeSize.chrome },
  note: { paddingVertical: space[5], fontSize: typeSize.body },
  list: { gap: 0 },
  row: { borderBottomWidth: 1, paddingVertical: space[3], gap: space[1] },
  statement: { fontSize: typeSize.body },
  meta: { fontSize: typeSize.micro },
});
