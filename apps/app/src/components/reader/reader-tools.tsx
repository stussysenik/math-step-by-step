import { useState } from "react";
import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import * as Clipboard from "expo-clipboard";
import { colors, space, typeSize, touch } from "design-system";
import type { DeckCoverage, DeckItem, LocateResponse, Mode, SolveResponse, Step } from "contracts";
import { api } from "@/src/api";
import type { Theme } from "@/src/session";

const MODES: Mode[] = ["clearest", "fastest"];

export function LocateBar({ theme, book, onHit }: {
  theme: Theme; book?: string; onHit: (page: number, lineId?: string) => void;
}) {
  const palette = colors(theme);
  const [text, setText] = useState("");
  const [result, setResult] = useState<LocateResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function run() {
    setError(null);
    try {
      setResult(await api.locate(text, book));
    } catch {
      setError("Locate unavailable");
    }
  }

  return (
    <View style={styles.block}>
      <View style={styles.row}>
        <TextInput
          testID="locate-input"
          nativeID="locate-input"
          value={text}
          onChangeText={setText}
          placeholder="p 42 · §1.3 · (6) · text"
          placeholderTextColor={palette.inkTertiary}
          style={[styles.input, { borderColor: palette.controlBorder, color: palette.ink, backgroundColor: palette.surface }]}
        />
        <Pressable testID="locate-run" onPress={() => void run()} style={[styles.button, { backgroundColor: palette.accent }]}>
          <Text style={[styles.buttonText, { color: palette.paper }]}>Find</Text>
        </Pressable>
      </View>
      {error && <Text style={[styles.note, { color: palette.refused }]}>{error}</Text>}
      {result && result.hits.length === 0 && (
        <Text style={[styles.note, { color: palette.inkSecondary }]}>No hit</Text>
      )}
      {result && result.hits.length > 0 && (
        <FlatList
          data={result.hits}
          keyExtractor={(item, index) => `${item.page}-${index}`}
          style={styles.hits}
          renderItem={({ item }) => (
            <Pressable
              testID={`locate-${item.page}`}
              onPress={() => onHit(item.page, item.line?.id)}
              style={[styles.hit, { borderBottomColor: palette.hairline }]}
            >
              <Text style={[styles.hitPage, { color: palette.accent }]}>{`p ${item.page}`}</Text>
              <Text style={[styles.hitText, { color: palette.ink }]} numberOfLines={2}>{item.snippet}</Text>
              {item.section && <Text style={[styles.meta, { color: palette.inkTertiary }]}>{item.section}</Text>}
            </Pressable>
          )}
        />
      )}
    </View>
  );
}

