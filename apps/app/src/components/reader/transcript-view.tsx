import { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import * as Clipboard from "expo-clipboard";
import { colors, space, typeSize, touch } from "design-system";
import type { Annotation, BookLine } from "contracts";
import { buildTranscript, transcriptToText, type SourceEntry } from "@/src/lib/transcript";
import type { Theme } from "@/src/session";

type Props = {
  lines: BookLine[];
  notes: Annotation[];
  page: number;
  sectionNumber: string | null;
  theme: Theme;
  available: boolean;
  onShow: (entry: SourceEntry) => void;
};

export function TranscriptView({ lines, notes, page, sectionNumber, theme, available, onShow }: Props) {
  const palette = colors(theme);
  const [copied, setCopied] = useState(false);
  const transcript = useMemo(
    () => buildTranscript(available ? lines : [], notes, page, sectionNumber),
    [lines, notes, page, sectionNumber, available],
  );

  async function copy() {
    await Clipboard.setStringAsync(transcriptToText(transcript));
    setCopied(true);
  }

  if (!available) {
    return <Text style={[styles.note, { color: palette.inkSecondary }]}>Line map unavailable · re-import the PDF</Text>;
  }
  if (!transcript.entries.length) {
    return <Text style={[styles.note, { color: palette.inkSecondary }]}>No text on this page</Text>;
  }

  return (
    <View style={styles.page}>
      <View style={styles.head}>
        <Text style={[styles.count, { color: palette.inkSecondary }]}>
          {`SOURCE ${transcript.sourceCount} · NOTE ${transcript.noteCount}`}
        </Text>
        <Pressable
          testID="copy-transcript"
          accessibilityRole="button"
          accessibilityLabel="Copy transcript"
          onPress={() => void copy()}
          style={styles.copy}
        >
          <Text
            accessibilityLiveRegion="polite"
            style={[styles.copyText, { color: palette.accent }]}
          >
            {copied ? "Copied" : "Copy transcript"}
          </Text>
        </Pressable>
      </View>
      <ScrollView style={styles.stream}>
        {transcript.entries.map((entry) => (
          <View key={entry.id} style={[styles.entry, { borderBottomColor: palette.hairline }]}>
            <Text style={[styles.ref, { color: palette.inkTertiary }]}>{`[${entry.ref} ${entry.kind === "note" ? "NOTE" : "SOURCE"}]`}</Text>
            {entry.kind === "note" ? (
              <View style={styles.noteBody}>
                <Text style={[styles.noteText, { color: palette.ink }]}>{entry.text}</Text>
                <Text style={[styles.quote, { color: palette.inkTertiary }]}>{entry.quote}</Text>
              </View>
            ) : (
              <>
                {entry.segments.map((segment, index) => (
                  <Text
                    key={index}
                    style={[
                      styles.segment,
                      segment.equation && styles.equation,
                      segment.heading && styles.heading,
                      { color: segment.heading ? palette.ink : palette.ink, backgroundColor: segment.equation ? palette.raised : "transparent" },
                    ]}
                  >
                    {segment.text}
                  </Text>
                ))}
                <Pressable
                  testID={`show-${entry.id}`}
                  onPress={() => onShow(entry)}
                  accessibilityRole="button"
                  accessibilityLabel="Show on page"
                  style={styles.show}
                >
                  <Text style={[styles.showText, { color: palette.accent }]}>↗</Text>
                </Pressable>
              </>
            )}
          </View>
        ))}
        <Text style={[styles.trace, { color: palette.inkTertiary }]}>Local parse · no model call</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, gap: space[2] },
  head: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  count: { fontSize: typeSize.chrome },
  copy: { minHeight: touch, justifyContent: "center", paddingHorizontal: space[2] },
  copyText: { fontSize: typeSize.chrome },
  stream: { flex: 1 },
  entry: { borderBottomWidth: 1, paddingVertical: space[3], gap: space[1] },
  ref: { fontSize: typeSize.micro },
  segment: { fontSize: typeSize.body, lineHeight: 20 },
  equation: { paddingVertical: space[2], fontFamily: "monospace" },
  heading: { fontWeight: "700", letterSpacing: 1 },
  noteBody: { gap: space[1] },
  noteText: { fontSize: typeSize.body },
  quote: { fontSize: typeSize.micro },
  show: { minHeight: touch, minWidth: touch, alignItems: "flex-end", justifyContent: "center" },
  showText: { fontSize: typeSize.lead },
  note: { padding: space[4], fontSize: typeSize.body },
  trace: { paddingVertical: space[4], fontSize: typeSize.micro },
});