export function AskComposer({ quote, theme, onSolved }: {
  quote: string; theme: Theme; onSolved: (response: SolveResponse) => void;
}) {
  const palette = colors(theme);
  const [text, setText] = useState(quote);
  const [mode, setMode] = useState<Mode>("clearest");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function ask() {
    setBusy(true);
    setError(null);
    try {
      const response = await api.solve(text || quote, mode);
      if (response.badge === "refused") setError(response.reason ?? "Refused");
      else onSolved(response);
    } catch {
      setError("Engine unavailable");
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={styles.block}>
      {quote ? <Text style={[styles.quote, { color: palette.inkSecondary }]} numberOfLines={2}>{`“${quote}”`}</Text> : null}
      <TextInput
        testID="ask-input"
        nativeID="ask-input"
        value={text}
        onChangeText={setText}
        placeholder="Ask about this line"
        placeholderTextColor={palette.inkTertiary}
        style={[styles.input, { borderColor: palette.controlBorder, color: palette.ink, backgroundColor: palette.surface }]}
      />
      <View style={styles.row}>
        {MODES.map((option) => (
          <Pressable
            key={option}
            testID={`ask-mode-${option}`}
            onPress={() => setMode(option)}
            style={[styles.chip, { borderColor: palette.controlBorder, backgroundColor: mode === option ? palette.accentSoft : palette.surface }]}
          >
            <Text style={[styles.chipText, { color: mode === option ? palette.accent : palette.inkSecondary }]}>{option}</Text>
          </Pressable>
        ))}
        <Pressable testID="ask-run" onPress={() => void ask()} disabled={busy} style={[styles.button, { backgroundColor: palette.accent }]}>
          <Text style={[styles.buttonText, { color: palette.paper }]}>{busy ? "Busy" : "Ask"}</Text>
        </Pressable>
      </View>
      {error && <Text style={[styles.note, { color: palette.refused }]}>{error}</Text>}
    </View>
  );
}

export function StepPlayer({ steps, theme, onShowAll }: {
  steps: Step[]; theme: Theme; onShowAll: () => void;
}) {
  const palette = colors(theme);
  const [index, setIndex] = useState(0);
  if (!steps.length) return <Text style={[styles.note, { color: palette.inkSecondary }]}>No steps</Text>;
  const step = steps[Math.min(index, steps.length - 1)]!;
  return (
    <View style={styles.block}>
      <Text style={[styles.count, { color: palette.inkSecondary }]}>{`${index + 1}/${steps.length}`}</Text>
      <Text style={[styles.stepClaim, { color: palette.ink }]}>{step.claim}</Text>
      <Text style={[styles.meta, { color: palette.accent }]}>{`${step.tool} · ${step.check}`}</Text>
      <View style={styles.row}>
        <Pressable testID="step-prev" onPress={() => setIndex(Math.max(0, index - 1))} style={styles.button}>
          <Text style={[styles.buttonText, { color: palette.accent }]}>Prev</Text>
        </Pressable>
        <Pressable testID="step-next" onPress={() => setIndex(Math.min(steps.length - 1, index + 1))} style={styles.button}>
          <Text style={[styles.buttonText, { color: palette.accent }]}>Next</Text>
        </Pressable>
        <Pressable testID="step-all" onPress={onShowAll} style={styles.button}>
          <Text style={[styles.buttonText, { color: palette.accent }]}>Show all</Text>
        </Pressable>
      </View>
    </View>
  );
}

export function StepList({ steps, theme }: { steps: Step[]; theme: Theme }) {
  const palette = colors(theme);
  return (
    <ScrollView style={styles.hits}>
      {steps.map((step) => (
        <View key={step.index} style={[styles.hit, { borderBottomColor: palette.hairline }]}>
          <Text style={[styles.hitPage, { color: palette.accent }]}>{step.index}</Text>
          <Text style={[styles.hitText, { color: palette.ink }]}>{step.claim}</Text>
          <Text style={[styles.meta, { color: palette.inkTertiary }]}>{step.check}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

export function DeckPanel({ theme, book, coverage }: {
  theme: Theme; book?: string; coverage: DeckCoverage[];
}) {
  const palette = colors(theme);
  const [items, setItems] = useState<DeckItem[]>([]);
  const [section, setSection] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [trace, setTrace] = useState("");

  async function open(id: string) {
    setSection(id);
    setBusy(true);
    try {
      const found = await api.deckSection(id, book);
      setItems(found.items);
    } catch {
      setItems([]);
    } finally {
      setBusy(false);
    }
  }

  async function build() {
    setBusy(true);
    try {
      const result = await api.deckBuild(book);
      setTrace(`Built ${result.done}`);
    } catch {
      setTrace("Build unavailable");
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={styles.block}>
      <Pressable testID="deck-build" onPress={() => void build()} disabled={busy} style={styles.button}>
        <Text style={[styles.buttonText, { color: palette.accent }]}>Build book</Text>
      </Pressable>
      {trace ? <Text style={[styles.meta, { color: palette.inkSecondary }]}>{trace}</Text> : null}
      <FlatList
        data={coverage}
        keyExtractor={(item) => item.id}
        style={styles.hits}
        renderItem={({ item }) => (
          <Pressable
            testID={`section-${item.id}`}
            onPress={() => void open(item.id)}
            style={[styles.hit, { borderBottomColor: palette.hairline, backgroundColor: section === item.id ? palette.accentSoft : "transparent" }]}
          >
            <Text style={[styles.hitText, { color: palette.ink }]}>{item.title}</Text>
            <Text style={[styles.meta, { color: palette.inkSecondary }]}>
              {`${item.verified} verified · ${item.refused} refused · ${item.pending} pending`}
            </Text>
          </Pressable>
        )}
      />
      {busy && <Text style={[styles.note, { color: palette.inkSecondary }]}>Loading</Text>}
      {section && !busy && items.length === 0 && <Text style={[styles.note, { color: palette.inkSecondary }]}>No examples</Text>}
      {items.map((item) => (
        <View key={item.id} style={[styles.hit, { borderBottomColor: palette.hairline }]}>
          <Text style={[styles.hitText, { color: palette.ink }]}>{item.statement}</Text>
          <Text style={[styles.meta, { color: item.badge === "verified" ? palette.verified : palette.refused }]}>
            {item.badge === "verified" ? `${item.answer} · ${item.step_count} steps` : item.reason ?? "Refused"}
          </Text>
        </View>
      ))}
    </View>
  );
}

export function copyText(text: string): Promise<boolean> {
  return Clipboard.setStringAsync(text);
}

const styles = StyleSheet.create({
  block: { gap: space[2], paddingVertical: space[2] },
  row: { flexDirection: "row", alignItems: "center", gap: space[2], flexWrap: "wrap" },
  input: { flex: 1, minWidth: 160, borderWidth: 1, borderRadius: 4, paddingHorizontal: space[3], minHeight: touch, fontSize: typeSize.body },
  button: { minHeight: touch, justifyContent: "center", paddingHorizontal: space[3], borderRadius: 4 },
  buttonText: { fontSize: typeSize.chrome, fontWeight: "600" },
  chip: { borderWidth: 1, borderRadius: 4, paddingHorizontal: space[3], justifyContent: "center", minHeight: touch },
  chipText: { fontSize: typeSize.chrome },
  note: { fontSize: typeSize.body, paddingVertical: space[2] },
  count: { fontSize: typeSize.chrome },
  quote: { fontSize: typeSize.body },
  stepClaim: { fontSize: typeSize.body },
  meta: { fontSize: typeSize.micro },
  hits: { maxHeight: 260 },
  hit: { borderBottomWidth: 1, paddingVertical: space[2], gap: space[1] },
  hitPage: { fontSize: typeSize.chrome, fontWeight: "600" },
  hitText: { fontSize: typeSize.body },
});
